"""Prepare editable 24 s portrait clips and exact transparent title overlays."""
from argparse import ArgumentParser
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

from encode import checksum, load, write_json
import editing as edit
from .social import RASTER, CUT, type_plate, TOTAL


CAPTIONS=[
    ('day', '开场', 0, 48, [(0,1.),(47,1.)]),
    ('snow', '入雪', 48, 96, [(48,1.),(90,1.),(96,0.)]),
    ('closing', '落款', 480, 576, [(480,0.),(486,0.),(499,1.),(566,1.),(575,0.)])
]


def sequence(paths):
    for path in paths:
        frame=cv2.imread(str(path))
        if frame is None or frame.shape!=RASTER.shape:
            raise ValueError(f'Missing plate {path.name}')
        yield frame


def prepare(cache, dest):
    cv2.setNumThreads(2)
    folder=dest/'social'
    timeline=load(folder/'timeline.json')
    clips=folder/'edit'
    clips.mkdir(exist_ok=True)
    parts=[]
    for i,((key,start,length,name),record) in enumerate(zip(CUT,timeline['edits'],strict=True),1):
        assert (key,start,length,name)==(record['source'],record['frame'],record['length'],record['title'])
        paths=[cache/f'{key}-{start:04d}-{j:03d}.png' for j in range(length)]
        target=clips/f'{i:02}-{key}.mp4'
        spec=dict(source=record,images=[checksum(p) for p in paths],version='1.0')
        receipt=target.with_suffix('.json')
        result=edit.saved(target,receipt,RASTER,length,spec)
        if result is None:
            video=edit.encode(target,RASTER,length,name,sequence(paths),crf=13,threads=4,preset='medium')
            result=edit.write_record(receipt,spec,video)
        parts.append(dict(**record,movie=result['video']))
    assert sum(p['length'] for p in parts)==TOTAL
    titles=[]
    for key,caption,start,end,keys in CAPTIONS:
        target=clips/(key+'.png')
        box,colour,opacity=type_plate(key)
        image=np.zeros((RASTER.height,RASTER.width,4),'u1')
        image[box]=np.dstack((colour[:,:,::-1],opacity*255+.5)).astype('u1')
        Image.fromarray(image).save(target)
        titles.append(dict(file=target.name,title=caption,first=start,end=end,opacity=keys,sha256=checksum(target)))
    write_json(clips/'strips.json',dict(fps=24,frames=TOTAL,clips=parts,overlays=titles,score=timeline['score']))


if __name__=='__main__':
    cli=ArgumentParser(description=__doc__)
    cli.add_argument('cache',type=Path)
    cli.add_argument('delivery',type=Path)
    args=cli.parse_args()
    prepare(args.cache,args.delivery)
