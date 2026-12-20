"""Bake independent direct sunlight, hemisphere visibility and vegetation shadows.

The data is only used by the optional desktop detail setting. Input uses the
same metres and east / up / south axes as the flight and the walking model.
"""
from argparse import ArgumentParser
from pathlib import Path
import gzip
import math
import struct

import cv2
import moderngl as gl
import numpy as np

from drone import daylight
from encode import checksum, load


SIZE = 4096
SKY = 1280
DIRECTIONS = 12
SPAN = 1376


def cast_fields(directory, device):
    info = load(directory/'surfaces.json')
    assert info['data_sha256'] == checksum(directory/'surfaces.bin')
    data = np.memmap(directory/'surfaces.bin', mode='r', dtype='<f4').reshape(-1,11)
    ctx = gl.create_standalone_context(backend='egl', device_index=device, require=330)
    print(ctx.info['GL_RENDERER'], 'rasterizing', len(data)//3, 'triangles')
    program = ctx.program(vertex_shader=daylight.VERTEX.replace('/832.', '/688.'),
                          fragment_shader=daylight.FRAGMENT)
    vbo = ctx.buffer(np.ascontiguousarray(data[:,:3]))
    mesh = ctx.vertex_array(program, [(vbo,'3f','position')])
    ctx.enable_only(gl.DEPTH_TEST)
    ctx.depth_func = '<'

    def maps(size, slopes, step):
        image = ctx.texture((size,size),1,dtype='f2')
        depth = ctx.depth_renderbuffer(image.size)
        fbo = ctx.framebuffer([image],depth)
        fbo.use()
        ctx.viewport = (0,0,size,size)
        for slope in slopes:
            fbo.clear(-12.,0.,0.,1.,depth=1.)
            program['slope'].value = slope
            mesh.render()
            raw = np.frombuffer(image.read(),dtype='<f2').reshape(size,size)
            heights = np.rint((raw.astype('f4')+8.)/step)
            np.clip(heights,0.,120./step,out=heights)
            yield heights
        fbo.release()
        depth.release()
        image.release()

    for values in maps(SIZE,[(.922,.627)],1/32):
        key = values.astype('<u2')
        yield key.view('u1').reshape(SIZE,SIZE,2)
    slopes = []
    for j in range(DIRECTIONS):
        h = .218+.782*(j+.5)/DIRECTIONS
        angle = (j+.4)*2.39996323
        r = math.sqrt(1.-h*h)/h
        slopes.append((math.cos(angle)*r,math.sin(angle)*r))
    yield np.array(slopes,dtype='<f4')
    for values in maps(SKY,slopes,.5):
        yield values.astype('u1')
    ctx.release()


def tree_shadows(directory, site):
    rng = np.random.default_rng(761)
    scale = SIZE/SPAN
    contact = np.zeros((SIZE,SIZE),dtype='u1')
    crown = np.zeros_like(contact)
    plantings = load(directory/'plantings.json')
    low = load(directory/'understory.json')
    species = [(p,plantings[p['name']],False) for p in load(site/'assets/trees.json')['species']]
    species += [(p,low['positions'][p['name']],True) for p in low['species']]
    for profile,positions,bush in species:
        for x,y,z,sw,sh,*_ in positions:
            width = sw*profile['scale']
            h = y+profile['center']*sh
            if abs(x)>SPAN/2 or abs(z)>SPAN/2:
                continue
            foot = (round(x*scale+SIZE*.5),round(z*scale+SIZE*.5))
            centre = (round((x-.922*h)*scale+SIZE*.5),round((z-.627*h)*scale+SIZE*.5))
            radius = max(.5,width*scale*.276)
            cv2.circle(contact,foot,max(1,round(radius*.46)),95 if bush else 132,-1)
            cv2.circle(contact,foot,max(1,round(radius*.21)),145 if bush else 230,-1)
            if bush:
                cv2.circle(crown,centre,max(1,round(radius*.62)),137,-1)
                continue
            cv2.line(crown,foot,centre,156,max(1,round(radius*.09)))
            for dx,dz in rng.standard_normal((15,2)):
                dist = (round(centre[0]+(dx*.5+dz*.2)*radius),round(centre[1]+(dz*.39+dx*.09)*radius))
                cv2.circle(crown,dist,max(1,round(radius*rng.uniform(.34,.63))),
                           int(rng.uniform(132,246)),-1)
    return cv2.GaussianBlur(crown,(5,5),.66), cv2.GaussianBlur(contact,(15,15),1.78)


def bake(directory, site, device):
    out = site/'assets/sunlight.gz'
    with out.open('wb') as stream:
        with gzip.GzipFile(fileobj=stream, mode='wb',mtime=0,filename='',compresslevel=5) as dest:
            dest.write(struct.pack('<4s4I',b'YGL1',SIZE,SKY,DIRECTIONS,SPAN))
            fields = cast_fields(directory, device)
            key = next(fields)
            directions = next(fields)
            dest.write(directions.tobytes())
            for component in [key[:,:,0],key[:,:,1],*tree_shadows(directory,site)]:
                dest.write(component.tobytes())
            for values in fields:
                dest.write(values.tobytes())
    print('Baked', out.stat().st_size,'bytes',checksum(out))


if __name__=='__main__':
    cli = ArgumentParser()
    cli.add_argument('surfaces',type=Path)
    cli.add_argument('site',type=Path)
    cli.add_argument('--device',default=0,type=int)
    args = cli.parse_args()
    bake(args.surfaces,args.site,args.device)
