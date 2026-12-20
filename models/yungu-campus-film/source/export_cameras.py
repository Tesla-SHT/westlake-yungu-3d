"""Export per-frame calibrated cameras, shot times and ID dictionaries from the packed file.

Matrices in JSON are rows and operate on column vectors. Pixel (0, 0)
denotes the top left corner of the whole image; the centre of the first
sample is (0.5, 0.5). This convention remains valid on a resized full frame.
"""
import argparse
import csv
import json
from pathlib import Path
import re

import bpy
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Vector
import numpy as np

from controls import LABELS
from flight import activate
from render import digest
from schedule import FPS, NEAR, FAR
from siteplan import INFO


BLENDER_TO_CV = np.diag([1., -1., -1., 1.])


def write_json(path, data, *, indent=2):
    path.parent.mkdir(exist_ok=True, parents=True)
    path.write_text(json.dumps(data, indent=indent, ensure_ascii=False, allow_nan=False) + '\n', encoding='utf-8')


def export_scene(output, source_hash):
    meshes = sorted((o for o in bpy.data.objects if o.type == 'MESH'), key=lambda o: o.pass_index)
    info = {
        'source_sha256': source_hash,
        'survey': False,
        'map': INFO,
        'units': 'metres',
        'world': 'Blender, right handed, +X east / +Y north / +Z up, nominal main pavement Z = 0',
        'depth': {
            'type': 'uint16 PNG, near is white',
            'axis': 'distance along optical axis, metres',
            'near': NEAR, 'far': FAR,
            'decode': f'{FAR} - {FAR-NEAR} * value / 65535',
            'zero': 'background or clipped at / beyond the far bound',
        },
        'normals': {
            'type': 'RGB8 PNG', 'space': 'camera, +X right / +Y up / +Z toward viewer',
            'decode': 'normalise(RGB / 127.5 - 1), ignore sky',
            'background': [128, 128, 128],
        },
        'classes': {
            'type': 'uint8 PNG, semantic classes assigned by material and assembly',
            'palette': [
                dict(id=i, key=key, name=name, color_srgb='#' + color)
                for i, (key, name, color) in enumerate(LABELS)
            ],
        },
        'objects': {
            'type': 'uint16 PNG, assembly or shared prototype ID. Instances may share an ID.',
            'background': 0, 'lookup': 'objects.json',
        },
        'copyright': [
            '© OpenStreetMap contributors · https://www.openstreetmap.org/copyright · ODbL 1.0',
            'Contains modified Copernicus Sentinel data 2026.',
            'Terrain includes Mapzen / Tilezen Terrarium elevation data.',
        ],
    }
    write_json(output / 'scene.json', info)
    objects = {}
    for obj in meshes:
        record = dict(name=obj.name, collections=[c.name for c in obj.users_collection])
        if 'class_override' in obj:
            record['class_id'] = int(obj['class_override'])
        else:
            record['material_classes'] = sorted({m.pass_index for m in obj.data.materials if m})
        if 'osm_ways' in obj:
            record['osm_ways'] = list(map(int, re.findall(r'\d+', obj['osm_ways'])))
        key = str(obj.pass_index)
        if key in objects or obj.pass_index == 0:
            raise ValueError('Reused or missing ID on ' + obj.name)
        objects[key] = record
    write_json(output / 'objects.json', objects)


def intrinsics(cam, graph, w, h):
    P = np.array(cam.calc_matrix_camera(graph, x=w, y=h, scale_x=1., scale_y=1.))
    if cam.data.type == 'ORTHO':
        return np.array([[w * P[0,0] / 2., 0., w * (1 + P[0,3]) / 2.],
                         [0., h * P[1,1] / 2., h * (1 - P[1,3]) / 2.],
                         [0., 0., 1.]])
    return np.array([[w * P[0,0] / 2., 0., w * (1 - P[0,2]) / 2.],
                     [0., h * P[1,1] / 2., h * (1 + P[1,2]) / 2.],
                     [0., 0., 1.]])


def check_projection(scene, camera, K, w2c):
    # Compare projections including the off-centre principal point against
    # Blender's own renderer conventions for all frames, not only key poses.
    size = np.array([scene.render.resolution_x, scene.render.resolution_y])
    worst = 0.
    for local in [(0, 0, -80.), (15., 7., -73.), (-12., -7., -91.)]:
        point = camera.matrix_world @ Vector(local)
        u, v, z = world_to_camera_view(scene, camera, point)
        cv = (w2c @ np.array([*point, 1.]))[:3]
        if abs(z - cv[2]) > .001:
            raise AssertionError((camera.name, 'depth', z, cv[2]))
        if camera.data.type == 'ORTHO':
            cv[2] = 1.
        pix = K @ cv
        residual = np.array([u, 1 - v]) * size - pix[:2] / pix[2]
        worst = max(worst, float(np.linalg.norm(residual)))
    if worst > .02:
        raise AssertionError((camera.name, 'reprojection', worst))
    return worst


def evaluate(scene, camera, graph):
    w, h = scene.render.resolution_x, scene.render.resolution_y
    K = intrinsics(camera, graph, w, h)
    c2w = np.array(camera.matrix_world.normalized())
    w2c = BLENDER_TO_CV @ np.linalg.inv(c2w)
    error = check_projection(scene, camera, K, w2c)
    result = {
        'K': K.round(8).tolist(),
        'world_to_camera_cv': w2c.round(10).tolist(),
        'camera_to_world_blender': c2w.round(10).tolist(),
    }
    return result, error


def shot_info(camera):
    return dict(camera=camera.name, slug=camera['slug'], lighting=camera['lighting'],
                first=camera['first_frame'], last=camera['last_frame'],
                lens_mm=round(camera.data.lens, 6), sensor_width_mm=camera.data.sensor_width,
                dof=bool(camera.data.dof.use_dof), focus_m=round(camera.data.dof.focus_distance, 3))


def export_sequence(scene, folder, source_hash):
    render = scene.render
    assert render.pixel_aspect_x == render.pixel_aspect_y and render.resolution_percentage == 100
    assert render.fps / render.fps_base == FPS
    first = int(scene.frame_start)
    last = int(scene.frame_end)
    graph = bpy.context.evaluated_depsgraph_get()
    frames, rows, shots = [], [], {}
    worst = 0.
    for frame in range(first, last + 1):
        scene.frame_set(frame)
        camera = scene.camera
        if not camera['first_frame'] <= frame <= camera['last_frame']:
            raise ValueError(f'Unexpected camera {camera.name} on frame {frame}')
        slug = camera['slug']
        if slug not in shots:
            shots[slug] = shot_info(camera)
        values, err = evaluate(scene, camera, graph)
        worst = max(worst, err)
        stamp = round((frame - first) / FPS, 9)
        frames.append(dict(frame=frame, index=frame-first, seconds=stamp, shot=slug,
                           filename=f'Yungu_{frame:04d}.png', **values))
        K, M = values['K'], np.array(values['camera_to_world_blender'])
        rows.append([frame, stamp, slug, *M[:3, 3], *-M[:3, 2], *M[:3, 1],
                     K[0][0], K[1][1], K[0][2], K[1][2]])
        if frame % 120 == 0:
            print('Camera', frame, slug, 'maximum projection deviation', round(worst, 5), flush=True)
    sequence = {
        'source_sha256': source_hash, 'width': render.resolution_x, 'height': render.resolution_y,
        'fps': FPS, 'frame_start': first, 'frame_end': last, 'frame_count': len(frames),
        'pixel_convention': 'top left corner (0,0), first pixel centre (.5,.5), +v down',
        'projection': 'pixel_h = K @ (world_to_camera_cv @ [east,north,up,1])[:3]; pixel = pixel_h[:2] / pixel_h[2]',
        'cv': '+X right, +Y down, +Z forward, matrix rows multiply column vectors',
        'blender': '+X right, +Y up, -Z forward, translation is eye position in metres',
        'max_test_projection_error_px': worst, 'shots': list(shots.values()), 'frames': frames,
    }
    write_json(folder / 'cameras.json', sequence, indent=None)
    with (folder / 'poses.csv').open('w', newline='', encoding='utf-8') as stream:
        writer = csv.writer(stream)
        writer.writerow(['frame','seconds','shot','x_m','y_m','z_m','forward_x','forward_y',
                         'forward_z','up_x','up_y','up_z','fx_px','fy_px','cx_px','cy_px'])
        writer.writerows(rows)
    write_json(folder / 'shots.json', {key:value for key,value in sequence.items() if key != 'frames'})


def export(path, output):
    bpy.ops.wm.open_mainfile(filepath=str(path.resolve()), load_ui=False, use_scripts=False)
    scene = bpy.context.scene
    source_hash = digest(path)
    export_scene(output, source_hash)
    scouts = []
    for obj in sorted(scene.objects, key=lambda o:o.name):
        if obj.type == 'CAMERA' and obj.name.startswith('Scout ·'):
            values, error = evaluate(scene, obj, bpy.context.evaluated_depsgraph_get())
            if obj.data.type == 'ORTHO':
                scouts.append(dict(camera=obj.name, projection='orthographic',
                                   ortho_width_m=obj.data.ortho_scale, formula='pixel_h = K @ [X_cv, Y_cv, 1]', **values))
            else:
                scouts.append(dict(camera=obj.name, projection='perspective', lens_mm=obj.data.lens, **values))
    write_json(output / 'scouts.json', dict(width=scene.render.resolution_x, height=scene.render.resolution_y,
               cameras=scouts, source_sha256=source_hash))
    export_sequence(scene, output / 'main', source_hash)
    activate(scene)
    export_sequence(scene, output / 'flight', source_hash)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('blend', type=Path)
    parser.add_argument('output', type=Path)
    args = parser.parse_args()
    export(args.blend, args.output)
