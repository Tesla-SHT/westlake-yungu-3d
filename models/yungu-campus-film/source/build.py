"""Rebuild the self-contained Yungu film project using bpy 4.5.3."""
import argparse
import importlib
import os
from pathlib import Path
import sys
import time

import bpy

from meshkit import ASSETS, WEB
from siteplan import INFO,BUILDINGS
import cinema
import surfaces

SITE_MODULES=(
    'core','institutes','library','gateway','residences','campuslife','ground',
    'bridges','sports','backdrop','planting','botanical','publicrealm',
)
FILM_MODULES=(
    'activity','forecourt','breeze','shots','flight','streetlights','controls',
)

README="""西湖大学 · 云谷校区
WESTLAKE UNIVERSITY    /    YUNGU CAMPUS

这是依据公开资料制作的独立室外重建，未经学校审核。1 Blender 单位代表 1 米。
坐标向东为 +X，向北为 +Y，向上为 +Z。原点靠近学术环的圆心。

时间线 1–1440 帧，24 fps，3840 × 2160。数字键盘 0 切换相机，空格播放。
每个镜头持续 120 帧。相机、运动、灯光、旗面和水波已经写入工程。
清晨 1–120，白天 121–720，斜阳 721–1080，蓝调时刻 1081–1440。
在整段剪辑之外还准备了 Flight 相机，121–720 帧连续飞行 25 秒。
需要自由换机位时，先另存副本，再移除时间轴上的相机切换标记。
渲染器脚本的 --flight 会在当前进程中临时切换。它不会回写此文件。

常用集合
00   摄影机。Scout 为构图参考，带数字前缀的是正片镜头
01   太阳和夜间灯光
02–15   会堂、学术环、院楼、图书中心、行政楼、书院与体育场等
16–21   铺地、水系、桥梁
22–37   绿化和场地设施。进入编辑模式移动散布网格的点可以调整树木位置
40   人物、非机动车和车辆。关闭该集合的渲染开关可获得无人物场景
50–52   远处地形和校外体量，近景外观经过推估
90   共享几何原型。树木默认以简化外形显示，正式渲染采用完整枝叶
     对应原型的 Breeze 修改器可以调节风动

F12 渲染当前帧。动画输出默认位于工程同级的 renders 目录。
建议先在偏好设置中选定可用的 Cycles 设备，再在渲染属性里启用 GPU。
控制图输出节点可独立静音。Raw 数据保持线性，不经过显示调色。
Depth PNG 为单通道 16 位，.25 米映射 65535，1600 米及更远映射 0。
世界法线为浮点 EXR，分量写在 X、Y、Z 通道。另有材质类别和物件编号。
随附渲染脚本可按帧断点续渲，并导出相机空间法线、类别和物件编号图。

核对范围
建筑体量、屋面、绿化、路灯、人物、室外设备及灯光含推估。室内只做外观可见的层次。
没有测绘精度承诺。请勿据此进行工程、通行或场地安全判断。
所有图片均为独立渲染。用于参考的学校航拍和摄影图片未用作模型贴图或视频镜头。

地图与背景
© OpenStreetMap contributors · https://www.openstreetmap.org/copyright · ODbL 1.0
Contains modified Copernicus Sentinel data 2026.
Terrain from Mapzen / Tilezen Terrarium, including USGS and NASA elevation sources.
CC0 lighting and materials from Poly Haven. Generic assets from Grab3D and Tevy.
Noto Sans CJK outlines. See SOURCES.md and the included reference data for provenance.
"""


def inspection_cameras():
    camera=cinema.camera
    camera('Scout · Southwest air',(-406,-512,347),(-13,3,0),38.6)
    camera('Scout · South inscription',(-4.2,-513.54,1.24),(-5.65,-501.72,.957),39.4,.024)
    camera('Scout · Canal',(-37,-305,-1.61),(62,-302,-.65),31)
    camera('Scout · Ring west',(-110.21,-35.67,1.64),(-82.15,74.38,10.68),20.8)
    camera('Scout · Cinnabar',(445,178,14),(431,214,13),28.)
    camera('Scout · H3 and H4',(572,-2,118),(451,184,11),40)
    camera('Scout · Library entrance',(-31.,138.7,2.34),(-61,170,10.),24)
    camera('Scout · Beacon',(-109.,58.,37.26),(-46.,193.,47.),25.37)
    camera('Scout · Fork',(138,133,103),(261,220,0),35)
    camera('Scout · Sports',(274,-315,102),(408,-112,8),36.)
    camera('Scout · West residences',(-248,-155,60),(-430,-363,7),43.)
    camera('Scout · North portal',(-3.,577.,1.66),(-4.8,509,4.38),26.)
    camera('Scout · Courtyard',(-52.,-15.,2.55),(55.,32.,6.87),34.1)
    camera('Scout · E0 arcade',(5.4,2.37,5.287),(63.53,2.55,6.67),23.91)
    camera('Scout · East ridge',(568.,-307.,225.),(2.,23.,0),39.)


def setup_interface(scene):
    scene.frame_set(60)
    scene.render.fps=24
    scene.render.fps_base=1.
    scene.render.use_overwrite=False
    scene.render.use_placeholder=False
    scene.cycles.samples=100
    scene.cycles.adaptive_threshold=.025
    scene.cycles.adaptive_min_samples=11
    scene.cycles.device='CPU'
    scene['project']='Westlake University · Yungu campus · Film study'
    scene['map_credit']=INFO['credit']
    scene['satellite_credit']='Contains modified Copernicus Sentinel data 2026'
    scene['map_date']=INFO['date']
    scene['origin_lon_lat']=INFO['centre_lon_lat']
    scene['reference_datum']='Local AEQD in metres. East X, North Y, Up Z. Approximate.'
    scene['scope']='Independent exterior study. Off-campus context, positions and heights include estimates.'
    scene['guide']='Read the text datablock Yungu · 使用说明'
    guide=bpy.data.texts.new('Yungu · 使用说明')
    guide.write(README)
    guide.use_module=False
    guide.use_fake_user=True
    for obj in bpy.context.selected_objects:obj.select_set(False)
    bpy.context.view_layer.objects.active=scene.camera
    for group in bpy.data.collections:
        number=group.name.split(' · ')[0]
        if not number.isdigit():continue
        number=int(number)
        if number<=1:color='COLOR_05'
        elif number<=9:color='COLOR_02'
        elif number<=15:color='COLOR_03'
        elif number<=21:color='COLOR_06'
        elif number<=37:color='COLOR_04'
        elif number<=46:color='COLOR_01'
        else:color='COLOR_08'
        group.color_tag=color
    for screen in bpy.data.screens:
        for area in screen.areas:
            space=area.spaces.active
            if area.type=='TEXT_EDITOR':space.text=guide
            if area.type!='VIEW_3D':continue
            space.clip_start=.1
            space.clip_end=55000.
            space.overlay.show_overlays=False
            space.shading.type='SOLID'
            space.shading.color_type='MATERIAL'
            space.shading.light='STUDIO'
            space.shading.show_specular_highlight=True
            space.shading.show_cavity=False
            region=space.region_3d
            if region:
                region.view_location=(0,0,8)
                region.view_distance=825
                region.view_camera_zoom=9.
                region.view_perspective='CAMERA'
            space.camera=scene.camera


def pack():
    bpy.ops.file.pack_all()
    missing=[]
    names=set()
    for im in bpy.data.images:
        if not im.users or im.type in {'RENDER_RESULT','COMPOSITING'}:continue
        if not im.packed_file:
            missing.append(im.name)
            continue
        # Library images use distinct names even if two source GLBs had the
        # same material names. Keep paths local when unpacked on another host.
        basename=Path(im.filepath).name
        if not basename or basename in names:
            basename=im.name+Path(im.filepath).suffix
        if basename in names:raise ValueError('Duplicate texture '+basename)
        names.add(basename)
        rel='//textures/'+basename
        im.filepath_raw=rel
        for f in im.packed_files:f.filepath=rel
    if missing:raise ValueError('Unpacked images '+str(missing))
    print('Self-contained images',len(names),flush=True)


def create():
    if WEB:raise RuntimeError('Use the separate web export with YUNGU_LOD=web')
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.preferences.filepaths.save_version=0
    scene=bpy.context.scene
    start=time.monotonic()
    surfaces.palette()
    cinema.settings(scene)
    cinema.scout_cameras()
    inspection_cameras()
    for key in SITE_MODULES+FILM_MODULES:
        module=importlib.import_module(key)
        module.build()
        print(key,round(time.monotonic()-start,2),flush=True)
    recorded={int(w) for ob in bpy.data.objects for w in ob.get('osm_ways','').split(',') if w.isdigit()}
    if set(BUILDINGS)-recorded:raise RuntimeError('Unassigned footprint '+str(set(BUILDINGS)-recorded))
    setup_interface(scene)
    bpy.ops.outliner.orphans_purge(do_recursive=True)
    pack()
    print('Scene objects',len(bpy.data.objects),'faces',sum(len(m.polygons) for m in bpy.data.meshes),
          'instances',sum(o.get('instances',0) for o in bpy.data.objects),flush=True)
    return scene


def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('output',type=Path)
    opt=parser.parse_args()
    target=opt.output.resolve()
    if target.suffix!='.blend':parser.error('Output must be a .blend file')
    if target.exists():raise FileExistsError(target)
    target.parent.mkdir(parents=True,exist_ok=True)
    create()
    result=bpy.ops.wm.save_as_mainfile(filepath=str(target),compress=True,relative_remap=False)
    if 'FINISHED' not in result:raise IOError(target)
    print('Saved project',target.stat().st_size,flush=True)


if __name__=='__main__':main()
