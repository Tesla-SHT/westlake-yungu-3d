import { skyNoise } from './airNoise.js'
import { cirrus } from './cirrus.js'
import * as T from 'three'

// Stars are directions, with no camera translation or parallax. Vary the
// optical profiles and distribute a second population close to the dust lane.
export function firmament(scene, shared) {
  let seed = 39773
  const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const positions = [],
    traits = []
  const pole = new T.Vector3(0.57, 0.72, -0.4).normalize()
  const ex = new T.Vector3().crossVectors(pole, new T.Vector3(0, 1, 0)).normalize()
  const ey = new T.Vector3().crossVectors(pole, ex)
  for (let i = 0; i < 6900; i++) {
    const a = r() * 6.2831853
    const y = r()
    const radius = Math.sqrt(1 - y * y)
    const p = new T.Vector3(Math.sin(a) * radius, y, Math.cos(a) * radius)
    const lane = i >= 4000
    if (lane) {
      p.copy(ex).multiplyScalar(Math.cos(a)).addScaledVector(ey, Math.sin(a))
      p.addScaledVector(pole, (r() + r() + r() - 1.5) * 0.3).normalize()
      if (p.y < 0) p.negate()
    }
    if (p.y < 0.045) continue
    positions.push(...p.toArray())
    traits.push(Math.pow(r(), lane ? 13 : 6) * (lane ? 0.39 : 1), r(), r())
  }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('traits', new T.Float32BufferAttribute(traits, 3))
  const uniforms = { ...shared, displayHeight: { value: 1080 } }
  const material = new T.ShaderMaterial({
    uniforms,
    transparent: false,
    blending: T.AdditiveBlending,
    depthTest: true,
    depthWrite: false,
    toneMapped: false,
    vertexShader: `
      ${skyNoise}
      ${cirrus}
      uniform float displayHeight,seconds;
      uniform vec4 air;
      attribute vec3 traits;
      varying vec4 light;
      varying float hero;
      void main(){
        vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=clip.xyww;
        float clear=smoothstep(.12,.84,air.z)*(1.-air.w*.91);
        float bright=traits.x;
        hero=smoothstep(.68,.99,bright);
        gl_PointSize=max(2.85,displayHeight/1080.*(3.9+3.2*bright+hero*7.5));
        float above=smoothstep(.025,.52,position.y);
        above*=1.-.726*veilAt(position,seconds)*air.z;
        float glow=(.163+1.041*bright)*clear*above*(.93+.07*sin(traits.z*137.+seconds*(1.+traits.y*1.9)));
        light=vec4(mix(vec3(.596,.785,1.),vec3(1.,.843,.643),smoothstep(.38,1.,traits.y)),glow);
      }`,
    fragmentShader: `
      varying vec4 light;
      varying float hero;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        float d=dot(p,p);
        float value=exp(-d*(5.7+11.*hero))+.14*hero*exp(-d*3.);
        value+=hero*.1*exp(-21.*min(abs(p.x),abs(p.y))-d*2.);
        gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(vec4(light.rgb,light.a*value)));
      }`,
  })
  // Same far-plane test as the sky. Never draw a star on the skyline.
  const stars = new T.Points(geometry, material)
  stars.frustumCulled = false
  stars.renderOrder = 211
  stars.onBeforeRender = (renderer) => {
    uniforms.displayHeight.value = renderer.domElement.height
  }
  scene.add(stars)
}
