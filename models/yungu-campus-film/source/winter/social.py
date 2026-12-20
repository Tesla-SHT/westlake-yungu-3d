"""A matched daylight/snow cut and a vertical concert edit, with optional type.

The cameras move in 3-D. For locked shots the falling particles are exposed on
a fixed RGB/depth pair. Weather is integrated in camera space before cropping.
"""
from argparse import ArgumentParser
from dataclasses import replace
from functools import lru_cache
from pathlib import Path
from types import SimpleNamespace

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont, PngImagePlugin

import editing as edit
from encode import load, write_json
from .cameras import FPS, view_at
from .flakes import SnowField
from .look import grade, finish
from .loops import PeriodicSnow

WIDTH, HEIGHT = 1080, 1920
RASTER = edit.Raster(WIDTH, HEIGHT, FPS)
TITLE = '如果西湖大学下雪了'
TOTAL = 24 * FPS
SCORE = 'Snow-At-The-Gate.wav'
# Each entry is a source, first source frame, cut length and label.
CUT = [
    ('main', 121, 48, '南门 · 晴'),
    ('match', 169, 48, '南门 · 雪'),
    ('winter', 1, 48, '学术环'),
    ('winter-portraits', 505, 72, '白塔'),
    ('locked', 659, 72, '雪中小亭'),
    ('locked', 665, 48, '柱间'),
    ('locked', 1325, 48, '会堂亮灯'),
    ('locked', 1331, 48, '归途'),
    ('locked', 1328, 48, '雪色回环'),
    ('locked', 1242, 96, '门灯'),
]
assert sum(entry[2] for entry in CUT) == TOTAL


def gate_camera(destination):
    data = load(destination/'ai/main/cameras.json')
    frames = data['frames'][120:240]
    scale = HEIGHT/data['height']
    K = np.asarray(frames[0]['K'])
    assert all(record['shot']=='south-gate' and np.allclose(record['K'], K) for record in frames)
    camera = SimpleNamespace(start=121, end=240, lens=K[0,0]*scale*36./WIDTH,
        matrices=np.asarray([record['camera_to_world_blender'] for record in frames]))
    return SimpleNamespace(shot=camera, focus=21., raster=(WIDTH, HEIGHT), duration=120, density=1.27,
                           colour='morning', photo=False, principal_offset_y=K[1,2]*scale-HEIGHT*.5)


def centre(pixels, nearest=False):
    """Preserve the original image height and the optical centre at subpixel precision."""
    h,w = pixels.shape[:2]
    if (w,h)==(WIDTH,HEIGHT):
        return pixels
    if w*HEIGHT == h*WIDTH:
        return cv2.resize(pixels, (WIDTH,HEIGHT), interpolation=cv2.INTER_NEAREST_EXACT
                          if nearest else cv2.INTER_AREA)
    s = h/HEIGHT
    projection = np.array([[s,0,(w-1-s*(WIDTH-1))/2],[0,s,(s-1)/2]],dtype='f8')
    interpolation = cv2.INTER_NEAREST if nearest else cv2.INTER_LANCZOS4
    return cv2.warpAffine(pixels, projection, (WIDTH,HEIGHT),
                          flags=cv2.WARP_INVERSE_MAP|interpolation, borderMode=cv2.BORDER_REPLICATE)


def freeze(view):
    """Build a locked camera at the exact midpoint of an animated take."""
    if view.photo:
        return view
    p = view.shot.poses[view.middle-view.shot.start]
    keys = [(view.middle+d,*p) for d in (-1,1)]
    shot = replace(view.shot, keys=keys, smoothing=0.)
    return replace(view, shot=shot, duration=3,
                   format='portrait-photo' if view.portrait else 'photo')


def locked(production, view, length, kernel, lights):
    view = freeze(view)
    folder = production/'snow-prints'/('v' if view.portrait else 'h')
    size = edit.Raster(*view.raster, FPS)
    rgb = centre(edit.read_layer(folder,'rgb',view.middle,size))
    depth = centre(edit.read_layer(folder,'depth',view.middle,size), nearest=True)
    working = grade(rgb,view.colour=='blue',view.focus>244.)
    field = PeriodicSnow(view,kernel,lights)
    for offset in range(length):
        exposed = working.copy()
        t = field.view.shot.start + offset
        if view.portrait:
            stats = field.expose(exposed,depth,t,gain=1.08)
            visible = stats['visible']
        else:
            # Full-gate projection followed by an optical centre crop.
            w, h = view.raster
            flakes = field.project(t,w,h)
            flakes[:,0] -= w*.5
            flakes[:,[0,1,2,3,6,7]] *= HEIGHT/h
            flakes[:,0] += WIDTH*.5
            flakes = np.ascontiguousarray(flakes[(flakes[:,0]>-80)&(flakes[:,0]<WIDTH+80)])
            flakes[:,8] = np.minimum(.981, flakes[:,8]*1.08)
            visible = field.draw(exposed,depth,WIDTH,HEIGHT,flakes,len(flakes))
        if visible<35:
            raise ValueError(f'Missing precipitation at {view.middle} + {offset}')
        yield finish(exposed, view.middle, False)


def sequence(source, first, count, production, destination, library, lights):
    folder = production/source
    if source=='locked':
        yield from locked(production,view_at(first),count,library,lights)
        return
    if source=='main':
        for f in range(first,first+count):
            raw = edit.read_layer(folder,'rgb',f,edit.Raster(3840,2160,FPS))
            yield centre(raw)
        return
    view = gate_camera(destination) if source=='match' else view_at(first)
    field = SnowField(view, library,lights)
    size = edit.Raster(1920,1080,FPS) if source=='winter' else RASTER
    for f in range(first,first+count):
        rgb = edit.read_layer(folder,'rgb',f,size)
        depth = edit.read_layer(folder,'depth',f,size)
        plate = grade(rgb,view.colour=='blue',view.focus>244.)
        visible = field.expose(plate,depth,f,gain=1.08)
        if visible['visible']<35:
            raise ValueError(f'Missing precipitation at {f}')
        yield centre(finish(plate,f,False))


def picture(production, destination, library, cache, preview=False):
    cache.mkdir(exist_ok=True,parents=True)
    lights = load(destination/'winter/cameras/lights.json')
    for index,(source, first, count, label) in enumerate(CUT):
        paths = [cache/f'{source}-{first:04d}-{n:03d}.png' for n in range(count)]
        if preview:
            paths = paths[:1]
        print('Reel',index+1,label,len(paths),flush=True)
        if not all(p.is_file() for p in paths):
            frames = sequence(source,first,len(paths),production,destination,library,lights)
            for path, image in zip(paths,frames):
                tmp = path.with_suffix('.work.png')
                assert cv2.imwrite(str(tmp),image,[cv2.IMWRITE_PNG_COMPRESSION,1])
                tmp.replace(path)
        for path in paths:
            yield path


@lru_cache(maxsize=16)
def lettering(family, size, weight):
    return ImageFont.truetype(f'/usr/share/fonts/opentype/noto/Noto{family}CJK-{weight}.ttc',
                              size=size, index=2)


def line(canvas, words, y, size, track, ink, family='Serif', weight='Regular'):
    font = lettering(family,size,weight)
    draw = ImageDraw.Draw(canvas)
    length = sum(font.getlength(a) for a in words)+track*(len(words)-1)
    x = (WIDTH-length)/2.
    for a in words:
        draw.text((round(x),y),a,font=font,fill=ink,anchor='lm')
        x += font.getlength(a)+track


@lru_cache(maxsize=8)
def type_plate(key):
    layer = Image.new('RGBA',(WIDTH,HEIGHT))
    if key in ['day','snow']:
        line(layer,'如果西湖大学',311,76,12,'#1d3342',weight='Bold')
        if key=='snow':
            line(layer,'下雪了',470,140,22,'#132e41',weight='Bold')
        line(layer,'三维重建  ·  模拟降雪',639,30,5,'#273f51',family='Sans')
    elif key=='closing':
        line(layer,'西湖大学',447,82,18,'#fff9ea',weight='Bold')
        line(layer,'云谷校区  ·  模拟雪景',551,32,6,'#fffcf4',family='Sans')
    elif key in ['cover','cover-day']:
        ink = '#fff9ec' if key=='cover' else '#1b3549'
        line(layer,'如果西湖大学',333,102,10,ink,weight='Bold')
        line(layer,'下雪了',521,155,23,ink,weight='Bold')
        line(layer,'云谷校区  ·  三维模拟',680,34,5,ink,family='Sans')
    else:
        raise ValueError(key)
    x1,y1,x2,y2 = layer.getbbox()
    tile = np.asarray(layer)[y1:y2,x1:x2]
    return np.s_[y1:y2,x1:x2], tile[:,:,2::-1].astype('f4'), tile[:,:,3:].astype('f4')/255.


def print_title(image,key,opacity=1.):
    box,colour,alpha = type_plate(key)
    a = alpha*opacity
    result = image.copy()
    result[box] = np.uint8(image[box]*(1-a) + colour*a + .5)
    return result


def typeset(image, n):
    if n<48:
        return print_title(image,'day')
    if n<96:
        return print_title(image,'snow',min(1.,(96-n)/6.))
    if n>=480:
        return print_title(image,'closing',min(1.,max(0.,(n-486)/13.),(575-n)/9.))
    return image


def cover(image, stem, day):
    tag = PngImagePlugin.PngInfo()
    tag.add_itxt('Title',TITLE+' · 三维模拟')
    tag.add_itxt('Description',edit.CREDIT)
    for ratio, height in [('9x16',1920), ('3x4',1440)]:
        final = Image.fromarray(cv2.cvtColor(print_title(image,'cover-day' if day else 'cover'),
                                              cv2.COLOR_BGR2RGB))
        if height==1440:
            final = final.crop((0,161,WIDTH,161+height))
        final.save(stem.with_name(stem.name+'-'+ratio+'.png'),pnginfo=tag,compress_level=5)


def assemble(production, dest, library, cache, threads, sample=False, output=None):
    folder = output if output else dest/'social'
    folder.mkdir(exist_ok=True,parents=True)
    sources = list(picture(production,dest,library,cache,preview=sample))
    moments=[]
    total=0
    for key, first, length, label in CUT:
        moments.append(dict(first=total,seconds=total/FPS,title=label,source=key,frame=first,length=length))
        total+=length
    if sample:
        for i,picture_path in enumerate(sources):
            image = cv2.imread(str(picture_path))
            cv2.imwrite(str(folder/f'view-{i}.jpg'),typeset(image,moments[i]['first']+24))
        cover(cv2.imread(str(sources[1])),folder/'Gate',True)
        cover(cv2.imread(str(sources[-1])),folder/'Lights',False)
        return
    assert len(sources)==TOTAL
    cover(cv2.imread(str(sources[72])),folder/'Gate',True)
    cover(cv2.imread(str(sources[502])),folder/'Lights',False)
    tracks=[]
    for with_titles, slug in [(True,'First-Snow'),(False,'First-Snow-clean')]:
        def frames():
            for n,source in enumerate(sources):
                frame = cv2.imread(str(source))
                if with_titles:
                    frame=typeset(frame,n)
                yield frame
        from tempfile import TemporaryDirectory
        with TemporaryDirectory(dir=cache) as tmp:
            silent = Path(tmp)/'silent.mp4'
            edit.encode(silent,RASTER,TOTAL,TITLE,frames(),crf=14,threads=threads,preset='medium')
            master=edit.soundtrack(silent,dest/'score'/SCORE,folder/(slug+'.mp4'),TITLE,RASTER,TOTAL)
        tracks.append(master)
    write_json(folder/'timeline.json',dict(title=TITLE,tracks=tracks,score=SCORE,
                fps=FPS,frames=TOTAL,origin=0,edits=moments,credit=edit.CREDIT))


if __name__=='__main__':
    cli=ArgumentParser(description=__doc__)
    cli.add_argument('production',type=Path)
    cli.add_argument('delivery',type=Path)
    cli.add_argument('--kernel',type=Path,required=True)
    cli.add_argument('--cache',type=Path,required=True)
    cli.add_argument('--threads',type=int,default=5)
    cli.add_argument('--sample',action='store_true')
    cli.add_argument('--output',type=Path)
    args=cli.parse_args()
    assemble(args.production,args.delivery,args.kernel,args.cache,args.threads,args.sample,args.output)
