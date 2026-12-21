import * as T from 'three'

// East, elevation, south in metres. Tags are attached to knots so edits to
// one bend don't move every subsequent camera cue to a different building.
const knots = [
  [-6, 14, 506, 'gate'],
  [-14, 27, 438],
  [-50, 41, 371],
  [-61, 16, 302],
  [-34, 41, 244],
  [4, 78, 182, 'arcade'],
  [10, 59, 120],
  [-8, 25, 57, 'hall'],
  [-41, 16, 5],
  [-92, 31, -15],
  [-149, 58, 12, 'medicine'],
  [-185, 52, 88],
  [-228, 33, 158],
  [-254, 22, 214, 'canteen'],
  [-257, 23, 263],
  [-276, 37, 308],
  [-329, 58, 330],
  [-384, 68, 291],
  [-417, 61, 223, 'graduate'],
  [-387, 39, 127],
  [-354, 27, 44, 'garden'],
  [-344, 49, -46],
  [-388, 57, -128],
  [-390, 68, -210, 'west'],
  [-326, 58, -268],
  [-247, 56, -251],
  [-199, 25, -184, 'lattice'],
  [-155, 46, -118],
  [-97, 58, -98, 'beacon'],
  [-12, 65, -112],
  [3, 61, -194],
  [-16, 30, -285],
  [-10, 18, -351, 'north'],
  [53, 36, -396],
  [134, 56, -387],
  [218, 45, -339, 'training'],
  [311, 37, -305],
  [393, 57, -302],
  [452, 60, -249, 'college'],
  [437, 48, -181],
  [379, 51, -133],
  [327, 33, -88, 'research'],
  [312, 20, -16],
  [329, 41, 64, 'stadium'],
  [386, 47, 126],
  [438, 36, 161],
  [458, 14, 222, 'field'],
  [426, 22, 272],
  [337, 49, 271],
  [248, 23, 273, 'eastWater'],
  [176, 34, 320],
  [126, 64, 390, 'conference'],
  [121, 50, 466],
  [93, 24, 535],
  [38, 13, 555],
  [5, 11, 539],
]
export const up = new T.Vector3(0, 1, 0)
const curve = new T.CatmullRomCurve3(
  knots.map(([x, y, z]) => new T.Vector3(x, y, z)),
  true,
)
curve.arcLengthDivisions = knots.length * 256
const lengths = curve.getLengths()
export const length = curve.getLength()
export const at = (s) => curve.getPointAt(T.MathUtils.euclideanModulo(s, length) / length)

const marks = {}
knots.forEach((k, i) => {
  if (k[3]) marks[k[3]] = lengths[i * 256]
})

// The pin may sit below the horizon the rider looks at.
const sections = [
  ['gate', '南门 · 校前广场', 'SOUTH GATE', 0, 186, [-6, 1, 360], 0.17, [-6, 9, 476]],
  ['arcade', '学术环', 'ACADEMIC RING', 94, 72, [-83, 20, 95], 0.86],
  ['hall', '学术会堂', 'ACADEMIC HALL', 65, 83, [55, 11, -23], 0.97],
  ['medicine', '基础医学楼', 'BASIC MEDICINE', 52, 86, [-152, 23, 124], 0.53],
  ['canteen', 'C 区食堂', 'C17  /  C18  DINING', 65, 71, [-212, 10, 272], 0.9, [-229, 10, 253]],
  ['graduate', 'C 区研究生宿舍', 'GRADUATE RESIDENCES', 93, 81, [-346, 30, 165], 0.77],
  ['garden', '讲席教授公寓', 'GARDEN RESIDENCES', 72, 63, [-403, 9, 27], 0.56],
  ['west', 'F 区公寓', 'F DISTRICT', 118, 84, [-347, 33, -241], 0.78],
  ['lattice', '西侧水环', 'WEST WATERWAY', 76, 35, [-185, 0, -165], 0.17],
  ['beacon', '图书中心 · 标志塔', 'LIBRARY  /  BEACON', 103, 119, [-36, 53, -201], 0.98],
  ['north', '北门', 'NORTH GATE', 100, 87, [-6, 9, -497], 0.65],
  ['training', '实验实训楼', 'LABS  /  TRAINING', 117, 53, [239, 22, -397], 0.53],
  ['college', 'H 区本科生书院', 'RESIDENTIAL COLLEGES', 111, 96, [418, 20, -206], 0.79],
  ['research', '科研中心', 'RESEARCH CENTER', 86, 45, [227, 23, -75], 0.68],
  ['stadium', '综合体育馆', 'SPORTS CENTER', 94, 79, [425, 16, 54], 0.92],
  ['field', '操场', 'ATHLETICS FIELD', 134, 52, [446, 0, 246], 0.57, [456, 0, 217]],
  ['eastWater', '东侧水环', 'EAST WATERWAY', 80, 69, [210, 1, 278], 0.17],
  ['conference', '学术交流中心', 'CONFERENCE CENTER', 95, 77, [177, 24, 444], 0.91, [166, 16, 453]],
]
const areas = new Set(['gate', 'garden', 'lattice', 'field', 'eastWater', 'west'])
export const stops = sections.map(([id, name, subtitle, before, after, aim, focus, pin = aim]) => ({
  id,
  name,
  subtitle,
  area: areas.has(id),
  start: marks[id] - before,
  end: marks[id] + after,
  center: marks[id],
  aim: new T.Vector3(...aim),
  pin: new T.Vector3(...pin),
  focus,
}))
export const landmarks = stops
const ease = (t) => T.MathUtils.smootherstep(t, 0, 1)
export function section(s) {
  const stop = stops.find((p) => s >= p.start && s < p.end)
  if (!stop) return null
  const margin = (stop.end - stop.start) * 0.43
  const weight = ease((s - stop.start) / margin) * ease((stop.end - s) / margin)
  return { stop, weight, progress: (s - stop.start) / (stop.end - stop.start) }
}

export function basis(s) {
  const p = at(s)
  const forward = at(s + 1)
    .sub(at(s - 1))
    .normalize()
  const right = forward.clone().cross(up).normalize()
  const turn = at(s + 15)
    .add(at(s - 15))
    .addScaledVector(p, -2)
    .dot(right)
  right.applyAxisAngle(forward, 0.58 * Math.tanh(turn * 0.24))
  const normal = right.clone().cross(forward)
  return {
    p,
    forward,
    right,
    normal,
    rot: new T.Quaternion().setFromRotationMatrix(
      new T.Matrix4().makeBasis(right, normal, forward.clone().negate()),
    ),
  }
}
