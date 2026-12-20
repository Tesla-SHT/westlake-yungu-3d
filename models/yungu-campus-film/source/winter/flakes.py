"""Shutter-integrated precipitation for the Yungu winter plates.

A seeded 3-D field spans the union of the moving camera frusta. All coordinates,
flake sizes, wind, focus and velocities are in physical units. The camera pose
at the shutter midpoint and its time derivative determine the image velocity.
Occlusion uses both the shelter map and the full-resolution optical Z pass.
"""
import argparse
import ctypes
from functools import lru_cache
from pathlib import Path
import subprocess

import cv2
import numpy as np
from scipy.spatial import cKDTree

from .atlas import BASE,HIGH,SPAN,SIZE,MAP
from .cameras import PROJECT,FPS,view_at

MIST_END=45.
cv2.setNumThreads(2)


def compile_kernel(destination):
    target=Path(destination).resolve()
    source=Path(__file__).with_name('splat.cpp')
    target.parent.mkdir(parents=True,exist_ok=True)
    subprocess.run(['c++','-std=c++17','-O3','-fPIC','-shared',str(source),'-o',str(target)],check=True)
    return target


@lru_cache(maxsize=1)
def kernel(library):
    shared=ctypes.CDLL(str(Path(library).resolve()))
    function=shared.yungu_snow
    f32=np.ctypeslib.ndpointer(dtype=np.float32,flags='C_CONTIGUOUS')
    u16=np.ctypeslib.ndpointer(dtype=np.uint16,flags='C_CONTIGUOUS')
    function.argtypes=(f32,u16,ctypes.c_int,ctypes.c_int,f32,ctypes.c_size_t)
    function.restype=ctypes.c_int64
    return function


@lru_cache(maxsize=1)
def roof():
    a=cv2.imread(str(MAP),cv2.IMREAD_UNCHANGED)
    if a is None or a.dtype!='uint16' or a.shape!=(SIZE,SIZE):
        raise ValueError(f'Expected {SIZE}×{SIZE} 16-bit winter height atlas')
    return a


def smooth(a):
    t=np.clip(a,0.,1.)
    return t*t*(3.-2.*t)


def shelter(points):
    x=np.int32((points[:,0]/SPAN+.5)*SIZE)
    y=np.int32((.5-points[:,1]/SPAN)*SIZE)
    ok=(x>=0)&(x<SIZE)&(y>=0)&(y<SIZE)
    values=np.zeros(len(x),dtype=np.float32)
    values[ok]=BASE+roof()[y[ok],x[ok]].astype(np.float32)*((HIGH-BASE)/65535.)
    return smooth((points[:,2]-values+.024)/.175)


def derivatives(mats,t):
    middle=mats[t]
    a,b=max(t-1,0),min(t+1,len(mats)-1)
    return middle,(mats[b]-mats[a])*(FPS/(b-a))


def project(points,velocity,matrix,dM,fx,width,height,exposure):
    """Return (u, v, du, dv, z, dz) in raster and camera Z units."""
    relative=points-matrix[:3,3]
    q=relative@matrix[:3,:3]
    dq=(velocity-dM[:3,3])@matrix[:3,:3]+relative@dM[:3,:3]
    q[:,2]*=-1.
    dq[:,2]*=-1.
    z=q[:,2]
    inv=1./np.maximum(z,.1)
    x=q[:,0]*inv
    y=q[:,1]*inv
    du=(dq[:,0]-x*dq[:,2])*fx*inv*exposure
    dv=-(dq[:,1]-y*dq[:,2])*fx*inv*exposure
    return np.column_stack([x*fx+width/2,-y*fx+height/2,du,dv,z,dq[:,2]*exposure])


def sphere(view):
    """Field bounds in a local frame. Expand for flake fall and gusts."""
    s=view.shot
    matrices=s.matrices
    base=matrices[len(matrices)//2]
    origin=base[:3,3]
    axes=base[:3,:3]
    f=s.lens/36.
    aspect=view.raster[1]/view.raster[0]
    corners=[[0,0,0]]
    shift_y=getattr(view, "principal_offset_y", 0.)/view.raster[1]
    for x in [-.5,.5]:
        for y in [-.5,.5]:
            corners.append([x/f*MIST_END,(y+shift_y)/f*aspect*MIST_END,-MIST_END])
    p=np.asarray(corners)[None,:,:]@matrices[:,:3,:3].transpose(0,2,1)
    p+=matrices[:,None,:3,3]
    local=(p.reshape(-1,3)-origin)@axes
    # Bound the launch points by translating the view volume backwards
    # through six to seven seconds of fall and wind.
    wind=np.array([[x,y,z] for x in (-.12,1.24) for y in (-.48,.39)
                  for z in (-1.89,0.)])*view.duration/FPS
    bias=wind@axes
    lo=local.min(0)-bias.max(0)-1.57
    hi=local.max(0)-bias.min(0)+1.57
    return origin,axes,lo,hi


class SnowField:
    def __init__(self,view,library,lights=None):
        self.view=view
        self.draw=kernel(library) if library else None
        self.blue=view.colour=='blue'
        rng=np.random.default_rng(814995+int(view.shot.start))
        centre,axes,lo,hi=sphere(view)
        density=.991*view.density
        n=int(np.prod(hi-lo)*density)
        self.positions=(rng.uniform(lo,hi,(n,3))@axes.T+centre).astype('f4')
        self.radius=np.clip(rng.lognormal(-5.283,.526,n),.00122,.01572).astype('f4')
        self.brightness=rng.uniform(.374,1.,n).astype('f4')
        self.phase=rng.uniform(0.,2.*np.pi,(n,2)).astype('f4')
        self.gust=rng.uniform(.784,1.216,n).astype('f4')
        self.drift=np.column_stack((rng.normal(.497,.173,n),rng.normal(-.058,.097,n),
                                   -np.clip(.577+self.radius*81.+rng.normal(.0,.162,n),.39,1.694))).astype('f4')
        self.direction=view.shot.matrices.astype('f4')
        self.lights=cKDTree(lights) if lights is not None and len(lights)>0 else None

    def vertices(self,index):
        """Integrate a light crosswind, two oscillations and a gust field."""
        return self.positions_at(index/FPS)

    def positions_at(self,t):
        """A common time for moving shots, or one age per crystal for loops."""
        # The derivative of each displacement term is the shutter velocity.
        a=self.phase[:,0]+t*self.gust
        b=self.phase[:,1]+t*1.843
        s=np.sin(a)
        c=np.cos(a)
        p=np.sin(b)
        q=np.cos(b)
        duration=t if np.isscalar(t) else t[:,None]
        point=self.positions+duration*self.drift
        point[:,0]+=.226*s+.061*p
        point[:,1]+=.239*c-.07*q
        point[:,2]+=.048*p
        v=self.drift.copy()
        v[:,0]+=.226*c*self.gust+.112423*q
        v[:,1]+=-.239*s*self.gust+.12901*p
        v[:,2]+=.088464*q
        return point,v

    def project(self,frame,width,height):
        index=frame-self.view.shot.start
        M,dM=derivatives(self.direction,index)
        near=self.view.focus
        fx=width*self.view.shot.lens/36.
        world,vel=self.vertices(index)
        duration=(.298 if self.blue else .236)/FPS
        if self.view.photo:
            duration*=.731
        xy=project(world,vel,M,dM,fx,width,height,duration)
        xy[:,1]+=getattr(self.view, "principal_offset_y", 0.)*height/self.view.raster[1]
        u,v,du,dv,z,dz=xy.T
        margin=width*.032
        good=(z>.417)&(z<MIST_END)&(u>-margin)&(u<width+margin)&(v>-margin)&(v<height+margin)
        selected=np.flatnonzero(good)
        if not selected.size:
            return np.empty((0,12),'f4')
        # Blend back to front to avoid attenuating foreground bokeh.
        order=selected[np.argsort(-z[selected])]
        depth=z[order]
        xyz=world[order]
        disk=self.radius[order]*fx/depth
        aperture=2.63 if near<80. else 4.371
        focal_m=self.view.shot.lens*.001
        blur=.5*fx*focal_m/aperture*np.abs(1./near-1./depth)
        opacity=self.brightness[order]*smooth((MIST_END-depth)/19.364)
        opacity*=smooth((depth-.416)/.644)
        opacity*=shelter(xyz)
        if self.blue:
            strength=np.full(len(depth),.791,dtype='f4')
            warmth=np.zeros(len(depth),'f4')
            if self.lights is not None:
                dist=self.lights.query(xyz,k=1,distance_upper_bound=9.,workers=1)[0]
                glow=np.exp(-dist*.512).astype('f4')
                warmth=np.clip(glow*1.91,0.,1.)
                strength+=glow*1.129
            colour=np.stack([strength*(1.-.305*warmth),strength*(.934+.067*warmth),
                             strength*(.892+.443*warmth)],axis=1)
            opacity*=.921
        else:
            strength=.874+self.brightness[order]*.252
            colour=np.column_stack([strength*1.017,strength*1.002,strength*.988])
            opacity*=.926
        data=np.column_stack([xy[order],disk,blur,opacity,colour])
        return np.ascontiguousarray(data[opacity>.005],dtype='f4')

    def expose(self,rgb,depth,frame,gain=1.):
        assert rgb.ndim==3 and rgb.shape[-1]==3 and rgb.dtype==np.float32
        assert depth.shape==rgb.shape[:2] and depth.dtype==np.uint16
        h,w=depth.shape
        assert abs(w/h-self.view.raster[0]/self.view.raster[1])<.0001
        if not self.view.shot.start<=frame<=self.view.shot.end:
            raise ValueError('Selected frame outside weather shot')
        particles=self.project(frame,w,h)
        particles[:,8]=np.clip(particles[:,8]*gain,0.,.981)
        if particles.shape[1]!=12 or not np.isfinite(particles).all():
            raise ValueError('Invalid crystal projection')
        hits=self.draw(rgb,depth,w,h,particles,len(particles))
        return {'candidates':len(particles),'visible':hits}


if __name__=='__main__':
    parser=argparse.ArgumentParser(description='Compile the offline, CPU-only precipitation kernel')
    parser.add_argument('destination',type=Path)
    args=parser.parse_args()
    print(compile_kernel(args.destination))
