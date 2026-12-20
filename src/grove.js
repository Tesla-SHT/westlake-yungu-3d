import * as THREE from "three";
import {asset} from "./media.js";

/**
 * An orthographic tree atlas baked in Cycles at three elevations. The projection
 * is selected in world space. Origin, scale and species come from the GLB.
 * Trunks and the lowest branches use geometry at walking distance.
 */
export async function grove(kit) {
  const [atlas,catalog]=await Promise.all([
    new THREE.TextureLoader().loadAsync(asset("trees.webp")),
    fetch(asset("trees.json")).then(r=>r.json())
  ]);
  atlas.anisotropy=2;
  atlas.colorSpace=THREE.SRGBColorSpace;
  const plane=new THREE.PlaneGeometry(1,1);
  const bark=new THREE.MeshBasicMaterial({color:0x61564d});
  const woody=new THREE.CylinderGeometry(.055,.119,1,7);
  const materials=catalog.species.map((species,index)=>new THREE.ShaderMaterial({
    uniforms:{...kit.shared,forest:{value:atlas},species:{value:index},
      extent:{value:species.scale},centerHeight:{value:species.center}},
    side:THREE.DoubleSide,
    vertexShader:`
      uniform float species;
      uniform float extent;
      uniform float centerHeight;
      varying vec2 xy;
      varying float angle;
      varying float variation;
      varying float distanceToEye;
      void main(){
        vec3 origin=instanceMatrix[3].xyz;
        variation=fract(dot(origin.xz,vec2(37.04,31.417)));
        vec3 middle=origin+vec3(0.,centerHeight*length(instanceMatrix[1].xyz),0.);
        vec3 eye=normalize(cameraPosition-middle);
        angle=clamp(asin(clamp(eye.y,0.,.9999))*57.296,5.,83.);
        vec3 right=normalize(cross(vec3(0.,1.,0.),eye+vec3(.00001,0.,0.)));
        vec3 top=mix(vec3(0.,1.,0.),normalize(cross(eye,right)),smoothstep(.014,.29,eye.y));
        vec3 p=middle+extent*(right*position.x*length(instanceMatrix[0].xyz)
                          +top*position.y*length(instanceMatrix[1].xyz));
        distanceToEye=distance(cameraPosition,middle);
        xy=vec2(variation>.47 ? 1.-uv.x : uv.x,1.-uv.y);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }
    `,
    fragmentShader:`
      uniform sampler2D forest;
      uniform float species;
      uniform float sunset;
      uniform float winter;
      uniform float sightRange;
      uniform vec3 mist;
      uniform vec3 sunTint;
      varying vec2 xy;
      varying float angle;
      varying float variation;
      varying float distanceToEye;
      vec4 tile(float elevation){
        float number=species+elevation*12.;
        vec2 origin=vec2(mod(number,6.),floor(number/6.));
        vec2 st=(origin+clamp(xy,vec2(.014),vec2(.986)))/6.;
        return texture2D(forest,vec2(st.x,1.-st.y),-.56);
      }
      void main(){
        float lo=angle<=42.?0.:1.;
        float factor=lo==0. ? smoothstep(12.,36.,angle) : smoothstep(52.,76.,angle);
        vec4 sampleA=tile(lo);
        vec4 sampleB=tile(lo+1.);
        vec4 leaf=mix(sampleA,sampleB,factor);
        float threshold=mix(.37,.185,smoothstep(38.,198.,distanceToEye));
        if (leaf.a<threshold) discard;
        vec3 color=leaf.rgb*(.97+.27*variation)*vec3(.86,1.03,.94);
        color=mix(color,vec3(dot(color,vec3(.28,.55,.17)))*vec3(.57,.78,.86),winter*.84);
        float snow=smoothstep(.018,.173,leaf.g)*(1.-smoothstep(.39,.8,xy.y));
        color=mix(color,vec3(.84,.887,.92),winter*snow*.94);
        color*=sunTint;
        color=mix(color,mist,1.-exp(-pow(distanceToEye/sightRange,1.64)));
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }
    `
  }));
  function substitute(root) {
    const groups=[];
    root.traverse(o=>{if (o.isInstancedMesh&&o.name.includes("draft")) groups.push(o);});
    const transform=new THREE.Matrix4();
    for (const mesh of groups) {
      const which=catalog.species.findIndex(item=>mesh.name.startsWith(item.name.replaceAll(" ","_")));
      if (which<0) continue;
      const item=catalog.species[which];
      const trunks=new THREE.InstancedMesh(woody,bark,mesh.count);
      const l=item.center*.68;
      const branch=new THREE.Matrix4().makeScale(1,l,1);
      branch.setPosition(0,l*.5,0);
      for (let i=0;i<mesh.count;i++) {
        mesh.getMatrixAt(i,transform);
        trunks.setMatrixAt(i,transform.multiply(branch));
      }
      trunks.computeBoundingSphere();
      trunks.name="Trunks";
      mesh.parent.add(trunks);
      mesh.material=materials[which];
      mesh.geometry=plane;
      if (mesh.boundingSphere) mesh.boundingSphere.radius+=item.scale*.63;
      mesh.renderOrder=5;
    }
  }
  return {substitute};
}
