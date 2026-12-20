import * as THREE from "three";
import { asset } from "./media.js";

// These are true 2:1 Cycles captures from the same coordinates as the GLB.
// Turn and zoom use the same perspective camera. Movement immediately hands
// control back to the actual geometry; the sphere is never translated.
export async function createPanorama() {
  const available=await fetch(asset("panorama/views.json")).then(r=>r.json());
  const loader=new THREE.TextureLoader();
  const uniforms={environment:{value:null}};
  const dome=new THREE.Mesh(new THREE.SphereGeometry(2600,48,30),new THREE.ShaderMaterial({
    uniforms,side:THREE.BackSide,depthWrite:false,depthTest:false,
    vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
      }`,
    fragmentShader:`
      uniform sampler2D environment;
      varying vec3 ray;
      const float pi=3.141592653589793;
      void main(){
        vec3 direction=normalize(ray);
        float u=.5+atan(direction.x,-direction.z)/(2.*pi);
        float v=.5+asin(clamp(direction.y,-1.,1.))/pi;
        // Neighbouring rays can straddle 0/1 at the south meridian. Use the
        // short arc for mip selection or the seam samples the smallest mip.
        vec2 uv=vec2(u,v);
        vec2 dx=dFdx(uv);
        vec2 dy=dFdy(uv);
        dx.x-=floor(dx.x+.5);
        dy.x-=floor(dy.x+.5);
        gl_FragColor=textureGrad(environment,uv,dx,dy);
        #include <colorspace_fragment>
      }`
  }));
  dome.frustumCulled=false;
  dome.renderOrder=-101;
  dome.visible=false;
  let sequence=0;
  let loaded="";
  let current="";
  function stop() {
    ++sequence;
    current="";
    dome.visible=false;
  }
  async function show(spot,weather) {
    const info=available[spot]?.[weather];
    if (!info) {stop();return false;}
    const token=++sequence;
    const name=info.filename;
    current=name;
    if (loaded!==name) {
      const tex=await loader.loadAsync(asset("panorama/"+name));
      if (sequence!==token || current!==name) {
        tex.dispose();
        return false;
      }
      tex.colorSpace=THREE.SRGBColorSpace;
      tex.wrapS=THREE.RepeatWrapping;
      uniforms.environment.value?.dispose();
      uniforms.environment.value=tex;
      loaded=name;
    }
    dome.visible=true;
    return true;
  }
  return {dome,show,stop,available};
}
