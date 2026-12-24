import { nearestPlace } from "./places.js";

export const radians = value => value*Math.PI/180;
export const limit = (v,lo,hi) => Math.min(hi,Math.max(lo,v));

export class Walker {
  constructor(floor) {
    this.floor=floor;
    this.keys=new Set();
    this.stick={x:0,y:0};
    this.rise=0;
    this.yaw=0;
    this.pitch=0;
    this.eye=1.65;
    this.flying=false;
    this.fast=false;
    this.headBob=0;
    this.targetFov=52;
    this.bearingStep=0;
    this.stride=0;
  }

  warp(place) {
    const ground=this.floor.closest(place.x,place.z,70);
    if (!ground && !place.y) return false;
    this.halt();
    this.lastSpot=place;
    this.position=place.y ? {x:place.x,z:place.z,elevation:0} : ground;
    this.flying=Boolean(place.y);
    this.y=place.y??(ground.elevation+this.eye);
    this.yaw=radians(place.bearing??0);
    this.pitch=radians(place.pitch??0);
    this.targetFov=place.fov??54;
    this.headBob=0;
    return true;
  }

  get place() {
    const spot=this.lastSpot;
    if (this.flying && spot?.y && Math.hypot(spot.x-this.position.x,spot.z-this.position.z,spot.y-this.y)<22) return spot;
    if (!this.flying && spot?.id && !spot.y && Math.hypot(spot.x-this.position.x,spot.z-this.position.z)<22) return spot;
    return nearestPlace({...this.position,y:this.y});
  }

  get active() {
    return this.keys.size>0 || this.stick.x!==0 || this.stick.y!==0 || this.rise!==0;
  }

  halt() {
    this.keys.clear();
    this.rise=0;
    this.stick.x=0;
    this.stick.y=0;
    this.fast=false;
  }

  toggleFlight() {
    this.halt();
    if (this.flying) {
      const p=this.position;
      const landing=this.floor.closest(p.x,p.z,65);
      if (!landing) return false;
      this.position=landing;
      this.y=landing.elevation+this.eye;
      this.pitch=limit(this.pitch,-.23,.33);
      this.flying=false;
    } else {
      this.y=Math.max(this.y, this.position.elevation+2.1);
      this.flying=true;
    }
    return true;
  }

  look(dx,dy) {
    this.yaw+=dx;
    this.pitch=limit(this.pitch+dy,-1.44,1.44);
  }

  update(delta, motionEffects) {
    const k=this.keys;
    const active=key=>Number(k.has(key));
    const turn=active("ArrowRight")-active("ArrowLeft");
    const tilt=active("PageUp")-active("PageDown");
    if (turn || tilt) this.look(turn*1.39*delta,tilt*1.04*delta);
    const f=active("KeyW")+active("ArrowUp")-active("KeyS")-active("ArrowDown")-this.stick.y;
    const s=active("KeyD")-active("KeyA")+this.stick.x;
    const speedFactor=this.fast || k.has("ShiftLeft") || k.has("ShiftRight");
    const speed=this.flying ? (speedFactor ? 55:19) : (speedFactor ? 9.4:3.45);
    const distance=speed*delta/Math.max(1,Math.hypot(f,s));
    const sn=Math.sin(this.yaw), cs=Math.cos(this.yaw);
    const dx=(f*sn+s*cs)*distance, dz=(-f*cs+s*sn)*distance;
    const point=this.position;
    const floor=this.floor;
    if (this.flying) {
      const lift=active("KeyE")-active("KeyQ")+this.rise;
      point.x=limit(point.x+dx,floor.left+8,floor.right-8);
      point.z=limit(point.z+dz,floor.top+8,floor.bottom-8);
      this.y=limit(this.y+lift*delta*speed*.82,1.1,390);
      this.headBob=0;
      return false;
    }
    const beforeX=point.x,beforeZ=point.z;
    if (dx || dz) floor.move(point,dx,dz);
    const advanced=Math.hypot(point.x-beforeX,point.z-beforeZ);
    this.stride+=advanced;
    const bob=motionEffects && advanced>.0001 ? Math.sin(this.stride*4.57)*.022 : 0;
    this.headBob+=(bob-this.headBob)*(1.-Math.exp(-delta*17));
    const target=point.elevation+this.eye;
    this.y+=(target-this.y)*(1.-Math.exp(-delta*19));
    return Math.abs(target-this.y)>.002 || Math.abs(this.headBob)>.001;
  }
}
