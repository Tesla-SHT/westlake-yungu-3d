"""Verify the editable assets of both portrait releases at their native frame rates."""
from argparse import ArgumentParser
from pathlib import Path

from check_media import Review, load, write_json, require


def verify(root, output):
    reviewer = Review(root)
    day = root / 'social' / 'edit'
    skies = root / 'social' / 'three-skies' / 'edit'
    short = load(day/'strips.json')
    triple = load(skies/'strips.json')
    require(len(short['clips']) == 10 and len(short['overlays']) == 3, 'Title edit')
    require(len(triple['shots']) == 5 and triple['frames'] == 600, 'Three panel edit')
    frame = 0
    for clip in short['clips']:
        movie = clip['movie']
        require(clip['first'] == frame, clip['title'])
        reviewer.video(day/movie['file'], clip['length'], 24, 1080, 1920, record=movie)
        frame += clip['length']
    require(frame == 576, 'Ten cuts in 24 seconds')
    for n, shot in enumerate(triple['shots']):
        require(shot['first'] == 120*n and shot['length'] == 120, shot['title'])
        require([entry['light'] for entry in shot['layers']] == ['day','snow','dusk'], shot['title'])
        for k, layer in enumerate(shot['layers']):
            require(layer['y'] == (1-k)*640, 'Panel position')
            movie = layer['movie']
            reviewer.video(skies/movie['file'], 120, 24, 1080, 640, record=movie)
    write_json(output, dict(social_strips=10, skies_strips=15, assets=reviewer.results))
    print('Validated', len(reviewer.results), 'picture strips')


if __name__ == '__main__':
    cli = ArgumentParser()
    cli.add_argument('root', type=Path)
    cli.add_argument('report', type=Path)
    args = cli.parse_args()
    verify(args.root, args.report)
