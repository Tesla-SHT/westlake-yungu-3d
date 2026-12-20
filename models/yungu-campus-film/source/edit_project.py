"""Build small relocatable Blender editing projects from delivered shots.

This module opens Blender's factory video editing layout without loading user
scripts. The cut is made of editable movie and sound strips. The relative paths
need the sibling clips and score directories. No original film is required.
"""
import argparse
import json
from pathlib import Path

import bpy

CREDIT='© OpenStreetMap contributors · openstreetmap.org/copyright · ODbL 1.0\nContains modified Copernicus Sentinel data 2026.'
FLIGHT_NOTE="""掠过云谷

剪辑时间线为 25 帧/秒，从 0 开始。
第 1 轨是独立配乐，第 2 轨是 37 个镜头和片尾，第 3 轨是收尾淡出。关闭音乐轨可以预览净画面。

画面条带来自独立渲染的净画面。选中镜头，在侧栏的自定义属性里可以找到对应三维工程和原始帧号。

修改室外运动时打开同目录下的 Westlake-FPV.blend。室内为独立创作的摄影棚布景，打开 Yungu-Studio.blend。
相机和剪辑索引见 shots.json。目录里还附有可选地点字幕。

工程通过相对路径读取 clips 和上一级 score。移动时请保留目录结构。
"""
MINUTE_NOTE="""一分钟穿越云谷

这是 60 秒外景精选，25 帧/秒。画面从第 0 帧到第 1499 帧，第 1000 帧转入夜航。
第 1 轨是独立配乐《环上的光》，第 2 轨是 11 支可单独调整的镜头。
按 M 可在当前帧放置时间标记。选中镜头时，自定义属性里可以查看原始帧号。

查看原始三维相机请打开 Westlake-FPV.blend。minute-poses.csv 前两列是成片帧号和相应的原始帧号。
配套地点字幕是 Yungu-FPV.zh.srt。移动时请保留 minute 和上一级 score 目录。
"""
UHD_NOTE="""云谷一日

这条 4K 时间线为 24 fps，共五镜，每镜 5 秒。原始摄影机来自 Yungu-Campus.blend。
画面与配乐《云谷的三面》分轨。原始帧和成片帧的对照见 ai/main/selected-poses-4K.csv。
工程使用相对路径，移动时请保留上一级 ai/main/clips、score 目录和母版。
"""
SOCIAL_NOTE="""如果西湖大学下雪了

竖屏 1080 × 1920，24 fps。第 1 轨为原创配乐《门前初雪》，第 2 轨有 10 段独立画面。
第 3 轨的开头、转雪和落款是独立透明图。可以移动、删减、淡出或换成自己的文字。
按 2 秒处的节拍从晴天切入雪景时，两段南门的镜头使用连续的相机轨迹。
部分雪景从固定机位上叠加三维降雪。条带的 source_kind 记录了来源类型。
剪辑的相对路径指向本目录 edit 和上一级 score。请保持目录结构。
"""
SKIES_NOTE="""同一处云谷，三种光景

25 秒，24 帧/秒，1080 × 1920。第 1 轨是《云谷的三面》，第 2–4 轨依次为晴天、降雪和暮色，第 5 轨是两条可隐藏的分隔线。
每个机位 120 帧，三条画面均可单独替换或调色。三个天气版本共享同一个固定光心和转动轨迹。
顶层和底层的位移分别是 +640 和 −640 像素。请保持 edit 和上级的 score 目录相对位置。
这是非官方三维创作。学校立面、植被、天气和照明均含艺术处理。
"""

STUDY_NOTE="""掠过云谷 · 全长三维分镜预演

按 25 帧/秒编排，时间线从第 0 帧到第 7759 帧。第 1 轨为《掠过云谷》配乐，第 2 轨为
37 个独立镜头与片尾。最后一镜的淡出已经写入画面。预演画幅 1280 × 720。

蓝色和紫色条带为室外，橙色为独立虚构的 15 段室内布景。查看相机请用本目录的
Westlake-FPV.blend 和 Yungu-Studio.blend。14 个外景镜头用 EGL 渲染，
其余镜头为 Cycles 素材。原始片号、渲染来源和相机帧号详见 study/timeline.json。
可选字幕见 locations.zh.srt。移动工程时请保留 study 和上一级 score 目录。
"""
SNOW_NOTE="""雪落云谷

右上方的场景菜单可以切换横版和两支竖版。时间线从第 1 帧开始，24 帧/秒。第 1 轨为配乐，第 2 轨为各段净画面，横版共 42 秒。

在 Yungu-Snow.blend 中可以调整原始机位、积雪、材质与照明。镜头帧号和宽高请参阅 cameras/views.json。当前时间线采用已完成景深与降雪合成的分段素材。

这些画面是模拟创作。移动工程时请保留 clean 和上一级 score 目录。
"""


def startup(label,guide):
    default='startup/bl_app_templates_system/Video_Editing/startup.blend'
    layout=next((Path(p)/default for p in bpy.utils.script_paths() if (Path(p)/default).is_file()),None)
    if not layout:
        raise FileNotFoundError('The Blender Video Editing layout is required')
    bpy.ops.wm.open_mainfile(filepath=str(layout),use_scripts=False,load_ui=True)
    scene=bpy.context.scene
    scene.name=label
    notes=bpy.data.texts.new('剪辑说明 · '+label)
    notes.write(guide+'\n'+CREDIT+'\n')
    notes.cursor_set(0)
    notes.use_fake_user=True
    notes.use_module=False
    for area in bpy.context.screen.areas:
        if area.type=='FILE_BROWSER':
            area.type='TEXT_EDITOR'
            pane=area.spaces.active
            pane.text=notes
            pane.show_line_numbers=False
            pane.show_word_wrap=True
            pane.font_size=13
            pane.top=0
    bpy.context.preferences.filepaths.save_version=0
    return scene


def fit(scene):
    scene.frame_set(scene.frame_start)
    for area in bpy.context.screen.areas:
        if area.type!='SEQUENCE_EDITOR':
            continue
        window=next(r for r in area.regions if r.type=='WINDOW')
        space=area.spaces.active
        space.show_region_ui=False
        with bpy.context.temp_override(area=area,region=window):
            if space.view_type=='SEQUENCER':
                if bpy.ops.sequencer.view_all.poll():
                    bpy.ops.sequencer.view_all()
            elif bpy.ops.sequencer.view_all_preview.poll():
                bpy.ops.sequencer.view_all_preview()


def timeline(scene,rate,width,height,start,count,name):
    scene.frame_start=start
    scene.frame_end=start+count-1
    scene.frame_set(start)
    scene.render.fps=rate
    scene.render.fps_base=1.
    scene.render.resolution_x=width
    scene.render.resolution_y=height
    scene.render.resolution_percentage=100
    scene.render.pixel_aspect_x=scene.render.pixel_aspect_y=1.
    scene.render.use_sequencer=True
    scene.render.use_compositing=False
    scene.display_settings.display_device='sRGB'
    scene.view_settings.view_transform='Standard'
    scene.view_settings.look='None'
    scene.view_settings.exposure=0.
    scene.view_settings.gamma=1.
    scene.sequencer_colorspace_settings.name='sRGB'
    scene.render.image_settings.file_format='FFMPEG'
    scene.render.ffmpeg.format='MPEG4'
    scene.render.ffmpeg.codec='H264'
    scene.render.ffmpeg.constant_rate_factor='PERC_LOSSLESS'
    scene.render.ffmpeg.audio_codec='AAC'
    scene.render.ffmpeg.audio_bitrate=256
    scene.render.ffmpeg.audio_mixrate=48000
    scene.render.filepath='//exports/'+name+'-'
    scene['credits']=CREDIT
    scene['purpose']='Non-official reconstruction for creative production.'
    editor=scene.sequence_editor_create()
    editor.channels[1].name='音乐'
    editor.channels[2].name='画面'
    return editor.strips


def relative(path,folder):
    return bpy.path.relpath(str(path.resolve(strict=True)),start=str(folder.resolve()))


def picture(scene,folder,path,title,at,count,source='',first=0,tag='COLOR_04'):
    strips=scene.sequence_editor.strips
    clip=strips.new_movie(title,str(path.resolve(strict=True)),2,at)
    if clip.frame_duration!=count or abs(clip.fps-scene.render.fps)>.0001:
        raise ValueError(f'{title} · {clip.frame_duration} frames at {clip.fps} fps')
    element=clip.elements[0]
    assert (element.orig_width,element.orig_height)==(scene.render.resolution_x,scene.render.resolution_y)
    clip.filepath=relative(path,folder)
    clip.blend_type='REPLACE'
    clip.color_tag=tag
    clip.select=False
    clip['camera_set']=source
    clip['first_frame']=first
    clip['last_frame']=first+count-1
    scene.timeline_markers.new(title,frame=at)
    return clip


def score(scene,folder,path):
    strip=scene.sequence_editor.strips.new_sound('配乐 · '+path.stem,str(path.resolve(strict=True)),1,scene.frame_start)
    strip.sound.filepath=relative(path,folder)
    strip.show_waveform=True
    strip.select=False
    strip.color_tag='COLOR_05'
    frames=scene.frame_end-scene.frame_start+1
    if strip.frame_duration!=frames:
        raise ValueError(f'Expected {frames} audio frames, read {strip.frame_duration}')
    return strip


def fade(scene,start,last):
    scene.sequence_editor.channels[3].name='淡出'
    white=scene.sequence_editor.strips.new_effect('淡至纸白','COLOR',3,start,frame_end=last+1)
    white.blend_type='ALPHA_OVER'
    white.color=(247./255.,247./255.,244./255.)
    for frame,level in [(start,0.),(last,1.)]:
        white.blend_alpha=level
        white.keyframe_insert(data_path='blend_alpha',frame=frame)
    white.select=False


def save(scene,output):
    bpy.context.window.scene=scene
    fit(scene)
    bpy.ops.wm.save_as_mainfile(filepath=str(output.resolve()),compress=True,relative_remap=False)
    print('Timeline',output,scene.frame_start,scene.frame_end,flush=True)


def fpv(directory):
    folder=directory/'FPV'
    data=json.loads((folder/'shots.json').read_text('utf8'))
    scene=startup('掠过云谷 · 航拍剪辑',FLIGHT_NOTE)
    timeline(scene,data['rate'],*data['format'],0,data['edit_frames'],'Yungu-FPV')
    for i,shot in enumerate(data['shots'],1):
        studio=shot['source']=='studio'
        source='Yungu-Studio.blend' if studio else 'Westlake-FPV.blend'
        tag='COLOR_02' if studio else ('COLOR_06' if shot['source']=='fpv-night' else 'COLOR_04')
        picture(scene,folder,folder/'clips'/(shot['clip']+'.mp4'),f"{i:02d}  {shot['title']}",
                shot['first'],shot['frames'],source,shot['first'],tag)
    title=data['end_card']
    picture(scene,folder,folder/'credits.mp4','片尾',title['first'],title['frames'],tag='COLOR_08')
    fade(scene,title['fade_start'],title['first']-1)
    score(scene,folder,directory/'score'/'Above-Yungu.wav')
    save(scene,folder/'Yungu-FPV-Edit.blend')


def study(directory):
    folder=directory/'FPV'
    study_root=folder/'study'
    plan=json.loads((study_root/'timeline.json').read_text('utf8'))
    assert plan['frames']==7760 and plan['fps']==25 and len(plan['edits'])==37
    scene=startup('掠过云谷 · 全长预演',STUDY_NOTE)
    timeline(scene,25,1280,720,0,plan['frames'],'Yungu-Flight-Study')
    for i,shot in enumerate(plan['edits'],1):
        studio=shot['stage']=='studio'
        project='Yungu-Studio.blend' if studio else 'Westlake-FPV.blend'
        tag='COLOR_02' if studio else ('COLOR_06' if shot['first']>=6639 else 'COLOR_04')
        title=f"{i:02d}  {shot['title']}"
        strip=picture(scene,folder,study_root/'clips'/(shot['clip']+'.mp4'),
                      title,shot['first'],shot['frames'],project,shot['first'],tag)
        strip['render_source']=shot['source']
    credit=plan['end_card']
    picture(scene,folder,study_root/'credits.mp4','片尾',credit['first'],credit['frames'],tag='COLOR_08')
    score(scene,folder,directory/'score'/plan['score'])
    save(scene,folder/'Study-Edit.blend')


def uhd(directory):
    folder=directory/'video'
    plan=json.loads((directory/'ai/main/media.json').read_text('utf8'))
    scene=startup('云谷一日 · 4K 配乐版',UHD_NOTE)
    timeline(scene,24,3840,2160,1,600,'Yungu-Campus-Score')
    assert len(plan['cuts'])==5 and plan['frame_count']==600
    for i,take in enumerate(plan['cuts'],1):
        path=directory/'ai'/'main'/'clips'/take['clip']/'rgb-4K.mp4'
        title=take['camera'].split(' · ',1)[1].split(' | ')[0]
        picture(scene,folder,path,f"{i:02d}  {title}",take['first'],120,
                '../Yungu-Campus.blend',take['master_first'],'COLOR_04' if i<5 else 'COLOR_06')
    score(scene,folder,directory/'score'/'Three-Skies.wav')
    save(scene,folder/'Yungu-Campus-Edit.blend')


def social(directory):
    folder=directory/'social'
    base=folder/'edit'
    plan=json.loads((base/'strips.json').read_text('utf8'))
    scene=startup('如果西湖大学下雪了 · 竖屏',SOCIAL_NOTE)
    strips=timeline(scene,24,1080,1920,0,576,'First-Snow')
    assert plan['frames']==576 and len(plan['clips'])==10
    scene.sequence_editor.channels[3].name='字幕'
    for i,cut in enumerate(plan['clips'],1):
        source=cut['source']
        camera={'main':'../Yungu-Campus.blend','match':'../winter/South-Gate-Match.blend'}.get(
            source,'../winter/Yungu-Snow.blend')
        clip=picture(scene,folder,base/cut['movie']['file'],f"{i:02d}  {cut['title']}",cut['first'],
                     cut['length'],camera,cut['frame'],'COLOR_06' if i>6 else 'COLOR_04')
        clip['source_kind']=source
        if source=='locked':
            clip['last_frame']=cut['frame']
    for item in plan['overlays']:
        path=base/item['file']
        strip=strips.new_image(item['title'],str(path.resolve()),3,item['first'])
        strip.directory=relative(path.parent,folder).rstrip('/')+'/'
        strip.frame_final_duration=item['end']-item['first']
        strip.blend_type='ALPHA_OVER'
        strip.color_tag='COLOR_03'
        strip.select=False
        for frame,opacity in item['opacity']:
            strip.blend_alpha=opacity
            strip.keyframe_insert('blend_alpha',frame=frame)
    if scene.animation_data and scene.animation_data.action:
        for layer in scene.animation_data.action.layers:
            for timeline_strip in layer.strips:
                for bag in timeline_strip.channelbags:
                    for channel in bag.fcurves:
                        for key in channel.keyframe_points:
                            key.interpolation='LINEAR'
    score(scene,folder,directory/'score'/plan['score'])
    save(scene,folder/'First-Snow-Edit.blend')


def skies(directory):
    folder=directory/'social'/'three-skies'
    base=folder/'edit'
    plan=json.loads((base/'strips.json').read_text('utf8'))
    scene=startup('同一处云谷，三种光景',SKIES_NOTE)
    strips=timeline(scene,24,1080,1920,0,600,'Three-Skies')
    assert plan['frames']==600 and len(plan['shots'])==5
    for i,label in enumerate(['晴天','降雪','暮色','分隔线'],2):
        scene.sequence_editor.channels[i].name=label
    for n,shot in enumerate(plan['shots'],1):
        scene.timeline_markers.new(shot['title'],frame=shot['first'])
        for i,layer in enumerate(shot['layers']):
            file=base/layer['movie']['file']
            name=f"{n:02d}  {shot['title']} · {layer['label']}"
            strip=strips.new_movie(name,str(file.resolve(strict=True)),i+2,shot['first'])
            assert strip.frame_duration==120 and abs(strip.fps-24)<.001
            assert (strip.elements[0].orig_width,strip.elements[0].orig_height)==(1080,640)
            strip.filepath=relative(file,folder)
            strip.blend_type='ALPHA_OVER'
            strip.transform.scale_x=strip.transform.scale_y=1.
            strip.transform.offset_x=0
            strip.transform.offset_y=layer['y']
            strip.color_tag=('COLOR_04','COLOR_05','COLOR_06')[i]
            strip['light']=layer['light']
            strip['location_key']=shot['slug']
            strip.select=False
    line=base/plan['lines']
    lines=strips.new_image('分隔线',str(line.resolve(strict=True)),5,0)
    lines.directory=relative(base,folder).rstrip('/')+'/'
    lines.frame_final_duration=600
    lines.blend_type='ALPHA_OVER'
    lines.select=False
    score(scene,folder,directory/'score'/plan['score'])
    save(scene,folder/'Three-Skies-Edit.blend')


def exterior(directory):
    folder=directory/'FPV'
    footage=folder/'exterior'
    plan=json.loads((footage/'timeline.json').read_text('utf8'))
    assert plan['origin']==0 and plan['frames']==4916 and plan['fps']==25
    note="""环行云谷 · 日夜外景

第 1 轨为《昼与蓝》原创配乐。第 2 轨按拍摄顺序保留 22 段校区室外镜头。
全片 1920 × 1080，25 帧/秒。日景到第 3970 帧结束，第 3971 帧直接切到蓝调。
源相机位于 Westlake-FPV.blend。查看条带属性或 exterior/poses.csv 可找回原始相机帧号。
画面为独立三维模拟，建筑、植被、道路、灯光和人群均有推估。
移动时请保留相邻的 exterior 子目录和上一级 score 目录。
"""
    scene=startup('环行云谷 · 日夜外景',note)
    timeline(scene,25,1920,1080,0,plan['frames'],'Yungu-Exterior')
    at=0
    for index,part in enumerate(plan['edits'],1):
        assert part['first']==at
        title=f"{index:02d}  {part['title']}"
        path=footage/'clips'/(part['clip']+'.mp4')
        strip=picture(scene,folder,path,title,at,part['frames'],'Westlake-FPV.blend',
                      part['master_start'],'COLOR_06' if at>=3971 else 'COLOR_04')
        strip['render_source']=part['source']
        at+=part['frames']
    assert at==plan['frames']
    score(scene,folder,directory/'score'/plan['score'])
    save(scene,folder/'Exterior-Edit.blend')


def minute(directory):
    folder=directory/'FPV'
    data=json.loads((folder/'timeline.json').read_text('utf8'))
    scene=startup('一分钟穿越云谷 · 外景精选',MINUTE_NOTE)
    assert data['origin']==0 and data['frames']==1500 and data['fps']==25
    timeline(scene,data['fps'],1920,1080,0,data['frames'],'Yungu-FPV')
    at=0
    for index,cut in enumerate(data['edits'],1):
        assert cut['first']==at and cut['master_end']-cut['master_start']+1==cut['length']
        path=folder/'minute'/(cut['clip']+'.mp4')
        title=f"{index:02d}  {cut['title']}"
        picture(scene,folder,path,title,at,cut['length'],'Westlake-FPV.blend',
                cut['master_start'],'COLOR_06' if at>=1000 else 'COLOR_04')
        at+=cut['length']
    assert at==data['frames']
    score(scene,folder,directory/'score'/data['score'])
    save(scene,folder/'Yungu-FPV-Edit.blend')


def snowfall(directory):
    folder=directory/'winter'
    shots=json.loads((folder/'edit.json').read_text('utf8'))['shots']
    scene=startup('01  雪落云谷 · 横版',SNOW_NOTE)
    timeline(scene,24,1920,1080,1,1008,'Snowfall')
    at=1
    for shot in shots:
        vertical=shot['clean']['width']<shot['clean']['height']
        clip=folder/'clean'/shot['clean']['file']
        number=shot['clean']['frames']
        if vertical:
            day=shot['shot']=='winter-spire'
            other=bpy.data.scenes.new(('02  ' if day else '03  ')+shot['title']+' · 竖版')
            other.use_fake_user=True
            timeline(other,24,1080,1920,1,number,shot['shot'])
            picture(other,folder,clip,shot['title'],1,number,'Yungu-Snow.blend',shot['first'])
            score(other,folder,directory/'score'/('Winter-Spire.wav' if day else 'Warm-Light.wav'))
        else:
            picture(scene,folder,clip,shot['title'],at,number,'Yungu-Snow.blend',shot['first'],
                    'COLOR_04' if at<505 else 'COLOR_06')
            at+=number
    assert at==1009
    score(scene,folder,directory/'score'/'First-Snow.wav')
    save(scene,folder/'Snowfall-Edit.blend')


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('directory',type=Path)
    parser.add_argument('project',choices=['fpv','study','exterior','minute','winter','uhd','social','skies'])
    args=parser.parse_args()
    {'fpv':fpv,'study':study,'exterior':exterior,'minute':minute,'winter':snowfall,'uhd':uhd,'social':social,'skies':skies}[args.project](args.directory)
