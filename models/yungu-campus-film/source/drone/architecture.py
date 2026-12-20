"""Prepare the FPV master's opaque exterior mesh for the EGL study.

Run once with Blender's Python. Live scatter prototypes and traffic are excluded.
Rows are de-indexed triangles: world point, normal, albedo, surface tag/UV.
"""
from argparse import ArgumentParser
from pathlib import Path

import bpy
import numpy as np

from encode import checksum, write_json
from web import BASIS, base_color, layer, read_vector, texture_uv

FORMAT = 'Yungu surfaces 2'


def category(name):
    if name.startswith('Curtain wall') or name in (
            'vision','darkglass','glaze','nightglass','shadowglass','glazing','skylight','transparent'):
        return 1
    if name in ('warm','streetLED','wallLight','lineLight','glowLine','glowBand','pinlight','towerLight'):
        return 2
    if name in ('beacon','beaconCap','beaconShade','tip'):
        return 3
    if name in ('flashing','aluminium','fin','edge','pearl','gasket','slate','white','seam'):
        return 4
    if name in ('brick','terracotta','greyBrick'):
        return 5
    if name in ('roof','roofdark','gravel','asphalt'):
        return 6
    if name in ('turf','meadow','fieldA','fieldB','soil') or name.startswith('leaf'):
        return 7
    if name in ('wood','oak','teak','bark'):
        return 8
    if name in ('paving','granite','bank','stone','wall','columns','ivory','trim','concrete'):
        return 9
    if name == 'water':
        return 10
    return 0


def array(ob, terrain):
    mesh = ob.data
    mat = mesh.materials
    triangles = mesh.loop_triangles
    transform = np.asarray(ob.matrix_world, dtype='f4')
    positions = read_vector(mesh.vertices, 'co')
    world = positions @ transform[:3,:3].T + transform[:3,3]
    ids = read_vector(triangles, 'vertices', dtype=np.int32)
    corners = read_vector(triangles, 'loops', dtype=np.int32)
    materials = read_vector(triangles,'material_index',1,np.int32)[:,0]
    normals = read_vector(mesh.corner_normals,'vector') @ np.linalg.inv(transform[:3,:3])
    normals /= np.maximum(np.linalg.norm(normals,axis=1,keepdims=True), 1.e-5)
    palette = np.asarray([base_color(m) for m in mat], 'f4')
    names = [m.name for m in mat]
    kinds = np.asarray([category(name) for name in names], 'f4')
    buffer = np.empty((len(ids),3,11),'f4')
    buffer[:,:,:3] = (world @ BASIS.T)[ids]
    buffer[:,:,3:6] = (normals @ BASIS.T)[corners]
    buffer[:,:,6:9] = palette[materials,None,:]
    if terrain:
        buffer[:,:,9:] = texture_uv(world[:,:2])[ids]
    else:
        buffer[:,:,9] = kinds[materials,None]
        buffer[:,:,10] = materials[:,None]
    assert np.all(np.isfinite(buffer))
    return buffer


def export(master, folder):
    folder.mkdir(exist_ok=True,parents=True)
    bpy.ops.wm.open_mainfile(filepath=str(master.resolve()), load_ui=False, use_scripts=False)
    scene=bpy.context.scene
    scene.frame_set(2314)
    records=[]
    path=folder/'surfaces.bin'
    with path.open('wb') as stream:
        for ob in sorted(scene.objects, key=lambda obj: obj.name):
            if ob.type!='MESH' or ob.hide_render or not ob.visible_camera or not len(ob.data.polygons):
                continue
            key=layer(ob)
            if not key[:2].isdigit():
                continue
            number=int(key[:2])
            if not (2<=number<=21 or number in (29,35,45)):
                continue
            if ob.name.startswith('Road light traces'):
                continue
            assert not ob.modifiers, ob.name
            terrain=16<=number<=20
            data=array(ob,terrain)
            label=ob.name
            flags=dict(surface=int(terrain),loop=key=='03',canopy=False,
                       auditorium=number==2,beacon='titanium' in label,
                       portal='South portal' in label,lettering='南门铜字' in label,
                       stoneName='South name wall' in label,lamp=False)
            low=data[:,:,:3].min(axis=(0,1))
            high=data[:,:,:3].max(axis=(0,1))
            records.append(dict(label=label, collection=key, offset=stream.tell(),
                                vertices=3*len(data), flags=flags, low=low.tolist(), high=high.tolist()))
            stream.write(memoryview(data).cast('B'))
    plants = {}
    for obj in sorted(scene.objects, key=lambda ob: ob.name):
        if obj.type != 'MESH' or obj.hide_render or 'prototype' not in obj:
            continue
        group = layer(obj)
        if group not in ('22','23','24','25','26','27','37'):
            continue
        species = obj.name.split(' · ',1)[1].split(' | ',1)[0]
        coords = read_vector(obj.data.vertices,'co') @ BASIS.T
        size = read_vector(obj.data.attributes['plant_scale'].data,'vector')[:,[0,2,1]]
        visible = (size[:,1] > .04) & (np.abs(coords[:,[0,2]]).max(axis=1) < 900)
        plants.setdefault(species,[]).extend(np.round(np.column_stack([coords,size])[visible],5).tolist())
    print('Instancing', {k:len(v) for k,v in plants.items()}, flush=True)
    write_json(folder/'plantings.json', plants)
    info=dict(format=FORMAT, trees_sha256=checksum(folder/'plantings.json'), scene_sha256=checksum(master), data_sha256=checksum(path),
              objects=records, triangles=sum(o['vertices']//3 for o in records))
    print('Prepared',len(records),'objects',info['triangles'],'triangles',path.stat().st_size,flush=True)
    write_json(folder/'surfaces.json', info)


if __name__=='__main__':
    cli=ArgumentParser(description=__doc__)
    cli.add_argument('master', type=Path)
    cli.add_argument('folder', type=Path)
    args=cli.parse_args()
    export(args.master,args.folder)
