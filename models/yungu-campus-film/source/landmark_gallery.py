"""Project hand-read reference features with the actual, exported Blender cameras."""
from argparse import ArgumentParser
import csv
import json
from pathlib import Path

import numpy as np

from delivery import archive, read, sha256, credits, SOURCE, ROOT

NIGHT_NAMES = {
    'spire': '标志塔尖', 'base': '标志塔基座', 'auditorium': '学术会堂',
    'overhang': '南侧挑檐', 'ring_E': '学术环东侧', 'ring_W': '学术环西侧',
    'pool': '游泳馆', 'east_dome': '东侧穹顶', 'west_dome': '西侧穹顶',
    'bridge_far': '北桥远端', 'bridge_near': '北桥近端', 'north_road': '北侧道路',
    'college': '书院', 'corner_E': '东北角', 'corner_W': '西北角', 'field': '运动场',
    'NW1': '西北楼群', 'NE1': '东北楼群', 'entry': '南门'
}
NOTES = """西湖大学云谷校区 · 三处机位对照

解压全部文件后打开 index.html。五幅画面是独立渲染的三维场景。南门晴天、蓝调和积雪版使用
完全相同的 4:3 构图。图书中心与夜航拉远采用 25 fps 航拍母版的第 1671 和 7500 帧，从零计数。
可载入你有权使用的对应图片做本地划像对比。页面不读取其他文件，也不上传所选图片。

每个子目录都有 4K 宽的彩色图、16 位灰度深度图和相机 JSON。以像素值 p 计算光轴深度，
Z 米 = 1600 - 1599.75 × p / 65535。p=0 视为无效。K 和 world_to_camera_cv 对应原始渲染分辨率。
measurements.json 给出人工标注、相机投影和以参考画幅为单位的偏差。
标注用于核对构图，无法代表三维测绘精度。参考原图和原视频未随包附送。
来源和署名请见 SOURCES.md、LICENSE 和 LICENSES。
"""


def landmarks(delivery):
    review = delivery/'review'
    validation = ROOT/'validation'
    with (review/'south-axis.csv').open(encoding='utf-8-sig', newline='') as handle:
        spots = [(row['landmark'], [float(row[key]) for key in ('x_m', 'y_m', 'z_m')],
                  [float(row['photo_u']), float(row['photo_v'])])
                 for row in csv.DictReader(handle) if row['use']=='inspect']
    south = read(review/'south-axis.json')
    assert len(spots)==15
    for name, label in [('day','晴天'), ('dusk','蓝调'), ('winter','积雪')]:
        yield ('axis-'+name, '南门中轴', label, south['annotation_size'], spots, south['reference'],
               '有方 · 云谷校区建筑摄影', '同一机位拍摄晴天、蓝调和积雪。参照南门正面航拍照片，另取 15 个地标检查画面位置。')
    roof = read(validation/'roof-anchors.json')
    camera = next(p for p in roof['poses'] if p['frame']==1671)
    spots = list(zip(('屋顶西南角', '屋顶东南角', '屋顶东北角'),
                     roof['revised_roof_xyz_m'], camera['annotated_xy_px'], strict=True))
    yield ('library','图书中心退台','',roof['annotation_size_px'],spots,roof['source']+'&t=66s',
           '参考航拍 · 01:06.84', '一分钟版 00:32.68，完整外景版 01:06.84。取图书中心最高一层的三个屋顶转角。')
    night = read(validation/'night-anchors.json')
    spots = [(NIGHT_NAMES[key], xyz, uv)
             for (key,xyz),uv in zip(night['points'].items(),night['frames']['7500'],strict=True)
             if uv is not None]
    assert len(spots)==17
    yield ('night','夜航拉远','',[night['display_width'],night['height']],spots,night['reference']+'?t=300s',
           '参考航拍 · 05:00.00','一分钟版 00:57.00，完整外景版 03:13.28，夜航版 00:17.00。利用标志塔、桥和场馆检查构图。')


def inspect(directory, view):
    name, title, light, scale, spots, url, source, summary = view
    base = directory/name
    camera = read(base/'camera.json')
    size = [camera['width'],camera['height']]
    for layer in ('rgb','depth'):
        if sha256(base/(layer+'.png')) != camera[layer]:
            raise ValueError('Image checksum mismatch in '+str(base))
    assert size[0]==3840 and abs(size[1]/size[0]-scale[1]/scale[0])<1e-6
    projection = np.array(camera['K']) @ np.array(camera['world_to_camera_cv'])[:3]
    values = []
    for label, xyz, uv in spots:
        point = projection @ np.array([*xyz,1.])
        assert point[2]>0
        pixel = (point[:2]/point[2]) * np.array(scale)/size
        error = float(np.linalg.norm(pixel-uv))
        assert np.all(pixel>=0) and np.all(pixel<scale) and error<15, (name, label, pixel, uv)
        values.append(dict(name=label, xyz=xyz, observed=uv, projected=pixel.round(5).tolist(),
                           error=round(error,4)))
    errors = [item['error'] for item in values]
    median = float(np.median(errors))
    print(name, len(values),'median',round(median,3),'max',max(errors),flush=True)
    return dict(id=name,title=title,light=light,reference=scale,size=size,source=url,link=source,
                summary=summary,points=values,median=round(median,4),maximum=max(errors),
                frame=camera['frame'],project=camera['source'])


def build(delivery, package=False):
    directory = delivery/'ai/landmarks'
    views = [inspect(directory, row) for row in landmarks(delivery)]
    for view in views[1:3]:
        assert np.allclose([item['projected'] for item in view['points']],
                           [item['projected'] for item in views[0]['points']],rtol=0,atol=.001)
    data = json.dumps(views, ensure_ascii=False, indent=2)
    (directory/'measurements.json').write_text(data+'\n',encoding='utf8')
    template = (SOURCE/'landmark.html').read_text(encoding='utf8')
    assert template.count('__VIEWS__')==1
    (directory/'index.html').write_text(template.replace('__VIEWS__',data),encoding='utf8')
    if package:
        items = {name:directory/name for name in ('index.html','measurements.json')}
        for row in views:
            for name in ('camera.json','rgb.png','depth.png'):
                key = row['id']+'/'+name
                items[key] = directory/key
        items.update(credits(delivery))
        sums = ''.join(f'{sha256(path)}  {key}\n' for key,path in sorted(items.items()))
        archive(directory.parent/'Yungu-Landmarks.zip', items, {'使用说明.txt':NOTES,'SHA256SUMS':sums})


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('delivery',type=Path)
    parser.add_argument('--package',action='store_true')
    options = parser.parse_args()
    build(options.delivery, options.package)
