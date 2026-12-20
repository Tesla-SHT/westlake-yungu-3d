"""Package selected public inputs and finished renders without including raw references."""
import argparse
import hashlib
import json
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile, ZIP_STORED, ZIP_DEFLATED

SOURCE = Path(__file__).resolve().parent
ROOT = SOURCE.parent
BANNER = """西湖大学云谷校区 · 雪落云谷
独立三维重建与模拟降雪，非实景天气记录。
15 幅 3840 × 2160 横图和 5 幅 2160 × 3840 竖图。
照片对应的机位和片名见 prints.json 与 views.json。
图片按 Open Campus 3D 的 CC BY-SA 4.0 提供。
https://creativecommons.org/licenses/by-sa/4.0/

© OpenStreetMap contributors · https://www.openstreetmap.org/copyright · ODbL 1.0
Contains modified Copernicus Sentinel data 2026.
Terrain from Mapzen and Tilezen.
"""


def read(path):
    return json.loads(path.read_text(encoding='utf8'))


def sha256(path):
    with path.open('rb') as file:
        return hashlib.file_digest(file, 'sha256').hexdigest()


def archive(destination, files, notes=None):
    with TemporaryDirectory(dir=destination.parent) as work:
        temporary = Path(work) / destination.name
        with ZipFile(temporary, 'w', allowZip64=True) as package:
            for relative, path in sorted(files.items()):
                if not path.is_file() or path.is_symlink() or '..' in Path(relative).parts:
                    raise ValueError(relative)
                method = ZIP_STORED if path.suffix in {'.png','.jpg','.blend','.mp4','.npz','.webp'} else ZIP_DEFLATED
                package.write(path, relative, compress_type=method)
            if notes:
                for name, text in notes.items():
                    package.writestr(name, text)
        with ZipFile(temporary) as package:
            failure = package.testzip()
            if failure or len(package.namelist()) != len(files)+len(notes or {}):
                raise ValueError(failure or 'Wrong ZIP size')
        if destination.exists() and sha256(temporary) != sha256(destination):
            raise FileExistsError('Keep existing file. Choose a new destination for '+str(destination))
        if not destination.exists():
            temporary.replace(destination)
    print('Verified ZIP', destination.name, len(files), destination.stat().st_size, sha256(destination))


def credits(folder):
    """Include local targets of SOURCES.md links with the portable releases."""
    names = ['LICENSE','SOURCES.md','LICENSES/CC-BY-SA-4.0.txt','LICENSES/Apache-2.0.txt']
    names.extend('references/'+item for item in (
        'campus-osm.json','city-arteries.json','cover.npz','hinterland.png',
        'relief.npz','assets.json','samples.json'))
    return {name:folder/name for name in names}


def winter(root):
    folder = root/'winter'
    records = read(folder/'prints.json')['prints']
    if len(records) != 20:
        raise ValueError('Incomplete photo set')
    items = {'Snowfall-prints.jpg':folder/'Snowfall-prints.jpg', 'prints.json':folder/'prints.json',
             'views.json':folder/'cameras'/'views.json'}
    for row in records:
        file = folder/'stills'/row['name']
        if sha256(file) != row['sha256']:
            raise ValueError(row['name'])
        title = '竖图' if row['orientation'] == 'portrait' else '横图'
        items[title+'/'+file.name] = file
    archive(folder/'Snowfall-4K.zip', items, {'说明.txt':BANNER})


def portrait(folder):
    """Portable, immediately usable release with no linked master scenes required."""
    notes = """西湖大学云谷校区 · 两条竖屏短片

建议先发 social/First-Snow.mp4，封面选 social/Lights-3x4.png。
第二条用 social/three-skies/Three-Skies.mp4 和同目录 Three-Skies-3x4.png。
两条成片均为 1080 × 1920、24 帧/秒、立体声。文案和署名见 social/发布建议.md。
两部均为三维创作，雪景为模拟。请保留项目和数据来源署名，勿作为当天的天气记录。

要改片子，请解压整个 ZIP，直接打开 social/First-Snow-Edit.blend 或
social/three-skies/Three-Skies-Edit.blend。图片视频在各自的 edit 文件夹，配乐在 score。
首发片的 clean 保留音乐，三屏片的 clean 无声。三屏工程上中下三条画面可分别替换。
剪辑工程可独立工作。条带上标注的原始三维工程仅供查阅，另见完整交付目录。
"""
    items = {}
    for name in ['LICENSE','SOURCES.md','score/Snow-At-The-Gate.wav','score/Three-Skies.wav',
                 'score/Snow-At-The-Gate.json','score/Three-Skies.json']:
        items[name] = folder/name
    for part in ['social','LICENSES','references']:
        for path in sorted((folder/part).rglob('*')):
            relative = path.relative_to(folder)
            if not path.is_file() or any(p.startswith('.') for p in relative.parts):
                continue
            if path.suffix not in {'.blend','.json','.mp4','.png','.txt','.md','.npz'}:
                raise ValueError('Inspect file '+str(relative))
            items[relative.as_posix()] = path
    assert sum(name.endswith('.mp4') for name in items) == 29
    assert sum(name.endswith('.blend') for name in items) == 2
    checks = ''.join(f'{sha256(path)}  {name}\n' for name, path in sorted(items.items()))
    archive(folder/'Yungu-Social.zip',items,{'开始阅读.txt':notes,'SHA256SUMS':checks})


def blender_package(folder):
    """Keep camera examples and the five self-contained scenes together."""
    notes="""# 云谷校区 · 三维工程

先解压，打开 Yungu-Campus.blend。小键盘 0 进入相机，F12 试渲。工程在 Blender 4.5.3 与 5.2.0 中检查过。
建议先另存工作副本。贴图已内嵌。打开三维工程无需自动执行脚本，也无需联网。

| 文件 | 可改动的内容 |
| --- | --- |
| Yungu-Campus.blend | 全天候外景母版，24 fps，1–1440 帧。南门推进在 121–240，暮色会堂在 1201–1320 |
| FPV/Westlake-FPV.blend | 航拍的 22 段外景，25 fps，0–3970 与 6639–7583 帧。其余时段给室内工程 |
| FPV/Yungu-Studio.blend | 15 套单独设计的室内布景，25 fps，3971–6638 帧。室内空间为创作推估 |
| winter/Yungu-Snow.blend | 积雪、脚印、灯光、雪粒与冬季相机，24 fps，667 帧起进入蓝调。竖屏输出要交换宽高 |
| winter/South-Gate-Match.blend | 与日景完全相同的南门运镜，121–240 帧，可做同机位换季 |

Yungu-Campus.glb 便于快速看轻量几何。main-shots.jpg 和 winter/Snowfall-prints.jpg 是机位索引。
FPV/poses.csv 保留完整外景和创作布景的原始帧号。场地单位为米，Blender 世界轴为东、北、上。
画面为三维创作，参考资料、地图署名、地形来源和许可见 SOURCES.md。不能用作实地测量或飞行依据。

## 把网站里的运镜导入场景

打开外景母版。进入脚本工作区，检查并运行 ai/walk/import_camera.py，选择 ai/walk/south-gate.json 或 dusk-pan.json。
导入器会新建场景，保留原场景。雪景示例 snow-hall.json 应在 winter/Yungu-Snow.blend 运行。
ai/walk/demos 中的 WebM 是网页对同一 JSON 的彩色与近白远黑深度预览。网页使用实时网格，和 Cycles 重渲的细节有差异。
如用自己在云谷漫游中记录的轨迹，按记录时的天气选择对应工程，JSON 的 scene 字段也会给出文件名。
"""
    names=['LICENSE','SOURCES.md','Yungu-Campus.blend','Yungu-Campus.glb','main-shots.jpg',
           'FPV/Westlake-FPV.blend','FPV/Yungu-Studio.blend','FPV/poses.csv','FPV/shots.json',
           'winter/Yungu-Snow.blend','winter/South-Gate-Match.blend','winter/Snowfall-prints.jpg',
           'winter/prints.json','ai/main/cameras.json','ai/main/shots.json','ai/objects.json','ai/scene.json']
    files={name:folder/name for name in names}
    for name in ('LICENSES','references','FPV/outdoor','FPV/studio','winter/cameras','ai/walk'):
        for item in sorted((folder/name).rglob('*')):
            key = item.relative_to(folder)
            if not item.is_file() or '__pycache__' in key.parts or any(x.startswith('.') for x in key.parts):
                continue
            if item.is_symlink() or item.suffix not in {'.txt','.csv','.py','.webm','.json','.npz','.png'}:
                raise ValueError('Inspect file '+str(key))
            files[key.as_posix()]=item
    assert sum(k.endswith('.blend') for k in files)==5
    sums=''.join(sha256(p)+'  '+key+'\n' for key,p in sorted(files.items()))
    archive(folder/'Yungu-Blender.zip',files,{'开始使用.md':notes,'SHA256SUMS':sums})


def sources(folder, assets, audio):
    required = ['source', 'validation', 'references']
    files = ['README.md', 'SOURCES.md', 'requirements.txt', 'requirements-map.txt',
             'preview.webp', 'metadata.json']
    items = {name:ROOT/name for name in files}
    for template in sorted((ROOT / 'templates').glob('*.md.in')):
        items['templates/' + template.name] = template
    # The website and film use the same GLB. Keep just one copy in Git.
    model = ROOT / 'model.glb'
    items['model.glb'] = model if model.exists() else ROOT.parents[1] / 'assets/campus.glb'
    for subdir in required:
        for path in (ROOT/subdir).rglob('*'):
            if path.is_dir() or any(k.startswith('.') or k in ('__pycache__', 'node_modules') for k in path.parts):
                continue
            if path.suffix not in {'.py','.cpp','.md','.mjs','.json','.npz','.csv','.png','.html'}:
                raise ValueError('Review file before packaging '+path.name)
            items[path.relative_to(ROOT).as_posix()] = path
    repo = ROOT if (ROOT/'LICENSES').exists() else ROOT.parents[1]
    for path in [repo/'LICENSE', *sorted((repo/'LICENSES').glob('*.txt'))]:
        items[path.relative_to(repo).as_posix()] = path
    manifest = read(ROOT/'references'/'assets.json')
    for entry in manifest['materials']:
        name = entry['name']
        items['assets/'+name] = assets/name
    for entry in manifest['mobility']:
        name = entry['library']['name']
        items['assets/life/'+name] = assets/'life'/name
    music = read(ROOT/'references'/'samples.json')
    for instrument in music['instruments'].values():
        for sample in instrument:
            name = sample['path']
            items['sound/vsco/'+name] = audio/name
    for key, path in items.items():
        if path.is_symlink() or not path.is_file() or Path(key).is_absolute():
            raise ValueError(key)
    checks = ''.join(f'{sha256(path)}  {name}\n' for name, path in sorted(items.items()))
    archive(folder/'Yungu-Source.zip', items, {'SHA256SUMS':checks})


def checksums(folder):
    name = 'SHA256SUMS'
    files = [path for path in folder.rglob('*') if path.is_file() and path.name != name and
             not any(i.startswith('.') for i in path.relative_to(folder).parts)]
    with TemporaryDirectory(dir=folder) as work:
        target = Path(work)/name
        with target.open('w', encoding='utf8') as output:
            for path in sorted(files):
                if path.is_symlink():
                    raise ValueError('External file '+path.name)
                output.write(sha256(path)+'  '+path.relative_to(folder).as_posix()+'\n')
        target.replace(folder / name)
    print('Indexed', len(files), 'files')


if __name__ == '__main__':
    cli = argparse.ArgumentParser()
    cli.add_argument('directory', type=Path)
    cli.add_argument('stage', choices=('prints','source','social','blender','hashes'))
    cli.add_argument('--assets', type=Path, default=ROOT/'assets')
    cli.add_argument('--samples', type=Path, default=ROOT/'sound'/'vsco')
    args = cli.parse_args()
    if args.stage == 'prints':
        winter(args.directory)
    elif args.stage == 'social':
        portrait(args.directory)
    elif args.stage == 'blender':
        blender_package(args.directory)
    elif args.stage == 'source':
        sources(args.directory, args.assets, args.samples)
    else:
        checksums(args.directory)
