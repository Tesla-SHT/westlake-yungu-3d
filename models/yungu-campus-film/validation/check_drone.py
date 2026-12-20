"""Check camera movement and static clearance in local metres, between the cuts."""
import argparse
from pathlib import Path
import json
import sys

import bpy
import numpy as np
from scipy.spatial.transform import Rotation

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'source'))
from check_motion import clearance
from drone.exterior import EXTERIORS
from drone.trajectory import RATE


def measure(shot,rate=RATE):
    positions=shot.matrices[:,:3,3]
    speeds=np.linalg.norm(np.diff(positions,axis=0),axis=1)*rate
    angular=Rotation.from_matrix(shot.matrices[:,:3,:3])
    turns=(angular[1:]*angular[:-1].inv()).magnitude()*180./np.pi*rate
    return {
        'slug':shot.slug, 'first':int(shot.start),'last':int(shot.end),
        'duration_s':shot.length/rate,'lens_mm':shot.lens,
        'path_m':round(float(speeds.sum()/rate),3),
        'median_virtual_speed_mps':round(float(np.median(speeds)),3),
        'max_virtual_speed_mps':round(float(speeds.max()),3),
        'max_turn_deg_per_s':round(float(turns.max()),3),
    }


def review(blend, destination, steps, scene_name=None, winter=False):
    bpy.ops.wm.open_mainfile(filepath=str(blend.resolve()),load_ui=False,use_scripts=False)
    if scene_name:
        bpy.context.window.scene=bpy.data.scenes[scene_name]
    scene=bpy.context.scene
    scene.frame_set(15)
    if winter:
        from winter.cameras import SHOTS as shots, FPS as rate
    else:
        shots,rate=EXTERIORS,RATE
    assert rate==scene.render.fps
    samples=[]
    for shot in shots:
        v=shot.matrices[:,:3,3]
        rows=[np.linspace(p,q,steps,endpoint=False) for p,q in zip(v,v[1:])]
        samples.append(np.vstack([*rows,v[-1:]]))
    points=np.concatenate(samples)
    distances,objects=clearance(points,[],4.,detailed=True)
    results=[]
    index=0
    for shot,pts in zip(shots,samples):
        q=measure(shot,rate)
        margins=distances[index:index+len(pts)]
        nearby=objects[index:index+len(pts)]
        index+=len(pts)
        nearest=int(margins.argmin())
        q.update(closest_m=round(float(margins[nearest]),4),
                 closest_object=nearby[nearest] or None,at_reference_frame=shot.start+nearest/steps)
        events=[]
        for label in sorted(set(nearby)):
            if not label:
                continue
            where=np.where((nearby==label)&(margins<.9))[0]
            if not len(where):
                continue
            clusters=np.split(where,np.where(np.diff(where)>steps*2)[0]+1)
            for group in clusters:
                current=group[margins[group].argmin()]
                events.append(dict(obstacle=label,first=shot.start+int(group[0])/steps,
                             last=shot.start+int(group[-1])/steps,minimum_m=round(float(margins[current]),3),
                             nearest_position=pts[current].round(3).tolist()))
        q['within_90cm']=events
        print(shot.slug,round(q['closest_m'],2),len(events),
              int(q['max_virtual_speed_mps']),int(q['max_turn_deg_per_s']),flush=True)
        results.append(q)
    metrics={
        'description':'Static surface check at linear substeps. Vegetation before wind. Excludes moving people and cars.',
        'fps':rate,'samples_per_interval':steps,'samples':len(points),'frames':sum(s.length for s in shots),
        'scene':scene.name,'limit_m':4.,'shots':results,
    }
    destination.write_text(json.dumps(metrics,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')


if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('blend',type=Path)
    p.add_argument('report',type=Path)
    p.add_argument('--steps',type=int,default=3)
    p.add_argument('--scene')
    p.add_argument('--winter',action='store_true')
    a=p.parse_args()
    review(a.blend,a.report,a.steps,a.scene,a.winter)
