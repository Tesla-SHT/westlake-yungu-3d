"""Assemble exact 5 s clips, first/last frames, 1080p controls and clean UHD masters.

Usage: python source/encode.py <production> <delivery> main
       python source/encode.py <production> <delivery> flight
Run export_cameras.py first. --ready is safe to run while frames are rendering.
All H.264 files are silent and clean. Raw metric data stay in the input tree.
"""
import argparse
from contextlib import contextmanager, ExitStack
import hashlib
import json
from pathlib import Path
import shutil
import subprocess
from tempfile import TemporaryDirectory

import cv2
import numpy as np

from guidance import class_colors, depth_limits, depth_lut, layers, view_metadata
from schedule import FPS, TAKE

cv2.setNumThreads(2)
PROXIES = ('rgb','depth','normals','classes','edges')
NAMES = {'main':'Yungu-Campus','flight':'Yungu-Flight'}
CREDIT = ('© OpenStreetMap contributors · https://www.openstreetmap.org/copyright · ODbL 1.0. '
          'Contains modified Copernicus Sentinel data 2026. Terrain from Mapzen and Tilezen. '
          'Yungu Campus Film · CC BY-SA 4.0. Bridge, bank and roof references: SH0526313 / '
          'WestlakeHive iter20 (https://github.com/westlakehive/open-campus-3d/pull/1), '
          'woxing2023/westlake-yungu v0.7.0 (V37.1 / V44, https://github.com/woxing2023/westlake-yungu/commit/c3b0672c824769abfa2e5c8dc9f32a1828d6ef5b). Independent 3D reconstruction with estimated dimensions.')
RECIPE = '2026-12-19.2'


def load(path):
    return json.loads(path.read_text(encoding='utf-8'))


def write_json(path,data):
    path.write_text(json.dumps(data,ensure_ascii=False,indent=2,allow_nan=False)+'\n',encoding='utf-8')


def checksum(path):
    h = hashlib.sha256()
    with path.open('rb') as stream:
        for chunk in iter(lambda:stream.read(1048576),b''):
            h.update(chunk)
    return h.hexdigest()


def metadata(title):
    return ['-metadata','title='+title,'-metadata','comment='+CREDIT,'-metadata','copyright='+CREDIT,
            '-video_track_timescale','24000','-movflags','+faststart']


def probe(path, count, width):
    args=['ffprobe','-v','error','-show_streams','-of','json',str(path)]
    streams=json.loads(subprocess.check_output(args))['streams']
    if len(streams)!=1:
        raise ValueError(f'Expected a single video stream in {path}')
    s=streams[0]
    assert s['codec_name']=='h264' and s['pix_fmt']=='yuv420p',path
    assert s['width']==width and s['height']==width*9//16,path
    assert s['color_space']=='bt709' and s['color_range']=='tv',path
    assert s['avg_frame_rate']==f'{FPS}/1',path
    assert int(s['nb_frames'])==count and abs(float(s['duration'])-count/FPS)<.001,path
    return dict(width=width,height=s['height'],frames=count,seconds=count/FPS,fps=FPS,
                format='AVC 4:2:0 BT.709 limited',bytes=path.stat().st_size,sha256=checksum(path))


def encoding(title,crf,threads,preset):
    return [
        '-an','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709:flags=accurate_rnd+full_chroma_int,format=yuv420p',
        '-c:v','libx264','-threads',str(threads),'-preset',preset,'-crf',str(crf),'-profile:v','high',
        '-g',str(FPS*2),'-keyint_min',str(FPS),'-sc_threshold','0','-x264-params','open-gop=0:aq-mode=3',
        '-colorspace','bt709','-color_range','tv','-color_primaries','bt709','-color_trc','bt709',
        *metadata(title),
    ]


def ffmpeg():
    return ['ffmpeg','-hide_banner','-v','error','-nostdin','-n','-filter_threads','1']


@contextmanager
def video_pipe(path, label, width=1920, threads=2):
    crfs={'rgb':15,'depth':12,'normals':16,'classes':15,'edges':15}
    pixel='gray' if label in {'depth','edges'} else 'bgr24'
    args=ffmpeg()+['-f','rawvideo','-pix_fmt',pixel,'-s',f'{width}x{width*9//16}',
                   '-framerate',str(FPS),'-i','pipe:0']
    args+=encoding('Westlake University · '+label,crfs[label],threads,'medium')+[str(path)]
    proc=subprocess.Popen(args,stdin=subprocess.PIPE)
    try:
        yield proc.stdin
    finally:
        if not proc.stdin.closed:
            proc.stdin.close()
        if proc.wait()!=0:
            raise RuntimeError('Encoding failed for '+str(path))


def write_clip(root, stage, entries, palette, limits, title, threads):
    count=len(entries)
    table=depth_lut(limits)
    with ExitStack() as stack:
        pipes={k:stack.enter_context(video_pipe(stage/(k+'.mp4'),k)) for k in PROXIES}
        for i,entry in enumerate(entries):
            frames=layers(root,entry['filename'],table,palette)
            for key,pipe in pipes.items():
                pipe.write(memoryview(np.ascontiguousarray(frames[key])).cast('B'))
            if i==0 or i==count-1:
                stem='first' if not i else 'last'
                if not cv2.imwrite(str(stage/(stem+'.png')),frames['rgb']):
                    raise IOError(stem)
    # Feeding the original sequence straight to libx264 avoids an extra colour
    # round trip through one of the compressed 1080p reference videos.
    args=ffmpeg()+['-threads','2','-framerate',str(FPS),'-start_number',str(entries[0]['frame']),
                   '-i',str(root/'rgb'/'Yungu_%04d.png'),'-frames:v',str(count)]
    args+=encoding(title,15,threads,'slow')+[str(stage/'rgb-4K.mp4')]
    subprocess.run(args,check=True)
    return {k:probe(stage/(k+'.mp4'),count,3840 if k=='rgb-4K' else 1920)
            for k in (*PROXIES,'rgb-4K')}


def validate_inputs(root, frames, required):
    if not all((root/'receipts'/f"{item['frame']:04d}.json").is_file() for item in frames):
        return False
    for item in frames:
        f=item['frame']
        record=load(root/'receipts'/f'{f:04d}.json')
        if record['frame']!=f or not record['camera'].endswith(item['shot']):
            raise ValueError('Camera and image sequence disagree at frame '+str(f))
        for layer in required:
            path=root/layer/item['filename']
            if path.stat().st_size!=record['bytes'][layer]:
                raise IOError('Incomplete layer '+str(path))
    return True


def join(parts,dest,title,width,count):
    """Concatenate closed GOPs with identical colour tags, without recompression."""
    dest.parent.mkdir(parents=True,exist_ok=True)
    with TemporaryDirectory(dir=dest.parent) as tmp:
        temporary=Path(tmp)
        listing=temporary/'parts.txt'
        # The relative entries are resolved from the list's directory by FFmpeg.
        lines=[]
        for path in parts:
            escaped=str(path.resolve()).replace("'","'\\''")
            lines.append("file '"+escaped+"'")
        listing.write_text('\n'.join(lines)+'\n',encoding='utf-8')
        path=temporary/'joined.mp4'
        command=ffmpeg()+['-f','concat','-safe','0','-i',str(listing),'-map','0:v:0',
                          '-c','copy','-map_metadata','-1',*metadata(title),str(path)]
        subprocess.run(command,check=True)
        info=probe(path,count,width)
        if dest.exists() and checksum(dest)!=info['sha256']:
            raise FileExistsError(f'Select a new delivery folder to keep {dest}')
        if not dest.exists():
            path.replace(dest)
        return info


def make_clip(root,base,sequence,palette,entries,folder,limits,threads):
    start,end=entries[0]['frame'],entries[-1]['frame']
    destination=base/'clips'/folder
    recipe=dict(recipe=RECIPE,source_sha256=sequence['source_sha256'],
                first=start,last=end,depth_view=limits)
    if destination.exists():
        data=load(destination/'clip.json')
        if data['settings']!=recipe:
            raise FileExistsError('Different settings in '+str(destination))
        for name,item in data['videos'].items():
            path=destination/(name+'.mp4')
            if path.stat().st_size!=item['bytes'] or checksum(path)!=item['sha256']:
                raise IOError('Previously completed output has changed: '+str(path))
        print('Verified existing',folder,flush=True)
        return destination
    destination.parent.mkdir(parents=True,exist_ok=True)
    with TemporaryDirectory(dir=destination.parent) as scratch:
        stage=Path(scratch)/folder
        stage.mkdir()
        write_json(stage/'cameras-1080.json',view_metadata(sequence,start,end))
        write_json(stage/'cameras-4K.json',view_metadata(sequence,start,end,3840,2160))
        title='Westlake University · '+folder
        print('Encoding',folder,start,end,flush=True)
        info=write_clip(root,stage,entries,palette,limits,title,threads)
        write_json(stage/'clip.json',dict(settings=recipe,videos=info))
        stage.rename(destination)
    print('Finished',folder,flush=True)
    return destination


def process(production,delivery,key,only_ready=False,threads=6):
    root=production/key
    base=delivery/'ai'/key
    sequence=load(base/'cameras.json')
    config=load(root/'settings.json')
    palette=class_colors(load(delivery/'ai'/'scene.json'))
    if config['source_sha256']!=sequence['source_sha256']:
        raise ValueError('Camera file is for a different source project.')
    assert config['resolution']==[3840,2160] and config['flight']==(key=='flight')
    assert sequence['fps']==FPS and len(sequence['frames'])==sequence['frame_count']
    clips=[]
    all_ready=True
    for take in sequence['shots']:
        frames=[f for f in sequence['frames'] if f['shot']==take['slug']]
        assert len(frames)==take['last']-take['first']+1
        if not validate_inputs(root,frames,['rgb','depth','normals','classes','objects']):
            if only_ready:
                all_ready=False
                continue
            raise ValueError('Missing source frame(s) for '+take['slug'])
        # Even on the long, unbroken flight use ONE transfer function for the
        # full 25 s when it is split into five AI-friendly pieces.
        limits=depth_limits([root/'depth'/f['filename'] for f in frames])
        for begin in range(0,len(frames),TAKE):
            entries=frames[begin:begin+TAKE]
            index=(entries[0]['frame']-sequence['frame_start'])//TAKE+1
            name=f"{index:02d}-{take['slug']}"
            clips.append(make_clip(root,base,sequence,palette,entries,name,limits,threads))
    if not all_ready:
        print('Available 5 s clips',len(clips),flush=True)
        return
    count=sequence['frame_count']
    assert len(clips)*TAKE==count
    title=NAMES[key]
    final={}
    for name in ('rgb-4K',*PROXIES):
        master=name=='rgb-4K'
        path=delivery/'video'/(title+'-4K.mp4') if master else base/(name+'-1080.mp4')
        result=join([p/(name+'.mp4') for p in clips],path,title+' · '+name,3840 if master else 1920,count)
        final[name]=dict(file=path.relative_to(delivery).as_posix(),**result)
        print('Joined',path.name,result['frames'],flush=True)
    write_json(base/'media.json',dict(videos=final,clips=[p.name for p in clips],recipe=RECIPE))


if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('production',type=Path)
    p.add_argument('delivery',type=Path)
    p.add_argument('sequence',choices=['main','flight'])
    p.add_argument('--ready',action='store_true',help='Build only fully rendered shots')
    p.add_argument('--threads',type=int,default=6)
    opt=p.parse_args()
    for tool in ('ffmpeg','ffprobe'):
        if not shutil.which(tool):
            p.error(tool+' must be on PATH')
    process(opt.production,opt.delivery,opt.sequence,opt.ready,opt.threads)
