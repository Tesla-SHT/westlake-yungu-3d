"""Bake a highest-surface atlas in metres, as seen by vertically falling snow.

This optional tool runs once with the film model and EGL. Its lossless
single-channel output is included, so an artist doesn't need OpenGL to
recreate the scene. Do not include moving objects or deciduous canopies.
"""
import argparse
from pathlib import Path

import bpy
import cv2
import numpy as np

from .atlas import SPAN,BASE,HIGH,SIZE,MAP

VERT='''
#version 330
in vec3 position;
uniform mat4 model;
uniform vec3 bounds;
out float height;
void main() {
    vec4 q = model * vec4(position,1.);
    height = (q.z - bounds.y)/(bounds.z - bounds.y);
    gl_Position = vec4(q.xy*(2./bounds.x),1.-2.*height,1.);
}
'''
FRAG='''
#version 330
in float height;
out float surface_z;
void main() {
    surface_z = height;
}
'''


def arrays(mesh):
    count=len(mesh.vertices)
    xyz=np.empty((count,3),'f4')
    mesh.vertices.foreach_get('co',xyz.ravel())
    faces=np.empty((len(mesh.loop_triangles),3),'u4')
    mesh.loop_triangles.foreach_get('vertices',faces.ravel())
    return xyz,faces


def bake(master,file):
    import moderngl as gl
    bpy.ops.wm.open_mainfile(filepath=str(master.resolve()),use_scripts=False,load_ui=False)
    ctx=gl.create_standalone_context(require=330,backend='egl')
    atlas=ctx.simple_framebuffer((SIZE,SIZE),components=1,dtype='f4')
    atlas.use()
    atlas.clear(0.,depth=1.)
    ctx.enable(gl.DEPTH_TEST)
    program=ctx.program(vertex_shader=VERT,fragment_shader=FRAG)
    program['bounds'].value=(SPAN,BASE,HIGH)
    count=0
    for obj in bpy.context.scene.objects:
        if obj.type!='MESH' or obj.hide_render or obj.get('instances'):
            continue
        labels=[c.name.partition(' · ')[0] for c in obj.users_collection]
        eligible=set(f'{n:02}' for n in range(2,22))|{'34','35','36'}
        if not any(i in eligible for i in labels):
            continue
        if any(any(tag in c.name for tag in ('Terrain','Skyline','Context')) for c in obj.users_collection):
            continue
        xyz,idx=arrays(obj.data)
        if not len(idx):
            continue
        vbo=ctx.buffer(xyz)
        ibo=ctx.buffer(idx)
        vao=ctx.vertex_array(program,[(vbo,'3f','position')],ibo)
        program['model'].write(np.array(obj.matrix_world,'f4').T.tobytes())
        vao.render()
        vao.release()
        vbo.release()
        ibo.release()
        count+=len(idx)
    heights=np.frombuffer(atlas.read(components=1,dtype='f4'),np.float32).reshape(SIZE,SIZE)
    assert heights.max()>.55 and heights.max()<1.
    image=np.rint(65535.*heights[::-1]).astype('u2')
    assert cv2.imwrite(str(file),image,[cv2.IMWRITE_PNG_COMPRESSION,9])
    print('Sky exposure atlas',file.name,count,'triangles',image.shape)
    for x,y in [(-5.65,-475.),(54.,20.),(0.,0.),(-36.,200.6),(-23.,-304.)]:
        v=image[int(SIZE*(.5-y/SPAN)),int(SIZE*(.5+x/SPAN))]
        print(x,y,round(BASE+(HIGH-BASE)*float(v)/65535.,3))
    ctx.release()


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('master',type=Path)
    parser.add_argument('--output',type=Path,default=MAP)
    args=parser.parse_args()
    bake(args.master,args.output)
