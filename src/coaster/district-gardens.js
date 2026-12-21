import * as T from 'three'

// The neighbourhood elevation grid has a depression underneath the detailed
// campus. Continue its edge into a narrow verge outside the surveyed area.
// Tree groups and path lights here are illustrative, like the district blocks.
export function plantDistrict(scene) {
  const district = scene.getObjectByName('周边城市 · 估算')
  const land = scene.getObjectByName('远景地形')
  if (!district || !land) return
  const parent = land.parent
  const trees = new Map()
  parent.traverse((o) => {
    const u = o.material?.uniforms
    if (!u?.forest || !u.species) return
    trees.set(u.species.value, o)
  })
  const species = [0, 1, 2, 3, 4, 10].filter((id) => trees.has(id))
  if (!species.length) return
  const matrix = new T.Matrix4()
  const blocks = []
  for (let i = 0; i < district.count; i++) {
    district.getMatrixAt(i, matrix)
    const m = matrix.elements
    if (Math.abs(m[12]) > 1040 || Math.abs(m[14]) > 1040) continue
    blocks.push({
      x: m[12],
      z: m[14],
      halfX: Math.abs(m[0]) * 0.5 + Math.abs(m[8]) * 0.5 + 2,
      halfZ: Math.abs(m[2]) * 0.5 + Math.abs(m[10]) * 0.5 + 2,
    })
  }

  const grid = land.geometry
  const coords = grid.attributes.position
  const { width, widthSegments } = grid.parameters
  const step = width / widthSegments
  function ground(x, z) {
    const a = (x + width / 2) / step,
      b = (z + width / 2) / step
    const i = Math.floor(a) + Math.floor(b) * (widthSegments + 1)
    const t = a % 1,
      f = b % 1
    return T.MathUtils.lerp(
      T.MathUtils.lerp(coords.getY(i), coords.getY(i + 1), t),
      T.MathUtils.lerp(coords.getY(i + widthSegments + 1), coords.getY(i + widthSegments + 2), t),
      f,
    )
  }

  let seed = 1222
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const patches = new Map()
  const lamps = []
  function plant(x, z, scale, edge = false) {
    if (!edge && blocks.some((b) => Math.abs(b.x - x) < b.halfX && Math.abs(b.z - z) < b.halfZ)) return
    const id = species[Math.floor(random() * species.length)]
    const key = id + '/' + Math.floor(x / 390) + '/' + Math.floor(z / 390)
    if (!patches.has(key)) patches.set(key, { id, locations: [] })
    patches.get(key).locations.push([x, edge ? -0.45 : ground(x, z) - 0.15, z, scale])
  }
  for (let i = -550; i < 566; i += 7.8) {
    const jitter = () => random() * 1.6 - 0.8
    const scale = () => 0.75 + 0.36 * random()
    if (Math.abs(i) > 14) {
      plant(i, 566.4 + jitter(), scale(), true)
      plant(i, -575.4 + jitter(), scale(), true)
    }
    plant(-548 + jitter(), i, scale(), true)
    plant(564 + jitter(), i, scale(), true)
    if (Math.round((i + 550) / 7.8) % 4 === 0) {
      lamps.push(i, 4.8, 565, i, 4.8, -574, 563, 4.8, i, -547, 4.8, i)
    }
  }
  for (let i = 0; i < 4700; i++) {
    const u = (random() - 0.5) * 1700
    const v = 580 + random() ** 1.5 * 270
    const [x, z] = [
      [u, v],
      [u, -v],
      [v, u],
      [-v, u],
    ][i % 4]
    // Leave gaps for the roads between the clumps.
    if (Math.abs((Math.abs(u) % 135) - 68) < 10 || Math.abs((v % 106) - 55) < 7) continue
    plant(x, z, 0.6 + random() * 0.76)
  }
  for (const { id, locations } of patches.values()) {
    const tree = trees.get(id)
    const row = new T.InstancedMesh(tree.geometry, tree.material, locations.length)
    row.name = '周边绿化 · 估算'
    row.renderOrder = tree.renderOrder
    locations.forEach(([x, y, z, scale], i) => {
      row.setMatrixAt(i, matrix.makeScale(scale, scale, scale).setPosition(x, y, z))
    })
    row.computeBoundingSphere()
    row.boundingSphere.radius += 14
    parent.add(row)
  }
  const light = scene.getObjectByName('云谷与周边街灯')
  if (!light) return
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(lamps, 3))
  geometry.setAttribute('power', new T.BufferAttribute(new Float32Array(lamps.length / 3).fill(1.04), 1))
  const glow = new T.Points(geometry, light.material)
  glow.renderOrder = 3
  parent.add(glow)
  const posts = new T.InstancedMesh(
    new T.CylinderGeometry(0.062, 0.112, 6, 6),
    new T.MeshBasicMaterial({ color: 0x434950 }),
    lamps.length / 3,
  )
  for (let i = 0; i < lamps.length; i += 3)
    posts.setMatrixAt(i / 3, matrix.makeTranslation(lamps[i], 1.75, lamps[i + 2]))
  parent.add(posts)
}
