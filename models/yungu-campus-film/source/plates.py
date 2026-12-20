"""Package the selected 4K plate sequences, one self-contained ZIP per shot."""
from argparse import ArgumentParser
from pathlib import Path
import struct
from zipfile import ZipFile

from delivery import archive, sha256
from encode import load, write_json
from selected import CLIPS

MAPS = {'rgb':(8,2),'depth':(16,0),'normals':(8,2),'objects':(16,0),'classes':(8,0)}
NOTES = """# 西湖大学 · 云谷校区

本镜头 5 秒，共 120 帧，24 fps。每帧有同尺寸的原始 RGB、光轴深度、相机法线、类别与组件编号五个 PNG。以 cameras-4K.json 的 frames 数组为顺序，用 filename 找五个同名文件。frame 沿用 Blender 母版的 1 起始帧号，index 为本段从 0 起算的索引。

- rgb/ 是 3840 × 2160 的显示用 RGB8。
- depth/ 是单通道 16 位原始光轴深度，近白远黑。值 p 为 0 时忽略。其余像素的距离为 1600 − 1599.75 × p / 65535 米。
- normals/ 为相机空间法线，以 RGB8 保存。正方向依次是右、上、朝向观察者。将 RGB / 127.5 − 1 单位化，忽略天空像素。
- classes/ 的 PNG8 直接存类别编号。objects/ 的 PNG16 存组件编号，实例可能共用编号。请用最近邻缩放这两层，勿调色。编号表见 scene.json 和 objects.json。
- 在 OpenCV 坐标下，相机 +X 向右，+Y 向下，+Z 向前，首个像素中心为 (0.5, 0.5)。世界坐标以米为单位，+X 东、+Y 北、+Z 上。几何重建和天气含推估。

三维重建与画面 © Open Campus 3D 云谷校区项目 · CC BY-SA 4.0
https://creativecommons.org/licenses/by-sa/4.0/
地图 © OpenStreetMap contributors · ODbL 1.0
https://www.openstreetmap.org/copyright
Contains modified Copernicus Sentinel data 2026. Terrain from Mapzen / Tilezen.
"""


def png(frame, channel, expected):
    with frame.open('rb') as stream:
        head=stream.read(33)
    if head[:8]!=b'\x89PNG\r\n\x1a\n' or head[12:16]!=b'IHDR':
        raise ValueError(frame)
    if struct.unpack('>IIBB',head[16:26])!=(3840,2160,*MAPS[channel]):
        raise ValueError('Unexpected channel layout '+str(frame))
    if frame.stat().st_size!=expected:
        raise ValueError('Size mismatch '+str(frame))


def package(production, delivery, ready=False):
    ai=delivery/'ai'
    output=ai/'originals'
    output.mkdir(exist_ok=True)
    source=production/'main'
    raw_settings=load(source/'settings.json')
    reports=[]
    for name in CLIPS:
        folder=ai/'main'/'clips'/name
        if ready and not (folder/'clip.json').is_file():
            continue
        book=load(folder/'cameras-4K.json')
        sequence=book['frames']
        assert len(sequence)==120 and book['source_sha256']==raw_settings['source_sha256']
        assert [f['index'] for f in sequence]==list(range(120))
        data={'cameras-4K.json':folder/'cameras-4K.json', 'scene.json':ai/'scene.json',
              'objects.json':ai/'objects.json','settings.json':source/'settings.json'}
        for row in sequence:
            frame=row['frame']
            receipt=load(source/'receipts'/f'{frame:04}.json')
            assert frame==receipt['frame'] and row['filename']==f'Yungu_{frame:04}.png'
            for key in MAPS:
                origin=source/key/row['filename']
                png(origin,key,receipt['bytes'][key])
                data[key+'/'+origin.name]=origin
        target=output/(name+'.zip')
        marker=target.with_suffix('.json')
        if target.exists():
            with ZipFile(target) as package:
                hashes=package.read('SHA256SUMS').decode('utf8')
                assert len(package.infolist())==606
                assert package.read('README.md').decode('utf8')==NOTES
            assert hashes==''.join(f'{sha256(p)}  {k}\n' for k,p in sorted(data.items()))
        else:
            print('Preparing',name,'600 PNGs',flush=True)
            hashes=''.join(f'{sha256(p)}  {k}\n' for k,p in sorted(data.items()))
            archive(target,data,{'README.md':NOTES,'SHA256SUMS':hashes})
        report=dict(file=target.name, frames=120, png=600, fps=24, first=sequence[0]['frame'],
                    last=sequence[-1]['frame'],bytes=target.stat().st_size, sha256=sha256(target))
        if marker.exists():
            assert load(marker)==report
        else:
            write_json(marker,report)
        reports.append(report)
    if len(reports)==len(CLIPS):
        write_json(delivery/'review'/'4k-plates.json',dict(
            clips=reports,verified_png_headers=3000,frames=600,channels=list(MAPS)))
    print('Verified lossless bundles',len(reports),flush=True)


if __name__=='__main__':
    cli=ArgumentParser(description=__doc__)
    cli.add_argument('production',type=Path)
    cli.add_argument('delivery',type=Path)
    cli.add_argument('--ready',action='store_true')
    args=cli.parse_args()
    package(args.production,args.delivery,args.ready)
