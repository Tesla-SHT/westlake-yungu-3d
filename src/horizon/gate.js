import * as T from 'three'
import { packedMesh } from './mesh.js'

export async function gateCoach(scene, files, shared) {
  const { read, check } = await packedMesh(files, 'gate')
  // Use the same direct and diffuse light as the street. Adding a light to
  // this group would also change the people, rails and train throughout campus.
  const paint = new T.ShaderMaterial({
    vertexColors: true,
    uniforms: shared,
    vertexShader: `
      attribute vec2 finish;
      varying vec2 gloss;
      varying vec3 tint, point, facing;
      void main() {
        point=(modelMatrix*vec4(position,1.)).xyz;
        facing=normalize(mat3(modelMatrix)*normal);
        tint=color;
        gloss=finish;
        gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
      }`,
    fragmentShader: `
      varying vec2 gloss;
      varying vec3 tint,point,facing;
      uniform vec3 sunDir,citySky,cityKey;
      void main() {
        vec3 n=normalize(facing);
        vec3 v=normalize(cameraPosition-point);
        vec3 r=reflect(-v,n);
        float fresnel=pow(1.-clamp(dot(n,v),0.,1.),4.);
        float sun=max(0.,dot(n,sunDir));
        float shine=pow(max(0.,dot(r,sunDir)),mix(155.,14.,gloss.x));
        vec3 sky=citySky*smoothstep(-.17,.13,r.y);
        vec3 rgb=tint*(citySky*(.67+.29*n.y)+cityKey*sun);
        rgb+=(.16+.38*gloss.y+.34*fresnel)*(sky*.62+cityKey*shine)*(1.-gloss.x);
        gl_FragColor=vec4(rgb,1.);
        #include <colorspace_fragment>
      }`,
  })
  const basis = new T.Group()
  basis.name = '南门 · 米金色考斯特'
  basis.rotation.x = -Math.PI / 2
  scene.add(basis)
  const root = new T.Group()
  const heading = (Math.PI * 10) / 9
  root.rotation.z = heading
  basis.add(root)
  for (let i = 0; i < 5; i++) {
    const position = read(Float32Array, 3)
    const [n, count] = read(Uint32Array, 2)
    const packed = read(Int16Array, n * 10)
    const stream = new Float32Array(n * 11)
    for (let j = 0; j < n; j++) {
      for (let k = 0; k < 9; k++)
        stream[11 * j + k] = packed[10 * j + k] / (k < 3 ? 6000 : k < 6 ? 32767 : 14000)
      stream[11 * j + 9] = (packed[10 * j + 9] >> 7) * 0.01
      stream[11 * j + 10] = (packed[10 * j + 9] & 127) * 0.01
    }
    const buffer = new T.InterleavedBuffer(stream, 11)
    const geo = new T.BufferGeometry()
    for (const [name, size, offset] of [
      ['position', 3, 0],
      ['normal', 3, 3],
      ['color', 3, 6],
      ['finish', 2, 9],
    ]) {
      geo.setAttribute(name, new T.InterleavedBufferAttribute(buffer, size, offset))
    }
    geo.setIndex(new T.BufferAttribute(read(Uint16Array, count + (count & 1)).subarray(0, count), 1))
    const mesh = new T.Mesh(geo, paint)
    mesh.position.fromArray(position)
    root.add(mesh)
  }
  check()
  const shadow = new T.Mesh(
    new T.PlaneGeometry(10, 5.6),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      vertexShader: `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 local;
      void main(){
        local=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        #include <logdepthbuf_vertex>
      }`,
      fragmentShader: `
      #include <common>
      #include <logdepthbuf_pars_fragment>
      varying vec2 local;
      float shade(vec2 d){return exp(-dot(d,d));}
      void main(){
        #include <logdepthbuf_fragment>
        float body=shade(max(vec2(0.),abs(local)-vec2(2.99,.649))/vec2(.549,.439));
        float broad=shade(max(vec2(0.),abs(local-vec2(.224,-.234))-vec2(2.792,.56))/vec2(.904,.734));
        vec2 tyre=vec2(min(abs(local.x-2.079),abs(local.x+1.856)),abs(local.y)-1.016);
        float occlusion=(1.-.678*body)*(1.-.396*broad)*(1.-.79*shade(tyre/vec2(.415,.245)))*(1.-.91*shade(tyre/vec2(.154,.101)));
        gl_FragColor=vec4(.027,.023,.021,1.-occlusion);
      }`,
    }),
  )
  shadow.position.z = 0.006
  root.add(shadow)
  // The shot ends before the bus reaches the end of the lane. Keep it
  // parked on the forecourt in the persistent walkable scene.
  root.position.set(5.23, -476.89, 0.096)
  return basis
}
