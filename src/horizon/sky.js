import * as T from 'three'
import { skyNoise } from './airNoise.js'
import { cirrus } from './cirrus.js'
import { horizonLight } from './goldenHour.js'
import { firmament } from './firmament.js'

// The walk has no film clock or fixed view. Sample the cloud pass in screen
// space and keep the sun and stars in world space, including on banked turns.
export function addSky(scene, shared) {
  const sky = new T.Mesh(
    new T.BoxGeometry(2, 2, 2),
    new T.ShaderMaterial({
      uniforms: shared,
      side: T.BackSide,
      depthWrite: false,
      vertexShader: `
      varying vec3 direction;
      void main() {
        direction=position;
        vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=clip.xyww;
      }`,
      fragmentShader: `
      ${skyNoise}
      ${cirrus}
      ${horizonLight}
      varying vec3 direction;
      uniform vec3 sunDir,horizon;
      uniform vec2 cloudSize,sunPhase;
      uniform vec4 air;
      uniform float cloudMode,seconds,night;
      uniform sampler2D cloudSky;
      void main(){
        vec3 dir=normalize(direction);
        float altitude=max(0.,dir.y);
        float facing=max(0.,dot(dir,sunDir));
        float weather=max(air.y,air.w*.74);
        vec3 blue=mix(vec3(.27,.58,.9),vec3(.086,.311,.681),smoothstep(.25,1.,altitude));
        vec3 zenith=mix(blue,vec3(.56,.65,.76),weather);
        zenith=mix(zenith,vec3(.046,.098,.225),night);
        vec3 sky=mix(horizon,zenith,1.-exp(-altitude*4.45));
        if(sunPhase.x>.001) sky=paintHorizon(sky,dir,sunDir,sunPhase,sky);
        sky+=vec3(.43,.314,.17)*pow(facing,12.)*(1.-night)*(1.-weather);
        float transmission=1.;
        if(cloudMode>.001) {
          vec2 uv=gl_FragCoord.xy/cloudSize;
          vec2 d=1.38/cloudSize;
          vec4 layer=texture2D(cloudSky,uv)*.44;
          layer+=.14*(texture2D(cloudSky,uv+d)+texture2D(cloudSky,uv-d)
                     +texture2D(cloudSky,uv+d*vec2(1.,-1.))+texture2D(cloudSky,uv+d*vec2(-1.,1.)));
          transmission=clamp(1.-cloudMode*layer.a,0.,1.);
          sky=sky*transmission+cloudMode*layer.rgb;
        }
        float disc=smoothstep(.99991,.999965,facing);
        float glare=.46*pow(facing,134.)+.34*pow(facing,1240.)+disc;
        sky=mix(sky,vec3(1.,.96,.84),clamp(glare*transmission*(1.-night)*(1.-weather),0.,1.));
        if(air.z>.01) {
          float veil=veilAt(dir,seconds);
          float clear=air.z*(1.-air.w*.9)*smoothstep(.02,.48,dir.y);
          float lat=dot(dir,normalize(vec3(.57,.72,-.4)));
          vec2 p=vec2(dot(dir,vec3(-.6,.8,-.3)),dot(dir,vec3(.1,.4,.8)));
          float dust=cloudNoise(p*9.)*cloudNoise(p*31.);
          float lane=exp(-abs(lat+.08*dust-.03)*9.);
          vec3 galaxy=vec3(.145,.153,.234)*lane*(.15+1.36*dust);
          sky=mix(sky,vec3(.025,.052,.146)+galaxy*(1.-veil)+.078*veil,clear);
        }
        gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(vec4(sky,1.)));
      }`,
    }),
  )
  sky.frustumCulled = false
  sky.renderOrder = 210
  scene.add(sky)
  firmament(scene, shared)
}
