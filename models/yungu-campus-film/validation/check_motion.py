"""Sampled clearance and smoothness checks. Run with the pinned Blender Python.

Geometry clearance refers to the full static mesh (before animation), with
instance positions sampled at their authored orientation. Foliage may move a
few centimetres. Actor proximity is a root-centre measurement. It is not
continuous collision detection between skinned bodies.
"""
import argparse
from collections import Counter
import json
from pathlib import Path
import sys
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'source'))

import bpy
import numpy as np
from mathutils import Vector, Euler, Matrix
from mathutils.bvhtree import BVHTree
from scipy.spatial import cKDTree
import shapely

from activity import channels,CAST,ROAD,RACK
from schedule import LAST,TAKE,FPS,PATH_FRAMES
from siteplan import STREET,BUILDINGS


def animation(obj,prop,times):
    curves=sorted((c for c in channels(obj) if c.data_path==prop),key=lambda c:c.array_index) if obj.animation_data else []
    if not curves:
        return np.tile(np.array(getattr(obj,prop)),(len(times),1))
    return np.array([[f.evaluate(int(t)) for f in curves] for t in times])


def closest_pair(tracks):
    minimum=float('inf')
    for i in range(tracks.shape[1]):
        frame=tracks[:,i,:2]
        distances=cKDTree(frame).query(frame,k=2)[0]
        minimum=min(minimum,float(distances[:,1].min()))
    return round(minimum,5)


def neighbour_checks(points):
    times=np.arange(1,PATH_FRAMES+1)
    actors=[o for o in bpy.data.collections[CAST].all_objects if 'movement' in o]
    vehicles=[o for o in bpy.data.collections[ROAD].objects if 'speed_mps' in o]
    ped=np.array([animation(o,'location',times) for o in actors])
    veh=np.array([animation(o,'location',times) for o in vehicles])
    moving=np.array([animation(o,'location',times+PATH_FRAMES) for o in actors+vehicles])
    repeat_error=float(np.abs(moving-np.concatenate([ped,veh])).max())
    plant_positions=[]
    for o in bpy.data.objects:
        if 'prototype' in o and o.name.split(' · ')[0] in ('22','23','24','25','26','33','34','36'):
            plant_positions.extend([list(v.co) for v in o.data.vertices])
    plant_positions.extend([list(o.location) for o in bpy.data.collections[RACK].objects if len(o.data.polygons)>14200])
    nearby=cKDTree(plant_positions).query(ped)[0]
    offroad=~shapely.contains_xy(STREET.buffer(.073),veh[:,:,0],veh[:,:,1])
    delta=np.diff(ped[:,:,:2],axis=1)
    rate=np.linalg.norm(delta,axis=2).sum(axis=1)*FPS/(PATH_FRAMES-1)
    difference=np.abs(rate-np.array([o['speed_mps'] for o in actors]))
    actor_distance=[]
    for timeslot in points.reshape((-1,PATH_FRAMES,3)):
        lower=ped-timeslot
        lower[:,:,2]=np.maximum(0,np.abs(lower[:,:,2]+.88)-.88)
        actor_distance.append(np.linalg.norm(lower,axis=-1).min(axis=0))
    camera_gap=np.concatenate(actor_distance)
    return dict(people=len(actors),moving_vehicles=len(vehicles),period_frames=PATH_FRAMES,
                off_road_centres=int(offroad.sum()),max_start_repeat_deviation_m=round(repeat_error,6),
                closest_people_xy_m=closest_pair(ped),closest_car_centres_xy_m=closest_pair(veh),
                nearest_prop_origins_m=round(float(nearby.min()),5),
                max_path_speed_discrepancy_mps=round(float(difference.max()),5),
                nearest_actor_axis_m=round(float(camera_gap.min()),5),
                nearest_actor_axis_frame=int(camera_gap.argmin())+1)


def camera_motion():
    scene=bpy.context.scene
    markers=sorted(scene.timeline_markers,key=lambda m:m.frame)
    assert len(markers)==LAST//TAKE
    paths=[]
    stats=[]
    for i,marker in enumerate(markers):
        assert marker.frame==i*TAKE+1
        obj=marker.camera
        times=np.arange(marker.frame,marker.frame+TAKE)
        values=animation(obj,'location',times)
        rotation=animation(obj,'rotation_quaternion',times)
        assert np.isfinite(values).all() and np.isfinite(rotation).all()
        rotation/=np.linalg.norm(rotation,axis=1,keepdims=True)
        dots=(rotation[:-1]*rotation[1:]).sum(axis=1)
        assert min(dots)>.99
        angular=np.degrees(2*np.arccos(np.clip(dots,-1,1)))*FPS
        step=np.linalg.norm(np.diff(values,axis=0),axis=1)
        stats.append(dict(name=obj.name,first=int(times[0]),last=int(times[-1]),length_m=round(step.sum(),4),
                          min_speed_mps=round(step.min()*FPS,4),max_speed_mps=round(step.max()*FPS,4),
                          max_deg_per_second=round(angular.max(),4)))
        paths.append(values)
    return np.vstack(paths),stats


def vectors(attribute,n,name):
    result=np.empty(n*3,np.float32)
    attribute.foreach_get(name,result)
    return result.reshape(n,3)


def clearance(points,stats,limit, *, detailed=False):
    # Reject whole instances by bounding spheres before evaluating on triangles.
    query=cKDTree(points)
    scene=bpy.context.scene
    graph=bpy.context.evaluated_depsgraph_get()
    cache={}
    found=np.full(len(points),limit)
    obstacles=np.full(len(points),'',object)
    nursery=bpy.data.collections['90 · Plant library | 苗圃 · 原型']
    def test(o,mat,idx):
        mesh=o.data
        if not idx or not mesh.polygons:return
        bbox=np.array(o.bound_box)
        world=bbox@np.array(mat.to_3x3()).T+np.array(mat.translation)
        q=points[idx]
        diff=np.maximum(0,np.maximum(q-world.max(0),world.min(0)-q))
        close=np.array(idx)[np.linalg.norm(diff,axis=1)<=found[idx]]
        if not len(close):return
        if mesh.name not in cache:
            cache[mesh.name]=BVHTree.FromObject(o,graph,deform=False,cage=False)
        bvh=cache[mesh.name]
        inv=mat.inverted_safe()
        for i in close:
            loc=Vector(points[i])
            hit=bvh.find_nearest(inv@loc)
            if hit[0] is None:continue
            distance=((mat@hit[0])-loc).length
            if distance<found[i]:
                found[i]=distance
                obstacles[i]=o.name
    for obj in scene.objects:
        if obj.type!='MESH' or obj.hide_render:continue
        group=obj.users_collection[0].name
        if group.split(' · ')[0] in ('41','42','43','46'):continue
        if 'prototype' not in obj:
            test(obj,obj.matrix_world,list(range(len(points))))
            continue
        source_nodes=obj.modifiers[0].node_group.nodes
        targets=[n.inputs['Object'].default_value for n in source_nodes if n.type=='OBJECT_INFO']
        if not targets:continue
        src=max(targets,key=lambda o:len(o.data.polygons))
        n=len(obj.data.vertices)
        loc=vectors(obj.data.vertices,n,'co')
        rot=vectors(obj.data.attributes['plant_rotation'].data,n,'vector')
        scale=vectors(obj.data.attributes['plant_scale'].data,n,'vector')
        radius=np.max(np.linalg.norm(np.array(src.bound_box),axis=1))
        bounds=radius*scale.max(axis=1)+limit
        for k,ids in enumerate(query.query_ball_point(loc,bounds)):
            if not ids:continue
            matrix=Matrix.LocRotScale(Vector(loc[k]),Euler(rot[k]),Vector(scale[k]))
            test(src,matrix,ids)
    if detailed:
        return found, obstacles
    for i,stat in enumerate(stats):
        start=i*TAKE
        j=start+found[start:start+TAKE].argmin()
        stat['min_clearance_to_static_geometry_m']=round(float(found[j]),4)
        if obstacles[j]:
            stat['closest_geometry']=obstacles[j]
            stat['closest_frame']=int(j+1)
    return round(float(found.min()),4)


def assess(path,limit):
    bpy.ops.wm.open_mainfile(filepath=str(path.resolve()),load_ui=False,use_scripts=False)
    scene=bpy.context.scene
    scene.frame_set(1)
    points,stats=camera_motion()
    recorded={int(i) for o in bpy.data.objects for i in o.get('osm_ways','').split(',') if i.isdigit()}
    result=dict(scene=scene.name,blender=bpy.app.version_string,frames=len(points),shots=stats,
                osm_building_ways=len(BUILDINGS),mapped_building_ways=len(set(BUILDINGS)&recorded),
                unassigned_ways=sorted(set(BUILDINGS)-recorded),
                choreography=neighbour_checks(points),static_distance_cap_m=limit,
                closest_camera_approach_m=clearance(points,stats,limit))
    return result


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('blend',type=Path)
    parser.add_argument('output',type=Path)
    parser.add_argument('--limit',type=float,default=5.)
    opt=parser.parse_args()
    result=assess(opt.blend,opt.limit)
    text=json.dumps(result,ensure_ascii=False,indent=2)
    opt.output.write_text(text+'\n',encoding='utf8')
    print(text)
    motion=result['choreography']
    assert not result['unassigned_ways'] and not motion['off_road_centres']
    assert motion['max_start_repeat_deviation_m']<.001
    assert motion['closest_people_xy_m']>.73 and motion['closest_car_centres_xy_m']>3.10
    assert motion['nearest_actor_axis_m']>.69 and result['closest_camera_approach_m']>.32
