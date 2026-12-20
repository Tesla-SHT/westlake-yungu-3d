"""Edit the separately packed FPV plates without the reference film.

Input is 25 fps, zero-based, with an authored 176-frame graphic finish.
The uncaptioned clean version contains all 7,584 uncropped picture frames.
"""
import argparse
import csv
from functools import lru_cache
from pathlib import Path
from tempfile import TemporaryDirectory

import cv2
import numpy as np
from PIL import Image,ImageDraw,ImageFont
from scipy.interpolate import PchipInterpolator

from boards import FONT, font
from encode import load, write_json
import editing as edit
from .trajectory import RATE, INDOOR_START, DUSK_START, TITLES, END

SIZE=edit.Raster(1920,1080,RATE)
PAPER=(244,247,247)  # BGR
FIRST_FADE=TITLES-28
TITLE='掠过云谷 · 西湖大学云谷校区'
VERSION='FPV picture 1.1'


def timecode(frame):
    t=frame*1000//RATE
    minutes,ms=divmod(t,60000)
    return f'{minutes//60:02d}:{minutes%60:02d}:{ms//1000:02d},{ms%1000:03d}'


def manifest(directory):
    sources=[directory/'outdoor',directory/'studio']
    info=load(sources[0]/'shots.json')
    info['shots'].extend(load(sources[1]/'shots.json')['shots'])
    shots=info['shots']=sorted(info['shots'],key=lambda s:s['first'])
    info['end_card']=dict(first=TITLES,last=END-1,frames=END-TITLES,fade_start=FIRST_FADE)
    info['clean_frames']=TITLES
    info['edit_frames']=END
    info['attribution']=edit.CREDIT
    positions={}
    header=None
    for origin in sources:
        with (origin/'poses.csv').open(encoding='utf8') as source:
            reader=csv.reader(source)
            keys=next(reader)
            if header and header!=keys:
                raise ValueError('Mismatched camera formats')
            header=keys
            for row in reader:
                key=int(row[0])
                assert key not in positions
                positions[key]=row
    assert len(positions)==TITLES
    captions=[]
    frame=0
    for i,s in enumerate(shots,1):
        assert s['first']==frame and s['last']-frame+1==s['frames']
        frame=s['last']+1
        for f in range(s['first'],frame):
            assert positions[f][1:3]==[s['shot'],s['stage']]
        s['source']='studio' if s['stage']=='studio' else 'fpv-day' if s['first']<INDOOR_START else 'fpv-night'
        s['clip']=f"{i:02d}-{s['shot']}"
        name=s['title']+('（重建布景）' if s['stage']=='studio' else '')
        cue_end=min(frame,s['first']+4*RATE)
        captions.extend([str(i),timecode(s['first'])+' --> '+timecode(cue_end),name,''])
    assert frame==TITLES and len(shots)==37
    with (directory/'poses.csv').open('w',newline='',encoding='utf8') as target:
        out=csv.writer(target)
        out.writerow(header)
        out.writerows(positions[f] for f in range(TITLES))
    write_json(directory/'shots.json',info)
    (directory/'locations.zh.srt').write_text('\n'.join(captions)+'\n','utf8')
    return info


def smooth(value):
    x=max(0.,min(1.,value))
    return x*x*(3.-2.*x)


@lru_cache(maxsize=3)
def curve(kind):
    x=[0.,15.,43.,88.,138.,184.,219.,244.,255.]
    y={'fpv-day':[4.,14.,39.,83.,139.,189.,222.,243.,251.],
       'studio':[3.,14.,41.,85.,139.,187.,221.,243.,251.],
       'fpv-night':[4.,15.,43.,88.,145.,194.,227.,246.,253.]}[kind]
    gradient=PchipInterpolator(x,y)(np.arange(256))
    shadows={'fpv-day':(2.74,1.84,-.71),'studio':(1.64,1.15,-.81),'fpv-night':(2.,.55,.327)}
    highlights={'fpv-day':(-1.36,.374,1.726),'studio':(-.76,.16,1.13),'fpv-night':(-1.452,.478,1.972)}
    table=[]
    ratio=np.linspace(0.,1.,256)
    for low,high in zip(shadows[kind],highlights[kind]):
        table.append(gradient+(1.-ratio)**1.3*low+ratio**1.4*high)
    return np.clip(np.stack(table,axis=1)+.5,0.,255.).astype('u1')[None]


@lru_cache(maxsize=1)
def corners():
    y,x=np.linspace(-1.,1.,1080,dtype='f4')[:,None],np.linspace(-1.,1.,1920,dtype='f4')[None]
    r=.515*(x*x+y*y)
    return 1.-r*(.018+.028*r)


def finish(frame,kind):
    """Camera-wide tone response. It never auto-adjusts on individual frames."""
    if frame.shape!=SIZE.shape:
        raise ValueError(frame.shape)
    picture=cv2.LUT(frame,curve(kind))
    luminance=cv2.cvtColor(picture,cv2.COLOR_BGR2GRAY)
    local=cv2.GaussianBlur(luminance,(7,7),1.298)
    neutral=luminance.astype('f4')
    sharpen=.142*(neutral-local)
    if kind=='fpv-day':
        green=cv2.subtract(picture[:,:,1],cv2.max(picture[:,:,0],picture[:,:,2]))
        chroma=.963-.194*np.minimum(1.,green.astype('f4')*.027)
    else:
        chroma=.956 if kind=='studio' else .948
    window=corners()
    base=neutral+sharpen
    for channel in range(3):
        value=(base+chroma*(picture[:,:,channel]-neutral))*window
        picture[:,:,channel]=cv2.convertScaleAbs(np.maximum(0.,value))
    return picture


def track(draw,text,cx,cy,face,space,colour):
    widths=[draw.textlength(i,font=face) for i in text]
    x=cx-(sum(widths)+(len(widths)-1)*space)*.5
    for letter,width in zip(text,widths):
        draw.text((x,cy),letter,fill=colour,font=face,anchor='lm')
        x+=width+space


@lru_cache(maxsize=1)
def typography():
    scale=2
    image=Image.new('RGB',(1920*scale,1080*scale),PAPER[::-1])
    d=ImageDraw.Draw(image)
    path=FONT.with_name('NotoSerifCJK-Regular.ttc')
    serif=ImageFont.truetype(str(path),156,index=2) if path.exists() else font(156)
    track(d,'西湖大学  ·  云谷校区',1920,1028,serif,14,'#142f42')
    track(d,'WESTLAKE UNIVERSITY    /    YUNGU CAMPUS',1920,1210,font(42),7,'#465e6b')
    track(d,'独立三维重建   ·   室内场景为艺术演绎',1920,1421,font(41),4,'#5d7079')
    d.text((1920,2000),'© OpenStreetMap contributors   ·   openstreetmap.org/copyright     /     Contains modified Copernicus Sentinel data 2026',
           fill='#697b80',font=font(34),anchor='mm')
    image=image.resize((1920,1080),Image.Resampling.LANCZOS)
    return np.array(image)[:,:,::-1].copy()


def trace(p,draw,points,colour,width,begin,span):
    xy=np.asarray(points,dtype='f8')
    distances=np.concatenate(([0.],np.cumsum(np.linalg.norm(np.diff(xy,axis=0),axis=1))))
    stop=distances[-1]*smooth((p-begin)/span)
    if stop<=0.:
        return
    end=np.searchsorted(distances,stop,side='left')
    tail=np.array([np.interp(stop,distances,x) for x in xy.T])
    path=np.vstack([xy[:end],tail])
    draw.line([tuple(c) for c in np.rint(path*4.).astype(int)],fill=colour,width=width,joint='curve')


@lru_cache(maxsize=64)
def seal(progress):
    """An original line sketch of the ring, spire and circular auditorium."""
    image=Image.new('RGB',(296*4,180*4),PAPER[::-1])
    draw=ImageDraw.Draw(image)
    blue='#25475c'
    copper='#b47747'
    def arc(x,y,w,h,a,b):
        t=np.radians(np.linspace(a,b,200))
        return np.column_stack((x+w*np.cos(t),y+h*np.sin(t)))
    def line(pts,colour,width,start,duration):
        trace(progress,draw,pts,colour,width,start,duration)
    line(arc(143,118,100,27,351,452),blue,11,.02,.256)
    line(arc(143,118,100,27,485,621),blue,11,.19,.424)
    line(arc(143,124,100,27,532,486),blue,7,.287,.207)
    line(arc(143,124,100,27,451,361),blue,7,.079,.29)
    line(arc(143,118,80,20,622,509),blue,8,.417,.348)
    line([(120,107),(121,59),(125,30),(131,16),(132,54),(132,110)],copper,10,.314,.488)
    line([(121,59),(132,56)],copper,9,.67,.189)
    line(arc(170,102,35,9,0,-360),blue,10,.52,.329)
    for x in (136,143,151,160,169,178,187,195,203):
        h=np.sqrt(max(0.,1.-((x-170.)/35.)**2))
        line([(x,102+9*h),(x,119+9*h)],blue,6,.586+(x-136)*.002,.202)
    line(arc(170,119,35,9,180,0),blue,9,.716,.284)
    return np.array(image.resize((296,180),Image.Resampling.LANCZOS))[:,:,::-1].copy()


def end_card(frame):
    offset=frame-TITLES
    assert 0<=offset<END-TITLES
    amount=smooth((offset-27.)/31.)
    ink=typography()
    result=cv2.addWeighted(ink,amount,np.full_like(ink,PAPER),1.-amount,0.)
    result[257:437,812:1108]=seal(round(max(0.,min(1.,(offset-5)/55)),4))
    return result


def reel(path,shot,card=False):
    for n in range(shot['first'],shot['last']+1):
        frame=finish(edit.read_layer(path,'rgb',n,SIZE),shot['source'])
        if card and n>=FIRST_FADE:
            amount=smooth((n-FIRST_FADE)/(TITLES-1-FIRST_FADE))
            frame=cv2.addWeighted(frame,1.-amount,np.full_like(frame,PAPER),amount,0.)
        yield frame
    if card:
        for f in range(TITLES,END):
            yield end_card(f)


# Picked for readable silhouettes and landmarks, avoiding frames at a cut.
KEY_FRAMES=(96,193,556,800,899,1008,1090,1203,1742,1818,1861,1890,2389,3006,3432,3811,
            4015,4118,4186,4240,4330,4430,4525,4680,4783,5400,5558,5990,6135,6378,6580,
            6668,6858,7030,7121,7264,7470)


def frames(production,directory,shots):
    """Still index of the final, graded plates, useful as image references."""
    dest=directory/'frames'
    dest.mkdir(exist_ok=True)
    catalogue=[]
    for shot,frame in zip(shots,KEY_FRAMES,strict=True):
        assert shot['first']<=frame<=shot['last']
        target=dest/(shot['clip']+'.jpg')
        pixels=finish(edit.read_layer(production/shot['source'],'rgb',frame,SIZE),shot['source'])
        assert cv2.imwrite(str(target),pixels,[cv2.IMWRITE_JPEG_QUALITY,96])
        catalogue.append(dict(file=target.name,frame=frame,shot=shot['shot'],title=shot['title']))
    for f,tag,source in [(0,'approach','fpv-day'),(7550,'night','fpv-night'),(7700,'title',None)]:
        pixels=end_card(f) if source is None else finish(edit.read_layer(production/source,'rgb',f,SIZE),source)
        assert cv2.imwrite(str(dest/(tag+'.jpg')),pixels,[cv2.IMWRITE_JPEG_QUALITY,97])
    write_json(dest/'index.json',dict(rate=RATE,frames=catalogue,credit=edit.CREDIT))


def process(production,delivery,partial=False,threads=5):
    directory=delivery/'FPV'
    timeline=manifest(directory)
    parts=[]
    clips=directory/'clips'
    records=[]
    for shot in timeline['shots']:
        source=production/shot['source']
        if not edit.check_plates(source,shot,SIZE):
            if not partial:
                raise ValueError('Missing frames in '+shot['clip'])
            continue
        stem=clips/shot['clip']
        clip,receipt=stem.with_suffix('.mp4'),stem.with_suffix('.json')
        settings=load(source/'settings.json')
        master=directory/('Yungu-Studio.blend' if shot['source']=='studio' else 'Westlake-FPV.blend')
        if settings['source_sha256']!=master_hash(master):
            raise ValueError('Source mismatch with packaged scene')
        options=dict(settings=settings,shot=shot,look=VERSION)
        record=edit.saved(clip,receipt,SIZE,shot['frames'],options)
        if not record:
            print('Grading',shot['clip'],flush=True)
            video=edit.encode(clip,SIZE,shot['frames'],shot['title'],reel(source,shot),threads=threads)
            record=edit.write_record(receipt,options,video)
        parts.append(clip)
        records.append(record['video'])
    if partial:
        print('Verified takes',len(parts),flush=True)
        return
    assert len(parts)==len(timeline['shots'])
    frames(production,directory,timeline['shots'])
    clean=edit.concatenate(parts,directory/'Yungu-FPV-clean.mp4',TITLE+' · 净画面',SIZE,TITLES)
    shot=timeline['shots'][-1]
    assert shot['last']==TITLES-1
    final=END-shot['first']
    edit.encode(directory/'credits.mp4',SIZE,END-TITLES,'云谷 · 片尾',
                (end_card(t) for t in range(TITLES,END)),crf=13,threads=threads)
    with TemporaryDirectory(dir=directory) as temp:
        ending=Path(temp)/'card.mp4'
        edit.encode(ending,SIZE,final,TITLE,reel(production/shot['source'],shot,True),threads=threads)
        silent=Path(temp)/'reel.mp4'
        edit.concatenate(parts[:-1]+[ending],silent,TITLE,SIZE,END)
        master=edit.soundtrack(silent,delivery/'score'/'Above-Yungu.wav',
                               directory/'Yungu-FPV.mp4',TITLE,SIZE,END)
    write_json(directory/'edit.json',dict(graded=VERSION,master=master,clean=clean,clips=records))


@lru_cache(maxsize=2)
def master_hash(path):
    return edit.checksum(path)


if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('production',type=Path)
    p.add_argument('delivery',type=Path)
    p.add_argument('--ready',action='store_true')
    p.add_argument('--threads',type=int,default=5)
    args=p.parse_args()
    process(args.production,args.delivery,args.ready,args.threads)
