import * as THREE from "three";
import { asset } from "./media.js";

/** Street positions come from the same lamp instances and district road network
 * that produce the illumination textures. Depth testing keeps lights behind
 * roofs and foliage from shining through the geometry. */
export async function addLamps(root,kit) {
  const district=await fetch(asset("streetlights.bin")).then(r=>r.arrayBuffer());
  const array=new Float32Array(district);
  const positions=[],brightness=[];
  for (let i=0;i<array.length;i+=4) {
    positions.push(array[i],array[i+1],array[i+2]);
    brightness.push(array[i+3]);
  }
  const model=new THREE.Matrix4();
  const point=new THREE.Vector3();
  root.updateMatrixWorld(true);
  root.traverse(mesh=>{
    if (!mesh.isInstancedMesh || !/Street light|Flared lamp/.test(mesh.name)) return;
    const lamp=mesh.name.includes("Flared lamp");
    for (let i=0;i<mesh.count;i++) {
      mesh.getMatrixAt(i,model);
      point.set(lamp?0:1.97,lamp?3.44:7.13,0).applyMatrix4(model).applyMatrix4(mesh.matrixWorld);
      positions.push(point.x,point.y,point.z);
      brightness.push(lamp ? .86 : 1.12);
    }
  });
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute("power",new THREE.Float32BufferAttribute(brightness,1));
  const material=new THREE.ShaderMaterial({
    uniforms:{...kit.shared,pixels:{value:800}},
    transparent:true,
    blending:THREE.AdditiveBlending,
    depthWrite:false,
    vertexShader:`
      attribute float power;
      uniform float pixels;
      uniform float sightRange;
      varying float strength;
      void main(){
        vec4 view=modelViewMatrix*vec4(position,1.);
        float d=max(1.,length(view.xyz));
        view.xyz*=1.-min(.65,.18/d);
        gl_Position=projectionMatrix*view;
        float scale=pixels*projectionMatrix[1][1]*.5;
        gl_PointSize=clamp(2.6*scale/d,2.4,48.);
        strength=power*exp(-pow(d/sightRange,1.6))*
          mix(.15,1.,smoothstep(.09,.9,scale/d));
      }`,
    fragmentShader:`
      varying float strength;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        float r2=dot(p,p);
        if(r2>1.) discard;
        float glow=exp(-r2*4.)*.23+exp(-r2*29.)*.64;
        gl_FragColor=vec4(mix(vec3(1.,.54,.18),vec3(1.,.95,.79),exp(-r2*31.)),glow*strength);
      }`
  });
  const points=new THREE.Points(geometry,material);
  points.name="云谷与周边街灯";
  points.frustumCulled=false;
  points.visible=false;
  points.renderOrder=3;
  root.add(points);
  return points;
}
