import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";

const info=JSON.parse(readFileSync("assets/flight/minute.json","utf8"));
const binary=readFileSync("assets/flight/camera.bin");

test("The camera stream contains exactly one minute of finite poses with unit quaternions",()=>{
  assert.equal(info.frames,1500);
  assert.equal(info.fps,25);
  assert.equal(binary.length,info.frames*32);
  for (let i=0;i<info.frames;i++) {
    const row=Array.from({length:8},(_,c)=>binary.readFloatLE(i*32+c*4));
    assert.ok(row.every(Number.isFinite),"frame "+i);
    assert.ok(Math.abs(Math.hypot(...row.slice(3,7))-1)<1e-5,"rotation "+i);
    assert.ok(row[7]>15 && row[7]<110,"lens "+i);
  }
});

test("The guided flight has contiguous exterior takes and changes light at 40 seconds",()=>{
  assert.equal(info.cuts.length,11);
  let frame=0;
  for (const shot of info.cuts) {
    assert.equal(shot.first,frame,shot.name);
    assert.equal(shot.light,frame<1000?"day":"dusk");
    assert.ok(shot.source<3971 || shot.source>=6639);
    frame+=shot.length;
  }
  assert.equal(frame,info.frames);
  assert.equal(info.cuts[8].first,1000);
});
