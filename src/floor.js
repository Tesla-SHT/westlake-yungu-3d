const BODY_RADIUS = 0.31;
const FREE_SPACE = [[0,0], [1,0], [-1,0], [0,1], [0,-1], [.707,.707], [.707,-.707], [-.707,.707], [-.707,-.707]];

export class Floor {
  constructor(bytes) {
    const buf = new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
    this.extended = buf.getUint32(0)===0x594e4732;
    if (!this.extended && buf.getUint32(0)!==0x594e4731) throw new Error("无效的校园地形");
    this.width = buf.getInt32(4,true);
    this.height = buf.getInt32(8,true);
    this.left = buf.getInt32(12,true);
    this.top = buf.getInt32(16,true);
    this.cells = buf.getInt32(20,true);
    this.data = bytes.subarray(24);
    if (this.width*this.height!==this.data.length) throw new Error("地形文件不完整");
    this.right = this.left+this.width/this.cells;
    this.bottom = this.top+this.height/this.cells;
  }

  sample(x,z) {
    const i=Math.floor((x-this.left)*this.cells);
    const j=Math.floor((z-this.top)*this.cells);
    if (i<1 || j<1 || i>=this.width-1 || j>=this.height-1) return null;
    const value=this.data[i+j*this.width];
    if (this.extended && value>160) return 2.4+(value-160)/8;
    return value===0 ? null : (value-100)/25;
  }

  standingAt(x,z,previous=null) {
    const center=this.sample(x,z);
    if (center===null || (previous!==null && Math.abs(previous-center)>.36)) return null;
    for (const [a,b] of FREE_SPACE) {
      const side=this.sample(x+a*BODY_RADIUS,z+b*BODY_RADIUS);
      if (side===null || Math.abs(side-center)>.50) return null;
    }
    return center;
  }

  closest(x,z,maxRadius=30) {
    for (let r=0;r<maxRadius;r+=.4) {
      const count=Math.max(1,Math.ceil(2*Math.PI*r/.44));
      for (let j=0;j<count;j++) {
        const px=x+Math.cos(2*Math.PI*j/count)*r;
        const pz=z+Math.sin(2*Math.PI*j/count)*r;
        const elevation=this.standingAt(px,pz);
        if (elevation!==null) return {x:px,z:pz,elevation};
      }
    }
    return null;
  }

  move(position,dx,dz) {
    // Subdivide even a low-frame-rate sprint. Slide along the free wall axis.
    const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.105));
    const stepX=dx/steps, stepZ=dz/steps;
    const attempt=(x,z)=>{
      const h=this.standingAt(x,z,position.elevation);
      if (h===null) return false;
      position.x=x;
      position.z=z;
      position.elevation=h;
      return true;
    };
    for (let i=0;i<steps;i++) {
      if (attempt(position.x+stepX,position.z+stepZ)) continue;
      if (stepX!==0) attempt(position.x+stepX,position.z);
      if (stepZ!==0) attempt(position.x,position.z+stepZ);
    }
  }
}
