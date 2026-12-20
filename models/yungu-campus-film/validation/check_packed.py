"""Read-only portability checks. Run in Blender background mode or Python with bpy."""
import hashlib
import json
from pathlib import Path
import sys

import bpy


def inspect(path):
    bpy.ops.wm.open_mainfile(filepath=str(path.resolve()),load_ui=False,use_scripts=False)
    scene=bpy.context.scene
    images=[im for im in bpy.data.images if im.users and im.type not in {'RENDER_RESULT','COMPOSITING'}]
    def packed(im):
        return im.packed_file and im.packed_file.size and im.filepath.startswith('//textures/')
    assert all(packed(im) for im in images), [im.name for im in images if not packed(im)]
    assert len(images)>=19 and len({im.filepath for im in images})==len(images)
    assert not bpy.data.libraries
    assert not any(t.use_module for t in bpy.data.texts)
    drivers=[]
    for attr in bpy.data.bl_rna.properties:
        if attr.type!='COLLECTION':continue
        for item in getattr(bpy.data,attr.identifier):
            data=getattr(item,'animation_data',None)
            if data and len(data.drivers):drivers.append(item.name)
    assert not drivers,drivers
    markers=sorted(scene.timeline_markers,key=lambda m:m.frame)
    assert [m.frame for m in markers]==list(range(1,1441,120))
    assert all(m.camera and m.camera.animation_data for m in markers)
    assert scene.frame_end==1440 and scene.frame_start==1
    assert (scene.render.fps,scene.render.fps_base)==(24,1)
    assert (scene.render.resolution_x,scene.render.resolution_y)==(3840,2160)
    assert scene.render.resolution_percentage==100
    assert scene.render.engine=='CYCLES'
    assert scene.unit_settings.scale_length==1
    assert 'Yungu · 使用说明' in bpy.data.texts
    opt=[o for o in scene.objects if o.name.startswith('Flight ·')]
    assert len(opt)==1 and opt[0].animation_data
    geom=[o for o in bpy.data.objects if o.type=='MESH']
    assert all(o.pass_index>0 for o in geom)
    assert len(set(o.pass_index for o in geom))==len(geom)
    for marker in markers:
        scene.frame_set(marker.frame)
        assert scene.camera==marker.camera and marker.camera.get('first_frame')==marker.frame
        start=scene.camera.matrix_world.translation.copy()
        scene.frame_set(marker.frame+119)
        assert (start-scene.camera.matrix_world.translation).length>1.
    # Access image pixels via Blender to ensure external paths are unnecessary.
    sizes=[]
    for im in images:
        w,h=tuple(im.size)
        assert w*h>0,(im.name,w,h)
        sizes.append(w*h)
    sha=hashlib.sha256()
    with path.open('rb') as f:
        for chunk in iter(lambda:f.read(2**20),b''):sha.update(chunk)
    return dict(blender=bpy.app.version_string,sha256=sha.hexdigest(),bytes=path.stat().st_size,
                scene=scene.name,objects=len(scene.objects),meshes_with_ids=len(geom),
                unique_mesh_faces=sum(len(o.polygons) for o in bpy.data.meshes),
                cameras=len(bpy.data.cameras),main_shots=len(markers),other_flights=len(opt),
                instances_at_scatter_points=sum(len(o.data.vertices) for o in geom if 'prototype' in o),
                images=len(images),packed_image_pixels=sum(sizes),
                libraries=len(bpy.data.libraries),drivers=drivers,autostart_scripts=0,
                material_count=len(bpy.data.materials),collection_count=len(bpy.data.collections),
                markers_valid=True)


if __name__=='__main__':
    args=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else sys.argv[1:]
    stats=inspect(Path(args[0]))
    output=json.dumps(stats,ensure_ascii=False,indent=2)
    if len(args)>1:Path(args[1]).write_text(output+'\n',encoding='utf-8')
    print(output)
