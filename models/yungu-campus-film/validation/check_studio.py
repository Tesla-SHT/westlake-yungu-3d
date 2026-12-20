"""Check shot visibility, virtual camera matrices and proximity to set geometry."""
from pathlib import Path
import argparse
import json
import sys
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'source'))

import bpy
import numpy as np
from mathutils import Vector,Quaternion
from mathutils.bvhtree import BVHTree

from check_drone import measure
from drone.build_studio import list_sets,PARTS
from activity import channels


def film_camera(obj,shot):
    tracks=sorted(channels(obj),key=lambda c:(c.data_path,c.array_index))
    times=np.arange(shot.start,shot.end+1)
    samples=np.array([[fc.evaluate(int(t)) for fc in tracks] for t in times])
    rot=np.array([np.array(Quaternion(q).normalized().to_matrix()) for q in samples[:,3:]])
    err=np.abs(rot-shot.matrices[:,:3,:3])
    translation=np.linalg.norm(samples[:,:3]-shot.matrices[:,:3,3],axis=1)
    result=dict(max_rotation_component_error=float(err.max()),
                max_position_error_m=float(translation.max()),
                min_quaternion_dot=float(np.min((samples[1:,3:]*samples[:-1,3:]).sum(1))))
    assert abs(obj.data.lens-shot.lens)<1.e-5
    assert result['max_position_error_m']<.00025 and result['max_rotation_component_error']<.00001
    assert result['min_quaternion_dot']>.98
    return result


def studio(blend, destination, parts=PARTS, steps=4):
    bpy.ops.wm.open_mainfile(filepath=str(blend.resolve()),load_ui=False,use_scripts=False)
    scene=bpy.context.scene
    assert scene.render.fps==25
    assert not bpy.data.libraries
    sets=list_sets(parts)
    checks=[]
    for st,_ in sets:
        shot=st.shot
        for t in (shot.start,(shot.start+shot.end)//2,shot.end):
            scene.frame_set(t)
            cam=scene.camera
            assert cam.get('shot')==shot.slug,(t,cam.name)
            assert np.max(np.abs(np.array(cam.matrix_world)-shot.camera(t)))<.00025
            visible={o.get('stage_set') for o in scene.objects if 'stage_set' in o and not o.hide_render}
            assert visible=={shot.slug},(t,visible)
        graph=bpy.context.evaluated_depsgraph_get()
        mats=shot.matrices
        pts=np.asarray([np.linspace(p,q,steps,endpoint=False)
                        for p,q in zip(mats[:-1,:3,3],mats[1:,:3,3])]).reshape(-1,3)
        pts=np.vstack([pts,mats[-1,:3,3]])
        found=np.full(len(pts),2.)
        desc=np.full(len(pts),'',dtype=object)
        cache={}
        for obj in bpy.data.collections[st.group].objects:
            if obj.type!='MESH':
                continue
            mat=obj.matrix_world
            world=np.asarray(obj.bound_box)@np.array(mat.to_3x3()).T+np.array(mat.translation)
            boxdelta=np.maximum(0,np.maximum(world.min(0)-pts,pts-world.max(0)))
            possible=np.where(np.linalg.norm(boxdelta,axis=1)<found)[0]
            if not len(possible):
                continue
            if obj.data.name not in cache:
                cache[obj.data.name]=BVHTree.FromObject(obj,graph,deform=False,cage=False)
            bvh=cache[obj.data.name]
            inverse=mat.inverted_safe()
            for p in possible:
                position=Vector(pts[p])
                loc,n,face,_=bvh.find_nearest(inverse@position)
                if loc is None:
                    continue
                dist=(mat@loc-position).length
                if dist<found[p]:
                    found[p]=dist
                    desc[p]=f'{obj.name} · {obj.data.materials[obj.data.polygons[face].material_index].name}'
        record=measure(shot)
        record['camera']=film_camera(cam,shot)
        near=int(found.argmin())
        record.update(static_samples=len(pts),minimum_m=round(float(found.min()),5),
                      nearest_object=desc[near],at_frame=round(shot.start+near/steps,4))
        where=np.where(found<.192)[0]
        record['below_192mm']=[]
        if len(where):
            for group in np.split(where,np.where(np.diff(where)>steps)[0]+1):
                k=group[found[group].argmin()]
                record['below_192mm'].append({'object':desc[k],'first':shot.start+int(group[0])/steps,
                    'last':shot.start+int(group[-1])/steps,'closest':pts[k].round(4).tolist(),
                    'distance':round(float(found[k]),5)})
        print(st.name,'%.3f'%found.min(),record['at_frame'],desc[near],
              'max deg/s',round(record['max_turn_deg_per_s']),flush=True)
        checks.append(record)
    report={'basis':'Virtual sets only. Proximity checked at equally spaced substeps between frames.',
            'scene':scene.name,'fps':scene.render.fps,'steps':steps,'shots':checks,
            'frames':sum(st.shot.length for st,_ in sets),
            'packed_images':sum(bool(i.packed_file) for i in bpy.data.images)}
    destination.write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('blend',type=Path)
    parser.add_argument('output',type=Path)
    parser.add_argument('--parts',nargs='+',default=PARTS)
    args=parser.parse_args()
    studio(args.blend,args.output,args.parts)
