import { build } from "esbuild";

await build({
  entryPoints:["src/main.js"], loader:{".py":"text"}, bundle:true, platform:"browser", format:"iife",
  target:["es2021"], minify:true, charset:"utf8", legalComments:"inline",
  outfile:"app.js",logLevel:"info"
});
