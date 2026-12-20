"""Tools shared by the FPV and snow editions. No Python handlers in the saved files."""
from pathlib import Path
from math import degrees
import json
import csv

import bpy
from mathutils import Matrix
import numpy as np

from activity import channels
from meshkit import GROUPS, MAT, collection
from schedule import DAY_END, GOLD_END, LAST, TAKE


def recover_materials():
    """Refresh aliases after loading a self-contained Blender master."""
    GROUPS.clear()
    GROUPS.update({c.name:c for c in bpy.data.collections})
    MAT.clear()
    MAT.update({m.name:m for m in bpy.data.materials})
    for number in range(8):
        MAT[f'glass{number}'] = bpy.data.materials[f'Curtain wall {number+1:02}']


def edit_rig(scene, first, last, rate, prefix):
    scene.frame_start = first
    scene.frame_end = last
    scene.frame_preview_start = first
    scene.frame_preview_end = last
    scene.use_preview_range = False
    scene.timeline_markers.clear()
    scene.render.fps = rate
    scene.render.fps_base = 1
    scene.render.resolution_x = 1920
    scene.render.resolution_y = 1080
    scene.render.resolution_percentage = 100
    scene.render.filepath = f'//renders/{prefix}/'
    view=scene.view_layers[0]
    view.use_pass_normal=False
    view.use_pass_object_index=False
    view.use_pass_material_index=False
    if scene.use_nodes:
        for n in list(scene.node_tree.nodes):
            if n.type=='OUTPUT_FILE':
                scene.node_tree.nodes.remove(n)
    scene.cycles.use_auto_tile=False
    scene.cycles.use_denoising=True
    scene.cycles.use_animated_seed=False
    scene.cycles.use_adaptive_sampling=True
    scene.cycles.adaptive_threshold=.046
    scene.cycles.adaptive_min_samples=6
    scene.cycles.samples=40
    scene.render.use_persistent_data=True


def curves(action):
    for layer in action.layers:
        for strip in layer.strips:
            for bag in strip.channelbags:
                yield from bag.fcurves


def retime_master(day, dusk, change, end, rate, shots):
    """Retarget the four original holds to two new holds. Preserve colour channels."""
    counts={'lighting':0,'loops':0,'flag':0,'ripples':0}
    retimed=[]
    for j,shot in enumerate(shots):
        # Never reset an actor during a take. Each cut may enter the 30 s
        # source performance at a different offset. Exact endpoints are keys.
        t=np.unique(np.r_[np.arange(shot.start,shot.end,5),shot.end])
        margin=DAY_END-2-(shot.length-1)*24/rate
        assert margin>0, shot.slug
        origin=1.+(.647*j%1.)*margin
        retimed.extend(zip(t,origin+(t-shot.start)*24./rate))
    for action in list(bpy.data.actions):
        for curve in curves(action):
            keys=curve.keyframe_points
            frames=tuple(round(k.co.x) for k in keys)
            if frames in ((1,GOLD_END,GOLD_END+1,LAST),
                          (1,DAY_END,DAY_END+1,GOLD_END,GOLD_END+1,LAST),
                          (1,TAKE,TAKE+1,DAY_END,DAY_END+1,GOLD_END,GOLD_END+1,LAST)):
                a,b=curve.evaluate(day),curve.evaluate(dusk)
                keys.clear()
                keys.add(4)
                for k,frame,value in zip(keys,(0,change-1,change,end),(a,a,b,b)):
                    k.co=frame,value
                    k.interpolation='CONSTANT'
                curve.update()
                counts['lighting']+=1
            elif curve.data_path=='hide_render' and len(frames)==3 and frames[-1]==GOLD_END+1:
                values=curve.evaluate(day),curve.evaluate(dusk)
                keys.clear()
                for frame,value in zip((0,change),values):
                    keys.insert(frame,value).interpolation='CONSTANT'
                curve.update()
                counts['flag']+=1
            elif len(keys)==242 and frames[-1]==LAST:
                memo=[(int(t),curve.evaluate(float(source))) for t,source in retimed]
                keys.clear()
                keys.add(len(memo))
                keys.foreach_set('co',np.asarray(memo,dtype='f4').ravel())
                for key in keys:
                    key.interpolation='LINEAR'
                curve.update()
                counts['loops']+=1
            elif frames==(1,LAST):
                # Wheel spin and animated water normals are unbounded offsets.
                curve.extrapolation='LINEAR'
                for key in keys:
                    key.co.x=(key.co.x-1)*rate/24.
                    key.interpolation='LINEAR'
                curve.update()
                counts['ripples']+=1
    print('Lighting and motion',counts,flush=True)
    assert counts['lighting']>1000


def keyframe_camera(scene, shot, index, group, *, clip=.085, far=52000.):
    """Dense quaternion samples prevent Euler flips in the dives."""
    label=f'{index:02d} · {shot.title} | {shot.slug}'
    data=bpy.data.cameras.new(label)
    data.clip_start=clip
    data.clip_end=far
    data.sensor_fit='HORIZONTAL'
    data.sensor_width=36.
    data.lens=shot.lens
    data.display_size=1.02 if far>2000 else .21
    data.passepartout_alpha=1.
    ob=bpy.data.objects.new(label,data)
    collection(group).objects.link(ob)
    ob.rotation_mode='QUATERNION'
    ob['shot']=shot.slug
    ob['first_frame']=shot.start
    ob['last_frame']=shot.end
    ob['source_range']=f'{shot.start}–{shot.end} inclusive'
    ob['caption']=shot.caption
    ob['stage']=shot.stage
    previous=None
    for t,m in enumerate(shot.matrices,shot.start):
        transform=Matrix(m.tolist())
        q=transform.to_quaternion()
        if previous is not None and q.dot(previous)<0:
            q.negate()
        previous=q
        ob.location=transform.translation
        ob.rotation_quaternion=q
        if t==shot.start:
            ob.keyframe_insert(data_path='location',frame=t)
            ob.keyframe_insert(data_path='rotation_quaternion',frame=t)
            curves_by_part=list(channels(ob))
            for c in curves_by_part:
                c.keyframe_points.add(shot.length-1)
        for c in curves_by_part:
            k=c.keyframe_points[t-shot.start]
            k.co=t,getattr(ob,c.data_path)[c.array_index]
            k.interpolation='LINEAR'
    for c in channels(ob):
        c.update()
    ob.animation_data.action.name=label
    marker=scene.timeline_markers.new(label,frame=shot.start)
    marker.camera=ob
    return ob


def install(scene, shots, group, **kw):
    cameras=[keyframe_camera(scene,shot,i,group,**kw) for i,shot in enumerate(shots,1)]
    scene.camera=cameras[0]
    scene.frame_set(shots[0].start)
    for screen in bpy.data.screens:
        for area in screen.areas:
            if area.type!='VIEW_3D':
                continue
            space=area.spaces.active
            space.camera=scene.camera
            space.region_3d.view_perspective='CAMERA'
            space.region_3d.view_camera_zoom=9
            space.clip_end=52000.
            space.clip_start=.055
            space.overlay.show_overlays=False
            space.shading.type='SOLID'
            space.shading.color_type='MATERIAL'
    return cameras


def save(blend, message, name):
    blend=Path(blend).resolve()
    blend.parent.mkdir(exist_ok=True,parents=True)
    prefs=bpy.context.preferences
    prefs.filepaths.save_version=0
    bpy.context.scene.name=name
    note=bpy.data.texts.new("00 · "+name)
    note.write(message)
    scene=bpy.context.scene
    scene['project_note']=message
    scene['credit_map']='© OpenStreetMap contributors · https://www.openstreetmap.org/copyright · ODbL 1.0'
    scene['credit_context']='Contains modified Copernicus Sentinel data 2026'
    from build import pack
    pack()
    assert not bpy.data.libraries
    bpy.ops.wm.save_as_mainfile(filepath=str(blend),relative_remap=False,compress=True)
    print('Saved',blend,blend.stat().st_size,flush=True)


def manifest(shots, directory, rate, w=1920, h=1080):
    """Local matrices, plus intrinsics for a Blender horizontal 36 mm film gate."""
    directory=Path(directory)
    directory.mkdir(exist_ok=True,parents=True)
    timeline=[]
    with (directory/'poses.csv').open('w',newline='',encoding='utf8') as stream:
        writer=csv.writer(stream)
        writer.writerow(['frame','clip','stage','fx_px','fy_px','cx_px','cy_px']+
                        [f'camera_to_world_{i}{j}' for i in range(3) for j in range(4)])
        for shot in shots:
            focal=shot.lens*w/36.
            timeline.append(dict(shot=shot.slug,title=shot.title,caption=shot.caption,
                                 first=shot.start,last=shot.end,stage=shot.stage,
                                 lens_mm=shot.lens,frames=shot.length))
            for t,m in enumerate(shot.matrices,shot.start):
                writer.writerow([t,shot.slug,shot.stage,round(focal,6),round(focal,6),w*.5,h*.5]+
                                [f'{value:.9f}' for value in m[:3].ravel()])
    info=dict(rate=rate,format=[w,h],sensor_fit='horizontal',basis='Blender -Z forward, Y up; metres',
              reference='This is a virtual camera. Coordinates on studio sets are independent.',
              frame_ranges='Inclusive. The separate title card has no camera.',shots=timeline)
    (directory/'shots.json').write_text(json.dumps(info,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
