"""Attach the 25 s three-skies cue to both colour tracks without transcoding."""
import argparse
from pathlib import Path

from encode import load, write_json, checksum
from editing import Raster, soundtrack


def score(folder):
    takes=load(folder/'ai/main/media.json')
    music=folder/'score/Three-Skies.wav'
    summary=[]
    for key,tag in [('rgb-4K','4K'),('rgb','HD')]:
        source=takes['videos'][key]
        path=folder/source['file']
        width=source['width']
        assert checksum(path)==source['sha256'] and source['frames']==600
        raster=Raster(width,width*9//16,24)
        dest=folder/'video'/('Yungu-Campus-'+tag+'-Score.mp4')
        job=soundtrack(path,music,dest,'云谷一日 · 西湖大学云谷校区',raster,600)
        summary.append(dict(colour=source['file'],music=job))
    write_json(folder/'video/score.json',dict(title='云谷一日',score=music.name,
               sha256=checksum(music),fps=24,frames=600,tracks=summary))


if __name__=='__main__':
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument('folder',type=Path)
    score(cli.parse_args().folder)
