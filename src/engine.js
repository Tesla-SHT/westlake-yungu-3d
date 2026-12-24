import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { loadModel } from "./media.js";
import { createHorizon } from "./horizon/world.js";
import { grove } from "./grove.js";
import { addBeds } from "./planting.js";
import { addDistrict } from "./district.js";
import { addLamps } from "./lamps.js";
import { createPanorama } from "./panorama.js";
import { campusLife } from "./life.js";
import { localLight } from "./sunlight.js";
import { exportPair } from "./preview.js";
import { createReflections } from "./reflections.js";
import { loadFacades } from "./facades.js";
import { surfaceKit } from "./materials.js";
import { limit, radians } from "./walk.js";

function snowfall(small) {
  const count=small ? 1050 : 2450;
  const seeds=new Float32Array(3*count);
  let state=4154371;
  for (let i=0;i<seeds.length;i++) {
    state=(state*16807)%2147483647;
    seeds[i]=state/2147483647;
  }
  const shape=new THREE.BufferGeometry();
  shape.setAttribute("position",new THREE.BufferAttribute(seeds,3));
  const flakes=new THREE.Points(shape,new THREE.ShaderMaterial({
    uniforms:{time:{value:0},pixels:{value:1}},
    vertexShader:`uniform float time;
      uniform float pixels;
      varying float exposure;
      void main(){
        float t=time;
        vec3 p=position*vec3(33.,20.,33.);
        p.x+=.31*t+.235*sin(t*.97+position.y*27.);
        p.z+=.12*t+.168*cos(t*1.73+position.x*37.);
        p.y-=t*(.56+.72*position.z);
        vec3 span=vec3(33.,20.,33.);
        vec3 local=mod(p-cameraPosition+.5*span,span)-.5*span;
        vec4 camera=vec4(mat3(viewMatrix)*local,1.);
        gl_Position=projectionMatrix*camera;
        float distanceToEye=length(local);
        exposure=(1.-smoothstep(10.,16.,distanceToEye))*smoothstep(.25,1.4,distanceToEye)*(.47+.38*position.z);
        gl_PointSize=clamp((.014+.012*position.x)*pixels/max(.75,-camera.z),1.25,18.);
      }`,
    fragmentShader:`varying float exposure;
      void main(){
        float radius=length(gl_PointCoord-.5);
        gl_FragColor=vec4(.984,.991,1.,(1.-smoothstep(.12,.50,radius))*exposure);
        #include <colorspace_fragment>
      }`,
    transparent:true,depthWrite:false,depthTest:true
  }));
  flakes.frustumCulled=false;
  flakes.visible=false;
  flakes.renderOrder=50;
  return flakes;
}

function prepareInstances(root) {
  // Frustum culling on spatial groups prevents drawing all 5,532 objects for
  // every street-level camera. Each batch shares the same material and mesh.
  const original=[];
  root.traverse(node=>{if(node.isInstancedMesh) original.push(node);});
  const matrix=new THREE.Matrix4();
  for (const mesh of original) {
    const buckets=new Map();
    for (let i=0;i<mesh.count;i++) {
      mesh.getMatrixAt(i,matrix);
      const e=matrix.elements;
      const hash=Math.floor(e[12]/208)+":"+Math.floor(e[14]/208);
      if (!buckets.has(hash)) buckets.set(hash,[]);
      buckets.get(hash).push(i);
    }
    for (const indices of buckets.values()) {
      const batch=new THREE.InstancedMesh(mesh.geometry,mesh.material,indices.length);
      batch.name=mesh.name;
      batch.matrix.copy(mesh.matrix);
      batch.matrixAutoUpdate=false;
      indices.forEach((i,k)=>{
        mesh.getMatrixAt(i,matrix);
        batch.setMatrixAt(k,matrix);
      });
      batch.computeBoundingSphere();
      mesh.parent.add(batch);
    }
    mesh.removeFromParent();
    mesh.dispose();
  }
}

export async function setupWorld(canvas, progress) {
  const small=matchMedia("(max-width: 840px), (pointer: coarse)").matches;
  const renderer=new THREE.WebGLRenderer({canvas, antialias:true, powerPreference:"high-performance",
    alpha:false,preserveDrawingBuffer:false,stencil:false});
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(50,1,.092,4700);
  camera.rotation.order="YXZ";
  const gltf=new GLTFLoader();
  const [kit,model]=await Promise.all([
    surfaceKit(renderer),
    loadModel(gltf,"campus.glb",e=>progress(.08+.70*limit(e.loaded/(e.total||34350000),0,1)))
  ]);
  progress(.84);
  const root=model.scene;
  const basic=new Map();
  root.traverse(object=>{
    if (!object.isMesh) return;
    const sourceId=model.parser.associations.get(object)?.nodes;
    if (sourceId!==undefined) basic.set(sourceId,object);
    kit.apply(object);
    object.geometry.computeBoundingSphere();
    object.updateMatrix();
    object.matrixAutoUpdate=false;
  });
  const points=await addLamps(root,kit);
  prepareInstances(root);
  const [foliage,pano]=await Promise.all([grove(kit),createPanorama(),addDistrict(root,kit)]);
  foliage.substitute(root);
  const flowers=addBeds(root,kit);
  const activity=campusLife(root,kit);
  let hasActors=false,prior=0;
  const flakes=snowfall(small);
  scene.add(kit.sky,root,flakes,pano.dome);
  const reflections=createReflections(basic);
  let geometry=null, lighting=null, enableDetail=false;
  async function detail(active) {
    if (active && !geometry) geometry=await loadFacades(root,basic,kit);
    if (active && !small && !lighting && renderer.capabilities.maxTextureSize>=4096) {
      try { lighting=await localLight(root,reflections.materials); }
      catch(error) { console.warn("保留基础光照",error); }
    }
    if (lighting) lighting(active);
    enableDetail=active;
  }
  let horizon=null;
  async function enhance(active) {
    if (active && !horizon) horizon=await createHorizon(renderer,root,kit,small);
    horizon?.enable(active);
  }
  function renderScene(eye) {
    if (root.visible && kit.shared.enhanced.value) horizon.render(scene,eye);
    else renderer.render(scene,eye);
  }
  let medium="day";
  let moving=false;
  let screenWidth=0, screenHeight=0;
  const res=new THREE.Vector2();
  let exporting=false;
  function resize(busy=false) {
    if(exporting) return;
    const w=canvas.clientWidth, h=canvas.clientHeight;
    if (!w || !h) return;
    const pxCap=busy ? (small ? 470000:1350000) : (small ? 1640000:3200000);
    const ratio=Math.min(window.devicePixelRatio,2,Math.sqrt(pxCap/(w*h)));
    const width=Math.round(w*ratio),height=Math.round(h*ratio);
    if (width!==screenWidth || height!==screenHeight) {
      renderer.setSize(width,height,false);
      screenWidth=width;
      screenHeight=height;
      renderer.getDrawingBufferSize(res);
      flakes.material.uniforms.pixels.value=res.y;
      points.material.uniforms.pixels.value=res.y;
    }
    moving=busy;
    camera.aspect=w/h;
    camera.updateProjectionMatrix();
  }
  function lookAt(walker) {
    const p=walker.position;
    camera.position.set(p.x,walker.y+walker.headBob,p.z);
    if (walker.opticalRotation) camera.quaternion.copy(walker.opticalRotation);
    else camera.rotation.set(walker.pitch,-walker.yaw,0,"YXZ");
    const aspect=camera.aspect;
    const fov=limit(walker.targetFov+Math.max(0,1.33-aspect)*36,32,100);
    if (Math.abs(camera.fov-fov)>.001) {
      camera.fov=fov;
      camera.updateProjectionMatrix();
    }
  }
  function draw(walker,t,busy=false,animate=true) {
    if(exporting) return;
    if (busy!==moving) resize(busy);
    lookAt(walker);
    kit.shared.time.value=t;
    kit.atmosphereAt(medium,camera.position.y);
    flakes.material.uniforms.time.value=t;
    kit.sky.visible=root.visible=!pano.dome.visible;
    flowers.visible=camera.position.distanceToSquared(flowers.boundingSphere.center)<220*220;
    hasActors=root.visible && activity(camera,Math.max(0,t-prior),animate);
    prior=t;
    if (root.visible && geometry) geometry(camera,enableDetail,small);
    if (root.visible) {
      if (kit.shared.enhanced.value) horizon.prepare(camera,t);
      reflections(renderer,scene,camera,enableDetail && !small,t,medium,flakes);
    }
    renderScene(camera);
  }
  function setWeather(key) {
    medium=key;
    kit.setWeather(key);
    flakes.visible=key==="snow";
    points.visible=key==="dusk";
  }
  function pose(walker) {
    lookAt(walker);
    return {
      position:camera.position.toArray(),
      rotation:camera.quaternion.toArray(),
      aspect:camera.aspect,
      fov:camera.fov,
      weather:medium
    };
  }
  function view() {
    return {width:screenWidth,height:screenHeight,weather:medium,
      triangles:renderer.info.render.triangles,calls:renderer.info.render.calls,
      fov:camera.fov,selection:camera.position.toArray()};
  }
  function photograph(walker,t) {
    resize(false);
    draw(walker,t,false);
    const paper=document.createElement("canvas");
    paper.width=screenWidth;
    paper.height=screenHeight;
    const ctx=paper.getContext("2d");
    ctx.drawImage(canvas,0,0);
    const px=Math.max(12,Math.round(screenWidth*.0092));
    ctx.fillStyle="#172230a8";
    ctx.fillRect(0,paper.height-px*2.85,paper.width,px*2.85);
    ctx.fillStyle="#fff";
    ctx.font=px+"px sans-serif";
    ctx.fillText("西湖大学云谷校区  ·  三维模拟    © OpenStreetMap contributors    CC BY-SA 4.0",
      px,paper.height-px, paper.width-px*2);
    return paper;
  }
  async function exportTake(data,signal,progress) {
    if (exporting) throw new Error("运镜导出中");
    const weather=medium, panoramic=pano.dome.visible;
    const start=activity.getTime();
    const needsPeople=data.frames.some(([x,y,z])=>Math.abs(Math.hypot(x,y)-116)<91 && z<65);
    exporting=true;
    try {
      if (needsPeople) await activity.preload();
      signal.throwIfAborted();
      setWeather(data.weather);
      pano.dome.visible=false;
      kit.sky.visible=root.visible=true;
      return await exportPair(data,renderer,renderScene,(shot,t,h)=>{
        kit.shared.time.value=t;
        kit.atmosphereAt(data.weather,shot.position.y);
        flakes.material.uniforms.time.value=t;
        flakes.material.uniforms.pixels.value=points.material.uniforms.pixels.value=h;
        flowers.visible=shot.position.distanceToSquared(flowers.boundingSphere.center)<220*220;
        activity.setTime(t);
        activity(shot,0,false);
        if(geometry) geometry(shot,enableDetail,small);
        if (kit.shared.enhanced.value) horizon.prepare(shot,t);
        reflections(renderer,scene,shot,enableDetail && !small,t,data.weather,flakes);
      },signal,progress);
    } finally {
      setWeather(weather);
      activity.setTime(start);
      pano.dome.visible=panoramic;
      kit.sky.visible=root.visible=!panoramic;
      flakes.material.uniforms.pixels.value=points.material.uniforms.pixels.value=screenHeight;
      exporting=false;
      resize(false);
    }
  }
  async function prepareWalkingView() {
    // Compile the real geometry in the background while the first 360° view
    // is on screen. This avoids skipping the opening shot on slower machines.
    if (!renderer.extensions.has("KHR_parallel_shader_compile")) return;
    const before=root.visible;
    root.visible=true;
    let work;
    try { work=renderer.compileAsync(root,camera,scene); }
    finally { root.visible=before; }
    await work;
  }
  resize();
  setWeather("day");
  progress(.94);
  return {scene,camera,renderer,kit,flakes,points,reflections,
    draw,detail,enhance,exportTake,setWeather,resize,view,pose,photograph,pano,prepareWalkingView,actors:()=>hasActors};
}
