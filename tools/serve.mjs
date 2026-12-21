/** Loopback-only preview. No telemetry, external proxy or write endpoints. */
import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat,realpath } from "node:fs/promises";
import { resolve,sep,extname } from "node:path";

const types={
  ".html":"text/html; charset=utf-8", ".css":"text/css; charset=utf-8", ".js":"application/javascript; charset=utf-8",
  ".json":"application/json", ".webp":"image/webp", ".png":"image/png", ".jpg":"image/jpeg",
  ".bin":"application/octet-stream",".gz":"application/gzip",".mp3":"audio/mpeg",".glb":"model/gltf-binary",
  ".mp4":"video/mp4",".woff2":"font/woff2"
};
const root=await realpath(".");
const port=Number(process.env.PORT || 4173);
const server=createServer(async(req,res)=>{
  const fail=code=>{res.writeHead(code);res.end();};
  if (!["GET","HEAD"].includes(req.method)) return fail(405);
  let name;
  try {
    name=decodeURIComponent(new URL(req.url,"http://127.0.0.1").pathname);
    if (name==="/") name="/index.html";
    if (name==="/coaster") {
      res.writeHead(301,{Location:"/coaster/"});
      return res.end();
    }
    if (name==="/coaster/") name="/coaster/index.html";
    const pages=["/index.html","/app.css","/app.js","/coaster/index.html",
      "/coaster/app.css","/coaster/app.js","/coaster/score.mp3","/coaster/preview.jpg"];
    if (!pages.includes(name) && !name.startsWith("/assets/")) return fail(404);
    const file=await realpath(resolve(root,"."+name));
    if (!file.startsWith(root+sep)) return fail(403);
    if (name.startsWith("/assets/") && !file.startsWith(root+sep+"assets"+sep)) return fail(403);
    const info=await stat(file);
    if (!info.isFile()) return fail(404);
    const headers={
      "Content-Type":types[extname(file)] || "application/octet-stream",
      "Accept-Ranges":"bytes","Cache-Control":"no-cache",
      "X-Content-Type-Options":"nosniff"
    };
    let start=0,end=info.size-1,status=200;
    if (req.headers.range) {
      const match=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range);
      if (!match) return fail(416);
      start=Number(match[1]);
      if (match[2]) end=Math.min(end,Number(match[2]));
      if (start>end) return fail(416);
      status=206;
      headers["Content-Range"]="bytes "+start+"-"+end+"/"+info.size;
    }
    headers["Content-Length"]=end-start+1;
    res.writeHead(status,headers);
    if (req.method==="HEAD") return res.end();
    const source=createReadStream(file,{start,end});
    res.once("close",()=>source.destroy());
    source.on("error",()=>res.destroy());
    source.pipe(res);
  } catch {if (!res.headersSent) fail(404);else res.destroy();}
});
server.once("error",error=>{
  console.error(error.code==="EADDRINUSE" ? "端口被占用。请用 PORT=4174 npm start 切换端口。" : error.message);
  process.exitCode=1;
});
server.listen(port,"127.0.0.1",()=>console.log("西湖大学 · 云谷漫游   http://127.0.0.1:"+server.address().port+"/"));
