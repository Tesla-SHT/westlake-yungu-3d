"""Re-shoot the south gate with a winter set and the exact summer dolly."""
from pathlib import Path
import argparse
import json

import bpy
from mathutils import Matrix


def build(winter, cameras, target):
    if target.exists():
        raise FileExistsError(target)
    bpy.ops.wm.open_mainfile(filepath=str(winter.resolve()), load_ui=False, use_scripts=False)
    scene = bpy.context.scene
    data = json.loads(cameras.read_text(encoding='utf8'))
    frames = data['frames'][120:240]
    assert len(frames)==120 and all(f['shot']=='south-gate' for f in frames)
    scene.frame_set(121)
    for m in list(scene.timeline_markers):
        scene.timeline_markers.remove(m)
    camera = bpy.data.cameras.new('南门 · 同机位入冬')
    lens = frames[0]['K']
    w,h = 1080,1920
    scale = h/data['height']
    camera.sensor_width = 36.
    camera.sensor_fit = 'HORIZONTAL'
    camera.lens = lens[0][0] * scale * 36./w
    camera.shift_y = (lens[1][2]*scale-h/2)/w
    camera.clip_start = .15
    camera.clip_end = 52000.
    camera.dof.use_dof = False
    obj = bpy.data.objects.new('南门 · 同机位入冬 | gate-match', camera)
    obj['shot'] = 'gate-match'
    obj['first_frame'] = 121
    obj['last_frame'] = 240
    obj.rotation_mode = 'QUATERNION'
    scene.collection.objects.link(obj)
    scene.camera = obj
    scene.timeline_markers.new('南门 · 同机位入冬', frame=121).camera = obj
    for pose in frames:
        obj.matrix_world = Matrix(pose['camera_to_world_blender'])
        obj.keyframe_insert(data_path='location',frame=pose['frame'])
        obj.keyframe_insert(data_path='rotation_quaternion',frame=pose['frame'])
    for curve in obj.animation_data.action.fcurves:
        for point in curve.keyframe_points:
            point.interpolation='LINEAR'
    scene.frame_start=121
    scene.frame_end=240
    scene.render.resolution_x=w
    scene.render.resolution_y=h
    scene.frame_set(169)
    target.parent.mkdir(exist_ok=True, parents=True)
    # The camera is an additional, narrowly scoped render pass. The baseline
    # snow particle system is disabled when writing RGB and Z in render.py.
    bpy.ops.wm.save_as_mainfile(filepath=str(target.resolve()), compress=True, relative_remap=False)
    print('Matched winter crop', camera.lens, camera.shift_y, obj.location[:])


if __name__ == '__main__':
    p=argparse.ArgumentParser()
    p.add_argument('winter',type=Path)
    p.add_argument('cameras',type=Path)
    p.add_argument('target',type=Path)
    args=p.parse_args()
    build(args.winter, args.cameras, args.target)
