import { recordingSize } from "./webm.js";
import { Take, fps } from "./take.js";
import importer from "../tools/import_camera.py";

function linkToFile(id, contents, type, filename) {
  const link = document.getElementById(id);
  if (link.href.startsWith("blob:")) URL.revokeObjectURL(link.href);
  link.download = filename;
  link.href = URL.createObjectURL(new Blob([contents], {type}));
}

export function cameraRecorder(world, walker, flight, notify, redraw) {
  const clock = document.getElementById("record-time");
  const finish = document.getElementById("record-stop");
  const result = document.getElementById("record-result");
  const action = document.getElementById("guide-record");
  let active = null;
  let last = 0;
  let displayed = -1;
  const make = document.getElementById("make-preview");
  const message = document.getElementById("preview-message");
  const downloads = document.getElementById("preview-links");
  let controller = null;
  let saved = null;
  if (window.isSecureContext && window.VideoEncoder && window.VideoFrame) {
    document.getElementById("preview-output").hidden = false;
  }

  function clearFiles() {
    for (const id of ["preview-color","preview-depth"]) {
      const link = document.getElementById(id);
      if (link.href.startsWith("blob:")) URL.revokeObjectURL(link.href);
      link.removeAttribute("href");
    }
    downloads.hidden = true;
  }
  function prepare(data,name) {
    saved = {data, name:name.slice(0,-5)};
    clearFiles();
    make.hidden = false;
    make.textContent = "生成彩色和深度视频";
    const size = recordingSize(data.size).join(" × ");
    message.textContent = "使用实时三维模型逐帧渲染，"+size+"，24 帧/秒，无声。仅在本机处理。";
  }
  result.addEventListener("close",()=>{
    controller?.abort();
    saved = null;
    clearFiles();
  });
  make.addEventListener("click", async ()=>{
    if (controller) {
      controller.abort();
      return;
    }
    if (!saved) return;
    const current=saved;
    controller=new AbortController();
    make.textContent="取消生成";
    message.textContent="准备三维场景…";
    try {
      await new Promise(resolve=>setTimeout(resolve,85));
      while (document.querySelector("#detail:disabled, #horizon:disabled")) {
        controller.signal.throwIfAborted();
        await new Promise(resolve=>setTimeout(resolve,80));
      }
      const movies=await world.exportTake(current.data,controller.signal,(index,total)=>{
        message.textContent="渲染中　"+index+" / "+total+" 帧";
      });
      if (saved!==current) return;
      linkToFile("preview-color",movies[0],"video/webm",current.name+"-rgb.webm");
      linkToFile("preview-depth",movies[1],"video/webm",current.name+"-depth.webm");
      downloads.hidden=false;
      make.hidden=true;
      message.textContent="两条视频逐帧对齐。深度采用近白远黑，飘雪仅出现在彩色画面。";
    } catch (error) {
      if (saved!==current) return;
      if (!controller.signal.aborted) console.warn("视频编码未完成",error);
      message.textContent=controller.signal.aborted ? "已取消，可重新生成。" : "当前设备无法完成编码。仍可保存相机轨迹，用 Blender 渲染。";
      make.textContent="重新生成视频";
    } finally {
      controller=null;
      redraw();
    }
  });

  function start() {
    if (active) return;
    if (flight.active) {
      notify("请先离开航线，再记录自己的运镜");
      return;
    }
    active = new Take(world.pose(walker));
    last = performance.now();
    displayed = 0;
    clock.textContent = "00:00";
    finish.hidden = false;
    action.textContent = "结束记录";
    notify("记录相机运动，最长 15 秒");
  }

  function stop() {
    if (!active) return;
    const data = active.data();
    active = null;
    finish.hidden = true;
    action.textContent = "记录运镜";
    const seconds = (data.frames.length/fps).toFixed(2);
    const name = "Yungu-" + data.weather + "-" + Date.now() + ".json";
    document.getElementById("record-details").textContent =
      seconds + " 秒　·　" + data.frames.length + " 帧　·　" + data.size.join(" × ");
    document.getElementById("record-scene").textContent = data.scene;
    prepare(data,name);
    linkToFile("record-save", JSON.stringify(data)+"\n", "application/json", name);
    linkToFile("record-import", importer, "text/x-python", "import_camera.py");
    if (document.pointerLockElement) document.exitPointerLock();
    if (!result.open) result.showModal();
  }

  function tick(now) {
    if (!active) return;
    if (now <= last) return;
    const dt = (now-last)/1000;
    last = now;
    const pose = world.pose(walker);
    if (Math.abs(pose.aspect/active.aspect-1) > .025 || pose.weather !== active.weather) {
      stop();
      return;
    }
    const full = active.add(pose, dt);
    const seconds = Math.floor(active.elapsed);
    if (seconds !== displayed) {
      displayed = seconds;
      clock.textContent = "00:" + String(seconds).padStart(2,"0");
    }
    if (full) stop();
  }

  function toggle() {
    if (active) stop();
    else start();
  }

  action.addEventListener("click", () => {
    document.getElementById("guide").close();
    toggle();
  });
  finish.addEventListener("click",stop);
  return {stop, tick, toggle, resume: () => { last=performance.now(); }};
}
