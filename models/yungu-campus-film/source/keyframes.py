"""Portable 4K samples of all five original passes, with aligned cameras."""
import argparse
from pathlib import Path
import json
from tempfile import TemporaryDirectory

import cv2
import numpy as np
from PIL import Image, ImageDraw

from boards import SCOUTS, CREDITS, font
from delivery import archive
from encode import load, checksum, write_json
from guidance import one_frame

NOTE = """# 云谷校区 · 三维控制图

两组帧号相互独立。main 取 12 段的中间帧，flight 取连续航线上的 9 个机位。每组里的 PNG 均为 3840 × 2160。每个相机记录里保留了母版帧号、片内索引、时间、K、Blender 位姿和 OpenCV 外参。

- rgb 是显示用的 sRGB 图像。
- depth 是单通道 16 位的光轴深度，近白远黑。0 为无效或裁切，其他像素的米数为 1600 − 1599.75 × p / 65535。
- normals 是相机坐标下朝向观察者的 RGB8 编码，右、上、朝向观察者为正。忽略天空后，对 RGB / 127.5 − 1 做单位化。
- classes 是原始 8 位类别编号，调色板见 scene.json。objects 是 16 位组件编号，见 objects.json。实例可能共用编号。不要将这两层按 RGB 图片调色或双线性插值。
- 坐标采用本地米制，+X 东、+Y 北、+Z 上。OpenCV 图像坐标为左上角原点，首像素中心为 (0.5, 0.5)。取 Q = Z × inv(K) × [x+0.5, y+0.5, 1]，即得到相机右、下、前坐标。
- passes.jpg 按帧分别拉伸深度并为类别着色，轮廓由几何边界和可见结构提取，仅用于预览。压缩视频和预览不可用来反推精确 Z 或编号。

模型参考公开资料制作，建筑和环境含推估。创作使用，不用于测绘。
© OpenStreetMap contributors · https://www.openstreetmap.org/copyright · ODbL 1.0
Contains modified Copernicus Sentinel data 2026. Terrain from Mapzen and Tilezen.
"""
LAYERS = {
    'rgb': (np.uint8, 3), 'depth': (np.uint16, 1), 'normals': (np.uint8, 3),
    'classes': (np.uint8, 1), 'objects': (np.uint16, 1)
}


def sheet(raw, ai, target):
    samples = [60, 180, 420, 900, 1260]
    names = [('rgb', '色彩'), ('depth', '光轴深度'), ('normals', '相机法线'),
             ('classes', '类别着色'), ('edges', '结构轮廓')]
    w, h = 464, 261
    gap = 10
    margin = 44
    first = 176
    width = 2*margin+len(names)*(w+gap)-gap
    page = Image.new('RGB', (width, first+len(samples)*(h+gap)+76), '#f5f5f1')
    d = ImageDraw.Draw(page)
    d.text((margin,59),'云谷校区    /    拍摄控制图',font=font(40,True),fill='#152c36',anchor='lm')
    d.text((width-margin,62),'5 组同机位对照    ·    深度单独拉伸显示',font=font(22),fill='#496270',anchor='rm')
    d.line((margin,108,width-margin,108),fill='#c3ccce',width=2)
    for index, (label, title) in enumerate(names):
        d.text((margin+index*(w+gap),141),title+'    /    '+label,font=font(22),fill='#243e46',anchor='lm')
    for i, frame in enumerate(samples):
        sample = one_frame(raw,ai,'main',frame)
        for j, (key, _) in enumerate(names):
            data = cv2.resize(sample[key], (w,h), interpolation=cv2.INTER_AREA)
            if data.ndim == 3:
                data = cv2.cvtColor(data,cv2.COLOR_BGR2RGB)
            page.paste(Image.fromarray(data), (margin+j*(w+gap), first+i*(h+gap)))
    d.line((margin,page.height-64,width-margin,page.height-64),fill='#c3ccce',width=2)
    d.text((margin,page.height-35),CREDITS,font=font(17),anchor='lm',fill='#496270')
    d.text((width-margin,page.height-35),'main    /    0060 · 0180 · 0420 · 0900 · 1260',
           font=font(18),anchor='rm',fill='#496270')
    page.save(target,quality=95,subsampling=0,optimize=True)


def pack(raw, ai, folder, main_only=False):
    files = {name:ai/name for name in ['scene.json', 'objects.json', 'passes.jpg']}
    for sequence in (['main'] if main_only else ['main','flight']):
        source = raw/sequence
        timeline = load(ai/sequence/'cameras.json')
        setup = load(source/'settings.json')
        if setup['source_sha256'] != timeline['source_sha256']:
            raise ValueError('The plates and camera belong to different editions')
        if sequence == 'main':
            selected = [(x['first']+x['last'])//2 for x in timeline['shots']]
        else:
            selected = [n for n, _ in SCOUTS]
        records = [f for f in timeline['frames'] if f['frame'] in selected]
        if [f['frame'] for f in records] != selected:
            raise ValueError('Missing keyframe metadata')
        meta = {k:v for k,v in timeline.items() if k not in ('frames','frame_count')}
        meta.update(sequence_frame_count=timeline['frame_count'], selected_count=len(records), frames=records)
        path = folder/(sequence+'.json')
        write_json(path,meta)
        files[sequence+'/cameras.json'] = path
        files[sequence+'/settings.json'] = source/'settings.json'
        for entry in records:
            for layer, (dtype, channels) in LAYERS.items():
                origin = source/layer/entry['filename']
                image = cv2.imread(str(origin),cv2.IMREAD_UNCHANGED)
                shape = (2160,3840) if channels==1 else (2160,3840,3)
                if image is None or image.shape != shape or image.dtype != dtype:
                    raise ValueError(origin)
                files['/'.join((sequence,layer,entry['filename']))] = origin
    lines = ''.join(f'{checksum(path)}  {key}\n' for key,path in sorted(files.items()))
    note = NOTE
    if main_only:
        note = note.replace('两组帧号相互独立。main 取 12 段的中间帧，flight 取连续航线上的 9 个机位。每组里的', 'main 取 12 段的中间帧。所有')
    archive(ai/'Yungu-Keyframes.zip', files, {'README.md':note, 'SHA256SUMS':lines})


if __name__ == '__main__':
    cli = argparse.ArgumentParser()
    cli.add_argument('production', type=Path)
    cli.add_argument('delivery', type=Path)
    cli.add_argument('--sheet-only', action='store_true')
    cli.add_argument('--main-only', action='store_true', help='Only include the twelve film cameras')
    opt = cli.parse_args()
    directory = opt.delivery/'ai'
    preview = directory/'passes.jpg'
    if not preview.exists():
        sheet(opt.production, directory, preview)
    if not opt.sheet_only:
        with TemporaryDirectory() as tmp:
            pack(opt.production, directory, Path(tmp), opt.main_only)
