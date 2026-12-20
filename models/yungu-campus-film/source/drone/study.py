"""Rebuild the full flight as a 25 fps, 720p, 37 shot shooting study.

This separate timeline combines Cycles plates and a metric EGL preview.
The renderer, sample count and frame range are recorded per take. Nothing
is extracted from the picture or soundtrack of the reference movie.
"""
from argparse import ArgumentParser
from functools import lru_cache
from pathlib import Path
from tempfile import TemporaryDirectory
import time

import cv2
import numpy as np

import editing as edit
from encode import checksum, load, write_json
from . import cut

SIZE = edit.Raster(1280, 720, 25)
TITLE = '掠过云谷 · 全长三维分镜预演'
SCORE = 'Above-Yungu.wav'
PREVIEW_SHOTS = {2, 3, *range(8, 17), 32, 33, 34}
SET_START = 22
SET_END = 31
EXPOSURE = .29
RELEASE = 'Flight study 1.0'


def render_source(shot):
    number = int(shot['clip'][:2])
    if number in PREVIEW_SHOTS:
        return 'egl', SIZE
    if SET_START <= number <= SET_END:
        return 'draft-studio', SIZE
    return shot['source'], cut.SIZE


def resize(image, target=SIZE):
    return cv2.resize(image, (target.width, target.height), interpolation=cv2.INTER_AREA)


@lru_cache(maxsize=1)
def corners():
    return resize(cut.corners())


def finish(frame, kind):
    """Same curve as the HD release and a constant display-space vignette."""
    grade = cv2.LUT(frame, cut.curve(kind))
    neutral = cv2.cvtColor(grade, cv2.COLOR_BGR2GRAY).astype('f4')
    green = cv2.subtract(grade[:, :, 1], cv2.max(grade[:, :, 0], grade[:, :, 2]))
    chroma = .95
    if kind == 'fpv-day':
        chroma -= .21*np.minimum(green.astype('f4')*.027, 1.)
    for ch in range(3):
        channel = (neutral + (grade[:, :, ch] - neutral)*chroma)*corners()
        grade[:, :, ch] = cv2.convertScaleAbs(channel)
    return grade


def exposure(app, shot, index, samples, target=SIZE):
    """Integrate poses within the same exposure. No repeated output frames."""
    night = shot['source'] == 'fpv-night'
    first, last = shot['first'], shot['last']
    span = EXPOSURE/samples
    total = np.zeros(target.shape, 'f4')
    for j in range(samples):
        t = index + (j+.5)*span - EXPOSURE*.5
        t = min(last, max(first, t))
        raw = app.render(t, night, span, -1 if t+.5 > last else 1)
        small = resize(raw, target)
        if samples == 1:
            return small
        total += cv2.multiply(small, small, dtype=cv2.CV_32F)
    return cv2.convertScaleAbs(cv2.sqrt(total/samples))


def stream(shot, app, samples, plates, raster):
    start = time.monotonic()
    for index in range(shot['first'], shot['last']+1):
        if app is not None:
            picture = exposure(app, shot, index, samples)
        else:
            picture = edit.read_layer(plates, 'rgb', index, raster)
            if raster != SIZE:
                picture = resize(picture)
        picture = finish(picture, shot['source'])
        if index >= cut.FIRST_FADE:
            amount = cut.smooth((index-cut.FIRST_FADE)/(cut.TITLES-1-cut.FIRST_FADE))
            picture = cv2.addWeighted(picture, 1.-amount, np.full_like(picture, cut.PAPER), amount, 0.)
        if (index-shot['first']) % 40 == 0:
            print('FRAME', index, shot['clip'], round(time.monotonic()-start, 1), 's', flush=True)
        yield picture


def rgb_dependencies(web, root):
    files = ['assets/campus.glb', 'assets/district.bin', 'assets/streetlights.bin',
             'assets/lighting.gz', 'assets/trees.json', 'assets/trees.webp',
             'assets/sky/day.webp', 'assets/sky/dusk.webp', 'assets/roads.webp',
             'assets/district.webp', 'src/lamps.js', 'src/materials.js', 'src/grove.js',
             'src/district.js']
    files += [f.relative_to(web).as_posix() for f in sorted((web/'assets/surface').glob('*.webp'))]
    deps = {key: checksum(web/key) for key in files}
    deps['poses.csv'] = checksum(root/'poses.csv')
    return deps


def exterior_inputs(cache, master):
    geometry = load(cache/'surfaces.json')
    garden = load(cache/'understory.json')
    cast = load(cache/'cast/cast.json')
    assert geometry['scene_sha256'] == garden['scene'] == cast['scene'] == checksum(master)
    files = ['surfaces.json','plantings.json','understory.json','cast/cast.json']
    return dict(architecture=geometry['data_sha256'], triangles=geometry['triangles'],
                actions=cast['source'], garden=garden['image'], scene=cast['scene'],
                records={name:checksum(cache/name) for name in files},
                programs={name:checksum(Path(__file__).with_name(name)) for name in
                          ('daylight.py','traffic.py','raster.py')})


def master(args):
    cv2.setNumThreads(2)
    root = args.delivery/'FPV'
    path = root/'study'
    folder = path/'clips'
    folder.mkdir(exist_ok=True, parents=True)
    manifest = load(root/'shots.json')
    assert len(manifest['shots']) == 37 and manifest['rate'] == SIZE.rate
    assert manifest['edit_frames'] == cut.END
    app = None
    deps = None
    parts, edits = [], []
    for shot in manifest['shots']:
        source, raster = render_source(shot)
        native = source == 'egl'
        if args.group != 'all' and (args.group == 'gpu') != native:
            continue
        plates = args.production/source
        if native:
            if deps is None:
                deps = rgb_dependencies(args.web, root)
                if args.architecture:
                    deps['master_exterior'] = exterior_inputs(args.architecture,root/'Westlake-FPV.blend')
            setup = dict(method='EGL', render_width=args.width, shutter=EXPOSURE,
                         temporal_samples=args.samples, assets=deps)
        else:
            if not edit.check_plates(plates, shot, raster):
                if args.ready:
                    continue
                raise ValueError('Missing plates for '+shot['clip'])
            setup = load(plates/'settings.json')
            project = 'Yungu-Studio.blend' if shot['stage'] == 'studio' else 'Westlake-FPV.blend'
            assert setup['source_sha256'] == cut.master_hash(root/project)
        spec = dict(shot=shot, source=source, settings=setup, version=RELEASE)
        clip = folder/(shot['clip']+'.mp4')
        receipt = clip.with_suffix('.json')
        record = edit.saved(clip, receipt, SIZE, shot['frames'], spec)
        if not record:
            if native and app is None:
                from .raster import Campus
                app = Campus(args.web, args.delivery, args.width, args.device, args.architecture)
            print('Mastering', shot['clip'], source, flush=True)
            sequence = stream(shot, app if native else None, args.samples, plates, raster)
            video = edit.encode(clip, SIZE, shot['frames'], shot['title'], sequence,
                                crf=15, threads=args.threads, preset='medium')
            record = edit.write_record(receipt, spec, video)
        parts.append(clip)
        edits.append(dict(clip=shot['clip'], title=shot['title'], first=shot['first'],
                          last=shot['last'], frames=shot['frames'], source=source,
                          stage=shot['stage'], sha256=record['video']['sha256']))
    print('Verified', len(parts), 'clips in', args.group, flush=True)
    if args.group != 'all' or len(parts) != 37:
        return
    total = sum(edit_info['frames'] for edit_info in edits)
    assert total == cut.TITLES
    ending = path/'credits.mp4'
    cards = (resize(cut.end_card(i)) for i in range(cut.TITLES, cut.END))
    credit = edit.encode(ending, SIZE, cut.END-cut.TITLES, '云谷 · 片尾', cards,
                         crf=13, threads=args.threads, preset='medium')
    with TemporaryDirectory(dir=path) as work:
        silent = Path(work)/'picture.mp4'
        edit.concatenate(parts+[ending], silent, TITLE, SIZE, cut.END)
        video = edit.soundtrack(silent, args.delivery/'score'/SCORE, path/'Yungu-Flight-Study.mp4',
                                TITLE, SIZE, cut.END)
    write_json(path/'timeline.json', dict(title=TITLE, version=RELEASE, reference=manifest['reference'],
               notes='Full-length independent 3D previs, with illustrative sets. No reference footage or audio.',
               sources={'egl':('FPV master geometry, animated cast and foliage via EGL' if args.architecture else 'Campus GLB via EGL'), 'draft-studio':'720p Cycles, illustrative',
                        'studio':'1080p Cycles, illustrative', 'fpv-day':'1080p Cycles',
                        'fpv-night':'1080p Cycles'}, camera_file='../poses.csv',
               intrinsics='Multiply fx, fy, cx and cy in the 1920 x 1080 table by 2/3 for this edition.',
               fps=SIZE.rate, frames=cut.END, origin=0, edits=edits, end_card=manifest['end_card'],
               credits=credit, score=SCORE, master=video, attribution=edit.CREDIT))


def main():
    opts = ArgumentParser(description=__doc__)
    opts.add_argument('production', type=Path)
    opts.add_argument('delivery', type=Path)
    opts.add_argument('web', type=Path)
    opts.add_argument('--group', choices=['all', 'gpu', 'cycles'], default='all')
    opts.add_argument('--ready', action='store_true')
    opts.add_argument('--architecture',type=Path,help='Baked Blender architecture, garden and cast cache')
    opts.add_argument('--threads', type=int, default=4)
    opts.add_argument('--width', type=int, default=2560)
    opts.add_argument('--samples', type=int, default=2)
    opts.add_argument('--device', type=int, default=0)
    args = opts.parse_args()
    if args.samples < 1 or args.width % 16 or args.width < SIZE.width:
        opts.error('A positive sample count and a 16:9 render width of at least 1280 are required.')
    master(args)


if __name__ == '__main__':
    main()
