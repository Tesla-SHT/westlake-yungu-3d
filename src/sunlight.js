import * as THREE from "three";
import {baseLighting} from "./materials.js";
import {readGrid} from "./media.js";

// Key light is measured in 1/32 m. Sky probes use 1/2 m. The field covers
// the full site, so it stays fixed while walking, flying or recording a shot.
export function sunlightArchive(bytes) {
  const header=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
  const size=header.getUint32(4,true), sky=header.getUint32(8,true);
  const rays=header.getUint32(12,true), span=header.getUint32(16,true);
  const body=20+8*rays, area=size*size;
  if(header.getUint32(0)!==0x59474c31 || rays!==12 || span!==1376 || size!==4096 ||
     sky!==1280 || bytes.length!==body+4*area+rays*sky*sky) {
    throw new Error("光照数据不完整");
  }
  const slopes=Array.from({length:rays},(_,i)=>
    new THREE.Vector2(header.getFloat32(20+i*8,true),header.getFloat32(24+i*8,true)));
  const pixels=new Uint8Array(area*4);
  for(let i=0;i<area;i++) {
    pixels[4*i]=bytes[body+i];
    pixels[4*i+1]=bytes[body+area+i];
    pixels[4*i+2]=bytes[body+2*area+i];
    pixels[4*i+3]=bytes[body+3*area+i];
  }
  const sun=new THREE.DataTexture(pixels,size,size,THREE.RGBAFormat);
  sun.minFilter=sun.magFilter=THREE.LinearFilter;
  sun.needsUpdate=true;
  const ambient=new THREE.DataArrayTexture(bytes.slice(body+4*area),sky,sky,rays);
  ambient.format=THREE.RedFormat;
  ambient.minFilter=ambient.magFilter=THREE.LinearFilter;
  ambient.needsUpdate=true;
  return {solarMap:{value:sun},ambientLayers:{value:ambient},skySlopes:{value:slopes}};
}

const functions=`
uniform sampler2D solarMap;
uniform highp sampler2DArray ambientLayers;
uniform vec2 skySlopes[12];
float openSky(vec3 point,vec3 facing) {
  vec3 q=point+.75*facing;
  float open=0.;
  float weight=0.;
  for(int i=0;i<12;i++) {
    vec2 slope=skySlopes[i];
    float cosine=max(.026,dot(facing,normalize(vec3(slope.x,1.,slope.y))));
    vec2 uv=(q.xz-slope*q.y)/1376.+.5;
    float blocker=texture(ambientLayers,vec3(uv,float(i))).r*127.5-8.;
    open+=cosine*(1.-smoothstep(.17,1.08,blocker-q.y));
    weight+=cosine;
  }
  return open/weight;
}
float dayShadow(vec3 point,vec3 facing) {
  vec3 q=point+facing*.236;
  vec2 uv=(q.xz-vec2(.922,.627)*q.y)/1376.+.5;
  float result=0.;
  for(int i=0;i<5;i++) {
    float a=float(i)*2.39996;
    vec2 stepUV=vec2(cos(a),sin(a))*sqrt(float(i))*.45/4096.;
    vec2 parts=texture2D(solarMap,uv+stepUV).rg;
    float h=dot(parts,vec2(1.,256.))*7.96875-8.;
    result+=1.-smoothstep(.05,.28,h-q.y);
  }
  return result*.2;
}
float interpolatedNoise(vec2 point) {
  vec2 b=floor(point),f=fract(point);
  f=f*f*(3.-2.*f);
  return mix(mix(noise2(b),noise2(b+vec2(1.,0.)),f.x),
             mix(noise2(b+vec2(0.,1.)),noise2(b+vec2(1.)),f.x),f.y);
}`;

const illumination=`
  float openLight=openSky(p,normal);
  float nearGround=1.-smoothstep(.34,5.2,p.y);
  vec2 trees=texture2D(solarMap,p.xz/1376.+.5).ba;
  float dapple=interpolatedNoise(p.xz*5.34)+interpolatedNoise(p.xz*2.68);
  float canopyShape=clamp(.48+.39*dapple,.21,1.);
  sunlight=mix(sunlight,dayShadow(p,normal),.94);
  sunlight*=1.-clamp(.18*ambientMap.a+trees.x*canopyShape,0.,.98)*nearGround;
  float contact=(.63+.37*openLight)*(1.-clamp(trees.y*.88+.18*trees.x,0.,.83)*nearGround);
  float variation=interpolatedNoise(p.xz*.094+vec2(p.y*.18,0.));
  float fadeout=1.-smoothstep(108.,396.,meters);
  if(lawn && (surface==1 || !canopy)) {
    vec3 grass=texture2D(turf,p.xz*.223).rgb;
    float tufts=dot(grass,vec3(.23,.61,.16));
    base*=vec3(.89,.924,.96)*(.83+.29*variation+.03*cos(dot(p.xz,vec2(.69,1.1))));
    base*=mix(.99,clamp(.65+tufts,.69,1.4),fadeout);
  }
  if (!water && !canopy && up>.9 && p.y<2.9 && !lawn && surface==0) {
    float tile=texture2D(granite,p.xz*.224).r;
    base*=.76+.36*tile+.10*variation;
    base*=1.-.26*joints(p.xz/vec2(1.47,.91),.0031)*fadeout;
  }
  vec3 bounce=mix(vec3(.492,.412,.315),vec3(.408,.50,.674),.24+.76*openLight);
  vec3 ambient=bounce*(.73+.27*up)*(.59+.46*openLight);
  vec3 direct=vec3(.92,.835,.72)*diffuse;
`;

// Keep the base shaders intact when detail is disabled, including for
// devices that only load the compact scene. The water pass shares this data.
export async function localLight(root,reflectionMaterials) {
  const uniforms=sunlightArchive(await readGrid("sunlight"));
  const candidates=new Set(reflectionMaterials);
  root.traverse(o=>{if(o.isMesh && o.material?.uniforms?.lightAtlas) candidates.add(o.material);});
  const library=[];
  for(const shader of candidates) {
    const plain=shader.fragmentShader;
    if(!plain.includes("result*=occlusion;")) continue;
    const detailed=plain.replace("void main() {",functions+"\nvoid main() {")
      .replace(baseLighting,illumination)
      .replace("result*=occlusion;","result*=occlusion*mix(1.,contact,.78+sunset*.19);");
    if(!detailed.includes("float contact=")) throw new Error("场景材质与光照版本不符");
    library.push({shader,plain,detailed});
  }
  return function toggle(enabled) {
    for(const {shader,plain,detailed} of library) {
      shader.fragmentShader=enabled?detailed:plain;
      Object.assign(shader.uniforms,uniforms);
      shader.needsUpdate=true;
    }
  };
}
