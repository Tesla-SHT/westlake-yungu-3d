"""Portable 4.5 / 5.x check of the film camera exports and packed dependencies."""
import argparse
import csv
import hashlib
import json
from pathlib import Path
import sys

import bpy
import numpy as np
from mathutils import Quaternion


def tracks(item):
    a=item.animation_data
    for layer in a.action.layers:
        for strip in layer.strips:
            for bag in strip.channelbags:
                yield from bag.fcurves


def sha(path):
    digest=hashlib.sha256()
    with path.open('rb') as stream:
        for block in iter(lambda:stream.read(2**20),b''):
            digest.update(block)
    return digest.hexdigest()


def camera_table(root):
    data=json.loads((root/'shots.json').read_text(encoding='utf8'))
    with (root/'poses.csv').open(encoding='utf8') as source:
        poses={int(r['frame']):r for r in csv.DictReader(source)}
    assert len(poses)==sum(s['frames'] for s in data['shots'])
    for shot in data['shots']:
        yield shot,data['format'],poses,data['rate']


def inspect(path,folders):
    bpy.ops.wm.open_mainfile(filepath=str(path.resolve()),load_ui=False,use_scripts=False)
    scene=bpy.context.scene
    markers={m.frame:m.camera for m in scene.timeline_markers if m.camera}
    assert not bpy.data.libraries and not any(t.use_module for t in bpy.data.texts)
    assert scene.unit_settings.scale_length==1. and scene.render.engine=='CYCLES'
    images=[i for i in bpy.data.images if i.users and i.type not in {'RENDER_RESULT','COMPOSITING'}]
    for im in images:
        assert im.packed_file and im.packed_file.size>0,im.name
        assert im.filepath.startswith('//textures/'),(im.name,im.filepath)
        assert min(im.size)>0,im.name
    assert len(images)==len(set(i.filepath for i in images))
    report=[]
    for folder in folders:
        for shot,raster,poses,fps in camera_table(folder):
            start,end=shot['first'],shot['last']
            slug=shot['shot']
            obj=markers[start]
            assert obj['shot']==slug
            assert obj['first_frame']==start and obj['last_frame']==end
            assert scene.render.fps==fps and scene.render.fps_base==1.
            assert obj.data.sensor_fit=='HORIZONTAL' and obj.data.sensor_width==36.
            fx=obj.data.lens*raster[0]/36.
            assert abs(obj.data.lens-shot['lens_mm'])<1.e-5
            curves=sorted(tracks(obj),key=lambda fc:(fc.data_path,fc.array_index))
            assert len(curves)==7
            max_error=np.zeros(3)
            for frame in range(start,end+1):
                row=poses[frame]
                assert row['clip']==slug
                assert raster[0]*.5==float(row['cx_px']) and raster[1]*.5==float(row['cy_px'])
                ref=np.array([[float(row[f'camera_to_world_{i}{j}']) for j in range(4)] for i in range(3)])
                vals=[fc.evaluate(frame) for fc in curves]
                rot=np.array(Quaternion(vals[3:]).normalized().to_matrix())
                e=np.linalg.norm(np.array(vals[:3])-ref[:,3])
                max_error=np.maximum(max_error,[e,np.abs(rot-ref[:,:3]).max(),abs(fx-float(row['fx_px']))])
            assert max_error[0]<.00025 and max_error[1]<.00001 and max_error[2]<.00075
            for frame in sorted({start,(start+end)//2,end}):
                scene.frame_set(frame)
                assert scene.camera==obj,(frame,obj.name,scene.camera.name)
                if 'framing' in obj:
                    visible=[o for o in scene.objects if o.get('native_snow') and not o.hide_render]
                    assert len(visible)==1 and visible[0].name=='Flurries · '+slug
                    assert list(obj['reference_raster'])==raster
                    assert len(visible[0].data.vertices)>0
                if shot['stage']=='studio':
                    assert {o.get('stage_set') for o in scene.objects if 'stage_set' in o and not o.hide_render}=={slug}
            report.append(dict(shot=slug,first=start,last=end,frames=end-start+1,raster=raster,
                          max_translation_m=max_error[0],max_rot_component=max_error[1],max_focal_px=max_error[2]))
    assert len(report)==len(markers)
    assert len({r['shot'] for r in report})==len(markers)
    report.sort(key=lambda x:x['first'])
    return {'blender':bpy.app.version_string,'scene':scene.name,'sha256':sha(path),'bytes':path.stat().st_size,
            'packed_images':len(images),'objects':len(scene.objects),'fps':scene.render.fps,'linked_files':0,
            'frames':sum(r['frames'] for r in report),'shots':report}


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('blend',type=Path)
    parser.add_argument('report',type=Path)
    parser.add_argument('poses',nargs='+',type=Path)
    args=parser.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else None)
    result=inspect(args.blend,args.poses)
    args.report.write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
    print('Verified',result['blender'],result['scene'],result['frames'],'frames',
          result['packed_images'],'packed images',flush=True)
