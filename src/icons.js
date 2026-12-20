// Stroke icons drawn on a high-DPI canvas; CSS supplies the current text colour.
const drawings = {
  sun: "M12 2V4 M12 20V22 M2 12H4 M20 12H22 M5 5L6.5 6.5 M17.5 17.5L19 19 M5 19L6.5 17.5 M17.5 6.5L19 5 M17 12A5 5 0 1 1 7 12A5 5 0 1 1 17 12Z",
  moon: "M20.9 14.1A9.15 9.15 0 0 1 9.8 3.1A9.12 9.12 0 1 0 20.9 14.1Z M17 2V8 M14 5H20",
  snow: "M12 2V22 M9.6 3.5L12 6L14.4 3.5 M9.6 20.5L12 18L14.4 20.5 M3.34 7L20.66 17 M3.6 9.9L6.8 9L6 5.6 M18 18.4L17.2 15L20.4 14.1 M3.34 17L20.66 7 M3.6 14.1L6.8 15L6 18.4 M18 5.6L17.2 9L20.4 9.9",
  audio: "M3 9H7L12 5V19L7 15H3Z M15 8Q19 12 15 16 M18 5Q24 12 18 19",
  mute: "M3 9H7L12 5V19L7 15H3Z M16 10L21 15 M21 10L16 15",
  camera: "M4 7Q2 7 2 9V18Q2 20 4 20H20Q22 20 22 18V9Q22 7 20 7H17L15 4H9L7 7Z M16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13Z",
  fullscreen: "M3 9V4Q3 3 4 3H9 M15 3H20Q21 3 21 4V9 M3 15V20Q3 21 4 21H9 M15 21H20Q21 21 21 20V15",
  shrink: "M3 9H9V3 M15 3V9H21 M3 15H9V21 M15 21V15H21",
  help: "M21.5 12A9.5 9.5 0 1 1 2.5 12A9.5 9.5 0 1 1 21.5 12Z M9 9Q9 6.7 12 6.7C16.1 6.7 16.1 11 13.5 12.2Q12 13 12 14.5 M12 17.3V17.6",
  close:"M5 5L19 19 M19 5L5 19",
  up:"M4.5 15L12 7.5L19.5 15",
  down:"M4.5 9L12 16.5L19.5 9",
  prev:"M15 4.5L7.5 12L15 19.5",
  next:"M9 4.5L16.5 12L9 19.5",
  fly:"M21 3L15.1 21L11.6 12.4L3 8.9Z M11.6 12.4L21 3",
  walk:"M15.3 4A1.8 1.8 0 1 1 11.7 4A1.8 1.8 0 1 1 15.3 4Z M6 13L7.4 9.1L12.9 7.7L16.2 12H20 M13 8L10.3 14.5L15 17L16.4 22 M10.5 14L8.4 19L4 21",
  map:"M3 5L9 3L15 5L21 3V19L15 21L9 19L3 21Z M9 3V19 M15 5V21",
  mouse:"M5.5 9Q5.5 2.4 12 2.4Q18.5 2.4 18.5 9V15Q18.5 21.6 12 21.6Q5.5 21.6 5.5 15Z M12 6.7V10.4",
  pin:"M19.5 10C19.5 15 12 22 12 22C12 22 4.5 15 4.5 10A7.5 7.5 0 1 1 19.5 10Z M14.6 10A2.6 2.6 0 1 1 9.4 10A2.6 2.6 0 1 1 14.6 10Z",
  gallery:"M3 5H21V19H3Z M3 15L8.5 10.5L14 15L17.5 12L21 15 M16.7 9A1.2 1.2 0 1 1 14.3 9A1.2 1.2 0 1 1 16.7 9Z",
  reset:"M4 4V10H10 M4.4 9.5A8.3 8.3 0 1 1 5 16",
  play:"M7 4L20 12L7 20Z",
  pause:"M7 5V19 M17 5V19",
  hide:"M3 3L21 21 M7 6Q12 3 17 6Q20 8 22 12L19 16 M4 8L2 12Q8 22 16 18 M9 10A3 3 0 0 0 14 15"
};

export function setIcon(node, name) {
  if (!drawings[name]) throw new Error("Unknown icon "+name);
  node.dataset.icon=name;
  node.setAttribute("aria-hidden","true");
}

export function setupIcons() {
  const canvas=document.createElement("canvas");
  canvas.width=canvas.height=96;
  const ctx=canvas.getContext("2d");
  ctx.scale(4,4);
  ctx.lineJoin="round";
  ctx.lineCap="round";
  ctx.lineWidth=1.67;
  const css=document.createElement("style");
  for (const [name,data] of Object.entries(drawings)) {
    ctx.clearRect(0,0,24,24);
    ctx.stroke(new Path2D(data));
    css.textContent+='[data-icon="'+name+'"]{--drawing:url("'+canvas.toDataURL()+'")}\n';
  }
  document.head.appendChild(css);
}
