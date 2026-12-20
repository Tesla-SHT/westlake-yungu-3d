"""Spherical 2:1 campus cameras for the first-person viewer.

Each centre is shared by the interactive viewer. The stored RGB is rendered
from scene geometry on a stationary, level Cycles panorama camera. The pixels
do not contain a perspective view stretched to fill a sphere.
"""
from argparse import ArgumentParser
from pathlib import Path
import json
import math
import time
from tempfile import TemporaryDirectory
from types import SimpleNamespace

import bpy
import cv2
from PIL import Image

from encode import checksum, write_json
from render import configure, initialise_devices

ORIGINS = {
    'gate':(-5.65,-525.6,1.69),
    'water':(-28.3,-316.,-.75),
    'arcade':(-114.,18.,1.73),
    'hall':(-20.,-39.5,1.77),
    'beacon':(-48.,-8.,1.77),
    'field':(455.,-246.,1.89),
    'overview':(395.,-275.,237.)
}
TIMES={'day':180,'dusk':1260,'snow':252}


def render(args):
    mode=args.mode
    base=args.delivery
    source=base/('winter/Yungu-Snow.blend' if mode=='snow' else 'Yungu-Campus.blend')
    output=args.production/mode
    output.mkdir(exist_ok=True,parents=True)
    subset=args.only.split(',') if args.only else list(ORIGINS)
    opt=SimpleNamespace(width=args.width,height=args.width//2,samples=args.samples,
                        minimum=args.minimum,threshold=args.threshold,bounces=4,threads=args.threads,
                        shutter=0.,denoiser=None,backend=args.backend,match=args.match,
                        rgb_only=False,rgb_z=True)
    expected=dict(scene_sha256=checksum(source),width=opt.width,height=opt.height,
                  mode=mode,frame=TIMES[mode],samples=opt.samples,threshold=opt.threshold,
                  minimum=opt.minimum,bounces=opt.bounces)
    missing=[]
    for tag in subset:
        receipt=output/(tag+'.json')
        if receipt.is_file():
            previous=json.loads(receipt.read_text())
            if expected!=previous['settings'] or list(ORIGINS[tag])!=previous['centre']:
                raise ValueError('Camera or settings changed. Choose a new output folder.')
            for name,key in [(tag,'image'),(tag+'-z','depth')]:
                assert checksum(output/(name+'.png'))==previous[key]
        else:
            missing.append(tag)
    if not missing:
        print('All views already complete')
        return
    bpy.ops.wm.open_mainfile(filepath=str(source.resolve()),load_ui=False,use_scripts=False)
    scene=bpy.context.scene
    # Precipitation is rendered in the interactive scene so it can keep moving.
    for group in scene.collection.children:
        if group.name.startswith('00X · Native snowfall'):
            group.hide_render=True
            group.hide_viewport=True
    for mark in list(scene.timeline_markers):
        scene.timeline_markers.remove(mark)
    scene.frame_set(TIMES[mode])
    device=initialise_devices(opt,scene)
    camera=bpy.data.cameras.new('360 · 云谷校区')
    camera.type='PANO'
    camera.panorama_type='EQUIRECTANGULAR'
    camera.clip_start=.075
    camera.clip_end=52000.
    camera.dof.use_dof=False
    obj=bpy.data.objects.new('360 · North | 北向',camera)
    scene.collection.objects.link(obj)
    obj.rotation_euler=(math.pi/2,0.,0.)
    scene.camera=obj
    with TemporaryDirectory(dir=output) as tmp:
        stage=Path(tmp)
        (stage/'depth').mkdir()
        configure(scene,opt,stage)
        scene.render.filepath=str(stage.resolve()/'spherical.png')
        for name in missing:
            centre=ORIGINS[name]
            obj.location=centre
            bpy.context.view_layer.update()
            start=time.monotonic()
            bpy.ops.render.render(write_still=True)
            camera_image=stage/'spherical.png'
            with Image.open(camera_image) as plate:
                assert plate.mode=='RGB' and plate.size==(opt.width,opt.height)
                plate.verify()
            optical_depth=next((stage/'depth').glob('*.png'))
            values=cv2.imread(str(optical_depth),cv2.IMREAD_UNCHANGED)
            assert values.shape==(opt.height,opt.width) and values.dtype.name=='uint16'
            assert values.max()>0 and values.min()==0
            del values
            dest=output/(name+'.png')
            depth=output/(name+'-z.png')
            camera_image.replace(dest)
            optical_depth.replace(depth)
            meta=dict(settings=expected,centre=centre,camera='Equirectangular · north at centre · right east',
                      image=checksum(dest),depth=checksum(depth),device=device,
                      duration=round(time.monotonic()-start,2))
            write_json(output/(name+'.json'),meta)
            print('SPHERE',mode,name,meta['duration'],'s',flush=True)
    print('COMPLETE',mode,subset,flush=True)


if __name__=='__main__':
    p=ArgumentParser(description=__doc__)
    p.add_argument('delivery',type=Path)
    p.add_argument('production',type=Path)
    p.add_argument('mode',choices=tuple(TIMES))
    p.add_argument('--only')
    p.add_argument('--match',default='3090')
    p.add_argument('--backend',default='OPTIX',choices=['CPU','OPTIX'])
    p.add_argument('--width',type=int,default=5760)
    p.add_argument('--samples',type=int,default=40)
    p.add_argument('--minimum',type=int,default=6)
    p.add_argument('--threshold',type=float,default=.043)
    p.add_argument('--threads',type=int,default=5)
    render(p.parse_args())
