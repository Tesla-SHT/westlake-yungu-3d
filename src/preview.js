import * as THREE from "three";
import {videoPair} from "./webm.js";

// Recreate a Blender camera without controls, time interpolation or head bob.
export function applyPose(camera,frame,aspect) {
  const [x,y,z,w,a,b,c,fov]=frame;
  camera.position.set(x,z,-y);
  camera.quaternion.set(a-w,b+c,c-b,w+a).normalize();
  camera.fov=fov;
  camera.aspect=aspect;
  camera.updateProjectionMatrix();
}

// Avoid queueing the entire take on a slow graphics device. While the GPU
// finishes the current pair the browser can paint progress and process Cancel.
async function waitForFrame(gl,signal) {
  const pending=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
  if (!pending) throw new Error("图形设备不可用");
  gl.flush();
  try {
    for(;;) {
      signal.throwIfAborted();
      const state=gl.clientWaitSync(pending,0,0);
      if (state===gl.WAIT_FAILED || gl.isContextLost()) throw new Error("等待渲染失败");
      if (state!==gl.TIMEOUT_EXPIRED) return;
      await new Promise(resolve=>setTimeout(resolve,12));
    }
  } finally {
    gl.deleteSync(pending);
  }
}

/** Export a colour/depth pair from the same WebGL pass at every keyframe.
 * The depth signal is log-encoded camera Z. Sky is black, foreground white.
 * Alpha-blended snowflakes decorate the colour frame only. */
export async function exportPair(data,renderer,scene,renderPose,signal,progress) {
  const shot=new THREE.PerspectiveCamera(55,1,.092,4700);
  const original=renderer.getRenderTarget();
  const before=renderer.getSize(new THREE.Vector2());
  const originalRatio=renderer.getPixelRatio();
  async function render(width,height,push,advance) {
    const surface=new THREE.WebGLRenderTarget(width,height,{
      colorSpace:THREE.SRGBColorSpace,samples:Math.min(4,renderer.capabilities.maxSamples),
      depthTexture:new THREE.DepthTexture(width,height,THREE.UnsignedIntType)
    });
    const shader=new THREE.ShaderMaterial({
      uniforms:{
        beauty:{value:surface.texture},zBuffer:{value:surface.depthTexture},
        depthOnly:{value:false},planes:{value:new THREE.Vector2(shot.near,shot.far)}
      },
      depthTest:false,depthWrite:false,
      vertexShader:`varying vec2 texCoord;
        void main(){texCoord=uv;gl_Position=vec4(position.xy,0.,1.);}`,
      fragmentShader:`
        varying vec2 texCoord;
        uniform sampler2D beauty;
        uniform sampler2D zBuffer;
        uniform bool depthOnly;
        uniform vec2 planes;
        void main(){
          if (depthOnly) {
            float d=texture2D(zBuffer,texCoord).r;
            float z=planes.x*planes.y/(planes.y*(1.-d)+d*planes.x);
            float luma=clamp(1.-log(max(.25,z)/.25)/log(6400.),0.,1.);
            gl_FragColor=vec4(vec3(luma),1.);
          } else {
            gl_FragColor=texture2D(beauty,texCoord);
            #include <colorspace_fragment>
          }
        }`
    });
    const paper=new THREE.Mesh(new THREE.PlaneGeometry(2,2),shader);
    const lens=new THREE.OrthographicCamera(-1,1,1,-1,0,2);
    paper.frustumCulled=false;
    renderer.setPixelRatio(1);
    renderer.setSize(width,height,false);
    try {
      for(let i=0;i<data.frames.length;i++) {
        await advance(i);
        signal.throwIfAborted();
        applyPose(shot,data.frames[i],data.size[0]/data.size[1]);
        renderPose(shot,i/data.fps,height);
        renderer.setRenderTarget(surface);
        renderer.render(scene,shot);
        renderer.setRenderTarget(null);
        for(let channel=1;channel>=0;channel--) {
          shader.uniforms.depthOnly.value=channel===1;
          renderer.render(paper,lens);
          push(renderer.domElement,channel,i);
        }
        await waitForFrame(renderer.getContext(),signal);
      }
      await advance(data.frames.length);
    } finally {
      renderer.setRenderTarget(original);
      renderer.setPixelRatio(originalRatio);
      renderer.setSize(before.x,before.y,false);
      paper.geometry.dispose();
      shader.dispose();
      surface.dispose();
    }
  }
  return videoPair(data,render,signal,progress);
}
