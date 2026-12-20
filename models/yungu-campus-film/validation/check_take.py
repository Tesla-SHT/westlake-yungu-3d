"""Check the walk-to-Blender round trip on a local camera take."""
import argparse
import hashlib
import importlib.util
import json
import math
from pathlib import Path
import sys

import bpy
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Vector, Quaternion


def check(args):
    spec = importlib.util.spec_from_file_location('walk_import', args.importer)
    importer = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(importer)
    data = importer.read_take(args.take)
    file = args.folder/data['scene']
    assert file in (args.folder/'Yungu-Campus.blend', args.folder/'winter'/'Yungu-Snow.blend')
    bpy.ops.wm.open_mainfile(filepath=str(file.resolve()), load_ui=False, use_scripts=False)
    source = bpy.context.scene
    old = (source.frame_start, source.frame_end, source.camera.name, len(source.objects),
           [m.name for m in source.timeline_markers], source.render.filepath)
    scene = importer.import_take(args.take)
    assert scene != source
    assert old == (source.frame_start, source.frame_end, source.camera.name, len(source.objects),
                   [m.name for m in source.timeline_markers], source.render.filepath)
    assert len(scene.timeline_markers)==1 and scene.timeline_markers[0].camera==scene.camera
    assert [scene.render.resolution_x, scene.render.resolution_y]==data['size']
    assert scene.frame_end-scene.frame_start+1==len(data['frames'])
    assert scene.render.fps==data['fps']==24
    cam = scene.camera
    curves = [*importer.curves(cam),*importer.curves(cam.data)]
    assert len(curves)==8
    maximum = 0.
    for i, row in enumerate(data['frames']):
        frame = scene.frame_start+i
        for c in curves:
            if c.data_path == 'lens':
                expected = 12/math.tan(math.radians(row[7]/2))
            else:
                expected = row[c.array_index + (3 if c.data_path=='rotation_quaternion' else 0)]
            maximum=max(maximum,abs(c.evaluate(frame)-expected))
    assert maximum < .00025
    pixel = 0.
    width, height = data['size']
    for i in sorted({0,len(data['frames'])//2,len(data['frames'])-1}):
        row = data['frames'][i]
        scene.frame_set(scene.frame_start+i)
        assert scene.camera == cam
        origin, rotation = Vector(row[:3]), Quaternion(row[3:7]).normalized()
        bound = math.tan(math.radians(row[7]/2))
        for x, y in ((.5,.5),(.17,.81),(.94,.27)):
            local = Vector(((x*2-1)*width/height*bound,(y*2-1)*bound,-1))*37.
            p = world_to_camera_view(scene,cam,origin+rotation@local)
            pixel = max(pixel, abs(p.x-x)*width, abs(p.y-y)*height)
    assert pixel < .1, pixel
    if data['weather']=='snow':
        flurry=next(o for o in scene.objects if o.name.startswith('飘雪 · 漫游运镜'))
        assert len(flurry.data.vertices)>0 and flurry.modifiers[0].node_group
        mod=flurry.modifiers[0]
        key=mod.node_group.interface.items_tree['Shot start'].identifier
        if hasattr(getattr(mod,'properties',None),'inputs'):
            start=getattr(mod.properties.inputs,key).value
        else:
            start=mod[key]
        assert start==scene.frame_start and not flurry.hide_render
        scene.frame_set(scene.frame_start)
        graph=bpy.context.evaluated_depsgraph_get()
        preview=flurry.evaluated_get(graph)
        assert not preview.hide_render and not preview.hide_viewport
        coords=[v.co for v in flurry.data.vertices]
        assert any((p-scene.camera.location).length<4. for p in coords)
        assert all(c.exclude for c in scene.view_layers[0].layer_collection.children
                   if c.name.startswith('00X · Native snowfall'))
    result = dict(blender=bpy.app.version_string, source=file.name, original_preserved=True,
                  sha256=hashlib.sha256(args.take.read_bytes()).hexdigest(),
                  importer=hashlib.sha256(args.importer.read_bytes()).hexdigest(),
                  weather=data['weather'], raster=data['size'], frames=len(data['frames']), fps=24,
                  max_key_error=maximum, max_projection_error_px=pixel)
    args.report.write_text(json.dumps(result,indent=2,ensure_ascii=False)+'\n','utf8')
    print('Verified browser take',result,flush=True)


if __name__=='__main__':
    p=argparse.ArgumentParser()
    for key in ('folder','importer','take','report'):
        p.add_argument(key,type=Path)
    check(p.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else None))
