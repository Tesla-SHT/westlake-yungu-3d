import * as T from 'three'

export async function streetFurniture(scene, files, shared) {
  const data = await files.binary('street')
  const [tag, count, vertices] = new Uint32Array(data, 0, 3)
  if (tag !== 20261223) throw new Error('路灯数据损坏')
  const dots = new Float32Array(data, 12, count * 7)
  const columns = new Float32Array(data, 12 + dots.byteLength, vertices * 7)

  function buffers(values) {
    const array = new T.InterleavedBuffer(values, 7)
    const geometry = new T.BufferGeometry()
    geometry.setAttribute('position', new T.InterleavedBufferAttribute(array, 3, 0))
    geometry.setAttribute('spec', new T.InterleavedBufferAttribute(array, 4, 3))
    return geometry
  }
  const geometry = buffers(columns)
  geometry.computeVertexNormals()
  const furniture = new T.Mesh(
    geometry,
    new T.ShaderMaterial({
      uniforms: { ...shared },
      side: T.DoubleSide,
      vertexShader: `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      attribute vec4 spec;
      varying vec3 p;
      varying vec3 shade;
      varying float marker;
      uniform vec3 sunDir,cityKey,citySky;
      void main() {
        p=position;
        shade=spec.rgb*(citySky*.67+cityKey*max(0.,dot(sunDir,normal)));
        marker=spec.a;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        #include <logdepthbuf_vertex>
      }`,
      fragmentShader: `
      #include <common>
      #include <logdepthbuf_pars_fragment>
      varying vec3 p,shade;
      varying float marker;
      uniform vec3 horizon;
      uniform float night,haze;
      void main() {
        #include <logdepthbuf_fragment>
        vec3 radiance=shade+vec3(1.,.545,.174)*marker*night*5.3;
        gl_FragColor=vec4(radiance,1.);
        #include <tonemapping_fragment>
        gl_FragColor=sRGBTransferOETF(gl_FragColor);
        gl_FragColor.rgb=mix(gl_FragColor.rgb,horizon,1.-exp(-pow(length(p-cameraPosition)*haze,1.82)));
        gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(gl_FragColor));
      }`,
    }),
  )
  furniture.name = '周围道路 · 路灯'
  const diameter = { value: 900 }
  const material = new T.ShaderMaterial({
    uniforms: { ...shared, diameter },
    transparent: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
    vertexShader: `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      attribute vec4 spec;
      uniform float diameter,haze,night;
      varying vec3 lightTint;
      varying float power;
      void main() {
        lightTint=spec.yzw;
        vec4 p=viewMatrix*vec4(position,1.);
        float meters=length(p.xyz);
        float px=diameter*projectionMatrix[1][1]*spec.x/max(1.,-p.z);
        gl_PointSize=clamp(px,3.,173.);
        float fade=exp(-pow(meters*haze,1.81));
        power=.74*night*fade*(1.-smoothstep(136.,343.,meters))*min(1.,.18+px*.296)*smoothstep(.6,3.8,meters);
        p.z+=.092;
        gl_Position=projectionMatrix*p;
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader: `
      #include <common>
      #include <logdepthbuf_pars_fragment>
      varying vec3 lightTint;
      varying float power;
      void main() {
        #include <logdepthbuf_fragment>
        float r=length(gl_PointCoord-.5)*2.;
        if(r>1.)discard;
        float glow=.197*exp(-r*r*4.77)+.634*exp(-r*r*74.);
        gl_FragColor=vec4(pow(lightTint,vec3(.682)),glow*power);
        gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(gl_FragColor));
      }`,
  })
  const lamps = new T.Points(buffers(dots), material)
  lamps.renderOrder = 8
  lamps.name = '路灯与栏板灯晕'
  const size = new T.Vector2()
  lamps.onBeforeRender = (renderer) => {
    diameter.value = renderer.getDrawingBufferSize(size).y
  }
  scene.add(furniture, lamps)
  return { count, vertices }
}
