import test from "node:test";
import assert from "node:assert/strict";
import {gunzipSync} from "node:zlib";
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {Floor} from "../src/floor.js";
import {Walker} from "../src/walk.js";
import {places,mapPlaces} from "../src/places.js";

const floor=new Floor(gunzipSync(readFileSync("assets/floor.gz")));

test("Every advertised destination has a valid landing and a named view",()=>{
  const hero=new Walker(floor);
  for (const spot of [...places,...mapPlaces]) {
    assert.ok(hero.warp(spot),spot.name);
    assert.equal(hero.place.id,spot.id,spot.name);
    if (!spot.y) {
      assert.notEqual(floor.standingAt(hero.position.x,hero.position.z),null,spot.name);
      assert.ok(Math.hypot(hero.position.x-spot.x,hero.position.z-spot.z)<8,spot.name);
    }
    assert.equal(hero.flying,Boolean(spot.y));
  }
});

test("A sprint cannot tunnel through the name stone, and its west side is passable",()=>{
  const p=floor.closest(-5.65,524);
  floor.move(p,0,-60);
  assert.ok(p.z>=501.79 && p.z<=502.68);
  floor.move(p,-10,0);
  assert.ok(p.x< -14.5);
  floor.move(p,0,-28);
  assert.ok(p.z<476);
});

test("The reflection pool and open canal have no walking surface",()=>{
  assert.equal(floor.sample(-5.65,446),null);
  assert.equal(floor.sample(-27,307),null);
  const p=floor.closest(-5.65,467);
  floor.move(p,0,-57);
  assert.ok(p.z>460 && p.z<463);
});

test("A low frame rate does not block either bank of the west road bridge",()=>{
  for (let x=-72;x<=-69;x+=.5) {
    const p=floor.closest(x,337);
    floor.move(p,0,-78);
    assert.ok(Math.abs(p.z-259)<.02);
    floor.move(p,0,78);
    assert.ok(Math.abs(p.z-337)<.02);
  }
});

test("Free flight respects site bounds and can land from the overview",()=>{
  const hero=new Walker(floor);
  hero.warp(places.at(-1));
  assert.equal(hero.flying,true);
  assert.ok(hero.toggleFlight());
  assert.ok(Math.abs(hero.y-hero.position.elevation-hero.eye)<.0001);
  hero.toggleFlight();
  hero.keys.add("KeyE");
  hero.keys.add("KeyW");
  for(let j=0;j<1400;j++) hero.update(.06,true);
  assert.ok(hero.y<=390);
  assert.ok(hero.position.z>=floor.top+7.999);
  hero.halt();
  assert.ok(!hero.active);
});

test("Browser photo spheres and walking camera centres stay registered",()=>{
  const catalog=JSON.parse(readFileSync("assets/panorama/views.json","utf8"));
  assert.deepEqual(Object.keys(catalog).sort(),places.map(item=>item.id).sort());
  for (const place of places) {
    const here=new Walker(floor);
    here.warp(place);
    assert.deepEqual(Object.keys(catalog[place.id]).sort(),["day","dusk","snow"]);
    for (const [weather,image] of Object.entries(catalog[place.id])) {
      assert.equal(image.filename,place.id+"-"+weather+".webp");
      assert.equal(image.width,5760);
      const bytes=readFileSync("assets/panorama/"+image.filename);
      assert.equal(createHash("sha256").update(bytes).digest("hex"),image.sha256);
      assert.equal(bytes.toString("ascii",8,12),"WEBP");
      const [x,y,z]=image.center;
      assert.ok(Math.hypot(here.position.x-x,here.position.z+y,here.y-z)<.015,place.id);
      assert.equal(image.width,2*image.height);
    }
  }
});

test("The approaches meet the road and both bridge crests follow the design",()=>{
  for (const [x,mid,rise] of [[60.7,303.2,1.30],[-70.8,301.27,1.08]]) {
    const crown=floor.standingAt(x,mid);
    const p=floor.closest(x,mid+32);
    for (const side of [-1,1]) {
      const approach=floor.standingAt(x,mid+side*26);
      assert.ok(Math.abs(crown-approach-rise)<.045);
      assert.ok(floor.standingAt(x,mid+side*12)>approach+.50);
      floor.move(p,0,side*64);
      assert.ok(Math.abs(p.z-mid-side*32)<.02);
    }
  }
});

test("The library bank has stairs down to the last dry landing",()=>{
  const p=floor.closest(-96,-270);
  floor.move(p,0,-10);
  assert.ok(Math.abs(p.z+280)<.02 && p.elevation< -2.3);
  floor.move(p,0,10);
  assert.ok(Math.abs(p.z+270)<.02 && p.elevation>-.10);
});

test("Walk the four flights at the sports hall, turn onto the terrace and return",()=>{
  const p=floor.closest(382,93.14);
  const origin=p.elevation;
  for (let flight=1;flight<=4;flight++) {
    const landing=392+flight*13.25;
    floor.move(p,landing-p.x,0);
    assert.ok(Math.abs(p.x-landing)<.02);
    assert.ok(Math.abs(p.elevation-(.102+flight*(13.46-.102)/4))<.07);
  }
  floor.move(p,3,0);
  floor.move(p,0,-5);
  assert.ok(Math.abs(p.z-88.14)<.02);
  assert.ok(Math.abs(p.elevation-13.46)<.07);
  assert.equal(floor.sample(448,80),null);
  floor.move(p,0,5);
  floor.move(p,-66,0);
  assert.ok(Math.abs(p.x-382)<.02);
  assert.equal(p.elevation,origin);
});

test("Lattice ribs leave a clear walking lane between the two banks",()=>{
  for (const z of [-154,-153,-152]) {
    const p=floor.closest(-268,z);
    floor.move(p,69,.3);
    assert.ok(Math.abs(p.x+199)<.02);
    floor.move(p,-69,-.3);
    assert.ok(Math.abs(p.x+268)<.02);
  }
});

function walkTo(p,x,north) {
  floor.move(p,x-p.x,-north-p.z);
  assert.ok(Math.hypot(p.x-x,p.z+north)<.02,
    `Stopped at ${p.x},${-p.z} before ${x},${north}`);
}

test("All three library approaches support three lanes in both directions",()=>{
  for (const offset of [-1,0,1]) {
    for (const [x,y,endX,endY] of [
      // Use the open lanes on both sides of the freestanding name wall.
      [-48.3+2*offset,144,-48.3+2*offset,171],
      [-52.7+offset,249,-52.7+offset,225],
      [-123,154.12+offset,-99,154.12+offset]
    ]) {
      const p=floor.closest(x,-y);
      const start=p.elevation;
      walkTo(p,endX,endY);
      assert.ok(Math.abs(p.elevation-5.81)<.07);
      walkTo(p,x,y);
      assert.equal(p.elevation,start);
    }
  }
});

test("The door is reachable from both the open and the covered library stairs",()=>{
  for (const path of [
    [[-49.75,144],[-49.75,182.5],[-61.5,182.5],[-61.5,188]],
    [[-52.7,249],[-52.7,207.25],[-61.5,207.25],[-61.5,188]]
  ]) {
    const p=floor.closest(path[0][0],-path[0][1]);
    for (const [x,y] of path) walkTo(p,x,y);
    assert.ok(Math.abs(p.elevation-5.81)<.07);
    for (const [x,y] of path.reverse()) walkTo(p,x,y);
  }
  assert.equal(floor.sample(-54,-203),null);
});

test("The west staircase turns onto level three and stops at the recessed doors",()=>{
  const p=floor.closest(-123,-154.12);
  walkTo(p,-77.91,154.12);
  assert.ok(Math.abs(p.elevation-10.043)<.07);
  walkTo(p,-77.91,167.24);
  assert.ok(Math.abs(p.elevation-12.159)<.07);
  floor.move(p,0,-4);
  assert.ok(-p.z<168.02);
  walkTo(p,-77.91,154.12);
  walkTo(p,-123,154.12);
});

test("The north bridge keeps both side lanes clear of the central opening",()=>{
  for(const x of [-12,3]){
    const p=floor.closest(x,-250);
    walkTo(p,x,380);
    walkTo(p,x,250);
  }
  const p=floor.closest(-5,-303);
  floor.move(p,0,-43);
  assert.ok(-p.z<321);
});
