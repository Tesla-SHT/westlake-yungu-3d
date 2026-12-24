const field = [
  [404.41546630859375, 22.600000381469727, 115.09709930419922],
  [403.2348937988281, 22.600000381469727, 272.4708251953125],
  [497.6163024902344, 22.600000381469727, 118.35215759277344],
  [497.6948547363281, 22.600000381469727, 266.4235534667969],
]

// The pitch has four tilted area lamps. Approximate the beam at a receiver
// using its angle to the fixture axis and the distance from the emitting disc.
export const fieldLight = `
  uniform float lampGain;
  float pitchLight(vec3 p){
    if(lampGain<.001||distance(p.xz,vec2(451.74,194.34))>156.)return 0.;
    const vec3 fixtures[4]=vec3[4](${field.map((x) => 'vec3(' + x.map((v) => v.toFixed(4)).join(',') + ')').join(',')});
    vec3 goal=vec3(451.74,0.,194.34);
    float intensity=0.;
    for(int i=0;i<4;i++){
      vec3 delta=p-fixtures[i];
      float lengthToLight=max(length(delta),1.);
      vec3 axis=normalize(goal-fixtures[i]);
      float cosine=dot(axis,delta/lengthToLight);
      float spread=smoothstep(.5878,.98,cosine);
      float reach=1.-smoothstep(89.,134.,lengthToLight);
      intensity+=spread*reach*1030./(lengthToLight*lengthToLight+95.);
    }
    return lampGain*min(1.6,intensity);
  }`
