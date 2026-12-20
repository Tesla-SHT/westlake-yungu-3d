"""Run as python -m drone.build_flight master.blend outdoor.blend."""
import argparse
import json
from pathlib import Path

import bpy

from .trajectory import RATE, DUSK_START, TITLES
from .exterior import EXTERIORS
from . import rig, details, night


NOTE="""云谷航拍 · 独立三维重拍
时间线从第 0 帧开始，25 帧/秒。日景为 0–3970 帧，暮色为 6639–7583 帧。
中间的室内镜头单独放在演播室工程，请勿渲染本文件的 3971–6638 帧。
原片只用于观察转场、运动与建筑细部，全部图像重新建模渲染。
天文圆顶、教学中心花园、临水亭子、通识教育中心内院都是近景推估。
第 7368 帧起使用独立夜景照明。城市道路参照地图，灯光、入住率和远景形体为视觉估计。
相机名称和时间轴标记对应 shots.json，内参和姿态在 poses.csv。
模型原点、单位、地形与校区母版一致。请勿用于导航、测绘或放飞计划。

© OpenStreetMap contributors · https://www.openstreetmap.org/copyright · ODbL
Contains modified Copernicus Sentinel data 2026. Source notes in SOURCES.md.
"""


def build(master, destination):
    if destination.resolve()==master.resolve():
        raise ValueError('Output must be distinct from the campus master.')
    bpy.ops.wm.open_mainfile(filepath=str(master.resolve()),load_ui=False,use_scripts=False)
    scene=bpy.context.scene
    scene.frame_set(235)
    rig.recover_materials()
    rig.edit_rig(scene,0,TITLES-1,RATE,'fpv')
    details.build()
    bpy.context.view_layer.update()
    changes=details.vegetation(EXTERIORS)
    rig.retime_master(228,1170,DUSK_START,TITLES-1,RATE,EXTERIORS)
    details.portico_light()
    night.build(scene)
    people=details.cast_check(EXTERIORS)
    rig.install(scene,EXTERIORS,'00F · Flight | 航拍镜头')
    scene['guide']='00 · Yungu FPV | 云谷航拍'
    scene['shot_notes']=json.dumps(people,ensure_ascii=False)
    scene['plant_adjustments']=sum(changes.values())
    scene['scope']='Outdoor camera study with separate studio stage. Photographic estimates.'
    scene.timeline_markers.new('另见演播室工程 | Studio sets',frame=3971)
    scene.render.use_overwrite=False
    rig.save(destination,NOTE,'Yungu FPV | 云谷航拍')
    rig.manifest(EXTERIORS,destination.parent/'outdoor',RATE)


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('master',type=Path)
    parser.add_argument('destination',type=Path)
    args=parser.parse_args()
    build(args.master,args.destination)
