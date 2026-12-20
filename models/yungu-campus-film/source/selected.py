"""Publish a 25-second 4K showreel with five matching guidance tracks.

This is its own timeline. The source project's twelve-shot camera tables and
the uncut flight are deliberately untouched. Each release frame carries a
one-based Blender frame and the per-clip depth transfer function is preserved.
"""
import argparse
import csv
from pathlib import Path

from encode import FPS, PROXIES, RECIPE, checksum, join, load, write_json

CLIPS = ('01-first-light', '02-south-gate', '03-waterside', '04-academic-loop', '11-hall')
TITLE = 'Yungu-Campus'


def camera_book(base, label, folders, sequence):
    data = None
    for folder in folders:
        item = load(folder / f'cameras-{label}.json')
        if data is None:
            data = {k: v for k, v in item.items() if k not in ('frames', 'shots')}
            data.update(frames=[], shots=[], frame_start=1, frame_end=600, frame_count=600,
                        frame_map='frame is 1-based in the edit. index is 0-based. master_frame and filename refer to the source.')
        assert item['source_sha256'] == sequence['source_sha256']
        assert data['fps'] == FPS == item['fps'] and len(item['frames']) == 120
        assert item['width'] == data['width'] and item['height'] == data['height']
        shot, = item['shots']
        start = len(data['frames'])+1
        settings = load(folder/'clip.json')['settings']
        assert shot['first'] == settings['first'] and shot['last'] == settings['last']
        data['shots'].append(dict(shot, master_first=shot['first'], master_last=shot['last'],
                                  first=start, last=start+119, clip=folder.name,
                                  depth_view=settings['depth_view']))
        for offset, row in enumerate(item['frames']):
            index = len(data['frames'])
            assert row['frame'] == shot['first'] + offset
            orig = sequence['frames'][row['frame']-sequence['frame_start']]
            assert orig['shot'] == row['shot'] == shot['slug']
            assert orig['world_to_camera_cv'] == row['world_to_camera_cv']
            data['frames'].append(dict(row, master_frame=row['frame'], index=index,
                                       frame=index+1, seconds=index/FPS))
    assert len(data['frames']) == 600
    write_json(base/f'selected-cameras-{label}.json', data)
    return data


def edit_poses(base, book):
    with (base/'poses.csv').open('r', encoding='utf8', newline='') as source:
        rows = csv.reader(source)
        header = next(rows)
        table = {int(row[0]): row for row in rows}
    with (base/'selected-poses-4K.csv').open('w', encoding='utf8', newline='') as target:
        writer = csv.writer(target)
        writer.writerow(['frame', 'seconds', 'master_frame', 'master_seconds', *header[2:]])
        for row in book['frames']:
            source = table[row['master_frame']]
            assert source[2] == row['shot']
            writer.writerow([row['frame'], round(row['seconds'], 9), *source])


def publish(delivery):
    base = delivery/'ai'/'main'
    folders = [base/'clips'/tag for tag in CLIPS]
    source = load(base/'cameras.json')
    for folder in folders:
        clip = load(folder/'clip.json')
        assert clip['settings']['source_sha256'] == source['source_sha256']
        for channel in ('rgb-4K', *PROXIES):
            assert checksum(folder/(channel+'.mp4')) == clip['videos'][channel]['sha256']
    full = camera_book(base, '4K', folders, source)
    small = camera_book(base, '1080', folders, source)
    assert full['shots'] == small['shots']
    edit_poses(base, full)
    videos = {}
    for name in ('rgb-4K', *PROXIES):
        master = name == 'rgb-4K'
        path = delivery/'video'/(TITLE+'-4K.mp4') if master else base/(name+'-1080.mp4')
        result = join([p/(name+'.mp4') for p in folders], path, TITLE+' · '+name,
                      3840 if master else 1920, full['frame_count'])
        videos[name] = dict(file=path.relative_to(delivery).as_posix(), **result)
        print('Joined', path.name, result['frames'], flush=True)
    write_json(base/'media.json', dict(edition='Selected 25 s', fps=FPS, frame_count=600,
               recipe=RECIPE, clips=CLIPS, videos=videos, cuts=full['shots'],
               cameras=['selected-cameras-4K.json', 'selected-cameras-1080.json'],
               positions='selected-poses-4K.csv'))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('delivery', type=Path)
    publish(parser.parse_args().delivery)
