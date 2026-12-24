import { distanceBudget, ridges } from './landscape.js'
import { hangzhou } from './hangzhou.js'
import * as T from 'three'
import { shadeGLSL, valleyLight } from './shade.js'
import { skyNoise } from './airNoise.js'

import { packedMesh } from './mesh.js'
// Split only the index stream. The shared vertices keep identical lighting at
// every tile edge. Bound each section by the vertices it actually references.
function addSectors(budget, geometry, material, name, order) {
  const positions = geometry.attributes.position.array
  const triangles = geometry.index.array
  const sectors = Array.from({ length: 36 }, () => ({ count: 0, cursor: 0, box: new T.Box3() }))
  const ids = new Uint8Array(triangles.length / 3)
  for (let i = 0; i < triangles.length; i += 3) {
    const vertex = 3 * triangles[i]
    const x = positions[vertex],
      z = positions[vertex + 2]
    const radial = x * x + z * z
    const band = radial < 4300 ** 2 ? 0 : radial < 10300 ** 2 ? 1 : 2
    const sector = Math.min(11, Math.floor(6 + (Math.atan2(z, x) * 6) / Math.PI))
    const id = band * 12 + sector
    ids[i / 3] = id
    sectors[id].count += 3
  }
  for (const tile of sectors) tile.indices = new Uint32Array(tile.count)
  const vertex = new T.Vector3()
  for (let i = 0; i < triangles.length; i += 3) {
    const tile = sectors[ids[i / 3]]
    for (let j = 0; j < 3; j++) {
      const index = triangles[i + j]
      tile.indices[tile.cursor++] = index
      tile.box.expandByPoint(vertex.fromArray(positions, 3 * index))
    }
  }
  for (const tile of sectors) {
    if (!tile.count) continue
    const slice = new T.BufferGeometry()
    for (const [key, value] of Object.entries(geometry.attributes)) slice.setAttribute(key, value)
    slice.setIndex(new T.BufferAttribute(tile.indices, 1))
    slice.boundingBox = tile.box
    slice.boundingSphere = tile.box.getBoundingSphere(new T.Sphere())
    const mesh = new T.Mesh(slice, material)
    mesh.name = name
    mesh.renderOrder = order
    budget.register(mesh, tile.box, [{ error: 0, count: tile.count, start: 0 }], 'city')
  }
}

// Retain the local GLB around campus. Outside this fixed radius the detailed
// mountains and city use a second camera to preserve depth precision.
export async function makeRanges(scene, files, shared, cityMaterial) {
  const { read, geometry, check } = await packedMesh(files, 'foothills')
  const budget = distanceBudget(scene)
  const district = await hangzhou(scene, files, shared, budget)
  const hills = new T.BufferGeometry()
  hills.setAttribute('position', new T.BufferAttribute(read(Float32Array, read(Uint32Array, 1)[0] * 3), 3))
  const blocks = geometry()
  const cover = new T.DataTexture(read(Uint8Array, 1024 * 1024 * 4), 1024, 1024)
  cover.generateMipmaps = true
  cover.minFilter = T.LinearMipmapLinearFilter
  cover.magFilter = T.LinearFilter
  cover.needsUpdate = true
  // Skip the film's reflection mask. The walk reflects its own water meshes.
  read(Uint8Array, 512 * 512)
  // Preserve the source slopes even where the distant mesh has been reduced.
  const normal = read(Int16Array, hills.attributes.position.count * 3)
  if (normal.length % 2) read(Uint16Array, 1)
  hills.setAttribute('normal', new T.BufferAttribute(normal, 3, true))
  const sites = blocks.attributes.position
  blocks.computeVertexNormals()
  const ink = new Float32Array(sites.count * 4)
  for (let i = 0; i < sites.count; i++) ink.set([0.395, 0.398, 0.391, 21], 4 * i)
  blocks.setAttribute('zone', new T.BufferAttribute(ink, 4))
  addSectors(budget, blocks, cityMaterial, '远城区 · 估算块面', 2)
  const material = new T.ShaderMaterial({
    uniforms: {
      ...shared,
      fabric: district.fabric,
      precinct: district.precinct,
      cover: { value: cover },
      outside: cityMaterial.uniforms.outside,
      beneath: cityMaterial.uniforms.beneath,
    },
    side: T.DoubleSide,
    toneMapped: true,
    vertexShader: `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 site,slope;
      void main(){
        site=position;
        slope=normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(site,1.);
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader: `
      #include <common>
      #include <logdepthbuf_pars_fragment>
      ${skyNoise}
      ${shadeGLSL}
      ${valleyLight}
      varying vec3 site,slope;
      uniform vec3 sunDir,horizon;
      uniform float night;
      uniform vec2 sunPhase;
      uniform vec4 season,air;
      uniform sampler2D cover,outside,beneath,fabric,precinct;
      uniform vec3 citySky,cityKey;
      uniform float cloudTime;
      void main(){
        #include <logdepthbuf_fragment>
        vec3 ray=site-cameraPosition;
        float d=length(ray);
        if(length(site.xz)<1490.)discard;
        vec3 dir=ray/d;
        vec3 n=normalize(slope);
        float sun=max(0.,dot(dir,sunDir));
        float gold=sunPhase.x;
        float blue=smoothstep(.45,.91,night);
        float range=max(abs(site.x),abs(site.z));
        vec3 tile=texture2D(cover,.5+site.xz/10240.).rgb;
        float density=mix(smoothstep(-.012,.081,tile.g-tile.r),.68,smoothstep(4260.,5080.,range));
        float fine=cloudNoise(site.xz*.011);
        float woods=cloudNoise(site.xz*.0027);
        float leaf=density*(.41+.59*woods);
        float key=clamp(.45+dot(n,sunDir)*.67-.28*sunDir.y,0.,1.);
        vec3 forest=mix(vec3(.236,.352,.344),vec3(.093,.268,.224),leaf);
        forest=mix(forest,vec3(.438,.295,.128),season.y*woods*.585);
        float cap=smoothstep(64.,313.,site.y+61.*fine)*smoothstep(.78,.97,n.y);
        forest=mix(forest,vec3(.731,.799,.857),season.z*(.119+.73*cap));
        forest*=.61+.55*key*lightThroughCloud(site)+.22*fine;
        forest+=vec3(.143,.071,.018)*key*gold;
        forest*=mix(vec3(1.),vec3(.48,.56,.81),blue);
        forest*=1.-.59*air.z;
        float bank=cloudNoise(site.xz*.0013-vec2(.0023,.00076)*cloudTime);
        float floorMist=1.-smoothstep(12.,132.,site.y+77.*(bank-.51));
        float valley=floorMist*(.246+.416*bank);
        vec3 dust=valleyDust(gold,blue,air.z);
        float transmittance=exp(-d*.000089)*(.955-valley);
        vec3 atmosphere=mix(dust,horizon,smoothstep(5900.,23300.,d)*.74);
        vec3 colour=mix(atmosphere,forest,transmittance);
        colour+=vec3(.16,.075,.026)*gold*pow(sun,14.)*(1.-colour);

        // Carry the same satellite albedo, occlusion and sunlight across
        // the mesh boundary before the increasing mountain haze takes over.
        float radius=length(site.xz);
        vec2 mapPoint=site.xz*vec2(1.,-1.);
        vec3 earth=texture2D(outside,mapPoint/10240.+.5).rgb;
        vec3 streets=texture2D(fabric,.5+mapPoint/18432.).rgb;
        vec2 stationUV=(mapPoint+vec2(4795.827,3924.476))/2329.6;
        vec3 west=texture2D(precinct,.5+stationUV).rgb;
        vec3 suburban=mix(vec3(.32,.37,.365),vec3(.18,.31,.38),streets.g);
        float imprint=clamp(dot(streets,vec3(.94,.9,.64)),0.,1.);
        colour=mix(colour,suburban*(1.-.74*night)+streets.r*vec3(.25,.153,.066)*night,imprint*.38);
        float locality=(1.-smoothstep(.29,.48,length(stationUV)))*(.85-.46*night);
        colour=mix(colour,mix(sqrt(west),atmosphere,.46)*(1.-.68*night),locality);
        vec3 soil=earth*vec3(.732,.837,.789)+vec3(.031,.028,.029);
        soil=mix(soil,vec3(.657,.781,.94),season.z*smoothstep(.56,.944,n.y)*.607);
        vec3 mask=texture2D(beneath,mapPoint/3160.+.5).rgb;
        float localMap=1.-smoothstep(1480.,1570.,range);
        float shadow=mix(mask.r,mask.g,step(0.,-sunDir.x));
        float direct=max(0.,dot(n,sunDir))*lightThroughCloud(site);
        vec3 base=soil*(citySky*(.833+.167*n.y)+cityKey*direct);
        base*=1.-min(.88,shadow*.92*(1.-night)*localMap+mask.b*.33*localMap);
        gl_FragColor=vec4(base,1.);
        #include <tonemapping_fragment>
        gl_FragColor=sRGBTransferOETF(gl_FragColor);
        float haze=1.-exp(-(.00046+.0017*air.y+.00045*air.w)*d);
        vec3 mist=valleyMist(horizon,dust,d,site.y,air.y);
        float cityEdge=smoothstep(1500.,2100.,radius);
        vec3 suburb=gl_FragColor.rgb;
        // The road atlas covers the valley beyond the street-light geometry.
        float roads=streets.r*cityEdge;
        suburb=mix(suburb,vec3(.35,.36,.39),roads*.6*(1.-night));
        suburb+=vec3(.93,.53,.24)*roads*night;
        vec3 lowland=mix(suburb,mix(horizon,mist,cityEdge),
                         haze*(.34+.66*smoothstep(80.,1690.,d))*(1.-.19*cityEdge*(1.-air.y)));
        float restore=mix(smoothstep(1680.,5020.,radius),smoothstep(1530.,2410.,radius),smoothstep(1.,44.,site.y));
        float rain=air.y*(.69+.31*smoothstep(1000.,3500.,d));
        gl_FragColor=vec4(mix(lowland,mix(colour,horizon,rain),restore),1.);
        gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(gl_FragColor));
      }`,
  })
  const terrain = await ridges(read, hills, material, budget)
  check()
  scene.userData.far = budget
  scene.userData.landscape = (camera, height, time, reset) => {
    budget.update(camera, height, reset)
    district.update(time)
  }
  return { terrain, skyline: blocks.index.count / 3, planned: district.triangles }
}
