"""Decode deliveries, check frame timestamps and compare cuts after decoding.

Run with CPython (the same environment as source/editing.py), FFmpeg and
ffprobe. Intermediate reports may be obtained from a single finished reel.
Reduced luma is a consistency check, not a visual quality metric.
"""
import argparse
import csv
import hashlib
import json
from pathlib import Path
import subprocess
import sys

import numpy as np
from PIL import Image

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'source'))
import editing
from encode import load, checksum, write_json

SIZE = (160, 90)
CHANNELS = ('rgb-4K', 'rgb', 'depth', 'normals', 'edges', 'classes')


def require(test, message):
    if not test:
        raise ValueError(str(message))


def timestamps(path, raster, count):
    args = ['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_packets',
            '-show_entries', 'packet=pts_time,dts_time,duration_time', '-of', 'json', str(path)]
    packets = json.loads(subprocess.check_output(args))['packets']
    require(len(packets) == count, path)
    # B-frames can reorder PTS, but require monotone DTS and gapless display.
    pts = np.sort([float(p['pts_time']) for p in packets])
    dts = np.array([float(p['dts_time']) for p in packets])
    require(np.all(np.diff(dts) > 0), path)
    err = np.max(np.abs(pts - np.arange(count) / raster.rate))
    require(err < 1e-6, f'Nonuniform presentation clock in {path}')
    return round(1e6 * float(err), 4)


def decode(path, filters):
    args = ['ffmpeg', '-nostdin', '-hide_banner', '-v', 'error', '-xerror',
            '-threads', '2', '-filter_threads', '1', '-i', str(path)]
    return subprocess.check_output([*args, *filters, 'pipe:1'])


def audio_info(path, duration):
    pcm = decode(path, ['-vn', '-map', '0:a:0', '-ar', '48000', '-ac', '2', '-f', 'f32le'])
    audio = np.frombuffer(pcm, dtype='<f4').reshape(-1, 2)
    expected = round(48000 * duration)
    require(expected <= len(audio) <= expected + 1024, f'Audio sample count in {path}')
    require(np.isfinite(audio).all(), f'Invalid audio samples in {path}')
    audio = audio[:expected]
    peak = float(np.max(np.abs(audio)))
    seconds = audio[:int(duration) * 48000].reshape(-1, 48000, 2)
    rms = np.sqrt(np.mean(np.square(seconds), axis=1))
    require(peak > .02 and np.min(np.max(rms, axis=0)) > .001, f'Missing audio in {path}')
    require(peak < 1.001, f'Possible clipping in {path}')
    return dict(peak=round(peak, 5), full_silent_seconds=int((rms.max(axis=1) < 1e-5).sum()),
                decoded_per_channel=len(audio), extra_codec_samples=len(pcm)//8 - expected)


def luma(path, raster, count, meaningful, colour):
    w, h = SIZE if raster.width >= raster.height else SIZE[::-1]
    args = ['-an', '-map', '0:v:0', '-vf', f'scale={w}:{h}:flags=area,format=gray',
            '-vsync', '0', '-f', 'rawvideo']
    decoded = decode(path, args)
    grey = np.frombuffer(decoded, dtype=np.uint8).reshape(-1, w*h)
    require(len(grey) == count, f'Decoded {len(grey)} of {count} frames in {path}')
    # The custom white fade and hand-drawn card contain intentional holds.
    scene = grey[:meaningful]
    levels = scene.mean(axis=1)
    changes = np.empty(len(scene) - 1)
    for k in range(0, len(changes), 240):
        sample = scene[k:k+241].astype('i2')
        changes[k:k+240] = np.mean(np.abs(np.diff(sample, axis=0)), axis=1)
    if colour:
        require(np.min(levels) > 2 and np.max(levels) < 253, f'Check exposure in {path}')
        require(np.count_nonzero(changes == 0) == 0, f'Repeated pictures in {path}')
    seam = float(np.mean(np.abs(scene[-1].astype('i2') - scene[0])))
    hashes = [hashlib.sha256(row).digest() for row in grey]
    result = dict(decoded=len(grey), analysed=len(scene),
                  mean_luma_range=[round(v, 3) for v in (levels.min(), levels.max())],
                  unchanged_luma=int(np.count_nonzero(changes == 0)),
                  last_to_first_delta=round(seam, 5),
                  delta_percentiles=np.percentile(changes, [1, 50, 99]).round(4).tolist(),
                  reduced_luma_sha256=hashlib.sha256(decoded).hexdigest())
    return hashes, result


class Review:
    def __init__(self, folder):
        self.root = folder
        self.results = {}
        self.comparisons = []

    def video(self, path, count, rate, width=1920, height=1080, music=False,
              colour=True, meaningful=None, record=None):
        key = str(path.relative_to(self.root))
        print('Decode', key, flush=True)
        raster = editing.Raster(width, height, rate)
        meta = editing.inspect(path, raster, count, music)
        if record:
            for field in ('width', 'height', 'fps', 'frames', 'bytes', 'sha256'):
                require(meta[field] == record[field], f'Manifest mismatch {key} {field}')
        meta.pop('export')
        meta.pop('file')
        meta['max_pts_error_us'] = timestamps(path, raster, count)
        if music:
            meta['audio'] = audio_info(path, count / rate)
        hashes, stats = luma(path, raster, count, meaningful or count, colour)
        self.results[key] = dict(**meta, **stats)
        return hashes

    def same(self, name, a, b):
        require(len(a) == len(b), name)
        for frame, (left, right) in enumerate(zip(a, b)):
            require(left == right, f'{name}: reduced picture mismatch at {frame}')
        self.comparisons.append(dict(item=name, frames=len(a)))

    def scored(self):
        edit=load(self.root/'video/score.json')
        require(edit['frames']==600 and edit['fps']==24, '25 s music edition')
        require(checksum(self.root/'score'/edit['score'])==edit['sha256'], edit['score'])
        require(len(edit['tracks'])==2, 'Scored versions')
        for item in edit['tracks']:
            track=item['music']
            w,h=track['width'],track['height']
            frames=self.video(self.root/item['colour'],600,24,w,h)
            master=self.video(self.root/'video'/track['file'],600,24,w,h,music=True,record=track)
            self.same(track['file'],frames,master)

    def exterior(self):
        folder=self.root/'FPV/exterior'
        plan=load(folder/'timeline.json')
        shots=[s for s in load(folder.parent/'shots.json')['shots'] if s['stage']=='campus']
        with (folder/'poses.csv').open(encoding='utf8',newline='') as src:
            rows=list(csv.reader(src))[1:]
        with (folder.parent/'poses.csv').open(encoding='utf8',newline='') as src:
            original=list(csv.reader(src))[1:]
        subtitle=(folder/'Yungu-Exterior.zh.srt').read_text('utf8').strip().split('\n\n')
        require(len(shots)==len(subtitle)==len(plan['edits'])==22,'Exterior takes')
        require(len(rows)==4916 and plan['fps']==25,'Exterior poses')
        frames=[]
        def stamp(n):
            t=n*40
            return f'00:{t//60000:02}:{t//1000%60:02},{t%1000:03}'
        for i,(take,source,cue) in enumerate(zip(plan['edits'],shots,subtitle),1):
            at=take['first']
            require(at==len(frames) and source['clip']==take['clip'],i)
            require(source['first']==take['master_start'] and source['last']==take['master_end'],i)
            n=source['frames']
            require(n==take['frames'] and n==source['last']-source['first']+1,i)
            index,times,label=cue.splitlines()
            require(int(index)==i and label==source['title'],cue)
            require(times==stamp(at)+' --> '+stamp(at+min(87,n-4)),cue)
            for j in range(n):
                require(rows[at+j]==[str(at+j),*original[source['first']+j]],at+j)
            video=folder/'clips'/(source['clip']+'.mp4')
            record=load(video.with_suffix('.json'))
            require(record['video']['sha256']==take['sha256'],i)
            if take['source']=='egl':
                meta=record['parameters']['settings']
                require(meta['render_width']>=1920 and meta['assets']['master_exterior']['triangles']==4298207,i)
            frames.extend(self.video(video,n,25,record=record['video']))
        require(len(frames)==4916 and rows[3971][1]=='6639','Day to blue-hour cut')
        for i,track in enumerate(plan['tracks']):
            movie=self.video(folder/track['file'],4916,25,music=i==0,record=track)
            self.same(track['file']+' / 22 exterior takes',movie,frames)

    def study(self):
        root = self.root/'FPV'
        folder = root/'study'
        manifest, edit = load(root/'shots.json'), load(folder/'timeline.json')
        shots = manifest['shots']
        require(len(shots) == len(edit['edits']) == 37 and edit['fps'] == 25, 'Study shots')
        require(sum(s['source']=='egl' for s in edit['edits']) == 14, 'Study preview count')
        require(sum(s['stage']=='studio' for s in edit['edits']) == 15, 'Study sets')
        with (root/'poses.csv').open(encoding='utf8', newline='') as file:
            poses = list(csv.reader(file))[1:]
        require(len(poses) == 7584, 'Study poses')
        cues = (root/'locations.zh.srt').read_text('utf8').strip().split('\n\n')
        require(len(cues) == 37, 'Study subtitles')
        def stamp(n):
            t = n * 40
            return f'00:{t//60000:02}:{t//1000%60:02},{t%1000:03}'
        frames = []
        for i, (master, cut, cue) in enumerate(zip(shots, edit['edits'], cues), 1):
            for key in ('first', 'last', 'clip', 'stage', 'title', 'frames'):
                require(master[key] == cut[key], key)
            start, stop = cut['first'], cut['last']+1
            require(start == len(frames) and stop-start == cut['frames'], cut['title'])
            index, times, text = cue.splitlines()
            require(int(index) == i and text.startswith(cut['title']), cue)
            require(times == stamp(start)+' --> '+stamp(min(stop, start+100)), cue)
            for n in range(start, stop):
                require(poses[n][:3] == [str(n), master['shot'], master['stage']], n)
            video = folder/'clips'/(cut['clip']+'.mp4')
            record = load(video.with_suffix('.json'))['video']
            require(record['sha256'] == cut['sha256'], video)
            n = min(stop, edit['end_card']['fade_start'])-start
            frames.extend(self.video(video, stop-start, 25, 1280, 720, meaningful=n, record=record))
        require(len(frames) == 7584, 'Number of scene frames')
        frames.extend(self.video(folder/'credits.mp4', 176, 25, 1280, 720, colour=False, record=edit['credits']))
        movie = self.video(folder/'Yungu-Flight-Study.mp4', 7760, 25, 1280, 720, music=True,
                           meaningful=edit['end_card']['fade_start'], record=edit['master'])
        self.same('Full study / 37 shots and credits', frames, movie)

    def fpv(self):
        root = self.root / 'FPV'
        plan, edit = load(root/'shots.json'), load(root/'edit.json')
        shots = plan['shots']
        rate = plan['rate']
        require(len(shots) == len(edit['clips']) == 37 and rate == 25, 'FPV shots')
        with (root/'poses.csv').open(encoding='utf8', newline='') as file:
            poses = list(csv.reader(file))[1:]
        require(len(poses) == 7584, 'FPV poses')
        subtitles = (root/'locations.zh.srt').read_text('utf8').strip().split('\n\n')
        require(len(subtitles) == len(shots), 'FPV captions')
        def stamp(n):
            t = n * 40
            return f'00:{t//60000:02}:{t//1000%60:02},{t%1000:03}'
        frames = []
        for i, (shot, cue, clip) in enumerate(zip(shots, subtitles, edit['clips']), 1):
            start, stop = shot['first'], shot['last'] + 1
            require(start == len(frames) and stop-start == shot['frames'], shot['title'])
            index, times, text = cue.splitlines()
            require(int(index) == i and text.startswith(shot['title']), cue)
            require(times == stamp(start)+' --> '+stamp(min(stop, start+100)), cue)
            for n in range(start, stop):
                require(poses[n][:3] == [str(n), shot['shot'], shot['stage']], n)
            frames.extend(self.video(root/'clips'/(shot['clip']+'.mp4'), stop-start, rate, record=clip))
        clean = self.video(root/'Yungu-FPV-clean.mp4', 7584, rate, record=edit['clean'])
        self.same('FPV clean / 37 clips', clean, frames)
        card = self.video(root/'credits.mp4', 176, rate, colour=False)
        fade = plan['end_card']['fade_start']
        movie = self.video(root/'Yungu-FPV.mp4', 7760, rate, music=True,
                           meaningful=fade, record=edit['master'])
        # The final shot and credits are re-encoded with the white blend.
        before = shots[-1]['first']
        self.same('FPV master / first 36 clips', movie[:before], frames[:before])
        require(len(movie) == len(clean)+len(card), 'FPV credit duration')
        catalogue = load(root/'frames'/'index.json')['frames']
        require(len(catalogue) == len(shots), 'Poster count')
        for shot, still in zip(shots, catalogue):
            require(shot['first'] <= still['frame'] <= shot['last'], still)
            check_image(root/'frames'/still['file'], (1920, 1080))

    def winter(self):
        root = self.root/'winter'
        plan = load(root/'edit.json')
        require(len(plan['shots']) == 8, 'Winter takes')
        timeline = []
        for shot in plan['shots']:
            record = shot['clean']
            count = shot['last'] - shot['first'] + 1
            portrait = shot['shot'] in ('winter-spire', 'night-portal')
            dims = (1080, 1920) if portrait else (1920, 1080)
            require(count == (144 if portrait else 168), shot['title'])
            clean = self.video(root/'clean'/record['file'], count, 24, *dims, record=record)
            standalone = self.video(root/'shorts'/record['file'], count, 24, *dims,
                                    music=True, record=shot['movie'])
            self.same(shot['shot']+' / music and clean', standalone, clean)
            stats = load(root/'clean'/Path(record['file']).with_suffix('.json'))['snow']
            require([s['frame'] for s in stats] == list(range(shot['first'], shot['last']+1)), record)
            require(min(s['visible'] for s in stats) > 100, record)
            if not portrait:
                timeline.extend(clean)
        for music in [False, True]:
            reel = plan['master' if music else 'clean']
            hashes = self.video(root/reel['file'], 1008, 24, music=music, record=reel)
            self.same(reel['file']+' / six takes', hashes, timeline)

    def loops(self):
        folder = self.root/'winter'/'loops'
        for label, width, height in [('Garden',3840,2160), ('Auditorium',2160,3840)]:
            path = folder/(label+'-4K.mp4')
            record = load(path.with_suffix('.json'))
            snow = record['snow']
            require(snow['first_equals_unencoded_endpoint'], path)
            require(len(snow['frames']) == 288 and min(r['visible'] for r in snow['frames']) > 1000, path)
            self.video(path, 288, 24, width, height, record=record['video'])
            metrics = self.results[str(path.relative_to(self.root))]
            typical = metrics['delta_percentiles'][1]
            ratio = metrics['last_to_first_delta']/typical
            require(.25 < ratio < 2.25, f'Check loop seam in {path}')
            metrics['seam_vs_median_delta'] = round(ratio, 4)
            metrics['raw_periodic_endpoint_identical'] = True

    def uhd(self, name, partial=False):
        selected = name == 'selected'
        root = self.root/'ai'/('main' if selected else name)
        settings = load(root/'shots.json')
        count = 1440 if name == 'main' else 600
        require((1440 if selected else count) == settings['frame_count'], name)
        edit = {} if partial else load(root/'media.json')
        parts = sorted(p.parent.name for p in (root/'clips').glob('*/clip.json'))
        if selected:
            require(not partial and edit['frame_count'] == 600 and edit['fps'] == 24, name)
            require(edit['clips'] == ['01-first-light', '02-south-gate', '03-waterside',
                                      '04-academic-loop', '11-hall'], name)
            require(set(parts).issuperset(edit['clips']), parts)
            parts = edit['clips']
            source = load(root/'cameras.json')
            remap = list(range(1,481))+list(range(1201,1321))
            for label, width in [('4K',3840), ('1080',1920)]:
                book = load(root/f'selected-cameras-{label}.json')
                require(book['shots'] == edit['cuts'] and len(book['frames']) == count, name)
                for i, (frame, original) in enumerate(zip(book['frames'], remap)):
                    reference = source['frames'][original-1]
                    require(frame['frame'] == i+1 and frame['master_frame'] == original, i)
                    require(frame['index'] == i and abs(frame['seconds']-i/24) < 1e-8, i)
                    require(frame['world_to_camera_cv'] == reference['world_to_camera_cv'], i)
                    scale = np.diag([width/3840, width/3840, 1.])
                    require(np.allclose(frame['K'], scale @ np.array(reference['K'])), i)
            with (root/edit['positions']).open('r',encoding='utf8') as poses:
                require([int(p['master_frame']) for p in csv.DictReader(poses)] == remap, name)
        if not partial:
            require(parts == edit['clips'] and len(parts)*120 == count, name)
        totals = {k: [] for k in CHANNELS}
        for tag in parts:
            folder = root/'clips'/tag
            report = load(folder/'clip.json')
            first = (int(tag[:2])-1)*120 + settings['frame_start']
            require(report['settings']['first'] == first and report['settings']['last'] == first+119, tag)
            for key in CHANNELS:
                width = 3840 if key == 'rgb-4K' else 1920
                hashes = self.video(folder/(key+'.mp4'), 120, 24, width, width*9//16,
                                    colour=key.startswith('rgb'), record=report['videos'][key])
                totals[key].extend(hashes)
            for suffix, width in [('1080', 1920), ('4K', 3840)]:
                data = load(folder/f'cameras-{suffix}.json')
                require(data['width'] == width and data['height'] == width*9//16, tag)
                require([f['frame'] for f in data['frames']] == list(range(first, first+120)), tag)
            for snap in ['first.png', 'last.png']:
                check_image(folder/snap, (1920, 1080))
        if partial:
            require(parts, 'No finished clips')
            return
        for key, frames in totals.items():
            record = edit['videos'][key]
            width = 3840 if key == 'rgb-4K' else 1920
            result = self.video(self.root/record['file'], count, 24, width, width*9//16,
                                colour=key.startswith('rgb'), record=record)
            self.same(name+' / '+key+' / all clips', result, frames)


def check_image(path, size):
    with Image.open(path) as image:
        require(image.mode == 'RGB' and image.size == size, path)
        image.load()
        require(all(high > low for low, high in image.getextrema()), path)


def prints(folder):
    root = folder/'winter'
    photos = load(root/'prints.json')['prints']
    views = load(root/'cameras'/'views.json')['views']
    require(len(photos) == len(views) == 20, 'Number of prints')
    for shot, photo in zip(views, photos):
        name = root/'stills'/photo['name']
        require(checksum(name) == photo['sha256'] and shot['still'] == photo['frame'], name)
        require(photo['snow']['visible'] > 100, name)
        check_image(name, tuple(shot['reference_raster']))
    require(sum(p['orientation'] == 'portrait' for p in photos) == 5, 'Portrait count')
    return dict(count=20, landscape=15, portrait=5, hashes_match=True)


def scores(folder):
    durations = {'Above-Yungu': 310.4, 'First-Snow': 42, 'Winter-Spire': 6, 'Warm-Light': 6,
                 'Light-Circuit': 60, 'Snow-At-The-Gate': 24, 'Three-Skies':25}
    if (folder/'score/Day-and-Blue.wav').exists():
        durations['Day-and-Blue']=4916/25
    results = {}
    for stem, duration in durations.items():
        path = folder/'score'/(stem+'.wav')
        args = ['ffprobe', '-v', 'error', '-select_streams', 'a', '-show_streams',
                '-of', 'json', str(path)]
        audio, = json.loads(subprocess.check_output(args))['streams']
        require(audio['codec_name'] == 'pcm_s24le' and audio['channels'] == 2, path)
        require(audio['sample_rate'] == '48000' and audio['time_base'] == '1/48000', path)
        require(audio['duration_ts'] == round(48000*duration), path)
        results[stem] = audio_info(path, duration)
    return results


def main():
    opt = argparse.ArgumentParser(description=__doc__)
    opt.add_argument('directory', type=Path)
    opt.add_argument('report', type=Path)
    opt.add_argument('--scope', choices=['selected','scored','main','flight','fpv','study','exterior','winter','loops','prints','score','all'], default='all')
    opt.add_argument('--available', action='store_true', help='Only for completed clips in main or flight')
    args = opt.parse_args()
    review = Review(args.directory)
    result = dict(scope=args.scope, partial=args.available, videos=review.results,
                  compared_reels=review.comparisons,
                  note='All pictures decoded at native cadence. Equality compares 160 × 90 luma (rotated for portrait).')
    for scope in (['prints','score','fpv','winter','loops','main','flight'] if args.scope == 'all' else [args.scope]):
        if scope == 'score':
            result['scores'] = scores(args.directory)
        elif scope == 'prints':
            result['prints'] = prints(args.directory)
        elif scope == 'fpv':
            review.fpv()
        elif scope == 'exterior':
            review.exterior()
        elif scope == 'study':
            review.study()
        elif scope == 'scored':
            review.scored()
        elif scope == 'winter':
            review.winter()
        elif scope == 'loops':
            review.loops()
        else:
            review.uhd(scope, args.available)
    result.update(files=len(review.results), decoded_frames=sum(v['decoded'] for v in review.results.values()))
    write_json(args.report, result)
    print('Verified', args.scope, result['files'], 'videos', result['decoded_frames'], 'frames', flush=True)


if __name__ == '__main__':
    main()
