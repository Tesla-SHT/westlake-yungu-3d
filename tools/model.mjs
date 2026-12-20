// Read just the arrays used by the metric campus GLB. No network or WebGL required.
import { readFileSync } from "node:fs";

const types = {5120: Int8Array, 5121: Uint8Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array};
const dimensions = {SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4};

export function openCampus(file) {
  const data = readFileSync(file);
  if (data.toString("ascii", 0, 4) !== "glTF" || data.readUInt32LE(4) !== 2) {
    throw new Error("Expected a glTF 2.0 binary");
  }
  const end = 20 + data.readUInt32LE(12);
  const doc = JSON.parse(data.toString("utf8", 20, end));
  const start = data.byteOffset + end + 8;
  function values(index) {
    const a = doc.accessors[index];
    const view = doc.bufferViews[a.bufferView];
    if (view.byteStride || a.sparse) throw new Error("This exporter expects tightly packed accessors");
    const offset = start + (view.byteOffset || 0) + (a.byteOffset || 0);
    return new types[a.componentType](data.buffer, offset, a.count * dimensions[a.type]);
  }
  return doc.nodes.map((node, index) => {
    const item = doc.meshes[node.mesh].primitives[0];
    const instanced = node.extensions?.EXT_mesh_gpu_instancing?.attributes;
    const positions = item.attributes.POSITION;
    return {
      index, name: node.name,
      layer: Number.parseInt(node.extras?.layer || "0", 10),
      vertices: values(positions),
      min: doc.accessors[positions].min,
      max: doc.accessors[positions].max,
      colours: values(item.attributes.COLOR_0),
      indices: values(item.indices),
      origins: instanced && values(instanced.TRANSLATION),
      scales: instanced && values(instanced.SCALE)
    };
  });
}
