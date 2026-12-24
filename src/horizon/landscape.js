import * as T from 'three'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'

// Each tile shares its full set of vertices at every level. Only the range
// of indices changes, without uploads or a material switch during the ride.
export function distanceBudget(scene) {
  const tiles = []
  const clip = new T.Matrix4()
  const view = new T.Frustum()
  const stats = { terrain: 0, city: 0, visible: 0, levels: [0, 0, 0], changes: 0 }
  const full = new URLSearchParams(globalThis.location?.search).get('lod') === 'full'
  const point = new T.Vector3()
  function register(mesh, box, levels, kind) {
    mesh.frustumCulled = false
    const allowance = kind === 'terrain' ? 0.92 : 0.42
    tiles.push({ mesh, box, levels, kind, allowance, index: -1 })
    scene.add(mesh)
  }
  function update(eye, height, reset, audit) {
    clip.multiplyMatrices(eye.projectionMatrix, eye.matrixWorldInverse)
    view.setFromProjectionMatrix(clip)
    const focal = height * 0.5 * eye.projectionMatrix.elements[5]
    stats.visible = stats.terrain = stats.city = stats.changes = 0
    stats.terrainFull = stats.cityFull = 0
    stats.levels.fill(0)
    for (const tile of tiles) {
      const { mesh, box, levels, kind, allowance } = tile
      mesh.visible = view.intersectsBox(box)
      if (!mesh.visible) {
        tile.index = -1
        continue
      }
      // Use the closest point on each box so large sections do not lose
      // detail as the camera approaches a corner.
      box.clampPoint(eye.position, point)
      const range = Math.max(1, point.distanceTo(eye.position))
      const projection = focal / range
      const limit = allowance / projection
      let index = 0
      if (!full) {
        for (let k = 1; k < levels.length; k++) {
          const pad = reset || tile.index < 0 ? 1 : k > tile.index ? 0.87 : 1.1
          if (levels[k].error <= limit * pad) index = k
        }
      }
      if (index !== tile.index) {
        if (tile.index >= 0 && !reset) stats.changes++
        if (audit) audit(tile, index)
        tile.index = index
        mesh.geometry.setDrawRange(levels[index].start, levels[index].count)
      }
      if (kind === 'terrain') {
        stats.levels[index]++
        stats.terrainFull += levels[0].count / 3
      } else stats.cityFull += levels[0].count / 3
      stats[kind] += levels[index].count / 3
      stats.visible++
    }
  }
  return { register, update, view, stats, full }
}

export async function ridges(read, surface, material, budget) {
  await MeshoptDecoder.ready
  const [sectors] = read(Uint32Array, 1)
  const point = new T.Vector3()
  let total = 0
  for (let tile = 0; tile < sectors; tile++) {
    const levels = [],
      arrays = []
    let start = 0
    for (let k = 0; k < 3; k++) {
      const [count, length] = read(Uint32Array, 2)
      const [error] = read(Float32Array, 1)
      const stream = read(Uint8Array, (length + 3) & ~3).subarray(0, length)
      const output = new Uint32Array(count)
      MeshoptDecoder.decodeIndexBuffer(new Uint8Array(output.buffer), count, 4, stream)
      levels.push({ count, error, start })
      arrays.push(output)
      start += count
    }
    const geometry = new T.BufferGeometry()
    const indices = new Uint32Array(start)
    levels.forEach((level, i) => indices.set(arrays[i], level.start))
    geometry.setIndex(new T.BufferAttribute(indices, 1))
    geometry.setAttribute('position', surface.attributes.position)
    geometry.setAttribute('normal', surface.attributes.normal)
    const bounds = new T.Box3()
    for (const id of arrays[0])
      bounds.expandByPoint(point.fromBufferAttribute(surface.attributes.position, id))
    geometry.boundingBox = bounds
    geometry.boundingSphere = bounds.getBoundingSphere(new T.Sphere())
    const mesh = new T.Mesh(geometry, material)
    mesh.name = '杭州远山 · 分区地形'
    mesh.renderOrder = 3
    budget.register(mesh, bounds, levels, 'terrain')
    total += levels[0].count / 3
  }
  return total
}
