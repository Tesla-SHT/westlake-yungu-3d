"""Reopen and render the delivered Blender timelines. No scripts in the files run.

Invoke in the bpy environment or after Blender's "--" separator. FFmpeg must
be available for the sample comparisons. No third-party Python modules beyond
Blender's bundled NumPy are required.
"""
import argparse
import json
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory

import bpy
import numpy as np


def require(condition, issue):
    if not condition:
        raise ValueError(str(issue))


def strip_file(strip, root):
    external = strip.filepath if strip.type == 'MOVIE' else strip.sound.filepath
    require(external.startswith('//'), f'Absolute path in {strip.name}')
    path = Path(bpy.path.abspath(external)).resolve(strict=True)
    require(path.is_relative_to(root), f'External dependency in {strip.name}')
    return path


def decode(path, size, frame=None, fps=None):
    args = ['ffmpeg', '-nostdin', '-v', 'error', '-xerror', '-threads', '2', '-filter_threads', '1']
    if frame is not None:
        args.extend(['-ss', f'{frame/fps:.9f}'])
    w, h = size
    args.extend(['-i', str(path), '-an', '-frames:v', '1', '-vf', f'scale={w}:{h}:flags=area',
                 '-pix_fmt', 'rgb24', '-f', 'rawvideo', 'pipe:1'])
    pixels = np.frombuffer(subprocess.check_output(args), dtype=np.uint8)
    return pixels.reshape(h, w, 3).astype('i2')


def restore(scene, movie, frame, root):
    path = strip_file(movie, root)
    local = frame - movie.frame_final_start
    fmt = scene.render
    horizontal = fmt.resolution_x >= fmt.resolution_y
    preview = (320, 180) if horizontal else (180, 320)
    if (fmt.resolution_x, fmt.resolution_y, scene.frame_end) == (1080, 1920, 575):
        # The independently encoded social master contains the finished text.
        source = decode(root/'social/First-Snow.mp4', preview, frame, fmt.fps)
    elif (fmt.resolution_x, fmt.resolution_y, scene.frame_end) == (1080, 1920, 599):
        source = decode(root/'social/three-skies/Three-Skies-clean.mp4', preview, frame, fmt.fps)
    else:
        source = decode(path, preview, local, fmt.fps)
    if hasattr(fmt.image_settings, 'media_type'):
        fmt.image_settings.media_type = 'IMAGE'
    fmt.image_settings.file_format = 'PNG'
    fmt.image_settings.color_mode = 'RGB'
    fmt.image_settings.color_depth = '8'
    fmt.threads_mode = 'FIXED'
    fmt.threads = 3
    with TemporaryDirectory() as folder:
        output = Path(folder) / 'vse.png'
        bpy.context.window.scene = scene
        scene.frame_set(frame)
        fmt.filepath = str(output)
        bpy.ops.render.render(write_still=True, scene=scene.name)
        restored = decode(output, preview)
    # Blender's video decoder and ffmpeg can use different colour conversions.
    # A missing file, off-centre crop, rotated portrait or double colour transform
    # causes a much greater error than the usual decoder rounding.
    mad = float(np.abs(restored-source).mean())
    require(mad < 10 and restored.mean() > 2, (movie.name, frame, mad))
    return dict(frame=frame, file=path.name, source_offset=local,
                mean_absolute_rgb_difference_8bit=round(mad, 4))


def examine(scene, root, expected, sample_all):
    first, count, rate, width, height, clips, song = expected
    last = first+count
    render = scene.render
    require((scene.frame_start, scene.frame_end) == (first, last-1), scene.name)
    require(render.fps == rate and render.fps_base == 1, scene.name)
    require((render.resolution_x, render.resolution_y) == (width, height), scene.name)
    require(render.use_sequencer and render.resolution_percentage == 100, scene.name)
    editor = scene.sequence_editor
    movies = sorted((s for s in editor.strips if s.type == 'MOVIE'), key=lambda s: s.frame_final_start)
    audio, = [s for s in editor.strips if s.type == 'SOUND']
    require(strip_file(audio, root) == root/'score'/song, audio.name)
    require(audio.frame_final_start == first and audio.frame_final_end == last, audio.name)
    require(not audio.mute and audio.channel == 1 and audio.volume > 0, audio.name)
    require(len(movies) == len(scene.timeline_markers) == len(clips), scene.name)
    require(not editor.channels[1].mute and not editor.channels[2].mute, scene.name)
    start = first
    for strip, (path, frames, original) in zip(movies, clips):
        name = strip.name
        require(strip_file(strip, root) == path, name)
        require((strip.frame_final_start, strip.frame_final_end) == (start, start+frames), name)
        require(strip.frame_duration == frames and abs(strip.fps - rate) < .001, name)
        require(strip.channel == 2 and not strip.mute, name)
        require(strip.frame_offset_start == strip.frame_offset_end == 0, name)
        require(strip['first_frame'] == original, name)
        last_original=original if strip.get('source_kind')=='locked' else original+frames-1
        require(strip['last_frame'] == last_original, name)
        if strip.get('camera_set'):
            master = Path(bpy.data.filepath).parent/strip['camera_set']
            require(master.exists() and master.resolve().is_relative_to(root), name)
        start += frames
    require(start == last, scene.name)
    effects = [s for s in editor.strips if s.type not in ('MOVIE', 'SOUND')]
    if rate == 25 and count == 7760 and width == 1920:
        require(len(effects) == 1 and effects[0].type == 'COLOR', scene.name)
        require((effects[0].frame_final_start, effects[0].frame_final_end) == (7556, 7584), scene.name)
    elif rate == 24 and count == 576:
        plan = json.loads((root/'social/edit/strips.json').read_text('utf8'))
        images = sorted(effects, key=lambda item: item.frame_final_start)
        require(len(images)==3, 'Expected opening, snow and end titles')
        for item,info in zip(images,plan['overlays']):
            require(item.type=='IMAGE' and item.channel==3 and not item.mute,item.name)
            require(item.directory.startswith('//'),item.directory)
            png=Path(bpy.path.abspath(item.directory),item.elements[0].filename).resolve(strict=True)
            require(png==root/'social/edit'/info['file'], item.name)
            require((item.frame_final_start,item.frame_final_end)==(info['first'],info['end']),item.name)
            for frame,alpha in info['opacity']:
                scene.frame_set(frame)
                require(abs(item.blend_alpha-alpha)<.001,(item.name,frame,alpha))
    else:
        require(not effects, scene.name)
    samples = {first, first+count//2, last-1}
    if rate == 24 and count == 576:
        samples.update([47,48,73,93,95,96,486,493,506,563,572])
    if rate == 24 and count == 600:
        samples.update([120,121,240,241,360,361,480,481])
    if rate == 25 and count == 7760:
        samples.update([145, 3971, 6639, 7368, 7554, 7650])
    if rate == 25 and count == 1500:
        samples.update([144, 145, 999, 1000])
    if sample_all:
        samples.update((s.frame_final_start + s.frame_final_end)//2 for s in movies)
    results = []
    for frame in sorted(samples):
        active, = [s for s in movies if s.frame_final_start <= frame < s.frame_final_end]
        results.append(restore(scene, active, frame, root))
    return dict(scene=scene.name, fps=rate, first=first, frames=count, raster=[width,height],
                audio=song, movie_strips=len(movies), effects=len(effects), checked=results)


def examine_skies(root, sample_all):
    folder = root/'social/three-skies'
    project = folder/'Three-Skies-Edit.blend'
    plan = json.loads((folder/'edit/strips.json').read_text('utf8'))
    bpy.ops.wm.open_mainfile(filepath=str(project), load_ui=True, use_scripts=False)
    require(not bpy.data.libraries and not any(text.use_module for text in bpy.data.texts), project)
    scene, = bpy.data.scenes
    editor = scene.sequence_editor
    render = scene.render
    require((scene.frame_start, scene.frame_end, render.fps, render.fps_base) == (0,599,24,1), scene.name)
    require((render.resolution_x, render.resolution_y, render.resolution_percentage) == (1080,1920,100), scene.name)
    require(render.use_sequencer and all(not editor.channels[c].mute for c in range(1,6)), scene.name)
    require(len(scene.timeline_markers)==5 and len(editor.strips)==17,scene.name)
    sound, = [s for s in editor.strips if s.type=='SOUND']
    require(strip_file(sound, root) == root/'score/Three-Skies.wav',sound.name)
    require(sound.channel==1 and not sound.mute and sound.volume>0 and
            (sound.frame_final_start,sound.frame_final_end)==(0,600),sound.name)
    line, = [s for s in editor.strips if s.type=='IMAGE']
    require(line.directory.startswith('//') and line.channel==5 and not line.mute,line.name)
    png = Path(bpy.path.abspath(line.directory),line.elements[0].filename).resolve(strict=True)
    require(png==folder/'edit/lines.png' and (line.frame_final_start,line.frame_final_end)==(0,600),line.name)
    movies = [s for s in editor.strips if s.type=='MOVIE']
    require(len(movies)==15,scene.name)
    samples = {0,119,120,300,479,480,599}
    for n,shot in enumerate(plan['shots']):
        at = 120*n
        require(at==shot['first'] and shot['length']==120,shot['title'])
        if sample_all:
            samples.update([at,at+59,at+119])
        for i,layer in enumerate(shot['layers']):
            strip, = [s for s in movies if s.channel==i+2 and s.frame_final_start==at]
            require(strip_file(strip,root)==folder/'edit'/layer['movie']['file'],strip.name)
            require(strip.frame_duration==120 and strip.frame_final_end==at+120 and
                    strip.frame_offset_start==0 and abs(strip.fps-24)<.001,strip.name)
            require(not strip.mute and strip.blend_type=='ALPHA_OVER',strip.name)
            t=strip.transform
            require((t.scale_x,t.scale_y,t.offset_x,t.offset_y)==(1,1,0,(1-i)*640),strip.name)
    checks=[]
    for frame in sorted(samples):
        top, = [s for s in movies if s.channel==2 and s.frame_final_start <= frame < s.frame_final_end]
        checks.append(restore(scene, top, frame, root))
    report = dict(scene=scene.name, fps=24, first=0, frames=600, raster=[1080,1920],
                  audio=plan['score'], movie_strips=len(movies), effects=1, checked=checks)
    return dict(blender=bpy.app.version_string, file=project.name, relative_paths=True, scenes=[report])


def check(directory, key, sample_all):
    root = directory.resolve()
    if key == 'skies':
        return examine_skies(root, sample_all)
    if key == 'uhd':
        folder = root/'ai/main'
        project = root/'video/Yungu-Campus-Edit.blend'
        plan = json.loads((folder/'media.json').read_text('utf8'))
        clips = [(folder/'clips'/s['clip']/'rgb-4K.mp4',120,s['master_first']) for s in plan['cuts']]
        require(len(clips)==5, 'Expected five 4K shots')
        expected = [(1,600,24,3840,2160,clips,'Three-Skies.wav')]
    elif key == 'social':
        folder = root/'social'
        project = folder/'First-Snow-Edit.blend'
        plan = json.loads((folder/'edit/strips.json').read_text('utf8'))
        clips = [(folder/'edit'/s['movie']['file'],s['length'],s['frame']) for s in plan['clips']]
        require(len(clips)==10,'Expected ten portrait shots')
        expected = [(0,576,24,1080,1920,clips,'Snow-At-The-Gate.wav')]
    elif key == 'minute':
        folder = root/'FPV'
        project = folder/'Yungu-FPV-Edit.blend'
        plan = json.loads((folder/'timeline.json').read_text('utf8'))
        clips = [(folder/'minute'/(s['clip']+'.mp4'), s['length'], s['master_start']) for s in plan['edits']]
        require(len(clips) == 11 and plan['edits'][8]['first'] == 1000, plan['title'])
        expected = [(0, 1500, 25, 1920, 1080, clips, 'Light-Circuit.wav')]
    elif key == 'exterior':
        folder = root/'FPV'/'exterior'
        project = root/'FPV'/'Exterior-Edit.blend'
        plan = json.loads((folder/'timeline.json').read_text('utf8'))
        clips = [(folder/'clips'/(s['clip']+'.mp4'), s['frames'], s['master_start']) for s in plan['edits']]
        require(len(clips)==22 and plan['edits'][16]['first']==3971,plan['title'])
        expected = [(0,4916,25,1920,1080,clips,'Day-and-Blue.wav')]
    elif key == 'study':
        folder = root/'FPV'/'study'
        project = root/'FPV'/'Study-Edit.blend'
        plan = json.loads((folder/'timeline.json').read_text('utf8'))
        clips = [(folder/'clips'/(s['clip']+'.mp4'), s['frames'], s['first']) for s in plan['edits']]
        clips.append((folder/'credits.mp4', 176, 0))
        require(len(clips) == 38, 'Expected 37 shots and the end card')
        expected = [(0, 7760, 25, 1280, 720, clips, 'Above-Yungu.wav')]
    elif key == 'fpv':
        folder = root/'FPV'
        project = folder/'Yungu-FPV-Edit.blend'
        plan = json.loads((folder/'shots.json').read_text('utf8'))
        clips = [(folder/'clips'/(s['clip']+'.mp4'), s['frames'], s['first']) for s in plan['shots']]
        clips.append((folder/'credits.mp4', 176, 0))
        expected = [(0, 7760, 25, 1920, 1080, clips, 'Above-Yungu.wav')]
    else:
        folder = root/'winter'
        project = folder/'Snowfall-Edit.blend'
        plan = json.loads((folder/'edit.json').read_text('utf8'))
        wide, tall = [], []
        for shot in plan['shots']:
            record = shot['clean']
            cell = folder/'clean'/record['file'], record['frames'], shot['first']
            (wide if record['width']==1920 else tall).append(cell)
        expected = [(1, 1008, 24, 1920, 1080, wide, 'First-Snow.wav'),
                    (1, 144, 24, 1080, 1920, [tall[0]], 'Winter-Spire.wav'),
                    (1, 144, 24, 1080, 1920, [tall[1]], 'Warm-Light.wav')]
    bpy.ops.wm.open_mainfile(filepath=str(project), load_ui=True, use_scripts=False)
    require(not bpy.data.libraries and not any(text.use_module for text in bpy.data.texts), project)
    scenes = sorted(bpy.data.scenes, key=lambda s: s.name)
    require(len(scenes) == len(expected) and scenes[0] == bpy.context.scene, project)
    report = [examine(scene, root, spec, sample_all) for scene, spec in zip(scenes, expected)]
    return dict(blender=bpy.app.version_string, file=project.name, relative_paths=True, scenes=report)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('directory', type=Path)
    parser.add_argument('edit', choices=['fpv', 'minute', 'exterior', 'study', 'winter','uhd','social','skies'])
    parser.add_argument('report', type=Path)
    parser.add_argument('--each-take', action='store_true')
    opt = parser.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else None)
    report = check(opt.directory, opt.edit, opt.each_take)
    opt.report.write_text(json.dumps(report, indent=2, ensure_ascii=False)+'\n', encoding='utf8')
    print('Reopened', report['file'], report['blender'], len(report['scenes']), 'scenes', flush=True)
