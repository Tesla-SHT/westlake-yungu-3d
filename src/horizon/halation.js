import * as T from 'three'

// Layered lens scatter. A four-pixel footprint catches individual lit panes
// before downsampling. Integrate in linear light, without sky or star flux.
export function createGlow(renderer, u, fullscreen, screen, surface) {
  const levels = [2, 4, 8, 16].map(() => new T.WebGLRenderTarget(1, 1, { depthBuffer: false }))
  const params = {
    inputFrame: { value: null },
    depthMap: u.depthMap,
    night: u.night,
    planes: u.planes,
    texel: { value: new T.Vector2() },
  }
  function stage(shader) {
    const s = new T.Scene()
    s.add(
      new T.Mesh(
        surface,
        new T.ShaderMaterial({
          uniforms: params,
          vertexShader: fullscreen,
          depthTest: false,
          depthWrite: false,
          toneMapped: false,
          fragmentShader:
            `
        uniform sampler2D inputFrame,depthMap;
        uniform vec2 texel;
        uniform vec2 planes; uniform float night;
        varying vec2 loc;
      ` + shader,
        }),
      ),
    )
    return s
  }
  const extract = stage(`
    vec3 lightAt(vec2 p){
      vec3 c=texture2D(inputFrame,p).rgb;
      float peak=sqrt(max(c.r,max(c.g,c.b)));
      float gate=smoothstep(mix(.86,.53,night),mix(.994,.91,night),peak);
      float z=texture2D(depthMap,p).r;
      // Stars stay pin sharp. Let actual emissive geometry drive the halo.
      float depth=planes.x*planes.y/mix(planes.y,planes.x,z);
      gate*=(1.-smoothstep(1150.,1800.,depth))*smoothstep(3.,12.,depth);
      return c*gate;
    }
    void main(){
      vec2 a=texel*.5;
      vec2 b=vec2(a.x,-a.y);
      vec3 flux=lightAt(loc-a)+lightAt(loc+a)+lightAt(loc-b)+lightAt(loc+b);
      gl_FragColor=vec4(.25*flux,1.);
    }`)
  const scatter = stage(`
    void main(){
      vec2 a=.95*texel;
      vec2 b=vec2(a.x,-a.y);
      vec3 flux=4.*texture2D(inputFrame,loc).rgb;
      flux+=texture2D(inputFrame,loc-a).rgb+texture2D(inputFrame,loc+a).rgb;
      flux+=texture2D(inputFrame,loc-b).rgb+texture2D(inputFrame,loc+b).rgb;
      gl_FragColor=vec4(.125*flux,1.);
    }`)
  u.nearGlow = { value: levels[1].texture }
  u.midGlow = { value: levels[2].texture }
  u.wideGlow = { value: levels[3].texture }
  return (width, height) => {
    if (u.night.value < 0.035 && u.sunPhase.value.x < 0.08) return
    for (let i = 0; i < levels.length; i++) {
      const scale = 2 ** (i + 1)
      levels[i].setSize(Math.ceil(width / scale), Math.ceil(height / scale))
      const prior = i ? levels[i - 1] : null
      params.inputFrame.value = prior ? prior.texture : u.original.value
      params.texel.value.set(1 / (prior?.width || width), 1 / (prior?.height || height))
      renderer.setRenderTarget(levels[i])
      renderer.render(i ? scatter : extract, screen)
    }
  }
}

export const glare = `
  uniform sampler2D nearGlow,midGlow,wideGlow;
  vec3 halation(vec2 p){
    float weight=.365*smoothstep(.035,.93,night)+.107*smoothstep(.08,.72,sunPhase.x);
    if(weight<.001)return vec3(0.);
    vec3 core=texture2D(nearGlow,p).rgb;
    vec3 middle=texture2D(midGlow,p).rgb;
    vec3 broad=texture2D(wideGlow,p).rgb;
    // The wide, faint lobe is slightly warmer than the compact highlight.
    vec3 flux=.55*core+.36*middle+vec3(.52,.42,.325)*broad;
    return weight*flux/(.35+flux);
  }`
