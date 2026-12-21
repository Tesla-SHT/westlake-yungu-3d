import assert from "node:assert/strict";
import { test } from "node:test";
import { Group, PerspectiveCamera } from "three";
import coaster from "../src/coaster/coaster.js";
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
