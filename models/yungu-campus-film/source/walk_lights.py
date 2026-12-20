"""Bake OSM arterial illumination into a WebGL texture. No online service."""
from argparse import ArgumentParser
from pathlib import Path
import json
import cv2
import numpy as np
from PIL import Image

SIZE=4096
WIDTH=10240.
STEP=SIZE/WIDTH


def raster(path):
    cv2.setNumThreads(2)
    district = path/'district.bin'
    side, extent, blocks, scale = np.fromfile(district, '<i4', count=4).tolist()
    level = np.fromfile(district, '<i2', offset=16+28*blocks).reshape(side,side)/scale
    spots=[]
    glow=np.zeros((SIZE,SIZE),np.uint8)
    lamps=np.zeros_like(glow)
    routes=json.loads((path/'data/city-arteries.json').read_text())['segments']
    ways=json.loads((path/'data/campus-osm.json').read_text())['ways']
    seen={str(a) for a,_,_ in routes}
    for key,way in ways.items():
        tag=way['tags'].get('highway','')
        if key not in seen and tag in ('primary','secondary','tertiary','motorway','trunk','unclassified','residential'):
            routes.append([key,tag,way['xy']])
    weights=dict(primary=3,secondary=2,tertiary=1,trunk=4,motorway=4)
    def importance(road):
        return weights.get(road[1].split('_')[0],0)
    rng=np.random.default_rng(1703)
    for road in sorted(routes,key=importance):
        data=np.array(road[2],float)*[STEP,-STEP]+SIZE/2
        if len(data)<2 or (data.min(0)>SIZE).any() or (data.max(0)<0).any():
            continue
        priority=importance(road)
        thickness=(2,3,4,6,8)[priority]
        cv2.polylines(glow,[np.rint(data*16).astype('i4')],False,35+19*priority,thickness,cv2.LINE_AA,4)
        spacing=(13.4 if priority>1 else 15.8)
        step=rng.random()*spacing
        index=0
        for p,q in zip(data[:-1],data[1:]):
            length=np.linalg.norm(q-p)
            if length<.001:
                continue
            direction=(q-p)/length
            while step<length:
                side=(index%2*2-1)*thickness*.46
                x,y=p+direction*step+side*np.array([-direction[1],direction[0]])
                east, south=(x-SIZE/2)/STEP, (y-SIZE/2)/STEP
                if (abs(east)>547 or abs(south)>572) and max(abs(east),abs(south))<3400:
                    ix=round((east/extent+1.)*.5*(side-1))
                    iz=round((south/extent+1.)*.5*(side-1))
                    height=max(level[iz,ix],-1.4)+7.1+(4.1 if priority>=4 else .8)
                    spots.append((east,height,south,.54+priority*.14))
                cv2.circle(lamps,(round(x*8),round(y*8)),6+priority,
                           int(rng.uniform(161.,255.)),cv2.FILLED,cv2.LINE_AA,3)
                step+=spacing
                index+=1
            step-=length
    pools=cv2.GaussianBlur(lamps,(0,0),2.25)
    diffuse=cv2.GaussianBlur(glow,(0,0),3.6)
    spread=cv2.resize(glow,(SIZE//4,SIZE//4),interpolation=cv2.INTER_AREA)
    distant=cv2.resize(cv2.GaussianBlur(spread,(0,0),3.7),(SIZE,SIZE))
    result=cv2.addWeighted(glow,.29,diffuse,.43,0.)
    result=cv2.addWeighted(result,1.,distant,.48,0.)
    result=cv2.addWeighted(result,1.,pools,2.1,0.)
    result=cv2.addWeighted(result,1.,lamps,.78,0.)
    Image.fromarray(result).save(path/'roads.webp',quality=93,method=5)
    np.asarray(spots,dtype='<f4').tofile(path/'streetlights.bin')
    print('Roads',len(routes),'illumination',result.shape,int(result.max()))


if __name__=='__main__':
    cli=ArgumentParser(description=__doc__)
    cli.add_argument('assets',type=Path)
    raster(cli.parse_args().assets)
