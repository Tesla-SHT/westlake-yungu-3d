"""Re-use the film's local sky-line estimate in a small real-time representation."""
from argparse import ArgumentParser
from pathlib import Path
import struct

import numpy as np
from PIL import Image

import backdrop
from meshkit import REF
from siteplan import WAYS


class Envelopes:
    def __init__(self):
        self.blocks=[]

    def slab(self,*args,**kwargs):
        pass

    def box(self,material,x,y,z,w,d,h,a=0.):
        if material not in ('village','newtown','towers','factory'):
            return
        if abs(x)<551 and abs(y)<578:
            return
        if max(abs(x),abs(y))>2980.:
            return
        self.blocks.append((x,-y,z,w,d,h,-a))

    def emit(self,*args,**kwargs):
        pass


def build(dest):
    blocks=Envelopes()
    batch=backdrop.Batch
    try:
        backdrop.Batch=lambda: blocks
        backdrop.skyline()
    finally:
        backdrop.Batch=batch
    for key,shape in backdrop.EXTERIOR.items():
        if shape.is_empty or shape.area<48:continue
        x,y=shape.centroid.coords[0]
        if abs(x)<560 and abs(y)<587:continue
        minx,miny,maxx,maxy=shape.bounds
        h=11.88 if x<250 else 16.55
        if abs(x)>525:h=63.42 if x>1000 and y<0 else 7.63
        if WAYS[key]["tags"].get("building")=="greenhouse":h=4.1
        blocks.blocks.append((x,-y,h*.5-1.,maxx-minx,maxy-miny,h+2.,0.))
    width=193
    extent=5040
    u=np.linspace(-extent,extent,width)
    x,z=np.meshgrid(u,u)
    relief=backdrop.elevations(x,-z)
    # Underlap the ground so that the district never intersects a bridge or the water ring.
    relief=np.where((abs(x)<592)&(abs(z)<628),-6.14,relief-1.38)
    terrain=np.rint(relief*40.).clip(-32760,32760).astype('<i2')
    dest.mkdir(exist_ok=True,parents=True)
    with (dest/'district.bin').open('wb') as output:
        output.write(struct.pack('<4i',width,extent,len(blocks.blocks),40))
        output.write(np.array(blocks.blocks,dtype='<f4').tobytes())
        output.write(terrain.tobytes())
    with Image.open(REF/'hinterland.png') as tile:
        tile.save(dest/'district.webp',quality=91)
    print('Context',width,len(blocks.blocks))


if __name__=='__main__':
    parser=ArgumentParser()
    parser.add_argument('output',type=Path)
    build(parser.parse_args().output)
