import * as T from 'three'
import { createGlow, glare } from './halation.js'
import { shadeGLSL } from './shade.js'

const fullscreen = `
  varying vec2 loc;
  void main(){
    loc=uv;
    gl_Position=vec4(position.xy,0.,1.);
  }`

// Follow the actual viewing ray through the moving shadow field. A nearby
// wall terminates the integral. Camera changes never reuse a previous ray.
const finish = `
  varying vec2 loc;
  uniform sampler2D original,depthMap;
  uniform float night;
  uniform vec4 air;
  uniform vec2 planes,sunPhase;
  uniform mat4 rays;
  uniform vec3 eye,sunDir;
  ${shadeGLSL}
  ${glare}

  float beams(vec3 ray, float distanceToSurface) {
    float facing=max(0.,dot(ray,sunDir));
    float strength=(1.-night)*(1.-air.y)*smoothstep(.22,.97,facing);
    if (strength<.001 || distanceToSurface<24.) return 0.;
    float reach=min(1300.,distanceToSurface);
    float through=0.;
    for(int i=0;i<10;i++) {
      float d=reach*(float(i)+.5)/10.;
      vec3 p=eye+d*ray;
      float density=1.-smoothstep(400.,1030.,p.y);
      through+=density*(lightThroughCloud(p)-.32);
    }
    return strength*max(0.,through)*reach*.000012;
  }

  void main() {
    float z=texture2D(depthMap,loc).r;
    gl_FragDepth=z;
    float depth=planes.x*planes.y/mix(planes.y,planes.x,z);
    vec3 dir=(rays*vec4(loc*2.-1.,0.,1.)).xyz;
    vec3 c=sRGBTransferOETF(texture2D(original,loc)).rgb;
    float glow=beams(normalize(dir),length(dir)*depth);
    c+=(1.-c)*vec3(1.,.86,.64)*glow;
    c+=(1.-c)*halation(loc)*smoothstep(3.,12.,depth);
    float l=dot(c,vec3(.23,.66,.11));
    float mid=smoothstep(.055,.4,l)*(1.-smoothstep(.6,.92,l));
    c+=.101*(c-.465)*mid;
    c+=vec3(.023,.006,-.008)*sunPhase.x*mid;
    c+=vec3(.008,.013,.023)*night*(1.-smoothstep(.03,.31,l));
    c+=vec3(.001,.009,.017)*mid*(1.-smoothstep(.17,.54,l));
    gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(vec4(clamp(c,0.,1.),1.)));
  }`

export function createLens(renderer, shared) {
  const surface = new T.PlaneGeometry(2, 2)
  const screen = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const frame = new T.WebGLRenderTarget(1, 1, {
    colorSpace: T.SRGBColorSpace,
    samples: Math.min(4, renderer.capabilities.maxSamples),
    depthTexture: new T.DepthTexture(1, 1, T.UnsignedIntType),
  })
  const uniforms = {
    ...shared,
    original: { value: frame.texture },
    depthMap: { value: frame.depthTexture },
    planes: { value: new T.Vector2() },
    rays: { value: new T.Matrix4() },
    eye: { value: new T.Vector3() },
  }
  const glow = createGlow(renderer, uniforms, fullscreen, screen, surface)
  const result = new T.Mesh(
    surface,
    new T.ShaderMaterial({
      uniforms,
      vertexShader: fullscreen,
      fragmentShader: finish,
      depthFunc: T.AlwaysDepth,
      depthWrite: true,
      toneMapped: false,
    }),
  )
  result.frustumCulled = false
  return (scene, camera, draw) => {
    const previous = renderer.getRenderTarget()
    const { width, height } = previous ?? renderer.domElement
    frame.setSize(width, height)
    uniforms.planes.value.set(camera.near, camera.far)
    uniforms.eye.value.copy(camera.position)
    camera.updateMatrixWorld()
    uniforms.rays.value.extractRotation(camera.matrixWorld).multiply(camera.projectionMatrixInverse)
    try {
      renderer.setRenderTarget(frame)
      draw(scene, camera)
      glow(width, height)
    } finally {
      renderer.setRenderTarget(previous)
    }
    renderer.render(result, screen)
  }
}
