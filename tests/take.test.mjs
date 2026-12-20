import test from "node:test";
import assert from "node:assert/strict";
import {Take, toBlender, maxFrames} from "../src/take.js";

const north = {
  position:[-5.65,1.69,525.6], rotation:[0,0,0,1], weather:"day", aspect:16/9, fov:53
};

test("A level view north keeps the gate coordinates and Blender's local camera axes", () => {
  const pose = toBlender(north);
  assert.deepEqual(pose.p,[-5.65,-525.6,1.69]);
  assert.ok(Math.abs(pose.q[0] - Math.SQRT1_2)<1e-7);
  assert.ok(Math.abs(pose.q[1] - Math.SQRT1_2)<1e-7);
  assert.equal(pose.q[2]+pose.q[3],0);
});

test("Variable-rate samples produce continuous 24 fps motion and a changing lens", () => {
  const take = new Take(north);
  for (const t of [.24,.07,.41,.28]) {
    const end = take.elapsed+t;
    take.add({...north,rotation:[0,0,0,-1],position:[north.position[0]+2*end,1.69,525.6],fov:53-9*end},t);
  }
  const data = take.data();
  assert.equal(data.frames.length,25);
  assert.deepEqual(data.size,[1920,1080]);
  for (const [i, row] of data.frames.entries()) {
    assert.ok(Math.abs(row[0]-(-5.65+2*i/24))<1e-6);
    assert.ok(Math.abs(row[7]-(53-9*i/24))<1e-6);
    assert.ok(Math.abs(row[3]-Math.SQRT1_2)<1e-6);
  }
});

test("Portrait takes have even dimensions, bounded duration and a winter source", () => {
  const view = {...north, aspect:9/16, weather:"snow"};
  const take = new Take(view);
  assert.ok(take.add(view,24));
  assert.equal(take.data().frames.length,maxFrames);
  assert.equal(take.data().scene,"winter/Yungu-Snow.blend");
  assert.deepEqual(take.data().size,[1080,1920]);
});
