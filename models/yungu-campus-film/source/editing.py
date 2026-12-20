"""Picture finishing shared by the FPV and snowfall edits.

Encode each take directly from 8-bit sRGB plates. The reel is assembled at
closed GOP boundaries. No picture stream is recompressed when adding music.
All timestamps and clip durations are counted in integer frames.
"""
from dataclasses import dataclass
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory
import json

import cv2
import numpy as np

from encode import CREDIT, checksum, ffmpeg, load, write_json
from soundtrack.master import CREDIT as MUSIC_CREDIT

SYNTHETIC='Independent 3D study of Westlake University. Synthetic weather and illustrative interiors.'
RECIPE='Yungu edit 1.2'


@dataclass(frozen=True)
class Raster:
    width: int
    height: int
    rate: int

    @property
    def shape(self):
        return self.height,self.width,3

    @property
    def size(self):
        return f'{self.width}x{self.height}'


def inspect(path,raster,frames,music=False):
    command=['ffprobe','-v','error','-of','json','-show_streams','-show_format',str(path)]
    info=json.loads(subprocess.check_output(command))
    streams=info['streams']
    video=[s for s in streams if s['codec_type']=='video']
    audio=[s for s in streams if s['codec_type']=='audio']
    if len(video)!=1 or len(audio)!=int(music):
        raise ValueError(f'Unexpected streams {path}')
    video=video[0]
    seconds=frames/raster.rate
    assert (video['width'],video['height'])==(raster.width,raster.height),path
    assert video['codec_name']=='h264' and video['pix_fmt']=='yuv420p',path
    assert int(video['nb_frames'])==frames and video['avg_frame_rate']==f'{raster.rate}/1',path
    assert abs(float(video['duration'])-seconds)<.0011 and float(video['start_time'])==0.,path
    assert video['color_range']=='tv' and video['color_space']=='bt709',path
    assert video['color_primaries']=='bt709' and video['color_transfer']=='bt709',path
    if music:
        a=audio[0]
        assert a['codec_name']=='aac' and a['sample_rate']=='48000' and a['channels']==2,path
        assert abs(float(a['duration'])-seconds)<.023 and abs(float(a['start_time']))<.001,path
    tags=info['format']['tags']
    assert 'OpenStreetMap' in tags.get('comment',''),path
    return dict(file=path.name,width=raster.width,height=raster.height,fps=raster.rate,
                seconds=seconds,frames=frames,music=music,bytes=path.stat().st_size,
                sha256=checksum(path),export=RECIPE)


def tags(title,raster,music=False):
    credit=' '.join([SYNTHETIC,CREDIT]+([MUSIC_CREDIT] if music else []))
    return ['-metadata','title='+title,'-metadata','comment='+credit,
            '-metadata','copyright='+CREDIT,'-video_track_timescale',str(raster.rate*1000),
            '-movflags','+faststart']


def checked_move(stage,path,raster,frames,music=False):
    probe=inspect(stage,raster,frames,music)
    stage.replace(path)
    probe['file']=path.name
    print('Ready',path.name,raster.size,frames,'frames',flush=True)
    return probe


def encode(path,raster,count,title,sequence,crf=15,threads=5,preset='slow'):
    path.parent.mkdir(exist_ok=True,parents=True)
    with TemporaryDirectory(dir=path.parent) as d:
        video=Path(d)/'work.mp4'
        args=ffmpeg()+['-f','rawvideo','-pix_fmt','bgr24','-s',raster.size,
            '-framerate',str(raster.rate),'-i','pipe:0','-an',
            '-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709:flags=accurate_rnd+full_chroma_int,format=yuv420p',
            '-c:v','libx264','-threads',str(threads),'-preset',preset,'-crf',str(crf),
            '-profile:v','high','-g',str(raster.rate*2),'-keyint_min',str(raster.rate),
            '-sc_threshold','0','-x264-params','open-gop=0:aq-mode=3:bframes=3',
            '-colorspace','bt709','-color_range','tv','-color_primaries','bt709','-color_trc','bt709',
            *tags(title,raster),str(video)]
        proc=subprocess.Popen(args,stdin=subprocess.PIPE)
        n=0
        try:
            for n,pixels in enumerate(sequence,1):
                if n>count or pixels.shape!=raster.shape or pixels.dtype!=np.uint8:
                    raise ValueError(f'Invalid image {n} in {path}')
                proc.stdin.write(memoryview(np.ascontiguousarray(pixels)).cast('B'))
        finally:
            proc.stdin.close()
            code=proc.wait()
        if code!=0 or n!=count:
            raise RuntimeError(f'Encoding failed at {n}/{count} frames in {path}')
        return checked_move(video,path,raster,count)


def concatenate(parts,path,title,raster,frames):
    path.parent.mkdir(exist_ok=True,parents=True)
    with TemporaryDirectory(dir=path.parent) as d:
        video=Path(d)/'work.mp4'
        listing=Path(d)/'reel.txt'
        lines=[]
        for source in parts:
            filename=str(source.resolve()).replace("'","'\\''")
            lines.append(f"file '{filename}'")
        listing.write_text('\n'.join(lines)+'\n','utf8')
        command=ffmpeg()+['-f','concat','-safe','0','-i',str(listing),'-map','0:v:0',
                          '-c:v','copy',*tags(title,raster),str(video)]
        subprocess.run(command,check=True)
        return checked_move(video,path,raster,frames)


def soundtrack(visual,sound,path,title,raster,frames,offset=0.,fade=False):
    path.parent.mkdir(exist_ok=True,parents=True)
    duration=frames/raster.rate
    start=round(offset*48000)
    end=start+round(duration*48000)
    audio=f'atrim=start_sample={start}:end_sample={end},asetpts=PTS-STARTPTS'
    if fade:
        audio+=f',afade=t=in:d=0.164,afade=t=out:st={duration-.436:.4f}:d=0.436'
    with TemporaryDirectory(dir=path.parent) as d:
        video=Path(d)/'work.mp4'
        command=ffmpeg()+['-i',str(visual),'-i',str(sound),'-map','0:v:0','-map','1:a:0',
            '-c:v','copy','-af',audio,'-c:a','aac','-ar','48000','-b:a','256k',
            *tags(title,raster,True),str(video)]
        subprocess.run(command,check=True)
        return checked_move(video,path,raster,frames,True)


def name(frame):
    return f'Yungu_{frame:04d}.png'


def matches_camera(report, shot):
    """Check the immutable shot property or a historical display-name receipt.

    Blender 4.5 stores at most 63 UTF-8 bytes for an object name. Two of the
    long Chinese camera labels fill it before the English slug is complete.
    For those legacy records require an exact name, including the full title.
    """
    slug = shot['shot']
    if report.get('shot') is not None:
        return report['shot'] == slug
    label = report['camera']
    if label.endswith(' | '+slug):
        return True
    if not shot.get('title') or not label[:2].isdigit():
        return False
    full = f"{label[:2]} · {shot['title']} | {slug}".encode('utf8')
    return len(full) > 63 and label == full[:63].decode('utf8', errors='ignore')


def check_plates(root,shot,raster,depth=False):
    config=root/'settings.json'
    if not config.exists():
        return False
    settings=load(config)
    assert settings['resolution']==[raster.width,raster.height],root
    assert bool(settings.get('rgb_z'))==depth,root
    for f in range(shot['first'],shot['last']+1):
        path=root/'receipts'/f'{f:04d}.json'
        if not path.exists():
            return False
        report=load(path)
        if not matches_camera(report, shot) or report['frame']!=f:
            raise ValueError(f'Bad camera on frame {f}')
        for key in (('rgb','depth') if depth else ('rgb',)):
            plate=root/key/name(f)
            if plate.stat().st_size!=report['bytes'][key]:
                raise IOError('Damaged plate '+str(plate))
    return True


def read_layer(root,layer,frame,raster):
    path=root/layer/name(frame)
    image=cv2.imread(str(path),cv2.IMREAD_UNCHANGED)
    shape,dtype=(raster.shape,np.uint8) if layer=='rgb' else (raster.shape[:2],np.uint16)
    if image is None or image.dtype!=dtype or image.shape!=shape:
        raise ValueError('Invalid plate '+str(path))
    return image


def saved(clip,record,raster,frames,parameters):
    if not clip.exists() or not record.exists():
        return None
    previous=load(record)
    if previous.get('parameters')!=parameters:
        raise RuntimeError('Changed settings for an existing cut. Use a new output directory.')
    checked=inspect(clip,raster,frames)
    if checked!=previous['video']:
        raise ValueError('Changed video '+str(clip))
    return previous


def write_record(path,parameters,video,**other):
    info={'parameters':parameters,'video':video,**other}
    write_json(path,info)
    return info
