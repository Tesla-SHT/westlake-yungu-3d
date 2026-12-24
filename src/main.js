import { asset, readGrid } from "./media.js";
import { bindHorizon, preferHorizon } from "./horizon/controls.js";
import { setupWorld } from "./engine.js";
import { loadFlight } from "./flight.js";
import { guidedTour } from "./guided.js";
import { cameraRecorder } from "./record.js";
import { Floor } from "./floor.js";
import { Walker, limit, radians } from "./walk.js";
import { places, mapPlaces } from "./places.js";
import { campusMap } from "./maps.js";
import { setupIcons, setIcon } from "./icons.js";

const $=selector=>document.querySelector(selector);
const $$=selector=>Array.from(document.querySelectorAll(selector));
const body=document.body;
const canvas=$("#scene");
const lowMotion=matchMedia("(prefers-reduced-motion:reduce)");
const touch=matchMedia("(pointer:coarse)");
const bodyState=(key,active)=>body.classList.toggle(key,active);
const dialogOpen=()=>Boolean($("dialog[open]"));
let messageTimeout;
function say(message) {
  clearTimeout(messageTimeout);
  $("#notice").textContent=message;
  $("#notice").classList.add("shown");
  bodyState("notifying",true);
  messageTimeout=setTimeout(()=>{
    $("#notice").classList.remove("shown");
    bodyState("notifying",false);
  },2300);
}

function progress(n) {
  const percent=Math.round(n*100);
  $("#level").style.width=percent+"%";
  $("#loading-label").textContent=(percent>87?"准备光照":"载入云谷校区")+"  "+percent+"%";
}
function label(node,s) {
  node.title=s;
  node.setAttribute("aria-label",s);
}

function destinations(visit) {
  const rail=$("#spots");
  places.forEach((place,i)=>{
    const button=document.createElement("button");
    button.className="spot";
    button.dataset.place=place.id;
    button.title=place.name+" · "+(i+1);
    const image=new Image();
    image.alt="";
    image.draggable=false;
    image.src=asset("spots/"+place.image+".webp");
    const title=document.createElement("span");
    title.textContent=place.name;
    button.append(image,title);
    rail.appendChild(button);
    button.addEventListener("click",()=>visit(place));
  });
  const toggle=$("#spots-toggle");
  function expand(show) {
    bodyState("collapsed",!show);
    setIcon(toggle.firstElementChild,show?"down":"up");
    label(toggle,show?"收起地标":"显示地标");
    toggle.setAttribute("aria-expanded",String(show));
    rail.inert=!show;
  }
  toggle.addEventListener("click",()=>expand(body.classList.contains("collapsed")));
  expand(innerHeight>490);
}

async function launch() {
  setupIcons();
  $("#arrival").src=asset("arrival.webp");
  progress(.05);
  const [world,terrain,chart,flight]=await Promise.all([
    setupWorld(canvas,progress),readGrid("floor"),readGrid("map"),loadFlight()
  ]);
  const walker=new Walker(new Floor(terrain));
  let weather="day",frameNeeded=true,activeUntil=0;
  const recorder=cameraRecorder(world,walker,flight,say,()=>{frameNeeded=true;});
  let lastDraw=0, lastTime=performance.now(), previousMove=false;
  const detailButton=$("#detail");
  let detailed=false, requested=false;
  async function toggleDetail(announce=true) {
    if (detailButton.disabled) return;
    requested=true;
    const target=!detailed;
    detailButton.disabled=true;
    detailButton.setAttribute("aria-busy","true");
    const status=$("#detail-status");
    status.textContent="加载中";
    try {
      await world.detail(target);
      detailed=target;
      detailButton.setAttribute("aria-pressed",String(detailed));
      status.textContent=detailed?"已开启":"标准";
      if (announce && !dialogOpen()) say(detailed ? "已启用精细建筑 · 步行与飞行" : "已恢复标准建筑");
    } catch (error) {
      console.warn("精细建筑无法加载",error);
      status.textContent="暂不可用";
      if (!dialogOpen()) say("精细建筑暂不可用，保留标准画质");
    } finally {
      detailButton.disabled=false;
      detailButton.setAttribute("aria-busy","false");
      frameNeeded=true;
    }
  }
  detailButton.addEventListener("click",()=>toggleDetail());
  let previously="",lastMap=0;
  let anchor=null,activeSphere=null,preferSphere=!preferHorizon();
  let sphereRequest=0;
  const hasPanoramas=Object.keys(world.pano.available).length>0;
  $("#panorama").hidden=!hasPanoramas;
  let capturedDrag=false;
  let audioOn=false;
  const songs=[asset("music/snow.mp3"),asset("music/gate.mp3")];
  let currentSong=0;
  const player=new Audio();
  player.preload="none";
  player.volume=.58;
  const pointers=new Map();
  const stick=$("#joystick");
  const thumb=stick.firstElementChild;

  function touchView(period=140) {
    activeUntil=performance.now()+period;
    frameNeeded=true;
    bodyState("moved",true);
  }

  function release() {
    walker.halt();
    pointers.clear();
    thumb.style.transform="";
    capturedDrag=false;
    frameNeeded=true;
  }

  function updateUI(center=false) {
    const marker=walker.place;
    if (previously!==marker.id || center) {
      previously=marker.id;
      $("#location").textContent=marker.name;
      for (const button of $$(".spot")) {
        const match=button.dataset.place===marker.id;
        button.setAttribute("aria-current",String(match));
        if (center && match) {
          // Only pan the strip. Scrolling the collapsed strip into view also
          // scrolls the entire scene, clipping the toolbar after rotation.
          const strip=$("#spots");
          const left=button.offsetLeft+(button.offsetWidth-strip.clientWidth)/2;
          strip.scrollTo({left,behavior:lowMotion.matches?"auto":"smooth"});
        }
      }
    }
    const spherical=world.pano.dome.visible;
    $("#fly").setAttribute("aria-pressed",String(!spherical && walker.flying));
    $("#walk").setAttribute("aria-pressed",String(!spherical && !walker.flying));
    $("#panorama").setAttribute("aria-pressed",String(spherical));
    bodyState("panoramic",spherical);
    bodyState("flying",walker.flying);
    body.dataset.place=marker.id;
    body.dataset.mode=flight.active?"tour":spherical?"panorama":walker.flying?"flight":"walk";
  }

  function leaveSphere() {
    sphereRequest++;
    activeSphere=null;
    world.pano.stop();
    $("#panorama").setAttribute("aria-busy","false");
    updateUI();
    frameNeeded=true;
  }

  async function showSphere(place) {
    if (!place || !world.pano.available[place.id]?.[weather]) {
      leaveSphere();
      return;
    }
    const token=++sphereRequest;
    activeSphere=place;
    $("#panorama").setAttribute("aria-busy","true");
    try {
      await world.pano.show(place.id,weather);
      if (token!==sphereRequest) return;
      $("#panorama").setAttribute("aria-busy","false");
      frameNeeded=true;
      updateUI(true);
    } catch(error) {
      if (token!==sphereRequest) return;
      console.warn("Panorama unavailable",error);
      leaveSphere();
      say("高清图加载失败，已切回实时漫游");
    }
  }

  function toggleSphere() {
    tour.exit();
    if (!hasPanoramas) return;
    if (activeSphere) {
      preferSphere=false;
      leaveSphere();
      return;
    }
    preferSphere=true;
    if (anchor && world.pano.available[anchor.id]?.[weather]) {
      showSphere(anchor);
      return;
    }
    const p=walker.position;
    const distance=spot=>Math.hypot(p.x-spot.x,p.z-spot.z,walker.y-(spot.y||1.65));
    const candidates=places.filter(place=>world.pano.available[place.id]?.[weather]);
    candidates.sort((a,b)=>distance(a)-distance(b));
    if (!candidates.length) { say("当前光线下暂无高清环视"); return; }
    visit(candidates[0]);
  }

  function changeMode(value=!walker.flying) {
    tour.exit();
    if (activeSphere) {
      preferSphere=false;
      leaveSphere();
    }
    if (walker.flying===value) return;
    recorder.stop();
    anchor=null;
    if (walker.toggleFlight()) {
      if (value) {
        walker.y+=4;
        say(touch.matches?"使用右侧箭头升降":"飞行模式 · E 上升，Q 下降");
      } else {
        say("已回到地面");
      }
      touchView();
      updateUI();
    } else say("这里没有落脚处，请选择附近的空地");
  }

  function visit(place, fromMap=false) {
    recorder.stop();
    tour.exit(false);
    release();
    if (activeSphere) leaveSphere();
    $("#notice").classList.remove("shown");
    bodyState("notifying",false);
    const chosen={...place};
    if (place.id==="gate" && innerWidth<innerHeight*.78) {
      chosen.fov=67;
    }
    if (!walker.warp(chosen)) {
      say("附近没有合适的地面，请重新选择");
      return;
    }
    // Map arrivals stay in the live scene, ready to walk or fly.
    anchor=fromMap ? null : places.find(p=>p.id===place.id)??null;
    if (anchor && hasPanoramas && preferSphere) showSphere(anchor);
    if (place.y && !activeSphere) say(touch.matches?"右侧箭头升降":"全景机位 · E 上升，Q 下降");
    updateUI(true);
    drawMap();
    frameNeeded=true;
    activeUntil=0;
    const slug=place.id ? "#"+place.id : location.pathname+location.search;
    if (location.hash || place.id) {
      try { history.replaceState(null,"",slug); }
      catch { /* A local document can have an opaque origin. */ }
    }
  }

  const horizon=bindHorizon(world,(active,manual)=>{
    if (active && manual && activeSphere) {
      preferSphere=false;
      leaveSphere();
    }
    frameNeeded=true;
  });

  function soundControl(value) {
    if (value && !player.src) player.src=songs[currentSong];
    audioOn=value;
    tour.sound(value);
    if (value && !flight.active) {
      player.play().catch(e=>{
        if (e.name==="AbortError") return;
        soundControl(false);
        say("配乐暂时无法播放");
      });
    } else player.pause();
    const btn=$("#audio");
    setIcon(btn.firstElementChild,audioOn?"audio":"mute");
    btn.setAttribute("aria-pressed",String(audioOn));
    label(btn,audioOn?"暂停配乐":"开启配乐");
  }
  player.addEventListener("ended",()=>{
    currentSong=1-currentSong;
    player.src=songs[currentSong];
    if (audioOn) soundControl(true);
  });

  function clean(value) {
    bodyState("clean",value);
    $("#restore").hidden=!value;
  }

  function photograph() {
    const image=world.photograph(walker,performance.now()/1000);
    image.toBlob(blob=>{
      if (!blob) {say("保存失败，请重试");return;}
      const link=document.createElement("a");
      link.href=URL.createObjectURL(blob);
      link.download="云谷-"+walker.place.name+"-"+weather+"-"+Date.now()+".png";
      link.click();
      setTimeout(()=>URL.revokeObjectURL(link.href),60000);
      say("已生成取景照片");
    },"image/png");
  }

  function resetSize() {
    world.resize(false);
    drawMap();
    frameNeeded=true;
  }

  function pointerSpan() {
    const [a,b]=pointers.values();
    return Math.hypot(a.x-b.x,a.y-b.y);
  }

  const drawMap=campusMap(chart,walker.floor,walker,place=>visit(place,true));
  const tour=guidedTour(flight,walker,{
    enter() {
      recorder.stop();
      release();
      leaveSphere();
      anchor=null;
      player.pause();
      if (document.pointerLockElement===canvas) document.exitPointerLock();
    },
    exit() {
      if (audioOn) soundControl(true);
    },
    getLight:()=>weather,
    setLight:setWeather,
    soundUnavailable() {
      soundControl(false);
      say("配乐暂时无法播放");
    },
    refresh() {
      frameNeeded=true;
      updateUI();
      drawMap();
    }
  });
  destinations(visit);
  function hashPlace() {
    const name=location.hash.slice(1);
    return places.find(p=>p.id===name) ?? mapPlaces.find(p=>p.id===name);
  }
  addEventListener("hashchange",()=>{
    const target=hashPlace();
    if (target) visit(target);
  });
  const start=hashPlace() || places[0];
  const initialPreference=preferSphere;
  preferSphere=false;
  visit(start);
  preferSphere=initialPreference;
  $("#audio").addEventListener("click",()=>{
    soundControl(!audioOn);
    if (audioOn) say(flight.active?"配乐 · 环上的光":currentSong===0?"配乐 · 雪落云谷":"配乐 · 门前初雪");
  });
  $("#photo").onclick=photograph;
  $("#guide-photo").onclick=()=>{ $("#guide").close(); photograph(); };
  $("#hide-ui").onclick=()=>{ $("#guide").close(); clean(true); };
  $("#restore").onclick=()=>clean(false);
  $("#home").onclick=()=>visit(places[0]);
  $("#panorama").onclick=toggleSphere;
  $("#walk").onclick=()=>changeMode(false);
  $("#fly").onclick=()=>changeMode(true);
  $("#sources").onclick=$("#help").onclick=()=>$("#guide").showModal();
  $("#fullscreen").onclick=async()=>{
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {say("此设备未允许全屏显示");}
  };
  if (!document.fullscreenEnabled) $("#fullscreen").hidden=true;
  document.addEventListener("fullscreenchange",()=>{
    const btn=$("#fullscreen");
    const full=Boolean(document.fullscreenElement);
    label(btn,full?"退出全屏":"进入全屏");
    setIcon(btn.firstElementChild,full?"shrink":"fullscreen");
    resetSize();
  });

  function setWeather(key) {
    if (key!==weather) recorder.stop();
    weather=key;
    world.setWeather(weather);
    if (activeSphere || (anchor && preferSphere)) showSphere(anchor);
    body.dataset.weather=weather;
    for (const b of $$("button[data-weather]")) {
      b.setAttribute("aria-pressed",String(b.dataset.weather===weather));
    }
    frameNeeded=true;
  }
  for (const button of $$("button[data-weather]")) {
    button.addEventListener("click",()=>{
      tour.customLight();
      setWeather(button.dataset.weather);
    });
  }
  for (const button of $$("[data-close]")) button.onclick=()=>button.closest("dialog").close();
  for (const box of $$("dialog")) {
    box.addEventListener("click",e=>{
      const r=box.getBoundingClientRect();
      if (e.target===box && (e.clientX<r.x||e.clientX>r.right||e.clientY<r.y||e.clientY>r.bottom)) box.close();
    });
    box.addEventListener("close",()=>{
      recorder.resume();
      release();
      drawMap();
      tour.suspend(dialogOpen() || document.hidden);
    });
    box.addEventListener("beforetoggle",e=>{
      release();
      if (e.newState==="open") tour.suspend(true);
    });
  }

  for (const [id,value] of [["#higher",1],["#lower",-1]]) {
    const button=$(id);
    button.style.touchAction="none";
    button.addEventListener("pointerdown",e=>{
      button.setPointerCapture(e.pointerId);
      walker.rise=value;
      touchView();
    });
    button.addEventListener("lostpointercapture",()=>{walker.rise=0;});
  }

  function adjustStick(e) {
    const box=stick.getBoundingClientRect();
    const x=(e.clientX-box.left)/box.width-.5;
    const y=(e.clientY-box.top)/box.height-.5;
    const scale=Math.max(.33,Math.hypot(x,y));
    walker.stick.x=x/scale;
    walker.stick.y=y/scale;
    walker.fast=Math.hypot(x,y)>.61;
    thumb.style.transform="translate("+walker.stick.x*box.width*.288+"px,"+walker.stick.y*box.height*.288+"px)";
    touchView();
  }
  stick.addEventListener("pointerdown",e=>{
    e.preventDefault();
    stick.setPointerCapture(e.pointerId);
    adjustStick(e);
  });
  stick.addEventListener("pointermove",e=>{if (stick.hasPointerCapture(e.pointerId)) adjustStick(e);});
  stick.addEventListener("lostpointercapture",()=>{
    walker.stick.x=walker.stick.y=0;
    walker.fast=false;
    thumb.style.transform="";
  });

  canvas.addEventListener("pointerdown",e=>{
    if (e.button!==0 || document.pointerLockElement===canvas) return;
    tour.exit();
    canvas.focus({preventScroll:true});
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    capturedDrag=true;
    touchView();
  });
  canvas.addEventListener("pointermove",e=>{
    if (document.pointerLockElement===canvas) return;
    const old=pointers.get(e.pointerId);
    if (!old) return;
    if (pointers.size===2) {
      const before=pointerSpan();
      pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
      walker.targetFov=limit(walker.targetFov+(before-pointerSpan())*.12,30,77);
    } else {
      const ratio=(e.pointerType==="touch" ? 2.36 : 2.16)/Math.max(innerWidth,520);
      walker.look((old.x-e.clientX)*ratio,(e.clientY-old.y)*ratio);
      pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    }
    touchView();
  });
  canvas.addEventListener("lostpointercapture",e=>{
    pointers.delete(e.pointerId);
    capturedDrag=pointers.size>0;
  });
  canvas.addEventListener("dblclick",async()=>{
    if (touch.matches || !canvas.requestPointerLock) return;
    try { await canvas.requestPointerLock(); } catch {say("按住并拖动即可环视");}
  });
  document.addEventListener("pointerlockchange",()=>{
    release();
    bodyState("locked",document.pointerLockElement===canvas);
  });
  document.addEventListener("mousemove",e=>{
    if (document.pointerLockElement!==canvas) return;
    walker.look(e.movementX*.0022,-e.movementY*.0022);
    touchView();
  });
  canvas.addEventListener("wheel",e=>{
    e.preventDefault();
    tour.exit();
    walker.targetFov=limit(walker.targetFov+e.deltaY*.039,30,77);
    touchView();
  },{passive:false});

  const travel=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown"];
  const motion=[...travel,"ArrowLeft","ArrowRight","ShiftLeft","ShiftRight","KeyE","KeyQ","PageUp","PageDown"];
  const changesPosition=key=>travel.includes(key) || (walker.flying && (key==="KeyE" || key==="KeyQ"));
  function startMoving() {
    if (activeSphere) leaveSphere();
    anchor=null;
  }
  addEventListener("keydown",e=>{
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (dialogOpen()) {
      if ($("#map-dialog").open && e.code==="KeyM" && !e.repeat && e.target!==$("#map-search")) {
        $("#map-dialog").close();
      }
      return;
    }
    if (flight.active && e.target===$("#tour-time") && ["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","PageUp","PageDown","Home","End"].includes(e.code)) return;
    if (flight.active && e.code==="Space") {
      e.preventDefault();
      if (!e.repeat) tour.togglePlay();
      return;
    }
    if (motion.includes(e.code)) {
      if (!e.code.startsWith("Shift")) tour.exit();
      e.preventDefault();
      if (changesPosition(e.code)) startMoving();
      walker.keys.add(e.code);
      touchView();
      return;
    }
    if (e.repeat) return;
    if (e.code==="KeyT") tour.toggle();
    if (e.code==="Escape") tour.exit();
    if (e.code==="KeyV") toggleSphere();
    if (e.code==="KeyF") changeMode();
    if (e.code==="KeyH") clean(!body.classList.contains("clean"));
    if (e.code==="KeyR") visit(places[0]);
    if (e.code==="KeyM") $("#map-open").click();
    if (e.code==="KeyP") photograph();
    if (e.code==="KeyK") recorder.toggle();
    if (e.code==="KeyL") toggleDetail();
    if (e.code==="KeyG") horizon.click();
    if (e.code==="Escape") clean(false);
    if (/^Digit[1-7]$/.test(e.code)) visit(places[Number(e.code.at(-1))-1]);
  });
  addEventListener("keyup",e=>walker.keys.delete(e.code));
  addEventListener("blur",release);
  addEventListener("resize",resetSize);
  document.addEventListener("visibilitychange",()=>{
    release();
    recorder.resume();
    tour.suspend(document.hidden || dialogOpen());
    if (document.hidden) player.pause();
    else if (audioOn) soundControl(true);
    lastTime=performance.now();
  });
  canvas.addEventListener("webglcontextlost",e=>{
    e.preventDefault();
    say("图形设备暂时不可用");
  });
  canvas.addEventListener("webglcontextrestored",()=>location.reload());

  function frame(now) {
    const dt=limit((now-lastTime)/1000,0,.08);
    lastTime=now;
    if (!document.hidden && !dialogOpen()) {
      if (walker.rise || walker.stick.x || walker.stick.y) startMoving();
      let settling=false;
      if (flight.active) tour.advance(now);
      else settling=walker.update(dt,!lowMotion.matches);
      recorder.tick(now);
      const moving=flight.playing || walker.active || capturedDrag || now<activeUntil;
      const animate=!world.pano.dome.visible && (weather==="snow" || world.actors() || world.kit.shared.enhanced.value);
      const interval=animate ? 1000/30 : world.pano.dome.visible ? Infinity : 530;
      if (moving || settling || previousMove!==moving || frameNeeded || (!lowMotion.matches && now-lastDraw>=interval)) {
        world.draw(walker,now/1000,moving,!lowMotion.matches);
        if (now-lastMap>78 || previousMove!==moving || frameNeeded) {
          drawMap();
          updateUI();
          lastMap=now;
        }
        lastDraw=now;
        frameNeeded=false;
        if (previousMove!==moving) bodyState("moving",moving);
        previousMove=moving;
      }
    }
    requestAnimationFrame(frame);
  }
  if (anchor && preferSphere) await showSphere(anchor);
  world.draw(walker,0);
  progress(1);
  bodyState("ready",true);
  const loading=$("#loading");
  setTimeout(()=>{
    loading.hidden=true;
    const constrained=touch.matches || innerWidth<=840 || navigator.deviceMemory<6 || navigator.connection?.saveData;
    if (!requested && !constrained) toggleDetail(false);
    horizon.start();
    if (activeSphere) world.prepareWalkingView().catch(error=>console.warn("迟后编译场景",error));
  },620);
  requestAnimationFrame(frame);
}

launch().catch(error=>{
  console.error(error);
  $("#loading-label").textContent=location.protocol==="file:"&&!globalThis.walkArchive ?
    "请运行 npm start，或打开独立离线版 HTML" : "无法加载场景，请确认浏览器支持 WebGL 2 并重试";
  $("#again").hidden=false;
  $("#again").onclick=()=>location.reload();
});
