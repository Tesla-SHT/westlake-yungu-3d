import { neighbourhood } from './courts.js'
import { makeRanges } from './ranges.js'
import { shadeGLSL, valleyLight } from './shade.js'
import * as T from 'three'
import { streetFurniture } from './streets.js'

// The metric relief and building envelopes come from the *same* layout as
// the long-lens campus shots. Outside the gates only the skyline is estimated.
export async function district(scene, distant, files, uniforms) {
  const [data, cover, shade, roads] = await Promise.all([
    files.binary('district'),
    files.texture('district.webp'),
    files.texture('belt.webp', false),
    files.texture('streets.webp', false),
    streetFurniture(scene, files, uniforms),
  ])
  const [tag, side, count, vertexCount] = new Uint32Array(data, 0, 4)
  if (tag !== 20261223) throw new Error('远景地形版本不一致')
  const footprints = new Float32Array(data, 16, 8 * count)
  const offset = 16 + footprints.byteLength
  const positions = new Float32Array(data, offset, 4 * vertexCount)
  const ink = new Uint8Array(data, offset, positions.byteLength)
  const coords = new Float32Array(data, offset + positions.byteLength, side)
  const heights = new Int16Array(data, coords.byteOffset + coords.byteLength, side * side)
  const material = new T.ShaderMaterial({
    uniforms: {
      ...uniforms,
      outside: { value: cover },
      beneath: { value: shade },
      streets: { value: roads },
    },
    side: T.DoubleSide,
    vertexShader: `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      attribute vec4 zone;
      varying vec3 point;
      varying vec3 slope;
      varying vec4 surface;
      void main() {
        point=position;
        slope=normal;
        surface=zone;
        #ifdef USE_INSTANCING
          point=(instanceMatrix*vec4(position,1.)).xyz;
          slope=normalize(mat3(instanceMatrix)*slope);
        #endif
        gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader: `
      #include <common>
      #include <logdepthbuf_pars_fragment>
      ${shadeGLSL}
      ${valleyLight}
      varying vec3 slope,point;
      varying vec4 surface;
      uniform sampler2D outside,beneath,streets;
      uniform vec3 sunDir,cityKey,citySky,horizon;
      uniform float night,filmTime;
      uniform vec2 sunPhase;
      uniform vec4 season,air;
      float noise2(vec2 seed) {
        vec3 a=fract(seed.xyx*.1031);
        a+=dot(a,a.yzx+31.33);
        return fract((a.x+a.y)*a.z);
      }
      void main() {
        #include <logdepthbuf_fragment>
        if(surface.a>.5&&surface.a<1.5&&length(point.xz)>=1520.)discard;
        // The instancing define only exists in the vertex shader. Route
        // façade fragments by a per-mesh tag so nearby walls keep their roofs.
        if(surface.a>19.&&length(point.xz)<1500.)discard;
        if(surface.a>8.&&surface.a<19.&&length(point.xz)>=1500.)discard;
        vec3 n=normalize(slope);
        if(surface.a>19.)n=normalize(cross(dFdx(point),dFdy(point)));
        float distanceToEye=length(point-cameraPosition);
        float paneLight=0.;
        vec3 lampColor=vec3(.99,.501,.182);
        vec3 albedo=vec3(0.);
        if (surface.a>8.) {
          vec3 wall=surface.rgb;
          albedo=mix(wall,vec3(.263,.263,.255),max(0.,n.y));
          if (abs(n.y)<.41) {
            vec2 meters=vec2(dot(point.xz,vec2(-n.z,n.x)),point.y);
            vec2 grid=meters*vec2(.311,.316);
            vec2 uv=abs(fract(grid)-.5);
            float distanceFade=(1.-smoothstep(1180.,3280.,distanceToEye));
            vec2 edge=vec2(.284);
            vec2 spread=max(fwidth(grid)*.59,vec2(.039));
            vec2 mask=1.-smoothstep(edge-spread,edge+spread,uv);
            float pane=mask.x*mask.y;
            float strokes=1.-smoothstep(.008,.076,abs(uv.y-.452));
            albedo*=vec3(.958,.957,.948)*(.875+.181*noise2(floor(point.xz/215.)))+
               vec3(.127)*strokes*distanceFade;

            float setback=floor(dot(point.xz,n.xz)*.163);
            vec2 id=floor(grid)+setback*vec2(37.,-11.);
            float resident=noise2(id);
            float tint=noise2(id+vec2(12.67,-4.03));
            float dimmer=noise2(id+vec2(-2.89,7.3));
            vec2 story=vec2(floor(grid.y),setback);
            float occupation=.537+.19*noise2(story+.71)+.122*noise2(story-3.56);
            float score=resident+.0049*sin(filmTime*.48+18.*tint)-occupation;
            float edgeX=fract(grid.x)-(.129+.47*dimmer);
            float width=max(.028,.5*spread.x);
            float curtain=mix(.19,1.,smoothstep(-width,width,edgeX));
            float warm=mix(.001,1.,smoothstep(-.009,.009,score))*mix(.323,1.24,dimmer)*curtain;
            lampColor=mix(vec3(1.,.536,.218),vec3(.884,.899,1.),smoothstep(.53,.77,tint));
            lampColor=mix(lampColor,vec3(.242,.539,1.),smoothstep(.89,.985,tint));

            albedo=mix(albedo,vec3(.069,.115,.145),.94*mix(.39,pane,distanceFade));
            float distantWindow=.026+.145*noise2(floor(point.xz*.024));
            paneLight=mix(distantWindow,warm*pane,distanceFade);
          }
        } else {
          albedo=surface.rgb*surface.rgb;
          if (surface.a>.5 && surface.a<1.5) {
            vec2 uv=point.xz*vec2(1.,-1.)/10240.+.5;
            vec3 earth=texture2D(outside,uv).rgb;
            float fade=1.-smoothstep(4880.,5120.,max(abs(point.x),abs(point.z)));
            float turf=noise2(floor(point.xz*.65));
            float spread=1.-smoothstep(220.,1120.,distanceToEye);
            albedo=mix(vec3(.109,.151,.127),earth*vec3(.732,.837,.789)+vec3(.031,.028,.029),fade);
            albedo*=1.+(turf-.5)*.135*spread;
          } else if (surface.a>1.5 && surface.a<2.5) {
            albedo=vec3(.055,.197,.177);
          } else if (surface.a>2.5 && surface.a<3.5) {
            albedo=vec3(.262,.287,.304);
          } else if (surface.a>3.5) {
            vec2 xy=point.xz*vec2(1.,-1.)/2880.+.5;
            paneLight=texture2D(streets,xy).r*.439;
          }
        }
        float snowCover=season.z*smoothstep(.56,.944,n.y);
        if(surface.a>8.||surface.a<1.5)albedo=mix(albedo,vec3(.657,.781,.94),snowCover*.607);
        float direct=max(0.,dot(n,sunDir))*lightThroughCloud(point);
        vec3 radiance=albedo*(citySky*(.833+.167*n.y)+cityKey*direct);
        if(surface.a<10. && point.y<.14) {
          vec3 mask=texture2D(beneath,point.xz*vec2(1.,-1.)/3160.+.5).rgb;
          float shadow=mix(mask.r,mask.g,step(0.,-sunDir.x));
          float localMap=1.-smoothstep(1480.,1570.,max(abs(point.x),abs(point.z)));
          radiance*=1.-min(.88,shadow*.92*(1.-night)*localMap+mask.b*.33*localMap);
        }
        radiance+=lampColor*night*paneLight*(.94+.55*air.z);
        gl_FragColor=vec4(radiance,1.);
        #include <tonemapping_fragment>
        gl_FragColor=sRGBTransferOETF(gl_FragColor);
        float haze=1.-exp(-(.00046+.0017*air.y+.00045*air.w)*distanceToEye);
        float atmosphere=.34+.66*smoothstep(80.,1690.,distanceToEye);
        float heightFade=1.-.11*smoothstep(95.,441.,point.y);
        float last=1.-smoothstep(10600.,20500.,distanceToEye);
        vec3 mist=horizon;
        if(surface.a>8.){
          float blue=smoothstep(.45,.91,night);
          vec3 dust=valleyDust(sunPhase.x,blue,air.z);
          mist=valleyMist(horizon,dust,distanceToEye,point.y,air.y);
          haze*=1.-.105*smoothstep(1050.,3700.,distanceToEye)*(1.-air.y);
        }
        gl_FragColor.rgb=mix(gl_FragColor.rgb,mist,mix(1.,haze*atmosphere*heightFade,last));
        gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(gl_FragColor));
      }`,
  })

  const city = new T.InstancedMesh(new T.BoxGeometry(), material, count)
  const palette = [0xb2b2ac, 0xd2d1ca, 0xa4a19d, 0x939a9d].map((c) => new T.Color(c))
  const values = new Float32Array(count * 4)
  const mat = new T.Matrix4(),
    scale = new T.Vector3()
  let kept = 0
  for (let i = 0; i < count; i++) {
    const j = i * 8,
      kind = footprints[j + 7]
    const radius = Math.hypot(footprints[j + 3], footprints[j + 5]) * 0.5
    if (Math.hypot(footprints[j], footprints[j + 2]) - radius > 1500) continue
    mat.makeRotationY(footprints[j + 6])
    mat.scale(scale.fromArray(footprints, j + 3))
    mat.setPosition(footprints[j], footprints[j + 1], footprints[j + 2])
    city.setMatrixAt(kept, mat)
    palette[kind].toArray(values, kept * 4)
    values[kept * 4 + 3] = 12 + kind
    kept++
  }
  city.count = kept
  city.geometry.setAttribute('zone', new T.InstancedBufferAttribute(values, 4))
  city.name = '城市轮廓与街区 · 估算'
  city.computeBoundingSphere()
  city.renderOrder = 2

  const geometry = new T.BufferGeometry()
  const uv = new Float32Array(vertexCount * 4),
    point = new Float32Array(vertexCount * 3)
  for (let i = 0; i < vertexCount; i++) {
    const k = i * 4
    point.set(positions.subarray(k, k + 3), i * 3)
    uv[k] = ink[k * 4 + 12] / 255
    uv[k + 1] = ink[k * 4 + 13] / 255
    uv[k + 2] = ink[k * 4 + 14] / 255
    uv[k + 3] = ink[k * 4 + 15]
  }
  geometry.setAttribute('position', new T.BufferAttribute(point, 3))
  geometry.setAttribute('zone', new T.BufferAttribute(uv, 4))
  geometry.computeVertexNormals()
  const streets = new T.Mesh(geometry, material)
  streets.name = '城市道路、桥梁与近邻'
  const landscape = new T.PlaneGeometry(1, 1, side - 1, side - 1)
  const land = landscape.attributes.position
  const zone = new Float32Array(land.count * 4)
  for (let i = 0; i < land.count; i++) {
    land.setXYZ(i, coords[i % side], heights[i] / 20, coords[Math.floor(i / side)])
    zone[i * 4 + 3] = 1
  }
  // The fragment pass hands off to the outer relief at 1,520 m. Remove
  // whole cells outside the circle before submission, preserving its rim.
  const nearCells = []
  for (let row = 0; row < side - 1; row++) {
    const z = Math.max(0, coords[row], -coords[row + 1])
    for (let col = 0; col < side - 1; col++) {
      const x = Math.max(0, coords[col], -coords[col + 1])
      if (x * x + z * z >= 1520 * 1520) continue
      const i = col + side * row
      nearCells.push(i, i + side, i + 1, i + side, i + side + 1, i + 1)
    }
  }
  // Normals along the handover are computed with the complete neighbours.
  landscape.setAttribute('zone', new T.BufferAttribute(zone, 4))
  landscape.computeVertexNormals()
  landscape.setIndex(nearCells)
  landscape.boundingSphere = new T.Sphere(new T.Vector3(), 1700)
  const hills = new T.Mesh(landscape, material)
  hills.name = '起伏地形与远山'
  hills.renderOrder = 3
  scene.add(streets, city, hills)
  const detail = await makeRanges(distant, files, uniforms, material)
  detail.courts = await neighbourhood(scene, files, uniforms, material.uniforms.beneath)
  return { city, streets, hills, detail }
}
