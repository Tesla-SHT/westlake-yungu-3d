"""Create portable, action-ready Blender meshes from the normalized CC0 GLBs.

Run as an independent process. This is intentionally separate from the main scene.
Each walking cycle is sampled from the rig on a common topology, with a measured
stride from feet in stance. The GLBs retain the original editable skeletons.
"""
from pathlib import Path
from math import pi
import os
import re
import sys

import bpy
from mathutils import Matrix
import numpy as np

from meshkit import ASSETS

DEST = ASSETS / 'life'
STRIDES = {
    'casual-walker': ('walk', 'idle', 'look_around'),
    'woman-in-sweater': ('walk',),
    'woman': ('walk',),
    'teacher': ('walk',),
    'business-woman': ('walk',),
    'man-in-t-shirt': ('walk', 'run'),
    'female-athlete': ('run',),
}
BIKES = ('city-bicycle', 'mountain-bicycle', 'road-bicycle', 'motor-scooter')
CARS = ('family-sedan', 'hatchback', 'suv', 'delivery-van')


def get_asset(key):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.scene.render.fps=24
    bpy.context.preferences.filepaths.save_version=0
    result=bpy.ops.import_scene.gltf(filepath=str(DEST / (key + '.glb')), import_pack_images=True)
    if 'FINISHED' not in result:
        raise RuntimeError(key)
    bpy.context.scene.frame_set(0)
    for im in list(bpy.data.images):
        if im.type=='IMAGE' and im.has_data and not im.packed_file:
            im.pack()
        if im.type=='IMAGE':
            im.name=key+' · '+im.name
            im.filepath_raw='//tex/'+im.name+'.jpg'
    for mat in list(bpy.data.materials):
        mat.name=key+' · '+mat.name


def write(key,items):
    path=DEST/(key+'.blend')
    bpy.data.libraries.write(str(path),set(items),fake_user=True,compress=True)
    print('Library',key, [m.name for m in items],path.stat().st_size,flush=True)


def shell(ob):
    dg=bpy.context.evaluated_depsgraph_get()
    evaluable=ob.evaluated_get(dg)
    return bpy.data.meshes.new_from_object(evaluable,depsgraph=dg,preserve_all_data_layers=True)


def mesh_data(ob):
    dg=bpy.context.evaluated_depsgraph_get()
    evaluated=ob.evaluated_get(dg)
    vertices=evaluated.data.vertices
    a=np.empty(len(vertices)*3,dtype=np.float32)
    vertices.foreach_get('co',a)
    mat=evaluated.matrix_world
    return a.reshape((-1,3)) @ np.asarray(mat.to_3x3()).T+np.asarray(mat.translation)


def stride_length(xyz,action):
    # GLB characters face Blender -Y. During stance, the planted part of the
    # outsole must move at an equal and opposite speed to the world-space root.
    if action not in ['walk','run']:return 0.
    n=len(xyz)
    drift=[]
    for cur,nxt in zip(xyz,xyz[1:]+xyz[:1]):
        z0=min(cur[:,2])
        if z0>.08:continue
        mask=(cur[:,2]<z0+.047) & (nxt[:,2]<z0+.08)
        if mask.sum()<2: continue
        velocity=(nxt[mask,1]-cur[mask,1])*n
        drift.append(np.median(velocity))
    minimum,maximum=(.96,1.593) if action=='walk' else (1.33,2.36)
    return float(np.clip(np.median(drift),minimum,maximum))


def pose_asset(key,action):
    scene=bpy.context.scene
    arm=next(o for o in scene.objects if o.type=='ARMATURE')
    body=max((o for o in scene.objects if o.type=='MESH'),key=lambda ob:len(ob.data.vertices))
    for track in arm.animation_data.nla_tracks:
        track.mute=True
    arm.animation_data.action=bpy.data.actions[action]
    first,last=arm.animation_data.action.frame_range
    period=round(last-first)
    samples=period if period<=32 else 30
    positions=[]
    for t in np.linspace(first,last,samples,endpoint=False):
        scene.frame_set(int(t),subframe=float(t%1))
        positions.append(mesh_data(body))
    stride=stride_length(positions,action)
    origin=np.min([p[:,2].min() for p in positions])
    mesh=shell(body)
    mesh.name=key+' · '+action
    mesh['category']='pedestrian'
    mesh['asset_id']=key
    mesh['action_name']=action
    mesh['cycle_frames']=period
    mesh['stride_m']=stride
    mesh['baked_pose_count']=samples
    # Shape keys carry the motion. Disable the old bind-pose custom normals.
    if mesh.has_custom_normals:
        mesh.normals_split_custom_set_from_vertices([(0,0,0)]*len(mesh.vertices))
    mesh.polygons.foreach_set('use_smooth',np.ones(len(mesh.polygons),np.bool_))
    obj=bpy.data.objects.new(mesh.name,mesh)
    for p in positions:
        if action=='walk':
            p[:,2]-=p[:,2].min()-.0008
        else:
            p[:,2]-=origin
    mesh.vertices.foreach_set('co',np.asarray(positions[0],np.float32).ravel())
    mesh.update()
    basis=obj.shape_key_add(name='Heel strike',from_mix=False)
    keys=mesh.shape_keys
    keys.name=key+' · '+action
    keys.use_relative=False
    basis.interpolation='KEY_LINEAR'
    for j,p in enumerate(positions[1:]+[positions[0]],1):
        block=obj.shape_key_add(name=f'Cycle {j:02d}',from_mix=False)
        block.interpolation='KEY_LINEAR'
        block.data.foreach_set('co',np.asarray(p,np.float32).ravel())
    # A point mask allows clothing tints without recolouring skin, shoes or hair.
    v=positions[0]
    z=v[:,2]/v[:,2].max()
    shirt=np.clip((z-.415)*23,0,1)*np.clip((.821-z)*27,0,1)
    shirt*=np.clip((.288-abs(v[:,0]))*14,0,1)
    layer=mesh.attributes.new('fabric_tint','FLOAT','POINT')
    layer.data.foreach_set('value',np.asarray(shirt,np.float32))
    print('Motion',mesh.name,'period',period,'stride',round(stride,3),
          'height',round(max(z[:,2].max() for z in positions),3),flush=True)
    return mesh


def bake_actor(key):
    all_meshes=[]
    for action in STRIDES[key]:
        # New anonymous objects are not linked and so are never baked as sources.
        all_meshes.append(pose_asset(key,action))
    write(key,all_meshes)


def rigid_batch(nodes,name,center=(0,0,0)):
    # Preserve the UV layers and PBR materials, move all rigid parts into the
    # same coordinate frame, then collapse into one base mesh per motion group.
    bpy.ops.object.select_all(action='DESELECT')
    for obj in nodes:
        mat=obj.matrix_world.copy()
        obj.parent=None
        if obj.animation_data:obj.animation_data_clear()
        obj.matrix_world=mat
        obj.select_set(True)
    target=nodes[0]
    bpy.context.view_layer.objects.active=target
    bpy.context.view_layer.update()
    if len(nodes)>1:
        bpy.ops.object.join()
    mesh=target.data
    if mesh.users>1:
        mesh=mesh.copy()
    mesh.transform(Matrix.Translation(-np.asarray(center))@target.matrix_world)
    target.matrix_world=Matrix.Identity(4)
    mesh.update()
    mesh.name=name
    return mesh


def bake_vehicle(key):
    # Both sides of a given axle have the same world angular velocity.
    # Each wheel keeps its own origin for later steering or replacement.
    groups={'body':[]}
    for obj in list(bpy.context.scene.objects):
        if obj.type!='MESH' or obj.name.startswith('Icosphere'):continue
        parent=obj
        name='body'
        while key in CARS and parent is not None:
            if re.match('wheel_[FR][LR]$',parent.name):
                name=parent.name
                break
            parent=parent.parent
        groups.setdefault(name,[]).append(obj)
    meshes=[]
    origins={k:bpy.data.objects[k].matrix_world.translation.copy() for k in groups if k!='body'}
    for name,parts in groups.items():
        center=tuple(origins[name]) if name in origins else (0.,0.,0.)
        mesh=rigid_batch(parts,key+' · '+name,center)
        mesh['asset_id']=key
        mesh['category']='bike' if key in BIKES else 'car'
        mesh['component']=name
        mesh['axle_xyz_m']=center
        meshes.append(mesh)
    write(key,meshes)


def prepare(keys):
    for key in keys:
        get_asset(key)
        if key in STRIDES:bake_actor(key)
        else:bake_vehicle(key)


if __name__=='__main__':
    prepare(sys.argv[1:] or [*STRIDES,*BIKES,*CARS])
