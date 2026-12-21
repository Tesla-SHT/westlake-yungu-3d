import { build } from "esbuild";

await build({
  entryPoints:{"app":"src/main.js","coaster/app":"src/coaster/main.js"}, loader:{".py":"text"}, bundle:true, platform:"browser", format:"iife",
  target:["es2021"], minify:true, charset:"utf8", legalComments:"inline",
  outdir:".",logLevel:"info"
});
