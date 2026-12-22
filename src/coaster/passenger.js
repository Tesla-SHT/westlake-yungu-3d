import * as T from 'three'
import { up } from './route.js'

// Compute the view from the rail, so the live ride and film take the same
// turn even at different rendering rates. The camera stays in the front seat.
function viewAt({ length, at, basis, section }, s) {
  const { p, normal, forward } = basis(s)
  const eye = p.clone().addScaledVector(normal, 2.08)
  const direction = at(s + 17)
    .addScaledVector(normal, 1.26)
    .sub(eye)
    .normalize()
  // On the final bend let the illuminated south portal come into view
  // before the track straightens. Leave the two ends tangent at the seam.
  if (s > length - 216) {
    const f =
      T.MathUtils.smootherstep(s, length - 216, length - 104) *
      (1 - T.MathUtils.smootherstep(s, length - 56, length))
    const gate = new T.Vector3(-6, 9, 480).sub(eye).normalize()
    const turn = new T.Quaternion().setFromUnitVectors(direction, gate)
    direction.applyQuaternion(new T.Quaternion().slerp(turn, 0.83 * f))
  }
  const zone = section(s)
  const roll = normal.clone().lerp(up, 0.43)
  if (!zone || !zone.stop.focus) return { direction, roll, zoom: 0 }

  const { stop, weight } = zone
  const target = stop.aim.clone().sub(eye).normalize()
  const turn = new T.Quaternion().setFromUnitVectors(direction, target)
  const angle = 2 * Math.acos(T.MathUtils.clamp(turn.w, -1, 1))
  // Let the landmark slide out of frame once it passes the rider's shoulder.
  const ahead = T.MathUtils.smoothstep(target.dot(forward), -0.88, -0.24)
  const focus = weight * stop.focus * ahead
  const amount = focus * Math.min(1, 1.52 / Math.max(angle, 0.001))
  direction.applyQuaternion(new T.Quaternion().slerp(turn, amount))
  roll.lerp(up, focus)
  const zoom = stop.id === 'beacon' || stop.id === 'college' ? 0.26 : 1
  return { direction, roll, zoom: focus * zoom }
}

export function passengerView(route) {
  const { length } = route
  // A centred spatial filter anticipates curves and rounds off the start and
  // end of a pan. Circular indexing also smooths the return to the south gate.
  const count = Math.ceil(length / 2)
  const samples = Array.from({ length: count }, (_, i) => viewAt(route, (length * i) / count))
  const path = samples.map((_, i) => {
    const direction = new T.Vector3()
    const roll = new T.Vector3()
    let zoom = 0,
      sum = 0
    for (let j = -24; j <= 24; j++) {
      const sample = samples[(i + j + count) % count]
      const weight = Math.exp(-0.5 * (j / 8.6) ** 2)
      direction.addScaledVector(sample.direction, weight)
      roll.addScaledVector(sample.roll, weight)
      zoom += weight * sample.zoom
      sum += weight
    }
    return { direction: direction.normalize(), roll: roll.normalize(), zoom: zoom / sum }
  })
  return (s, camera, velocity) => {
    const i = (s * count) / length
    const a = path[Math.floor(i)]
    const b = path[(Math.floor(i) + 1) % count]
    const t = i % 1
    const zoom = T.MathUtils.lerp(a.zoom, b.zoom, t)
    camera.fov = T.MathUtils.lerp(65 + velocity * 0.25, 55, zoom)
    camera.up.lerpVectors(a.roll, b.roll, t)
    return new T.Vector3().lerpVectors(a.direction, b.direction, t).add(camera.position)
  }
}
