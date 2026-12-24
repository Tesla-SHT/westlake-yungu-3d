import * as T from 'three'
import { packedMesh } from './mesh.js'
import { shadeGLSL } from './shade.js'

function cityShader(shared, palette, facades) {
  return new T.ShaderMaterial({
    uniforms: { ...shared, palette: { value: palette }, facades: { value: facades } },
    side: T.DoubleSide,
    vertexShader: `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      attribute float ink;
      varying vec3 point;
      varying vec2 panels;
      flat varying int slot;
      void main(){
        point=position;
        #ifdef USE_INSTANCING
          point=(instanceMatrix*vec4(position,1.)).xyz;
        #endif
        panels=uv/4096.;
        slot=int(ink+.5);
        gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader: `
      #include <common>
      #include <logdepthbuf_pars_fragment>
      ${shadeGLSL}
      varying vec3 point;
      varying vec2 panels;
      flat varying int slot;
      uniform highp sampler2DArray facades;
      uniform sampler2D palette;
      uniform vec3 cityKey,citySky,horizon,sunDir;
      uniform vec4 season,air;
      uniform float night;
      void main(){
        #include <logdepthbuf_fragment>
        vec4 base=texelFetch(palette,ivec2(slot,0),0);
        vec4 emission=texelFetch(palette,ivec2(slot,1),0);
        vec3 n=normalize(cross(dFdx(point),dFdy(point)));
        float distanceToEye=length(point-cameraPosition);
        bool vehicle=slot>=28&&slot<=36;
        vec3 paint=base.rgb;
        vec3 lights=emission.rgb;
        // The original maps store surface modulation, warm and cool panes.
        // Derivatives keep subpixel rooms integrated as the train recedes.
        vec3 pattern=texture(facades,vec3(panels,max(0.,base.a))).rgb;
        if(base.a>=0.){
          paint*=mix(1.,pattern.r,.818);
          lights=lights*pattern.g+vec3(.332,.643,1.)*pattern.b;
        }
        if(!vehicle)paint=mix(paint,vec3(.739,.812,.921),season.z*smoothstep(.71,.981,n.y)*.78);
        float direct=max(0.,dot(n,sunDir))*lightThroughCloud(point);
        vec3 colour=paint*(citySky*(.81+.19*n.y)+cityKey*direct);
        colour+=lights*emission.a*(night*(vehicle?.97:1.31)+(vehicle?.044:.009));
        gl_FragColor=vec4(colour,1.);
        #include <tonemapping_fragment>
        gl_FragColor=sRGBTransferOETF(gl_FragColor);
        float haze=1.-exp(-distanceToEye*(.000117+.00044*air.y+.000115*air.w));
        gl_FragColor.rgb=mix(gl_FragColor.rgb,horizon,haze);
        gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(gl_FragColor));
      }`,
  })
}

export async function hangzhou(scene, files, shared, budget) {
  const { read, check } = await packedMesh(files, 'horizon')
  const palette = new T.DataTexture(read(Float32Array, 512), 64, 2, T.RGBAFormat, T.FloatType)
  palette.needsUpdate = true
  const facades = new T.DataArrayTexture(read(Uint8Array, 512 * 384 * 4 * 6), 512, 384, 6)
  facades.wrapS = facades.wrapT = T.RepeatWrapping
  facades.magFilter = T.LinearFilter
  facades.minFilter = T.LinearMipmapLinearFilter
  facades.generateMipmaps = true
  facades.needsUpdate = true
  const ground = (size) => {
    const map = new T.DataTexture(read(Uint8Array, size * size * 4), size, size)
    map.magFilter = T.LinearFilter
    map.minFilter = T.LinearMipmapLinearFilter
    map.generateMipmaps = map.needsUpdate = true
    return { value: map }
  }
  const fabric = ground(1152),
    precinct = ground(896)
  const material = cityShader(shared, palette, facades)
  function geometry(count) {
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.BufferAttribute(read(Float32Array, count * 3), 3))
    g.setAttribute('uv', new T.BufferAttribute(read(Int16Array, count * 2), 2))
    g.setAttribute('ink', new T.BufferAttribute(read(Uint8Array, (count + 3) & ~3).subarray(0, count), 1))
    g.computeBoundingBox()
    g.computeBoundingSphere()
    return g
  }
  const [sectors] = read(Uint32Array, 1)
  let triangles = 0
  for (let i = 0; i < sectors; i++) {
    const counts = read(Uint32Array, 5)
    const g = geometry(counts[0])
    const mesh = new T.Mesh(g, material)
    mesh.name = '杭州西站 · 规划街区和高架'
    const levels = [0, 0.4, 1, 2, 4].map((error, k) => ({ error, start: 0, count: counts[k] }))
    budget.register(mesh, g.boundingBox, levels, 'city')
    triangles += counts[0] / 3
  }
  const cars = []
  for (let i = 0; i < 6; i++) {
    const mesh = new T.InstancedMesh(geometry(read(Uint32Array, 1)[0]), material, 40)
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    mesh.name = '合杭高铁 · CR400BF-Z'
    mesh.frustumCulled = false
    mesh.count = 0
    cars.push(mesh)
    scene.add(mesh)
  }
  const roster = read(Uint8Array, read(Uint32Array, 1)[0])
  const samples = 605
  const poses = read(Float32Array, roster.length * samples * 5)
  check()
  const m = new T.Matrix4()
  const rotation = new T.Euler(0, 0, 0, 'YXZ')
  const bounds = new T.Sphere(new T.Vector3(), 18)
  function update(time) {
    for (const car of cars) car.count = 0
    const sample = (time * 5) % (samples - 1)
    const k = Math.min(samples - 2, Math.floor(sample))
    const a = sample - k
    let offset = 0
    const channel = (j) => T.MathUtils.lerp(poses[offset + j], poses[offset + 5 + j], a)
    for (let index = 0; index < roster.length; index++) {
      offset = (index * samples + k) * 5
      bounds.center.set(channel(0), channel(2), -channel(1))
      if (!budget.view.intersectsSphere(bounds)) continue
      const part = cars[roster[index]]
      rotation.set(0, channel(3), -channel(4), 'YXZ')
      m.makeRotationFromEuler(rotation).setPosition(bounds.center)
      part.setMatrixAt(part.count++, m)
    }
    budget.stats.cars = 0
    for (const car of cars) {
      car.visible = car.count > 0
      if (!car.visible) continue
      budget.stats.cars += car.count
      car.instanceMatrix.needsUpdate = true
    }
  }
  return { fabric, precinct, update, triangles }
}
