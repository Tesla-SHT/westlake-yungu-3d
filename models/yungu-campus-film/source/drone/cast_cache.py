"""Cache the original, retimed FPV cast for offline EGL rendering.

Only the data in the packed FPV master are used. The point colours are
area-independent samples of the original material at mesh UVs. Object poses
and absolute shape-key clocks are read from the Blender action channels.
"""
from argparse import ArgumentParser
from pathlib import Path
from functools import lru_cache

import bpy
import numpy as np

from activity import channels
from encode import checksum, write_json
from web import layer, read_vector

END=7584


@lru_cache(maxsize=4)
def image_colours(name):
    image=bpy.data.images[name]
    width,height=image.size
    field=np.empty((height,width,image.channels),'f4')
    image.pixels.foreach_get(field.ravel())
    return field[:,:,:3]


def colours(mesh, indices):
    triangle_loops=read_vector(mesh.loop_triangles,'loops',dtype=np.int32)
    uvs=read_vector(mesh.uv_layers.active.data,'uv',2)[triangle_loops] if mesh.uv_layers.active else None
    materials=read_vector(mesh.loop_triangles,'material_index',1,np.int32).ravel()
    table=np.zeros((len(mesh.vertices),4),'f4')
    for i,mat in enumerate(mesh.materials):
        use = materials==i
        if not use.any():
            continue
        ids=indices[use].ravel()
        base=mat.diffuse_color[:3]
        image=None
        if mat.node_tree:
            for node in mat.node_tree.nodes:
                if node.type=='TEX_IMAGE' and node.image and node.image.colorspace_settings.name=='sRGB':
                    image=node.image
                    break
                if node.type=='BSDF_PRINCIPLED' and not node.inputs['Base Color'].is_linked:
                    base=node.inputs['Base Color'].default_value[:3]
        if image and uvs is not None:
            raster=image_colours(image.name)
            x,y=(np.mod(uvs[use].reshape(-1,2),1.)*np.array(image.size)).astype('i4').T
            table[ids,:3]=raster[y,x]
        else:
            table[ids,:3]=base
        if 'paint_body' in mat.name or 'painted' in mat.name:
            table[ids,3]=1.
        if 'glass' in mat.name:
            table[ids,:3]=(.023,.058,.081)
        if 'tire' in mat.name:
            table[ids,:3]=(.025,.026,.029)
    if 'fabric_tint' in mesh.attributes:
        attr=mesh.attributes['fabric_tint']
        table[:,3]=read_vector(attr.data,'value',1)[:,0]
    return table


def geometry(mesh, folder, number):
    file=folder/f'asset-{number:02d}.npz'
    ids=read_vector(mesh.loop_triangles,'vertices',dtype=np.int32)
    tint=colours(mesh,ids)
    if mesh.shape_keys:
        shapes=mesh.shape_keys
        assert not shapes.use_relative
        (curve,)=channels(shapes)
        phase=np.array([curve.evaluate(float(i))/10. for i in range(END)],dtype='f4')
        frames=np.asarray([read_vector(key.data,'co') for key in shapes.key_blocks])
        assert phase.max()<=len(frames)+.001 and phase.min()>=-.001
    else:
        frames=read_vector(mesh.vertices,'co')[None,...]
        phase=np.zeros(1,'f4')
    assert np.isfinite(frames).all() and np.isfinite(tint).all()
    np.savez(file,points=frames,phase=phase,triangles=ids,tint=tint)
    return dict(file=file.name,name=mesh.name,frames=len(frames),vertices=frames.shape[1],sha256=checksum(file))


def track(obj):
    # All animation curves are linear. Keep subframe rotations unwrapped.
    transform=np.tile(np.asarray([*obj.location,*obj.rotation_euler,*obj.scale],dtype='f4'),(END,1))
    assert obj.rotation_mode=='XYZ'
    if obj.animation_data:
        for channel in channels(obj):
            if channel.data_path not in ('location','rotation_euler','scale'):
                continue
            index={'location':0,'rotation_euler':3,'scale':6}[channel.data_path]+channel.array_index
            keys=np.array([item.co[:] for item in channel.keyframe_points])
            if channel.modifiers or len(keys)<10:
                transform[:,index]=[channel.evaluate(t) for t in range(END)]
            else:
                transform[:,index]=np.interp(np.arange(END),keys[:,0],keys[:,1])
            for f in (145,511,2201,3341,6900):
                assert abs(float(transform[f,index])-channel.evaluate(f))<.002,(obj.name,f)
    return transform


def export(master, folder):
    folder.mkdir(exist_ok=True,parents=True)
    bpy.ops.wm.open_mainfile(filepath=str(master.resolve()),load_ui=False,use_scripts=False)
    scene=bpy.context.scene
    scene.frame_set(214)
    cast = [ob for ob in scene.objects if ob.type=='MESH' and layer(ob) in ('41','42','43','44','46')
            and not ob.hide_render and ob.visible_camera and (not ob.parent or not ob.parent.hide_render)]
    cast.sort(key=lambda ob:(ob.parent is not None,ob.name))
    lookup = {obj:i for i,obj in enumerate(cast)}
    meshes={}
    assets=[]
    poses=[]
    people=[]
    for i,ob in enumerate(cast):
        if ob.data not in meshes:
            number=len(assets)
            meshes[ob.data]=number
            item=geometry(ob.data,folder,number)
            assets.append(item)
            print('Asset',number,item['name'],item['frames'],flush=True)
        parent=lookup[ob.parent] if ob.parent else -1
        assert parent<i
        if ob.parent:
            assert np.allclose(np.asarray(ob.matrix_parent_inverse),np.eye(4))
        people.append(dict(mesh=meshes[ob.data],parent=parent,layer=layer(ob),tint=list(ob.color)[:3]))
        poses.append(track(ob))
    file=folder/'actions.npy'
    np.save(file,np.asarray(poses,'f4').transpose(1,0,2))
    result=dict(scene=checksum(master),source=checksum(file),rate=25,frames=END,items=people,meshes=assets)
    write_json(folder/'cast.json',result)
    print('Cache',len(people),'objects',len(assets),'assets',flush=True)


if __name__=='__main__':
    parser=ArgumentParser()
    parser.add_argument('master',type=Path)
    parser.add_argument('directory',type=Path)
    args=parser.parse_args()
    export(args.master,args.directory)
