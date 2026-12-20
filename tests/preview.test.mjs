import test from "node:test";
import assert from "node:assert/strict";
import * as THREE from "three";
import {Take} from "../src/take.js";
import {applyPose} from "../src/preview.js";
import {webMovie,recordingSize} from "../src/webm.js";

test("The preview reverses the Blender transform for roll, pitch and vertical lenses",()=>{
  const source=new THREE.PerspectiveCamera(56,9/16,.092,4700);
  source.rotation.set(-.38,-1.28,.46,"YXZ");
  source.position.set(-28.3,1.67,316);
  const data=new Take({
    position:source.position.toArray(),rotation:source.quaternion.toArray(),
    fov:source.fov,aspect:source.aspect,weather:"snow"
  }).data();
  const target=new THREE.PerspectiveCamera(60,1,.092,4700);
  applyPose(target,data.frames[0],data.size[0]/data.size[1]);
  for (const p of [new THREE.Vector3(13,2,310),new THREE.Vector3(26,5,307)]) {
    source.updateMatrixWorld();
    target.updateMatrixWorld();
    assert.ok(p.clone().project(source).distanceTo(p.clone().project(target))<1e-6);
  }
  assert.deepEqual(recordingSize(data.size),[720,1280]);
  assert.deepEqual(recordingSize([1920,1080]),[1280,720]);
});

test("Each key frame starts a new WebM cluster and time zero must be seekable",async()=>{
  const samples=Array.from({length:55},(_,i)=>({
    key:i%24===0,timestamp:Math.round(i*1e6/24),data:new Uint8Array(120+i)
  }));
  const movie=webMovie(1280,720,24,samples);
  const buffer=Buffer.from(await movie.arrayBuffer());
  assert.equal(movie.type,"video/webm");
  assert.equal(buffer.readUInt32BE(0),0x1a45dfa3);
  assert.equal(buffer.toString("hex").split("1f43b675").length-1,3);
  assert.ok(buffer.includes("V_VP8"));
  assert.throws(()=>webMovie(1280,720,24,samples.slice(1)));
});
