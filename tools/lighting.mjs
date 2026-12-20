/**
 * Static lighting data in campus coordinates. R = sun-space depth in 0.5 m
 * increments, G = open-sky estimate, B = practical lights, A = canopy shadow.
 * This is a depth comparison in the viewer, not a baked colour on the facades.
 */
import { writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import {openCampus} from "./model.mjs";

const model=openCampus("assets/campus.glb");
const resolution=2560, span=1240;
const scale=resolution/span;
const count=resolution*resolution;
const sunX=.922, sunZ=.627;
const cast=new Uint8Array(count);
const height=new Uint8Array(count);
const warm=new Uint8Array(count);
const shadow=new Uint8Array(count);

function project(target,points,faces,sx,sz) {
  const screen=new Float32Array(points.length);
  for (let k=0;k<points.length;k+=3) {
    const h=points[k+1];
    screen[k]=(points[k]-sx*h)*scale+resolution*.5-.5;
    screen[k+1]=h*2;
    screen[k+2]=(points[k+2]-sz*h)*scale+resolution*.5-.5;
  }
  for (let k=0;k<faces.length;k+=3) {
    const i=3*faces[k],j=3*faces[k+1],l=3*faces[k+2];
    const a=screen[i+1],b=screen[j+1],c=screen[l+1];
    if (Math.max(a,b,c)<.77) continue;
    const x=screen[i],y=screen[i+2],u=screen[j],v=screen[j+2],s=screen[l],t=screen[l+2];
    const loX=Math.max(0,Math.ceil(Math.min(x,u,s))), hiX=Math.min(resolution-1,Math.floor(Math.max(x,u,s)));
    const loY=Math.max(0,Math.ceil(Math.min(y,v,t))), hiY=Math.min(resolution-1,Math.floor(Math.max(y,v,t)));
    const det=(s-x)*(v-y)-(u-x)*(t-y);
    if (Math.abs(det)<.001) continue;
    for (let row=loY;row<=hiY;row++) {
      const p=(row-y)*(s-x),q=(row-y)*(u-x);
      for (let column=loX;column<=hiX;column++) {
        const l1=(p-(column-x)*(t-y))/det;
        const l2=((column-x)*(v-y)-q)/det;
        if (l1<-.00001 || l2<-.00001 || l1+l2>1.00001) continue;
        const value=Math.round(a*(1.-l1-l2)+b*l1+c*l2);
        const off=row*resolution+column;
        if (value>target[off]) target[off]=Math.min(value,255);
      }
    }
  }
}

function spot(buffer,x,z,rx,rz,brightness,scatter=0) {
  const u=x*scale+resolution*.5-.5, v=z*scale+resolution*.5-.5;
  const w=rx*scale,h=rz*scale;
  for (let j=Math.max(0,Math.floor(v-h));j<=Math.min(resolution-1,v+h);j++) {
    for (let i=Math.max(0,Math.floor(u-w));i<=Math.min(resolution-1,u+w);i++) {
      const d=((i-u)/w)**2+((j-v)/h)**2;
      if (d>1) continue;
      const k=i+j*resolution;
      const grain=1-scatter*((i*3943+j*9733)%383)/383;
      const radial=brightness*(1-d)*(1-d)*grain;
      buffer[k]=Math.min(255,buffer[k]+Math.round(radial));
    }
  }
}

for (const node of model) {
  if (!node.origins) {
    if (node.max[1]<.3) continue;
    project(cast,node.vertices,node.indices,sunX,sunZ);
    project(height,node.vertices,node.indices,0,0);
    continue;
  }
  for (let k=0;k<node.origins.length;k+=3) {
    const x=node.origins[k],z=node.origins[k+2],h=node.scales[k+1]*node.max[1];
    if (node.index<194) {
      const r=(node.max[0]-node.min[0])*node.scales[k]*.75;
      spot(shadow,x-h*sunX*.57,z-h*sunZ*.57,r*1.21,r*1.07,236,.52);
      spot(shadow,x,z,1.4,1.4,123,.22);
    } else if (node.index<196) {
      const r=node.index===194?9:16;
      spot(warm,x,z,r,r,139);
      spot(warm,x,z,2.4,2.4,81);
    } else {
      spot(shadow,x,z,1.19,.88,127);
    }
  }
}
for(let i=0;i<60;i++) {
  const a=2*Math.PI*i/60;
  spot(warm,54.608+39.4*Math.cos(a),-23.55+39.4*Math.sin(a),7.4,7.4,81);
}
for(let i=0;i<150;i++) {
  const a=2*Math.PI*i/150;
  if (Math.sin(a)<-.68 || Math.abs(Math.cos(a))>.69) {
    spot(warm,117.4*Math.cos(a),117.4*Math.sin(a),8.,8.,72);
  }
}
for(let k=-3;k<=3;k++) spot(warm,-5.65+k*5,475.6,9.4,13.8,125);
spot(warm,-5.65,501.64,8.6,5.8,225);
spot(warm,-36.13,-200.59,17,17,169);
const sky=new Uint8Array(count);
const probes=[[1,0],[0,1],[-1,0],[0,-1],[.707,.707],[.707,-.707],[-.707,-.707],[-.707,.707]];
const distances=[1,4,9,20,44];
const offsets=probes.map(([u,v])=>distances.map(d=>Math.round(d*u)+resolution*Math.round(d*v)));
sky.fill(255);
for(let y=46;y<resolution-46;y++) {
  for(let x=46;x<resolution-46;x++) {
    const i=y*resolution+x;
    let covered=0;
    for (const ray of offsets) {
      let factor=0;
      for(let k=0;k<distances.length;k++) {
        const delta=height[i+ray[k]]-height[i];
        if (delta>0) factor=Math.max(factor,delta/(delta+distances[k]*.86));
      }
      covered+=factor;
    }
    sky[i]=Math.max(0,255-Math.round(covered*30));
  }
}
const texture=Buffer.allocUnsafe(4*count);
for (let i=0;i<count;i++) {
  texture[i*4]=cast[i];
  texture[i*4+1]=Math.min(255,Math.round(sky[i]/10)*10);
  texture[i*4+2]=Math.min(255,Math.round(warm[i]/8)*8);
  texture[i*4+3]=Math.min(255,Math.round(shadow[i]/19)*19);
}
writeFileSync("assets/lighting.gz",gzipSync(texture,{level:7}));
console.log("Lighting",resolution,"x",resolution,"packed.");
