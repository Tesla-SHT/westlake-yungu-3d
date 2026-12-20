"""Small portable model-input pack for the southern gate shot."""
from argparse import ArgumentParser
from pathlib import Path

from delivery import archive, sha256, read

INTRO="""# 西湖大学云谷校区 · 南门 5 秒试片

这个文件夹可独立使用。打开 rgb.mp4 看片，控制图与原画均为 1920 × 1080、24 帧/秒，共 120 帧。影片静音。first.png 和 last.png 为首尾图。相机表的 index 从 0 到 119，frame 对应 Blender 母版 121–240。

用支持图生视频的工具时，以 first.png 起步。若能提供尾帧，再加入 last.png。用支持参考视频或深度控制的工具时，先输入 rgb.mp4，再按需要加入 depth.mp4 或 edges.mp4。近处亮、远处暗。normals.mp4、classes.mp4 为法线与类别预览。保留 16∶9 构图和原片长度。合成完请检查文字，必要时把门前校名的原图区域跟踪覆盖回去。

## 可直接试的描述

> 沿用参考镜头的向前运动和透视，门框与校名石位置固定。阴天散射光，细雪从侧面飘入，草坪与校名石上缘开始积白，脚下的石材仍然湿润。远处标志塔不偏移、不变形，门框四角保持稳定，校名文字不改动，前景雪粒微微失焦。

这些视频用于创作引导。精确的 4K PNG16 深度与原始编号图保存在完整交付版的 ai/originals/02-south-gate.zip 中。

## 署名

西湖大学云谷校区的非官方三维重建，模型与天气含推估。
三维模型与渲染 © Open Campus 3D · Yungu Campus · CC BY-SA 4.0
https://creativecommons.org/licenses/by-sa/4.0/
地图 © OpenStreetMap contributors · ODbL 1.0
https://www.openstreetmap.org/copyright
Contains modified Copernicus Sentinel data 2026. Terrain from Mapzen / Tilezen.
"""


def kit(directory):
    ai=directory/'ai'
    gate=ai/'main'/'clips'/'02-south-gate'
    record=read(gate/'clip.json')
    assert record['settings']['first']==121 and record['settings']['last']==240
    files={name:gate/name for name in ('first.png','last.png','cameras-1080.json')}
    for stream in ('rgb','depth','normals','classes','edges'):
        name=stream+'.mp4'
        assert sha256(gate/name)==record['videos'][stream]['sha256']
        files[name]=gate/name
    files['scene.json']=ai/'scene.json'
    files['CC-BY-SA-4.0.txt']=directory/'LICENSES'/'CC-BY-SA-4.0.txt'
    sums=''.join(f'{sha256(path)}  {name}\n' for name,path in sorted(files.items()))
    archive(ai/'Yungu-Gate-5s.zip',files,{'README.md':INTRO,'SHA256SUMS':sums})


if __name__=='__main__':
    cli=ArgumentParser(description=__doc__)
    cli.add_argument('delivery',type=Path)
    kit(cli.parse_args().delivery)
