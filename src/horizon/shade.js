import * as T from 'three'

export function cloudUniforms() {
  return {
    sunGround: { value: new T.Vector2() },
    cloudLight: { value: null },
    cloudSky: { value: null },
    cloudMode: { value: 0 },
    cloudSize: { value: new T.Vector2() },
    cloudTime: { value: 0 },
    windNoise: { value: null },
  }
}

// Project a 3D receiver onto the horizontal optical-depth atlas along the
// direction of sunlight. A rail 100 m up sees the correct displaced shadow.
export const shadeGLSL = `
  uniform sampler2D cloudLight;
  uniform vec2 sunGround;
  uniform float cloudMode;
  float lightThroughCloud(vec3 receiver){
    if(cloudMode<.001)return 1.;
    vec2 st=(receiver.xz-sunGround*receiver.y)/5120.;
    float edge=max(abs(st.x),abs(st.y));
    float through=texture2D(cloudLight,.5+st).r;
    return mix(1.,through,cloudMode*(1.-smoothstep(.41,.5,edge)));
  }
`

// Share the hue of scattered light between the outer city and the mountains.
// Otherwise distant buildings turn white against a much darker valley.
export const valleyLight = `
  vec3 valleyDust(float gold,float blue,float nightfall){
    vec3 dust=mix(vec3(.643,.755,.84),vec3(.806,.628,.562),gold);
    dust=mix(dust,vec3(.423,.526,.68),blue);
    return mix(dust,vec3(.124,.158,.261),nightfall);
  }

  vec3 valleyMist(vec3 skyline,vec3 dust,float d,float height,float cover){
    float scatter=smoothstep(1020.,3640.,d)*(1.-cover);
    float base=.80+.12*smoothstep(-2.,118.,height);
    vec3 mist=mix(skyline,dust*base,scatter);
    return mix(mist,skyline,smoothstep(5900.,23300.,d)*.74);
  }
`
