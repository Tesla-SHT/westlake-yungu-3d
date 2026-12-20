import * as THREE from "three";

// Three concentric planting beds around the inscription follow the film layout.
// The flower spikes have their own depth and lighting, even from the side.
export function addBeds(root,kit) {
  let seed=382477;
  function rand() {
    seed=(seed*48271)%2147483647;
    return seed/2147483647;
  }
  const palette=["#9375c3","#634586","#b896da","#8060ba","#d95331","#ae282e","#ec6742","#981438"];
  const clusters=[];
  const dark=new THREE.Color();
  const blossom=new THREE.Color();
  const colors=[];
  const half=4.57;
  const cx=-5.65,cz=501.61;
  for (let j=0;j<3;j++) {
    const radius=[3.664,2.723,2.009][j];
    const width=[1.12,.94,.44][j];
    const length=2*Math.PI*radius+half*4;
    const n=Math.round(length/.087);
    for(let i=0;i<n;i++) {
      const s=i*length/n;
      let x,z,dx,dz;
      if (s<2*half) {
        x=-half+s; z=radius; dx=0; dz=1;
      } else if (s<2*half+Math.PI*radius) {
        const a=(s-2*half)/radius;
        x=half+radius*Math.sin(a); z=radius*Math.cos(a);
        dx=Math.sin(a); dz=Math.cos(a);
      } else if (s<4*half+Math.PI*radius) {
        x=half-(s-2*half-Math.PI*radius); z=-radius; dx=0; dz=-1;
      } else {
        const a=(s-4*half-Math.PI*radius)/radius;
        x=-half-radius*Math.sin(a); z=-radius*Math.cos(a);
        dx=-Math.sin(a); dz=-Math.cos(a);
      }
      for(let k=0;k<5;k++) {
        const r=width*((k+rand())/5-.5);
        const a=cx+x+dx*r+.04*rand(), b=cz+z+dz*r+.04*rand();
        const h=.303+rand()*.107+(j===1?.038:0);
        dark.setRGB(.024+rand()*.04,.068+rand()*.087,.013+rand()*.016);
        clusters.push([a,.23,b,.115,h-.165,.151]);
        colors.push(...dark.toArray());
        blossom.set(palette[(j===0?0:4)+Math.floor(rand()*4)]);
        blossom.multiplyScalar(.52+rand()*.6);
        clusters.push([a,h,b,.037+.029*rand(),.054+rand()*.077,.048+rand()*.028]);
        colors.push(...blossom.toArray());
      }
    }
  }
  const material=new THREE.ShaderMaterial({
    uniforms:kit.shared,
    vertexShader:`
      varying vec3 rgb;
      varying float snow;
      void main() {
        vec3 n=normalize(mat3(instanceMatrix)*normal);
        snow=clamp(n.y+.32,0.,1.);
        rgb=instanceColor*(.48+.58*max(dot(n,normalize(vec3(.65,1.,.64))),0.));
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }
    `,
    fragmentShader:`
      varying vec3 rgb;
      varying float snow;
      uniform float winter;
      uniform float sunset;
      uniform vec3 sunTint;
      void main() {
        vec3 base=mix(rgb,vec3(.85,.873,.918),winter*clamp(.37+snow,.45,1.));
        base*=sunTint*(1.-.49*sunset);
        gl_FragColor=vec4(base,1.);
        #include <colorspace_fragment>
      }
    `
  });
  const mesh=new THREE.InstancedMesh(new THREE.OctahedronGeometry(1,0),material,clusters.length);
  const m=new THREE.Matrix4();
  for(let i=0;i<clusters.length;i++) {
    const [x,y,z,w,h,d]=clusters[i];
    m.makeScale(w,h,d);
    m.setPosition(x,y,z);
    mesh.setMatrixAt(i,m);
  }
  mesh.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(colors),3);
  mesh.computeBoundingSphere();
  mesh.name="南门花坛";
  root.add(mesh);
  return mesh;
}
