import * as T from 'three'
import { routes, up } from './route.js'
import { passengerView } from './passenger.js'
import { buildTrack, train } from './train.js'
import { drawCallout } from './landmarks.js'
import score from './sync.json' with { type: 'json' }

const { fps } = score

// Preserve the film's exact timings on the original line. For the other
// lines, sample a speed profile once so reversing retraces the same ride.
function distances(route) {
  if (route.id === 'campus') return score.distance
  const samples = [0]
  let s = 0
  while (s < route.length) {
    const p = route.at(s)
    const bend = route
      .at(s - 24)
      .add(route.at(s + 24))
      .addScaledVector(p, -2)
      .length()
    const velocity = Math.max(16, route.cruise + (45 - p.y) * 0.28 - bend * 0.46)
    s += velocity / fps
    if (s < route.length) samples.push(s)
  }
  return samples
}

function frameAt(metres, distance) {
  let lo = 0
  let hi = distance.length - 1
  while (hi - lo > 1) {
    const mid = Math.floor((lo + hi) / 2)
    if (distance[mid] <= metres) lo = mid
    else hi = mid
  }
  return lo + (metres - distance[lo]) / (distance[hi] - distance[lo])
}

export default function coaster(group, camera) {
  const rails = new T.Group()
  group.add(rails)
  const first = train()
  const cars = [first, first.clone(), first.clone()]
  group.add(...cars)
  let route, lookAhead, distance, last, lapFrames
  const glance = new T.Vector2()
  const turn = new T.Vector2()
  let cursor = 0
  let s = 0
  let speed = 0
  let view = 0
  let rate = 1

  function selectRoute(line) {
    if (line.id === route?.id) return
    // Materials are shared with the cars and the seasonal lighting shaders.
    const geometries = new Set()
    for (const mesh of rails.children) {
      mesh.dispose()
      geometries.add(mesh.geometry)
    }
    for (const geometry of geometries) geometry.dispose()
    rails.clear()
    buildTrack(rails, line)
    route = { ...line, distance: () => s, jump }
    lookAhead = passengerView(route)
    distance = distances(route)
    last = distance.length - 1
    lapFrames = last + (route.length - distance[last]) / (distance[last] - distance[last - 1])
    jump(0)
  }
  selectRoute(routes[0])

  function drag(x, y) {
    turn.x -= x * 0.004
    turn.y = T.MathUtils.clamp(turn.y - y * 0.003, -1.2, 1.2)
  }
  function centre() {
    turn.set(0, 0)
    glance.set(0, 0)
  }
  function jump(metres) {
    centre()
    s = T.MathUtils.euclideanModulo(metres, route.length)
    cursor = frameAt(s, distance)
    speed = 0
    rate = 1
    view = 0
  }
  function step(dt, direction) {
    glance.lerp(turn, 1 - Math.exp(-dt * 17))
    if (direction === 0) return
    // Brake through zero before switching direction.
    rate += T.MathUtils.clamp(direction - rate, -5 * dt, 5 * dt)
    cursor += rate * dt * fps
    if (cursor >= lapFrames) cursor -= lapFrames
    if (cursor < 0) cursor += lapFrames
    const i = Math.min(last - 1, Math.floor(cursor))
    const delta = distance[i + 1] - distance[i]
    s = Math.min(route.length - 1e-6, distance[i] + (cursor - i) * delta)
    speed = delta * fps * Math.abs(rate)
  }
  function frame() {
    const { at, basis } = route
    const { p, normal, right, forward } = basis(s)
    cars.forEach((car, i) => {
      const f = basis(s - 2.92 * i)
      car.position.copy(f.p)
      car.quaternion.copy(f.rot)
    })
    camera.up.copy(normal).lerp(up, 0.24)
    camera.fov = 65 + speed * 0.25
    camera.position.copy(p).addScaledVector(normal, 2.08).addScaledVector(forward, 0.005)
    let aim = at(s + 10).addScaledVector(normal, 1.46)
    if (view === 1) {
      camera.position.copy(at(s - 14)).addScaledVector(normal, 5.4)
      aim = p.clone().addScaledVector(normal, 1.6)
      camera.fov = 61
    } else if (view === 2) {
      camera.up.copy(up)
      camera.position
        .addScaledVector(normal, 8)
        .addScaledVector(right, 17)
        .addScaledVector(forward, 12)
      aim = at(s - 2)
      camera.fov = 49
    } else if (view === 0) {
      aim = lookAhead(s, camera, speed)
    }
    camera.lookAt(aim)
    camera.rotateY(glance.x)
    camera.rotateX(glance.y)
  }
  function hud(ctx, w, bottom, paused) {
    const { at, length } = route
    ctx.font = 'italic 900 36px Arial'
    ctx.fillText(paused ? 0 : Math.round(speed * 3.6), 24, bottom)
    ctx.font = 'bold 11px Arial'
    ctx.fillText('KM/H', 92, bottom)
    ctx.textAlign = 'right'
    ctx.font = 'bold 14px sans-serif'
    ctx.fillText('轨道高度  ' + Math.round(at(s).y) + ' m', w - 24, bottom - 16)
    ctx.fillStyle = '#ffffff88'
    ctx.fillRect(w - 192, bottom - 5, 168, 3)
    ctx.fillStyle = '#cafa52'
    ctx.fillRect(w - 192, bottom - 5, (168 * s) / length, 3)
    ctx.font = 'bold 12px sans-serif'
    ctx.fillText(
      (s / 1000).toFixed(2) + ' / ' + (length / 1000).toFixed(2) + ' km',
      w - 24,
      bottom - 36,
    )
  }
  function mark(ctx, w, h, renderCamera, top) {
    const zone = route.section(s)
    if (zone) drawCallout(ctx, w, h, renderCamera, zone, view === 0, top)
  }
  return {
    drag,
    centre,
    step,
    frame,
    hud,
    mark,
    speed: () => speed,
    time: () => cursor / fps,
    selectRoute,
    get route() {
      return route
    },
    changeCamera() {
      centre()
      view = (view + 1) % 4
    },
  }
}
