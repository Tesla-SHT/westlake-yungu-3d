"""Decode a finished edit and compare every timestamp with the supplied timeline."""
import argparse
from pathlib import Path
from check_media import Review, load, write_json, require


def verify(target, folder):
    timeline=load(target/folder/'timeline.json')
    review=Review(target)
    head=0
    for cut in timeline['edits']:
        require(cut['first']==head,cut)
        head+=cut['length']
    require(head==timeline['frames'],'Incorrect total length')
    require(timeline['fps'] in (24,25),'Unknown clock')
    for track in timeline['tracks']:
        review.video(target/folder/track['file'],timeline['frames'],timeline['fps'],
                     track['width'],track['height'],track['music'],record=track)
    write_json(target/'review'/(Path(folder).name+'-edit.json'),
               dict(verified_cuts=len(timeline['edits']),files=review.results))
    print('Decoded',len(review.results),'files',head,'frames each')


if __name__=='__main__':
    cli=argparse.ArgumentParser()
    cli.add_argument('delivery',type=Path)
    cli.add_argument('folder')
    a=cli.parse_args()
    verify(a.delivery,a.folder)
