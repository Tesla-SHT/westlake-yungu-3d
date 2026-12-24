/** Pack the static viewer as one double-clickable document. */
import {readFileSync,readdirSync,writeFileSync,mkdirSync} from "node:fs";
import {basename,extname,dirname,resolve} from "node:path";
import {gzipSync,gunzipSync} from "node:zlib";

const args=process.argv.slice(2);
const pair=args.includes("--both");
const target=resolve(args.find(arg=>arg!=="--both") || "release/Westlake-Walk.html");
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
mkdirSync(dirname(target),{recursive:true});

function embed(original,style,bundle,archive) {
  const scripts='<script>globalThis.walkArchive='+JSON.stringify(archive)+'</script>\n<script>'+
    bundle.replace(/<\/script/gi,"<\\/script")+'</script>';
  const html=original
    .replace(/<link rel="stylesheet" href="(?:coaster\/)?app\.css(?:\?v=[\w.-]+)?">/,()=>"<style>"+style+"</style>")
    .replace(/<script src="(?:coaster\/)?app\.js(?:\?v=[\w.-]+)?" defer><\/script>/,"")
    .replace("</body>",()=>scripts+"\n</body>");
  if (/<script src=|<link rel="stylesheet"|<base href=/.test(html) || !html.includes("globalThis.walkArchive="))
    throw new Error("Offline export still requires external files");
  return html;
}

const viewer=readFileSync("index.html","utf8");
const walk=pair ? viewer.replace('href="coaster/"','href="Westlake-Coaster.html"') :
  viewer.replace('href="coaster/"','href="https://tesla-sht.github.io/westlake-yungu-3d/coaster/"')
    .replace('乘坐四季过山车','在线乘坐四季过山车');
if (pair) {
  const ridePath=resolve(dirname(target),"Westlake-Coaster.html");
  if (ridePath===target) throw new Error("请为漫游和过山车使用不同的文件名");
  const ride=readFileSync("coaster/index.html","utf8")
    .replace('<base href="../">','')
    .replace('href="./"','href="'+encodeURIComponent(basename(target))+'"');
  const cover=readFileSync("coaster/preview.jpg").toString("base64");
  const style=readFileSync("coaster/app.css","utf8").replace("./preview.jpg","data:image/jpeg;base64,"+cover);
  const subset=Object.fromEntries(Object.entries(contents).filter(([key])=>
    !/^(music|spots|flight)\/|^panorama\/.*\.webp$|^arrival\.webp$/.test(key)));
  subset["coaster/score.mp3"]=["audio/mpeg",readFileSync("coaster/score.mp3").toString("base64")];
  writeFileSync(ridePath,embed(ride,style,readFileSync("coaster/app.js","utf8"),subset));
  console.log("Packed",Object.keys(subset).length,"files into",ridePath);
}
writeFileSync(target,embed(walk,readFileSync("app.css","utf8"),readFileSync("app.js","utf8"),contents));
console.log("Packed",Object.keys(contents).length,"files into",target);
