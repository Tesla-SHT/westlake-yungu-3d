import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { gunzipSync } from "node:zlib";
import { MathUtils, PerspectiveCamera, Scene } from "three";
import { makeRanges } from "../src/horizon/ranges.js";
import { mapPlaces } from "../src/places.js";

const files = {
  binary(name) {
    const raw = gunzipSync(readFileSync(new URL("../assets/horizon/" + name + ".gz", import.meta.url)));
    return raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength);
  }
};

test("the west station viewpoint keeps moving trains and scales the mountain meshes to the viewport", async () => {
  const scene = new Scene();
  const material = { uniforms: { outside: { value: null }, beneath: { value: null } } };
  const totals = await makeRanges(scene, files, {}, material);
  const spot = mapPlaces.find(place => place.id === "skyline");
  const camera = new PerspectiveCamera(spot.fov, 16 / 9, 12, 36000);
  camera.position.set(spot.x, spot.y, spot.z);
  camera.rotation.set(MathUtils.degToRad(spot.pitch), -MathUtils.degToRad(spot.bearing), 0, "YXZ");
  camera.updateMatrixWorld();

  const { landscape, far } = scene.userData;
  landscape(camera, 900, 0, true);
  assert.ok(far.stats.terrainFull > 0 && far.stats.terrainFull < totals.terrain);
  assert.ok(far.stats.city > 0 && far.stats.city <= totals.skyline + totals.planned);
  const desktop = far.stats.terrain;
  const cars = scene.children.filter(mesh => mesh.isInstancedMesh);
  const train = cars.find(mesh => mesh.visible);
  const x = train.instanceMatrix.array[12];
  landscape(camera, 900, 1, false);
  assert.ok(train.visible && Math.abs(train.instanceMatrix.array[12] - x) > 1);
  for (const mesh of cars) {
    assert.ok(mesh.count <= mesh.instanceMatrix.count);
    assert.ok(mesh.instanceMatrix.array.subarray(0, mesh.count * 16).every(Number.isFinite));
  }

  landscape(camera, 350, 1, true);
  assert.ok(far.stats.terrain > 0 && far.stats.terrain < desktop);
  for (const { geometry, visible, isInstancedMesh } of scene.children) {
    if (!visible || isInstancedMesh) continue;
    const { start, count } = geometry.drawRange;
    assert.ok(start >= 0 && count > 0 && count % 3 === 0);
    assert.ok(start + count <= (geometry.index ?? geometry.attributes.position).count);
  }
  // Once the train leaves the view the old instance transforms must stop drawing.
  landscape(camera, 900, 50, false);
  assert.ok(cars.every(mesh => !mesh.visible && mesh.count === 0));
});
