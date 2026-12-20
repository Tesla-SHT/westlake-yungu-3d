"""Small details along the southern axis. Cloth waves form an exact periodic loop."""
from math import atan2, cos, pi, sin
import numpy as np
import shapely
from shapely import Polygon
from scipy.integrate import cumulative_trapezoid

from cinema import practical
from ground import PLAZAS
from meshkit import Batch, TAU, WEB, polygons
from schedule import GOLD_END
from siteplan import AXIS
from surfaces import surface

# Use a 30 by 20 construction grid for both faces. Every small star points at
# the centre of the large one. The shapes and hem share the cloth vertices.
def star(x,y,r):
    a0=pi*.5 if r==3 else atan2(5-y,5-x)
    points=[]
    for i in range(10):
        a=a0+i*pi/5
        radius=r*(.38196601125 if i%2 else 1.)
        points.append((x+radius*cos(a),y+radius*sin(a)))
    return Polygon(points)


def pattern():
    stars=shapely.union_all([star(5,5,3),star(10,8,1),star(12,6,1),star(12,3,1),star(10,1,1)])
    grid_x,grid_y=np.meshgrid(np.arange(60)*.5,np.arange(40)*.5-10.)
    cells=shapely.box(grid_x,grid_y,grid_x+.5,grid_y+.5)
    def linework():
        for key,parts in [('Banner red',shapely.difference(cells,stars)),
                          ('Gold stars',shapely.intersection(cells,stars))]:
            for shape in parts.ravel():
                for part in polygons(shape,1.e-9):
                    poly=shapely.orient_polygons(part)
                    if len(poly.exterior.coords)==5 and abs(poly.area-.25)<1.e-8:
                        yield key,poly
                    else:
                        for tri in shapely.constrained_delaunay_triangles(poly).geoms:
                            yield key,shapely.orient_polygons(tri)
    coords={}
    faces=[]
    for key,g in linework():
        f=[coords.setdefault((round(x,8),round(y,8)),len(coords))
           for x,y in list(g.exterior.coords)[:-1]]
        if len(set(f))==len(f):
            faces.append((key,tuple(f)))
    return np.array(list(coords)),faces


def flutter(uv,t):
    # Integrate the local tangent along the weft. Arclength is constant
    # through the gust, and the leading edge stays pinned to the sleeve.
    p=np.linspace(0.,1.,161)
    wave=.495*np.sin(8.04*p-3*t)+.21*np.sin(14.86*p-5*t)+.187*np.sin(1.12*p+t)
    heading=.386+wave
    sag=-.124-.14*p+.078*np.sin(7.13*p-t*2)
    x=cumulative_trapezoid(np.cos(heading)*np.cos(sag),p,initial=0.)*2.88
    y=cumulative_trapezoid(np.sin(heading)*np.cos(sag),p,initial=0.)*2.88
    z=cumulative_trapezoid(np.sin(sag),p,initial=0.)*2.88
    u,v=uv[:,0]/30.,(uv[:,1]-10)/20.
    ripple=u*(.069*np.sin(14.88*u+v*6-5*t)+.051*np.sin(8.13*u-v*3.-3*t))
    theta=np.interp(u,p,heading)
    return np.column_stack([np.interp(u,p,x)-ripple*np.sin(theta)-v*u*.119+.054,
                            np.interp(u,p,y)+ripple*np.cos(theta),
                            np.interp(u,p,z)+1.92*v+.043*u*np.sin(15.7*u+v-4*t)])


def flag():
    surface('Banner red','de1c12',.592,.004)
    surface('Gold stars','ffde00',.649,.014)
    uv,faces=pattern()
    b=Batch()
    b.post('white',AXIS,-347.14,15.128,17.068,.058,15)
    b.emit('Hoist sleeve | 旗套',PLAZAS)
    b.xyz.extend(flutter(uv,0.))
    for key,face in faces:
        b.faces.append(face)
        b.indices.append(b.slot(key))
        b.smooth.append(True)
    ob=b.emit('South court · Flag | 旗面',PLAZAS,origin=(0,0,0))
    ob.location=(AXIS,-347.14,17.068)
    if WEB:return
    from activity import progress_curve
    ob.shape_key_add(name='Basis')
    keys=ob.data.shape_keys
    keys.use_relative=False
    for i in range(1,49):
        block=ob.shape_key_add(name=f'Wind · {i:02}',from_mix=False)
        block.interpolation='KEY_LINEAR'
        coords=flutter(uv,TAU*i/48.)
        block.data.foreach_set('co',np.ascontiguousarray(coords,dtype=np.float32).ravel())
    for f,val in [(1,0),(97,keys.key_blocks[-1].frame)]:
        keys.eval_time=val
        keys.keyframe_insert(data_path='eval_time',frame=f)
    progress_curve(keys,True)
    for f,stowed in [(1,False),(GOLD_END,False),(GOLD_END+1,True)]:
        ob.hide_render=stowed
        ob.keyframe_insert(data_path='hide_render',frame=f)


def pool():
    b=Batch()
    # Submerged lights and dark stone joints around the basin.
    for x in (AXIS-5.4,AXIS+5.4):
        for y in np.arange(-460.,-424.85,.93):
            b.box('joint',x+(x-AXIS)*.047,y,.161,.573,.008,.007)
        for y in (-456.12,-449.37,-442.62,-435.87,-429.12):
            b.post('aluminium',x+(AXIS-x)*.03,y,-.14,-.065,.108,16)
            b.post('wallLight',x+(AXIS-x)*.03,y,-.068,-.058,.085,16)
            practical('Pool · grazing',(x+(AXIS-x)*.052,y,.046),13.6,(1.,.671,.345),radius=.24)
    b.emit('Pool · Edge | 镜池灯',PLAZAS)


def build():
    flag()
    if not WEB:pool()
