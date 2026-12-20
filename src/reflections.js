import * as THREE from "three";

// Reflect across a horizontal water plane. A second Y flip restores the
// handedness of the camera. Projection into the image is done in world space,
// so camera roll during a flight is preserved.
export function mirrorPose(camera, mirror, height) {
  const yFlip=new THREE.Matrix4().makeScale(1,-1,1);
  const surface=yFlip.clone().setPosition(0,2*height,0);
  camera.updateMatrixWorld();
  mirror.matrix.copy(surface).multiply(camera.matrixWorld).multiply(yFlip);
  mirror.matrix.decompose(mirror.position,mirror.quaternion,mirror.scale);
  mirror.updateMatrixWorld(true);
  mirror.projectionMatrix.copy(camera.projectionMatrix);
  // Set the near plane to the waterline so the underside of the lawn
  // cannot occlude the buildings. See Eric Lengyel's oblique frustum clipping.
  const plane=new THREE.Plane(new THREE.Vector3(0,1,0),-height-.014)
    .applyMatrix4(mirror.matrixWorldInverse);
  const cut=new THREE.Vector4(...plane.normal.toArray(),plane.constant);
  const inverse=camera.projectionMatrixInverse;
  const corner=new THREE.Vector4(Math.sign(cut.x),Math.sign(cut.y),1,1).applyMatrix4(inverse);
  const separation=cut.dot(corner);
  if (separation<=.0001) return false;
  cut.multiplyScalar(2/separation);
  const p=mirror.projectionMatrix.elements;
  p[2]=cut.x;
  p[6]=cut.y;
  p[10]=cut.z+1;
  p[14]=cut.w;
  mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert();
  return true;
}

const waterShader=`
    vec3 refl=clouds(r);
    vec4 reflected=mirrorProjection*vec4(p,1.);
    vec2 uv=reflected.xy/max(.001,reflected.w)*.5+.5;
    // Two wavelengths of capillary ripples and a slower cross current.
    float micro=sin(dot(p.xz,vec2(4.4,13.9))+.77*time)+
                sin(dot(p.xz,vec2(-12.5,6.1))-1.55*time);
    float slow=sin(dot(p.xz,vec2(.61,-1.11))-.83*time);
    vec2 drift=vec2(.31*slow+.31*micro+.5*ripple,ripple+.55*micro+.36*slow);
    float edge=min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y));
    float faded=smoothstep(.0,.022,edge)*(1.-smoothstep(84.,172.,meters));
    vec2 delta=drift*vec2(.0018,.0041)*(.63+.8*glancing);
    vec3 buildings=texture2D(waterReflection,clamp(uv+delta,vec2(.001),vec2(.999))).rgb;
    refl=mix(refl,buildings,faded*(.93-.13*winter));
`;

function reflective(source,texture,matrix) {
  const fragment="uniform sampler2D waterReflection;\nuniform mat4 mirrorProjection;\n"+
    source.fragmentShader
      .replace("vec3 refl=clouds(r);",waterShader)
      .replace("vec3(.028,.126,.17)*sunTint,refl,.23+glancing*.45",
               "vec3(.026,.119,.134)*sunTint,refl,.29+glancing*.52");
  return new THREE.ShaderMaterial({
    uniforms:{...source.uniforms,waterReflection:{value:texture},mirrorProjection:{value:matrix}},
    side:source.side,vertexColors:true,vertexShader:source.vertexShader,fragmentShader:fragment
  });
}

// Bound the water's actual triangles. A single bounding box of the ring
// would enable an extra pass throughout the middle of campus.
function patches(mesh,level) {
  const geometry=mesh.geometry;
  const points=geometry.getAttribute("position");
  const indices=geometry.getIndex();
  const boxes=[];
  const p=new THREE.Vector3();
  mesh.updateWorldMatrix(true,false);
  for(let i=0;i<(indices?.count??points.count);i+=3) {
    const box=new THREE.Box3();
    for(let k=i;k<i+3;k++) {
      p.fromBufferAttribute(points,indices ? indices.getX(k) : k).applyMatrix4(mesh.matrixWorld);
      if (Math.abs(p.y-level)>.003) break;
      box.expandByPoint(p);
      if (k===i+2) boxes.push(box);
    }
  }
  return boxes;
}

export function createReflections(basic) {
  const buffer=new THREE.WebGLRenderTarget(640,360,{stencilBuffer:false});
  const matrix=new THREE.Matrix4();
  const surfaces=[[140,-3.2],[149,-.053],[176,-3.196]].map(([id,level])=>{
    const mesh=basic.get(id);
    if (!mesh) return null;
    return {mesh,level,normal:mesh.material,boxes:patches(mesh,level),
      wet:reflective(mesh.material,buffer.texture,matrix)};
  }).filter(Boolean);
  const mirror=new THREE.PerspectiveCamera();
  const frustum=new THREE.Frustum();
  const clip=new THREE.Matrix4();
  let last=null, previousTime=-10;
  const previousPose=new THREE.Matrix4();

  function render(renderer,scene,camera,enabled,time,weather,flakes) {
    for(const item of surfaces) item.mesh.material=item.normal;
    if (!enabled || camera.position.y>93) return;
    camera.updateMatrixWorld();
    clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    frustum.setFromProjectionMatrix(clip);
    let nearest=141, basin=null;
    for (const item of surfaces) {
      if(camera.position.y<item.level+.09) continue;
      for(const box of item.boxes) {
        const distance=box.distanceToPoint(camera.position);
        if(distance<nearest && frustum.intersectsBox(box)) {
          nearest=distance;
          basin=item;
        }
      }
    }
    if (!basin) return;
    const key=basin.level+"/"+weather;
    const changed=key!==last || !previousPose.equals(clip) || Math.abs(time-previousTime)>.2;
    if(changed) {
      if (!mirrorPose(camera,mirror,basin.level)) return;
      matrix.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse);
      const width=Math.max(1,Math.round(682*Math.min(1,camera.aspect)));
      const height=Math.max(1,Math.round(width/camera.aspect));
      buffer.setSize(width,height);
      const old=renderer.getRenderTarget(), snowy=flakes.visible;
      try {
        // Original materials are active on this pass. The new near plane
        // clips the water while keeping the masonry of the same mesh.
        flakes.visible=false;
        renderer.setRenderTarget(buffer);
        renderer.render(scene,mirror);
      } finally {
        renderer.setRenderTarget(old);
        flakes.visible=snowy;
      }
      last=key;
      previousPose.copy(clip);
      previousTime=time;
    }
    for (const item of surfaces) {
      if (Math.abs(item.level-basin.level)<.01) item.mesh.material=item.wet;
    }
  }
  render.materials=surfaces.map(item=>item.wet);
  return render;
}
