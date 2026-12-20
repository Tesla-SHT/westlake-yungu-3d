"""Compare the closing shot with approximate visual landmarks, including fit points."""
import argparse
import json
from pathlib import Path
import sys

import numpy as np

HERE=Path(__file__).resolve().parent
sys.path.insert(0,str(HERE.parent/'source'))
from drone.trajectory import Shot
from drone.exterior import NIGHT


def errors(shot,sample):
    width=sample['display_width']
    focal=width*shot.lens/36.
    points=np.array(list(sample['points'].values()))
    measurements=[]
    for frame,observed in sample['frames'].items():
        pose=shot.camera(int(frame))
        local=(points-pose[:3,3])@pose[:3,:3]
        image=local[:,:2]*[-focal,focal]/local[:,2:3]+[width*.5,sample['height']*.5]
        target=np.array([xy if xy else [np.nan,np.nan] for xy in observed])
        distance=np.linalg.norm(image-target,axis=1)
        measurements.extend(distance[np.isfinite(distance)])
    return dict(points=len(measurements),median_px=round(float(np.median(measurements)),3),
                p90_px=round(float(np.percentile(measurements,90)),3),
                max_px=round(float(np.max(measurements)),3))


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('report',type=Path)
    args=parser.parse_args()
    data=json.loads((HERE/'night-anchors.json').read_text('utf8'))
    old=Shot('initial','Initial','Initial',**data['before'])
    result=dict(note='Eight fitted reference views. This measures image composition, not geodetic accuracy.',
                display_width=data['display_width'],frames=len(data['frames']),
                before=errors(old,data),after=errors(NIGHT[-1],data))
    args.report.write_text(json.dumps(result,indent=2)+'\n','utf8')
    print(result)
