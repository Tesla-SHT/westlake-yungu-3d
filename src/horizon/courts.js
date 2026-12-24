import { fieldLight } from './streetLight.js'
import * as T from 'three'
import { packedMesh } from './mesh.js'
import { shadeGLSL } from './shade.js'
import { skyNoise } from './airNoise.js'

// Extruded façades register on the original district blocks. Lighting and
// snow follow the same world-space signal as the tree and district shaders.
export async function neighbourhood(scene, files, shared, beneath) {
  const { read, check } = await packedMesh(files, 'courts')
  const [tag, side] = read(Uint32Array, 2)
  if (tag !== 0x43525432 || side !== 2048) throw Error('街区图层版本不匹配')
  const contact = new T.DataTexture(read(Uint8Array, side * side * 2), side, side, T.RGFormat)
  contact.minFilter = contact.magFilter = T.LinearFilter
  contact.needsUpdate = true
  const material = new T.ShaderMaterial({
    uniforms: { ...shared, beneath, contact: { value: contact } },
    side: T.DoubleSide,
    vertexShader: `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      attribute vec4 swatch;
      uniform float printOffset;
      varying vec4 pigment;
      varying vec3 point;
      void main(){
        point=position;
        float role=floor(swatch.a*255.+.5);
        if(role>=12.&&role<=14.)point.y+=printOffset;
        pigment=swatch;
        gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader: `
      #include <common>
      #include <logdepthbuf_pars_fragment>
      ${shadeGLSL}
      ${fieldLight}
      ${skyNoise}
      varying vec3 point;
      varying vec4 pigment;
      uniform sampler2D beneath,contact;
      uniform vec3 sunDir,cityKey,citySky,horizon;
      uniform vec4 season,air;
      uniform float night,coating;
      void main(){
        #include <logdepthbuf_fragment>
        vec3 n=normalize(cross(dFdx(point),dFdy(point)));
        float range=length(point-cameraPosition);
        float role=floor(pigment.a*255.+.5);
        float up=smoothstep(.47,.94,n.y);
        vec3 colour=pow(pigment.rgb,vec3(2.2));
        vec2 local=texture2D(contact,.5+point.xz/2304.).rg;
        float wet=season.w;
        if(role==1.||role==15.||role==16.){
          float grass=airNoise(.15*point.xz)+.35*airNoise(.85*point.xz);
          colour*=.67+.39*grass;
          colour=mix(colour,vec3(.225,.14,.048),season.y*.49);
        }
        if(role==2.){
          colour*=.98-.31*wet;
          colour+=wet*vec3(.024,.033,.046)*up;
        }
        if(role==3.)colour+=.045*citySky;
        if(role>=10.){
          if(role<=11.&&coating<.001)discard;
          if(role>=12.&&role<=14.&&coating<.15)discard;
          vec2 wind=point.xz*vec2(1.464,.764);
          float scale=role<12.?.164:role==12.?2.28:role<=14.?1.53:role==15.?.173:role==16.?.201:role==17.?.328:.469;
          float drift=cloudNoise(wind*scale);
          float fleck=airNoise(point.xz*3.91)-.5;
          vec3 low=vec3(.502,.576,.681),high=vec3(.866,.914,.982);
          if(role==11.){low=vec3(.533,.603,.701);high=vec3(.893,.941,.999);}
          if(role==12.){low=vec3(.629,.694,.833);high=vec3(.895,.942,.994);}
          if(role==13.){low=vec3(.272,.344,.434);high=vec3(.517,.586,.674);}
          if(role==14.){low=vec3(.342,.414,.524);high=vec3(.614,.691,.827);}
          if(role==15.){low=vec3(.441,.511,.602);high=vec3(.868,.917,.982);}
          if(role==16.){low=vec3(.316,.388,.461);high=vec3(.723,.815,.866);}
          if(role==17.){low=vec3(.363,.412,.486);high=vec3(.661,.721,.818);}
          if(role==18.){low=vec3(.172,.213,.259);high=vec3(.437,.505,.579);}
          vec3 snow=mix(low,high,smoothstep(.196,.746,drift))+.044*fleck;
          colour=mix(colour,snow,coating*max(up,role<15.?.96:.0));
        }else{
          colour=mix(colour,vec3(.65,.77,.901),season.z*up*(role==2.?.44:.84));
        }
        float direct=max(0.,dot(n,sunDir))*lightThroughCloud(point);
        float ground=1.-smoothstep(.2,2.6,point.y);
        vec3 occlusion=texture2D(beneath,.5+point.xz*vec2(1.,-1.)/3160.).rgb;
        float shadow=mix(occlusion.r,occlusion.g,step(0.,-sunDir.x));
        float canopy=local.r*.47;
        direct*=1.-ground*min(.93,shadow+canopy);
        float contactShade=1.-ground*(.23*occlusion.b+.27*canopy);
        vec3 lit=colour*(citySky*(.823+.177*n.y)+cityKey*direct)*contactShade;
        float lamps=lampGain;
        vec3 warm=vec3(1.,.596,.282);
        float wash=local.g*(1.-smoothstep(0.,12.,point.y));
        lit+=warm*lamps*((.075+.86*colour)*wash+(role==4.?1.4:0.));
        if(role>=5.&&role<=8.){
          float tint=hashAir(floor(point.xz*.34)+floor(point.y*.31));
          lit+=lamps*mix(warm,vec3(.56,.74,1.),step(.67,tint))*(.047+.20*tint);
        }
        lit+=vec3(.79,.913,1.)*pitchLight(point)*(.042+colour*.58)*up;
        gl_FragColor=vec4(lit,1.);
        #include <tonemapping_fragment>
        gl_FragColor=sRGBTransferOETF(gl_FragColor);
        float haze=1.-exp(-(.00046+.0017*air.y+.00045*air.w)*range);
        gl_FragColor.rgb=mix(gl_FragColor.rgb,horizon,haze*(.34+.66*smoothstep(80.,1690.,range)));
        gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(gl_FragColor));
      }`,
  })
  const group = new T.Group()
  group.name = '街巷与庭院'
  let triangles = 0
  for (;;) {
    const [vertices, count, layer] = read(Uint32Array, 3)
    if (!vertices) break
    const geometry = new T.BufferGeometry()
    geometry.setAttribute('position', new T.BufferAttribute(read(Float32Array, vertices * 3), 3))
    geometry.setAttribute('swatch', new T.BufferAttribute(read(Uint8Array, vertices * 4), 4, true))
    geometry.setIndex(new T.BufferAttribute(read(Uint32Array, count), 1))
    geometry.computeBoundingSphere()
    const tile = new T.Mesh(geometry, material)
    tile.name = '街区 ' + layer + ' · ' + group.children.length
    group.add(tile)
    triangles += count / 3
  }
  check()
  scene.add(group)
  return { tiles: group.children.length, triangles }
}
