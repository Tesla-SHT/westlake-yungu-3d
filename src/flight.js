import { Euler, Quaternion } from "three";
import { asset } from "./media.js";
import { limit } from "./walk.js";

// The camera clock is independent of render speed. Always interpolate within
// a single take. Interpolating over a cut would sweep across the whole campus.
export class Flight {
  constructor(plan, poses) {
    this.cuts=plan.cuts;
    this.fps=plan.fps;
    this.duration=plan.frames/this.fps;
    this.poses=poses;
    this.orientation=new Quaternion();
    this.next=new Quaternion();
    this.angles=new Euler(0,0,0,"YXZ");
    this.active=false;
    this.playing=false;
    this.time=0;
    this.cut=null;
    this.startTime=0;
    this.naturalLight=true;
    if (poses.length!==plan.frames*8) throw new Error("相机轨迹不完整");
    let frame=0;
    for (const cut of plan.cuts) {
      if (cut.first!==frame) throw new Error("镜头时间线不连续");
      frame+=cut.length;
    }
    if (frame!==plan.frames) throw new Error("镜头总长有误");
  }

  play(now) {
    if (this.time>=this.duration) this.time=0;
    this.startTime=now-this.time*1000;
    this.playing=true;
  }

  seek(seconds,now) {
    this.time=limit(seconds,0,this.duration);
    this.startTime=now-this.time*1000;
    if (this.time===this.duration) this.playing=false;
  }

  update(walker,now) {
    if (this.playing) this.seek((now-this.startTime)/1000,now);
    const track=this.poses;
    const cursor=Math.min(this.time*this.fps,track.length/8-1);
    const index=Math.floor(cursor);
    const cut=this.cuts.find(item=>index<item.first+item.length);
    const a=index*8;
    const b=index+1===cut.first+cut.length ? a : a+8;
    const t=cursor-index;
    const blend=i=>track[a+i]+(track[b+i]-track[a+i])*t;
    const rotation=this.orientation.fromArray(track,a+3);
    rotation.slerp(this.next.fromArray(track,b+3),t);
    this.angles.setFromQuaternion(rotation);
    walker.position.x=blend(0);
    walker.position.z=blend(2);
    walker.y=blend(1);
    walker.yaw=-this.angles.y;
    walker.pitch=this.angles.x;
    walker.opticalRotation=rotation;
    walker.targetFov=blend(7);
    walker.headBob=0;
    this.cut=cut;
    return cut;
  }
}

export async function loadFlight() {
  const [plan,buffer]=await Promise.all([
    fetch(asset("flight/minute.json")).then(r=>r.json()),
    fetch(asset("flight/camera.bin")).then(r=>r.arrayBuffer())
  ]);
  return new Flight(plan,new Float32Array(buffer));
}
