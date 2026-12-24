import * as T from 'three'
import { addWeather, prepareMaterials, sunAtlas } from './season-materials.js'
import { plantDistrict } from './district-gardens.js'

const ease = (x, start, end) => T.MathUtils.smootherstep(x, start, end)
const windowAt = (x, a, b, c, d) => ease(x, a, b) * (1 - ease(x, c, d))

// The seasons follow the railway, so stopping, boosting and jumping to a
// landmark keep its weather. Both ends meet in blue light above the south gate.
export function almanac(x) {
  const firstLight = 1 - ease(x, 0, 0.056)
  const night = 0.94 * (firstLight + ease(x, 0.761, 0.953))
  const morning = windowAt(x, 0, 0.052, 0.095, 0.23)
  const spring = windowAt(x, 0.005, 0.065, 0.166, 0.241)
  const shower = windowAt(x, 0.285, 0.327, 0.369, 0.423)
  const wet = windowAt(x, 0.28, 0.347, 0.415, 0.546)
  const autumn = windowAt(x, 0.415, 0.508, 0.683, 0.806)
  const evening = windowAt(x, 0.432, 0.526, 0.666, 0.785)
  const storm = windowAt(x, 0.246, 0.32, 0.379, 0.46)
  const overcast = storm + windowAt(x, 0.698, 0.779, 0.816, 0.942)
  const snow = windowAt(x, 0.728, 0.785, 0.905, 0.996) + 0.28 * (firstLight + ease(x, 0.905, 0.996))
  const frost = 0.67 * (firstLight + ease(x, 0.726, 0.876))
  return { night, morning, spring, shower, wet, autumn, evening, overcast, snow, frost }
}

export function seasonalLight(world, sun, fill) {
  const { kit, scene, renderer, points, flakes } = world
  const u = kit.shared
  const baseAtmosphere = kit.atmosphereAt
  const initialSun = sun.position.clone()
  const state = {
    touring: { value: false },
    blossoms: { value: 0 },
    amberLeaves: { value: 0 },
    sunrise: { value: 0 },
    goldenHour: { value: 0 },
    rain: { value: 0 },
    damp: { value: 0 },
    overcast: { value: 0 },
    snowfall: { value: 0 },
    solar: { value: initialSun.clone().normalize() },
  }
  const clear = new T.Color(0xb8d7ed)
  const dawn = new T.Color(0xffd7ac)
  const amber = new T.Color(0xfbc499)
  const cloud = new T.Color(0xb7c8d9)
  const dark = new T.Color(0x354d77)
  const east = new T.Vector3(1, 0.43, -0.29).normalize()
  const south = new T.Vector3(0.922, 1, 0.627).normalize()
  const west = new T.Vector3(-1, 0.39, 0.36).normalize()
  const drySun = new T.Color(0xfff4dc)
  const warmSun = new T.Color(0xffbd77)
  const coldSun = new T.Color(0xaac7fa)
  const darkFill = new T.Color(0xadc6ff)
  let weather, particles, shadows
  function prepare() {
    world.setWeather('dusk')
    state.twilightSky = { value: u.panorama.value }
    world.setWeather('snow')
    state.stormSky = { value: u.panorama.value }
    world.setWeather('day')
    plantDistrict(scene)
    // Keep a second light direction for the long shadows at either end of
    // the day. Small devices retain the original baked sunlight.
    if (!matchMedia('(pointer:coarse)').matches && renderer.capabilities.maxTextures >= 17) {
      shadows = sunAtlas(world, east, west, 2048)
      Object.assign(state, shadows.uniforms)
    }
    prepareMaterials(world, state)
    particles = addWeather(scene, state)
  }
  function enable(active) {
    if (active && !particles) prepare()
    kit.seasons = active ? state : null
    state.touring.value = active
    kit.atmosphereAt = active ? apply : baseAtmosphere
    if (!active) {
      sun.position.copy(initialSun)
      sun.color.set(0xffedd1)
      fill.color.set(0xffffff)
      fill.groundColor.set(0x8c97af)
      if (particles) particles.visible = false
    }
  }
  function apply() {
    const { morning, evening, overcast, night, frost, snow } = weather
    u.sunset.value = night
    u.winter.value = frost
    u.mist.value
      .copy(clear)
      .lerp(dawn, morning * 0.88)
      .lerp(amber, evening * 0.87)
      .lerp(cloud, overcast)
      .lerp(dark, night)
    u.sightRange.value = 1500 - 475 * morning - 345 * evening - 845 * overcast + 180 * night
    u.sunTint.value
      .set(1, 1, 1)
      .multiplyScalar(1 - 0.17 * overcast)
      .lerp(nightTint, night)
    u.skyRotation.value = 2.32 + u.time.value * 0.0008
    points.visible = night > 0.001
    flakes.visible = snow > 0.001
  }
  const nightTint = new T.Vector3(0.17, 0.25, 0.47)
  function update(x, time, eye, dt) {
    weather = almanac(x)
    const { morning, spring, shower, wet, autumn, evening, overcast, snow, night } = weather
    state.blossoms.value = spring
    state.amberLeaves.value = autumn
    state.sunrise.value = morning
    state.goldenHour.value = evening
    state.rain.value = shower
    state.damp.value = wet
    state.overcast.value = overcast
    state.snowfall.value = snow
    state.solar.value.copy(south).lerp(east, morning).lerp(west, evening).normalize()
    sun.position.copy(state.solar.value).multiplyScalar(340)
    sun.intensity = (2.17 - 1.67 * overcast) * (1 - 0.84 * night)
    sun.color
      .copy(drySun)
      .lerp(warmSun, morning + evening)
      .lerp(coldSun, night)
    fill.color.set(0xdcebff).lerp(darkFill, night)
    fill.intensity = (1.31 + overcast * 0.43) * (1 - 0.65 * night)
    particles.visible = true
    particles.update(eye, time, dt)
    return shower
  }
  return { enable, update, refreshShadows: () => shadows?.refresh() }
}
