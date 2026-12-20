"""Small geometry vocabulary for editable architectural mesh groups in Blender."""
from math import sin, cos, pi, sqrt, hypot, atan2
from itertools import chain
from functools import lru_cache
import os
from pathlib import Path

import bpy
import mapbox_earcut as earcut
import numpy as np
from shapely import orient_polygons

ROOT = Path(__file__).resolve().parents[1]
REF = ROOT / "references"
ASSETS = Path(os.environ.get("YUNGU_ASSETS", ROOT/"assets"))
WEB = os.environ.get("YUNGU_LOD", "film") == "web"
TAU = 2*pi
MAT = {}
GROUPS = {}


def collection(name):
    if name not in GROUPS:
        group = bpy.data.collections.new(name)
        bpy.context.scene.collection.children.link(group)
        GROUPS[name] = group
    return GROUPS[name]


def polygons(geometry, min_area=.0001):
    if geometry.is_empty:
        return
    if geometry.geom_type == 'Polygon':
        if geometry.area > min_area:
            yield geometry
    elif hasattr(geometry, 'geoms'):
        for part in geometry.geoms:
            yield from polygons(part, min_area)


def polar(c, r, a, z):
    return (c[0]+r*cos(a), c[1]+r*sin(a), z)


@lru_cache(maxsize=256)
def unit_ring(n):
    return [(cos(i*TAU/n),sin(i*TAU/n)) for i in range(n)]


# All box faces wind outwards. Coordinates are metres and the local +v axis
# is 90 degrees counterclockwise from u in plan.
BOX = [(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]


class Batch:
    """A coherent editable part such as a colonnade, curtain wall or roof screen."""
    def __init__(self):
        self.xyz = []
        self.faces = []
        self.slots = {}
        self.indices = []
        self.smooth = []

    def slot(self, material):
        if material not in self.slots:
            self.slots[material] = len(self.slots)
        return self.slots[material]

    def face(self, mat, points, smooth=False):
        k = len(self.xyz)
        self.xyz.extend(points)
        self.faces.append(tuple(range(k,len(self.xyz))))
        self.indices.append(self.slot(mat))
        self.smooth.append(smooth)

    def indexed(self, mat, coords, faces, smooth=False):
        k = len(self.xyz)
        self.xyz.extend(coords)
        n = len(self.faces)
        self.faces.extend(tuple(k+i for i in f) for f in faces)
        count = len(self.faces)-n
        self.indices.extend([self.slot(mat)]*count)
        self.smooth.extend([smooth]*count)

    def box(self, mat, x, y, z, w, d, h, a=0):
        if w<=0 or d<=0 or h<=0:
            return
        wx,wy = cos(a)*w*.5, sin(a)*w*.5
        dx,dy = -sin(a)*d*.5, cos(a)*d*.5
        bot,top = z-h*.5,z+h*.5
        a0,b0 = x-wx-dx,y-wy-dy
        a1,b1 = x+wx-dx,y+wy-dy
        a2,b2 = x+wx+dx,y+wy+dy
        a3,b3 = x-wx+dx,y-wy+dy
        self.indexed(mat,[(a0,b0,bot),(a1,b1,bot),(a2,b2,bot),(a3,b3,bot),
                          (a0,b0,top),(a1,b1,top),(a2,b2,top),(a3,b3,top)],BOX)

    def block(self, mat, left, bottom, right, top, low, high):
        self.box(mat,(left+right)/2,(bottom+top)/2,(low+high)/2,right-left,top-bottom,high-low)

    def line(self, mat, p, q, z, w, h):
        x,y = p[:2]
        u,v = q[:2]
        self.box(mat,(x+u)*.5,(y+v)*.5,z,hypot(u-x,v-y),w,h,atan2(v-y,u-x))

    def tube(self, mat, p, q, r, n=8, r2=None, cap=True, smooth=True):
        """Closed or open tapered beam in an arbitrary direction."""
        x,y,z = p
        a,b,c = q[0]-x,q[1]-y,q[2]-z
        length = sqrt(a*a+b*b+c*c)
        if length<1e-6 or r<=0:
            return
        a,b,c = a/length,b/length,c/length
        flat = hypot(a,b)
        ux,uy = (-b/flat,a/flat) if flat>1e-7 else (1.,0.)
        vx,vy,vz = -c*uy,c*ux,a*uy-b*ux
        k = len(self.xyz)
        if r2 is None: r2 = r
        for (x0,y0,z0),rad in [(p,r),(q,r2)]:
            self.xyz.extend((x0+(u*ux+v*vx)*rad,y0+(u*uy+v*vy)*rad,z0+v*vz*rad)
                            for u,v in unit_ring(n))
        for i in range(n):
            j = (i+1)%n
            self.faces.append((k+i,k+j,k+n+j,k+n+i))
        self.smooth.extend([smooth]*n)
        if cap:
            self.faces.extend([tuple(range(k+n-1,k-1,-1)),tuple(range(k+n,k+2*n))])
            self.smooth.extend([False,False])
        self.indices.extend([self.slot(mat)]*(n+2*int(cap)))

    def post(self, mat, x, y, z1, z2, r, n=12, r2=None):
        self.tube(mat,(x,y,z1),(x,y,z2),r,n,r2)

    def arc(self, mat, center, r0, r1, z0, z1, start=0., end=TAU, n=96,
            smooth=True, inside=False):
        """Sweep a 2D line, bottom to top for an outward-facing vertical surface."""
        coords,faces = [],[]
        for i in range(n+1):
            a = start+(end-start)*i/n
            coords.append(polar(center,r0,a,z0))
            coords.append(polar(center,r1,a,z1))
        reverse = inside != (start>end)
        for i in range(0,2*n,2):
            f = (i,i+2,i+3,i+1)
            faces.append(f[::-1] if reverse else f)
        self.indexed(mat,coords,faces,smooth)

    def annulus(self, mat, center, inner, outer, z0, z1, start=0, end=TAU, n=96,
                bottom=None,top=None, caps=True):
        if outer<=inner or z1<=z0: return
        self.arc(mat,center,outer,outer,z0,z1,start,end,n)
        self.arc(mat,center,inner,inner,z1,z0,start,end,n)
        self.arc(top or mat,center,outer,inner,z1,z1,start,end,n,False)
        self.arc(bottom or mat,center,inner,outer,z0,z0,start,end,n,False)
        if caps and abs(end-start)<TAU-.0001:
            for a,rev in [(min(start,end),False),(max(start,end),True)]:
                pts = [polar(center,r,a,z) for r,z in [(inner,z0),(outer,z0),(outer,z1),(inner,z1)]]
                self.face(mat,pts[::-1] if rev else pts)

    def ellipsoid(self, mat, center, radius, meridians=12, rings=7, rotation=0.):
        x,y,z = center
        rx,ry,rz = radius
        c,s = cos(rotation),sin(rotation)
        coords = [(x,y,z-rz)]
        faces = []
        for j in range(1,rings):
            lat = pi*(j/rings-.5)
            for u,v in unit_ring(meridians):
                coords.append((x+cos(lat)*(c*u*rx-s*v*ry),y+cos(lat)*(s*u*rx+c*v*ry),z+rz*sin(lat)))
        top = len(coords)
        coords.append((x,y,z+rz))
        for i in range(meridians):
            j = (i+1)%meridians
            faces.append((0,1+j,1+i))
            k = top-meridians
            faces.append((top,k+i,k+j))
            for m in range(1,rings-1):
                a,b = 1+meridians*(m-1),1+meridians*m
                faces.append((a+i,a+j,b+j,b+i))
        self.indexed(mat,coords,faces,True)

    def slab(self, mat, geo, high, low=None, side=None, underside=True):
        """Flat or extruded polygon; can contain islands, interior rings and courtyards."""
        for shape in polygons(orient_polygons(geo)):
            rings = [list(line.coords)[:-1] for line in [shape.exterior,*shape.interiors]]
            pts = list(chain.from_iterable(rings))
            ends = np.cumsum([len(r) for r in rings],dtype=np.uint32)
            tris = earcut.triangulate_float64(np.array(pts,dtype=np.float64),ends)
            faces = tris.reshape((-1,3)).tolist()
            self.indexed(mat, [(x,y,high) for x,y in pts],faces)
            if low is None or high<=low:
                continue
            if underside:
                self.indexed(side or mat, [(x,y,low) for x,y in pts], [f[::-1] for f in faces])
            for ring in rings:
                for (x,y),(u,v) in zip(ring,ring[1:]+ring[:1]):
                    self.face(side or mat,[(x,y,low),(u,v,low),(u,v,high),(x,y,high)])

    def path(self, mat, coords, width, z, height, closed=False):
        for p,q in zip(coords,coords[1:]):
            self.line(mat,p,q,z,width,height)
        if closed and coords[0]!=coords[-1]:
            self.line(mat,coords[-1],coords[0],z,width,height)

    def mesh(self, name, origin=None):
        mesh = bpy.data.meshes.new(name)
        vertices = np.asarray(self.xyz,dtype=np.float32)
        if origin is not None:
            vertices -= np.asarray(origin,dtype=np.float32)
        mesh.vertices.add(len(self.xyz))
        mesh.vertices.foreach_set("co",vertices.ravel())
        count = len(self.faces)
        sizes = np.fromiter(map(len,self.faces),dtype=np.int32,count=count)
        starts = np.zeros(count,dtype=np.int32)
        starts[1:] = np.cumsum(sizes[:-1])
        total = int(sizes.sum())
        indices = np.fromiter(chain.from_iterable(self.faces),dtype=np.int32,count=total)
        mesh.loops.add(total)
        mesh.loops.foreach_set("vertex_index",indices)
        mesh.polygons.add(count)
        mesh.polygons.foreach_set("loop_start",starts)
        mesh.polygons.foreach_set("use_smooth",np.asarray(self.smooth,dtype=np.bool_))
        for key in self.slots:
            mesh.materials.append(MAT[key])
        mesh.polygons.foreach_set("material_index",np.asarray(self.indices,dtype=np.int32))
        mesh.update(calc_edges=True)
        return mesh

    def emit(self, name, group, ids=(), origin=None, code=None, bevel=0, **properties):
        if not self.faces:
            return None
        if origin is None:
            points = np.asarray(self.xyz)
            mid = (points.min(axis=0)+points.max(axis=0))*.5
            origin = (float(mid[0]),float(mid[1]),0)
        obj = link_mesh(self.mesh(name,origin),name,group,origin)
        if ids:
            obj["osm_ways"] = ",".join(map(str,ids))
        if code:
            obj["building_codes"] = code
        for k,v in properties.items():
            obj[k] = v
        if bevel and not WEB:
            m = obj.modifiers.new('Architectural edge radius','BEVEL')
            m.width = bevel
            m.segments = 2
            m.limit_method = 'ANGLE'
            m.harden_normals = True
        self.__init__()
        return obj


def link_mesh(mesh,name,group,position=(0,0,0),rotation=0,scale=(1,1,1)):
    obj = bpy.data.objects.new(name,mesh)
    collection(group).objects.link(obj)
    obj.location = position
    obj.rotation_euler[2] = rotation
    obj.scale = scale
    return obj
