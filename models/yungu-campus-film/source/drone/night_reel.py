"""Deliver the three blue-hour exteriors separately at the original 25 fps."""
from argparse import ArgumentParser
from pathlib import Path
from tempfile import TemporaryDirectory

from encode import load, checksum, write_json
import editing as edit
from .minute import plan, SCORE, SIZE

TITLE = '夜航云谷 · 西湖大学云谷校区'


def publish(folder):
    root = folder/'FPV'
    dest = root/'night'
    dest.mkdir(exist_ok=True)
    cuts, files = [], []
    for segment, record in plan(root)[-3:]:
        clip = root/'minute'/(record['clip']+'.mp4')
        note = load(clip.with_suffix('.json'))
        assert checksum(clip)==note['video']['sha256']
        assert note['video']['frames']==record['length']
        files.append(clip)
        cuts.append(dict(record, first=record['first']-1000, seconds=round(record['seconds']-40, 2)))
    with TemporaryDirectory(dir=dest) as temp:
        video = Path(temp)/'clean.mp4'
        edit.concatenate(files,video,TITLE,SIZE,500)
        main=edit.soundtrack(video,folder/'score'/SCORE,dest/'Yungu-Night.mp4',TITLE,
                             SIZE,500,offset=40.,fade=True)
    write_json(dest/'timeline.json',dict(title=TITLE, fps=25, frames=500, origin=0,
               tracks=[main], edits=cuts, score=SCORE, score_start=40., credit=edit.CREDIT))


if __name__ == '__main__':
    p=ArgumentParser()
    p.add_argument('delivery',type=Path)
    publish(p.parse_args().delivery)
