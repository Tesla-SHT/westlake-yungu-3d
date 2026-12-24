export const skyNoise = `
  float hashAir(vec2 p){
    vec3 q=fract(p.xyx*vec3(.1031,.1047,.0973));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  float airNoise(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hashAir(i),hashAir(i+vec2(1.,0.)),f.x),
               mix(hashAir(i+vec2(0.,1.)),hashAir(i+1.),f.x),f.y);
  }
  float cloudNoise(vec2 p){
    mat2 R=mat2(1.76,1.03,-1.03,1.76);
    float f=.52*airNoise(p);
    p=R*p+1.74;
    f+=.26*airNoise(p);
    p=R*p+5.68;
    f+=.13*airNoise(p);
    return f+.09*airNoise(R*p);
  }`
