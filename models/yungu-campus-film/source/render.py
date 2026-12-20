"""Render a complete shot or a list of ranges from the packed Blender file.

Run with bpy 4.5, numpy, OpenEXR and opencv-python-headless in the supplied Python
environment. The Blender file itself has no Python dependency. The renderer
first writes to a temporary directory inside the destination, checks all raw
passes, and only then publishes a frame and a resume receipt.
"""
import argparse
import hashlib
import json
import os
from pathlib import Path
import shutil
import sys
import tempfile
import time

import bpy
import cv2
import OpenEXR
import numpy as np

from schedule import LAST,NEAR,FAR
from controls import LABELS

cv2.setNumThreads(2)
FILE_STEM='Yungu_'


def parse_frames(spec,first,last):
    result=[]
    for segment in spec.split(','):
        segment=segment.strip()
        if '-' in segment:
            a,b=map(int,segment.split('-'))
            if b<a:raise ValueError('Reversed range '+segment)
            result.extend(range(a,b+1))
        else:result.append(int(segment))
    if not result or min(result)<first or max(result)>last:
        raise ValueError(f'Frames must be in {first}..{last}')
    return list(dict.fromkeys(result))


def digest(filename):
    h=hashlib.sha256()
    with filename.open('rb') as stream:
        for part in iter(lambda:stream.read(4*1024*1024),b''):
            h.update(part)
    return h.hexdigest()


def initialise_devices(settings,scene):
    if settings.backend=='CPU':
        scene.cycles.device='CPU'
        scene.cycles.denoiser='OPENIMAGEDENOISE'
        return 'CPU'
    prefs=bpy.context.preferences.addons['cycles'].preferences
    prefs.compute_device_type=settings.backend
    prefs.refresh_devices()
    available=[d.name for d in prefs.devices if d.type==settings.backend]
    used=[]
    for dev in prefs.devices:
        dev.use=dev.type==settings.backend and settings.match.lower() in dev.name.lower()
        if dev.use:used.append(dev.name)
    if not used:
        raise RuntimeError(f'No {settings.backend} device matching {settings.match!r}. Found {available}')
    scene.cycles.device='GPU'
    scene.cycles.denoiser='OPTIX' if settings.backend=='OPTIX' else 'OPENIMAGEDENOISE'
    return ' / '.join(used)


def configure(scene,opt,temp):
    r=scene.render
    r.resolution_x=opt.width
    r.resolution_y=opt.height or opt.width*9//16
    r.resolution_percentage=100
    r.use_overwrite=True
    r.use_persistent_data=True
    r.use_compositing=True
    r.dither_intensity=0.
    r.use_motion_blur=opt.shutter>0.
    if r.use_motion_blur:
        r.motion_blur_shutter=opt.shutter
        r.motion_blur_position='CENTER'
    if opt.bounces:
        scene.cycles.max_bounces=opt.bounces
        scene.cycles.glossy_bounces=min(opt.bounces,2)
        scene.cycles.diffuse_bounces=max(1,opt.bounces-2)
    r.threads_mode='FIXED'
    r.threads=opt.threads
    r.image_settings.file_format='PNG'
    r.image_settings.color_mode='RGB'
    r.image_settings.color_depth='8'
    r.image_settings.compression=21
    scene.cycles.use_auto_tile=False
    scene.cycles.samples=opt.samples
    scene.cycles.use_adaptive_sampling=True
    scene.cycles.adaptive_threshold=opt.threshold
    scene.cycles.adaptive_min_samples=opt.minimum
    scene.cycles.use_denoising=True
    scene.cycles.use_animated_seed=False
    if opt.denoiser:scene.cycles.denoiser=opt.denoiser
    required={'depth'} if opt.rgb_z else {'depth','normal_world','objects','materials'}
    for n in list(scene.node_tree.nodes) if scene.node_tree else []:
        if n.type!='OUTPUT_FILE':continue
        key=Path(n.base_path).name
        if opt.rgb_only or (opt.rgb_z and key!='depth'):
            scene.node_tree.nodes.remove(n)
            continue
        if key not in required:raise RuntimeError('Unknown file output '+key)
        required.remove(key)
        n.base_path=str(temp/key)
        n.file_slots[0].path=FILE_STEM
        n.mute=False
    if opt.rgb_only or opt.rgb_z:
        if opt.rgb_z and required:
            raise RuntimeError('A 16-bit metre-depth output is required for RGB + Z')
        view=scene.view_layers[0]
        view.use_pass_normal=False
        view.use_pass_object_index=False
        view.use_pass_material_index=False
    elif required:
        raise RuntimeError('Missing raw passes '+str(sorted(required)))


def read(path,shape,dtype):
    data=cv2.imread(str(path),cv2.IMREAD_UNCHANGED)
    if data is None or data.shape!=shape or data.dtype!=np.dtype(dtype):
        actual=(data.shape,data.dtype) if data is not None else 'unreadable'
        raise ValueError(f'Unexpected image or bit depth at {path}, got {actual} instead of {(shape,dtype)}')
    return data


def write(path,pixels):
    path.parent.mkdir(exist_ok=True,parents=True)
    if not cv2.imwrite(str(path),pixels,[cv2.IMWRITE_PNG_COMPRESSION,2]):
        raise IOError(path)


def normal_map(normals,camera):
    # Blender Normal is in world space. Rotate to Blender's right / up /
    # towards-viewer camera frame. OpenCV's BGR channel order is reversed.
    rotation=np.asarray(camera.matrix_world,dtype=np.float32)[:3,:3].T
    transform=np.ascontiguousarray(rotation[::-1,::-1])
    result=np.empty(normals.shape,np.uint8)
    for row in range(0,len(normals),192):
        chunk=slice(row,row+192)
        n=cv2.transform(normals[chunk],transform)
        if not np.isfinite(n).all():raise ValueError('Non-finite surface normal')
        lengths=np.sqrt(np.sum(n*n,axis=-1,keepdims=True))
        n/=np.maximum(lengths,.0001)
        result[chunk]=np.clip(n*127.5+128.,0,255).astype(np.uint8)
    return result


def image_paths(folder,frame,keys):
    return {key:folder/key/f'{FILE_STEM}{frame:04}.png' for key in keys}


def check_passes(scene,temp,frame,shape,rgb_only,retain,rgb_z=False):
    name=f'{FILE_STEM}{frame:04}.png'
    rgb=read(temp/'rgb'/name,shape+(3,),np.uint8)
    preview=rgb[::8,::8,:]
    if preview.std()<3.8:raise ValueError(f'Unexpectedly flat RGB frame {frame}')
    report={'mean_rgb':preview.mean(axis=(0,1))[::-1].round(2).tolist()}
    del rgb,preview
    if rgb_only:return report
    depth=read(temp/'depth'/name,shape,np.uint16)
    if depth.max()==depth.min():raise ValueError('Empty or uniform depth')
    q=np.percentile(depth[::6,::6],[1,50,99])[::-1]
    report['z_p01_p50_p99_m']=(FAR-(FAR-NEAR)*q/65535).round(3).tolist()
    del depth
    if rgb_z:return report
    classes=read(temp/'materials'/name,shape,np.uint8)
    objects=read(temp/'objects'/name,shape,np.uint16)
    meshes=[o for o in bpy.data.objects if o.type=='MESH']
    table=np.full(max(o.pass_index for o in meshes)+1,255,np.uint8)
    if objects.max()>=len(table) or classes.max()>=len(LABELS):
        raise ValueError(f'ID range error in {frame}: {objects.max()} {classes.max()}')
    for obj in meshes:
        if 'class_override' in obj:
            table[obj.pass_index]=int(obj['class_override'])
    replace=table[objects]
    np.copyto(classes,replace,where=replace<255)
    classes[objects==0]=0
    if not objects.any() or not classes.any():raise ValueError(f'No IDs in {frame}')
    report['area_by_label']=np.bincount(classes.ravel(),minlength=len(LABELS)).tolist()
    write(temp/'classes'/name,classes)
    del classes,objects,replace
    raw=temp/'normal_world'/name.replace('.png','.exr')
    # A compositor Vector output preserves signed X, Y, Z channels. RGB
    # readers can silently treat Y as luminance and lose two components.
    with OpenEXR.File(str(raw),separate_channels=True) as source:
        channels=source.channels()
        keys='ZYX' if 'Z' in channels else 'BGR'
        normals=np.stack([channels[k].pixels for k in keys],axis=2,dtype=np.float32)
    if normals.shape!=shape+(3,):
        raise ValueError(f'Unexpected normal dimensions in {frame}')
    write(temp/'normals'/name,normal_map(normals,scene.camera))
    if not retain:raw.unlink()
    (temp/'materials'/name).unlink()
    return report


def version_key(scene,opt):
    result=dict(source_sha256=digest(opt.blend),blender=bpy.app.version_string,
                resolution=[opt.width,opt.height or opt.width*9//16],samples=opt.samples,
                threshold=opt.threshold,minimum=opt.minimum,denoiser=scene.cycles.denoiser,
                flight=opt.flight,rgb_only=opt.rgb_only,retain_world=opt.retain_world,renderer='yungu-2')
    if opt.rgb_z:
        result['rgb_z']=True
    if opt.steady_set:
        result['steady_set']=True
    if opt.bounces:
        result['bounces']=opt.bounces
    if opt.shutter:
        result['shutter']=opt.shutter
    return result


def ensure_job(root,settings):
    manifest=root/'settings.json'
    if not manifest.exists():
        # Concurrent processes can share a job with disjoint frame ranges.
        stage=root/f'.settings-{os.getpid()}.json'
        stage.write_text(json.dumps(settings,indent=2)+'\n')
        try:os.link(stage,manifest)
        except FileExistsError:pass
        finally:stage.unlink()
    if settings!=json.loads(manifest.read_text()):
        raise ValueError('This destination already contains different render settings. Use a new directory.')


def render(opt):
    start=time.monotonic()
    root=opt.output.resolve()
    opt.blend=opt.blend.resolve(strict=True)
    bpy.ops.wm.open_mainfile(filepath=str(opt.blend),load_ui=False,use_scripts=False)
    scene=bpy.context.scene
    if opt.rgb_z:
        # Native particles serve F12 previews. The reusable plates leave the
        # air clear for the more precise depth-tested exposure in winter.look.
        for group in scene.collection.children:
            if group.name.startswith('00X · Native snowfall'):
                group.hide_render=True
                group.hide_viewport=True
    if opt.flight:
        from flight import activate
        activate(scene)
    switch=None
    if opt.steady_set:
        from drone.lighting import static_lighting
        switch=static_lighting(scene)
    device=initialise_devices(opt,scene)
    spec=opt.frames or f'{scene.frame_start}-{scene.frame_end}'
    frames=parse_frames(spec,scene.frame_start,scene.frame_end)
    root.mkdir(parents=True,exist_ok=True)
    keys=['rgb'] if opt.rgb_only else ['rgb','depth','normals','classes','objects']
    if opt.rgb_z:keys=['rgb','depth']
    if opt.retain_world and not opt.rgb_only:keys.append('normal_world')
    for name in [*keys,'receipts']:
        (root/name).mkdir(exist_ok=True)
    shape=(opt.height or opt.width*9//16,opt.width)
    with tempfile.TemporaryDirectory(prefix='.yungu-',dir=root) as scratch:
        temp=Path(scratch)
        (temp/'rgb').mkdir()
        configure(scene,opt,temp)
        ensure_job(root,version_key(scene,opt))
        print('Device',device,'frames',spec,flush=True)
        def targets(frame):
            result=image_paths(root,frame,keys)
            if 'normal_world' in result:
                result['normal_world']=result['normal_world'].with_suffix('.exr')
            return result

        def ready(frame):
            receipt=root/'receipts'/f'{frame:04}.json'
            if not receipt.exists():
                return False
            info=json.loads(receipt.read_text())
            return all(p.is_file() and p.stat().st_size==info['bytes'][k]
                       for k,p in targets(frame).items())

        def publish(current,frame,started):
            if not current.camera.get('first_frame',1)<=frame<=current.camera.get('last_frame',LAST):
                raise ValueError(f'Unexpected camera {current.camera.name} on frame {frame}')
            elapsed=time.monotonic()-started
            report=check_passes(current,temp,frame,shape,opt.rgb_only,opt.retain_world,opt.rgb_z)
            outputs=targets(frame)
            for k,out in outputs.items():
                (temp/k/out.name).replace(out)
            if current.camera.get('shot'):
                report['shot'] = current.camera['shot']
            report.update(frame=frame,device=device,camera=current.camera.name,
                          render_s=round(elapsed,3),total_s=round(time.monotonic()-started,3),
                          bytes={k:p.stat().st_size for k,p in outputs.items()})
            pending=temp/'receipt.json'
            pending.write_text(json.dumps(report,ensure_ascii=False,indent=1)+'\n',encoding='utf8')
            pending.replace(root/'receipts'/f'{frame:04}.json')
            print('FRAME',frame,current.camera.name,report['render_s'],report['total_s'],
                  round(sum(report['bytes'].values())/1e6,1),'MB',flush=True)

        def sequence(batch):
            # One engine per continuous run. Keep GPU acceleration structures
            # resident when the only update is a camera pose. Each frame still
            # has its own verified, atomically published completion receipt.
            scene.frame_start=batch[0]
            scene.frame_end=batch[-1]
            scene.frame_step=1
            scene.render.filepath=str(temp/'rgb'/FILE_STEM)
            scene.render.use_file_extension=True
            done=[]
            problems=[]
            stamp=time.monotonic()

            def written(current,*_):
                nonlocal stamp
                if problems:
                    return
                try:
                    frame=current.frame_current
                    if frame!=batch[len(done)]:
                        raise RuntimeError(f'Unexpected animation frame {frame}')
                    publish(current,frame,stamp)
                    done.append(frame)
                    stamp=time.monotonic()
                except Exception as error:
                    # Blender otherwise reports and ignores handler errors.
                    problems.append(error)

            bpy.app.handlers.render_write.append(written)
            try:
                ok=bpy.ops.render.render(animation=True)
            finally:
                bpy.app.handlers.render_write.remove(written)
            if problems:
                raise problems[0]
            if 'FINISHED' not in ok or done!=batch:
                raise RuntimeError(f'Animation stopped with {len(done)} / {len(batch)} receipts')

        cuts={m.frame for m in scene.timeline_markers}
        if switch:
            cuts.update(switch.boundaries)
        batches=[]
        for frame in frames:
            if ready(frame):
                print('Resume',frame,flush=True)
                continue
            if (not batches or len(batches[-1])==opt.batch or
                    frame in cuts or frame!=batches[-1][-1]+1):
                batches.append([])
            batches[-1].append(frame)
        for batch in batches:
            if shutil.disk_usage(root).free<opt.reserve_gb*(1024**3):
                raise RuntimeError('Free space below the requested reserve. Frames can be resumed.')
            frame=batch[0]
            if switch:
                switch(frame)
            scene.frame_set(frame)
            if len(batch)>1:
                sequence(batch)
                continue
            stamp=time.monotonic()
            scene.render.filepath=str(temp/'rgb'/targets(frame)['rgb'].name)
            ok=bpy.ops.render.render(write_still=True)
            if 'FINISHED' not in ok:
                raise RuntimeError('Frame render incomplete')
            publish(scene,frame,stamp)
    print('COMPLETE',device,len(frames),round(time.monotonic()-start,1),flush=True)


def arguments(argv):
    parser=argparse.ArgumentParser()
    parser.add_argument('blend',type=Path)
    parser.add_argument('output',type=Path)
    parser.add_argument('--frames',help='Inclusive list, e.g. 121-240,361,480. Default is the full edit.')
    parser.add_argument('--flight',action='store_true',help='Use the separate unbroken day flight, 121–720')
    parser.add_argument('--width',type=int,default=3840)
    parser.add_argument('--height',type=int,default=0,help='Explicit raster height. If omitted, use 16:9.')
    parser.add_argument('--backend',choices=['CPU','OPTIX','CUDA','HIP','ONEAPI','METAL'],default='CPU')
    parser.add_argument('--match',default='',help='Device name substring')
    parser.add_argument('--threads',type=int,default=10)
    parser.add_argument('--samples',type=int,default=96)
    parser.add_argument('--threshold',type=float,default=.027)
    parser.add_argument('--minimum',type=int,default=10)
    parser.add_argument('--denoiser',choices=['OPTIX','OPENIMAGEDENOISE'])
    parser.add_argument('--steady-set',action='store_true',help='Hold constant light channels between cuts and freeze leaf sway')
    parser.add_argument('--shutter',type=float,default=0.,help='Exposure as a fraction of a frame; zero disables motion blur')
    parser.add_argument('--bounces',type=int,default=0,help='Override the scene bounce budget')
    parser.add_argument('--batch',type=int,default=1,help='Frames per continuous engine session, split at camera cuts')
    parser.add_argument('--brief',action='store_true',help='Keep per-frame receipts and errors in the log, hide Cycles progress')
    parser.add_argument('--reserve-gb',type=float,default=4.)
    maps=parser.add_mutually_exclusive_group()
    maps.add_argument('--rgb-only',action='store_true')
    maps.add_argument('--rgb-z',action='store_true',help='Render colour and camera depth only')
    parser.add_argument('--retain-world',action='store_true',help='Retain signed world-space OpenEXR normals')
    args=parser.parse_args(argv)
    if not 1<=args.batch<=512:
        parser.error('Use a batch size from 1 to 512')
    if not 0.<=args.shutter<=1. or not 0<=args.bounces<=16:
        parser.error('Use a shutter fraction in [0,1] and at most 16 bounces')
    if args.width<64 or (not args.height and args.width%16) or (args.height and args.height<64):
        parser.error('Use at least 64 pixels per side. For automatic height, use a width divisible by 16.')
    if args.rgb_z and args.retain_world:
        parser.error('World normals require the full set of passes')
    return args


if __name__=='__main__':
    options=arguments(sys.argv[1:])
    if options.brief:
        # Cycles itself writes progress for every object to file descriptor 1.
        # Keep Python's completion messages on a duplicate of the old handle.
        sys.stdout.flush()
        sys.stdout=os.fdopen(os.dup(1),'w',buffering=1,encoding='utf-8')
        with open(os.devnull,'w') as sink:
            os.dup2(sink.fileno(),1)
    render(options)
