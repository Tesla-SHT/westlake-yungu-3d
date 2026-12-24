import * as T from 'three'

// Compressed mesh archives contain aligned typed arrays in drawing order.
export async function packedMesh(files, name) {
  const bytes = await files.binary(name)
  let offset = 0
  function read(type, count) {
    const data = new type(bytes, offset, count)
    offset += data.byteLength
    return data
  }
  function geometry() {
    const [vertices, indices] = read(Uint32Array, 2)
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.BufferAttribute(read(Float32Array, vertices * 3), 3))
    g.setIndex(new T.BufferAttribute(read(Uint32Array, indices), 1))
    return g
  }
  function check() {
    if (offset !== bytes.byteLength) throw Error('图层长度不一致 ' + name)
  }
  return { read, geometry, check }
}
