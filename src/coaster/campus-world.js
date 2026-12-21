import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { setupWorld as loadCampus } from '../engine.js'

// Linear RGB swatches in the pinned mesh and detailed facade archive.
// Match only the named meshes, as unrelated buildings share these materials.
const dining = {
  0x88250f: 0xc95618,
  0x601309: 0x8a390f,
  0x4e0f07: 0x612008,
  0x934d1e: 0xc56825,
  0x0a1218: 0x0d1a23,
}
const finishes = [
  [/^C1[78]_/, dining],
  [/^H3_/, { 0xab3b27: 0xf8760b, 0x8b3020: 0xcd5407, 0x5f190f: 0xad3d04, 0x070b10: 0x091720 }],
  [/^H4_/, { 0xc8d0b7: 0xe3e6cf, 0xda4408: 0xf28a19, 0x77a37f: 0x92b65a }],
  [/^J1_/, { 0x602c12: 0x854016, 0x792308: 0x9f4214, 0x0d161d: 0x0d2532, 0x0a1218: 0x091d27 }],
  [
    /^J_.*Football/,
    {
      0x16330b: 0x092504,
      0x20470d: 0x2c6606,
      0x76180f: 0xa62c0b,
      0x384f42: 0x396752,
      0x092d82: 0x036cdd,
    },
  ],
  [/^Pitches_/, { 0x17396c: 0x105ab5, 0x0b5572: 0x0c799b, 0x043c31: 0x086044 }],
]

function finish(mesh) {
  const palette = finishes.find(([pattern]) => pattern.test(mesh.name))?.[1]
  const color = mesh.geometry?.attributes.color
  if (!palette || !color) return
  for (let i = 0; i < color.count; i++) {
    const rgb =
      (Math.round(color.getX(i) * 255) << 16) |
      (Math.round(color.getY(i) * 255) << 8) |
      Math.round(color.getZ(i) * 255)
    const next = palette[rgb]
    if (next === undefined) continue
    color.setXYZ(i, (next >> 16) / 255, ((next >> 8) & 255) / 255, (next & 255) / 255)
    // The orange college has smooth cladding rather than brick joints.
    if (rgb === 0xab3b27) mesh.geometry.attributes.surfaceType?.setX(i, 4)
  }
  color.needsUpdate = true
}

// Small site elements use the same daylight, snow and dusk shader as the
// surrounding buildings. Merge by location to keep distant details culled.
function details(root, material, name, build) {
  const parts = []
  function place(shape, color, x, y, z) {
    const count = shape.attributes.position.count
    const rgb = new T.Color(color)
    const colors = new T.BufferAttribute(new Float32Array(count * 3), 3)
    for (let i = 0; i < count; i++) colors.setXYZ(i, rgb.r, rgb.g, rgb.b)
    shape.setAttribute('color', colors)
    shape.translate(x, y, z)
    parts.push(shape)
  }
  function box(x, y, z, w, h, d, color) {
    place(new T.BoxGeometry(w, h, d), color, x, y, z)
  }
  build(box, place)
  const mesh = new T.Mesh(mergeGeometries(parts), material)
  mesh.name = name
  root.add(mesh)
}

function athletics(box, place) {
  // Six lighting masts outside the eight lanes, arrays facing the pitch.
  for (const side of [-1, 1]) {
    const x = 455.24 + side * 43.12
    for (const z of [134.31, 195.53, 256.75]) {
      place(new T.CylinderGeometry(0.097, 0.25, 24.8, 12), 0xb3bbc2, x, 12.4, z)
      box(x, 0.39, z, 0.86, 0.78, 0.86, 0xa0a09a)
      box(x, 24.58, z, 0.35, 1.69, 4.22, 0x435263)
      for (let j = 0; j < 6; j++) {
        for (const row of [-1, 1])
          box(x - side * 0.21, 24.58 + row * 0.39, z + (j - 2.5) * 0.682, 0.12, 0.63, 0.56, 0xe1e4d9)
      }
    }
    // Goal nets follow the existing sloping steel frames.
    const end = 195.53 + side * 50.2
    const slope = Math.atan2(2.32, 1.97) * side
    for (let i = 0; i <= 34; i++) {
      const strand = new T.BoxGeometry(0.014, 0.014, 3.045).rotateX(slope)
      place(strand, 0xe7e8d8, 455.24 - 3.66 + (i * 7.32) / 34, 1.395, end + side * 0.985)
    }
    for (let i = 1; i < 14; i++)
      box(455.24, 2.555 - (2.32 * i) / 14, end + (side * 1.97 * i) / 14, 7.32, 0.015, 0.015, 0xf4f2de)
  }
}

function diningEntrance(box, place) {
  // Timber screens at either end of C18's glazed entrance, open at centre.
  for (const side of [-1, 1]) {
    for (let i = 0; i < 23; i++) {
      box(-229.35 + side * (6.7 + i * 0.24), 2.75, 285.72, 0.113, 5.01, 0.36, 0xbc682e)
    }
  }
  for (let i = 0; i < 33; i++) {
    const height = (i + 1) * 0.178
    box(-247.13, 0.24 + height / 2, 283.44 - i * 0.309, 2.62, height, 0.309, 0xb8b9b4)
  }
  box(-247.13, 6.02, 272.19, 2.62, 0.21, 2.51, 0xd8d5cb)
  for (const side of [-1, 1]) {
    const x = -247.13 + side * 1.26
    const rail = new T.BoxGeometry(0.065, 0.065, 11.77).rotateX(Math.atan2(0.178, 0.309))
    place(rail, 0xa6aba9, x, 4.15, 278.48)
    for (let i = 0; i <= 32; i += 4)
      box(x, 0.89 + 0.178 * (i + 1), 283.44 - i * 0.309, 0.04, 1.3, 0.04, 0x80898d)
  }
}

// The surrounding city is an estimate. Use each block's own face coordinates
// for window bays, so even rotated walls get correctly spaced glazing.
function skyline(city) {
  if (!city) return
  const material = new T.ShaderMaterial({
    uniforms: city.material.uniforms,
    vertexShader: `
      varying vec3 world, n;
      varying vec2 wall, seed;
      void main(){
        vec4 p = instanceMatrix * vec4(position, 1.);
        world = p.xyz;
        n = normalize(mat3(instanceMatrix) * normal);
        vec3 dim = vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
        vec3 local = (position + .5) * dim;
        wall = vec2(abs(normal.x) > .6 ? local.z : local.x, local.y);
        seed = instanceMatrix[3].xz;
        gl_Position = projectionMatrix * viewMatrix * p;
      }`,
    fragmentShader: `
      varying vec3 world, n;
      varying vec2 wall, seed;
      uniform float winter, sunset, sightRange;
      uniform vec3 sunTint, mist;
      float hash(vec2 v) {
        vec3 p=fract(v.xyy*.1031);
        p+=dot(p,p.yzx+31.33);
        return fract((p.x+p.y)*p.z);
      }
      void main(){
        float d = distance(world, cameraPosition);
        float sun = max(0.,dot(n, normalize(vec3(.62,1.,.47))));
        vec3 paint = mix(vec3(.40,.45,.48), vec3(.76,.65,.52), hash(seed));
        vec2 grid = wall / vec2(2.8,3.05);
        vec2 uv = abs(fract(grid) - .5);
        vec2 aa = clamp(fwidth(grid) * .42, vec2(.01), vec2(.42));
        vec2 opening = 1.-smoothstep(vec2(.324,.31)-aa,vec2(.324,.31)+aa,uv);
        float windows = opening.x * opening.y;
        float light = hash(floor(grid)+seed);
        vec3 glass = vec3(.09,.15,.199) * (.68+light*.6);
        vec3 surface = mix(paint,glass,windows);
        if(n.y>.5) surface = mix(vec3(.28,.32,.35),vec3(.86,.89,.92),winter);
        vec3 rgb = surface * (.62+.38*sun) * sunTint;
        rgb += sunset*step(.72, light)*windows*vec3(.66,.42,.17);
        float fog = 1. - .81 * exp(-pow(d / (sightRange*.78),1.55));
        gl_FragColor = vec4(mix(rgb, mist, fog),1.);
        #include <colorspace_fragment>
      }`,
  })
  city.material = material
}

export async function setupWorld(canvas, progress) {
  const world = await loadCampus(canvas, progress)
  let diningHall
  world.scene.traverse((mesh) => {
    if (mesh.isMesh && /^C18_/.test(mesh.name)) diningHall = mesh
  })
  if (!diningHall) throw Error('Campus dining hall is missing')
  const root = diningHall.parent
  skyline(root.getObjectByName('周边城市 · 估算'))
  root.traverse(finish)
  details(root, diningHall.material, '操场 · 灯塔与球网', athletics)
  details(root, diningHall.material, 'C18 · 木格栅与外梯', diningEntrance)
  const loadDetail = world.detail
  let finished = false
  world.detail = async (active) => {
    await loadDetail(active)
    if (!active || finished) return
    root.traverse((mesh) => {
      if (mesh.geometry?.attributes.surfaceType) finish(mesh)
    })
    finished = true
  }
  return world
}
