import * as THREE from "three";
import { cloudUniforms, shadeGLSL } from "./horizon/shade.js";
import { asset, readGrid } from "./media.js";

export const weather = {
  day:  { label:"晴天", haze:0xdde7f2, distance:1550, rotation:2.32, light:[1,1,1] },
  dusk: { label:"蓝调", haze:0x7087ae, distance:1490, rotation:2.19, light:[.20,.26,.43] },
  snow: { label:"落雪", haze:0xe0e6ed, distance:505, rotation:3.02, light:[.87,.91,.965] }
};

const atmosphere = /* glsl */`
uniform sampler2D panorama;
uniform float skyRotation;
uniform float sunset;
uniform float winter;
uniform vec3 mist;
uniform float sightRange;
uniform float time;
const float pi = 3.1415926536;
vec3 clouds(vec3 direction) {
  vec3 d=normalize(direction);
  vec2 uv=vec2(atan(d.z,d.x)/(2.*pi)+skyRotation/(2.*pi), .5+asin(clamp(d.y,-.9999,.9999))/pi);
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  dx.x-=floor(dx.x+.5);
  dy.x-=floor(dy.x+.5);
  vec3 color=textureGrad(panorama,uv,dx,dy).rgb;
  float horizon=1.-smoothstep(-.051,.115,d.y);
  return mix(color,mist,horizon*.82);
}
float noise2(vec2 q) {
  vec3 p=fract(vec3(q.xyx)*.1031);
  p+=dot(p,p.yzx+33.33);
  return fract((p.x+p.y)*p.z);
}
`;

const vertex = /* glsl */`
varying vec3 p;
varying vec3 n;
varying vec3 tint;
varying vec2 lightUV;
void main(){
  vec4 pos=vec4(position,1.);
  vec3 direction=normal;
  tint=color.rgb;
  #ifdef USE_INSTANCING
    pos=instanceMatrix*pos;
    direction=mat3(instanceMatrix)*direction;
  #endif
  p=(modelMatrix*pos).xyz;
  n=normalize(mat3(modelMatrix)*direction);
  lightUV=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`;

export const baseLighting = /* glsl */`
  vec3 ambient=vec3(.405,.467,.583)*(.75+.25*up);
  vec3 direct=vec3(.83,.756,.652)*diffuse;
`;

const fragment = atmosphere + shadeGLSL + /* glsl */`
uniform bool enhanced;
uniform sampler2D centralGarden;
varying vec3 p;
varying vec3 n;
varying vec3 tint;
varying vec2 lightUV;
uniform sampler2D shadows;
uniform sampler2D lightAtlas;
uniform bool loop;
float visibility(vec2 uv,float y) {
  float obstacle=texture2D(lightAtlas,uv).r*127.5;
  return 1.-smoothstep(y+.25,y+1.14,obstacle);
}
uniform sampler2D paving;
uniform sampler2D granite;
uniform sampler2D turf;
uniform sampler2D road;
uniform sampler2D frost;
uniform vec3 sunTint;
uniform int surface;
uniform bool canopy;
uniform bool beacon;
uniform bool portal;
uniform bool lettering;
uniform bool lamp;
uniform bool auditorium;
uniform bool stoneName;

float joints(vec2 xy, float width) {
  vec2 aa=clamp(fwidth(xy),vec2(.00015),vec2(.46));
  vec2 d=abs(fract(xy+.5)-.5);
  vec2 line=(1.-smoothstep(vec2(width),width+aa*.72,d))*min(vec2(1.),vec2(width*2.)/aa);
  return max(line.x,line.y);
}

void main() {
  vec3 normal=normalize(n);
  vec3 cam=cameraPosition-p;
  float meters=length(cam);
  vec3 eye=cam/max(meters,.01);
  normal=faceforward(normal,-eye,normal);
  vec3 r=reflect(-eye,normal);
  vec3 sun=normalize(vec3(.922,1.,.627));
  vec2 auv=p.xz/1240.+.5;
  vec4 ambientMap=texture2D(lightAtlas,auv);
  vec2 tuv=auv-vec2(.922,.627)*p.y/1240.;
  vec2 d=vec2(.000155,0.);
  float sunlight=.25*(visibility(tuv-d.xy,p.y)+visibility(tuv+d.xy,p.y)+
                 visibility(tuv-d.yx,p.y)+visibility(tuv+d.yx,p.y));
  sunlight*=1.-.8*ambientMap.a*(1.-smoothstep(.1,5.,p.y));
  float diffuse=max(dot(normal,sun),0.);
  float up=max(normal.y,0.);
  float glancing=pow(1.-abs(dot(eye,normal)),4.);
  float detail=1.-smoothstep(60.,200.,meters);
  vec3 base=tint;
  bool lawn=tint.g>tint.r*1.15 && tint.g>tint.b*1.62;
  bool water=abs(tint.r-.0392)<.002 && abs(tint.g-.15686)<.004 && abs(tint.b-.2157)<.004;
  float shadow=1.;
  float lit=0.;
  float snowFactor=0.;
  float localLight=ambientMap.b*(1.-smoothstep(0.,8.3,p.y));
  float occlusion=mix(.61+.39*ambientMap.g,1.,smoothstep(0.,4.5,p.y));

  if (surface==1) {
    shadow=.63+.37*texture2D(shadows,lightUV).r;
    vec2 stadium=vec2(max(abs(p.x+5.65)-4.57,0.),p.z-501.61);
    float planted=smoothstep(1.38,2.03,length(stadium))*(1.-smoothstep(3.58,4.45,length(stadium)));
    shadow*=1.-planted*.74;
    shadow*=1.-.31*exp(-1.7*pow(max(abs(p.x+5.65)-4.25,0.),2.)-1.7*pow(abs(p.z-501.49),2.));
    if (lawn) {
      vec3 grass=texture2D(turf,p.xz*.251).rgb;
      base*=mix(vec3(.86,1.,.92),clamp(.32+grass*1.29,vec3(.24),vec3(1.56)),.74*detail);
      base*=vec3(.68,.81,.68);
    } else if (up>.64 && !water) {
      bool dark=dot(base,vec3(.333))<.155;
      if (dark) {
        base*=.53+texture2D(road,p.xz*.224).rgb*1.3;
      } else {
        vec2 tile=p.xz/vec2(1.15,.575);
        tile.x+=.5*mod(floor(tile.y),2.);
        float seam=joints(tile,.0048);
        vec3 stone=texture2D(paving,p.xz*.24).rgb;
        float grain=dot(stone,vec3(.333333));
        base*=1.+detail*((grain-.54)*.72-.36*seam+(noise2(floor(tile))-.5)*.092);
      }
    }
    snowFactor=smoothstep(.37,.88,up);
    localLight+=.12*exp(-.0046*dot(p.xz-vec2(-5.65,483.),p.xz-vec2(-5.65,483.)));
  } else if (canopy) {
    base*=lawn ? vec3(.78,1.01,.79) : vec3(.88,.87,.91);
    base*=.93+.14*noise2(floor(p.xz*3.));
    snowFactor=smoothstep(-.16,.77,normal.y)*.92;
  } else {
    float axis=abs(normal.x)>abs(normal.z) ? p.z : p.x;
    if (loop) axis=atan(p.x,-p.z)*122.9;
    if (auditorium) axis=atan(p.x-54.608,-p.z-23.55)*32.75;
    vec2 facade=vec2(axis,p.y);
    bool glass=tint.b>tint.r*1.19 && tint.b>tint.g*1.045 && tint.r<.279 && abs(normal.y)<.66;
    if (glass) {
      vec3 sky=clouds(r);
      // The ground-floor glazing is divided into bays. The offset internal
      // plane gives a change of parallax as the viewer approaches the window.
      float stride=auditorium ? 1.71 : loop ? 1.55 : 1.86;
      vec2 at=facade/vec2(stride,loop ? 2.855 : 3.47);
      float frame=joints(at,.0125);
      vec2 back=at+vec2(dot(eye,vec3(normal.z,0.,-normal.x)),eye.y)*.6/max(.26,abs(dot(eye,normal)));
      float inner=step(.97,fract(back.x));
      float ceiling=1.-smoothstep(.125,.143,abs(fract(back.y+.22)-.5));
      float reflectTrees=smoothstep(-.13,.03,r.y)*(1.-smoothstep(.005,.24,r.y));
      sky=mix(sky,vec3(.063,.113,.083),reflectTrees*(.6+.26*noise2(floor(r.xz*73.))));
      base=mix(base*vec3(.49,.61,.69),sky*.62,.22+glancing*.51);
      base*=.77+.22*ceiling+.19*inner;
      base=mix(base,vec3(.135,.156,.167),frame*detail*.82);
      vec2 room=vec2(floor((axis+.18)/3.6),floor((p.y-.42)/3.95));
      float lampSeed=noise2(room+floor(p.xz/24.));
      float litRoom=auditorium ? .72 : smoothstep(.52,.64,lampSeed)*.73;
      float randomLight=.77+.26*noise2(floor(back*vec2(1.,.64)));
      lit=(.05+litRoom)*(.52+.4*ceiling+.095*inner)*randomLight*(1.-.94*frame);
      if (auditorium) lit+=.42*exp(-.147*pow(p.y-4.2,2.))*(1.-frame);
      if (loop && p.y<5.7) lit+=.149*(1.-frame);
    } else if (lettering) {
      base*=vec3(1.26,1.16,1.1);
      base+=vec3(.23,.115,.027)*pow(max(dot(sun,r),0.),14.);
      lit=.96;
    } else if (stoneName || portal || (tint.r>.46 && abs(normal.y)<.65)) {
      vec2 uv=abs(normal.y)>.6 ? p.xz : facade;
      base*=1.+detail*(texture2D(granite,uv*.215).r-.53)*.45;
      if (portal) {
        vec2 grid=normal.y<-.58 ? (p.xz-vec2(-5.65,481.28))/vec2(1.86,1.52) : uv/vec2(1.495,1.15);
        base*=1.-.57*joints(grid,.006)*detail;
        if (normal.y<-.65) base*=.90;
        base*=1.-.13*exp(-abs(p.y-10.48)*1.25);
        float d=length(vec2(mod(p.x+7.65,4.)-2.,p.z-475.48));
        if (normal.y<-.58) lit=.22+1.2*exp(-4.*d*d);
      }
      if (stoneName) {
        base*=1.18;
        lit=.16+.43*exp(-.64*p.y)*(.5+.5*cos((p.x+5.65)*3.927));
      }
    }
    snowFactor=smoothstep(.53,.88,up)*.87;
    if (lamp && p.y>3.12 && tint.r>.213) lit=1.4;
    if (auditorium && p.y<11.52) {
      // The sheltered face of each pier receives very little sky light.
      // Curved radial shading keeps the white piers legible in the shadow.
      vec2 fromHall=p.xz-vec2(54.608,-23.55);
      float radius=length(fromHall);
      float outer=dot(normal.xz,normalize(fromHall));
      float shelter=smoothstep(33.15,40.38,radius);
      if (radius>36.28 && radius<40.27 && abs(normal.y)<.5 && p.y>.425) {
        float lightFromGrass=smoothstep(-.88,.76,outer);
        float value=mix(.11,1.03,lightFromGrass)*(.57+.43*shelter);
        value+=.065*glancing+.03*exp(-p.y);
        float section=min(abs(p.y-3.132),min(abs(p.y-5.91),abs(p.y-8.692)));
        float joint=1.-smoothstep(.003,.01+fwidth(p.y),section);
        base*=value*(1.-.44*joint*detail);
        base*=.61+.39*smoothstep(.4,1.32,p.y);
      } else if (up>.6 && radius>30. && p.y<.46) {
        float angle=atan(-fromHall.y,fromHall.x);
        vec2 tiles=vec2(angle*34.,radius)/vec2(1.31,.721);
        base*=.18+.78*smoothstep(35.,41.66,radius);
        base*=.65+.63*texture2D(paving,p.xz*.29).r-.17*joints(tiles,.005);
        base+=glancing*vec3(.086,.104,.146);
      } else if (normal.y<-.63) {
        base*=.38+.34*shelter;
      }
      if (radius<39.8 && p.y<10.7) snowFactor*=.12;
    }
    if (auditorium && tint.r>.56 && p.y<11.4) {
      float inward=length(p.xz-vec2(54.608,-23.55));
      lit=max(lit,.37*(1.-smoothstep(32.,40.8,inward))+.29*exp(-.74*p.y));
    }
    if (loop && normal.y<-.64) lit+=.07;
    if (beacon && p.y>6.) lit=.18+.36*pow(max(dot(normal,normalize(vec3(.26,0.,1.))),0.),2.);
  }
  if (winter>.001 && snowFactor>.001 && !water) {
    vec3 rough=texture2D(frost,p.xz*.219).rgb;
    float coat=mix(.93,.68,smoothstep(.1,.56,tint.r));
    vec3 snow=vec3(.82,.879,.942)*(.68+.43*rough);
    base=mix(base,snow,winter*coat*snowFactor*mix(.76,1.,shadow));
  }
${baseLighting}
  if (enhanced) {
    float transmission=lightThroughCloud(p);
    direct*=.17+.83*transmission;
    ambient*=.87+.13*transmission;
    if (lawn && !canopy && up>.7 && p.y<.47 && length(p.xz)<111.) {
      vec2 ground=vec2(p.x,-p.z);
      vec3 garden=texture2D(centralGarden,.5+ground/256.).rgb;
      vec2 cut=garden.gb-vec2(128./255.);
      float stripe=dot(cut,vec2(eye.x,-eye.z));
      float wear=garden.r*(.17+.66*noise2(floor(ground*.61)));
      vec3 turfColor=texture2D(turf,ground*.143).rgb;
      float tufts=dot(turfColor,vec3(.27,.62,.11));
      base*=vec3(.87,.97,.84)*(.91+.24*tufts+.16*stripe);
      base=mix(base,vec3(.251,.188,.094),wear*.45*(1.-winter));
    }
  }
  vec3 diffuseLight=mix(ambient+direct*sunlight,vec3(.74,.79,.85)*(.79+.21*up),winter);
  diffuseLight=mix(diffuseLight,vec3(.42,.52,.68)*(.82+.18*up),sunset);
  vec3 result=base*diffuseLight*sunTint*mix(shadow,1.,max(winter*.52,sunset*.42));
  result*=occlusion;
  result+=sunset*(lit*vec3(1.35,.582,.162)+localLight*vec3(.67,.386,.117)*(.26+base*.71));
  if (beacon && p.y>5.) {
    float uplight=.44+.56*smoothstep(6.,74.,p.y);
    float bright=.5+.5*dot(normal,normalize(vec3(.3,.13,-1.)));
    result+=sunset*vec3(.97,.98,.81)*uplight*(.43+bright*.57);
  }
  if (water) {
    float ripple=sin(p.x*3.8+p.z*1.11+time*1.31)+.55*sin(p.z*5.3-p.x*2.4+time);
    r.y+=.018*ripple;
    vec3 refl=clouds(r);
    result=mix(vec3(.028,.126,.17)*sunTint,refl,.23+glancing*.45);
    result*=.6+.4*shadow;
    result+=.37*pow(max(dot(sun,normalize(r)),0.),146.)*(1.-winter);
  }
  float amount=1.-exp(-pow(meters/sightRange,1.83));
  result=mix(result,mist,amount);
  gl_FragColor=vec4(result,1.);
  #include <colorspace_fragment>
}
`;

export async function surfaceKit(renderer) {
  const loader=new THREE.TextureLoader();
  async function tiled(name) {
    const tex=await loader.loadAsync(asset(name));
    tex.wrapS=tex.wrapT=THREE.RepeatWrapping;
    tex.anisotropy=Math.min(renderer.capabilities.getMaxAnisotropy(),4);
    return tex;
  }
  const [granite,paving,turf,road,frost] = await Promise.all(
    ["granite_tile","concrete_pavement_02","grass_ground","clean_asphalt","asphalt_snow"]
      .map(n=>tiled("surface/"+n+".webp")));
  const lightData=await readGrid("lighting");
  const size=Math.sqrt(lightData.length/4);
  if (!Number.isInteger(size)) throw new Error("无效的光照图");
  const lightAtlas=new THREE.DataTexture(lightData,size,size,THREE.RGBAFormat);
  lightAtlas.magFilter=lightAtlas.minFilter=THREE.LinearFilter;
  lightAtlas.needsUpdate=true;
  const skies=await Promise.all(Object.keys(weather).map(key=>tiled("sky/"+key+".webp")));
  const env = {};
  Object.keys(weather).forEach((key,i)=>{
    skies[i].colorSpace=THREE.SRGBColorSpace;
    skies[i].wrapT=THREE.ClampToEdgeWrapping;
    env[key]=skies[i];
  });
  const shared={
    ...cloudUniforms(), enhanced:{value:false}, centralGarden:{value:null},
    panorama:{value:env.day}, skyRotation:{value:0}, sunset:{value:0},winter:{value:0},
    mist:{value:new THREE.Color()}, sightRange:{value:1}, sunTint:{value:new THREE.Vector3()},
    time:{value:0}, lightAtlas:{value:lightAtlas}, paving:{value:paving},granite:{value:granite}, turf:{value:turf},
    frost:{value:frost}, road:{value:road}, shadows:{value:null}
  };
  function setWeather(key) {
    const setting=weather[key];
    shared.panorama.value=env[key];
    shared.skyRotation.value=setting.rotation;
    shared.sunset.value=Number(key==="dusk");
    shared.winter.value=Number(key==="snow");
    shared.mist.value.set(setting.haze);
    shared.sightRange.value=setting.distance;
    shared.sunTint.value.fromArray(setting.light);
  }
  const sky=new THREE.Mesh(new THREE.SphereGeometry(2600,48,26),
    new THREE.ShaderMaterial({
      side:THREE.BackSide,depthTest:false,depthWrite:false,uniforms:shared,
      vertexShader:`varying vec3 viewDir;
        void main(){
          viewDir=position;
          gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        }`,
      fragmentShader:atmosphere+`varying vec3 viewDir;
        void main(){
          gl_FragColor=vec4(clouds(viewDir),1.);
          #include <colorspace_fragment>
        }`
    }));
  sky.renderOrder=-100;
  sky.frustumCulled=false;
  const materials=new Map();
  function apply(mesh) {
    const label=mesh.name;
    const layer=parseInt(mesh.userData?.layer||"0",10);
    const ground=!!mesh.material.map;
    if (ground) shared.shadows.value=mesh.material.map;
    const flags={
      surface:ground?1:0,loop:layer===3,
      canopy:mesh.isInstancedMesh===true && /draft/.test(label) && !/lamp|light|Bollard|座椅|Bench/i.test(label),
      beacon:/titanium/.test(label),portal:/South_portal/.test(label),
      lettering:/南门铜字/.test(label),lamp:/lamp|light|Bollard/i.test(label),
      auditorium:layer===2,stoneName:/South_name_wall/.test(label)
    };
    const key=JSON.stringify(flags);
    if (!materials.has(key)) {
      const props=Object.fromEntries(Object.entries(flags).map(([name,value])=>[name,{value}]));
      const material=new THREE.ShaderMaterial({
        vertexShader:vertex,fragmentShader:fragment,vertexColors:true,
        side:THREE.DoubleSide,uniforms:{...shared,...props}
      });
      material.name=key;
      materials.set(key,material);
    }
    mesh.material=materials.get(key);
  }
  setWeather("day");
  function atmosphereAt(key,altitude) {
    const setting=weather[key];
    const t=THREE.MathUtils.smoothstep(altitude,70,440);
    const dusk=key==="dusk";
    shared.sightRange.value=setting.distance*(1+t*(dusk?1.73:.66));
    shared.mist.value.set(setting.haze);
    if (dusk) shared.mist.value.lerp(nightHorizon,t*.98);
  }
  const nightHorizon=new THREE.Color(0x203558);
  return {sky,apply,setWeather,shared,atmosphereAt};
}
