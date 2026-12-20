"""Reinstall the 4:3 take in the original sets. Compare all 288 camera poses."""
import argparse
import importlib.util
import json
from pathlib import Path
import sys

import bpy
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Vector
import numpy as np


def signature(scene):
    return (scene.name,scene.camera.name,len(scene.objects),tuple(m.name for m in scene.timeline_markers),
            scene.frame_start,scene.frame_end,scene.render.filepath,scene.render.resolution_x,
            scene.render.resolution_y,tuple(k.exclude for k in scene.view_layers[0].layer_collection.children))


def run(folder, package, report):
    importer = package/'install_axis.py'
    spec=importlib.util.spec_from_file_location('south_retake',importer)
    library=importlib.util.module_from_spec(spec)
    previous=sys.dont_write_bytecode
    try:
        sys.dont_write_bytecode=True
        spec.loader.exec_module(library)
    finally:
        sys.dont_write_bytecode=previous
    takes=json.loads((package/'cameras.json').read_text(encoding='utf8'))['frames']
    error=0.
    projection=0.
    total=0
    for file,count in [('Yungu-Campus.blend',1),('winter/Yungu-Snow.blend',2)]:
        bpy.ops.wm.open_mainfile(filepath=str((folder/file).resolve()),use_scripts=False,load_ui=False)
        source=bpy.context.scene
        old=signature(source)
        scenes=library.install(package/'cameras.json')
        assert len(scenes)==count and old==signature(source)
        for scene in scenes:
            assert scene!=source and scene.frame_end-scene.frame_start==95
            assert scene.render.resolution_x==1920 and scene.render.resolution_y==1440
            assert not scene.render.use_overwrite
            if bpy.context.window:
                bpy.context.window.scene=scene
            bpy.context.view_layer.update()
            for frame in range(scene.frame_start,scene.frame_end+1):
                scene.frame_set(frame)
                row=takes[total]
                assert frame==row['frame']
                matrix=scene.camera.matrix_world
                error=max(error,float(np.abs(np.array(matrix)-row['camera_to_world_blender']).max()))
                k=np.asarray(row['K'])
                for x,y in ((0.5,0.5),(960,720),(1919.5,1439.5)):
                    local=Vector(((x-k[0,2])/k[0,0],-(y-k[1,2])/k[1,1],-1.))*260
                    point=world_to_camera_view(scene,scene.camera,matrix@local)
                    projection=max(projection,abs(point.x*1920-x),abs((1-point.y)*1440-y))
                total+=1
        assert signature(source)==old
        print('Checked',file,total,error,projection,flush=True)
    assert total==288 and error<.001 and projection<.01
    result=dict(blender=bpy.app.version_string,original_preserved=True,scenes=3,
                frames=total,maximum_pose_component=error,max_projection_error_px=projection)
    report.write_text(json.dumps(result,indent=2)+'\n',encoding='utf8')


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('delivery',type=Path)
    parser.add_argument('axis',type=Path)
    parser.add_argument('report',type=Path)
    options=parser.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else None)
    run(options.delivery,options.axis,options.report)
