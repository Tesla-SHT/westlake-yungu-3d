/** Decode GLB buffers and KTX2 textures into a format Blender 4.5 understands.
 * No external locations are touched except the local directories supplied by the caller.
 */
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dequantize, weld, simplify, prune } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptSimplifier } from 'meshoptimizer';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const pkg = fileURLToPath(new URL('.', import.meta.url));
const basisu = path.join(pkg,'node_modules','basis_universal','bin','basisu');
const [src, dst, ...keys] = process.argv.slice(2);
if (!src || !dst || !keys.length)throw new Error('normalize.mjs <input_dir> <output_dir> <id> ...');
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder});
await Promise.all([MeshoptDecoder.ready,MeshoptSimplifier.ready]);
const people = new Set(['man-in-t-shirt','woman-in-sweater','teacher','business-woman','female-athlete','woman']);
function triangles(root) {
    return root.listMeshes().flatMap(m=>m.listPrimitives()).reduce((n,p)=>n+(p.getIndices()?.getCount()??p.getAttribute('POSITION').getCount())/3,0);
}
function atlas(tex,maxsize){
    const dir = fs.mkdtempSync(path.join(os.tmpdir(),'yungu-texture-'));
    try {
        const kt=tex.getMimeType()==='image/ktx2';
        const name=kt?'base.ktx2':'base.jpg';
        fs.writeFileSync(path.join(dir,name),tex.getImage());
        if(kt){
            execFileSync(basisu,['-unpack','-no_ktx','-format_only','6',name],{cwd:dir});
        }
        const file=kt?'base_unpacked_rgb_BC7_RGBA_0_0_0000.png':name;
        const jpeg=execFileSync('convert',[file,'-resize',String(maxsize)+'x'+String(maxsize)+'>','-sampling-factor','4:4:4','-quality','94','jpg:-'],{cwd:dir,maxBuffer:14000000});
        tex.setImage(jpeg).setMimeType('image/jpeg').setURI('');
    } finally {
        fs.rmSync(dir,{recursive:true,force:true});
    }
}
for (const key of keys) {
    try {
        const srcfile=path.join(src,key+'.glb');
        const out=path.join(dst,key+'.glb');
        if (fs.existsSync(out)) continue;
        const doc=await io.read(srcfile);
        const root=doc.getRoot();
        const n=triangles(root);
        const person=people.has(key);
        const target=person?21600:48000;
        if(root.listExtensionsUsed().some(e=>e.extensionName==='KHR_mesh_quantization')) {
            await doc.transform(dequantize());
        }
        for (const tex of root.listTextures()) {
            atlas(tex,person?1536:1024);
        }
        for(const ext of root.listExtensionsUsed()) {
            if(['KHR_texture_basisu','EXT_meshopt_compression','KHR_mesh_quantization'].includes(ext.extensionName)) ext.dispose();
        }
        if(n>target*1.4&&person) {
            await doc.transform(weld(),simplify({simplifier:MeshoptSimplifier,ratio:target/n,error:.0038,lockBorder:false}));
        }
        await doc.transform(prune({keepLeaves:true}));
        await io.write(out, doc);
        console.log(key,Math.round(n),Math.round(triangles(root)),fs.statSync(out).size);
    } catch (error) {
        console.error('FAIL',key,error?.message?.slice(0,500));
        process.exitCode=1;
    }
}
