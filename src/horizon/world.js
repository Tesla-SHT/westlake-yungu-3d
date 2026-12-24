import * as T from 'three'
import { asset, readGrid } from '../media.js'
import { district } from './district.js'
import { gateCoach } from './gate.js'
import { createAtmosphere } from './cloudVolume.js'
import { createLens } from './lens.js'
import { addSky } from './sky.js'

// Retry missing files without downloading the successful parts twice.
// All raw buffers can be released once the geometry is ready.
const pending = new Map()
function resource(key, load) {
  if (!pending.has(key)) {
    const attempt = load().catch((error) => {
      pending.delete(key)
      throw error
    })
    pending.set(key, attempt)
  }
  return pending.get(key)
}
const files = {
  binary(name) {
    return resource(name, async () => (await readGrid('horizon/' + name)).buffer)
  },
  texture(name, color = true) {
    return resource(name, async () => {
      const texture = await new T.TextureLoader().loadAsync(asset('horizon/' + name))
      if (color) texture.colorSpace = T.SRGBColorSpace
      return texture
    })
  },
}

async function gardenMask() {
  const data = new Uint8Array(await files.binary('central-garden'))
  if (data.length !== 512 * 512 * 4) throw Error('草坪边界数据长度异常')
  const texture = new T.DataTexture(data, 512, 512)
  texture.magFilter = T.LinearFilter
  texture.minFilter = T.LinearMipmapLinearFilter
  texture.generateMipmaps = texture.needsUpdate = true
  return texture
}

// Two depth ranges keep the original 9.2 cm near plane for walking without
// losing the outlines of train windows and distant ridges to depth rounding.
export async function createHorizon(renderer, root, kit, mobile) {
  const distant = new T.Scene()
  const eye = new T.PerspectiveCamera(50, 1, 12, 36000)
  const surroundings = new T.Group()
  surroundings.name = '云谷街区'
  const u = kit.shared
  const shared = {
    ...u,
    night: u.sunset,
    coating: u.winter,
    lampGain: u.sunset,
    filmTime: u.time,
    seconds: u.time,
    horizon: { value: new T.Color() },
    air: { value: new T.Vector4() },
    season: { value: new T.Vector4() },
    sunPhase: { value: new T.Vector2() },
    sunDir: { value: new T.Vector3() },
    cityKey: { value: new T.Color() },
    citySky: { value: new T.Color() },
    printOffset: { value: 0 },
    haze: { value: 0 },
  }
  // Stage all resources off-scene. A failed transfer leaves the current
  // campus, panorama and controls intact and can be retried.
  const [atmosphere, garden, bus] = await Promise.all([
    createAtmosphere(renderer, shared, files, mobile),
    gardenMask(),
    gateCoach(surroundings, files, shared),
    district(surroundings, distant, files, shared),
  ])
  pending.clear()
  addSky(distant, shared)
  const lens = mobile ? null : createLens(renderer, shared)
  const original = ['远景地形', '周边城市 · 估算'].map((name) => root.getObjectByName(name))
  surroundings.visible = false
  root.add(surroundings)
  const sun = new T.Vector3(0.922, 1, 0.627).normalize()
  const warm = new T.Color(1.54, 0.76, 0.32)
  const blue = new T.Color(0.076, 0.123, 0.245)
  const busLocation = new T.Vector3(5.23, 0.096, 476.89)

  function enable(active) {
    surroundings.visible = active
    for (const object of original) object.visible = !active
    u.centralGarden.value = garden
    u.enhanced.value = active
    if (!active) u.cloudMode.value = 0
  }

  function prepare(camera, time) {
    const weather = kit.seasons
    const night = u.sunset.value
    const frost = u.winter.value
    const morning = weather?.sunrise.value ?? 0
    const evening = weather?.goldenHour.value ?? 0
    const cover = weather?.overcast.value ?? frost * 0.79
    const snow = weather?.snowfall.value ?? frost
    shared.sunPhase.value.set(morning + evening, evening)
    shared.sunDir.value.copy(weather?.solar.value ?? sun)
    shared.air.value.set(morning, cover, night * 0.88, snow)
    shared.season.value.set(
      weather?.blossoms.value ?? 0,
      weather?.amberLeaves.value ?? 0,
      frost,
      weather?.damp.value ?? 0,
    )
    shared.horizon.value.copy(u.mist.value).convertLinearToSRGB()
    shared.cityKey.value
      .setRGB(0.96, 0.87, 0.74)
      .lerp(warm, morning + evening)
      .multiplyScalar((1 - 0.92 * night) * (1 - 0.86 * cover))
    shared.citySky.value
      .setRGB(0.444, 0.51, 0.622)
      .multiplyScalar(1 + 0.2 * cover)
      .lerp(blue, night)
    shared.haze.value = 1 / u.sightRange.value
    bus.visible = camera.position.distanceToSquared(busLocation) < 450 ** 2
    eye.position.copy(camera.position)
    eye.quaternion.copy(camera.quaternion)
    eye.fov = camera.fov
    eye.aspect = camera.aspect
    eye.updateProjectionMatrix()
    eye.updateMatrixWorld()
    distant.userData.landscape(eye, renderer.domElement.height, time, false)
    atmosphere(eye, time)
  }

  function drawLayers(scene, camera) {
    const clear = renderer.autoClearColor
    kit.sky.visible = false
    try {
      renderer.render(distant, eye)
      renderer.autoClearColor = false
      renderer.render(scene, camera)
    } finally {
      renderer.autoClearColor = clear
      kit.sky.visible = true
    }
  }
  function render(scene, camera) {
    if (lens) lens(scene, camera, drawLayers)
    else drawLayers(scene, camera)
  }
  return { enable, prepare, render }
}
