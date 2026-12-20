/**
 * Bake a walkable height field directly from the distributed campus mesh.
 * X is east. Increasing row index means increasing Z (south). Each cell
 * is a square of side 25 cm. Water, walls and trunks get no surface.
 */
import { writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { openCampus } from "./model.mjs";

const cells = 4;
const left = -547, top = -575;
const width = (563-left)*cells, height = (566-top)*cells;
const count = width*height;
const ground = new Float32Array(count).fill(-20);
const blocked = new Uint8Array(count);
const category = new Uint8Array(count);
const roof = new Float32Array(count).fill(-20);
const nodes = openCampus("assets/campus.glb");

// A cell can store one surface. Under the north canopy choose the arrival
// terrace. At the stair turn use the treads cut into the upper slab.
function libraryLanding(i, j, height) {
  const x = left + (i+.5)/cells;
  const north = -top - (j+.5)/cells;
  if (Math.abs(height-5.81)<.01) {
    if (north<156.52) return x>=-100.28 && x<=-57;
    return x>=-63.13 && (north<216.43 || (x>-56.1 && x< -49.3));
  }
  if (Math.abs(height-12.159)>.01 || x> -63.13) return false;
  if (north<166.24) return true;
  return x> -72.15 || (x> -81.54 && x< -74.28 && north<168.02);
}

function triangle(ax, az, ay, bx, bz, by, cx, cz, cy, layer, cap, podium) {
  const ux=bx-ax, uz=bz-az, vx=cx-ax, vz=cz-az;
  const det = ux*vz - uz*vx;
  if (Math.abs(det) < 0.003) return;
  const minX = Math.max(0,Math.ceil(Math.min(ax,bx,cx)));
  const maxX = Math.min(width-1,Math.floor(Math.max(ax,bx,cx)));
  const minZ = Math.max(0,Math.ceil(Math.min(az,bz,cz)));
  const maxZ = Math.min(height-1,Math.floor(Math.max(az,bz,cz)));
  const slopeX = ((by-ay)*vz-(cy-ay)*uz)*cells/det;
  const slopeZ = ((cy-ay)*ux-(by-ay)*vx)*cells/det;
  const floor = Math.hypot(slopeX,slopeZ)<1.08 && cap>-5;
  for (let z=minZ;z<=maxZ;z++) {
    for (let x=minX;x<=maxX;x++) {
      const u = ((x-ax)*vz-(z-az)*vx)/det;
      const v = ((z-az)*ux-(x-ax)*uz)/det;
      if (u<-.00001 || v<-.00001 || u+v>1.00001) continue;
      const y=ay+u*(by-ay)+v*(cy-ay);
      const i=x+z*width;
      // Layer zero is reserved for the solid tops of planters and plinths.
      if (layer===0) {
        blocked[i]=1;
        continue;
      }
      if (floor && y>-3.09 && y<=cap && y>ground[i]) {
        if (!podium || libraryLanding(x,z,y)) ground[i]=y;
      }
      if (y>roof[i]) {
        roof[i]=y;
        category[i]=layer;
      }
      if (layer===5 && y>-1) blocked[i]=1;
    }
  }
}

// A projected triangle of a vertical fence has effectively zero area. Intersect
// its edges at walking height, so even these thin obstacles are continuous.
function wall(ax,az,ay,bx,bz,by,cx,cz,cy,bridge) {
  const line = [];
  const sample = (x1,z1,h1,x2,z2,h2,y) => {
    if ((h1<y)===(h2<y)) return;
    const u=(y-h1)/(h2-h1);
    line.push(x1+u*(x2-x1),z1+u*(z2-z1));
  };
  const low=Math.min(ay,by,cy), high=Math.max(ay,by,cy);
  if (high-low<.031) return;
  const levels = bridge ? [.51,.83,1.12,1.49,1.82,2.1,2.58] : [.38,.73,1.26,1.7];
  for (const y of levels) {
    if (y<low || y>high) continue;
    line.length=0;
    sample(ax,az,ay,bx,bz,by,y);
    sample(bx,bz,by,cx,cz,cy,y);
    sample(cx,cz,cy,ax,az,ay,y);
    if (line.length!==4) continue;
    const [x,z,s,t]=line;
    const steps=Math.max(1, Math.ceil(1.6*Math.hypot(s-x,t-z)));
    for (let k=0;k<=steps;k++) {
      const i=Math.round(x+(s-x)*k/steps)+width*Math.round(z+(t-z)*k/steps);
      if (y>ground[i]+.31 && y<ground[i]+1.8) blocked[i]=1;
    }
  }
}

// The sports hall has a public terrace above an enclosed ground floor.
// Only accept the horizontal stair treads and the concourse slab. Window
// sills, handrails and the roof must never become a walking surface.
const terraceHeight = 13.46;
function isTerraceSurface(p, a, b, c) {
  const h=p[a+1];
  if (h!==p[b+1] || h!==p[c+1] || h<.20 || h>terraceHeight+.01) return false;
  if (Math.abs(h-terraceHeight)<.01) return true;
  return [a,b,c].every(i=>p[i]>=392.99 && p[i]<=446.01 &&
                          p[i+2]>=90.77 && p[i+2]<=95.51);
}

// Only horizontal treads in the five runs and the turning landing qualify.
// Ignore the raised planting trays, canopy and trim in the same mesh.
function libraryStep(p,a,b,c) {
  const h=p[a+1];
  if (h!==p[b+1] || h!==p[c+1] || h<.19 || h>12.16) return false;
  const x=(p[a]+p[b]+p[c])/3;
  const y=-(p[a+2]+p[b+2]+p[c+2])/3;
  if (x>=-54.25 && x<=-42.35 && y>146.28 && y<169.8) return true;
  if (h<5.82 && x>=-55.71 && x<=-49.69 && y>226.92 && y<247.12) return true;
  if (x>=-121.29 && x<=-100.27 && y>=150.66 && y<=157.76) return true;
  if (x>=-98.41 && x<=-75.73 && y>=152.39 && y<=155.85) return true;
  return x>=-80.09 && x<=-75.73 && y>=155.83 && y<=162.41;
}

function draw(node, obstacles) {
  const {vertices: p, indices: faces, layer, index} = node;
  const bridge = layer===21;
  const podium = node.name.startsWith("E12 · Podium");
  const steps = node.name.startsWith("E12 · Stairs");
  const sportsHall = node.name.startsWith("J1 ·");
  // 1 meadow, 2 stone, 3 road, 4 roof, 5 water, 6 track, 7 bridge, 8 canopy.
  let kind = 4;
  if ([10,32,122,177].includes(index)) kind = 1;
  else if ([140,149].includes(index)) kind = 5;
  else if (index===8) kind = 3;
  else if (index===136 || index===147) kind = 6;
  else if (bridge) kind = 7;
  else if (layer>=16 && layer<=20 || index===178) kind = 2;
  const cap = kind===5 ? -10 : bridge ? 1.92 : podium ? 12.16
            : index===50 ? .59 : kind===4 ? .26 : .30;
  if (obstacles && (node.min[1]>3 || node.max[1]<.31)) return;
  for (let k=0;k<faces.length;k+=3) {
    const a=faces[k]*3, b=faces[k+1]*3, c=faces[k+2]*3;
    const ay=p[a+1], by=p[b+1], cy=p[c+1];
    if (obstacles && (Math.max(ay,by,cy)<.35 || Math.min(ay,by,cy)>2.6)) continue;
    const ax=(p[a]-left)*cells-.5, az=(p[a+2]-top)*cells-.5;
    const bx=(p[b]-left)*cells-.5, bz=(p[b+2]-top)*cells-.5;
    const cx=(p[c]-left)*cells-.5, cz=(p[c+2]-top)*cells-.5;
    if (obstacles) wall(ax,az,ay,bx,bz,by,cx,cz,cy,bridge);
    else {
      let ceiling=cap;
      if (sportsHall && isTerraceSurface(p,a,b,c)) ceiling=terraceHeight+.01;
      if (steps && libraryStep(p,a,b,c)) ceiling=12.16;
      // Read planter rims from the exported geometry rather than keeping a
      // second copy of each garden's footprint here. Rims are 376 mm high.
      const rim=steps && (Math.abs(ay-6.186)<.002 || Math.abs(ay-12.536)<.002);
      const sign=podium && Math.abs(ay-6.2395)<.002;
      const obstacle=ay===by && ay===cy && (rim || sign);
      triangle(ax,az,ay,bx,bz,by,cx,cz,cy,obstacle ? 0 : kind,ceiling,podium);
    }
  }
}

for (const node of nodes) if (!node.origins) draw(node,false);
for (const node of nodes) if (!node.origins) draw(node,true);
for (const node of nodes) {
  if (!node.origins) continue;
  const tree = node.index < 194;
  for (let i=0;i<node.origins.length;i+=3) {
    const x=Math.round((node.origins[i]-left)*cells-.5);
    const z=Math.round((node.origins[i+2]-top)*cells-.5);
    const radius = tree ? Math.round(7*node.scales[i]) : node.index===196 ? 4 : 1;
    for (let b=-radius;b<=radius;b++) {
      for (let a=-radius;a<=radius;a++) {
        if (x+a<0 || z+b<0 || x+a>=width || z+b>=height) continue;
        const r2=a*a+b*b, j=x+a+(z+b)*width;
        if (r2<=(node.index===196 ? 7 : 1)) blocked[j]=1;
        if (tree && r2<radius*radius && roof[j]<6) category[j]=8;
      }
    }
  }
}

// Stop at glazing and the side of the north canopy.
// Their walls are above the ground-level wall probes.
function blockArea(x0,y0,x1,y1) {
  const begin=Math.ceil((x0-left)*cells-.5);
  const end=Math.ceil((x1-left)*cells-.5);
  for (let row=Math.ceil((-y1-top)*cells-.5); row<(-y0-top)*cells-.5; row++) {
    blocked.fill(1,row*width+begin,row*width+end);
  }
}
blockArea(-63.16,175.24,-62.66,201.92);
blockArea(-81.66,168.02,-74.15,168.52);
blockArea(-56.4,226.96,-55.73,246.99);
blockArea(-49.66,226.96,-49.04,246.99);

// The podium slab continues under the two enclosed courts. Cut out the
// courts up to the external faces of the glazing.
for (let row=Math.floor((17.46-top)*cells); row<(85.4-top)*cells; row++) {
  const begin=row*width+Math.floor((371-left)*cells);
  const end=row*width+Math.ceil((479.63-left)*cells);
  blocked.fill(1,begin,end);
}

// YNG2 keeps the original 4 cm precision for paths, bridges and landings
// up to 2.4 m. Above that, 12.5 cm steps fit the terrace in the same byte.
const field = Buffer.alloc(24+count);
field.write("YNG2");
[width,height,left,top,cells].forEach((v,i)=>field.writeInt32LE(v,4+4*i));
let valid = 0;
for (let i=0;i<count;i++) {
  if (!blocked[i] && ground[i]>-3.09) {
    const h=ground[i];
    const value=h<=2.4 ? 100+Math.round(h*25) : 160+Math.round((h-2.4)*8);
    if (value>255) throw new RangeError("Walking surface exceeds the height field");
    field[24+i]=value;
    valid++;
  }
}
writeFileSync("assets/floor.gz",gzipSync(field,{level:9}));
console.log("Traversable samples",valid,"/",count);

// A separate, downsampled cartographic layer makes the map cheap on phones.
const map = Buffer.alloc(8+width*height/4);
map.writeInt32LE(width/2,0);
map.writeInt32LE(height/2,4);
for (let z=0;z<height;z+=2) {
  for (let x=0;x<width;x+=2) {
    const i=x+z*width;
    const stone=category[i]===4;
    const wall=stone && (Math.abs(roof[i]-roof[i-4])>5 || Math.abs(roof[i]-roof[i-width*4])>5);
    const shade=!stone && roof[i-width*6-6]>roof[i]+6;
    map[8+(x/2)+(z/2)*(width/2)]=category[i] + (wall || shade ? 9 : 0);
  }
}
writeFileSync("assets/map.gz",gzipSync(map,{level:9}));
