"""Compare the portrait winter take against a central crop of the 4K summer dolly."""
import argparse
import hashlib
import json
from pathlib import Path
import sys

import bpy
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Matrix, Vector


def check(root, report):
    source = root / 'winter' / 'South-Gate-Match.blend'
    cameras = json.loads((root / 'ai' / 'main' / 'cameras.json').read_text(encoding='utf8'))
    bpy.ops.wm.open_mainfile(filepath=str(source.resolve()), load_ui=False, use_scripts=False)
    scene = bpy.context.scene
    camera = scene.camera
    width, height = scene.render.resolution_x, scene.render.resolution_y
    assert (width, height, scene.render.fps) == (1080, 1920, 24)
    assert scene.render.resolution_percentage == 100
    assert (scene.frame_start, scene.frame_end) == (121, 240)
    assert camera.get('shot') == 'gate-match'
    assert len(scene.timeline_markers) == 1 and scene.timeline_markers[0].camera == camera
    assert not bpy.data.libraries and not any(t.use_module for t in bpy.data.texts)
    images = [i for i in bpy.data.images if i.users and i.type not in {'RENDER_RESULT', 'COMPOSITING'}]
    for im in images:
        assert im.packed_file and im.packed_file.size > 0 and min(im.size) > 0, im.name
        assert im.filepath.startswith('//textures/')
    scale = height / cameras['height']
    offset = (cameras['width'] * scale - width) * .5
    poses = cameras['frames'][120:240]
    assert len(poses) == 120
    pixel_error = 0.
    translation = 0.
    rotation = 0.
    for number, pose in enumerate(poses, 121):
        assert pose['frame'] == number and pose['shot'] == 'south-gate'
        scene.frame_set(number)
        assert scene.camera == camera
        ref = Matrix(pose['camera_to_world_blender'])
        translation = max(translation, (camera.matrix_world.translation - ref.translation).length)
        rotation = max(rotation, max(abs(camera.matrix_world[r][c]-ref[r][c]) for r in range(3) for c in range(3)))
        K = pose['K']
        for u, v, depth in ((.1, .1, 12.), (.9, .9, 24.), (.5, .5, 60.), (.2, .7, 105.)):
            x = ((u*width + offset)/scale - K[0][2]) / K[0][0]
            y = (v*height/scale - K[1][2]) / K[1][1]
            point = ref @ (Vector((x, -y, -1.)) * depth)
            result = world_to_camera_view(scene, camera, point)
            pixel_error = max(pixel_error, abs(result.x-u)*width, abs(1-result.y-v)*height)
    assert translation < .00025 and rotation < .00001 and pixel_error < .1, (translation, rotation, pixel_error)
    with source.open('rb') as stream:
        checksum = hashlib.file_digest(stream, 'sha256').hexdigest()
    data = dict(blender=bpy.app.version_string, file=source.name, sha256=checksum,
                packed_images=len(images), linked_files=0, frames=len(poses), master=[121,240],
                social_winter_extract=[169,216], raster=[width,height], fps=24,
                max_projection_error_px=pixel_error, max_rotation_component=rotation,
                max_translation_m=translation)
    report.write_text(json.dumps(data, indent=2, ensure_ascii=False)+'\n', encoding='utf8')
    print('Checked matched take', data)


if __name__ == '__main__':
    cli = argparse.ArgumentParser()
    cli.add_argument('root', type=Path)
    cli.add_argument('report', type=Path)
    args = cli.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else None)
    check(args.root, args.report)
