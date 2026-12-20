"""Bake the FPV plant library at three distances from the horizon for the EGL exterior."""
from argparse import ArgumentParser
import math
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector
from PIL import Image

from encode import checksum, write_json

INDEX = ('Box', 'Pittosporum', 'Loropetalum', 'Privet', 'Azalea', 'Sedge', 'Fescue',
         'Salvia', 'Verbena')
TILE = 256
VIEWS = (5,42,83)


def raw(data, key):
    array = np.empty((len(data),3), 'f4')
    data.foreach_get(key, array.ravel())
    return array


def bake(master,folder):
    folder.mkdir(exist_ok=True,parents=True)
    bpy.ops.wm.open_mainfile(filepath=str(master.resolve()),load_ui=False,use_scripts=False)
    film = bpy.context.scene
    film.frame_set(180)
    positions = {species:[] for species in INDEX}
    for ob in film.objects:
        if ob.type != 'MESH' or ob.hide_render or 'prototype' not in ob:
            continue
        if ob.users_collection[0].name[:2] not in ('28','30','31','32'):
            continue
        name = ob.name.split(' · ',1)[1].split(' | ')[0]
        if name not in INDEX:
            continue
        coord = raw(ob.data.vertices,'co')[:,[0,2,1]]
        coord[:,2]*=-1
        scale = raw(ob.data.attributes['plant_scale'].data, 'vector')[:,[0,2,1]]
        points = np.column_stack([coord,scale])
        positions[name].extend(np.round(points[scale[:,1]>.025],4).tolist())
    scene = bpy.data.scenes.new('Understory')
    scene.frame_set(180)
    scene.render.engine = 'CYCLES'
    scene.render.resolution_x = scene.render.resolution_y = TILE
    scene.render.resolution_percentage = 100
    scene.cycles.samples = 20
    scene.cycles.max_bounces = 3
    scene.cycles.use_denoising = False
    scene.render.image_settings.file_format = 'PNG'
    scene.render.image_settings.color_mode = 'RGBA'
    scene.render.film_transparent = True
    scene.render.threads_mode = 'FIXED'
    scene.render.threads = 6
    scene.view_settings.view_transform = 'AgX'
    scene.view_settings.look = 'AgX - Medium High Contrast'
    scene.view_settings.exposure = -.12
    world = bpy.data.worlds.new('Understory sky')
    scene.world = world
    world.use_nodes=True
    world.node_tree.nodes['Background'].inputs[0].default_value=(.48,.59,.78,1.)
    world.node_tree.nodes['Background'].inputs[1].default_value=1.15
    sun = bpy.data.objects.new('Understory sun',bpy.data.lights.new('Garden light',type='SUN'))
    sun.rotation_euler = Vector((-.75,.75,-1.)).to_track_quat('-Z','Y').to_euler()
    sun.data.energy=3.2
    sun.data.angle=.12
    scene.collection.objects.link(sun)
    camera = bpy.data.objects.new('Understory camera',bpy.data.cameras.new('Garden leaf'))
    scene.collection.objects.link(camera)
    scene.camera = camera
    camera.data.type='ORTHO'
    atlas=Image.new('RGBA',(TILE*6,TILE*6))
    sizes=[]
    for i,name in enumerate(INDEX):
        source=next(o for o in bpy.data.objects if o.type=='MESH' and o.name.startswith(name+' |') and o.name.endswith(' · film'))
        plant = bpy.data.objects.new('Study '+name,source.data)
        scene.collection.objects.link(plant)
        pts=raw(source.data.vertices,'co')
        height=pts[:,2].max()
        foot=pts[:,2].min()
        center=float((height+foot)*.5)
        radius=float(np.linalg.norm(pts[:,:2],axis=1).max())
        size=1.15*max(radius*2.,height-foot)
        camera.data.ortho_scale=size
        sizes.append(dict(name=name,scale=size,center=center))
        for j,deg in enumerate(VIEWS):
            path=folder/f'garden-{i:02d}-{j}.png'
            if not path.exists():
                angle=math.radians(deg)
                camera.location=(0.,-12.*math.cos(angle),center+12.*math.sin(angle))
                camera.rotation_euler=(Vector((0.,0.,center))-camera.location).to_track_quat('-Z','Y').to_euler()
                scene.render.filepath=str(path.resolve())
                bpy.ops.render.render(write_still=True,scene=scene.name)
            with Image.open(path) as pic:
                assert pic.mode=='RGBA' and pic.size==(TILE,TILE)
                assert max(pic.getchannel('A').getextrema())>155
                off=j*12+i
                atlas.paste(pic,((off%6)*TILE,(off//6)*TILE))
        bpy.data.objects.remove(plant,do_unlink=True)
        print('Plant',name,len(positions[name]),flush=True)
    atlas.save(folder/'understory.png')
    write_json(folder/'understory.json',dict(scene=checksum(master),image=checksum(folder/'understory.png'),
               species=sizes,positions=positions))
    print('Total',sum(len(p) for p in positions.values()))


if __name__=='__main__':
    cli=ArgumentParser(description=__doc__)
    cli.add_argument('master',type=Path)
    cli.add_argument('folder',type=Path)
    opt=cli.parse_args()
    bake(opt.master,opt.folder)
