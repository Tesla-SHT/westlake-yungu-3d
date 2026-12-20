"""Take five films and the snow album offline on a mobile device."""
import argparse
import json
from pathlib import Path
from tempfile import TemporaryDirectory
import subprocess

from PIL import Image

from delivery import archive, sha256, credits
from encode import write_json, load
from editing import inspect, Raster, tags

FILMS = {
    'fpv':('FPV/Yungu-FPV.mp4','一分钟穿越云谷',1500,25,1920,1080,3800),
    'winter':('winter/Snowfall.mp4','雪落云谷',1008,24,1920,1080,3750),
    'social':('social/First-Snow.mp4','如果西湖大学下雪了',576,24,1080,1920,3280),
    'skies':('social/three-skies/Three-Skies.mp4','同一处云谷，三种光景',600,24,1080,1920,3500),
    'axis':('winter/axis/South-Axis.mp4','中轴入冬',288,24,1920,1440,3850)
}


def transcode(delivery, base, key):
    name,title,count,fps,w,h,bitrate=FILMS[key]
    destination=base/'movies'
    destination.mkdir(exist_ok=True,parents=True)
    origin=delivery/name
    target=destination/Path(name).name
    stamp=base/(key+'.json')
    source=sha256(origin)
    size=Raster(w,h,fps)
    if stamp.exists():
        record=load(stamp)
        if record['source']==source and record['rate']==bitrate and record['video']==inspect(target,size,count,True):
            return record['video']
        raise FileExistsError('Use a new staging folder for '+key)
    print('Preparing',key,flush=True)
    with TemporaryDirectory(dir=base) as tmp:
        scratch=Path(tmp)
        input_args=['ffmpeg','-nostdin','-hide_banner','-loglevel','error','-threads','2','-i',str(origin)]
        encode=['-map','0:v:0','-c:v','libx264','-threads','5','-preset','medium','-profile:v','high',
                '-pix_fmt','yuv420p','-b:v',str(bitrate)+'k','-g',str(fps*2),'-color_range','tv',
                '-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',
                '-passlogfile',str(scratch/'bits')]
        subprocess.run(input_args+encode+['-pass','1','-an','-f','null','-'],check=True)
        result=scratch/target.name
        subprocess.run(input_args+encode+['-pass','2','-map','0:a:0','-c:a','aac','-ar','48000',
                       '-b:a','144k',*tags(title+' · 便携版',size,True),str(result)],check=True)
        record=inspect(result,size,count,True)
        result.replace(target)
        write_json(stamp,dict(source=source,rate=bitrate,video=record))
    print('Checked',key,record['bytes'],flush=True)
    return record

GUIDE = """西湖大学云谷校区 · 便携放映版

完整解压即可双击 index.html 浏览。手机若限制从文件夹打开网页，直接从 movies 播放，
图片都在 photos。五条配乐短片保留制作版画幅和帧率，视频经过压缩，照片为 2048 像素预览。

一分钟穿越云谷      Yungu-FPV.mp4          60 秒    横屏
雪落云谷            Snowfall.mp4           42 秒    横屏
如果西湖大学下雪了  First-Snow.mp4         24 秒    竖屏
同一处云谷，三种光景 Three-Skies.mp4       25 秒    竖屏
中轴入冬            South-Axis.mp4         12 秒    4:3

三维创作与模拟降雪，非实拍或天气记录。详情见 SOURCES.md。
发布或剪辑请优先用完整目录的高码率母版，保留三维重建说明和素材署名。
"""


def package(delivery, base):
    marker='<script type="application/json" id="info">'
    info=json.loads((delivery/'index.html').read_text(encoding='utf8').split(marker)[1].split('</script>')[0])
    records={}
    media={}
    paths={'screening/icon.jpg'}
    files=credits(delivery)
    for key in FILMS:
        record=transcode(delivery,base,key)
        records[key]=record
        selected=info[key]
        paths.add(selected['poster'])
        if key=='winter':
            selected['chapters']=[item for item in selected['chapters'] if not item.get('portrait') and not item.get('loop')]
            selected['detail']='六段模拟降雪 · 从白天的南门到暮色里的学术环 · 配乐《雪落云谷》'
        for chapter in selected['chapters']:
            for tag in ('still','clip','clean','poster'):
                chapter.pop(tag,None)
            paths.add(chapter['thumb'])
        dest='movies/'+record['file']
        files[dest]=base/dest
        selected['versions']={'配乐成片':dest}
        selected['resources']={}
        media[key]=selected
    photos=base/'photos'
    photos.mkdir(exist_ok=True)
    for row in info['prints']:
        source=delivery/row['path']
        target=photos/(source.stem+'.jpg')
        if not target.exists():
            with Image.open(source) as photo:
                picture=photo.convert('RGB')
                picture.thumbnail((2048,2048),Image.Resampling.LANCZOS)
                picture.save(target,quality=90,optimize=True)
        with Image.open(target) as photo:
            assert max(photo.size)==2048
            photo.verify()
        row['path']=row['preview']='photos/'+target.name
        files[row['path']]=target
    media['prints']=info['prints']
    for path in paths:
        files[path]=delivery/path
    template=Path(__file__).with_name('gallery.html').read_text(encoding='utf8')
    def remove_link(html,match):
        start=html.index(match)
        return html[:start]+html[html.index('</a>',start)+4:]
    for tag in ('<a class="walk-link"','<a class="action download" download href="winter/Snowfall-4K.zip"','<a href="#main"','<a href="#projects"'):
        template=remove_link(template,tag)
    template=(template.replace('20 幅模拟雪景 · 4K 原图','20 幅模拟雪景 · 长边 2048 像素').replace('云谷影像','云谷影像 · 便携版')
              .replace('FPV、winter 和 video 文件夹','movies 文件夹')
              .replace('4K 原图','保存图片')
              .replace("uhd || short || section === 'night'","uhd || short || section === 'winter' || section === 'night'")
              .replace('</style>','#variants{display:none} #resources{display:none}</style>'))
    (base/'index.html').write_text(template.replace('__MEDIA_DATA__',json.dumps(media,ensure_ascii=False)),
                                   encoding='utf8')
    files['index.html']=base/'index.html'
    write_json(base/'preview.json',dict(movies=records,photos=len(media['prints'])))
    files['preview.json']=base/'preview.json'
    sums=''.join(sha256(p)+'  '+name+'\n' for name,p in sorted(files.items()))
    archive(delivery/'Yungu-Pocket.zip',files,{'开始观看.txt':GUIDE,'SHA256SUMS':sums})


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('delivery',type=Path)
    parser.add_argument('staging',type=Path)
    parser.add_argument('--prepare',action='store_true')
    args=parser.parse_args()
    if args.prepare:
        for item in FILMS:
            if (args.delivery/FILMS[item][0]).is_file():
                transcode(args.delivery,args.staging,item)
    else:
        package(args.delivery,args.staging)
