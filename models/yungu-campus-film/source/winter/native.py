"""F12-ready native snow. The film uses a separate depth-tested optical pass.

All point trajectories share their initial conditions with flakes.SnowField.
For the native preview the sinusoidal component is approximated by its mean
drift. Geometry Nodes advances the points in metres per second, without
Python handlers or a physics cache.
"""
import bpy
import numpy as np

from meshkit import MAT,collection
from surfaces import node,surface,math_node,rgb
from .cameras import PROJECT,FPS
from .flakes import SnowField,shelter
from .weather import constant

GROUP='00X · Native snowfall | 飘雪预览'


def geometry():
    tree=bpy.data.node_groups.new('Winter · Falling snow | 飘雪','GeometryNodeTree')
    tree.interface.new_socket(name='Geometry',in_out='INPUT',socket_type='NodeSocketGeometry')
    first=tree.interface.new_socket(name='Shot start',in_out='INPUT',socket_type='NodeSocketFloat')
    first.default_value=1.
    speed=tree.interface.new_socket(name='Speed',in_out='INPUT',socket_type='NodeSocketFloat')
    speed.default_value=1.
    size=tree.interface.new_socket(name='Size',in_out='INPUT',socket_type='NodeSocketFloat')
    size.default_value=1.
    tree.interface.new_socket(name='Geometry',in_out='OUTPUT',socket_type='NodeSocketGeometry')
    inputs=node(tree,'NodeGroupInput',-1282,547)
    link=tree.links.new

    def attr(name,kind,x,y):
        item=node(tree,'GeometryNodeInputNamedAttribute',x,y)
        item.data_type=kind
        item.inputs['Name'].default_value=name
        return item.outputs['Attribute']

    clock=node(tree,'GeometryNodeInputSceneTime',-1261,54)
    delta=math_node(tree,'SUBTRACT',clock.outputs['Frame'],inputs.outputs['Shot start'],-1033,113)
    seconds=math_node(tree,'MULTIPLY',delta,1./FPS,-822,179)
    time=math_node(tree,'MULTIPLY',seconds,inputs.outputs['Speed'],-606,165)
    expired=math_node(tree,'GREATER_THAN',time,attr('fall_time','FLOAT',-645,-43),-401,157)
    delete=node(tree,'GeometryNodeDeleteGeometry',-171,647,'Land on roof or ground')
    delete.domain='POINT'
    link(inputs.outputs['Geometry'],delete.inputs['Geometry'])
    link(expired,delete.inputs['Selection'])
    offset=node(tree,'ShaderNodeVectorMath',-168,258,'Velocity × time')
    offset.operation='SCALE'
    link(attr('velocity','FLOAT_VECTOR',-412,-122),offset.inputs[0])
    link(time,offset.inputs['Scale'])
    move=node(tree,'GeometryNodeSetPosition',81,584)
    link(delete.outputs[0],move.inputs['Geometry'])
    link(offset.outputs[0],move.inputs['Offset'])
    flakes=node(tree,'GeometryNodeMeshIcoSphere',-168,-6,'Snow crystal')
    flakes.inputs['Radius'].default_value=1.
    flakes.inputs['Subdivisions'].default_value=1
    shade=node(tree,'GeometryNodeSetMaterial',47,-13)
    shade.inputs['Material'].default_value=MAT['fallingSnow']
    link(flakes.outputs[0],shade.inputs['Geometry'])
    scale=math_node(tree,'MULTIPLY',attr('size_m','FLOAT',56,-241),inputs.outputs['Size'],278,30)
    instance=node(tree,'GeometryNodeInstanceOnPoints',491,564)
    link(move.outputs[0],instance.inputs['Points'])
    link(shade.outputs[0],instance.inputs['Instance'])
    link(scale,instance.inputs['Scale'])
    output=node(tree,'NodeGroupOutput',753,581)
    link(instance.outputs[0],output.inputs['Geometry'])
    return tree,first.identifier


def points(view):
    particles=SnowField(view,None)
    positions,v=particles.vertices(0)
    finish=particles.vertices(view.duration-1)[0]
    velocity=(finish-positions)*(FPS/(view.duration-1))
    height_to_width=view.raster[1]/view.raster[0]
    xpan=18./view.shot.lens
    ypan=xpan*height_to_width
    keep=np.zeros(len(positions),bool)
    visible_frames=list(range(0,view.duration,6))+[view.duration-1]
    for i in visible_frames:
        m=particles.direction[i]
        camera=(positions+velocity*(i/FPS)-m[:3,3])@m[:3,:3]
        x,y,z=camera.T
        margin=2.003 if view.focus>100. else .622
        keep|=((-z>.204)&(-z<37.)&(np.abs(x)<-z*xpan+margin)&(np.abs(y)<-z*ypan+margin))
    keep&=particles.radius>.0032
    xyz=positions[keep]
    fall=velocity[keep]
    radius=particles.radius[keep]*(.921+.226*particles.brightness[keep])
    duration=view.duration/FPS
    end=np.full(len(xyz),duration+.05,'f4')
    for t in np.arange(.0,duration,.104):
        live=end>t
        impact=shelter(xyz[live]+fall[live]*t)<.27
        end[np.flatnonzero(live)[impact]]=t
    live=end>.0
    return xyz[live],fall[live],radius[live],end[live]


def build():
    surface('fallingSnow','f2f8fc',.872)
    mat=MAT['fallingSnow']
    mat.cycles.emission_sampling='NONE'
    bs=mat.node_tree.nodes['Principled BSDF']
    bs.inputs['Emission Color'].default_value=rgb('f4f9ff')
    bs.inputs['Emission Strength'].default_value=.711
    tree,first=geometry()
    group=collection(GROUP)
    n=0
    for view in PROJECT:
        shot=view.shot
        xyz,velocity,radii,life=points(view)
        name=f'Flurries · {shot.slug}'
        data=bpy.data.meshes.new(name)
        data.vertices.add(len(xyz))
        data.vertices.foreach_set('co',np.ascontiguousarray(xyz,dtype='f4').ravel())
        for key,values,kind in [('velocity',velocity,'FLOAT_VECTOR'),('size_m',radii,'FLOAT'),
                                ('fall_time',life,'FLOAT')]:
            a=data.attributes.new(key,kind,'POINT')
            a.data.foreach_set('vector' if kind=='FLOAT_VECTOR' else 'value',
                               np.ascontiguousarray(values,dtype='f4').ravel())
        data.update()
        ob=bpy.data.objects.new(name,data)
        group.objects.link(ob)
        ob['native_snow']=True
        ob['shot_range']=[shot.start,shot.end]
        ob.visible_shadow=False
        ob.visible_glossy=False
        ob.visible_diffuse=False
        ob.visible_transmission=False
        ob.visible_volume_scatter=False
        mod=ob.modifiers.new('Snow | 速度与尺寸','NODES')
        mod.node_group=tree
        mod[first]=float(shot.start)
        for t,hidden in [(shot.start-1,True),(shot.start,False),(shot.end+1,True)]:
            ob.hide_render=hidden
            ob.hide_viewport=hidden
            ob.keyframe_insert('hide_render',frame=t)
            ob.keyframe_insert('hide_viewport',frame=t)
        constant(ob)
        n+=len(xyz)
    print('Native moving snow',n,'crystals across',len(PROJECT),'takes',flush=True)
    return group
