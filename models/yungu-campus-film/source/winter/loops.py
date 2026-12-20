"""Two silent, closed 4K snowfall exposures from fixed Blender cameras.

The static RGB and Z passes contain no particles. Each crystal has a separate
age offset. Its lifetime wraps invisibly, at zero opacity. The entire field,
including velocity, is periodic. Both the camera and the architecture remain
stationary, so the graded plate can be reused without any image warp.
"""
from argparse import ArgumentParser
from dataclasses import replace
from pathlib import Path
from tempfile import TemporaryDirectory

import numpy as np
import cv2

from encode import load
import editing as edit
from .cameras import VIEWS, FPS
from .cut import raster, label
from .flakes import SnowField, smooth, compile_kernel
from .look import finish, grade

PLAN = [('snow-garden', 'Garden-4K'), ('hall-glow', 'Auditorium-4K')]
PERIOD = 12 * FPS
VERSION = 'Snow loop 1.0'


def rolling_camera(view):
    key = view.shot.keys[0]
    keys = [key, (view.shot.start+PERIOD, *key[1:])]
    shot = replace(view.shot, keys=keys, smoothing=0.)
    return replace(view, shot=shot, format='portrait' if view.portrait else 'cinema',
                   duration=PERIOD, density=view.density*1.13)


class PeriodicSnow(SnowField):
    def __init__(self, still, library, lights):
        super().__init__(rolling_camera(still), library, lights)
        rng = np.random.default_rng(33749+still.middle)
        self.release = rng.uniform(0, PERIOD, len(self.radius)).astype('f4')
        self.original = self.brightness
        if np.max(np.abs(self.direction - still.shot.matrices[1])) > 1e-5:
            raise ValueError('A locked camera is required for a seamless loop.')

    def vertices(self, index):
        age = (self.release + index % PERIOD) % PERIOD
        window = np.minimum(age, PERIOD-age)
        self.brightness = self.original * smooth(window/(FPS*.51))
        return self.positions_at(age/FPS)


def frames(plate, depth, field, view, stats):
    initial = None
    for step in range(PERIOD+1):
        pixels = plate.copy()
        counts = field.expose(pixels, depth, view.shot.start+step, gain=1.049)
        if counts['visible'] < 1000:
            raise ValueError('Unexpectedly few snowflakes')
        # Keep a single consistent camera grain across the loop.
        rgb = finish(pixels, view.middle, False)
        if step == 0:
            initial = rgb.copy()
        if step == PERIOD:
            if not np.array_equal(initial, rgb):
                raise ValueError('Loop did not return to the original exposure')
            stats['first_equals_unencoded_endpoint'] = True
            break
        if step % 48 == 0:
            print('Exposed', view.shot.slug, step, counts, flush=True)
        stats['frames'].append(counts)
        yield rgb


def render(production, destination, library, slug, name, threads, demo=None):
    view = VIEWS[slug]
    winter = destination/'winter'
    raw = production/'snow-prints'/('v' if view.portrait else 'h')
    scene = edit.checksum(winter/'Yungu-Snow.blend')
    if scene != load(raw/'settings.json')['source_sha256']:
        raise ValueError('Use the same packed scene as the original plates')
    base = raster(view, True)
    if not edit.check_plates(raw, label(view, True), base, depth=True):
        raise FileNotFoundError('Render the 4K photo plate first')
    folder = demo if demo else winter/'loops'
    folder.mkdir(exist_ok=True, parents=True)
    video = folder/(name+'.mp4')
    receipt = video.with_suffix('.json')
    spec = dict(look=VERSION, shot=slug, source_frame=view.middle, source_sha256=scene,
                frames=PERIOD, plate='Static Cycles RGB and 16-bit Z', weather='Periodic 3D')
    size = edit.Raster(base.width//4, base.height//4, FPS) if demo else base
    if edit.saved(video, receipt, size, PERIOD, spec):
        return
    rgb = edit.read_layer(raw, 'rgb', view.middle, base)
    depth = edit.read_layer(raw, 'depth', view.middle, base)
    if demo:
        rgb = cv2.resize(rgb, (size.width,size.height), interpolation=cv2.INTER_AREA)
        depth = cv2.resize(depth, (size.width,size.height), interpolation=cv2.INTER_NEAREST_EXACT)
    plate = grade(rgb, view.colour=='blue', False)
    del rgb
    lights = load(winter/'cameras'/'lights.json')
    field = PeriodicSnow(view, library, lights)
    stats = dict(frames=[], particles=len(field.positions))
    sequence = frames(plate, depth, field, view, stats)
    info = edit.encode(video, size, PERIOD, view.shot.title+' · 模拟降雪循环',
                       sequence, crf=14, threads=threads, preset='medium')
    edit.write_record(receipt, spec, info, snow=stats)


if __name__ == '__main__':
    parser = ArgumentParser()
    parser.add_argument('production', type=Path)
    parser.add_argument('delivery', type=Path)
    parser.add_argument('--kernel', type=Path)
    parser.add_argument('--only', choices=[v[0] for v in PLAN])
    parser.add_argument('--demo', type=Path, help='Separate folder for a quarter-resolution test')
    parser.add_argument('--threads', type=int, default=4)
    args = parser.parse_args()
    with TemporaryDirectory() as location:
        shared = args.kernel or compile_kernel(Path(location)/'snow.so')
        for slug, target in PLAN:
            if not args.only or args.only == slug:
                render(args.production, args.delivery, shared, slug, target, args.threads, args.demo)
