"""Distribute the 21 uncompressed panorama views, source depth and reprojection tool."""
from pathlib import Path
from tempfile import TemporaryDirectory
import argparse
import cv2
import numpy as np

from boards import index
from delivery import archive
from encode import checksum, load, write_json
from reframe import reframe

VIEWS = [
    ('gate','南门广场',0.,4.8,53.),
    ('water','水环',80.,3.,54.),
    ('arcade','学术环',177.,8.,61.),
    ('hall','学术会堂',46.5,4.1,46.),
    ('beacon','图书中心',3.,12.8,46.),
    ('field','田径场',-11.,3.,62.),
    ('overview','校园全景',-55.,-26.5,43.)
]
VARIANTS = {'day':'晴天','dusk':'蓝调','snow':'积雪'}
NOTE = """# 云谷校区 · 同机位全景

三个目录分别为晴天 day、蓝调 dusk 与积雪 snow。每个目录有相同的 7 个机位。
每个机位包括一张 5760 × 2880 等距柱状投影 RGB PNG、一张同尺寸 16 位距离图和一份相机记录。
文件名以 -z 结尾的是距离图。温度、天气与灯光为三维创作。积雪全景保留静态覆雪，未叠加动态雪粒。
全景图来自 Blender Cycles 的实体场景球面摄影机。其中心为正北，向右转为正东，左右边缘在南侧接合。
坐标为东、北、上，单位米。原始距离 d = 1600 - 1599.75 × p / 65535，p 为 0 时忽略。此处 d 沿各像素的观察射线测量。

## 换个取景角度

安装 Python、NumPy 与 opencv-python-headless，即可在本文件夹内运行下列命令。
第一个例子是南门竖版，第二个是学术会堂横版。换不同天气时可直接替换目录名，保留其余参数。

~~~sh
python reframe.py snow/gate.png gate-snow --heading 0 --pitch 4.8 --vfov 67 --size 1080 1920
python reframe.py dusk/hall.png hall-dusk --heading 46.5 --pitch 4.1 --vfov 46 --size 1920 1080
~~~

heading 从正北顺时针量，pitch 向上为正，vfov 为垂直视场角，均为度。size 依次为宽和高。
每次指定新的输出文件夹。脚本输出 rgb.png、depth.png 和 camera.json。
输出深度按相同公式解码，此时代表相机前轴的 Z 距离。边缘使用最近邻深度，避免前景与背景混出错误距离。
能在固定位置转头或变焦。需要移动相机时，请在漫游网页按 K 记录轨迹，导入配套 Blender 工程重渲。
导出分辨率可以高于输入图在该角度内的像素数，不能凭空增加场景细节。

## 来源

独立三维重建与文档 © Open Campus 3D，CC BY-SA 4.0。脚本 Apache-2.0。
地图 © OpenStreetMap contributors，https://www.openstreetmap.org/copyright 。
Contains modified Copernicus Sentinel data 2026. Terrain from Mapzen / Tilezen.
详见 SOURCES.md 与 LICENSES 文件夹。
"""


def publish(source,folder,web):
    cv2.setNumThreads(2)
    target=folder/'ai'
    settings=load(web/'assets/panorama/views.json')
    files={'reframe.py':Path(__file__).with_name('reframe.py'),'SOURCES.md':folder/'SOURCES.md'}
    for path in (folder/'LICENSES').glob('*.txt'):
        files['LICENSES/'+path.name]=path
    for filename in ('campus-osm.json','city-arteries.json','cover.npz','hinterland.png',
                     'relief.npz','assets.json','samples.json'):
        files['references/'+filename]=folder/'references'/filename
    rows=[]
    shots=[]
    with TemporaryDirectory() as temporary:
        temp=Path(temporary)
        for key,label,heading,pitch,fov in VIEWS:
            centre=settings[key]['day']['center']
            for light,text in VARIANTS.items():
                stem=source/light/key
                camera=load(stem.with_suffix('.json'))
                meta=settings[key][light]
                assert camera['centre']==centre==meta['center']
                assert camera['settings']['width']==meta['width']==5760
                assert checksum(web/'assets/panorama'/meta['filename'])==meta['sha256']
                for suffix,field in [('.png','image'),('-z.png','depth'),('.json',None)]:
                    filename=stem.with_name(key+suffix)
                    if field:
                        assert checksum(filename)==camera[field]
                    files[light+'/'+filename.name]=filename
                photo,z,params=reframe(stem.with_suffix('.png'),896,504,heading,pitch,fov)
                assert np.std(photo)>12 and np.count_nonzero(z)>10000
                assert np.allclose(np.linalg.det(params['camera_to_world_blender']),1.)
                path=temp/f'{key}-{light}.png'
                assert cv2.imwrite(str(path),photo)
                rows.append((path,label,text))
                shots.append(dict(id=key,light=light,centre=centre,rgb=camera['image'],depth=camera['depth'],
                             web=meta['sha256'],preview_camera=params))
            print('Matched',label,centre,flush=True)
        album=target/'Weather-Atlas.jpg'
        index(album,rows,'同一处云谷，三种光景','七个固定机位    /    晴天、蓝调与积雪',
              footer='云谷校区三维重建    /    模拟天气')
    files[album.name]=album
    info=folder/'review'/'spheres.json'
    write_json(info,dict(count=len(shots),size=[5760,2880],projection='Equirectangular, north at centre',
                    distance='uint16, radial metres=1600-1599.75*p/65535. Zero is invalid.',views=shots))
    files['views.json']=info
    sums=''.join(checksum(p)+'  '+key+'\n' for key,p in sorted(files.items()))
    archive(target/'Yungu-Panoramas.zip',files,{'使用说明.md':NOTE,'SHA256SUMS':sums})


if __name__=='__main__':
    cli=argparse.ArgumentParser()
    for name in ('source','delivery','web'):
        cli.add_argument(name,type=Path)
    opts=cli.parse_args()
    publish(opts.source,opts.delivery,opts.web)
