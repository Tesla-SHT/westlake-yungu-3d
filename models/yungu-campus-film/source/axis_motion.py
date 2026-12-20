"""Install a single 12-second south-axis dolly in copies of the delivered sets.

The camera passes through the reference scout at presentation frame 144.
World X/Y/Z, vertical shift and common aperture are kept across weather cuts.
Only the production folder receives new blend files.
"""
from argparse import ArgumentParser
from pathlib import Path

import bpy
import numpy as np

from activity import channels
from encode import load, write_json, checksum
from export_cameras import evaluate
from landmark_view import select_scene

SEGMENTS = {'day': [(132,0)], 'snow': [(204,96),(1038,192)]}
LENGTH = 96
WIDTH, HEIGHT = 1920,1440
TRACK = np.array([12.,54.,-18.])


def origin(anchor, index):
    return anchor + (index-144)/288 * TRACK


def create(delivery, directory, style):
    output = directory / ('south-'+style+'.blend')
    camera_file = output.with_suffix('.json')
    if output.exists() or camera_file.exists():
        raise FileExistsError('Use a fresh output location for '+style)
    scene, source, _ = select_scene(delivery, 'axis-day' if style=='day' else 'axis-winter')
    directory.mkdir(parents=True,exist_ok=True)
    camera = scene.camera
    base = np.asarray(camera.matrix_world)[:3,3].copy()
    reference = load(delivery/'ai/landmarks/axis-day/camera.json')
    target = np.array(reference['K'])
    target[:2] *= WIDTH/reference['width']
    camera.name = '中轴入冬 · south-axis-'+style
    camera['shot'] = 'south-axis-'+style
    camera['first_frame'] = SEGMENTS[style][0][0]
    camera['last_frame'] = SEGMENTS[style][-1][0]+LENGTH-1
    scene.render.resolution_x=WIDTH
    scene.render.resolution_y=HEIGHT
    scene.render.resolution_percentage=100
    scene.frame_start=camera['first_frame']
    scene.frame_end=camera['last_frame']
    for start,index in SEGMENTS[style]:
        for delta in (-2,LENGTH+1):
            camera.location=origin(base,index+delta)
            camera.keyframe_insert(data_path='location',frame=start+delta)
    for curve in channels(camera):
        for key in curve.keyframe_points:
            key.interpolation='LINEAR'
    cameras = []
    for start,index in SEGMENTS[style]:
        for t in range(LENGTH):
            frame = start+t
            scene.frame_set(frame)
            assert scene.camera==camera
            meta, err = evaluate(scene, camera, bpy.context.evaluated_depsgraph_get())
            point = np.array(meta['camera_to_world_blender'])[:3,3]
            assert np.max(np.abs(point-origin(base,index+t)))<.0002
            assert np.max(np.abs(np.array(meta['K'])-target))<.002
            if index+t==144:
                assert np.max(np.abs(np.array(meta['camera_to_world_blender'])-
                                     np.array(reference['camera_to_world_blender'])))<.0002
            cameras.append(dict(frame=frame,index=index+t,residual_px=float(err),**meta))
    scene.frame_set(scene.frame_start)
    bpy.ops.wm.save_as_mainfile(filepath=str(output.resolve()),compress=True,relative_remap=False)
    write_json(camera_file,dict(source=source,source_sha256=checksum(delivery/source),
                               width=WIDTH,height=HEIGHT,fps=24,frames=cameras))
    print('Installed',style,len(cameras),flush=True)


if __name__=='__main__':
    command=ArgumentParser(description=__doc__)
    command.add_argument('delivery',type=Path)
    command.add_argument('output',type=Path)
    command.add_argument('style',choices=['day','snow'])
    args=command.parse_args()
    create(args.delivery,args.output,args.style)
