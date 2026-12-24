// Directional cloud banks, their warm lower faces and a sun disc in world
// coordinates. The lens response is evaluated separately after occlusion.
export const horizonLight = `
  vec3 paintHorizon(vec3 source,vec3 dir,vec3 sun,vec2 sunPhase,vec3 hdr) {
    float d=length(dir-sun);
    float elevation=max(dir.y,0.);
    float evening=sunPhase.y;
    float hot=exp(-d*2.3);
    float upper=smoothstep(.03,.94,elevation);
    float altitude=exp(-abs(elevation-.13)*4.35);
    vec2 plane=dir.xz/(elevation+.235);
    float billows=cloudNoise(plane*vec2(2.,4.7)+3.741);
    float wisps=cloudNoise(plane*vec2(4.6,11.1)+billows*.66);
    float bright=dot(hdr,vec3(.21,.66,.13));
    float body=smoothstep(.326,.753,billows*.69+.31*wisps+.047*min(1.,bright));
    float thin=smoothstep(.35,.71,wisps);
    float cover=mix(.29,.96,smoothstep(.03,.26,dir.y))*body;
    vec3 horizonColor=mix(vec3(1.,.724,.506),vec3(1.,.548,.298),evening);
    vec3 middle=mix(vec3(.475,.625,.8),vec3(.515,.388,.547),evening);
    vec3 high=mix(vec3(.208,.41,.697),vec3(.133,.209,.402),evening);
    vec3 base=mix(middle,high,upper);
    base=mix(base,horizonColor,exp(-elevation*4.6));
    float silver=pow(max(0.,1.-abs(body-.5)*2.),2.)*(.33+.67*thin);
    vec3 lower=mix(vec3(.998,.774,.607),vec3(1.,.502,.327),evening);
    vec3 top=mix(vec3(.467,.523,.648),vec3(.318,.271,.413),evening);
    vec3 bank=mix(top,lower,min(1.,altitude*.85+hot*.54+thin*.18));
    bank+=silver*vec3(.28,.195,.143)*(.28+altitude+hot);
    base=mix(base,bank,cover*.86);
    vec3 sky=base+vec3(.047,.023,.016)*(wisps-.5);
    sky=mix(sky,source,.22+.12*upper);
    sky+=vec3(.21,.146,.058)*hot*(.65+.63*thin);
    sky+=vec3(1.,.78,.49)*(.4*exp(-12.*d)+.37*exp(-42.*d));
    return mix(source,sky,sunPhase.x*smoothstep(-.022,.065,dir.y));
  }`
