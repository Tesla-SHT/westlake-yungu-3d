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
