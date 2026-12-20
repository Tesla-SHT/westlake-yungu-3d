"""Build the separate interior studio. No campus interior coordinates are used."""
import argparse
import importlib
from pathlib import Path

import bpy

from meshkit import GROUPS
from . import rig
from .trajectory import RATE, INDOOR_START, DUSK_START, validate
from .interiors import materials,extras


PARTS=['gallery','reading','theatres','sports','residence']
NOTE="""云谷航拍 · 室内布景

这是一组为镜头制作的独立演播室布景，使用虚构空间和通用道具。
布景之间的间距和方位随创作安排。它们不表示真实的校园平面或实际的实验室、宿舍。
学校航拍只用于观察空间类型、色彩、镜头运动和剪辑节奏。展览图样均为原创示意。
25 帧/秒，3971–6638 帧对应室内段。数字键盘 0 切换相机，F12 渲染当前帧。
每个房间都是一组可编辑的独立网格。对应集合以 S 开头，物件的渲染可见性按切点切换。
数字后缀相同的座椅等使用关联的网格数据，单独修改时可先创建单用户副本。
要单独使用其中一套布景，请选取其所在帧并检查物件的隐藏渲染动画。

本项目为非官方的视觉重建。室外镜头另见 Westlake-FPV.blend。
表面材质取自 Poly Haven，来源、版本和许可见 SOURCES.md。
"""


def list_sets(parts):
    result=[]
    for name in parts:
        result.extend(importlib.import_module('drone.interiors.'+name).make())
    return result


def build(destination, parts):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    GROUPS.clear()
    scene=bpy.context.scene
    scene.render.engine='CYCLES'
    scene.unit_settings.system='METRIC'
    scene.unit_settings.scale_length=1.
    scene.render.use_overwrite=False
    scene.render.use_motion_blur=False
    scene.render.image_settings.file_format='PNG'
    scene.render.image_settings.color_mode='RGB'
    scene.render.dither_intensity=0.
    scene.cycles.max_bounces=5
    scene.cycles.diffuse_bounces=3
    scene.cycles.glossy_bounces=2
    scene.cycles.transmission_bounces=4
    scene.cycles.transparent_max_bounces=12
    scene.cycles.volume_bounces=0
    scene.cycles.caustics_reflective=False
    scene.cycles.caustics_refractive=False
    scene.cycles.sample_clamp_indirect=5.1
    scene.cycles.blur_glossy=.52
    scene.view_settings.view_transform='AgX'
    scene.view_settings.look='AgX - Medium High Contrast'
    scene.view_settings.exposure=-.36
    materials.build()
    materials.lighting(scene)
    sets=list_sets(parts)
    shots=[s.shot for s,_ in sets]
    if parts==PARTS:
        validate(shots,INDOOR_START,DUSK_START-1)
    else:
        validate(shots,shots[0].start,shots[-1].end)
    rig.edit_rig(scene,shots[0].start,shots[-1].end,RATE,'studio')
    for stage,make in sets:
        make(stage)
        extras.populate(stage)
        stage.finish()
    rig.install(scene,shots,'00S · Studio | 室内摄影机',clip=.033,far=144.)
    scene['scope']='Fictional, independent studio sets. No real private rooms or research interiors.'
    scene['guide']='00 · Yungu | 室内布景'
    scene['cuts']=len(shots)
    bpy.ops.outliner.orphans_purge(do_recursive=True)
    # Append can leave a transient library ID with one internal user even
    # when all meshes and images are local. Retire only those empty records.
    for lib in list(bpy.data.libraries):
        assert not lib.users_id, lib.name
        bpy.data.libraries.remove(lib)
    rig.save(destination,NOTE,'Yungu | 室内布景')
    rig.manifest(shots,destination.parent/'studio',RATE)


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('output',type=Path)
    parser.add_argument('--parts',nargs='+',choices=PARTS,default=PARTS)
    cli=parser.parse_args()
    build(cli.output,cli.parts)
