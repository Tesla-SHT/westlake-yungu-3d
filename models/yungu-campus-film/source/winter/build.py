"""Build a standalone winter set. No campus files are overwritten."""
import argparse
import json
from pathlib import Path

import bpy

from controls import file_output
from drone import rig,details
from activity import RUN
from .cameras import PROJECT,SHOTS,BLUE,END,FPS
from . import frost,weather,dressing,native

NOTE="""云谷冬景 · 模拟降雪

本场景是对西湖大学云谷校区冬季气氛的艺术化演绎。未使用实时天气或积雪测量。
单位米，24 帧/秒。1–666 帧为阴天，667–1332 帧为蓝调时刻。
镜头顺序、横竖幅、相机位置和静帧帧号见 cameras/views.json。
横版使用 1920 × 1080 或 3840 × 2160，竖版使用 1080 × 1920 或 2160 × 3840。
当前为横幅。切到竖构图镜头时，请同步切换渲染宽高。镜头为水平片门。
材质 Snow depth 系列控制不同类别表面的积雪。Snow · Exposed to sky 接收遮挡高度图。
苗圃中落叶树保留冬枝，常绿冠顶、路灯、座椅和建筑檐口增加了雪层几何。
38、39 集合是檐口与南门的冬季近景。原始无雪校园见 Yungu-Campus.blend。
F12 预览带有原生飘雪。00X 集合中的几何节点可调速度和尺寸，同一组点随时间下落。
成片底片关闭 00X，用相同的初始粒子在镜头空间按深度和曝光时间合成。脚本见 winter 模块。
地理位置、植物与建筑细节为视觉估算。面向创作，不用于测绘或导航。

© OpenStreetMap contributors · https://www.openstreetmap.org/copyright · ODbL 1.0
Contains modified Copernicus Sentinel data 2026. Poly Haven materials and skies.
"""


def save_views(directory):
    directory.mkdir(parents=True,exist_ok=True)
    rows=[]
    for v in PROJECT:
        s=v.shot
        width,height=v.raster
        rows.append(dict(shot=s.slug,title=s.title,english=s.caption,format=v.format,
            first=s.start,last=s.end,still=v.middle,light=v.colour,lens_mm=s.lens,
            focus_m=v.focus,flake_density_scale=v.density,reference_raster=v.raster,
            fx=s.lens*width/36,fy=s.lens*width/36,cx=width/2,cy=height/2))
    data={'fps':FPS,'world':'East North Up, metres','camera':'36 mm horizontal. Blender -Z forward, Y up.',
          'frames':'Inclusive. For movies resize both reference axes by 0.5. Photos use the middle frame.',
          'views':rows}
    (directory/'views.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
    for vert,path in [(False,'landscape'),(True,'portrait')]:
        rig.manifest([v.shot for v in PROJECT if v.portrait==vert],directory/path,FPS,
                     2160 if vert else 3840,3840 if vert else 2160)


def build(master,destination):
    if master.resolve()==destination.resolve():
        raise ValueError('Use a separate destination for the winter edition.')
    bpy.ops.wm.open_mainfile(filepath=str(master.resolve()),use_scripts=False,load_ui=False)
    scene=bpy.context.scene
    scene.frame_set(228)
    rig.recover_materials()
    rig.edit_rig(scene,1,END,FPS,'winter')
    graph=scene.node_tree
    depth=graph.nodes['1 near · 0 at 1600 m']
    file_output(graph,depth.outputs[0],'depth',-244,-571,bits=16)
    details.build()
    bpy.context.view_layer.update()
    changes=details.vegetation(SHOTS,margin=.734)
    rig.retime_master(228,1170,BLUE,END,FPS,SHOTS)
    weather.build(scene)
    frost.winter()
    dressing.build()
    people=details.cast_check(SHOTS)
    for obj in scene.objects:
        if obj.get('asset_id') in {'man-in-t-shirt','female-athlete'} or obj.name in bpy.data.collections[RUN].objects:
            obj.hide_render=True
            obj.hide_set(True)
    native.build()
    cameras=rig.install(scene,SHOTS,'00W · Winter | 雪景镜头')
    for camera,v in zip(cameras,PROJECT):
        camera.data.dof.focus_distance=v.focus
        camera.data.dof.aperture_fstop=5.61 if v.focus<29. else 8.
        camera.data.dof.use_dof=v.focus<65.
        camera['framing']=v.format
        camera['reference_raster']=v.raster
        camera['still']=v.middle
    scene['note']='Synthetic snowfall. No meteorological observations.'
    scene['cast_assessment']=json.dumps(people,ensure_ascii=False)
    scene['plants_adjusted']=sum(changes.values())
    scene['guide']='00 · Yungu | 雪落云谷'
    scene.render.use_overwrite=False
    scene.render.use_motion_blur=True
    scene.render.motion_blur_shutter=.278
    scene.render.filepath='//renders/winter/rgb/'
    scene.cycles.samples=64
    scene.cycles.adaptive_threshold=.031
    scene.cycles.adaptive_min_samples=8
    scene.frame_set(PROJECT[0].middle)
    bpy.ops.outliner.orphans_purge(do_recursive=True)
    rig.save(destination,NOTE,'Yungu | 雪落云谷')
    save_views(destination.parent/'cameras')
    lights=[[round(x,5) for x in o.matrix_world.translation] for o in scene.objects
            if o.type=='LIGHT' and o.data.type!='SUN' and not o.hide_render]
    (destination.parent/'cameras'/'lights.json').write_text(json.dumps(lights)+'\n',encoding='utf8')


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('master',type=Path)
    parser.add_argument('destination',type=Path)
    args=parser.parse_args()
    build(args.master,args.destination)
