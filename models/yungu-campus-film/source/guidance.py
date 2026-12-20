"""Generate shot-stable previews from the raw, co-registered Blender passes.

All preview functions work on BGR arrays (OpenCV). Geometry IDs and metric
depth are always read at their native bit depth before any display mapping.
"""
from pathlib import Path
import json

import cv2
import numpy as np

from schedule import NEAR, FAR


def read(path, dtype, channels):
    a = cv2.imread(str(path),cv2.IMREAD_UNCHANGED)
    if a is None or a.dtype != dtype or a.ndim != (2 if channels == 1 else 3):
        raise ValueError(f'Bad pass or bit depth: {path}')
    if channels > 1 and a.shape[2] != channels:
        raise ValueError(f'Bad channel count: {path}')
    return a


def depth_metres(values):
    return FAR - values.astype(np.float64)*((FAR-NEAR)/65535.)


def depth_limits(paths):
    """Take fixed percentiles over the entire shot, excluding sky and the far clip."""
    sampled = []
    for path in paths:
        pixels = read(path,np.uint16,1)
        grid = pixels[3::15,4::15]
        sampled.append(grid[grid!=0])
    data = np.concatenate(sampled)
    if not data.size:
        raise ValueError('Depth range is empty')
    near, far = np.percentile(depth_metres(data),[.18,99.68])
    if far <= near:
        raise ValueError('Unusable depth range')
    return dict(near_m=round(float(near),4),far_m=round(float(far),4),power=.32,
                formula='255 at near, 8 at far; affine in (1/Z)^power; zero source remains 0')


def depth_lut(limits):
    n, f, p = limits['near_m'], limits['far_m'], limits['power']
    z = depth_metres(np.arange(65536))
    normalized = (z**-p-f**-p)/(n**-p-f**-p)
    table = np.rint(8.+247.*np.clip(normalized,0.,1.)).astype(np.uint8)
    table[0] = 0
    return table


def class_colors(scene):
    colors = scene['classes']['palette']
    lut = np.empty((len(colors),3),dtype='uint8')
    for entry in colors:
        lut[entry['id']] = list(bytes.fromhex(entry['color_srgb'].lstrip('#')))[::-1]
    return lut


def reduce_frame(pixels, size):
    return cv2.resize(pixels,size,interpolation=cv2.INTER_AREA)


def structural_edges(rgb,depth,normals,classes):
    """Silhouettes, surface creases and visible façade edges on a black background."""
    def edges(image, low, high):
        soft = cv2.GaussianBlur(image,(3,3),.75)
        return cv2.Canny(soft,low,high,L2gradient=True)
    grey = cv2.cvtColor(rgb,cv2.COLOR_BGR2GRAY)
    creases = edges(normals,96,152)
    contrasts = edges(grey,46,108)
    shape = edges(depth,22,47)
    built = np.array([1,2,3,9,11,12,13,14,15,16,17,20],dtype=np.uint8)
    detail = np.isin(classes,built)
    result = np.maximum(shape,np.where(detail,np.maximum(contrasts,creases),0))
    # Suppress the individual leaf and grass edges in silhouettes of tree canopies.
    tree = (classes==5)|(classes==6)
    result[tree] = edges(depth,54,104)[tree]
    return result


def layers(root, name, lut, palette, size=(1920,1080)):
    raw = read(root/'rgb'/name,np.uint8,3)
    rgb = reduce_frame(raw,size)
    z = read(root/'depth'/name,np.uint16,1)
    depth = reduce_frame(lut[z],size)
    normals = reduce_frame(read(root/'normals'/name,np.uint8,3),size)
    ids = read(root/'classes'/name,np.uint8,1)
    classes = cv2.resize(ids,size,interpolation=cv2.INTER_NEAREST_EXACT)
    wires = structural_edges(rgb,depth,normals,classes)
    return dict(rgb=rgb,depth=depth,normals=normals,classes=palette[classes],edges=wires)


def view_metadata(sequence, start, end, width=1920, height=1080):
    result = {k:v for k,v in sequence.items() if k not in ('shots','frames','max_test_projection_error_px')}
    scale = np.diag([width/sequence['width'],height/sequence['height'],1.])
    result.update(frame_start=start,frame_end=end,frame_count=end-start+1,width=width,height=height)
    result['shots'] = [s for s in sequence['shots'] if s['first'] <= end and s['last'] >= start]
    result['frames'] = []
    for frame in sequence['frames']:
        number = frame['frame']
        if not start <= number <= end:
            continue
        result['frames'].append(dict(frame,index=number-start,seconds=(number-start)/sequence['fps'],
                                     K=(scale@np.array(frame['K'])).round(8).tolist()))
    if len(result['frames']) != result['frame_count']:
        raise ValueError('Camera range extends outside the sequence')
    return result


def one_frame(raw,ai,sequence,frame,limits=None,size=(1920,1080)):
    name = f'Yungu_{frame:04d}.png'
    base = Path(raw)/sequence
    ref = json.loads((Path(ai)/'scene.json').read_text(encoding='utf-8'))
    bounds = limits or depth_limits([base/'depth'/name])
    return layers(base,name,depth_lut(bounds),class_colors(ref),size)
