/** Positions in metres, glTF east, up, south. Bearings are clockwise from north. */
export const places = [
  { id:"gate", name:"南门广场", x:-5.65, z:525.6, bearing:0, pitch:4.8, fov:53, image:"02-south-gate" },
  { id:"water", name:"水环", x:-28.3, z:316, bearing:80, pitch:3, fov:54, image:"03-waterside" },
  { id:"arcade", name:"学术环", x:-114, z:-18, pin:[-143,-15], bearing:177, pitch:8, fov:61, image:"04-academic-loop" },
  { id:"hall", name:"学术会堂", x:-20, z:39.5, bearing:46.5, pin:[57,-17], pitch:4.1, fov:46, image:"09-court" },
  { id:"beacon", name:"图书中心", x:-48, z:8, bearing:3, pitch:12.8, fov:46, pin:[-74,-183], image:"07-beacon" },
  { id:"field", name:"田径场", x:455, z:246, pin:[433,197], bearing:-11, pitch:3, fov:62, image:"05-athletics" },
  { id:"overview", name:"校园全景", x:395, z:275, y:237, bearing:-55, pitch:-26.5, fov:43, image:"01-first-light" }
];
export const mapPlaces = [
  ...places.slice(0,-1),
  { id:"skyline",name:"西站远眺",x:260,z:-210,y:121,bearing:230.7,pitch:-9,fov:41 },
  { id:"north",name:"北门",x:-5.65,z:-542,pin:[-5.65,-464],bearing:180,pitch:6, fov:53 },
  { id:"bridge",name:"西桥",x:-70.25,z:323,bearing:2,pitch:3,fov:54 },
  { id:"east-bridge",name:"东桥",x:39.5,z:303.2,y:-1.25,pin:[60.7,303.2],bearing:91,pitch:3.5,fov:54 },
  { id:"reading",name:"北岸坐阶",x:-96,z:-273.3,bearing:318,pitch:-17,fov:60 },
  { id:"lattice",name:"格构桥",x:-250,z:-153.1,bearing:90.25,pitch:3.5,fov:58 },
  { id:"stadium",name:"体育馆",x:382,z:93.14,pin:[422,61],bearing:90,pitch:13,fov:63 },
  { id:"library-west",name:"图书中心西梯",x:-123,z:-154.12,bearing:90,pitch:12,fov:60 },
  { id:"library-north",name:"图书中心北廊",x:-52.7,z:-251,bearing:180,pitch:10,fov:58 },
  { id:"library-terrace",name:"图书中心露台",x:-77.91,z:-163.2,bearing:0,pitch:4,fov:64 },
  { id:"college-lawn",name:"书院前坪",x:390,z:-158.4,bearing:66,pitch:5,fov:61 },
  { id:"north-bridge",name:"北中轴桥",x:-12,z:-295,pin:[-5,-358],bearing:9,pitch:3,fov:61 },
  { id:"south",name:"中轴镜池",x:-5.65,z:467,bearing:0,pitch:3,fov:52 },
  { id:"college",name:"书院区",x:360,z:-199,bearing:91,pin:[440,-242],pitch:7,fov:60 },
  { id:"lawn",name:"中心草坪",x:28,z:87,bearing:4,pitch:8,fov:53 },
  { id:"library",name:"图书中心南侧",x:-50,z:-131,bearing:0,pitch:20,fov:65 },
];
export function nearestPlace(p) {
  if (p.y>60) return places.at(-1);
  let distance=Infinity, picked=places[0];
  for (const marker of mapPlaces) {
    const d=Math.hypot(p.x-marker.x,p.z-marker.z);
    if (d<distance) { picked=marker; distance=d; }
  }
  return distance<135 ? picked : {id:"", name:"云谷校区"};
}
