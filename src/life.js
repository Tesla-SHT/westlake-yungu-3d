import * as THREE from "three";
import {GLTFLoader} from "three/addons/loaders/GLTFLoader.js";
import {clone} from "three/addons/utils/SkeletonUtils.js";
import {loadModel} from "./media.js";

/** The two rigged CC0 actors follow separate obstacle-free lanes of the arcade.
 *  Metres per stride are measured from the planted foot in the Blender master. */
const cast=[
  {id:"woman-in-sweater",stride:1.35634,lane:115.4,side:-1,phase:3.10},
  {id:"man-in-t-shirt",stride:1.47683,lane:117.5,side:1,phase:2.95}
];

export function campusLife(root,kit) {
  const group=new THREE.Group();
  group.name="学术环 · 行人";
  const light=new THREE.HemisphereLight(0xf7f5fa,0x989182,1.83);
  const key=new THREE.DirectionalLight(0xffeddb,1.9);
  key.position.set(.922,1.,.627);
  const shade=new THREE.PlaneGeometry(1.6,1.4);
  const mat=new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:`
      varying vec2 coords;
      void main(){
        coords=uv-.5;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,
    fragmentShader:`
      varying vec2 coords;
      void main(){
        float darkness=.5*exp(-dot(coords,coords)*20.);
        gl_FragColor=vec4(.04,.045,.05,darkness);
      }
    `
  });
  root.add(group);
  group.add(light,key);
  const loader=new GLTFLoader(),actors=[];
  let pending=null;
  let elapsed=0;
  async function load() {
    for (const info of cast) {
      const result=await loadModel(loader,"people/"+info.id+".glb");
      const walk=result.animations.find(item=>item.name==="walk");
      if (!walk) continue;
      for(let j=0;j<5;j++) {
        const actor=clone(result.scene);
        const pivot=new THREE.Group();
        const shadow=new THREE.Mesh(shade,mat);
        shadow.rotation.x=-Math.PI*.5;
        shadow.position.y=.024;
        const mixer=new THREE.AnimationMixer(actor);
        mixer.clipAction(walk).play();
        const rate=.91+j*.038;
        const offset=(info.phase+j*Math.PI*.4);
        pivot.add(actor,shadow);
        group.add(pivot);
        actors.push({pivot,mixer,info,rate,offset,duration:walk.duration});
      }
    }
  }

  function preload() {
    if(!pending) pending=load().catch(e=>console.warn("Skipping people",e));
    return pending;
  }
  function update(camera,dt,animated) {
    if (!root.visible) return false;
    const radial=Math.hypot(camera.position.x,camera.position.z);
    group.visible=Math.abs(radial-116.)<91 && camera.position.y<65;
    if (!group.visible) return false;
    if (!pending) preload();
    if (animated) elapsed+=Math.min(dt,.14);
    light.intensity=1.83-.75*kit.shared.sunset.value;
    key.intensity=1.91-1.63*kit.shared.sunset.value-1.18*kit.shared.winter.value;
    let seen=false;
    for(const {pivot,mixer,info,rate,offset,duration} of actors) {
      const phase=elapsed*rate+offset*.38;
      const a=offset+info.side*phase*info.stride/(duration*info.lane);
      const x=info.lane*Math.cos(a),z=info.lane*Math.sin(a);
      pivot.position.set(x,.079,z);
      pivot.visible=camera.position.distanceToSquared(pivot.position)<6900 &&
                    !(kit.shared.winter.value && info.id==="man-in-t-shirt");
      if (!pivot.visible) continue;
      seen=true;
      pivot.rotation.y=-a+(info.side<0?Math.PI:0);
      mixer.setTime(phase);
    }
    return seen;
  }
  update.preload=preload;
  update.getTime=()=>elapsed;
  update.setTime=t=>{elapsed=t;};
  return update;
}
