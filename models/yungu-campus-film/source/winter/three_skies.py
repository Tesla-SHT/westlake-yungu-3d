"""A vertical three-screen film of five camera moves through the same sky domes.

Every ray is generated in campus coordinates by a pinhole camera. The rig turns
at a fixed nodal point for each location. The middle panel uses the winter
range pass to integrate new, moving crystals in three dimensions. No captured
real-world video is used.
"""
from argparse import ArgumentParser
from pathlib import Path
from types import SimpleNamespace
import math

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

from boards import FONT, font
from encode import checksum,load,write_json
import editing as edit
from reframe import orientation,NEAR,FAR
from .flakes import SnowField
from .look import develop

RATE=24
SPAN=120
W,H=1080,640
MASTER=edit.Raster(W,H*3,RATE)
SCORE='Three-Skies.wav'
TITLE='同一处云谷，三种光景'
LIGHT=('day','snow','dusk')
# Limits are bearings (clockwise from north), elevation pairs, fixed vertical
# field of view and a focus distance. Each 5 s turn covers two musical bars.
CHAPTERS=[
    ('gate','南门广场',(-1.5,1.5),(8.9,2.4),50.,38.),
    ('water','水环与交流中心',(83.,104.),(3.2,7.8),46.,65.),
    ('beacon','标志塔',(0.,3.8),(11.1,17.8),41.,205.),
    ('hall','学术会堂',(52.,40.),(6.5,2.7),39.,67.),
    ('overview','校园全景',(-62.,-51.),(-30.1,-22.),38.,350.)
]


class Turn:
    def __init__(self,root,entry,index,kernel):
        key,title,heading,pitch,angle,focus=entry
        self.key=key
        self.title=title
        self.index=index
        self.start=index*SPAN
        self.lens=H/(2*math.tan(math.radians(angle)/2))
        self.colours=[]
        centre=None
        for light in LIGHT:
            filename=root/light/key
            record=load(filename.with_suffix('.json'))
            if centre is None:
                centre=record['centre']
            assert centre==record['centre']
            src=filename.with_suffix('.png')
            assert record['image']==checksum(src)
            plate=cv2.imread(str(src),cv2.IMREAD_COLOR)
            assert plate.shape==(2880,5760,3)
            self.colours.append(plate)
            if light=='snow':
                z=filename.with_name(key+'-z.png')
                assert record['depth']==checksum(z)
                self.depth=cv2.imread(str(z),cv2.IMREAD_UNCHANGED)
        self.u=(np.arange(W,dtype='f4')[None,:]+.5-W*.5)/self.lens
        self.v=(H*.5-np.arange(H,dtype='f4')[:,None]-.5)/self.lens
        self.length=np.sqrt(self.u*self.u+self.v*self.v+1.)
        self.matrices=np.tile(np.eye(4),(SPAN,1,1))
        self.matrices[:,:3,3]=centre
        for frame in range(SPAN):
            t=frame/(SPAN-1)
            t=.55*t+.45*t*t*(3.-2.*t)
            a=heading[0]+(heading[1]-heading[0])*t
            b=pitch[0]+(pitch[1]-pitch[0])*t
            self.matrices[frame,:3,:3]=orientation(a,b)
        shot=SimpleNamespace(matrices=self.matrices,start=self.start,end=self.start+SPAN-1,
                             lens=36.*self.lens/W,slug=key)
        self.view=SimpleNamespace(raster=(W,H),colour='day',duration=SPAN,density=1.18,
                                  focus=focus,shot=shot,photo=False)
        self.field=SnowField(self.view,kernel)
        self.min_flakes=1000000000

    def panels(self,j):
        R=self.matrices[j,:3,:3].astype('f4')
        east,north,up=(self.u*x+self.v*y-z for x,y,z in R)
        u=(.5+np.arctan2(east,north)/(2*np.pi))*5760.-.5
        v=(.5-np.arcsin(np.clip(up/self.length,-1.,1.))/np.pi)*2880.-.5
        uv=cv2.convertMaps(u,v,cv2.CV_16SC2)
        rgb=[cv2.remap(p,*uv,cv2.INTER_CUBIC,borderMode=cv2.BORDER_WRAP) for p in self.colours]
        raw=cv2.remap(self.depth,u,v,cv2.INTER_NEAREST,borderMode=cv2.BORDER_WRAP)
        optical=(FAR-raw.astype('f4')*((FAR-NEAR)/65535.))/self.length
        norm=np.clip(np.rint((FAR-optical)*(65535./(FAR-NEAR))),1.,65535.)
        z=np.where(raw>0,norm,0).astype('u2')
        rgb[1],stats=develop(rgb[1],z,self.view,self.start+j,self.field,False,1.081)
        self.min_flakes=min(self.min_flakes,stats['visible'])
        return rgb

    def frame(self,j):
        result=np.concatenate(self.panels(j),axis=0)
        # A hairline keeps dark rooflines from reading as the next panel.
        for edge in (H,2*H):
            result[edge-1:edge+1]=[226,231,233]
        return result

    def metadata(self):
        return dict(first=self.start,length=SPAN,seconds=self.start/RATE,
                    title=self.title,slug=self.key,minimum_visible_snow=self.min_flakes,
                    K=[[self.lens,0,W*.5],[0,self.lens,H*.5],[0,0,1]],
                    camera_to_world_blender=np.round(self.matrices,8).tolist())


def cover(image,dest):
    """Portrait cover, with all three colour states kept in the safe crop."""
    page=Image.fromarray(image[:,:,::-1].copy())
    paper=Image.new('RGB',(1080,1440),'#0d1622')
    for n in range(3):
        source=page.crop((0,n*H+80,1080,n*H+560))
        paper.paste(source,(0,n*480))
    draw=ImageDraw.Draw(paper,'RGBA')
    path=FONT.with_name('NotoSerifCJK-Regular.ttc')
    face=ImageFont.truetype(str(path),100,index=2) if path.exists() else font(100)
    for n,title in enumerate(['晴','雪','暮']):
        y=n*480
        for x in range(323):
            draw.line((x,y,x,y+479),fill=(14,23,37,round(182*(1-x/323.)**1.22)))
        draw.text((108,y+216),title,font=face,fill='#fffaf1',anchor='mm')
        draw.line((80,y+302,136,y+302),fill='#e8c691',width=3)
        if n:
            draw.line((0,y,1080,y),fill='#fcf6eb',width=3)
    draw.rounded_rectangle((705,1334,1046,1405),radius=3,fill=(10,23,38,156))
    draw.text((875,1369),'西湖大学  ·  三维模拟',font=font(31),anchor='mm',fill='#f8f7ed')
    paper.save(dest)


def build(root,delivery,kernel,preview=None):
    cv2.setNumThreads(2)
    folder=delivery/'social'/'three-skies'
    if preview:
        preview.mkdir(exist_ok=True,parents=True)
    else:
        folder.mkdir(exist_ok=True,parents=True)
    plans=[]
    def frames():
        for i,entry in enumerate(CHAPTERS):
            turn=Turn(root,entry,i,kernel)
            print('Reprojecting',turn.title,flush=True)
            for j in ([0,59,119] if preview else range(SPAN)):
                image=turn.frame(j)
                if j==59 and i==0:
                    cover(image,(preview or folder)/'Three-Skies-3x4.png')
                if preview:
                    assert cv2.imwrite(str(preview/f'{i}-{j}.jpg'),image)
                else:
                    yield image
            assert turn.min_flakes>100,turn.key
            print('Minimum visible snow particles',turn.min_flakes,flush=True)
            plans.append(turn.metadata())
            del turn
    if preview:
        list(frames())
        return
    count=SPAN*len(CHAPTERS)
    clean=edit.encode(folder/'Three-Skies-clean.mp4',MASTER,count,TITLE,frames(),crf=14,threads=5,preset='medium')
    main=edit.soundtrack(folder/clean['file'],delivery/'score'/SCORE,folder/'Three-Skies.mp4',TITLE,MASTER,count)
    write_json(folder/'timeline.json',dict(title=TITLE,fps=RATE,origin=0,frames=count,tracks=[main,clean],
               score=SCORE,edits=plans,layers=list(LIGHT),view_size=[W,H],credit=edit.CREDIT,
               description='Fixed optical centres. Three simultaneous views. Depth-tested 3D precipitation in the snow panel.'))


if __name__=='__main__':
    cli=ArgumentParser(description=__doc__)
    cli.add_argument('source',type=Path)
    cli.add_argument('delivery',type=Path)
    cli.add_argument('--kernel',type=Path,required=True)
    cli.add_argument('--preview',type=Path)
    opt=cli.parse_args()
    build(opt.source,opt.delivery,opt.kernel,opt.preview)
