import { bindHorizon } from '../horizon/controls.js'
import coaster from './coaster.js'
import { rideMusic } from './ride-music.js'
import { seasonalLight } from './seasons.js'
import { itinerary } from './itinerary.js'
import * as T from 'three'
import { setupWorld } from './campus-world.js'
import { readGrid } from '../media.js'
import { makeAtlas } from '../maps.js'
import { Floor } from '../floor.js'

const el = (id) => document.getElementById(id)
const hud = el('hud')
const ctx = hud.getContext('2d')
const params = new URLSearchParams(location.search)
const keys = new Set()

function effects() {
  const audio = new AudioContext()
  const gain = audio.createGain()
  const tone = audio.createOscillator()
  tone.type = 'triangle'
  tone.connect(gain).connect(audio.destination)
  gain.gain.value = 0
  tone.start()
  const samples = audio.createBuffer(1, audio.sampleRate * 2, audio.sampleRate)
  const data = samples.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  const wind = audio.createBufferSource()
  wind.buffer = samples
  wind.loop = true
  const filter = audio.createBiquadFilter()
  const level = audio.createGain()
  level.gain.value = 0
  wind.connect(filter).connect(level).connect(audio.destination)
  const rain = audio.createBiquadFilter()
  rain.type = 'bandpass'
  rain.frequency.value = 3400
  rain.Q.value = 0.77
  const spray = audio.createGain()
  spray.gain.value = 0
  wind.connect(rain).connect(spray).connect(audio.destination)
  wind.start()
  return (speed, shower = 0) => {
    const t = audio.currentTime
    spray.gain.setTargetAtTime(shower * 0.043, t, 0.1)
    tone.frequency.setTargetAtTime(48 + speed * 1.8, t, 0.06)
    gain.gain.setTargetAtTime(Math.min(speed * 0.004, 0.025), t, 0.04)
    filter.frequency.setTargetAtTime(420 + speed * 25, t, 0.1)
    level.gain.setTargetAtTime(speed * 0.004, t, 0.08)
  }
}

async function launch() {
  const world = await setupWorld(
    el('view'),
    (p) => (document.querySelector('progress').value = p * 100),
  )
  const [terrain, map] = await Promise.all([readGrid('floor'), readGrid('map')])
  const floor = new Floor(terrain)
  const atlas = makeAtlas(map)
  await world.detail(true)
  const light = new T.HemisphereLight(0xffffff, 0x8c97af, 1.62)
  const sun = new T.DirectionalLight(0xffedd1, 2.05)
  sun.position.set(140, 220, 95)
  world.scene.add(light, sun)
  const camera = new T.PerspectiveCamera()
  const music = rideMusic(() => {
    audible = false
    audio?.(0)
    el('sound').setAttribute('aria-pressed', 'false')
    el('sound').textContent = '重试声音'
  })
  const seasons = seasonalLight(world, sun, light)
  const group = new T.Group()
  world.scene.add(group)
  const active = coaster(group, camera)
  const horizon = bindHorizon(world)
  const small = matchMedia('(pointer:coarse),(max-width:840px)').matches
  let direction = 1
  let paused = false,
    elapsed = 0,
    weather = 'day',
    audio,
    audible = false
  function setLight(key) {
    weather = key
    seasons.enable(key === 'seasons')
    world.setWeather(key === 'seasons' ? 'day' : key)
    light.intensity = key === 'dusk' ? 1.02 : 1.62
    sun.intensity = key === 'day' ? 2.05 : 0.9
    el('light').textContent = { seasons: '四季', day: '晴天', dusk: '蓝调', snow: '落雪' }[key]
  }
  function updateAudio() {
    if (audible && !paused) {
      music.play(active.time())
    } else {
      audio?.(0)
      music.pause()
    }
  }
  function pause(value) {
    paused = value
    keys.clear()
    el('pause').textContent = paused ? '继续' : '暂停'
    el('pause').setAttribute('aria-pressed', String(paused))
    el('forward').setAttribute('aria-pressed', String(!paused && direction === 1))
    el('reverse').setAttribute('aria-pressed', String(!paused && direction === -1))
    updateAudio()
  }
  function move(sign) {
    direction = sign
    pause(false)
  }
  function depart(line, metres) {
    if (active.route.id !== line.id) {
      active.selectRoute(line)
      seasons.refreshShadows()
    }
    active.route.jump(metres)
    if (metres === 0) elapsed = 0
    music.seek(active.time())
    move(1)
  }
  function reset() {
    depart(active.route, 0)
  }
  el('route').onclick = itinerary(active, floor, atlas, { pause, isPaused: () => paused, depart })
  el('forward').onclick = () => move(1)
  el('reverse').onclick = () => move(-1)
  reset()
  const selectedLight = params.get('light')
  setLight(['seasons', 'day', 'snow', 'dusk'].includes(selectedLight) ? selectedLight : 'seasons')
  function resize() {
    world.resize(small)
    hud.width = el('view').width
    hud.height = el('view').height
  }
  resize()
  window.addEventListener('resize', resize)
  el('sound').onclick = () => {
    audio ??= effects()
    audible = !audible
    updateAudio()
    el('sound').setAttribute('aria-pressed', String(audible))
    el('sound').textContent = audible ? '静音' : '开声音'
  }
  el('light').onclick = () =>
    setLight({ seasons: 'day', day: 'dusk', dusk: 'snow', snow: 'seasons' }[weather])
  el('camera').onclick = () => active.changeCamera()
  el('pause').onclick = () => pause(!paused)
  el('reset').onclick = reset
  window.onkeydown = (e) => {
    if (e.metaKey || e.altKey || e.ctrlKey) return
    if (document.querySelector('dialog[open]') && e.code !== 'KeyM') return
    if (e.code === 'Space' && e.target.matches('button, a') && e.target.matches(':focus-visible'))
      return
    if (e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault()
    if (e.repeat) return
    switch (e.code) {
      case 'KeyW':
      case 'ArrowUp':
        return move(1)
      case 'KeyS':
      case 'ArrowDown':
        return move(-1)
      case 'KeyG':
        return horizon.click()
      case 'KeyM':
        return el('route').click()
      case 'KeyR':
        return reset()
      case 'KeyC':
        return active.changeCamera()
      case 'Space':
      case 'KeyP':
      case 'Escape':
        return pause(!paused)
      case 'KeyA':
      case 'KeyD':
      case 'ArrowLeft':
      case 'ArrowRight':
        keys.add(e.code)
    }
  }
  window.onkeyup = (e) => keys.delete(e.code)
  window.onblur = () => pause(true)
  const canvas = el('view')
  const pointer = new T.Vector2()
  canvas.onpointerdown = (e) => {
    if (!e.isPrimary) return
    pointer.set(e.clientX, e.clientY)
    canvas.setPointerCapture(e.pointerId)
  }
  canvas.onpointermove = (e) => {
    if (!e.isPrimary || !canvas.hasPointerCapture(e.pointerId)) return
    active.drag(e.clientX - pointer.x, e.clientY - pointer.y)
    pointer.set(e.clientX, e.clientY)
  }
  canvas.ondblclick = active.centre
  function render(dt) {
    if (keys.has('ArrowLeft') || keys.has('KeyA')) active.drag(-450 * dt, 0)
    if (keys.has('ArrowRight') || keys.has('KeyD')) active.drag(450 * dt, 0)
    if (!paused) elapsed += dt
    active.step(dt, paused ? 0 : direction)
    active.frame()
    let shower = 0
    if (weather === 'seasons') {
      const progress = active.route.distance() / active.route.length
      shower = seasons.update(progress, elapsed, camera, dt)
    }
    const pos = camera.position
    world.draw(
      {
        position: pos,
        y: pos.y,
        headBob: 0,
        opticalRotation: camera.quaternion,
        targetFov: camera.fov,
      },
      elapsed,
      small,
      !paused,
    )
    if (audible && !paused) audio(active.speed(), shower)
    const scale = Math.min(hud.width / 780, hud.height / 540)
    const w = hud.width / scale,
      h = hud.height / scale
    ctx.setTransform(scale, 0, 0, scale, 0, 0)
    ctx.clearRect(0, 0, w, h)
    ctx.save()
    ctx.shadowColor = '#041724aa'
    ctx.shadowBlur = 5
    ctx.fillStyle = 'white'
    const touch = matchMedia('(pointer:coarse),(max-width:950px)').matches
    const bottom = touch && innerWidth < innerHeight ? h - (100 * h) / innerHeight : h - 40
    const top =
      ((document.querySelector('header').getBoundingClientRect().bottom + 24) * h) / innerHeight
    const gaugeScale = h > w ? 1.55 : 1
    ctx.save()
    ctx.scale(gaugeScale, gaugeScale)
    active.hud(ctx, w / gaugeScale, bottom / gaugeScale, paused)
    ctx.restore()
    active.mark(ctx, w, h, world.camera, top)
    ctx.restore()
    ctx.fillStyle = '#fff'
    ctx.shadowColor = '#000'
    ctx.shadowBlur = 4
    ctx.font = h > w ? '17px sans-serif' : '10px sans-serif'
    ctx.fillText(
      'Open Campus 3D · Yungu  /  © OpenStreetMap contributors  /  CC BY-SA 4.0',
      16,
      h - (h > w ? 15 : 9),
    )
  }
  document.querySelector('header').hidden = false
  el('route').hidden = false
  el('motion').hidden = false
  render(0)
  el('load').hidden = true
  horizon.start()
  let last = performance.now()
  function loop(now) {
    render(T.MathUtils.clamp((now - last) / 1000, 0, 0.08))
    last = now
    requestAnimationFrame(loop)
  }
  requestAnimationFrame(loop)
}

launch().catch((error) => {
  console.error(error)
  el('status').textContent = '校园载入失败，请检查网络或用支持 WebGL 2 的浏览器打开。'
  el('retry').hidden = false
  el('retry').onclick = () => location.reload()
})
