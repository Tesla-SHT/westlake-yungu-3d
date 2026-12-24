import * as T from 'three'

// World distances in metres. The two channels store tileable fractal density
// and cellular erosion. Both the eye pass and the solar atlas use this field.
const volume = `
  uniform highp sampler3D windNoise;
  uniform vec3 sunDir;
  uniform vec4 air;
  uniform vec2 sunPhase;
  uniform float cloudTime,night;
  uniform vec3 origin;
  vec3 wind(float height){
    float speed=mix(9.2,15.9,smoothstep(2450.,3340.,height));
    return vec3(speed,0.,.34*speed);
  }
  float ambientDeck(vec3 p,bool fine){
    float h=(p.y-800.)/1520.;
    if(h<=0.||h>=1.)return 0.;
    vec3 q=(p-wind(p.y)*cloudTime)*vec3(.000179,.000174,.000217)+vec3(.782,.137,.572);
    vec2 broad=textureLod(windNoise,q,0.).rg;
    float cover=broad.x;
    float bank=smoothstep(.28,.74,cover);
    float low=.13-.09*air.y+.042*broad.y;
    float high=.37+.52*bank+.11*air.y;
    float profile=smoothstep(low-.084,low+.102,h)*(1.-smoothstep(high-.22,high,h));
    float threshold=.533-.192*air.y-.068*air.w+.075*air.z;
    float base=cover+.084*(broad.y-.42)+.16*(profile-.83);
    if(profile<=0.||base<threshold-.137)return 0.;
    vec2 detail=textureLod(windNoise,q*3.87+.286,0.).rg;
    base+=.287*(detail.x-.463)+.15*(detail.y-.428);
    if(fine)base+=.094*(textureLod(windNoise,q*12.61+.465,0.).g-.44);
    float body=profile*smoothstep(threshold-.053,threshold+.143,base);
    float alignment=dot(normalize(p),sunDir);
    float opening=smoothstep(.985,.99991,alignment+.015*(detail.x-.46));
    float clear=sunPhase.x*(1.-air.y);
    return body*(1.-.997*clear*opening);
  }
  float ice(vec3 p){
    vec3 q=(p-wind(p.y)*cloudTime)*vec3(.000073,.00016,.00036)+.271;
    vec2 cell=textureLod(windNoise,q,0.).rg;
    float plume=textureLod(windNoise,q*3.36+vec3(.28,.07,.5*cell.x),0.).r;
    return smoothstep(.464,.75,.78*cell.x+.22*plume);
  }
  float extinction(){return .0037+.0016*air.y-.0025*air.z;}
`
const solar =
  volume +
  `
  varying vec2 uvScreen;
  uniform vec2 sunGround;
  void main(){
    vec2 ground=(uvScreen-.5)*5120.;
    float optical=0.;
    for(int i=0;i<SHADOW_STEPS;i++){
      float floorY=800.;
      float h=floorY+(float(i)+.5)*(2320.-floorY)/float(SHADOW_STEPS);
      vec2 xz=ground+sunGround*h;
      optical+=ambientDeck(vec3(xz.x,h,xz.y),false);
    }
    optical*=extinction()*(1520.)/float(SHADOW_STEPS)/max(.14,sunDir.y);
    vec2 xz=ground+sunGround*3690.;
    float cirrus=ice(vec3(xz.x,3690.,xz.y));
    optical+=cirrus*(.12+.16*air.y);
    float through=.144+.856*exp(-optical);
    gl_FragColor=vec4(through,0.,0.,1.);
  }`

const march =
  volume +
  `
  varying vec2 uvScreen;
  uniform mat4 rays,priorProjection;
  uniform sampler2D prior;
  uniform float phase,retention,elapsed;
  float rnd(vec2 seed){
    return fract(52.982*fract(dot(seed,vec2(.06711056,.00583715))));
  }
  // Approximate higher orders with broader, less attenuated lobes.
  // Evaluate the forward and back-scattering lobes once per view ray.
  float hg(float mu,float g){
    float denom=1.+g*g-2.*mu*g;
    return (1.-g*g)*inversesqrt(denom)/denom;
  }
  float scatter(vec3 p,float forward,float rho){
    float optical=.0;
    optical+=ambientDeck(p+sunDir*66.,false)*113.;
    optical+=ambientDeck(p+sunDir*212.,false)*217.;
    optical+=ambientDeck(p+sunDir*523.,false)*384.;
    optical+=ambientDeck(p+sunDir*1032.,false)*503.;
    optical*=extinction();
    float first=exp(-optical);
    float multiple=.32*exp(-optical*.39)+.14*exp(-optical*.147);
    float rim=forward*(.41+.59*(1.-rho));
    return (first*(.87+.96*rim)+multiple*(.72+.34*rim));
  }
  void main(){
    vec3 ray=normalize((rays*vec4(uvScreen*2.-1.,0.,1.)).xyz);
    if(ray.y<.028||air.z>.998){gl_FragColor=vec4(0.);return;}
    float clearSky=smoothstep(.043,.221,ray.y)*(1.-air.z);
    float cosine=max(0.,dot(ray,sunDir));
    float mu=dot(ray,sunDir);
    float scatterPhase=.77*hg(mu,.714)+.23*hg(mu,-.31);
    float forwardLobe=pow(cosine,24.);
    float solarCore=pow(cosine,46.);
    float edgeLight=.124*scatterPhase/(1.+.159*scatterPhase)*(1.-air.y*.82);
    float gold=sunPhase.x;
    float storm=max(air.y,.62*air.w);
    float twilight=smoothstep(.41,.92,night);
    vec3 ash=mix(vec3(.392,.51,.674),vec3(.418,.376,.481),gold);
    vec3 warm=mix(vec3(.565,.503,.416),mix(vec3(.762,.421,.183),vec3(.797,.346,.145),sunPhase.y),gold);
    ash=mix(ash,vec3(.294,.356,.398),storm);
    warm=mix(warm,vec3(.383,.407,.431),storm);
    float start=max(0.,(817.-origin.y)/ray.y);
    float finish=min(23900.,(2320.-origin.y)/ray.y);
    if(start>=finish){gl_FragColor=vec4(0.);return;}
    int steps=int(mix(float(VIEW_STEPS),24.,smoothstep(2200.,14600.,start))+.5);
    float ds=(finish-start)/float(steps);
    float jitter=fract(rnd(gl_FragCoord.xy)+(retention>0.?phase:0.));
    float distanceSample=start+jitter*ds;
    float remain=1.;
    vec3 rgb=vec3(0.);
    float depthSum=0.;
    for(int i=0;i<VIEW_STEPS;i++){
      if(i>=steps||remain<.022)break;
      vec3 p=origin+ray*distanceSample;
      float rho=ambientDeck(p,true);
      if(rho>.001){
        float h=clamp((p.y-800.)/1520.,0.,1.);
        float lit=scatter(p,forwardLobe,rho);
        float alpha=1.-exp(-rho*extinction()*ds*.86);
        float powder=.76+.24*(1.-exp(-3.7*rho));
        // Darken the thick underside and preserve transmitted sunlight at
        // thin edges. The existing four sun taps supply self-shadowing.
        float core=mix(.69,1.,smoothstep(.05,.56,h))+.083*h;
        float edge=1.-smoothstep(.08,.85,rho);
        vec3 outward=ash*core+warm*lit*powder;
        outward+=warm*(.205*solarCore+edgeLight*(.32+.82*edge))*lit*lit;
        outward+=vec3(.049,.041,.035)*gold*edge*lit;
        outward*=1.-.086*rho*(1.-min(1.,lit))*(1.-storm);
        outward=mix(outward,vec3(.612,.675,.78),.27*smoothstep(3200.,10400.,distanceSample)*(1.-gold));
        outward*=mix(vec3(1.),vec3(.49,.59,.78),twilight);
        float mass=remain*alpha;
        rgb+=mass*outward;
        depthSum+=mass*distanceSample;
        remain*=1.-alpha;
      }
      distanceSample+=ds;
    }
    float d=(3690.-origin.y)/ray.y;
    vec3 highPos=origin+ray*d;
    float feather=ice(highPos)*(.25+.15*air.y);
    vec3 high=mix(vec3(.895,.936,.997),vec3(.963,.663,.451),gold);
    high*=1.-.45*twilight;
    rgb+=remain*feather*high;
    depthSum+=remain*feather*d;
    remain*=1.-feather;
    float alpha=1.-remain;
    float distanceToCloud=depthSum/max(alpha,.00001);
    vec4 outCloud=vec4(rgb,alpha)*clearSky;
    if(retention>.0&&alpha>.006){
      vec3 center=origin+ray*distanceToCloud;
      vec3 drift=wind(center.y);
      vec4 clip=priorProjection*vec4(center-drift*elapsed,1.);
      vec2 old=.5+.5*clip.xy/max(.01,clip.w);
      float edge=max(abs(old.x-.5),abs(old.y-.5));
      if(clip.w>0.&&edge<.498){
        vec4 ref=texture2D(prior,old);
        float agreement=1.-smoothstep(.041,.226,abs(ref.a-outCloud.a));
        float shift=1.-smoothstep(.018,.17,distance(uvScreen,old));
        vec4 bounded=clamp(ref,outCloud-.094,outCloud+.094);
        outCloud=mix(outCloud,bounded,retention*agreement*shift);
      }
    }
    gl_FragColor=outCloud;
  }`

export async function createAtmosphere(renderer, shared, files, mobile) {
  const bytes = new Uint8Array(await files.binary('volume'))
  if (bytes.length !== 128 ** 3 * 2) throw Error('体积云密度场大小不符')
  const field = new T.Data3DTexture(bytes, 128, 128, 128)
  field.format = T.RGFormat
  field.wrapS = field.wrapT = field.wrapR = T.RepeatWrapping
  field.minFilter = field.magFilter = T.LinearFilter
  field.needsUpdate = true
  shared.windNoise.value = field
  const history = [0, 1].map(
    () =>
      new T.WebGLRenderTarget(1, 1, {
        depthBuffer: false,
        type: renderer.extensions.has('EXT_color_buffer_float') ? T.HalfFloatType : T.UnsignedByteType,
      }),
  )
  const side = mobile ? 192 : 384
  const shadow = new T.WebGLRenderTarget(side, side, { depthBuffer: false, format: T.RedFormat })
  shared.cloudLight.value = shadow.texture
  const camera2D = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const uniforms = {
    ...shared,
    prior: { value: null },
    rays: { value: new T.Matrix4() },
    priorProjection: { value: new T.Matrix4() },
    origin: { value: new T.Vector3() },
    phase: { value: 0 },
    retention: { value: 0 },
    elapsed: { value: 0 },
  }
  const pass = (fragmentShader) => {
    const scene = new T.Scene()
    scene.add(
      new T.Mesh(
        new T.PlaneGeometry(2, 2),
        new T.ShaderMaterial({
          uniforms,
          depthTest: false,
          depthWrite: false,
          toneMapped: false,
          defines: { VIEW_STEPS: mobile ? 24 : 36, SHADOW_STEPS: mobile ? 10 : 16 },
          vertexShader: `varying vec2 uvScreen;void main(){uvScreen=uv;gl_Position=vec4(position.xy,0.,1.);}`,
          fragmentShader,
        }),
      ),
    )
    return scene
  }
  const density = pass(march),
    project = pass(solar)
  let index = 0,
    prevTime = -1,
    sample = 0,
    lastShadow = -1
  const oldSun = new T.Vector3()
  const oldPosition = new T.Vector3()
  const oldAir = new T.Vector4()
  return (camera, clock) => {
    const { width, height } = renderer.domElement
    const resized = width !== shared.cloudSize.value.x || height !== shared.cloudSize.value.y
    if (resized) {
      shared.cloudSize.value.set(width, height)
      const scale = Math.min(0.5, Math.sqrt((mobile ? 72000 : 300000) / (width * height)))
      for (const target of history)
        target.setSize(Math.max(1, Math.round(width * scale)), Math.max(1, Math.round(height * scale)))
    }
    uniforms.origin.value.copy(camera.position)
    const sun = shared.sunDir.value
    shared.cloudMode.value = 1 - shared.air.value.z
    shared.sunGround.value.set(sun.x, sun.z).divideScalar(Math.max(0.14, sun.y))
    shared.cloudTime.value = clock
    if (shared.cloudMode.value < 0.0001) {
      prevTime = -1
      return
    }
    const dt = clock - prevTime
    const reset =
      resized ||
      dt < 0 ||
      dt > 0.32 ||
      prevTime < 0 ||
      oldSun.dot(sun) < 0.999 ||
      oldPosition.distanceToSquared(camera.position) > 144 ||
      Math.abs(oldAir.y - shared.air.value.y) > 0.12
    oldPosition.copy(camera.position)
    oldAir.copy(shared.air.value)
    uniforms.elapsed.value = reset ? 0 : dt
    uniforms.retention.value = reset ? 0 : 0.74
    uniforms.phase.value = (sample++ * 0.618033989) % 1
    uniforms.rays.value.extractRotation(camera.matrixWorld).multiply(camera.projectionMatrixInverse)
    uniforms.prior.value = history[index].texture
    index = 1 - index
    // A stationary solar atlas does not depend on the viewer's gaze.
    // Update after roughly one metre of drift or a new sun direction.
    const previousTarget = renderer.getRenderTarget()
    if (reset || clock - lastShadow >= 0.06 || !oldSun.equals(sun)) {
      lastShadow = clock
      renderer.setRenderTarget(shadow)
      renderer.render(project, camera2D)
    }
    renderer.setRenderTarget(history[index])
    renderer.render(density, camera2D)
    renderer.setRenderTarget(previousTarget)
    shared.cloudSky.value = history[index].texture
    uniforms.priorProjection.value.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
    oldSun.copy(sun)
    prevTime = clock
  }
}
