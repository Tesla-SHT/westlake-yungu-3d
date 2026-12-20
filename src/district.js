import * as THREE from "three";
import {asset} from "./media.js";

/** Low detail city and distant hills. The image covers an area 10,240 m wide. */
export async function addDistrict(root,kit) {
  const [buffer,art,roads]=await Promise.all([
    fetch(asset("district.bin")).then(r=>r.arrayBuffer()),
    new THREE.TextureLoader().loadAsync(asset("district.webp")),
    new THREE.TextureLoader().loadAsync(asset("roads.webp"))
  ]);
  art.colorSpace=THREE.SRGBColorSpace;
  const [side,area,count,units]=new Int32Array(buffer,0,4);
  const blocks=new Float32Array(buffer,16,7*count);
  const heights=new Int16Array(buffer,16+blocks.byteLength,side*side);
  const terrain=new THREE.PlaneGeometry(area*2,area*2,side-1,side-1);
  terrain.rotateX(-Math.PI*.5);
  const positions=terrain.attributes.position;
  for(let i=0;i<heights.length;i++) positions.setY(i,heights[i]/units);
  terrain.computeVertexNormals();
  terrain.computeBoundingSphere();
  const context=new THREE.ShaderMaterial({
    uniforms:{...kit.shared,cover:{value:art},lights:{value:roads}},
    side:THREE.DoubleSide,
    vertexShader:`
      varying vec3 p;
      varying vec3 n;
      void main() {
        p=position;
        n=normal;
        #ifdef USE_INSTANCING
          p=(instanceMatrix*vec4(p,1.)).xyz;
          n=normalize(mat3(instanceMatrix)*n);
        #endif
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`
      varying vec3 p;
      varying vec3 n;
      uniform float winter;
      uniform float sunset;
      uniform float sightRange;
      uniform vec3 sunTint;
      uniform vec3 mist;
      uniform sampler2D cover;
      uniform sampler2D lights;
      float rand(vec2 a) {
        vec3 q=fract(a.xyy*.1031);
        q+=dot(q,q.yzx+31.33);
        return fract((q.x+q.y)*q.z);
      }
      void main() {
        float eyeDistance=distance(p,cameraPosition);
        float shade=max(0.,dot(normalize(n),normalize(vec3(.62,1.,.47))));
        vec3 rgb;
        #ifdef USE_INSTANCING
          rgb=mix(vec3(.30,.31,.32),vec3(.242,.248,.257),max(n.y,0.))*(.53+.58*shade);
          if(abs(n.y)<.46) {
            vec2 face=vec2(abs(n.z)>.6?p.x:p.z,p.y);
            face*=vec2(.376,.301);
            vec2 inside=abs(fract(face)-.5);
            float glass=1.-smoothstep(.23,.39,max(inside.x,inside.y));
            float lamp=step(.65,rand(floor(face)));
            float close=1.-smoothstep(1050.,3650.,eyeDistance);
            rgb*=1.-.66*glass*close;
            rgb*=sunTint;
            float farGlow=smoothstep(630.,1700.,eyeDistance)*.065*rand(floor(p.xz*.14));
            rgb+=sunset*(lamp*glass*close+farGlow)*vec3(.87,.53,.22);
          } else rgb*=sunTint;
        #else
          vec2 uv=p.xz*vec2(1.,-1.)/10240.+.5;
          rgb=texture2D(cover,uv).rgb*vec3(.87,.93,.85)*(.6+.44*shade)*sunTint;
          float asphalt=texture2D(lights,uv).r;
          rgb=mix(rgb,vec3(.15,.157,.165)*sunTint,.64*smoothstep(.08,.33,asphalt));
          rgb+=sunset*(asphalt*vec3(.95,.405,.12)+.015*vec3(.66,.33,.125));
        #endif
        rgb=mix(rgb,vec3(.834,.878,.906),winter*.69*max(0.,n.y));
        float haze=1.-exp(-pow(eyeDistance/(sightRange*1.14),1.94));
        gl_FragColor=vec4(mix(rgb,mist,haze),1.);
        #include <colorspace_fragment>
      }
    `
  });
  const city=new THREE.InstancedMesh(new THREE.BoxGeometry(),context,count);
  const matrix=new THREE.Matrix4();
  const scale=new THREE.Vector3();
  for(let i=0;i<count;i++) {
    const k=i*7;
    matrix.makeRotationY(-blocks[k+6]);
    matrix.scale(scale.set(blocks[k+3],blocks[k+5],blocks[k+4]));
    matrix.setPosition(blocks[k],blocks[k+2],blocks[k+1]);
    city.setMatrixAt(i,matrix);
  }
  city.name="周边城市 · 估算";
  city.computeBoundingSphere();
  const land=new THREE.Mesh(terrain,context);
  land.name="远景地形";
  // Fill the distance after nearer opaque meshes, before alpha-tested leaves.
  city.renderOrder=2;
  land.renderOrder=3;
  root.add(land,city);
}
