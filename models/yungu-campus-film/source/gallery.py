"""Build a local, offline screening room for an already exported delivery.

No web server, network request, browser extension or JavaScript package
manager is needed. Running this file writes only index.html and screening/.
"""
import argparse
import json
import subprocess
from pathlib import Path

from PIL import Image, ImageOps

from boards import index as contact_sheet


class Catalogue:
    def __init__(self, folder, available=False):
        self.available = available
        self.folder = folder
        self.thumbs = folder/'screening'
        self.thumbs.mkdir(exist_ok=True)
        self.paths = set()

    def data(self, filename):
        return json.loads((self.folder / filename).read_text('utf8'))

    def path(self, relative):
        file = self.folder / relative
        if not file.is_file() or not file.stat().st_size:
            raise FileNotFoundError(file)
        self.paths.add(relative)
        return relative

    def image(self, image, identifier, width, height=None):
        source = self.folder / self.path(image)
        target = self.thumbs/(identifier+'.jpg')
        if not target.exists() or target.stat().st_mtime_ns < source.stat().st_mtime_ns:
            with Image.open(source) as photo:
                pixels = photo.convert('RGB')
                if height:
                    pixels = ImageOps.fit(pixels, (width, height), method=Image.Resampling.LANCZOS)
                else:
                    pixels.thumbnail((width, width*2), Image.Resampling.LANCZOS)
                pixels.save(target, quality=91 if width > 500 else 87, optimize=True, subsampling=0)
        return self.path('screening/'+target.name)

    def extract(self, clip, identifier, seconds, large=True):
        source=self.folder/self.path(clip)
        result=self.thumbs/(identifier+'.jpg')
        if not result.exists() or result.stat().st_mtime_ns < source.stat().st_mtime_ns:
            subprocess.run(['ffmpeg','-nostdin','-hide_banner','-v','error','-y','-threads','2',
                            '-ss',f'{seconds:.5f}','-i',str(source),'-frames:v','1','-an',
                            '-filter_threads','1','-vf','scale=1920:1080' if large else 'scale=360:640',
                            '-q:v','2','-update','1',str(result)],check=True)
        return self.path('screening/'+result.name)

    def social(self):
        cut=self.data('social/timeline.json')
        reel=self.path('social/First-Snow.mp4')
        clean=self.path('social/First-Snow-clean.mp4')
        chapters=[]
        for i,cue in enumerate(cut['edits']):
            midpoint=cue['seconds']+cue['length']/(cut['fps']*2)
            still=self.extract(clean,'reel-%02d'%i,midpoint,False)
            chapters.append(dict(title=cue['title'],seconds=cue['seconds'],thumb=still))
        return dict(name=cut['title'],detail='晴雪同机位转场 · 原创配乐《门前初雪》 · 两版均有音乐',
                    duration='00:24',fps=24,end=24,chapters=chapters,portrait=True,
                    poster=self.image('social/Lights-9x16.png','first-snow',864),
                    versions={'标题版':reel,'无字版':clean},
                    resources=self.links({'发布文案与剪辑节奏':'social/发布建议.md','两条竖片与工程 ZIP':'Yungu-Social.zip',
                        '夜景封面 3∶4':'social/Lights-3x4.png','夜景封面 9∶16':'social/Lights-9x16.png',
                        '日景封面 3∶4':'social/Gate-3x4.png','日景封面 9∶16':'social/Gate-9x16.png',
                        '原声 WAV':'score/Snow-At-The-Gate.wav','竖屏剪辑工程':'social/First-Snow-Edit.blend'}))

    def skies(self):
        prefix='social/three-skies/'
        plan=self.data(prefix+'timeline.json')
        movie=self.path(prefix+'Three-Skies.mp4')
        items=[]
        for shot in plan['edits']:
            time=shot['seconds']
            thumb=self.extract(movie, 'skies-'+shot['slug'],time+2.5,False)
            items.append(dict(title=shot['title'],seconds=time,thumb=thumb))
        assert len(items)==5 and plan['frames']==600
        poster=self.extract(movie, 'skies-opening',2.12,False)
        return dict(name=plan['title'],detail='晴天、积雪、蓝调三屏同步取景 · 5 个固定机位 · 原创配乐《云谷的三面》',
                    duration='00:25',fps=24,end=25,chapters=items,portrait=True,poster=poster,
                    versions={'配乐成片':movie,'无声净画面':self.path(prefix+'Three-Skies-clean.mp4')},
                    resources=self.links({'三联封面 3∶4':prefix+'Three-Skies-3x4.png',
                        '三屏分轨剪辑工程':prefix+'Three-Skies-Edit.blend','竖片发布包':'Yungu-Social.zip',
                        '原声 WAV':'score/Three-Skies.wav','发布文案':'social/发布建议.md',
                        '机位轨迹':prefix+'timeline.json','全景与深度包':'ai/Yungu-Panoramas.zip'}))

    def axis(self):
        folder='winter/axis/'
        plan=self.data(folder+'timeline.json')
        assert plan['frames']==288 and plan['fps']==24 and len(plan['edits'])==3
        parts=[]
        for shot, frame in zip(plan['edits'],[0,144,287],strict=True):
            still=self.path(folder+f'frame-{frame:03}.png')
            thumb=self.image(still,'axis-thumb-'+str(frame),256,144)
            parts.append(dict(title=shot['title'],seconds=shot['seconds'],thumb=thumb,still=still))
        return dict(name='中轴入冬',duration='00:12',fps=24,end=12,chapters=parts,raster='1920 × 1440',
                    detail='同一条相机轨迹从晴日推进到暮雪 · 第 6 秒经过校准机位 · 配乐《门前初雪》后半段',
                    poster=self.image(parts[-1]['still'],'axis-opening',1920),
                    versions={'配乐成片':self.path(folder+'South-Axis.mp4'),
                              '无声净画面':self.path(folder+'South-Axis-clean.mp4'),
                              '深度':self.path(folder+'South-Axis-depth.mp4')},
                    resources=self.links({'机位核对':'ai/landmarks/index.html','逐帧相机':folder+'cameras.json',
                        '288 帧深度与视频':'ai/Yungu-South-Axis.zip','原声 WAV':'score/Snow-At-The-Gate.wav'}))

    def night(self):
        table = self.data('FPV/night/timeline.json')
        assert table['frames']==500 and len(table['edits'])==3
        chapters=[]
        for e in table['edits']:
            cut=self.path('FPV/minute/'+e['clip']+'.mp4')
            shot=self.extract(cut,'night-'+e['clip'],e['length']*.36/25)
            chapters.append(dict(title=e['title'],seconds=e['seconds'],category='夜景',master=e['master_start'],
                                 thumb=self.image(shot,'mini-night-'+e['clip'],256,144),clip=cut,still=shot))
        return dict(name='夜航云谷',duration='00:20',fps=25,end=20,chapters=chapters,
                    detail='一分钟精选的夜航段 · 标志塔、学术会堂与校园全景 · 配乐《环上的光》',
                    poster=chapters[0]['still'],
                    versions={'配乐成片':self.path('FPV/night/Yungu-Night.mp4')},
                    resources=self.links({'配乐原曲':'score/Light-Circuit.wav','夜航剪辑表':'FPV/night/timeline.json',
                                         '外景三维工程':'FPV/Westlake-FPV.blend'}))

    def fpv(self):
        plan=self.data('FPV/timeline.json')
        items, cards=[],[]
        for i,shot in enumerate(plan['edits']):
            stem=shot['clip']
            path=self.path('FPV/minute/'+stem+'.mp4')
            sample=shot['length']*.48/25
            if i==1: sample=.92
            if i==6: sample=2.64
            frame=self.extract(path,'fpv-'+stem,sample)
            items.append(dict(title=shot['title'], frame=shot['first'], seconds=shot['seconds'],master=shot['master_start'],
                              category='日景' if shot['first']<1000 else '夜景',
                              thumb=self.image(frame, 'mini-'+stem, 256, 144),clip=path,still=frame))
            cards.append((self.folder/frame,shot['title'],f"00:{shot['seconds']:05.2f}"))
        assert len(items)==11 and items[8]['seconds']==40
        end=self.extract(items[-1]['clip'],'fpv-wide',7.5)
        cards.append((self.folder/end,'拉远收束','00:59.22'))
        contact_sheet(self.folder/'FPV/Yungu-FPV-shots.jpg',cards,'一分钟穿越云谷',
                      '西湖大学    /    11 个外景镜头     1920 × 1080     25 fps')
        return dict(name='一分钟穿越云谷',detail='航拍外景精选 · 40 秒日景与 20 秒夜航 · 原创配乐《环上的光》',
                    duration='01:00',fps=25,end=60,chapters=items,poster=items[-1]['still'],
                    versions={'配乐成片':self.path('FPV/Yungu-FPV.mp4'),
                              '无声净画面':self.path('FPV/Yungu-FPV-clean.mp4')},
                    resources=self.links({'分镜图':'FPV/Yungu-FPV-shots.jpg',
                        '地点字幕':'FPV/Yungu-FPV.zh.srt', '相机轨迹':'FPV/minute-poses.csv',
                        '剪辑工程':'FPV/Yungu-FPV-Edit.blend','配乐 WAV':'score/Light-Circuit.wav'}))

    def exterior(self):
        from drone.cut import KEY_FRAMES
        plan = self.data('FPV/exterior/timeline.json')
        assert len(plan['edits'])==22 and plan['frames']==4916 and plan['fps']==25
        cards, chapters = [], []
        for part in plan['edits']:
            slug = part['clip']
            clock = part['first']/25
            clip = self.path('FPV/exterior/clips/'+slug+'.mp4')
            original = KEY_FRAMES[int(slug[:2])-1]
            assert part['master_start']<=original<=part['master_end']
            still = self.extract(clip,'outside-'+slug,(original-part['master_start'])/25)
            group = '日景' if part['first']<3971 else '夜景'
            thumb = self.image(still,'outside-thumb-'+slug,256,144)
            chapters.append(dict(title=part['title'],frame=part['first'],seconds=clock,category=group,master=part['master_start'],
                                 thumb=thumb,clip=clip,still=still))
            cards.append((self.folder/still,part['title'],f"{int(clock//60):02}:{clock%60:05.2f}"))
        contact_sheet(self.folder/'FPV/exterior/shots.jpg',cards,'环行云谷',
                      '日夜外景    /    22 镜     1920 × 1080     25 fps',cols=4,
                      footer='西湖大学云谷校区独立三维重建    /    02:38.84 进入蓝调')
        return dict(name='环行云谷',duration='03:17',fps=25,end=4916/25,chapters=chapters,
                    detail='16 段日景与 6 段蓝调 · 保留完整外景航线 · 原创配乐《昼与蓝》',
                    poster=chapters[15]['still'],versions={
                        '配乐成片':self.path('FPV/exterior/Yungu-Exterior.mp4'),
                        '无声净画面':self.path('FPV/exterior/Yungu-Exterior-clean.mp4')},
                    resources=self.links({'22 镜概览':'FPV/exterior/shots.jpg',
                        '地点字幕':'FPV/exterior/Yungu-Exterior.zh.srt','相机轨迹':'FPV/exterior/poses.csv',
                        '剪辑工程':'FPV/Exterior-Edit.blend','配乐 WAV':'score/Day-and-Blue.wav'}))

    def study(self):
        from drone.cut import KEY_FRAMES
        plan=self.data('FPV/study/timeline.json')
        assert len(plan['edits']) == len(KEY_FRAMES) == 37
        shots, cards = [], []
        for entry,keyframe in zip(plan['edits'],KEY_FRAMES):
            slug = entry['clip']
            video = self.path('FPV/study/clips/'+slug+'.mp4')
            start = entry['first']
            assert start <= keyframe <= entry['last']
            still = self.extract(video,'study-'+slug,(keyframe-start)/25)
            label = entry['title']
            interior = entry['stage'] == 'studio'
            group = '室内' if interior else '日景' if start < 6639 else '夜景'
            method = '室内布景' if interior else '外景 · EGL' if entry['source']=='egl' else '外景 · Cycles'
            shots.append(dict(title=label,frame=start,seconds=start/25,category=group,master=start,
                              caption=label+'（创作布景）' if interior else label,method=method,
                              thumb=self.image(still,'strip-'+slug,256,144),clip=video))
            cards.append((self.folder/still,label,f"{start//1500:02}:{(start/25)%60:05.2f}"))
        contact_sheet(self.folder/'FPV/study/shots.jpg',cards,'掠过云谷',
                      '全长预演    /    37 镜     1280 × 720     25 fps',cols=4,
                      footer='西湖大学云谷校区三维预演    /    室内为创作布景')
        return dict(name='掠过云谷',duration='05:10',fps=25,end=310.4,pictureEnd=7584/25,
                    raster='1280 × 720',chapters=shots,
                    detail='全长分镜预演 · 22 个校园外景与 15 个室内创作布景 · 原创配乐《掠过云谷》',
                    poster=self.extract(shots[-1]['clip'],'study-wide',5.84),
                    versions={'全长预演':self.path('FPV/study/Yungu-Flight-Study.mp4')},
                    resources=self.links({'37 镜概览':'FPV/study/shots.jpg','地点字幕':'FPV/locations.zh.srt',
                        '剪辑工程':'FPV/Study-Edit.blend','渲染来源':'FPV/study/timeline.json',
                        '轨迹与内参':'FPV/poses.csv','配乐 WAV':'score/Above-Yungu.wav'}))

    def winter(self):
        album = self.data('winter/prints.json')['prints']
        photos = []
        shotlist = {}
        for row in album:
            filename = row['name']
            identifier = filename[:-4]
            path = self.path('winter/stills/'+filename)
            portrait = row['orientation'] == 'portrait'
            photos.append(dict(title=row['title'], path=path, portrait=portrait,
                               preview=self.image(path, identifier, 612 if portrait else 896)))
            shotlist[identifier[3:]] = path
        assert len(photos) == 20
        if self.available and not (self.folder/'winter/edit.json').exists():
            return None,photos
        plan=self.data('winter/edit.json')['shots']
        items, at = [], 0.
        for shot in plan:
            slug = shot['shot']
            record = shot['movie']
            vertical = record['width'] < record['height']
            source = shotlist[slug]
            scene = dict(title=shot['title'], seconds=0 if vertical else at,
                         category='竖屏' if vertical else '横屏',
                         portrait=vertical, still=source,
                         thumb=self.image(source, 'snow-'+slug, 256, 144),
                         clip=self.path('winter/shorts/'+record['file']),
                         clean=self.path('winter/clean/'+record['file']))
            if vertical:
                scene['poster'] = self.image(source, 'cover-'+slug, 1080)
            else:
                at += record['seconds']
            items.append(scene)
        items.sort(key=lambda i: i['portrait'])
        assert len(items) == 8 and at == 42
        for slug, title, file, portrait in [('snow-garden','雪中小亭','Garden',False),
                                            ('hall-glow','金色回廊','Auditorium',True)]:
            source = shotlist[slug]
            items.append(dict(title=title, seconds=0, portrait=portrait, loop=True,
                              still=source, category='循环',
                              poster=self.image(source, 'loop-'+slug, 1080 if portrait else 1920),
                              thumb=self.image(source, 'mini-'+slug, 256, 144),
                              clip=self.path('winter/loops/'+file+'-4K.mp4')))
        movie = dict(name='雪落云谷', detail='模拟降雪 · 六段横屏、两段竖屏与两条 4K 循环', duration='00:42',
                     fps=24, end=42, chapters=items,
                     poster=self.image(shotlist['evening-snow'], 'blue-hour', 1920),
                     versions={'配乐成片':self.path('winter/Snowfall.mp4'),
                               '无声净画面':self.path('winter/Snowfall-clean.mp4')},
                     resources=self.links({'20 幅雪景概览':'winter/Snowfall-prints.jpg',
                                           '雪景相机':'winter/cameras/views.json',
                                           '剪辑工程':'winter/Snowfall-Edit.blend'}))
        return movie, photos

    def links(self, links):
        return {label:self.path(filename) for label, filename in links.items()}

    def uhd(self, key):
        info = self.data(f'ai/{key}/media.json')
        camera = self.data(f'ai/{key}/selected-cameras-4K.json')
        names = {'rgb-4K':'4K 原片', 'rgb':'1080p', 'depth':'深度', 'normals':'法线',
                 'edges':'轮廓', 'classes':'分类'}
        versions = {title:self.path(info['videos'][name]['file']) for name, title in names.items()}
        assert key == 'main'
        versions = {'4K 配乐':self.path('video/Yungu-Campus-4K-Score.mp4'),
                    'HD 配乐':self.path('video/Yungu-Campus-HD-Score.mp4'), **versions}
        shots = []
        for i, take in enumerate(info['clips']):
            text=camera['shots'][i]['camera'].split(' · ',1)[1].split(' | ')[0]
            image=f'stills/{take}.png'
            folder = f'ai/{key}/clips/{take}/'
            parts = self.links({label:folder+name+'.mp4' for name,label in names.items()})
            resources = self.links({item:folder+name for item,name in
                                    [('首帧','first.png'), ('尾帧','last.png'), ('4K 相机','cameras-4K.json'),
                                     ('1080p 相机','cameras-1080.json')]})
            bundle='ai/originals/'+take+'.zip'
            size=(self.folder/self.path(bundle)).stat().st_size/1e9
            resources[f'无损序列 ZIP · {size:.2f} GB']=bundle
            shots.append(dict(title=text, seconds=5*i, clip=parts['4K 原片'], still=self.path(image),
                              thumb=self.image(image, key+'-'+take, 256, 144), parts=parts, files=resources))
        assert len(shots)==5
        cards=[(self.folder/s['still'],s['title'],f"00:{s['seconds']:02d}") for s in shots]
        contact_sheet(self.folder/'selected-shots.jpg',cards,'云谷一日',
                      '五个镜头    /    25 秒     3840 × 2160     24 fps')
        return dict(name='云谷一日',end=25,duration='00:25',fps=24,
                    detail='五段各 5 秒 · 4K 原画无声 · 同步深度、法线、分类与轮廓视频为 1080p',
                    poster=self.image(shots[0]['still'],'cover-main',1920),chapters=shots,versions=versions,
                    resources=self.links({'五镜分段图':'selected-shots.jpg','4K 剪辑工程':'video/Yungu-Campus-Edit.blend',
                        '配乐 WAV':'score/Three-Skies.wav',
                        '4K 相机参数':'ai/main/selected-cameras-4K.json',
                        '1080p 相机参数':'ai/main/selected-cameras-1080.json',
                        '相机轨迹':'ai/main/selected-poses-4K.csv','控制图对照':'ai/passes.jpg',
                        '南门 5 秒试用包':'ai/Yungu-Gate-5s.zip','AI 制作说明':'ai/使用说明.md',
                        '12 组 4K 无损关键帧':'ai/Yungu-Keyframes.zip','同机位全景与深度':'ai/Yungu-Panoramas.zip',
                        '三种光景对照':'ai/Weather-Atlas.jpg','场景说明':'ai/scene.json'}))

    def projects(self):
        groups = [
            ('校园漫游',{'独立离线网页':'Westlake-Walk.html',
                       '网站源码 ZIP':'westlake-yungu-walk.zip',
                       'Git 仓库备份':'westlake-yungu-walk.bundle',
                       '网页运镜导入 Blender':'ai/walk/import_camera.py',
                       '同机位光景对照':'ai/Weather-Atlas.jpg','21 幅全景与深度':'ai/Yungu-Panoramas.zip'}),
            ('三维场景', {'五套场景与相机 ZIP':'Yungu-Blender.zip','云谷校区母版':'Yungu-Campus.blend', '航拍外景':'FPV/Westlake-FPV.blend',
                         '室内布景':'FPV/Yungu-Studio.blend', '雪景场景':'winter/Yungu-Snow.blend',
                         '南门晴雪匹配':'winter/South-Gate-Match.blend','轻量模型':'Yungu-Campus.glb'}),
            ('剪辑与分镜', {'首发竖片剪辑':'social/First-Snow-Edit.blend',
                           '三屏分轨剪辑':'social/three-skies/Three-Skies-Edit.blend','4K 剪辑':'video/Yungu-Campus-Edit.blend',
                           '一分钟航拍剪辑':'FPV/Yungu-FPV-Edit.blend', '雪景剪辑':'winter/Snowfall-Edit.blend',
                           '全长预演剪辑':'FPV/Study-Edit.blend','日夜外景剪辑':'FPV/Exterior-Edit.blend','一分钟剪辑表':'FPV/timeline.json','航拍母版镜头表':'FPV/shots.json',
                           '雪景分镜表':'winter/cameras/views.json','12 个 4K 机位':'main-shots.jpg'}),
            ('原创配乐', {'门前初雪':'score/Snow-At-The-Gate.wav','环上的光':'score/Light-Circuit.wav',
                         '雪落云谷':'score/First-Snow.wav','白塔与雪':'score/Winter-Spire.wav',
                         '门灯':'score/Warm-Light.wav','云谷的三面':'score/Three-Skies.wav','昼与蓝':'score/Day-and-Blue.wav','掠过云谷 · 长版配乐':'score/Above-Yungu.wav'}),
            ('说明与源文件', {'使用说明':'使用说明.md','素材来源':'SOURCES.md',
                        '便携放映包 · 五片二十图':'Yungu-Pocket.zip','重建源码与素材':'Yungu-Source.zip','两条竖片发布包':'Yungu-Social.zip','发布文案':'social/发布建议.md',
                        'AI 视频制作说明':'ai/使用说明.md','机位核对与划像':'ai/landmarks/index.html','4K 机位与深度包':'ai/Yungu-Landmarks.zip','中轴入冬与逐帧深度':'ai/Yungu-South-Axis.zip'})]
        if self.available:
            ready=sorted((self.folder/'winter/shorts').glob('*.mp4'))
            groups.insert(1,('已完成的雪景短片',{p.stem:'winter/shorts/'+p.name for p in ready}))
            groups.insert(2,('4K 循环短片',{'雪中小亭':'winter/loops/Garden-4K.mp4',
                                           '学术会堂':'winter/loops/Auditorium-4K.mp4'}))
        result = []
        for title, group in groups:
            items = []
            if self.available:
                group={k:v for k,v in group.items() if (self.folder/v).is_file()}
            for label, file in self.links(group).items():
                source = self.folder / file
                size = source.stat().st_size
                unit = f'{size/1e6:.1f} MB' if size >= 1e6 else f'{size/1e3:.0f} KB'
                if size >= 1e9:
                    unit = f'{size/1e9:.2f} GB'
                items.append(dict(title=label, path=file, kind=source.suffix[1:].upper(), size=unit))
            result.append(dict(title=title, items=items))
        return result

    def build(self):
        snow, prints = self.winter()
        self.path('winter/Snowfall-4K.zip')
        self.image('winter/stills/19-winter-spiral.png', 'icon', 96, 96)
        info = dict(social=self.social(),prints=prints,projects=self.projects())
        if snow:
            info['winter']=snow
        if not self.available or (self.folder/'ai/Yungu-South-Axis.zip').is_file():
            info['axis']=self.axis()
            if not self.available or (self.folder/'winter/axis/South-Axis-4K.png').is_file():
                info['axis']['resources'].update(self.links({
                    '暮雪中轴 4K':'winter/axis/South-Axis-4K.png',
                    '静帧深度':'winter/axis/South-Axis-4K-Z.png',
                    '静帧相机':'winter/axis/South-Axis-4K.json'}))
        if not self.available or (self.folder/'social/three-skies/timeline.json').is_file():
            info['skies']=self.skies()
        if not self.available or (self.folder/'FPV/night/timeline.json').is_file():
            info['night']=self.night()
        if not self.available or (self.folder/'FPV/Yungu-FPV-Edit.blend').is_file():
            info['fpv']=self.fpv()
        if not self.available or (self.folder/'FPV/Study-Edit.blend').is_file():
            info['study']=self.study()
        if not self.available or (self.folder/'FPV/Exterior-Edit.blend').is_file():
            info['exterior']=self.exterior()
        if not self.available or (self.folder/'ai/main/media.json').is_file():
            info['main']=self.uhd('main')
        if not self.available or (self.folder/'ai/landmarks/index.html').is_file():
            for name in ('fpv','study','exterior'):
                if name in info:
                    info[name]['resources']['机位核对']=self.path('ai/landmarks/index.html')
        if not self.available or (self.folder/'Yungu-Pocket.zip').is_file():
            if 'fpv' in info:
                info['fpv']['resources']['便携放映包']=self.path('Yungu-Pocket.zip')
        encoded = json.dumps(info, ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c')
        template = Path(__file__).with_name('gallery.html').read_text(encoding='utf8')
        assert template.count('__MEDIA_DATA__') == 1
        document = template.replace('__MEDIA_DATA__', encoded)
        (self.folder/'index.html').write_text(document, encoding='utf8')
        print('Screening room', len(self.paths), 'verified relative file references')


if __name__ == '__main__':
    command = argparse.ArgumentParser()
    command.add_argument('delivery', type=Path)
    command.add_argument("--available", action="store_true")
    options = command.parse_args()
    Catalogue(options.delivery, options.available).build()
