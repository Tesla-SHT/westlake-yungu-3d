"""Background road lights derived from the street centrelines.

The circular pools on distant asphalt are texture-space lighting, packed into
the file. Close lights within the campus use real lamps and cast shadows.
"""
from math import cos,sin,atan2,pi
from random import Random

import bpy
import numpy as np
import shapely

from meshkit import WEB,Batch
from siteplan import OUTSIDE,WAYS,CAMPUS,CHANNEL,FOOTPRINT
from publicrealm import POSITIONS,STREETLIGHT
from surfaces import surface,node,shader,daylight_keys,rgb,scale_vec


def footprints(points):
    extent=2880.
    n=2048
    spread=n/extent
    a=np.zeros((n,n),np.float32)
    for x,y,w,gain in points:
        u=(x/extent+.5)*n-.5
        v=(y/extent+.5)*n-.5
        sigma=w*spread
        x0,x1=max(0,int(u-3*sigma)),min(n,int(u+3*sigma+1))
        y0,y1=max(0,int(v-3*sigma)),min(n,int(v+3*sigma+1))
        if x1<=x0 or y1<=y0:continue
        iy,ix=np.ogrid[y0:y1,x0:x1]
        patch=gain*np.exp(-.5*((iy-v)**2+(ix-u)**2)/(sigma*sigma))
        a[y0:y1,x0:x1]+=patch.astype(np.float32)
    image=bpy.data.images.new('District · asphalt lighting',n,n,alpha=False,float_buffer=False,is_data=True)
    pixels=np.ones((n,n,4),np.float32)
    pixels[:,:,:3]=np.clip(a[:,:,None],0.,1.)
    image.pixels.foreach_set(pixels.ravel())
    image.update()
    image.pack()
    image.filepath_raw='//textures/district-lights.png'
    tree,bs=shader('asphalt')
    pos=node(tree,'ShaderNodeNewGeometry',-1443,-788).outputs['Position']
    scaled=scale_vec(tree,pos,1./extent,-1252,-790)
    offset=node(tree,'ShaderNodeVectorMath',-1056,-801)
    offset.operation='ADD'
    offset.inputs[1].default_value=(.5,.5,0)
    tree.links.new(scaled,offset.inputs[0])
    sh=node(tree,'ShaderNodeTexImage',-832,-783,'Road luminance')
    sh.image=image
    sh.extension='CLIP'
    tree.links.new(offset.outputs[0],sh.inputs['Vector'])
    gold=scale_vec(tree,sh.outputs[0],(.479,.192,.059),-491,-780)
    tree.links.new(gold,bs.inputs['Emission Color'])
    daylight_keys(bs.inputs['Emission Strength'],0.,.827)


def build():
    if WEB:return
    from backdrop import DISTRICT
    surface('sodium','e1d0b7',.334,.162,('ffbd74',.044,10.64))
    b=Batch()
    rng=Random(2521)
    city=CAMPUS.buffer(12)
    shapely.prepare(city)
    points=[(x,y,4.32,.19 if abs(x)<430 and abs(y)<470 else .46)
        for x,y,z in POSITIONS[STREETLIGHT]]
    for wid,(line,w) in OUTSIDE.items():
        cls=WAYS[wid]['tags']['highway']
        if w<6.2 or line.length<16:continue
        freeway=cls.startswith('motorway')
        major=freeway or cls in ('primary','secondary','trunk')
        spacing=30.31 if major else 37.26
        for j,t in enumerate(np.arange(rng.uniform(4.,14.),line.length-2.,spacing)):
            a=line.interpolate(t)
            d=line.interpolate(t+.47)
            angle=atan2(d.y-a.y,d.x-a.x)+pi/2*(1 if j%2 else -1)
            x=a.x-cos(angle)*(w*.5+.154)
            y=a.y-sin(angle)*(w*.5+.154)
            if max(abs(x),abs(y))>1419 or shapely.contains_xy(city,x,y):continue
            if not freeway and (shapely.contains_xy(CHANNEL,x,y) or shapely.contains_xy(FOOTPRINT,x,y)):continue
            z=9.49 if freeway else .027
            h=z+(8.36 if major else 6.51)
            b.post('edge',x,y,z,h,.088,5,.057)
            b.box('charcoal',x+1.139*cos(angle),y+1.139*sin(angle),h,2.31,.154,.184,angle)
            u=x+2.19*cos(angle)
            v=y+2.19*sin(angle)
            b.box('sodium',u,v,h-.091,.973 if major else .821,.389,.192,angle)
            if major:
                b.box('sodium',u,v,h+.025,.397,.275,.075,angle)
            points.append((u,v,6.86 if major else 4.78,rng.uniform(.61,.96) if major else rng.uniform(.226,.543)))
    b.emit('District lighting | 周边路灯',DISTRICT,origin=(0,0,0),
           source='Estimated poles on OpenStreetMap road centerlines.')
    footprints(points)
