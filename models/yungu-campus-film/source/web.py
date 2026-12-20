"""Export a static day model from the same metric plan for the Open Campus viewer.

The film master is the authoring file. This compact GLB keeps façade colours,
the water and campus boundary, named assemblies and instanced trees and lights.
Ground shadows are projected from those same meshes into a shared light map.
No film textures or third-party vehicle/character files are needed here.
"""
import argparse
from collections import defaultdict
import importlib
import json
import os
from pathlib import Path
import struct

os.environ['YUNGU_LOD'] = 'web'
import bpy
import cv2
import numpy as np
from scipy.spatial.transform import Rotation

import surfaces
from meshkit import WEB
from siteplan import BUILDINGS, INFO

cv2.setNumThreads(2)
MODULES = ('core', 'institutes', 'library', 'gateway', 'residences', 'campuslife',
           'ground', 'bridges', 'sports', 'planting', 'publicrealm', 'forecourt')
# Keep both gates and enough of the approaching avenues to explain the site.
LEFT, RIGHT, SOUTH, NORTH = -547., 563., -566., 575.
SIZE = 4096
BASE_CLASSES = {'16', '17', '18', '19', '20'}
CREDIT = ('© OpenStreetMap contributors · https://www.openstreetmap.org/copyright · ODbL 1.0. '
          'Yungu Campus Film · CC BY-SA 4.0 · https://creativecommons.org/licenses/by-sa/4.0/ · '
          'Rebuilt bridge profiles, waterfront and roofs with reference to SH0526313 / WestlakeHive '
          '(iter20, https://github.com/westlakehive/open-campus-3d/pull/1) and woxing2023/westlake-yungu v0.7.0 (V37.1 / V44, https://github.com/woxing2023/westlake-yungu/commit/c3b0672c824769abfa2e5c8dc9f32a1828d6ef5b).')
# Local Blender XYZ to glTF Y-up.
BASIS = np.array([[1.,0.,0.],[0.,0.,1.],[0.,-1.,0.]], dtype=np.float32)


def layer(obj):
    return obj.users_collection[0].name.split(' · ')[0]


def read_vector(prop, key, count=3, dtype=np.float32):
    data = np.empty((len(prop), count), dtype=dtype)
    prop.foreach_get(key, data.reshape(-1))
    return data


def in_bounds(coords, margin=0.):
    x, y = coords[...,0], coords[...,1]
    return ((x>=LEFT+margin) & (x<=RIGHT-margin) & (y>=SOUTH+margin) & (y<=NORTH-margin))


def extract_triangles(obj):
    mesh = obj.data
    tris = mesh.loop_triangles
    loc = read_vector(mesh.vertices,'co')
    world = np.asarray(obj.matrix_world, dtype=np.float32)
    loc = loc @ world[:3,:3].T + world[:3,3]
    indices = read_vector(tris,'vertices',dtype=np.int32)
    return loc[indices]


def clip(vertices):
    """Keep all crossing triangles at the crop edges, including wide ground faces."""
    xy = vertices[:,:,:2]
    keep = in_bounds(xy).all(axis=1)
    if keep.all():
        return vertices
    xmin, ymin = xy.min(axis=1).T
    xmax, ymax = xy.max(axis=1).T
    partial = ~keep & (xmin < RIGHT) & (xmax > LEFT) & (ymin < NORTH) & (ymax > SOUTH)
    added = []
    for triangle in vertices[partial]:
        polygon = list(triangle)
        for axis, bound, sign in [(0,LEFT,1),(0,RIGHT,-1),(1,SOUTH,1),(1,NORTH,-1)]:
            if not polygon:
                break
            chain = []
            a = polygon[-1]
            da = sign*(a[axis]-bound)
            for b in polygon:
                db = sign*(b[axis]-bound)
                if (da < 0) != (db < 0):
                    chain.append(a + (b-a)*(da/(da-db)))
                if db >= 0:
                    chain.append(b)
                a, da = b, db
            polygon = chain
        for i in range(2,len(polygon)):
            added.append([polygon[0],polygon[i-1],polygon[i]])
    if not added:
        return vertices[keep]
    return np.concatenate([vertices[keep],np.asarray(added,dtype=np.float32)],axis=0)


def texture_uv(xy):
    return np.stack([(xy[...,0]-LEFT)/(RIGHT-LEFT), (NORTH-xy[...,1])/(NORTH-SOUTH)],axis=-1)


def base_color(material):
    rgb = np.array(material.diffuse_color[:3],dtype=np.float32)
    name = material.name
    if name.startswith('leaf'):
        rgb = rgb * np.array([.59,.68,.62]) + np.array([.012,.006,.024])
    if name == 'water':
        rgb = np.array([.039,.156,.214])
    if name in ('turf', 'meadow', 'fieldA', 'fieldB'):
        rgb = rgb * np.array([.88,.90,.99]) + np.array([.014,.012,.011])
    if name.startswith('Curtain wall') or name in ('vision','darkglass','glaze','nightglass'):
        rgb = .83*rgb+np.array([.021,.031,.04])
    return rgb


def geometry(obj, prototype=False):
    mesh = obj.data
    tris = mesh.loop_triangles
    pos = extract_triangles(obj)
    loops = read_vector(tris,'loops',dtype=np.int32)
    normals = read_vector(mesh.corner_normals,'vector')[loops]
    normals = normals @ np.linalg.inv(np.array(obj.matrix_world.to_3x3(),dtype=np.float32))
    mat = read_vector(tris,'material_index',1,np.int32).ravel()
    palette = np.array([base_color(m) for m in mesh.materials],dtype=np.float32)
    colours = np.broadcast_to(palette[mat,None,:],pos.shape)
    vertices = np.concatenate([pos,normals,colours],axis=2)
    if not prototype:
        vertices = clip(vertices)
    if not len(vertices):
        return None
    # Drop zero-area triangles caused by touching a crop plane or repeated points.
    ab = vertices[:,1,:3]-vertices[:,0,:3]
    ac = vertices[:,2,:3]-vertices[:,0,:3]
    area = np.linalg.norm(np.cross(ab,ac),axis=1)
    vertices = vertices[area>1e-7].reshape(-1,9)
    if not len(vertices):
        return None
    normals = vertices[:,3:6]
    length = np.linalg.norm(normals,axis=1)
    normals[length < 1e-5] = (0.,0.,1.)
    normals /= np.maximum(np.linalg.norm(normals,axis=1,keepdims=True),1e-5)
    # Darken the undersides of architectural overhangs and lower tree branches.
    if prototype:
        top = max(.06,vertices[:,2].max())
        vertices[:,6:9] *= (.61 + .39*np.clip(vertices[:,2:3]/top,0.,1.))
    elif layer(obj) not in BASE_CLASSES:
        vertices[:,6:9] *= (.81 + .19 * np.clip((vertices[:,5:6]+.8)*1.27,0.,1.))
    return vertices


def prototypes(objects):
    points = defaultdict(list)
    for obj in objects:
        if 'prototype' not in obj:
            continue
        tree = obj.modifiers[0].node_group
        nodes = [n for n in tree.nodes if n.type == 'OBJECT_INFO']
        assert len(nodes) == 1, 'Use the simple web geometry.'
        source = nodes[0].inputs['Object'].default_value
        geo = obj.data
        p = read_vector(geo.vertices, 'co')
        euler = read_vector(geo.attributes['plant_rotation'].data, 'vector')
        scales = read_vector(geo.attributes['plant_scale'].data,'vector')
        bounds = np.array(source.bound_box)
        radius = np.linalg.norm(bounds[:,:2],axis=1).max()
        ok = in_bounds(p,margin=radius*scales[:,:2].max(axis=1))
        if np.any(ok):
            points[source].append(np.hstack([p[ok],euler[ok],scales[ok]]))
    for source, data in points.items():
        xforms = np.concatenate(data,axis=0)
        yield source, xforms[:,:3], Rotation.from_euler('xyz',xforms[:,3:6]), xforms[:,6:9]


def project(layer_image, xyz, sunlight):
    # Rasterise filled triangles individually. Filling a collection of overlapping
    # faces as a single polygon would incorrectly cancel overlapping shadows.
    high = xyz[:,:,2].max(axis=1) > .25
    xyz = xyz[high]
    xy = xyz[:,:,:2] - np.maximum(xyz[:,:,2:3],0.) * sunlight
    pixels = np.rint(texture_uv(xy) * (SIZE-1)).astype(np.int32)
    for triangle in pixels:
        cv2.fillConvexPoly(layer_image,triangle,255)


def soft(image, width):
    small = cv2.resize(image,(SIZE//4,SIZE//4),interpolation=cv2.INTER_AREA)
    small = cv2.GaussianBlur(small, (0,0),width/4.)
    return cv2.resize(small,(SIZE,SIZE),interpolation=cv2.INTER_LINEAR)


def shadowmap(objects, instances):
    walls = np.zeros((SIZE,SIZE),dtype=np.uint8)
    footprint = np.zeros_like(walls)
    canopy = np.zeros_like(walls)
    sun = np.array([.62,-.47],dtype=np.float32)
    for obj in objects:
        if layer(obj) in BASE_CLASSES or 'prototype' in obj:
            continue
        xyz = extract_triangles(obj)
        project(walls,xyz,sun)
        project(footprint,xyz,0.)
    for source, position, rotations, scales in instances:
        xyz = extract_triangles(source)
        for i, rot in enumerate(rotations.as_matrix().astype(np.float32)):
            placed = (xyz*scales[i]) @ rot.T + position[i]
            project(canopy,placed,sun)
            project(footprint,placed,0.)
    # In sRGB space give the ground a broad soft contact tone and a crisper cast shadow.
    image = np.full(walls.shape,252.,dtype=np.float32)
    image -= np.maximum(cv2.GaussianBlur(walls,(0,0),1.42)*.241,soft(canopy,2.68)*.219)
    image -= soft(footprint,8.05)*.113
    image -= soft(footprint,23.1)*.077
    rng = np.random.default_rng(831)
    for period, strength in ((136,2.3),(41,1.4),(7.6,1.3)):
        n = int(SIZE/period)
        noise = rng.normal(0.,strength,(n,n)).astype(np.float32)
        image += cv2.resize(noise,(SIZE,SIZE),interpolation=cv2.INTER_CUBIC)
    grey = np.clip(image,0,255).astype(np.uint8)
    ok, jpg = cv2.imencode('.jpg',grey,[cv2.IMWRITE_JPEG_QUALITY,88])
    if not ok:
        raise IOError('Ground map JPEG')
    return jpg.tobytes()


class BinaryCampus:
    """Write one GLB with shared materials and no external URIs."""

    def __init__(self, shadows):
        pbr = dict(roughnessFactor=.81, metallicFactor=0.)
        self.document = dict(
            asset=dict(version='2.0',generator='Open Campus 3D · Yungu',copyright=CREDIT),
            scenes=[dict(name='西湖大学 · 云谷校区',nodes=[],extras=dict(
                centre_lon_lat=INFO['centre_lon_lat'], units='m', axes='East X, Up Y, North -Z',
                purpose='Exterior reconstruction. Dimensions are estimates.'))],
            scene=0,nodes=[],meshes=[],accessors=[],bufferViews=[],
            extensionsUsed=['KHR_mesh_quantization','EXT_mesh_gpu_instancing'],
            extensionsRequired=['KHR_mesh_quantization','EXT_mesh_gpu_instancing'],
            materials=[
                dict(name='Campus',pbrMetallicRoughness=pbr,doubleSided=True),
                dict(name='Paving and water',pbrMetallicRoughness=dict(**pbr,baseColorTexture={'index':0}),
                     doubleSided=True),
            ],
            samplers=[dict(magFilter=9729,minFilter=9987,wrapS=33071,wrapT=33071)],
            textures=[dict(source=0,sampler=0)]
        )
        self.data = bytearray()
        self.document['images'] = [dict(name='Ground illumination',bufferView=self.buffer_view(shadows),
                                        mimeType='image/jpeg')]
        self.assembly_ids = set()
        self.triangles, self.placed, self.verts = 0, 0, 0

    def buffer_view(self,raw,**info):
        views = self.document['bufferViews']
        views.append(dict(buffer=0,byteOffset=len(self.data),byteLength=len(raw),**info))
        self.data.extend(raw)
        self.data.extend(b'\0' * (-len(self.data)%4))
        return len(views)-1

    def accessor(self,values,kind,component,*,normalised=False,bounds=False,target=None,stride=None):
        properties={}
        if target:
            properties['target']=target
        if stride:
            properties['byteStride']=stride
        view = self.buffer_view(np.ascontiguousarray(values).tobytes(),**properties)
        data = dict(bufferView=view,componentType=component,count=len(values),type=kind)
        if normalised:
            data['normalized']=True
        if bounds:
            data.update(min=values.min(axis=0).tolist(),max=values.max(axis=0).tolist())
        items = self.document['accessors']
        items.append(data)
        return len(items)-1

    def draw(self,obj,placement=None):
        raw = geometry(obj,placement is not None)
        if raw is None:
            return
        # Deduplicate vertex attributes as an exact byte tuple. int8 normals use
        # a 4-byte padded stride, as required by the quantization extension.
        coordinates = (raw[:,:3] @ BASIS.T).astype('<f4')
        normals = np.zeros((len(raw),4),dtype=np.int8)
        normals[:,:3] = np.rint((raw[:,3:6] @ BASIS.T)*127.).clip(-127,127).astype(np.int8)
        colors = np.full((len(raw),4),255,dtype=np.uint8)
        colors[:,:3] = np.rint(raw[:,6:9]*255.).clip(0,255).astype(np.uint8)
        keys = np.hstack([coordinates.view('u1'),normals.view('u1'),colors])
        _, unique, indices = np.unique(keys.view('V20').ravel(),return_index=True,return_inverse=True)
        self.verts += len(unique)
        indices = indices.ravel()
        attrs = {
            'POSITION':self.accessor(coordinates[unique],'VEC3',5126,target=34962,bounds=True),
            'NORMAL':self.accessor(normals[unique],'VEC3',5120,target=34962,normalised=True,stride=4),
            'COLOR_0':self.accessor(colors[unique],'VEC4',5121,target=34962,normalised=True),
        }
        lightmap = layer(obj) in BASE_CLASSES
        if lightmap:
            uv = texture_uv(raw[unique,:2])
            encoded = np.rint(np.clip(uv,0.,1.)*65535.).astype('<u2')
            attrs['TEXCOORD_0'] = self.accessor(encoded,'VEC2',5123,target=34962,normalised=True)
        short = len(unique)<65535
        index = self.accessor(indices.astype('<u2' if short else '<u4'),'SCALAR',
                              5123 if short else 5125,target=34963)
        prim = dict(attributes=attrs,indices=index,material=int(lightmap))
        meshes = self.document['meshes']
        meshes.append(dict(name=obj.name,primitives=[prim]))
        node = dict(name=obj.name,mesh=len(meshes)-1)
        if placement is None:
            ways = [int(i) for i in obj.get('osm_ways','').split(',') if i.isdigit()]
            self.assembly_ids.update(ways)
            node['extras'] = dict(layer=obj.users_collection[0].name,osm_ways=ways)
            if 'building_codes' in obj:
                node['extras']['codes'] = obj['building_codes']
        else:
            positions, rotations, scales = placement
            quats = Rotation.from_matrix(BASIS @ rotations.as_matrix() @ BASIS.T).as_quat()
            attributes = {
                'TRANSLATION':self.accessor((positions@BASIS.T).astype('<f4'),'VEC3',5126,bounds=True),
                'ROTATION':self.accessor(quats.astype('<f4'),'VEC4',5126),
                'SCALE':self.accessor(scales[:,[0,2,1]].astype('<f4'),'VEC3',5126),
            }
            node['extensions'] = {'EXT_mesh_gpu_instancing':dict(attributes=attributes)}
            self.placed += len(positions)
        self.triangles += len(raw)//3
        nodes = self.document['nodes']
        nodes.append(node)
        self.document['scenes'][0]['nodes'].append(len(nodes)-1)

    def save(self,path):
        missing = set(BUILDINGS) - self.assembly_ids
        if missing:
            raise ValueError('Omitted mapped buildings: '+str(missing))
        self.document['buffers'] = [dict(byteLength=len(self.data))]
        desc = json.dumps(self.document,ensure_ascii=False,separators=(',',':'),allow_nan=False).encode('utf-8')
        desc += b' '*(-len(desc)%4)
        total = 28+len(desc)+len(self.data)
        with path.open('xb') as f:
            f.write(struct.pack('<4sII',b'glTF',2,total))
            f.write(struct.pack('<I4s',len(desc),b'JSON'))
            f.write(desc)
            f.write(struct.pack('<I4s',len(self.data),b'BIN\x00'))
            f.write(self.data)
        print('GLB',total,'bytes',len(self.document['nodes']),'nodes',self.verts,'vertices',
              self.triangles,'stored triangles',self.placed,'instances',flush=True)


def build():
    if not WEB:
        raise RuntimeError('Run web.py in a fresh process.')
    bpy.ops.wm.read_factory_settings(use_empty=True)
    surfaces.palette()
    for name in MODULES:
        importlib.import_module(name).build()
    bpy.context.scene.frame_set(1)


def export(target):
    objects = sorted([o for o in bpy.context.scene.objects if o.type=='MESH' and not o.hide_render],
                     key=lambda o:o.name)
    instances = list(prototypes(objects))
    shadows = shadowmap(objects, instances)
    print('Shadows',len(shadows),'bytes',flush=True)
    campus = BinaryCampus(shadows)
    for obj in objects:
        if 'prototype' not in obj:
            campus.draw(obj)
    for source, positions, rot, scales in instances:
        campus.draw(source,(positions,rot,scales))
    campus.save(target)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('output',type=Path)
    opt=parser.parse_args()
    if opt.output.exists():
        raise FileExistsError(opt.output)
    opt.output.parent.mkdir(parents=True,exist_ok=True)
    build()
    export(opt.output)
