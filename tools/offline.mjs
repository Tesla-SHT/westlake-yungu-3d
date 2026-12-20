/** Pack the static viewer as one double-clickable document. */
import {readFileSync,readdirSync,writeFileSync,mkdirSync} from "node:fs";
import {extname,dirname,resolve} from "node:path";
import {gzipSync,gunzipSync} from "node:zlib";

const target=resolve(process.argv[2] || "release/Westlake-Walk.html");
const types={
  ".webp":"image/webp",".mp3":"audio/mpeg",".glb":"model/gltf-binary",".gz":"application/gzip",
  ".json":"application/json",".bin":"application/octet-stream",".mp4":"video/mp4"
};
const contents=Object.create(null);
function include(dir) {
  for (const item of readdirSync(dir,{withFileTypes:true})) {
    const filename=dir+"/"+item.name;
    if (item.isDirectory()) {
      if (item.name!=="data") include(filename);
      continue;
    }
    const mime=types[extname(filename)];
    if (!mime) continue;
    const data=readFileSync(filename);
    if (extname(filename)===".glb") {
      // GLB geometry and rig data compress well. Preserve the exact model bytes.
      const archive=gzipSync(data,{level:9});
      if (!gunzipSync(archive).equals(data)) throw new Error("Failed binary check "+filename);
      contents[filename.slice(7)+".gz"]=["application/gzip",archive.toString("base64")];
    } else contents[filename.slice(7)]=[mime,data.toString("base64")];
  }
}
include("assets");
const bundle=readFileSync("app.js","utf8").replace(/<\/script/gi,"<\\/script");
const style=readFileSync("app.css","utf8");
const original=readFileSync("index.html","utf8");
const output=original
  .replace(/<link rel="stylesheet" href="app\.css(?:\?v=[\w.-]+)?">/,()=>"<style>"+style+"</style>")
  .replace(/<script src="app\.js(?:\?v=[\w.-]+)?" defer><\/script>/,()=>"<script>globalThis.walkArchive="+JSON.stringify(contents)+";</script>\n<script>"+bundle+"</script>");
if (output.includes('<script src="app.js') || output.includes('href="app.css') ||
    !output.includes("globalThis.walkArchive=")) {
  throw new Error("Offline export still requires external files");
}
mkdirSync(dirname(target),{recursive:true});
writeFileSync(target,output,"utf8");
console.log("Packed",Object.keys(contents).length,"files into",target);
