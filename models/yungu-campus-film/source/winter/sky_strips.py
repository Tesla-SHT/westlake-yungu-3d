"""Develop 15 native, independently editable daylight, snow and dusk strips."""
import argparse
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw

from encode import load, write_json
import editing as edit
from .three_skies import CHAPTERS, LIGHT, RATE, SPAN, W, H, Turn


def export(source, delivery, kernel):
    cv2.setNumThreads(2)
    folder = delivery/'social'/'three-skies'
    plan = load(folder/'timeline.json')
    target = folder/'edit'
    target.mkdir(exist_ok=True)
    raster = edit.Raster(W, H, RATE)
    assert (plan['fps'], plan['frames'], plan['layers']) == (RATE, SPAN*5, list(LIGHT))
    assert len(plan['edits']) == len(CHAPTERS)
    layers = []
    for index, (chapter, shot) in enumerate(zip(CHAPTERS, plan['edits'])):
        rig = Turn(source, chapter, index, kernel)
        assert rig.key == shot['slug'] and rig.start == shot['first']
        assert np.max(np.abs(rig.matrices-np.array(shot['camera_to_world_blender']))) < 1.e-7
        print('Developing', rig.title, flush=True)
        frames = [rig.panels(frame) for frame in range(SPAN)]
        assert rig.min_flakes == shot['minimum_visible_snow']
        parts = []
        for row, (light, name) in enumerate(zip(LIGHT, ['晴天', '降雪', '暮色'])):
            file = target/f'{index+1:02d}-{rig.key}-{light}.mp4'
            pixels = (image[row] for image in frames)
            result = edit.encode(file, raster, SPAN, rig.title+' · '+name, pixels, crf=13, threads=4, preset='medium')
            parts.append(dict(light=light, label=name, y=(1-row)*H, movie=result))
            print('Ready', file.name, flush=True)
        layers.append(dict(slug=rig.key, title=rig.title, first=rig.start, length=SPAN, layers=parts))
        del frames, rig
    # Keep separator lines off the footage. They are a separate alpha strip.
    sheet = Image.new('RGBA', (W,H*3))
    line = ImageDraw.Draw(sheet)
    for y in (H, H*2):
        line.rectangle((0,y-1,W-1,y), fill=(233,231,226,255))
    sheet.save(target/'lines.png')
    write_json(target/'strips.json', dict(fps=RATE, frames=plan['frames'], score=plan['score'],
               raster=[W,H*3], strip_size=[W,H], shots=layers, lines='lines.png'))


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('source', type=Path)
    parser.add_argument('delivery', type=Path)
    parser.add_argument('--kernel', type=Path, required=True)
    args = parser.parse_args()
    export(args.source, args.delivery, args.kernel)
