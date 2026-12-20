"""Master the 4:3 matched south-axis camera move and its time-locked Z track."""
from argparse import ArgumentParser
from pathlib import Path
import shutil
from types import SimpleNamespace

import cv2
import numpy as np

from delivery import archive, credits
from encode import load, write_json, checksum
from guidance import depth_lut, depth_limits
from winter.look import grade, finish
from winter.flakes import SnowField
import editing as edit

SIZE = edit.Raster(1920, 1440, 24)
COUNT = 288
TITLE = '中轴入冬 · 西湖大学云谷校区'
MUSIC = 'Snow-At-The-Gate.wav'
PARTS = [('day',132,'南门晴日'),('snow',204,'雪落中轴'),('snow',1038,'暮雪亮灯')]
NOTES = """# 中轴入冬
1920 × 1440，4:3，12 秒，24 fps。横向移动与下降同时进行，天气在 4 秒与 8 秒换景。
彩色净画面与深度视频都是无声 H.264。音乐版使用《门前初雪》后半段。
AI 引导请配对 South-Axis-clean.mp4 与 South-Axis-depth.mp4。0 起算的 index 是本片帧号，
frame 是对应 Blender 生产副本中的帧号。K、OpenCV 外参和 Blender 位姿均在 cameras.json。
冬季透明飘雪不改变原始几何深度。深度视频整段使用同一显示曲线，不能代替无损深度图。
depth/ 目录是 288 张 16 位光轴深度 PNG。零值无效，非零值 p 按 Z 米 = 1600 − 1599.75 × p / 65535 读取。
第 144 帧镜头通过南门中轴校核机位，光照为模拟雪天。首尾及中间参考画面见三个 PNG。
在 Blender 里打开配套的 Yungu-Campus.blend 或 Yungu-Snow.blend，在脚本工作区运行 install_axis.py，
选择这里的 cameras.json。前者会创建晴天场景，后者同时创建白昼与傍晚两段积雪场景。原场景保留。
新场景使用积雪底片。动态雪花在成片阶段按相机轨迹和深度单独合成，导入镜头后请另存为新文件。
三维重建和模拟天气，非实拍。使用时请保留 SOURCES.md 中的署名。
"""


def move(directory, delivery):
    records = []
    sources = {}
    for name, first, _ in PARTS:
        book=load(directory/('south-'+name+'.json'))
        assert (book['width'],book['height'],book['fps'])==(SIZE.width,SIZE.height,SIZE.rate)
        if name not in sources:
            assert book['source_sha256']==checksum(delivery/book['source'])
            sources[name]=book['source']
        for entry in book['frames']:
            if first<=entry['frame']<first+96:
                assert entry['index']==len(records)
                records.append(dict(source=name,**entry))
    assert len(records)==COUNT
    matrices=np.array([row['camera_to_world_blender'] for row in records])
    track=matrices[:,:3,3]
    increments=np.diff(track,axis=0)
    nominal=np.array([12.,54.,-18.])/COUNT
    error=float(np.max(np.abs(increments-nominal)))
    assert error < .0003 and np.max(np.abs(matrices[:,:3,:3]-matrices[0,:3,:3]))<1e-5
    assert np.ptp([row['K'] for row in records],axis=0).max()<.001
    reference=np.array(load(delivery/'ai/landmarks/axis-day/camera.json')['camera_to_world_blender'])
    assert np.max(np.abs(matrices[144]-reference))<.0003
    return records,sources,error


def weather(records, library, delivery):
    k=np.asarray(records[0]['K'])
    matrices=np.asarray([row['camera_to_world_blender'] for row in records[96:]])
    camera=SimpleNamespace(start=96,end=287,lens=k[0,0]*36/SIZE.width,matrices=matrices)
    view=SimpleNamespace(shot=camera,focus=311.,raster=(SIZE.width,SIZE.height),duration=192,
                         density=.84,colour='morning',photo=False,principal_offset_y=k[1,2]-SIZE.height*.5)
    field=SnowField(view,library,load(delivery/'winter/cameras/lights.json'))
    field.offset_x=k[0,2]-SIZE.width*.5
    return field


def develop(raw, field, row, size=SIZE, still=False):
    frame, idx = row['frame'], row['index']
    folder=raw/row['source']
    image = edit.read_layer(folder,'rgb',frame,size)
    depth = edit.read_layer(folder,'depth',frame,size)
    if idx < 96:
        return image,0
    field.blue=idx>=192
    exposed=grade(image,field.blue,True)
    particles=field.project(idx,size.width,size.height)
    particles[:,0]+=field.offset_x*size.width/SIZE.width
    particles[:,8]=np.clip(particles[:,8]*(.96 if field.blue else 1.13),0,.981)
    visible=field.draw(exposed,depth,size.width,size.height,particles,len(particles))
    assert visible>1000
    return finish(exposed,idx,still),visible


def export(args):
    delivery = args.delivery
    raw = args.production/'south-axis'
    dest = args.test or delivery/'winter/axis'
    dest.mkdir(parents=True,exist_ok=True)
    cv2.setNumThreads(2)
    rows, sources, delta=move(raw,delivery)
    field=weather(rows,args.kernel,delivery)
    print('Checked',len(rows),'poses. Position increment error',delta,'m',flush=True)
    if args.poster:
        view = rows[240]
        size = edit.Raster(3840,2880,24)
        shot = dict(first=1086,last=1086,shot='south-axis-snow')
        high = raw/'poster'
        settings=load(high/'snow/settings.json')
        assert settings['source_sha256']==checksum(raw/'south-snow.blend')
        assert view['frame']==1086 and edit.check_plates(high/'snow',shot,size,depth=True)
        image,visible=develop(high,field,view,size,True)
        picture=dest/'South-Axis-4K.png'
        assert cv2.imwrite(str(picture),image,[cv2.IMWRITE_PNG_COMPRESSION,4])
        assert cv2.imread(str(picture)).shape==size.shape
        k=np.asarray(view['K'])
        k[:2]*=2
        depth=dest/'South-Axis-4K-Z.png'
        shutil.copyfile(high/'snow/depth'/edit.name(1086),depth)
        assert cv2.imread(str(depth),cv2.IMREAD_UNCHANGED).dtype==np.uint16
        meta=dict(view,width=size.width,height=size.height,K=k.tolist(),visible=visible,
                  rgb=checksum(picture),depth=checksum(depth),samples=settings['samples'],
                  z='Optical Z metres = 1600 - 1599.75 * p / 65535. Zero is invalid. Transparent snow excluded.')
        write_json(dest/'South-Axis-4K.json',meta)
        print('Poster',picture.name,size.size,visible,flush=True)
        return
    if args.test:
        for i in (0,96,144,192,287):
            row = rows[i]
            if (raw/row['source']/'receipts'/f"{row['frame']:04}.json").exists():
                image,n=develop(raw,field,row)
                assert cv2.imwrite(str(dest/f'test-{i}.png'),image)
                print(i,n,flush=True)
        return
    cuts=[]
    for i,(style,first,name) in enumerate(PARTS):
        part = dict(first=first,last=first+95,shot='south-axis-'+style)
        settings=load(raw/style/'settings.json')
        assert checksum(raw/('south-'+style+'.blend'))==settings['source_sha256']
        if not edit.check_plates(raw/style,part,SIZE,depth=True):
            raise FileNotFoundError(name)
        cuts.append(dict(first=i*96,length=96,seconds=i*4,title=name,source=style,source_frame=first))
    depths = [raw/row["source"]/'depth'/edit.name(row['frame']) for row in rows]
    limits=depth_limits(depths)
    table=depth_lut(limits)
    counts=[]
    def frames():
        for row in rows:
            idx=row['index']
            image,n=develop(raw,field,row)
            if idx in (0,144,287):
                assert cv2.imwrite(str(dest/f'frame-{idx:03d}.png'),image)
            counts.append(n)
            if idx%24==0:
                print('Exposure',idx,n,flush=True)
            yield image
    def zframes():
        for row in rows:
            pixels=edit.read_layer(raw/row['source'],'depth',row['frame'],SIZE)
            yield cv2.cvtColor(table[pixels],cv2.COLOR_GRAY2BGR)
    clean=dest/'South-Axis-clean.mp4'
    silent=edit.encode(clean,SIZE,COUNT,TITLE,frames(),threads=6,crf=14,preset='medium')
    audio=edit.soundtrack(clean,delivery/'score'/MUSIC,dest/'South-Axis.mp4',TITLE,
                          SIZE,COUNT,offset=12.,fade=True)
    ztrack=edit.encode(dest/'South-Axis-depth.mp4',SIZE,COUNT,TITLE+' · 光轴深度',
                       zframes(),threads=6,crf=12,preset='medium')
    write_json(dest/'cameras.json',dict(width=SIZE.width,height=SIZE.height,fps=SIZE.rate,
        sources=sources,frames=rows,origin=0,reference_frame=144,depth_view=limits,
        z='Optical Z in metres = 1600 - 1599.75 * p / 65535. Ignore p=0.',
        maximum_component_error_m=delta))
    write_json(dest/'timeline.json',dict(title=TITLE,fps=SIZE.rate,frames=COUNT,edits=cuts,origin=0,
        credit=edit.CREDIT,score=MUSIC,offset=12.,snow=counts,tracks=[audio,silent,ztrack]))
    shutil.copyfile(Path(__file__).with_name('install_axis.py'),dest/'install_axis.py')
    if args.package:
        bundle={f'depth/{i:03}.png':p for i,p in enumerate(depths)}
        for item in ['install_axis.py','cameras.json','timeline.json','frame-000.png','frame-144.png','frame-287.png',
                     audio['file'],silent['file'],ztrack['file']]:
            bundle[item]=dest/item
        bundle.update(credits(delivery))
        lines=''.join(checksum(p)+'  '+key+'\n' for key,p in sorted(bundle.items()))
        archive(delivery/'ai/Yungu-South-Axis.zip',bundle,{'使用说明.md':NOTES,'SHA256SUMS':lines})


if __name__=='__main__':
    parser=ArgumentParser(description=__doc__)
    parser.add_argument('production',type=Path)
    parser.add_argument('delivery',type=Path)
    parser.add_argument('--kernel',type=Path,required=True)
    parser.add_argument('--test',type=Path,help='Render a few available frames for inspection')
    parser.add_argument('--package',action='store_true')
    parser.add_argument('--poster',action='store_true',help='Develop a separately rendered 3840 by 2880 frame at 10 seconds')
    export(parser.parse_args())
