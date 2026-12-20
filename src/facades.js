import * as THREE from "three";
import {readGrid,asset} from "./media.js";

const decoder = new TextDecoder();

function demand(value) {
  if (!value) throw new Error("建筑数据不完整");
}

/** Delta coding and attribute planes keep the 3D details small for offline use. */
export function facadeArchive(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  demand(view.getUint32(0) === 0x59474432);
  const start = 8 + view.getUint32(4, true);
  const doc = JSON.parse(decoder.decode(bytes.subarray(8,start)));
  let cursor = start;
  for (const e of doc.entries) {
    demand(start + e.start === cursor && e.vertices > 2 && e.triangles > 0);
    demand(e.length === 13*e.vertices + 12*e.triangles && e.span.length===3 && e.offset.length===3);
    cursor += e.length;
    demand(cursor <= bytes.byteLength);
  }
  demand(cursor===bytes.byteLength);
  function unpack(e) {
    const n=e.vertices, count=e.triangles*3;
    const offset=start+e.start;
    const positions=new Float32Array(n*3);
    const normals=new Int8Array(n*3);
    const colours=new Uint8Array(n*3);
    for (let a=0;a<3;a++) {
      const scale=e.span[a]/65535;
      const base=e.offset[a];
      const lo=offset+n*a*2, hi=lo+n;
      const normal=offset+n*(6+a), colour=offset+n*(9+a);
      for (let i=0, k=a;i<n;i++,k+=3) {
        positions[k]=base+scale*(bytes[lo+i] | bytes[hi+i]<<8);
        normals[k]=bytes[normal+i];
        colours[k]=bytes[colour+i];
      }
    }
    const tags=bytes.slice(offset+n*12,offset+n*13);
    const ids=n<=65535 ? new Uint16Array(count) : new Uint32Array(count);
    const first=offset+n*13;
    let index=0;
    for (let i=0;i<count;i++) {
      const at=first+i;
      const value=bytes[at] | bytes[at+count]<<8 | bytes[at+2*count]<<16 | bytes[at+3*count]<<24;
      index+=(value>>>1)^-(value&1);
      demand(index>=0 && index<n);
      ids[i]=index;
    }
    const mesh=new THREE.BufferGeometry();
    mesh.setAttribute("position",new THREE.BufferAttribute(positions,3));
    mesh.setAttribute("normal",new THREE.BufferAttribute(normals,3,true));
    mesh.setAttribute("color",new THREE.BufferAttribute(colours,3,true));
    mesh.setAttribute("surfaceType",new THREE.BufferAttribute(tags,1));
    mesh.setIndex(new THREE.BufferAttribute(ids,1));
    mesh.boundingBox = new THREE.Box3(new THREE.Vector3().fromArray(e.offset),
      new THREE.Vector3().fromArray(e.offset).add(new THREE.Vector3().fromArray(e.span)));
    mesh.boundingSphere = mesh.boundingBox.getBoundingSphere(new THREE.Sphere());
    return mesh;
  }
  return {doc, unpack};
}

function architecturalMaterial(source) {
  const vertex = "attribute float surfaceType;\n"+source.vertexShader.replace("lightUV=uv;", "lightUV=vec2(surfaceType,0.);");
  let fragment=source.fragmentShader.replace(/bool glass=tint\.b>[^;]+;/, "bool glass=abs(lightUV.x-1.)<.04;");
  const extra = `
    vec2 facadeUV=abs(normal.y)>.66 ? p.xz : abs(normal.x)>abs(normal.z) ? p.zy : p.xy;
    float rough=texture2D(granite,facadeUV*.187).r;
    float kind=lightUV.x;
    if (abs(kind-1.)<.1) {
      vec2 panes = vec2(facadeUV.x/1.65, (p.y-.42)/3.74);
      float seed=noise2(floor(panes)+floor(p.xz/64.));
      vec2 parallax=panes+vec2(dot(eye.xz,vec2(-normal.z,normal.x)),eye.y)*vec2(.67,.33)/max(.26,abs(dot(eye,normal)));
      float edge=joints(parallax*vec2(.71,1.),.027);
      float line=joints(panes,.009);
      base=mix(base,clouds(r)*.49,.09+.215*glancing);
      base*=.76+.25*seed+.16*edge-.22*line*detail;
      lit*=.81+.24*edge+.18*seed;
    }
    if (abs(kind-2.)<.1) lit=max(lit,1.18);
    if (abs(kind-4.)<.1 || abs(kind-9.)<.1) {
      float joint=joints(facadeUV/vec2(1.48,.87),.0039);
      base*=.87+.21*rough-.27*joint*detail;
      base+=vec3(.022,.03,.038)*glancing;
    }
    if (abs(kind-5.)<.1) {
      vec2 bricks=facadeUV/vec2(.41,.126);
      bricks.x+=.5*mod(floor(bricks.y),2.);
      base*=.71+.194*noise2(floor(bricks))+.24*rough;
      base=mix(base,vec3(.23,.19,.17),.48*joints(bricks,.031)*detail);
    }
    if (abs(kind-6.)<.1) base*=.74+.43*texture2D(road,facadeUV*.17).r;
    if (abs(kind-7.)<.1) base*=vec3(.63,.79,.67)*(.72+.51*rough);
    if (abs(kind-8.)<.1) base*=.73+.45*rough;
    base*=1.-.23*exp(-max(.01,p.y)*1.56)*(1.-up);
  `;
  fragment=fragment.replace("  if (winter>.001",extra+"\n  if (winter>.001");
  return new THREE.ShaderMaterial({
    uniforms:source.uniforms, side:THREE.DoubleSide, vertexColors:true,
    vertexShader:vertex,fragmentShader:fragment
  });
}

async function plantings(root, kit) {
  const [atlas, bytes]=await Promise.all([
    new THREE.TextureLoader().loadAsync(asset("understory.webp")),
    fetch(asset("understory.bin")).then(response=>{
      if(!response.ok) throw new Error("花园数据加载失败");
      return response.arrayBuffer();
    })
  ]);
  atlas.colorSpace=THREE.SRGBColorSpace;
  atlas.anisotropy=2;
  let tree;
  root.traverse(o=>{
    if(o.isInstancedMesh && o.material?.uniforms?.forest && !tree) tree=o.material;
  });
  demand(tree && bytes.byteLength%24===0);
  const vertex = tree.vertexShader.replace("uniform float species;", "attribute float plantKind; varying float species;")
    .replace("vec3 origin=instanceMatrix", "species=plantKind;vec3 origin=instanceMatrix");
  const material=new THREE.ShaderMaterial({
    uniforms:{...kit.shared,forest:{value:atlas},extent:{value:1},centerHeight:{value:0}},
    side:THREE.DoubleSide,vertexShader:vertex,
    fragmentShader:tree.fragmentShader.replace("uniform float species;", "varying float species;")
  });
  const data=new Float32Array(bytes), groups=new Map();
  for (let k=0;k<data.length;k+=6) {
    const id=Math.floor(data[k]/104)+":"+Math.floor(data[k+2]/104);
    if (!groups.has(id)) groups.set(id,[]);
    groups.get(id).push(k);
  }
  const pieces=[];
  const matrix=new THREE.Matrix4();
  for(const group of groups.values()) {
    const geo=new THREE.PlaneGeometry(1,1);
    const kind=new Uint8Array(group.length);
    const batch=new THREE.InstancedMesh(geo,material,group.length);
    group.forEach((k,i)=>{
      matrix.makeScale(data[k+3],data[k+4],1.);
      matrix.setPosition(data[k],data[k+1],data[k+2]);
      batch.setMatrixAt(i,matrix);
      kind[i]=data[k+5];
    });
    geo.setAttribute("plantKind",new THREE.InstancedBufferAttribute(kind,1));
    batch.computeBoundingSphere();
    batch.renderOrder=6;
    batch.name="花境与低矮灌木";
    pieces.push(batch);
  }
  return pieces;
}

/** Keep the collision mesh untouched. Switch a whole building at the same time
 * so large cantilevers, soffits and roofs can't go missing independently. */
export async function loadFacades(root, basic, kit) {
  const [bytes,shrubs]=await Promise.all([readGrid("architecture"),plantings(root,kit)]);
  const {doc,unpack}=facadeArchive(bytes);
  const sets=new Map(), materials=new Map();
  let until=performance.now()+14;
  for (const e of doc.entries) {
    const key=e.replaces.join(",")||e.label;
    if (!sets.has(key)) {
      const standard=e.replaces.map(id=>basic.get(id));
      demand(standard.every(node=>node?.isMesh));
      sets.set(key,{standard,full:[],box:new THREE.Box3(),nearby:false});
    }
    const target=sets.get(key);
    const obj=new THREE.Mesh(unpack(e));
    obj.visible=false;
    obj.name=e.label.replaceAll(" ","_");
    obj.userData.layer=e.group==="03F"?"00":e.group;
    obj.material.dispose();
    kit.apply(obj);
    if(!materials.has(obj.material)) materials.set(obj.material,architecturalMaterial(obj.material));
    obj.material=materials.get(obj.material);
    obj.matrixAutoUpdate=false;
    target.full.push(obj);
    target.box.union(obj.geometry.boundingBox);
    if(performance.now()>until) {
      await new Promise(resolve=>setTimeout(resolve,0));
      until=performance.now()+14;
    }
  }
  for (const group of sets.values()) root.add(...group.full);
  for (const shrub of shrubs) shrub.visible=false;
  root.add(...shrubs);
  return function choose(camera,active,compact) {
    for (const group of sets.values()) {
      const distance=group.box.distanceToPoint(camera.position);
      const range=(compact?108:254)+(group.nearby?32:0);
      const show=active && distance<range;
      if (show===group.nearby) continue;
      group.nearby=show;
      for(const mesh of group.standard) mesh.visible=!show;
      for(const mesh of group.full) mesh.visible=show;
    }
    for (const shrub of shrubs) {
      const sphere=shrub.boundingSphere;
      shrub.visible=active && camera.position.distanceTo(sphere.center)<sphere.radius+(compact?95:225);
    }
  };
}
