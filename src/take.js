/** Camera takes for Blender. No pixel, sound, browser or location recording. */
export const fps = 24;
export const maxFrames = fps * 15;
const round = value => Math.round(value * 1e7) / 1e7;

function normalize(q) {
  const length = Math.hypot(...q);
  return q.map(value => value / length);
}

function dot(a, b) {
  return a.reduce((s, value, index) => s + value*b[index], 0);
}

/** Rotate the world 90° around X: glTF east/up/south to Blender east/north/up.
 * Camera forward (-Z), screen up (+Y) and a right-handed basis are shared. */
export function toBlender({position, rotation, fov}) {
  const [x, y, z, w] = rotation;
  return {
    p: [position[0], -position[2], position[1]],
    q: normalize([w-x, w+x, y-z, z+y]),
    fov
  };
}

function interpolate(a, b, t) {
  const d = Math.min(1, Math.max(0, dot(a.q, b.q)));
  const theta = Math.acos(d);
  const weight = x => theta < 1e-5 ? x : Math.sin(theta*x)/Math.sin(theta);
  const left = weight(1-t), right = weight(t);
  const q = normalize(a.q.map((v,i) => v*left + b.q[i]*right));
  const p = a.p.map((v,i) => v+(b.p[i]-v)*t);
  return [...p, ...q, a.fov+(b.fov-a.fov)*t].map(round);
}

export class Take {
  constructor(view) {
    this.aspect = view.aspect;
    this.weather = view.weather;
    this.previous = toBlender(view);
    this.elapsed = 0;
    this.frames = [interpolate(this.previous, this.previous, 0)];
  }

  add(view, seconds) {
    const current = toBlender(view);
    if (dot(this.previous.q, current.q) < 0) current.q = current.q.map(v => -v);
    const end = this.elapsed + Math.max(0, seconds);
    while (seconds > 0 && this.frames.length < maxFrames && this.frames.length/fps <= end + 1e-9) {
      const t = Math.min(1, (this.frames.length/fps - this.elapsed)/seconds);
      this.frames.push(interpolate(this.previous, current, t));
    }
    this.elapsed = end;
    this.previous = current;
    return this.frames.length === maxFrames;
  }

  data() {
    const aspect = this.aspect;
    const even = x => 2 * Math.max(1, Math.round(x/2));
    const size = aspect >= 1 ? [1920, even(1920/aspect)] : [even(1920*aspect), 1920];
    return {
      schema: "westlake.yungu.camera/1",
      scene: this.weather === "snow" ? "winter/Yungu-Snow.blend" : "Yungu-Campus.blend",
      weather: this.weather, fps, size,
      coordinates: "Blender metres, east north up, camera -Z forward +Y up",
      fields: ["x","y","z","qw","qx","qy","qz","vertical_fov_deg"],
      frames: this.frames
    };
  }
}
