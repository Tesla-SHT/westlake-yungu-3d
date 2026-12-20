"""Editable point sets with shared render geometry and light viewport proxies."""
from collections import defaultdict
from math import sin,cos,pi
import bpy
import numpy as np
from meshkit import Batch, WEB, link_mesh, collection

NURSERY = "90 · Plant library | 苗圃 · 原型"
PLANTS = {}
INSTANCERS = {}
SEEDS = defaultdict(list)
TOTALS = {}


def library_object(mesh, key):
    """Expose the library in the Outliner without placing prototypes in the shot."""
    obj = link_mesh(mesh,key,NURSERY)
    obj.hide_render = True
    obj.hide_set(True)
    return obj


def register(key, full, simple=None):
    # Keep prototypes at their local origin. The instancer only copies geometry.
    if simple is None:
        simple=full
    reduced=library_object(simple,key+" · draft")
    if WEB or full is simple:
        PLANTS[key]=(reduced,reduced)
    else:
        PLANTS[key]=(library_object(full,key+" · film"),reduced)


def scatter(key,group,position,angle=0.,scale=1.,pitch=0.,roll=0.):
    if isinstance(scale,(float,int,np.floating)):
        scale=(scale,)*3
    SEEDS[group,key].append((tuple(position),(roll,pitch,angle),scale))


def instancer(key):
    if key in INSTANCERS:
        return INSTANCERS[key]
    tree=bpy.data.node_groups.new('Scatter · '+key,'GeometryNodeTree')
    tree.interface.new_socket(name="Geometry",in_out='INPUT',socket_type="NodeSocketGeometry")
    tree.interface.new_socket(name="Geometry",in_out='OUTPUT',socket_type="NodeSocketGeometry")
    tree.interface.new_socket(name="Full detail in viewport",in_out='INPUT',socket_type="NodeSocketBool")
    def new(kind,x,y):
        n=tree.nodes.new(kind)
        n.location=x,y
        return n
    wire=tree.links.new
    source=new('NodeGroupInput',-817,340)
    out=new('NodeGroupOutput',463,356)
    branches=new('GeometryNodeInstanceOnPoints',203,355)
    wire(source.outputs['Geometry'],branches.inputs['Points'])
    wire(branches.outputs[0],out.inputs[0])
    for j,part in enumerate(('Rotation','Scale')):
        attr=new("GeometryNodeInputNamedAttribute",-192,-166-j*175)
        attr.data_type='FLOAT_VECTOR'
        attr.inputs["Name"].default_value='plant_'+part.lower()
        socket=attr.outputs['Attribute']
        if part=='Rotation':
            direction=new("FunctionNodeEulerToRotation",5,-153)
            wire(socket,direction.inputs[0])
            socket=direction.outputs[0]
        wire(socket,branches.inputs[part])
    def prototype(obj,y):
        info=new("GeometryNodeObjectInfo",-529,y)
        info.transform_space='ORIGINAL'
        info.inputs['Object'].default_value=obj
        info.inputs['As Instance'].default_value=True
        return info.outputs['Geometry']
    full,draft=PLANTS[key]
    if draft!=full:
        viewport=new('GeometryNodeIsViewport',-813,118)
        override=new('FunctionNodeBooleanMath',-547,215)
        override.operation="NIMPLY"
        wire(viewport.outputs[0],override.inputs[0])
        wire(source.outputs[1],override.inputs[1])
        switch=new('GeometryNodeSwitch',-179,216)
        switch.input_type='GEOMETRY'
        switch.label="Film / viewport"
        wire(override.outputs[0],switch.inputs['Switch'])
        wire(prototype(full,-18),switch.inputs['False'])
        wire(prototype(draft,-306),switch.inputs['True'])
        wire(switch.outputs[0],branches.inputs["Instance"])
    else:
        wire(prototype(draft,64),branches.inputs["Instance"])
    INSTANCERS[key]=tree
    return tree


def flush():
    """Position, orientation and nonuniform scale are retained on editable vertices."""
    for (group,key),coords in SEEDS.items():
        n=len(coords)
        if not n:continue
        tag=group.split(" · ")[0]
        name=f"{tag} · {key} × {n}"
        loc,rot,scl=np.asarray(coords,dtype=np.float32).transpose(1,0,2)
        mesh=bpy.data.meshes.new(name)
        mesh.vertices.add(n)
        mesh.vertices.foreach_set("co",np.ascontiguousarray(loc).ravel())
        for label,data in [("plant_rotation",rot),("plant_scale",scl)]:
            a=mesh.attributes.new(label,"FLOAT_VECTOR","POINT")
            a.data.foreach_set("vector",np.ascontiguousarray(data).ravel())
        mesh.update()
        obj=link_mesh(mesh,name,group)
        obj["prototype"]=key
        obj["instances"]=n
        obj["spacing_note"]="Approximate, for visual reconstruction. Move points in Edit Mode."
        obj.modifiers.new("Detail switch | 视口简化","NODES").node_group=instancer(key)
        TOTALS[group]=TOTALS.get(group,0)+n
    SEEDS.clear()


def stats():
    for group,n in sorted(TOTALS.items()):
        print("Instances",group,n)
