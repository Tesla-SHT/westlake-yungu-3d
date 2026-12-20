"""Develop the 20 photo prints and eight separate snow scenes.

Usage: python -m winter.cut <production> <delivery>
The horizontal movie is built without the portrait shots. Vertical images and
movies use their own cameras and their own particle fields, with no cropping.
"""
import argparse
from pathlib import Path
from tempfile import TemporaryDirectory

import cv2
from PIL import Image, PngImagePlugin

from encode import checksum, load, write_json
import editing as edit
from .cameras import PROJECT,FPS
from .look import develop
from .flakes import SnowField,compile_kernel

VERSION='Snowfall 1.0'
TITLE='雪落云谷 · 西湖大学云谷校区'
SCORE={'winter-spire':'Winter-Spire.wav','night-portal':'Warm-Light.wav'}


def title(view):
    return view.shot.title+' · 西湖大学云谷校区模拟雪景'


def raster(view,print_size=False):
    factor=1 if print_size else 2
    return edit.Raster(view.raster[0]//factor,view.raster[1]//factor,FPS)


def label(view,one=False):
    return {'shot':view.shot.slug,
            'first':view.middle if one else view.shot.start,
            'last':view.middle if one else view.shot.end}


def photo(source,view,field,dest):
    frame=view.middle
    size=raster(view,True)
    original=edit.read_layer(source,'rgb',frame,size)
    depth=edit.read_layer(source,'depth',frame,size)
    pixels,stats=develop(original,depth,view,frame,field,True)
    if stats['visible']<100:
        raise ValueError(f'Snow missing in frame {frame}')
    tags=PngImagePlugin.PngInfo()
    tags.add_itxt('Title',title(view))
    tags.add_itxt('Description','Simulated snow. Independent Blender reconstruction of the Yungu campus. '+edit.CREDIT)
    tags.add_itxt('Software','Blender Cycles + winter.look')
    tags.add_itxt('Source frame',str(frame))
    image=Image.fromarray(cv2.cvtColor(pixels,cv2.COLOR_BGR2RGB))
    with TemporaryDirectory(dir=dest.parent) as tmp:
        target=Path(tmp)/dest.name
        image.save(target,pnginfo=tags,compress_level=4)
        with Image.open(target) as check:
            assert check.size==view.raster and check.mode=='RGB'
            assert check.info['Title']==title(view)
            check.verify()
        target.replace(dest)
    print('Print',dest.name,stats,flush=True)
    return {'sha256':checksum(dest),'bytes':dest.stat().st_size,'snow':stats}


def print_set(production,folder,library,lights,expected,partial):
    shots=folder/'stills'
    shots.mkdir(exist_ok=True,parents=True)
    index=folder/'prints.json'
    previous=load(index) if index.exists() else {}
    if previous and (previous['look']!=VERSION or previous['scene_sha256']!=expected):
        raise RuntimeError('Use a different directory for a changed winter release.')
    saved={p['name']:p for p in previous.get('prints',[])}
    for i,view in enumerate(PROJECT,1):
        dest=shots/f'{i:02d}-{view.shot.slug}.png'
        if dest.name in saved and dest.is_file():
            if saved[dest.name]['sha256']!=checksum(dest):
                raise ValueError('Unexpected content in '+dest.name)
            continue
        source=production/'snow-prints'/('v' if view.portrait else 'h')
        if not edit.check_plates(source,label(view,True),raster(view,True),depth=True):
            if not partial:
                raise ValueError('Missing winter print '+dest.name)
            continue
        settings=load(source/'settings.json')
        assert settings['source_sha256']==expected
        field=SnowField(view,library,lights)
        receipt=photo(source,view,field,dest)
        saved[dest.name]=dict(name=dest.name,title=view.shot.title,frame=view.middle,
                             raster=view.raster,orientation='portrait' if view.portrait else 'landscape',
                             **receipt)
        write_json(index,dict(look=VERSION,scene_sha256=expected,credit=edit.CREDIT,
                               prints=[saved[n] for n in sorted(saved)]))
    print('Prints',len(saved),'/',len(PROJECT),flush=True)


def sequence(root,view,field,statistics):
    size=raster(view)
    for f in range(view.shot.start,view.shot.end+1):
        rgb=edit.read_layer(root,'rgb',f,size)
        depth=edit.read_layer(root,'depth',f,size)
        result,stats=develop(rgb,depth,view,f,field,False)
        assert stats['visible']>100,(f,stats)
        statistics.append(dict(frame=f,**stats))
        yield result


def movies(production,delivery,folder,library,lights,expected,partial,threads):
    silent=folder/'clean'
    standalone=folder/'shorts'
    parts=[]
    records=[]
    offset=0
    music=delivery/'score'
    for i,view in enumerate((x for x in PROJECT if not x.photo),1):
        source=production/('winter-portraits' if view.portrait else 'winter')
        size=raster(view)
        start=0 if view.portrait else offset
        if not view.portrait:
            offset+=view.duration
        if not edit.check_plates(source,label(view),size,depth=True):
            if not partial:
                raise ValueError('Missing snow movie '+view.shot.slug)
            continue
        settings=load(source/'settings.json')
        assert settings['source_sha256']==expected
        stem=f'{i:02d}-{view.shot.slug}'
        clean=silent/(stem+'.mp4')
        receipt=silent/(stem+'.json')
        spec=dict(shot=label(view),format=view.format,settings=settings,look=VERSION)
        status=edit.saved(clean,receipt,size,view.duration,spec)
        if not status:
            stats=[]
            field=SnowField(view,library,lights)
            print('Snow development',stem,flush=True)
            frames=sequence(source,view,field,stats)
            video=edit.encode(clean,size,view.duration,title(view),frames,crf=14.8,threads=threads)
            status=edit.write_record(receipt,spec,video,snow=stats)
        if not view.portrait:
            parts.append(clean)
        score=music/SCORE.get(view.shot.slug,'First-Snow.wav')
        release=standalone/clean.name
        record=edit.soundtrack(clean,score,release,title(view),size,view.duration,
                               offset=start/FPS,fade=not view.portrait)
        records.append(dict(title=view.shot.title,shot=view.shot.slug,
                            first=view.shot.start,last=view.shot.end,
                            clean=status['video'],movie=record))
    if not partial or len(records)==8:
        assert offset==42*FPS and len(parts)==6 and len(records)==8
        size=edit.Raster(1920,1080,FPS)
        reel=folder/'Snowfall-clean.mp4'
        clean=edit.concatenate(parts,reel,TITLE+' · 净画面',size,offset)
        movie=edit.soundtrack(reel,music/'First-Snow.wav',folder/'Snowfall.mp4',TITLE,size,offset)
        write_json(folder/'edit.json',dict(look=VERSION,master=movie,clean=clean,shots=records))


def run(source,delivery,library,only,partial,threads):
    folder=delivery/'winter'
    cameras=folder/'cameras'
    lights=load(cameras/'lights.json')
    book=load(cameras/'views.json')
    assert len(PROJECT)==len(book['views'])
    for v,entry in zip(PROJECT,book['views']):
        assert entry['shot']==v.shot.slug and entry['still']==v.middle
        assert abs(entry['lens_mm']-v.shot.lens)<.00001 and entry['reference_raster']==list(v.raster)
    expected=checksum(folder/'Yungu-Snow.blend')
    if only!='movies':
        print_set(source,folder,library,lights,expected,partial)
    if only!='prints':
        movies(source,delivery,folder,library,lights,expected,partial,threads)


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('production',type=Path)
    parser.add_argument('delivery',type=Path)
    parser.add_argument('--kernel',type=Path,help='A previously compiled splat.cpp library')
    parser.add_argument('--ready',action='store_true',help='Export complete takes only')
    parser.add_argument('--only',choices=['prints','movies'])
    parser.add_argument('--threads',type=int,default=5)
    a=parser.parse_args()
    with TemporaryDirectory() as work:
        kernel=a.kernel or compile_kernel(Path(work)/'snow.so')
        run(a.production,a.delivery,kernel,a.only,a.ready,a.threads)
