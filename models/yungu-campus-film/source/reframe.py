"""Choose a virtual pinhole camera within a supplied 2:1 sky sphere.

Run in the extracted Yungu-Panoramas directory, for example:
python reframe.py snow/gate.png gate-portrait --heading 0 --pitch 4.8 --vfov 67 --size 1080 1920
Requires Python 3.10+, NumPy and OpenCV. Uses Blender world axes, east/north/up.
"""
import argparse
import json
from pathlib import Path
import math

import cv2
import numpy as np

NEAR, FAR = .25, 1600.


def orientation(heading, pitch):
    h, p = np.radians([heading, pitch])
    forward = np.array([np.sin(h)*np.cos(p), np.cos(h)*np.cos(p), np.sin(p)])
    right = np.array([np.cos(h), -np.sin(h), 0.])
    up = np.cross(right, forward)
    return np.column_stack([right, up, -forward])


def reframe(filename, width, height, heading, pitch, vfov):
    """Return perspective sRGB, optical-axis depth and calibrated parameters."""
    assert 0 < vfov < 176 and -90 <= pitch <= 90
    assert 16 <= width <= 8192 and 16 <= height <= 8192
    photo = cv2.imread(str(filename), cv2.IMREAD_COLOR)
    depth = cv2.imread(str(filename.with_name(filename.stem+'-z.png')), cv2.IMREAD_UNCHANGED)
    camera = json.loads(filename.with_suffix('.json').read_text(encoding='utf8'))
    assert photo is not None and depth is not None
    full_h, full_w = photo.shape[:2]
    assert full_w == full_h*2 and depth.dtype == np.uint16 and depth.shape == (full_h,full_w)
    focal = height/(2*math.tan(math.radians(vfov)/2))
    rotation = orientation(heading, pitch)
    rgb = np.empty((height,width,3),'u1')
    z = np.empty((height,width),'u2')
    # Process in stripes so mobile portraits and UHD exports do not require
    # multiple full-frame float buffers. Keep range samples at occlusion edges.
    u = (np.arange(width,dtype='f4')[None,:]+.5-width*.5)/focal
    for start in range(0, height, 192):
        stop = min(start+192, height)
        v = (height*.5-np.arange(start,stop,dtype='f4')[:,None]-.5)/focal
        east, north, up = (u*r + v*t - b for r,t,b in rotation.astype('f4'))
        ray_length = np.sqrt(u*u+v*v+1.)
        x = (.5+np.arctan2(east,north)/(2*np.pi))*full_w-.5
        y = (.5-np.arcsin(np.clip(up/ray_length,-1,1))/np.pi)*full_h-.5
        # Longitude wraps, latitude terminates at the poles.
        y = np.clip(y,0.,full_h-1.)
        rgb[start:stop]=cv2.remap(photo,x,y,cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP)
        samples=cv2.remap(depth,x,y,cv2.INTER_NEAREST,borderMode=cv2.BORDER_WRAP)
        axis_z=(FAR-(FAR-NEAR)*samples.astype('f4')/65535.)/ray_length
        encoded=np.clip(np.rint((FAR-axis_z)*65535./(FAR-NEAR)),1,65535)
        z[start:stop]=np.where(samples>0,encoded,0).astype('u2')
    matrix = np.eye(4)
    matrix[:3,:3] = rotation
    matrix[:3,3] = camera['centre']
    cv_view = np.diag([1.,-1.,-1.,1.])@np.linalg.inv(matrix)
    meta = dict(file=filename.name, mode=camera['settings']['mode'], width=width, height=height,
                heading_clockwise_from_north=heading, elevation_degrees=pitch, vertical_fov_degrees=vfov,
                K=[[focal,0,width*.5],[0,focal,height*.5],[0,0,1]],
                pixel_convention='Top left corner (0,0), first pixel centre (0.5,0.5).',
                depth='uint16. Optical Z = 1600 - 1599.75*p/65535 metres. 0 = invalid. Clamped at 0.25 m.',
                camera_to_world_blender=matrix.tolist(), world_to_camera_cv=cv_view.tolist())
    return rgb, z, meta


def main():
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument('source',type=Path,help='RGB file in day/, dusk/ or snow/')
    cli.add_argument('out',type=Path,help='New output directory')
    cli.add_argument('--heading',type=float,default=0.)
    cli.add_argument('--pitch',type=float,default=4.8)
    cli.add_argument('--vfov',type=float,default=53.)
    cli.add_argument('--size',type=int,nargs=2,default=(1920,1080))
    opt=cli.parse_args()
    cv2.setNumThreads(2)
    rgb, z, data = reframe(opt.source,*opt.size,opt.heading,opt.pitch,opt.vfov)
    opt.out.mkdir(parents=True,exist_ok=False)
    if not cv2.imwrite(str(opt.out/'rgb.png'),rgb) or not cv2.imwrite(str(opt.out/'depth.png'),z):
        raise IOError('Image export failed')
    (opt.out/'camera.json').write_text(json.dumps(data,indent=2)+'\n',encoding='utf8')
    print('Exported',opt.out)


if __name__=='__main__':
    main()
