// The exact same viewer runs on a static server, GitHub Pages, or in the
// self-contained HTML export. No external CDN or analytics endpoints.
const cache=new Map();
export function asset(name) {
  const packed=globalThis.walkArchive;
  if (!packed) {
    // Keep already downloaded GLBs, panoramas and lighting in the browser cache.
    const version=name.startsWith("horizon/") ? "2.1.0" : "2.0.0-c3b0672";
    return new URL("assets/"+name+"?v="+version,document.baseURI).href;
  }
  if (cache.has(name)) return cache.get(name);
  if (!Object.hasOwn(packed,name)) throw new Error("缺少漫游资源 "+name);
  const [type,source]=packed[name];
  const raw=atob(source);
  const bytes=new Uint8Array(raw.length);
  for (let i=0;i<bytes.length;i++) bytes[i]=raw.charCodeAt(i);
  const uri=URL.createObjectURL(new Blob([bytes],{type}));
  cache.set(name,uri);
  delete packed[name];
  return uri;
}

async function parseArchive(response) {
  if (!response.ok) throw new Error("读取地形失败 "+response.status);
  const data=await response.arrayBuffer();
  const bytes=new Uint8Array(data);
  // Some hosts set Content-Encoding: gzip and clients decompress before JS.
  if (bytes[0]!==31 || bytes[1]!==139) return bytes;
  const stream=new Blob([data]).stream().pipeThrough(new DecompressionStream("gzip"));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

export async function readGrid(name) {
  return parseArchive(await fetch(asset(name+".gz")));
}


export async function loadModel(loader,name,onProgress) {
  if (!globalThis.walkArchive) return loader.loadAsync(asset(name),onProgress);
  const key=name+".gz";
  const url=asset(key);
  const bytes=await parseArchive(await fetch(url));
  // The main bundle owns each model exactly once. Unpin the compressed Blob
  // after inflation so it doesn't compete with the geometry on phones.
  URL.revokeObjectURL(url);
  cache.delete(key);
  onProgress?.({loaded:bytes.length,total:bytes.length});
  return loader.parseAsync(bytes.buffer,"");
}
