// Convert original equirectangular, linear-light Poly Haven RGBE environments
// into compact display-ready sky textures for the real-time renderer.
import { HDRLoader } from "three/addons/loaders/HDRLoader.js";
import { FloatType } from "three";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { execFileSync } from "node:child_process";

const variants = [
  ["day", "kloofendal_48d_partly_cloudy", [1.86,1.86,1.86]],
  ["snow", "kloofendal_overcast", [1.31,1.36,1.44]],
  ["dusk", "qwantani_dusk_2", [.115,.174,.41]]
];
const base = process.argv[2];
if (!base) throw new Error("Specify the directory containing the Poly Haven HDR files");
for (const [key,file,ev] of variants) {
  const input = readFileSync(join(base,file+"_puresky_4k.hdr"));
  const {width,height,data} = new HDRLoader().setDataType(FloatType).parse(input.buffer);
  const output = Buffer.alloc(width*height*3);
  for (let i=0;i<width*height;i++) {
    for (let channel=0;channel<3;channel++) {
      const x = data[4*i+channel]*ev[channel];
      const y = x/(1+x);
      const value = (y<=.0031308 ? y*12.92 : 1.055*Math.pow(y,1/2.4)-.055);
      output[i*3+channel] = Math.round(255*value);
    }
  }
  execFileSync("convert", ["-size",width+"x"+height,"-depth","8","rgb:-",
    "-resize","3072x1536","-quality","93","assets/sky/"+key+".webp"], {input:output});
}
