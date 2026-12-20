"""Develop the snow plates in a display-referred working space, after AgX.

Each take uses one fixed transform. No frame-by-frame exposure fitting.
"""
from pathlib import Path
from functools import lru_cache
from argparse import ArgumentParser
import json

import cv2
import numpy as np
from scipy.interpolate import PchipInterpolator

from .cameras import view_at
from .flakes import SnowField


@lru_cache(maxsize=4)
def grade_curve(blue,wide):
    if blue:
        x=[0.,19.,47.,93.,151.,192.,224.,255.]
        v=[4.,16.,38.,79.,142.,201.,237.,253.]
    else:
        x=[0.,27.,68.,108.,158.,198.,222.,255.]
        v=[4.,21.,53.,87.,143.,201.,234.,253.]
    if wide and not blue:
        v=[4.,16.,42.,74.,134.,204.,233.,254.]
    neutral=PchipInterpolator(x,v)(np.arange(256))
    t=np.arange(256)/255.
    curve=[]
    # Preserve ivory whites in the lights. A small cyan bias in the shadows
    # separates dark glass and trees from the warm stone and copper signs.
    for i,(low,high) in enumerate([(3.17,2.6),(2.24,.08),(-1.81,-1.74)]):
        k=(1.-t)**.83*low+t**1.3*high
        if blue:
            k=[-1.3,.862,1.312][i]+low*(1.-t)*.74
        curve.append(np.clip((neutral+k)/255.,0.,1.)**2.2)
    return np.ascontiguousarray(np.stack(curve,axis=-1)[None],dtype='f4')


@lru_cache(maxsize=2)
def falloff(w,h):
    y=np.linspace(-1,1,h,dtype='f4')[:,None]
    x=np.linspace(-1,1,w,dtype='f4')[None,:]
    r=(.542*(x*x+y*y))
    return (1.-.081*r-.056*r*r).astype('f4')


def grade(image,blue,wide):
    curve=grade_curve(blue,wide)
    plate=cv2.LUT(image,curve)
    h,w=image.shape[:2]
    luma=cv2.cvtColor(plate,cv2.COLOR_BGR2GRAY)
    if blue:
        sat=.943
        bloom=.187
        peak=.614
    else:
        sat=1.078
        bloom=.077
        peak=.737
    for j in range(3):
        plate[:,:,j]=sat*plate[:,:,j]+(1.-sat)*luma
    # Selective optical diffusion. Work at a coarse pyramid level so the
    # bloom radius stays constant in angular units across the three sizes.
    thumb=cv2.resize(plate,(max(1,w//5),max(1,h//5)),interpolation=cv2.INTER_AREA)
    primary=np.max(thumb,axis=-1)
    key=np.clip((primary-peak)/(1.-peak),0.,1.)
    hot=thumb*key[:,:,None]
    haze=cv2.GaussianBlur(hot,(0,0),max(w,h)*.00236)
    haze+=cv2.GaussianBlur(hot,(0,0),max(w,h)*.00634)*.478
    glow=cv2.resize(haze,(w,h),interpolation=cv2.INTER_LINEAR)
    plate+=bloom*glow*(1.-plate)
    enhance=cv2.GaussianBlur(luma,(0,0),max(.77,max(h,w)*.00067))
    edge=(luma-enhance)*(.198 if not wide else .297)
    plate+=edge[:,:,None]
    return np.ascontiguousarray(np.clip(plate,0.,1.),dtype='f4')


def finish(plate,frame,is_still):
    h,w=plate.shape[:2]
    plate*=falloff(w,h)[:,:,None]
    # A low-amplitude monochrome dither keeps large areas of twilight sky
    # clean after video compression. Apply only at the end of development.
    np.clip(plate,0.,1.,out=plate)
    np.power(plate,1./2.2,out=plate)
    plate*=255.
    rng=np.random.default_rng(8246+frame)
    plate+=rng.standard_normal((h,w),dtype='f4')[:,:,None]*(.862 if is_still else .394)
    return np.clip(plate+.5,0.,255.).astype('u1')


def develop(data,depth,view,frame,field,is_still,gain=1.):
    plate=grade(data,view.colour=='blue',view.focus>244.)
    status=field.expose(plate,depth,frame,gain=gain)
    target=finish(plate,frame,is_still)
    return target,status


def save_frames(source,output,frames,library,lights,gain=1.,still=True):
    output.mkdir(exist_ok=True,parents=True)
    active=None
    for t in frames:
        view=view_at(t)
        if active is not view:
            field=SnowField(view,library,lights)
            active=view
        name=f'Yungu_{t:04d}.png'
        base=cv2.imread(str(source/'rgb'/name))
        depth=cv2.imread(str(source/'depth'/name),cv2.IMREAD_UNCHANGED)
        if base is None or depth is None:
            raise FileNotFoundError(source/name)
        target,meta=develop(base,depth,view,t,field,still,gain)
        assert cv2.imwrite(str(output/name),target,[cv2.IMWRITE_PNG_COMPRESSION,3])
        print(t,view.shot.title,meta,flush=True)


if __name__=='__main__':
    parser=ArgumentParser()
    parser.add_argument('source',type=Path)
    parser.add_argument('output',type=Path)
    parser.add_argument('library',type=Path)
    parser.add_argument('lights',type=Path)
    parser.add_argument('frames',nargs='+',type=int)
    parser.add_argument('--gain',type=float,default=1.)
    parser.add_argument('--movie',action='store_true')
    a=parser.parse_args()
    lights=json.loads(a.lights.read_text())
    save_frames(a.source,a.output,a.frames,a.library,lights,a.gain,not a.movie)
