import * as T from 'three'

// East, elevation, south in metres. Tags are attached to knots so edits to
// one bend don't move every subsequent camera cue to a different building.
const campus = [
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

// Share the approaches where the lines meet. Each cut across campus has
// its own elevations, bends and landmark cues.
const academic = [
  ...campus.slice(0, 9),
  [-98, 32, -6],
  [-152, 49, -53],
  [-165, 46, -115, 'lattice'],
  [-116, 57, -135],
  [-48, 72, -119, 'beacon'],
  [37, 52, -146],
  [113, 48, -117],
  [163, 64, -53, 'research'],
  [170, 51, 24],
  [155, 42, 115],
  [193, 53, 196],
  [198, 28, 270, 'eastWater'],
  ...campus.slice(50),
]

const west = [
  campus[0],
  [-41, 25, 441],
  [-108, 42, 392],
  [-181, 32, 350],
  [-255, 26, 325, 'canteen'],
  ...campus.slice(16, 29),
  [-35, 61, -79],
  [-25, 26, -10, 'hall'],
  [6, 17, 58],
  [38, 44, 131, 'arcade'],
  [49, 63, 213],
  [62, 21, 299],
  [86, 41, 368, 'conference'],
  [108, 42, 446],
  ...campus.slice(53),
]

const east = [
  campus[0],
  [16, 31, 441],
  [54, 64, 368],
  [66, 21, 302],
  [54, 54, 232],
  [4, 89, 178, 'arcade'],
  [-35, 58, 114],
  [-29, 25, 40, 'hall'],
  [-50, 20, -18],
  [-48, 51, -83, 'beacon'],
  [5, 75, -146],
  [9, 52, -221],
  ...campus.slice(31),
]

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

function createRoute(id, name, knots, cruise) {
  const curve = new T.CatmullRomCurve3(
    knots.map(([x, y, z]) => new T.Vector3(x, y, z)),
    true,
  )
  curve.arcLengthDivisions = knots.length * 256
  const lengths = curve.getLengths()
  const length = curve.getLength()
  const at = (s) => curve.getPointAt(T.MathUtils.euclideanModulo(s, length) / length)
  const stops = []
  for (const [i, knot] of knots.entries()) {
    if (!knot[3]) continue
    const [id, name, subtitle, before, after, aim, focus, pin = aim] = sections.find(
      ([key]) => key === knot[3],
    )
    const center = lengths[i * 256]
    const start = center - before
    const previous = stops.at(-1)
    // Split overlapping pans on shorter lines so both ease to zero at the join.
    if (previous && previous.end > start) previous.end = (previous.end + start) / 2
    stops.push({
      id,
      name,
      subtitle,
      center,
      focus,
      area: areas.has(id),
      start: Math.max(start, previous?.end ?? 0),
      end: center + after,
      aim: new T.Vector3(...aim),
      pin: new T.Vector3(...pin),
    })
  }

  const ease = (t) => T.MathUtils.smootherstep(t, 0, 1)
  function section(s) {
    const stop = stops.find((p) => s >= p.start && s < p.end)
    if (!stop) return null
    const margin = (stop.end - stop.start) * 0.43
    const weight = ease((s - stop.start) / margin) * ease((stop.end - s) / margin)
    return { stop, weight, progress: (s - stop.start) / (stop.end - stop.start) }
  }

  function basis(s) {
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

  // Map coordinates are horizontal. Sample the closed rail, including the
  // final bend, to within one metre of the requested position along it.
  function nearestDistance(x, z) {
    let nearest = 0
    let best = Infinity
    for (let s = 0; s < length; s += 2) {
      const p = at(s)
      const distance = (p.x - x) ** 2 + (p.z - z) ** 2
      if (distance < best) {
        best = distance
        nearest = s
      }
    }
    return nearest
  }
  return { id, name, length, stops, cruise, at, basis, section, nearestDistance }
}

export const routes = [
  createRoute('campus', '全校环线', campus),
  createRoute('academic', '学术环线', academic, 29),
  createRoute('west', '西区水岸', west, 34),
  createRoute('east', '东区飞驰', east, 43),
]
