"""Mild vertex deformation on shared crown prototypes, before instancing.

This is a visual approximation of a light breeze. It does not cache a
simulation and requires no drivers, file dependencies or Python on playback.
"""
import bpy
from meshkit import WEB
from scatter import PLANTS
from trees import SPECIMENS
from surfaces import math_node, node


def canopy_motion(obj,seed,height,habit):
    tree=bpy.data.node_groups.new('Breeze · '+obj.name.split(' | ')[0],'GeometryNodeTree')
    tree.interface.new_socket(name="Geometry",in_out='INPUT',socket_type="NodeSocketGeometry")
    tree.interface.new_socket(name="Geometry",in_out='OUTPUT',socket_type="NodeSocketGeometry")
    strength=tree.interface.new_socket(name='Strength',in_out='INPUT',socket_type='NodeSocketFloat')
    strength.min_value=0.
    strength.max_value=4.
    strength.default_value=1.32 if habit=='willow' else .76 if habit=='redwood' else 1.
    source=node(tree,'NodeGroupInput',-1284,482)
    pos=node(tree,'GeometryNodeInputPosition',-1291,147)
    time=node(tree,'GeometryNodeInputSceneTime',-1263,-398)
    out=node(tree,'NodeGroupOutput',1254,508)
    separate=node(tree,'ShaderNodeSeparateXYZ',-1112,183)
    tree.links.new(pos.outputs[0],separate.inputs[0])
    x,y,z=separate.outputs
    # Pin the trunk foot. Allow very thin branch tips to flex independently
    # through a continuous field, so shared points do not separate.
    u=math_node(tree,'MULTIPLY',z,1./height,-925,251)
    weight=math_node(tree,'MULTIPLY',u,u,-752,273)
    weight=math_node(tree,'MULTIPLY',weight,source.outputs['Strength'],-548,323)
    phase=math_node(tree,'MULTIPLY_ADD',time.outputs['Seconds'],1.243+.024*(seed%13),-1061,-306)
    phase.node.inputs[2].default_value=.496*(seed%73)
    angle=math_node(tree,'MULTIPLY_ADD',z,.251,-846,59)
    tree.links.new(phase,angle.node.inputs[2])
    sway=math_node(tree,'SINE',angle,0.,-655,-3)
    sway=math_node(tree,'MULTIPLY',sway,.063,-444,92)
    gust=math_node(tree,'MULTIPLY_ADD',y,2.1,-623,-204)
    # Dot the local position onto a diagonal wave front.
    speed=math_node(tree,'MULTIPLY',phase,3.112,-821,-283)
    tree.links.new(speed, gust.node.inputs[2])
    tremble=math_node(tree,'MULTIPLY_ADD',x,1.321,-443,-250)
    tree.links.new(gust,tremble.node.inputs[2])
    tremble=math_node(tree,'SINE',tremble,0.,-237,-266)
    pulse=math_node(tree,'MULTIPLY_ADD',tremble,.021,-12,-78)
    tree.links.new(sway,pulse.node.inputs[2])
    flex=math_node(tree,'MULTIPLY',pulse,weight,196,143)
    y0=math_node(tree,'MULTIPLY',sway,weight,-157,479)
    y1=math_node(tree,'MULTIPLY',y0,-.437,45,466)
    z0=math_node(tree,'MULTIPLY',tremble,weight,-34,-358)
    z1=math_node(tree,'MULTIPLY',z0,.009,221,-256)
    displacement=node(tree,'ShaderNodeCombineXYZ',453,161)
    for index,socket in enumerate((flex,y1,z1)):
        tree.links.new(socket,displacement.inputs[index])
    deform=node(tree,'GeometryNodeSetPosition',793,458,'Wind · pinned trunk')
    tree.links.new(source.outputs[0],deform.inputs['Geometry'])
    tree.links.new(displacement.outputs[0],deform.inputs['Offset'])
    tree.links.new(deform.outputs[0],out.inputs[0])
    mod=obj.modifiers.new('Breeze | 微风','NODES')
    mod.node_group=tree


def build():
    if WEB:return
    for name,spec in SPECIMENS.items():
        full=PLANTS[name][0]
        canopy_motion(full,spec[0],spec[2],spec[1])
