"""Check control images against geometry from the same packed project.

Unproject random pixel centres using the stored metric Z and the exported
camera. Compare the resulting 3D points to the nearest evaluated triangle
belonging to the recorded assembly ID. Test interior pixels of large static
assemblies only, excluding moving and instanced objects. This checks internal
render alignment, not the accuracy of the reconstruction relative to reality.
"""
import argparse
from collections import Counter
import json
from pathlib import Path
import sys

import bpy
import cv2
from mathutils import Vector
from mathutils.bvhtree import BVHTree
import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'source'))
from render import digest
from schedule import NEAR, FAR
from flight import activate


def read(path):
    image = cv2.imread(str(path), cv2.IMREAD_UNCHANGED)
    if image is None:
        raise FileNotFoundError(path)
    return image


def sample(camera, root, objects, trees, graph, samples):
    frame = camera['frame']
    name = camera['filename']
    ids = read(root / 'objects' / name)
    z = read(root / 'depth' / name)
    normals = read(root / 'normals' / name)
    rng = np.random.default_rng(14272 + frame)
    # Use a deterministic grid of candidates before exact edge checks.
    h, w = ids.shape
    yy = rng.integers(2,h-2,125000)
    xx = rng.integers(2,w-2,len(yy))
    centre = ids[yy,xx]
    keep = (centre != 0) & (z[yy,xx] > 0)
    for dx, dy in ((1,1), (1,-1), (-1,1), (-1,-1)):
        keep &= ids[yy+dy,xx+dx] == centre
    xx, yy, centre = xx[keep], yy[keep], centre[keep]
    keys = Counter(map(int, centre)).most_common()
    K = np.array(camera['K'])
    w2c = np.array(camera['world_to_camera_cv'])
    c2w = np.linalg.inv(w2c)
    normal_rotation = np.array(camera['camera_to_world_blender'])[:3,:3].T
    deviations = []
    agreement = []
    groups = {}
    for key, count in keys:
        if len(groups) >= 8 or count < 40:
            break
        obj = objects[key]
        if obj.hide_render or 'prototype' in obj or obj.animation_data or obj.data.shape_keys:
            continue
        group = obj.users_collection[0].name.split(' · ')[0]
        if group not in {'02','03','04','05','06','07','08','09','10','11','12','13','14','15',
                         '16','17','18','19','20','21','34','35'}:
            continue
        if key not in trees:
            trees[key] = BVHTree.FromObject(obj, graph)
        hits = np.where(centre == key)[0][:samples]
        x, y = xx[hits], yy[hits]
        rays = np.linalg.inv(K) @ np.vstack([x+.5, y+.5, np.ones(len(x))])
        distance = FAR - (FAR-NEAR) * z[y,x].astype(float) / 65535.
        positions = c2w[:3,:3] @ (rays * distance) + c2w[:3,3:4]
        inv = obj.matrix_world.inverted_safe()
        mat = obj.matrix_world
        rotation = np.array(inv.to_3x3()).T
        groups[obj.name] = len(x)
        for position, rgb in zip(positions.T, normals[y,x,::-1]):
            point = Vector(position)
            closest, normal, _, _ = trees[key].find_nearest(inv @ point)
            if closest is None:
                raise ValueError(obj.name)
            deviations.append((point - mat @ closest).length)
            n = normal_rotation @ rotation @ np.array(normal)
            estimated = rgb / 127.5 - 1.
            dot = np.dot(n, estimated) / max(.0001, np.linalg.norm(n) * np.linalg.norm(estimated))
            agreement.append(dot)
    assert deviations, frame
    mm = np.asarray(deviations) * 1000
    dots = np.asarray(agreement)
    return {
        'frame': frame, 'shot': camera['shot'], 'assembly_samples': groups, 'tested': len(mm),
        'median_surface_distance_mm': round(float(np.median(mm)), 4),
        'p95_surface_distance_mm': round(float(np.percentile(mm,95)), 4),
        'fraction_within_15mm': round(float(np.mean(mm < 15.)), 5),
        'median_signed_normal_dot': round(float(np.median(dots)), 5),
        'fraction_normal_dot_above_point9': round(float(np.mean(dots > .9)), 5),
    }


def main(args):
    bpy.ops.wm.open_mainfile(filepath=str(args.blend.resolve()), load_ui=False, use_scripts=False)
    scene = bpy.context.scene
    sequence = json.loads(args.cameras.read_text(encoding='utf-8'))
    config = json.loads((args.production / 'settings.json').read_text())
    assert digest(args.blend) == sequence['source_sha256'] == config['source_sha256']
    assert [sequence['width'], sequence['height']] == config['resolution']
    if config['flight']:
        activate(scene)
    frames = [int(t) for t in args.frames.split(',')]
    table = {item['frame']:item for item in sequence['frames']}
    objects = {o.pass_index:o for o in bpy.data.objects if o.type == 'MESH'}
    trees, reports = {}, []
    graph = bpy.context.evaluated_depsgraph_get()
    for f in frames:
        scene.frame_set(f)
        assert scene.camera['slug'] == table[f]['shot']
        stat = sample(table[f], args.production, objects, trees, graph, args.samples)
        print('Checked', f, {k:v for k,v in stat.items() if k != 'assembly_samples'}, flush=True)
        reports.append(stat)
    result = dict(source_sha256=config['source_sha256'], test='unproject static sample to evaluated triangles',
                  frames=reports, samples=sum(s['tested'] for s in reports))
    args.output.write_text(json.dumps(result, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
    assert min(s['fraction_within_15mm'] for s in reports) > .94
    assert min(s['median_signed_normal_dot'] for s in reports) > .90


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('blend', type=Path)
    parser.add_argument('production', type=Path)
    parser.add_argument('cameras', type=Path)
    parser.add_argument('output', type=Path)
    parser.add_argument('--frames', required=True)
    parser.add_argument('--samples', type=int, default=180)
    main(parser.parse_args())
