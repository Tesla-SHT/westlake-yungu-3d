"""Camera motion in east/north/up metres. Editorial times count from frame zero.

A key is (frame, x, y, z, heading, elevation, horizon roll). Angles are degrees.
The heading is clockwise from the north. A positive roll tilts the image
clockwise. The orientation matrix has right, up and backwards as columns.
"""
from dataclasses import dataclass
from functools import cached_property
from math import atan2, hypot, degrees, sin, cos, radians

import numpy as np
from scipy.interpolate import PchipInterpolator
from scipy.ndimage import gaussian_filter1d

RATE = 25
INDOOR_START = 3971
DUSK_START = 6639
TITLES = 7584
END = 7760


def aim(frame, position, target, tilt=0.):
    dx, dy, dz = (a-b for a,b in zip(target,position))
    return (frame,*position,degrees(atan2(dx,dy)),degrees(atan2(dz,hypot(dx,dy))),tilt)


def polar(centre, radius, angle, height):
    a = radians(angle)
    return centre[0]+radius*cos(a),centre[1]+radius*sin(a),height


def circular(t, centre, radius, angle, z, heading, pitch, roll=0.):
    return (t, *polar(centre,radius,angle,z), heading, pitch, roll)


def world_from_camera(poses):
    poses = np.atleast_2d(poses)
    heading, pitch, roll = np.radians(poses[:,3:6]).T
    s,c = np.sin(heading),np.cos(heading)
    u,v = np.sin(pitch),np.cos(pitch)
    forward = np.column_stack((s*v,c*v,u))
    right = np.column_stack((c,-s,np.zeros_like(c)))
    up = np.cross(right,forward)
    display = np.repeat(np.eye(4)[None,:,:],len(poses),axis=0)
    display[:,:3,0] = right*np.cos(roll)[:,None] + up*np.sin(roll)[:,None]
    display[:,:3,1] = up*np.cos(roll)[:,None] - right*np.sin(roll)[:,None]
    display[:,:3,2] = -forward
    display[:,:3,3] = poses[:,:3]
    return display


@dataclass
class Shot:
    slug: str
    title: str
    caption: str
    lens: float
    keys: list
    smoothing: float = 4.35
    stage: str = 'campus'

    @property
    def start(self):
        return int(self.keys[0][0])

    @property
    def end(self):
        return int(self.keys[-1][0])

    @property
    def length(self):
        return self.end - self.start + 1

    @cached_property
    def poses(self):
        data = np.array(self.keys,dtype=np.float64)
        assert data.shape[1] == 7, self.slug
        assert np.all(np.diff(data[:,0])>0), self.slug
        data[:,4] = np.unwrap(data[:,4],period=360.)
        data[:,6] = np.unwrap(data[:,6],period=360.)
        curves = PchipInterpolator(data[:,0], data[:,1:], axis=0)
        poses = curves(np.arange(self.start,self.end+1))
        if self.smoothing > 0.:
            # Reflect the velocity at each end without a stationary first frame.
            # A short Gaussian round-off removes the heading jerk at speed ramps.
            margin = min(len(poses)-1,int(self.smoothing*4.5)+1)
            padded = np.pad(poses,((margin,margin),(0,0)),mode='reflect',reflect_type='odd')
            poses = gaussian_filter1d(padded,self.smoothing,axis=0)[margin:-margin]
        return poses

    @cached_property
    def matrices(self):
        return world_from_camera(self.poses)

    def camera(self, frame):
        if frame < self.start or frame > self.end:
            raise IndexError(frame)
        return self.matrices[frame-self.start]


def validate(program,first,last):
    assert program[0].start == first and program[-1].end == last
    for previous, following in zip(program,program[1:]):
        assert previous.end+1 == following.start,(previous.slug,following.slug)
    assert len({s.slug for s in program}) == len(program)
    for shot in program:
        assert np.isfinite(shot.matrices).all(),shot.slug
        assert np.max(np.abs(np.linalg.det(shot.matrices[:,:3,:3])-1.)) < 1e-5
    return program
