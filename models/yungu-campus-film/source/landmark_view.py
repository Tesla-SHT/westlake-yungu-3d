"""Render reference-aligned stills directly from the delivered Blender projects.

Produce one image per invocation so separate GPUs can work on different
targets. No photograph or video is required by this program.
"""
from argparse import ArgumentParser
from pathlib import Path
from tempfile import TemporaryDirectory
from types import SimpleNamespace
import csv
import time

import bpy
import cv2
from mathutils import Matrix
import numpy as np

from controls import file_output
from encode import checksum, load, write_json
from export_cameras import evaluate
from render import initialise_devices, configure

PLACES={
    'axis-day':('Yungu-Campus.blend',180),
    'axis-dusk':('Yungu-Campus.blend',1280),
    'axis-winter':('winter/Yungu-Snow.blend',252),
    'library':('FPV/Westlake-FPV.blend',1671),
    'night':('FPV/Westlake-FPV.blend',7500)
}


def select_scene(root,view):
    source,frame=PLACES[view]
    bpy.ops.wm.open_mainfile(filepath=str((root/source).resolve()),load_ui=False,use_scripts=False)
    scene=bpy.context.scene
    scene.frame_set(frame)
    if view.startswith('axis'):
        # The image-space fit uses all four corners of the 4:3 reference.
        scans=load(root/'ai/scouts.json')
        shot=next(c for c in scans['cameras'] if c['camera']=='Scout · South axis')
        k=np.asarray(shot['K'])
        width=scans['width']
        for marker in list(scene.timeline_markers):
            scene.timeline_markers.remove(marker)
        lens=bpy.data.cameras.new('South axis, matched 4 by 3')
        cam=bpy.data.objects.new('South axis, matched 4 by 3',lens)
        scene.collection.objects.link(cam)
        lens.sensor_fit='HORIZONTAL'
        lens.sensor_width=36.
        lens.lens=shot['lens_mm']
        lens.shift_x=.5-k[0,2]/width
        lens.shift_y=(k[1,2]-scans['height']*.5)/width
        lens.clip_start=.12
        lens.clip_end=52000.
        cam.matrix_world=Matrix(shot['camera_to_world_blender'])
        scene.camera=cam
        for group in scene.collection.children:
            if group.name.startswith('00X · Native snowfall'):
                group.hide_render=True
                group.hide_viewport=True
    scene.frame_set(frame)
    bpy.context.view_layer.update()
    return scene,source,frame


def calibration(root,view,scene,frame):
    w,h=scene.render.resolution_x,scene.render.resolution_y
    camera=scene.camera
    measurement,projection_error=evaluate(scene,camera,bpy.context.evaluated_depsgraph_get())
    if view.startswith('axis'):
        obs=load(root/'review/south-axis.json')
        expected=np.array(obs['K'])
        expected[:2]*=w/obs['annotation_size'][0]
        assert np.max(np.abs(expected-np.array(measurement['K'])))<.002
        checks=load(root/'ai/scouts.json')['cameras']
        target=next(p['camera_to_world_blender'] for p in checks if p['camera']=='Scout · South axis')
    else:
        with (root/'FPV/poses.csv').open(newline='',encoding='utf8') as handle:
            row=list(csv.reader(handle))[frame+1]
        assert int(row[0])==frame
        x,y,cx,cy=map(float,row[3:7])
        expected=np.array([[x,0,cx],[0,y,cy],[0,0,1.]])
        expected[:2]*=w/1920
        assert np.max(np.abs(expected-np.array(measurement['K'])))<.003
        target=np.eye(4)
        target[:3]=np.array(row[7:],float).reshape(3,4)
    pose_error=float(np.max(np.abs(np.asarray(measurement['camera_to_world_blender'])-target)))
    assert pose_error<.001
    return dict(frame=frame,width=w,height=h,camera=camera.name,
                source_pose_delta=pose_error,projection_error_px=projection_error,
                lens_mm=camera.data.lens,axis_shift=[camera.data.shift_x,camera.data.shift_y],
                depth_encoding='Camera Z metres = 1600 - 1599.75 * p / 65535. Zero is invalid.',
                **measurement)


def render(args):
    started=time.monotonic()
    view=args.view
    root=args.delivery
    output=args.target/view
    stamp=output/'camera.json'
    if stamp.exists():
        data=load(stamp)
        assert data['samples']==args.samples and data['width']==args.width
        for name in ('rgb','depth'):
            assert data[name]==checksum(output/(name+'.png'))
        print('Verified existing',view)
        return
    scene,source,frame=select_scene(root,view)
    settings=SimpleNamespace(
        width=args.width,height=args.width*3//4 if view.startswith('axis') else args.width*9//16,
        samples=args.samples,minimum=min(args.samples,10),threads=6,bounces=5,threshold=.025,
        denoiser=None,backend=args.backend,match=args.match,rgb_z=True,rgb_only=False,shutter=0.)
    graph=scene.node_tree
    if not any(n.type=='OUTPUT_FILE' and Path(n.base_path).name=='depth' for n in graph.nodes):
        file_output(graph,graph.nodes['1 near · 0 at 1600 m'].outputs[0],'depth',-244,-571,bits=16)
    scene.view_layers[0].use_pass_z=True
    gpu=initialise_devices(settings,scene)
    args.target.mkdir(parents=True,exist_ok=True)
    with TemporaryDirectory(dir=args.target) as tmp:
        job=Path(tmp)
        configure(scene,settings,job)
        scene.render.filepath=str(job/'rgb.png')
        scene.render.use_persistent_data=False
        meta=calibration(root,view,scene,frame)
        print('Calibrated',view,frame,meta['width'],meta['height'],meta['projection_error_px'],flush=True)
        if args.check_only:
            return
        bpy.ops.render.render(write_still=True)
        assert scene.camera.name==meta['camera']
        depth,=(job/'depth').glob('*.png')
        depth.rename(job/'depth.png')
        meta.update(source=source,source_sha256=checksum(root/source),samples=args.samples,engine='Cycles',
                    blender=bpy.app.version_string,position='east north up, metres')
        for name in ('rgb','depth'):
            file=job/(name+'.png')
            image=cv2.imread(str(file),cv2.IMREAD_UNCHANGED)
            assert image.shape[:2]==(settings.height,settings.width)
            if name=='rgb':
                assert image.dtype==np.uint8 and image.ndim==3 and np.std(image)>8
            else:
                assert image.dtype==np.uint16 and image.ndim==2 and np.count_nonzero(image)>1000
            meta[name]=checksum(file)
        output.mkdir(exist_ok=True)
        for name in ('rgb','depth'):
            (job/(name+'.png')).replace(output/(name+'.png'))
        write_json(stamp,meta)
    print('Completed',view,gpu,round(time.monotonic()-started,2),'s',flush=True)


if __name__=='__main__':
    parser=ArgumentParser(description=__doc__)
    parser.add_argument('delivery',type=Path)
    parser.add_argument('target',type=Path)
    parser.add_argument('view',choices=PLACES)
    parser.add_argument('--width',type=int,default=3840)
    parser.add_argument('--samples',type=int,default=96)
    parser.add_argument('--backend',choices=['CPU','OPTIX','CUDA'],default='OPTIX')
    parser.add_argument('--match',default='')
    parser.add_argument('--check-only',action='store_true')
    args=parser.parse_args()
    assert args.width%16==0 and args.samples>0
    render(args)
