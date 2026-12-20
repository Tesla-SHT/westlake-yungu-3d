import test from "node:test";
import assert from "node:assert/strict";
import {gunzipSync} from "node:zlib";
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import * as THREE from "three";
import {facadeArchive} from "../src/facades.js";
import {sunlightArchive} from "../src/sunlight.js";
import {mirrorPose} from "../src/reflections.js";
import {openCampus} from "../tools/model.mjs";

test("Detail batches replace matching GLB parts and decode every face",()=>{
  const raw=gunzipSync(readFileSync("assets/architecture.gz"));
  const {doc,unpack}=facadeArchive(raw);
  const glb=readFileSync("assets/campus.glb");
  assert.equal(doc.model,createHash("sha256").update(glb).digest("hex"));
  const standard=JSON.parse(glb.toString("utf8",20,20+glb.readUInt32LE(12))).nodes;
  const replaced=new Set();
  let triangles=0;
  for(const entry of doc.entries) {
    const mesh=unpack(entry);
    triangles+=mesh.index.count/3;
    assert.equal(mesh.attributes.position.count,entry.vertices);
    assert.equal(mesh.attributes.normal.count,entry.vertices);
    assert.equal(mesh.attributes.surfaceType.count,entry.vertices);
    assert.ok(entry.max_error<.003);
    for(const node of entry.replaces) {
      assert.ok(standard[node]?.mesh!==undefined);
      replaced.add(node);
    }
    mesh.dispose();
  }
  assert.equal(triangles,doc.triangles);
  assert.equal(doc.triangles,2984975);
  assert.equal(replaced.size,134);
  assert.equal(readFileSync("assets/understory.bin").length,35635*24);
  assert.throws(()=>facadeArchive(raw.subarray(0,-1)));
});

test("The packed sun and sky maps preserve the 108 m tower and all 12 probes",()=>{
  const raw=gunzipSync(readFileSync("assets/sunlight.gz"));
  const maps=sunlightArchive(raw);
  const {data,width,height}=maps.solarMap.value.image;
  assert.equal(width,4096);
  assert.equal(height,4096);
  assert.equal(maps.ambientLayers.value.image.depth,12);
  for(const v of maps.skySlopes.value) assert.ok(Number.isFinite(v.length()));
  let tallest=-Infinity;
  for(let i=0;i<data.length;i+=4) {
    const metres=(data[i]+data[i+1]*256)/32-8;
    tallest=Math.max(tallest,metres);
  }
  assert.ok(tallest>107 && tallest<109);
  assert.throws(()=>sunlightArchive(raw.subarray(0,-1)));
});

test("All three water sheets meet their horizon and preserve a banked camera",()=>{
  const glb=openCampus("assets/campus.glb");
  for(const [id,level] of [[140,-3.2],[149,-.053],[176,-3.196]]) {
    const mesh=glb[id];
    let found=false;
    for(let k=0;k<mesh.vertices.length/3;k++) {
      if(mesh.colours[4*k]!==10 || mesh.colours[4*k+1]!==40 || mesh.colours[4*k+2]!==55) continue;
      assert.ok(Math.abs(mesh.vertices[3*k+1]-level)<.0001);
      found=true;
    }
    assert.equal(found,true);
    for(const angle of [-.52,0,.3]) {
      const cam=new THREE.PerspectiveCamera(54,1.85,.092,4700);
      const virtual=new THREE.PerspectiveCamera();
      cam.position.set(-28,5,316);
      cam.rotation.set(-.22,-1.35,angle,"YXZ");
      assert.ok(mirrorPose(cam,virtual,level));
      const point=new THREE.Vector3(18,level,309);
      const real=point.clone().project(cam);
      const mirror=point.clone().project(virtual);
      assert.ok(Math.abs(real.x-mirror.x)<1e-7);
      assert.ok(Math.abs(real.y+mirror.y)<1e-7);
      assert.ok(point.clone().setY(level+1).project(virtual).z>-1);
      assert.ok(point.clone().setY(level-1).project(virtual).z<-1);
    }
  }
});
