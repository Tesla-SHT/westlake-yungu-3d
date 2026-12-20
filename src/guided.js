import { asset } from "./media.js";
import { setIcon } from "./icons.js";
import { places } from "./places.js";
import { limit } from "./walk.js";

const byId=id=>document.getElementById(id);
const stamp=seconds=>Math.floor(seconds/60)+":"+String(Math.floor(seconds)%60).padStart(2,"0");

/** A real-time 3D ride. Pausing keeps the live camera in the world. */
export function guidedTour(flight,walker,events) {
  const panel=byId("tour-controls");
  const control=byId("pause-tour");
  const slider=byId("tour-time");
  const player=new Audio();
  player.preload="none";
  player.volume=.56;
  let pausedByDialog=false;
  let suspended=false;
  let userLight=false;
  let requestedSound=false;
  let lastLabel="";
  let lastCut=null;
  let state="";

  function syncSound() {
    if (!flight.active || !requestedSound || !flight.playing || suspended) {
      player.pause();
      return;
    }
    if (!player.src) player.src=asset("music/circuit.mp3");
    if (Math.abs(player.currentTime-flight.time)>.09) player.currentTime=flight.time;
    player.play().catch(error=>{
      if (error.name!=="AbortError" && flight.active) events.soundUnavailable();
    });
  }

  function controls() {
    const label=flight.playing?"暂停":flight.time>=flight.duration?"重新播放":"继续";
    if (state!==label) {
      state=label;
      setIcon(control.firstElementChild,flight.playing?"pause":"play");
      control.title=label;
      control.setAttribute("aria-label",label);
    }
    const clock=stamp(flight.time)+" / "+stamp(flight.duration);
    if (clock!==lastLabel) {
      byId("tour-clock").textContent=clock;
      slider.setAttribute("aria-valuetext",clock);
      lastLabel=clock;
    }
    slider.value=String(flight.time);
  }

  function advance(now) {
    if (!flight.active) return;
    const wasPlaying=flight.playing;
    const cut=flight.update(walker,now);
    if (lastCut!==cut) {
      if (!userLight && (!lastCut || lastCut.light!==cut.light)) events.setLight(cut.light);
      byId("tour-location").textContent=cut.name;
      lastCut=cut;
    }
    if (wasPlaying && !flight.playing) syncSound();
    controls();
  }

  function begin() {
    events.enter();
    lastCut=null;
    userLight=events.getLight()==="snow";
    flight.active=true;
    walker.halt();
    walker.flying=true;
    walker.lastSpot=null;
    walker.position={x:0,z:0,elevation:0};
    document.body.classList.add("touring");
    panel.hidden=false;
    const now=performance.now();
    flight.seek(0,now);
    flight.play(now);
    advance(now);
    events.refresh();
    syncSound();
  }

  function exit(transfer=true) {
    if (!flight.active) return;
    player.pause();
    flight.active=flight.playing=false;
    suspended=false;
    pausedByDialog=false;
    walker.opticalRotation=null;
    if (transfer) {
      const {left,right,top,bottom}=walker.floor;
      const p=walker.position;
      if (p.x<left+8 || p.x>right-8 || p.z<top+8 || p.z>bottom-8) {
        // The final aerial pullback extends beyond the interactive terrain.
        walker.warp(places.at(-1));
      } else {
        walker.y=limit(walker.y,1.1,390);
        walker.targetFov=limit(walker.targetFov,32,77);
      }
    }
    panel.hidden=true;
    document.body.classList.remove("touring");
    events.exit();
    events.refresh();
  }

  function togglePlay() {
    if (!flight.active) return;
    const now=performance.now();
    if (flight.playing) flight.playing=false;
    else flight.play(now);
    advance(now);
    syncSound();
    events.refresh();
  }

  function suspend(blocked) {
    if (!flight.active || suspended===blocked) return;
    suspended=blocked;
    if (blocked) {
      pausedByDialog=flight.playing;
      flight.playing=false;
    } else if (pausedByDialog) {
      flight.play(performance.now());
      pausedByDialog=false;
    }
    syncSound();
    controls();
  }

  function toggle() {
    if (flight.active) exit();
    else begin();
  }
  slider.max=String(flight.duration);
  slider.step=String(1/flight.fps);
  slider.addEventListener("input",()=>{
    const now=performance.now();
    flight.seek(Number(slider.value),now);
    advance(now);
    syncSound();
    events.refresh();
  });
  byId("tour").onclick=toggle;
  control.onclick=togglePlay;
  byId("leave-tour").onclick=()=>exit();
  return {
    advance,toggle,exit,suspend,togglePlay,
    customLight(){ userLight=true; },
    sound(on){ requestedSound=on; syncSound(); }
  };
}
