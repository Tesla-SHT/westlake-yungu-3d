import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { up } from './route.js'

const point = (...args) => new T.Vector3(...args)
function enamel(color, highlight = 0x575857) {
  const material = new T.MeshPhongMaterial({ color, shininess: 52, specular: highlight })
  material.userData.track = true
  return material
}
const vermilion = enamel(0xd93f21)
const graphite = enamel(0x122438, 0x303942)
const chrome = enamel(0x92a6ae, 0xffffff)
const enamelWhite = enamel(0xeee5d1)
const amber = new T.MeshBasicMaterial({ color: 0xffcd6b })
const LED = new T.MeshBasicMaterial({ color: 0xe0ffff })
const rubber = enamel(0x121821, 0x24262f)

const column = enamel(0x365268)
const supportInterval = 19

export function buildTrack(group, { basis, length }) {
  const dummy = new T.Object3D()
  const tube = new T.CylinderGeometry(1, 1, 1, 10)
  const count = Math.ceil(length / 1.28)
  function assemble(mesh, matrix) {
    mesh.setMatrixAt(mesh.count++, matrix)
  }
  function batch(geometry, material, n) {
    const mesh = new T.InstancedMesh(geometry, material, n)
    group.add(mesh)
    mesh.count = 0
    return mesh
  }
  const running = batch(tube, chrome, 2 * count)
  const lower = batch(tube, vermilion, 2 * count)
  const ribs = batch(new T.BoxGeometry(2.06, 0.108, 0.173), graphite, count)
  const lash = batch(new T.BoxGeometry(1.96, 0.031, 0.083), amber, Math.ceil(count / 8))
  const spine = batch(tube, vermilion, count)
  const web = batch(new T.CylinderGeometry(1, 1, 1, 6), graphite, 2 * count)
  const supports = Math.ceil(count / supportInterval)
  const legs = batch(tube, column, supports * 4)
  const collar = batch(tube, chrome, supports)
  const inset = batch(tube, LED, supports)
  function beam(mesh, a, b, r) {
    const delta = b.clone().sub(a)
    dummy.position.lerpVectors(a, b, 0.5)
    dummy.scale.set(r, delta.length() + 0.006, r)
    dummy.quaternion.setFromUnitVectors(up, delta.normalize())
    dummy.updateMatrix()
    assemble(mesh, dummy.matrix)
  }
  const offset = (f, x, y) => f.p.clone().addScaledVector(f.right, x).addScaledVector(f.normal, y)
  const unit = point(1, 1, 1)
  let a = basis(0)
  for (let i = 0; i < count; i++) {
    const b = basis(((i + 1) * length) / count)
    for (const side of [-1, 1]) {
      beam(running, offset(a, side * 0.88, 0), offset(b, side * 0.88, 0), 0.078)
      beam(lower, offset(a, side * 0.88, -0.13), offset(b, side * 0.88, -0.13), 0.105)
      beam(web, offset(a, side * 0.82, -0.22), offset(b, 0, -0.72), 0.054)
    }
    beam(spine, offset(a, 0, -0.72), offset(b, 0, -0.72), 0.19)
    assemble(ribs, new T.Matrix4().compose(offset(a, 0, -0.215), a.rot, unit))
    if (i % 8 === 0) assemble(lash, new T.Matrix4().compose(offset(a, 0, -0.149), a.rot, unit))
    if (i % supportInterval === 0) {
      const hub = offset(a, 0, -0.75).addScaledVector(up, -4.6)
      const height = (y) => hub.clone().addScaledVector(up, y)
      // Span the playing surface from the two sidelines. Keep the goal
      // mouths and the centre circle free of vertical supports.
      if (Math.abs(hub.x - 455.24) < 36 && Math.abs(hub.z - 195.53) < 54) {
        for (const side of [-1, 1]) {
          const foot = point(455.24 + 44 * side, 0, hub.z)
          beam(legs, hub, foot, 0.39)
        }
      } else {
        beam(legs, hub, point(hub.x, -4, hub.z), 0.36)
      }
      for (const sign of [-1, 1])
        beam(legs, height(-0.18), offset(basis((i * length) / count + sign * 3.8), 0, -0.72), 0.19)
      beam(collar, height(-0.98), height(-0.46), 0.41)
      beam(inset, height(-0.9), height(-0.77), 0.416)
    }
    a = b
  }
}

export function train() {
  const car = new T.Group()
  function part(geometry, mat, x, y, z) {
    const mesh = new T.Mesh(geometry, mat)
    mesh.position.set(x, y, z)
    car.add(mesh)
    return mesh
  }
  function block(x, y, z, w, h, d, mat, r = 0.035) {
    return part(new RoundedBoxGeometry(w, h, d, 2, r), mat, x, y, z)
  }
  function rod(points, r, mat) {
    const arc = new T.CatmullRomCurve3(points.map((p) => point(...p)))
    return part(new T.TubeGeometry(arc, 32, r, 12, false), mat, 0, 0, 0)
  }
  block(0, 0.37, 0, 1.91, 0.33, 2.7, graphite, 0.13)
  block(0, 0.56, 0, 2, 0.38, 2.71, vermilion, 0.16)
  block(0, 0.74, -1.07, 1.96, 0.54, 0.56, vermilion, 0.19).rotation.x = -0.21
  block(0, 0.915, -1.08, 1.85, 0.27, 0.46, graphite, 0.13)
  block(0, 0.77, -1.356, 1.55, 0.063, 0.038, LED)
  block(0, 0.6, 1.31, 1.75, 0.21, 0.12, rubber)
  block(0, 0.67, 1.36, 0.86, 0.04, 0.04, amber)
  for (const sign of [-1, 1]) {
    const side = sign * 0.925
    block(side, 0.8, 0, 0.17, 0.59, 2.5, vermilion, 0.076)
    block(side, 1.05, 0, 0.19, 0.12, 2.25, enamelWhite, 0.05)
    block(side * 1.09, 0.64, 0, 0.026, 0.064, 2.29, enamelWhite)
    block(side * 0.69, 0.55, 1.37, 0.4, 0.073, 0.043, LED)
    const seat = sign * 0.432
    block(seat, 0.794, 0.23, 0.74, 0.19, 1.12, rubber, 0.093)
    block(seat, 1.274, 0.77, 0.785, 1.07, 0.259, graphite, 0.126).rotation.x = 0.15
    block(seat, 1.65, 0.85, 0.66, 0.467, 0.3, vermilion, 0.13)
    block(seat, 1.66, 0.74, 0.52, 0.36, 0.16, rubber, 0.08)
    for (const k of [-1, 1]) {
      const x = seat + k * 0.266
      rod(
        [
          [x, 1.51, 0.77],
          [x, 1.55, 0.49],
          [x, 1.22, 0.23],
          [x, 1.07, 0.12],
          [x, 0.84, 0.17],
        ],
        0.071,
        rubber,
      )
      const z = k * 0.93
      part(new T.CylinderGeometry(0.16, 0.16, 0.23, 20), rubber, side * 0.95, 0.238, z).rotation.z =
        Math.PI / 2
      part(
        new T.CylinderGeometry(0.105, 0.105, 0.24, 20),
        chrome,
        side * 0.95,
        0.238,
        z,
      ).rotation.z = Math.PI / 2
    }
  }
  rod(
    [
      [-0.78, 0.79, -0.86],
      [-0.71, 1.086, -0.91],
      [-0.55, 1.132, -0.92],
      [0, 1.14, -0.92],
      [0.55, 1.132, -0.92],
      [0.71, 1.086, -0.91],
      [0.78, 0.79, -0.86],
    ],
    0.038,
    chrome,
  )
  for (const sign of [-1, 1]) {
    const x = 0.389 * sign
    part(new T.CylinderGeometry(0.054, 0.054, 0.32, 20), rubber, x, 1.138, -0.92).rotation.z =
      Math.PI / 2
    for (const d of [-0.167, 0.167]) {
      part(new T.CylinderGeometry(0.056, 0.056, 0.019, 20), amber, x + d, 1.138, -0.92).rotation.z =
        Math.PI / 2
    }
    for (let i = 0; i < 11; i++) {
      part(
        new T.CylinderGeometry(0.056, 0.056, 0.008, 18),
        graphite,
        x + (i - 5) * 0.026,
        1.138,
        -0.92,
      ).rotation.z = Math.PI / 2
    }
  }
  return car
}
