"""Orthographic summer tree views derived from the same procedural species as the film."""
from argparse import ArgumentParser
import json
import math
from pathlib import Path
import gc

import bpy
from PIL import Image

import cinema
import surfaces
import trees

INDEX = ('Camphor A','Camphor B','Elm','Plane','Zelkova','Myrtle','Osmanthus',
         'Salix A','Salix B','Photinia','Redwood')
VIEWS = (5, 42, 83)
TILE = 512


def compile_species(root):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    surfaces.palette()
    scene=bpy.context.scene
    cinema.settings(scene)
    scene.frame_set(180)
    scene.use_nodes=False
    scene.render.use_compositing=False
    scene.render.threads_mode='FIXED'
    scene.render.threads=6
    scene.render.image_settings.color_mode='RGBA'
    scene.render.image_settings.compression=15
    scene.render.resolution_x=TILE
    scene.render.resolution_y=TILE
    scene.render.film_transparent=True
    scene.render.use_persistent_data=False
    scene.cycles.use_denoising=False
    scene.cycles.samples=18
    scene.cycles.max_bounces=3
    scene.cycles.adaptive_threshold=.056
    scene.cycles.adaptive_min_samples=5
    scene.view_settings.exposure=.13
    camera=cinema.camera('Orthographic foliage',(0,-40.,4.),(0,0,4.),65)
    camera.data.type='ORTHO'
    scene.camera=camera
    catalog=[]
    for i,tag in enumerate(INDEX):
        name,spec=next((k,v) for k,v in trees.SPECIMENS.items() if k.split(' | ')[0]==tag)
        h=spec[2]
        build={'willow':trees.willow,'redwood':trees.redwood}.get(spec[1],trees.broad)
        mesh=build(spec).mesh(tag)
        node=bpy.data.objects.new(tag,mesh)
        scene.collection.objects.link(node)
        bpy.context.view_layer.update()
        xmin,ymin,zmin=(min(pt[j] for pt in node.bound_box) for j in range(3))
        xmax,ymax,zmax=(max(pt[j] for pt in node.bound_box) for j in range(3))
        center=(zmax+zmin)*.5
        scale=max(zmax-zmin,2.*max(abs(xmin),abs(xmax)),2.*max(abs(ymin),abs(ymax)))*1.175
        catalog.append(dict(name=tag,layer=183+i,scale=round(scale,4),center=round(center,4)))
        camera.data.ortho_scale=scale
        for j,degrees in enumerate(VIEWS):
            target=root/f'{i:02d}-{j}.png'
            if target.exists():
                continue
            angle=math.radians(degrees)
            cinema.set_pose(camera,(0,-42.*math.cos(angle),center+42.*math.sin(angle)),(0,0,center))
            scene.render.filepath=str(target.resolve())
            bpy.ops.render.render(write_still=True)
            with Image.open(target) as frame:
                assert frame.mode=='RGBA' and frame.size==(TILE,TILE)
            print('CANOPY',i,tag,degrees,flush=True)
        bpy.data.objects.remove(node,do_unlink=True)
        bpy.data.meshes.remove(mesh)
        gc.collect()
    return catalog


def pack(root, dest, catalog):
    atlas=Image.new('RGBA',(6*TILE,6*TILE))
    for i,_ in enumerate(INDEX):
        for view,_ in enumerate(VIEWS):
            offset=view*12+i
            with Image.open(root/f'{i:02d}-{view}.png') as tile:
                atlas.paste(tile,((offset%6)*TILE,(offset//6)*TILE))
    atlas.save(dest/'trees.webp',quality=91,method=5,alpha_quality=96)
    (dest/'trees.json').write_text(json.dumps(dict(species=catalog,elevations=VIEWS),indent=2)+'\n')


if __name__=='__main__':
    p=ArgumentParser()
    p.add_argument('cache',type=Path)
    p.add_argument('output',type=Path)
    a=p.parse_args()
    a.cache.mkdir(exist_ok=True,parents=True)
    a.output.mkdir(exist_ok=True,parents=True)
    pack(a.cache,a.output,compile_species(a.cache))
