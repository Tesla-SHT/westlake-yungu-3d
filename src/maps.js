import { mapPlaces, places } from "./places.js";

const fills=["#e1e3d9","#d0dfbf","#f9f6ec","#e7e5de","#fffdfa","#93bccc","#dda08a","#fefbf3","#8cb49b",
             "#c5cbc4","#adbf9f","#d1d2c9","#bec3bb","#989e99","#7ea4b5","#bd8b79","#e4e3db","#7aa28b"];

export function makeAtlas(bytes) {
  const header=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
  const raster=document.createElement("canvas");
  raster.width=header.getInt32(0,true);
  raster.height=header.getInt32(4,true);
  if (raster.width*raster.height+8!==bytes.length) throw new Error("导览图加载不完整");
  const ctx=raster.getContext("2d");
  const image=ctx.createImageData(raster.width,raster.height);
  const palette=fills.map(hex=>[1,3,5].map(start=>parseInt(hex.slice(start,start+2),16)));
  for (let i=0;i<bytes.length-8;i++) {
    const c=palette[bytes[i+8]];
    image.data[4*i]=c[0];
    image.data[4*i+1]=c[1];
    image.data[4*i+2]=c[2];
    image.data[4*i+3]=255;
  }
  ctx.putImageData(image,0,0);
  return raster;
}

// Convert CSS pixels to the same east/south metres used by both viewers.
export function mapPoint(event, floor) {
  const bounds = event.currentTarget.getBoundingClientRect();
  return {
    x: floor.left + (event.clientX - bounds.left) / bounds.width * (floor.right - floor.left),
    z: floor.top + (event.clientY - bounds.top) / bounds.height * (floor.bottom - floor.top)
  };
}

function indicator(ctx,x,y,angle,s) {
  ctx.save();
  ctx.translate(x,y);
  ctx.rotate(angle);
  ctx.scale(s,s);
  const field=ctx.createRadialGradient(0,0,1,0,0,57);
  field.addColorStop(0,"rgba(16,100,145,0.45)");
  field.addColorStop(1,"rgba(16,100,145,0)");
  ctx.fillStyle=field;
  ctx.beginPath();
  ctx.moveTo(0,0);
  ctx.arc(0,0,57,-2.25,-.892);
  ctx.closePath();
  ctx.fill();
  ctx.lineJoin="round";
  ctx.shadowColor="#25445b99";
  ctx.shadowBlur=6;
  ctx.fillStyle="#126497";
  ctx.strokeStyle="#fff";
  ctx.lineWidth=2;
  ctx.beginPath();
  ctx.moveTo(0,-13);
  ctx.lineTo(9,10);
  ctx.lineTo(0,6);
  ctx.lineTo(-9,10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

export function campusMap(bytes,floor,walker,visit) {
  const chart=makeAtlas(bytes);
  const mini=document.querySelector("#small-map");
  const big=document.querySelector("#campus-map");
  const sheet=document.querySelector("#map-dialog");
  const field=document.querySelector(".map-frame");
  const sx=x=>(x-floor.left)*2, sz=z=>(z-floor.top)*2;
  const list=document.querySelector("#map-list");
  const search=document.querySelector("#map-search");
  const empty=document.querySelector("#map-empty");
  const destinations=[...mapPlaces, places.at(-1)];
  // Where entrances share one footprint, keep a single label on the map.
  // The list retains each landing, including the upper library terrace.
  const listOnly=new Set(["bridge","beacon","south","lawn","library-north","library-terrace","college","overview","skyline"]);

  function go(spot) {
    sheet.close();
    visit(spot);
  }
  for (const spot of destinations) {
    const row=document.createElement("button");
    row.dataset.spot=spot.id;
    row.textContent=spot.id==="beacon" ? "图书中心远景" : spot.name;
    row.addEventListener("click",()=>go(spot));
    list.append(row);
    if (listOnly.has(spot.id)) continue;
    const pin=document.createElement("button");
    pin.className="map-pin";
    pin.dataset.spot=spot.id;
    pin.textContent=spot.id==="library" ? "图书中心" : spot.name;
    const [x,z]=spot.id==="library" ? [-74,-183] : spot.pin ?? [spot.x,spot.z];
    pin.style.left=(sx(x)/chart.width*100)+"%";
    pin.style.top=(sz(z)/chart.height*100)+"%";
    pin.addEventListener("click",()=>go(spot));
    field.appendChild(pin);
    row.onpointerenter=row.onfocus=()=>pin.classList.add("highlight");
    row.onpointerleave=row.onblur=()=>pin.classList.remove("highlight");
  }

  function filterList() {
    const query=search.value.trim();
    let count=0;
    for (const row of list.children) {
      row.hidden=!row.textContent.includes(query);
      if (!row.hidden) count++;
    }
    empty.hidden=count>0;
    list.scrollTop=0;
  }
  search.addEventListener("input",filterList);
  search.addEventListener("keydown",event=>{
    if (event.key!=="Enter" || event.isComposing) return;
    // Closing restores focus to the opener. Consume Enter before it clicks it again.
    event.preventDefault();
    list.querySelector("button:not([hidden])")?.click();
  });
  big.width=chart.width;
  big.height=chart.height;
  big.addEventListener("click",e=>{
    const {x,z}=mapPoint(e,floor);
    go({x,z,bearing:walker.yaw*180/Math.PI,pitch:4,fov:54});
  });
  const context=mini.getContext("2d");
  const mapContext=big.getContext("2d");
  function draw() {
    const {x,z}=walker.position;
    const w=mini.width;
    const span=walker.flying?Math.min(2400,800+walker.y*5):510;
    context.fillStyle=fills[0];
    context.fillRect(0,0,w,w);
    const offMap=x<floor.left || x>floor.right || z<floor.top || z>floor.bottom;
    if (offMap) {
      // The distant pullback goes past the boundary of the walkable mesh.
      // Keep the campus visible without drawing a false on-site position.
      const extent=Math.max(chart.width,chart.height)*1.06;
      context.drawImage(chart,(chart.width-extent)/2,(chart.height-extent)/2,extent,extent,0,0,w,w);
      context.save();
      context.translate(w/2,w/2);
      const bearing=Math.atan2(z,x);
      indicator(context,.386*w*Math.cos(bearing),.386*w*Math.sin(bearing),walker.yaw,w/167);
      context.restore();
    } else {
      context.drawImage(chart,sx(x)-span/2,sz(z)-span/2,span,span,0,0,w,w);
      indicator(context,w/2,w/2,walker.yaw,w/143);
    }
    if (sheet.open) {
      mapContext.drawImage(chart,0,0);
      if (!offMap) indicator(mapContext,sx(x),sz(z),walker.yaw,5.4);
    }
  }
  document.querySelector("#map-open").addEventListener("click",()=>{
    if (document.pointerLockElement) document.exitPointerLock();
    search.value="";
    filterList();
    const current=walker.place.id;
    for (const row of list.children) {
      if (row.dataset.spot===current) row.setAttribute("aria-current","location");
      else row.removeAttribute("aria-current");
    }
    for (const pin of field.querySelectorAll(".highlight")) pin.classList.remove("highlight");
    sheet.showModal();
    list.querySelector("[aria-current]")?.scrollIntoView({block:"nearest"});
    draw();
  });
  return draw;
}
