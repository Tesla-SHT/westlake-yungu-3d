import assert from "node:assert/strict";
import { test } from "node:test";
import { Group, PerspectiveCamera } from "three";
import coaster from "../src/coaster/coaster.js";
import { routes } from "../src/coaster/route.js";
import score from "../src/coaster/sync.json" with { type: "json" };

test("the ride starts on the track, follows the film and can reverse across the south gate", () => {
  const camera = new PerspectiveCamera();
  const ride = coaster(new Group(), camera);
  const { route } = ride;
  const tick = direction => ride.step(1 / score.fps, direction);
  route.jump(0);
  for (let i = 1; i < score.distance.length; i++) {
    tick(1);
    assert.ok(route.distance() > score.distance[i - 1]);
    assert.ok(Math.abs(route.distance() - score.distance[i]) < 0.00001);
  }
  tick(1);
  assert.ok(route.distance() >= 0 && route.distance() < 1);
  for (let i = 0; i < score.fps; i++) tick(-1);
  assert.ok(route.distance() < route.length && route.distance() > route.length - 65);
  const before = route.distance();
  tick(-1);
  assert.ok(route.distance() < before);
  for (const stop of route.stops) {
    route.jump(stop.start);
    tick(1);
    assert.ok(route.distance() > stop.start && route.distance() < stop.start + 2);
    ride.frame();
    assert.ok(camera.matrixWorld.elements.every(Number.isFinite));
  }
  const current = route.distance();
  const facing = camera.quaternion.clone();
  ride.drag(65, 22);
  tick(0);
  ride.frame();
  assert.equal(route.distance(), current);
  assert.ok(facing.angleTo(camera.quaternion) > 0.01);
  ride.centre();
  ride.frame();
  assert.ok(facing.angleTo(camera.quaternion) < 0.00001);
});

test("switching lines replaces the track and keeps every station reachable in both directions", () => {
  const group = new Group();
  const camera = new PerspectiveCamera();
  const ride = coaster(group, camera);
  const lengths = new Set();
  const railCount = () => {
    let count = 0;
    group.traverse(mesh => { if (mesh.isInstancedMesh) count++; });
    return count;
  };
  const originalCount = railCount();
  assert.ok(originalCount > 0);
  for (const line of [...routes, routes[0]]) {
    ride.selectRoute(line);
    const {route} = ride;
    lengths.add(route.length);
    assert.equal(route.distance(), 0);
    assert.equal(route.stops[0].id, "gate");
    assert.equal(route.id, line.id);
    assert.equal(railCount(), originalCount, "previous rails must be removed");
    for (const stop of route.stops) {
      route.jump(stop.center);
      assert.equal(route.section(route.distance()).stop.id, stop.id);
      ride.frame();
      assert.ok(camera.position.distanceTo(route.at(stop.center)) < 2.1);
      assert.ok(camera.quaternion.toArray().every(Number.isFinite));
    }
    const location = route.at(route.length * .37);
    const nearest = route.nearestDistance(location.x, location.z);
    assert.ok(route.at(nearest).distanceTo(location) <= 1.01);
    route.jump(route.length - .01);
    ride.step(.05, 1);
    assert.ok(route.distance() < 4);
    for (let i = 0; i < 12; i++) ride.step(.05, -1);
    assert.ok(route.distance() > route.length - 40);
    assert.ok(route.distance() < route.length);
  }
  assert.equal(lengths.size, 4);
});
