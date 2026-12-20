"""Project south-axis landmarks into the public 4:3 view using the shipped Scout."""
import argparse
import csv
import json
from pathlib import Path
import numpy as np


def run(scout_file, destination):
    observations = json.loads(Path(__file__).with_name('axis-anchors.json').read_text(encoding='utf-8'))
    scouts = json.loads(scout_file.read_text(encoding='utf-8'))
    cam = next(c for c in scouts['cameras'] if c['camera'] == observations['camera'])
    w,h = observations['reference_size']
    # All Scouts use horizontal sensor fit. Keep the horizontal field of view
    # and expand the vertical field to match the 4:3 source photograph.
    scale = w / scouts['width']
    K = np.diag([scale,scale,1.]) @ np.array(cam['K'])
    K[1,2] += (h - scouts['height']*scale) / 2.
    matrix = np.array(cam['world_to_camera_cv'])
    rows = []
    for mode,title,x,y,z,u,v in observations['observations']:
        q = K @ (matrix @ np.array([x,y,z,1.]))[:3]
        assert q[2] > 0
        pixel = q[:2]/q[2]
        err = np.linalg.norm(pixel - (u,v))
        rows.append([mode,title,x,y,z,u,v,*pixel.round(3),round(float(err),4)])
    destination.mkdir(parents=True,exist_ok=True)
    with (destination/'south-axis.csv').open('w',encoding='utf-8-sig',newline='') as out:
        writer=csv.writer(out)
        writer.writerow([*observations['columns'],'model_u','model_v','residual_px'])
        writer.writerows(rows)
    stats = {}
    for mode in ('fit','inspect'):
        residuals = [r[-1] for r in rows if r[0]==mode]
        stats[mode] = dict(n=len(residuals),median_px=round(float(np.median(residuals)),3),
                           maximum_px=max(residuals))
    result = dict(source_sha256=scouts['source_sha256'],camera=cam['camera'],reference=observations['reference_page'],
                  annotation_size=[w,h],K=K.tolist(),notes=observations['notes'],summary=stats)
    (destination/'south-axis.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    print(stats)
    return rows


if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('scouts_json',type=Path)
    p.add_argument('review',type=Path)
    opt=p.parse_args()
    run(opt.scouts_json,opt.review)
