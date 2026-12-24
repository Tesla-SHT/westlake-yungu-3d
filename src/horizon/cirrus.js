// A shared angular field ensures that cloud extinction and the cloud veil
// move together, regardless of yaw, roll or which GPU rendered the frame.
export const cirrus = `
  float veilAt(vec3 dir,float time) {
    vec2 wind=vec2(.0043,.0018)*time;
    vec2 plane=dir.xz/(.36+max(0.,dir.y));
    vec2 q=plane*vec2(1.13,2.27)+wind;
    float wisps=cloudNoise(q+cloudNoise(q*1.71)*.28);
    float tone=smoothstep(.438,.771,wisps+.096*(cloudNoise(q*4.7)-.5));
    return tone*(.47+.53*smoothstep(.04,.31,dir.y));
  }`
