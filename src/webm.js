// Minimal single-track, seekable WebM for a local camera take. WebCodecs
// produces the VP8 frames. No audio, permissions, external muxer or server.
const utf8=new TextEncoder();
const bytes=(...values)=>new Uint8Array(values);

function unsigned(number) {
  const result=[];
  do {
    result.unshift(number%256);
    number=Math.floor(number/256);
  } while(number>0);
  return new Uint8Array(result);
}

function lengthField(size) {
  for(let n=1;n<=5;n++) {
    const marker=2**(7*n);
    if(size<marker-1) return unsigned(size+marker);
  }
  throw new Error("视频尺寸超出导出范围");
}

function real(number) {
  const b=new Uint8Array(8);
  new DataView(b.buffer).setFloat64(0,number,false);
  return b;
}

function element(id,...parts) {
  const contents=parts.map(p=>typeof p==="number"?unsigned(p):typeof p==="string"?utf8.encode(p):p);
  const size=contents.reduce((sum,value)=>sum+value.length,0);
  const prefix=unsigned(id);
  const length=lengthField(size);
  const result=new Uint8Array(prefix.length+length.length+size);
  let offset=0;
  for(const b of [prefix,length,...contents]) {
    result.set(b,offset);
    offset+=b.length;
  }
  return result;
}

/** All timestamps passed to this function are integer microseconds. */
export function webMovie(width,height,fps,frames) {
  const header=element(0x1a45dfa3,
    element(0x4286,1),element(0x42f7,1),element(0x42f2,4),element(0x42f3,8),
    element(0x4282,"webm"),element(0x4287,4),element(0x4285,2));
  const title="Yungu Walk";
  const info=element(0x1549a966,element(0x2ad7b1,1000000),
    element(0x4489,real(frames.length*1000/fps)),element(0x4d80,title),element(0x5741,title));
  const track=element(0xae,element(0xd7,1),element(0x73c5,1),element(0x83,1),
    element(0x86,"V_VP8"),element(0x23e383,Math.round(1e9/fps)),
    element(0xe0,element(0xb0,width),element(0xba,height)));
  const content=[info,element(0x1654ae6b,track)];
  let position=content[0].length+content[1].length;
  const cues=[];
  let base=0,blocks=[];
  function flush() {
    if(!blocks.length) return;
    const cluster=element(0x1f43b675,element(0xe7,base),...blocks);
    content.push(cluster);
    cues.push(element(0xbb,element(0xb3,base),element(0xb7,element(0xf7,1),element(0xf1,position))));
    position+=cluster.length;
    blocks=[];
  }
  if(!frames.length || !frames[0].key) throw new Error("缺少视频起始帧");
  for(const frame of frames) {
    const time=Math.round(frame.timestamp/1000);
    if(frame.key) {
      flush();
      base=time;
    }
    const delta=time-base;
    if(delta<0 || delta>32767) throw new Error("视频时间戳错误");
    blocks.push(element(0xa3,bytes(0x81,delta>>8,delta&255,frame.key?0x80:0),frame.data));
  }
  flush();
  content.push(element(0x1c53bb6b,...cues));
  return new Blob([header,element(0x18538067,...content)],{type:"video/webm"});
}

export function recordingSize([width,height]) {
  const scale=1280/Math.max(width,height);
  return [width,height].map(value=>Math.max(2,Math.round(value*scale/2)*2));
}

export async function videoPair(data,render,signal,progress) {
  const [width,height]=recordingSize(data.size);
  const config={codec:"vp8",width,height,bitrate:6500000,framerate:data.fps,latencyMode:"quality"};
  const checked=await VideoEncoder.isConfigSupported(config);
  if (!checked.supported) throw new Error("当前浏览器无法编码 VP8");
  const tracks=[[],[]],encoders=[];
  let failure;
  try {
    for(const frames of tracks) {
      const encoder=new VideoEncoder({
        output(chunk) {
          const encoded=new Uint8Array(chunk.byteLength);
          chunk.copyTo(encoded);
          frames.push({timestamp:chunk.timestamp,key:chunk.type==="key",data:encoded});
        },
        error(error) {failure=error;}
      });
      encoders.push(encoder);
      encoder.configure(checked.config);
    }
    async function ready() {
      signal.throwIfAborted();
      if(failure) throw failure;
      for(const encoder of encoders) {
        if(encoder.encodeQueueSize>4) await encoder.flush();
      }
    }
    function push(canvas,track,index) {
      const timestamp=Math.round(index*1e6/data.fps);
      const duration=Math.round((index+1)*1e6/data.fps)-timestamp;
      const frame=new VideoFrame(canvas,{timestamp,duration,alpha:"discard"});
      try { encoders[track].encode(frame,{keyFrame:index%data.fps===0}); }
      finally { frame.close(); }
    }
    await render(width,height,push,async index=>{
      if (index%2===0) await new Promise(resolve=>setTimeout(resolve,0));
      progress(index,data.frames.length);
      await ready();
    });
    for(const encoder of encoders) await encoder.flush();
    if(failure) throw failure;
    signal.throwIfAborted();
    if(tracks.some(frames=>frames.length!==data.frames.length)) throw new Error("视频帧数与轨迹不符");
    return tracks.map(frames=>webMovie(width,height,data.fps,frames));
  } finally {
    for(const encoder of encoders) if(encoder.state!=="closed") encoder.close();
  }
}
