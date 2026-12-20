"""Optional generic background visitors. No identities taken from the reference."""
from math import pi,cos,sin

import bpy
from mathutils import Vector

from meshkit import ASSETS
from activity import ASSET,cycle,tint,HUES,channels
from ..trajectory import RATE


def load(actor):
    if any(key[0]==actor for key in ASSET):
        return
    collection=ASSETS/'life'/(actor+'.blend')
    with bpy.data.libraries.load(str(collection),link=False) as (source,destination):
        destination.meshes=source.meshes
    done=set()
    for data in destination.meshes:
        data.use_fake_user=False
        ASSET[actor,data['action_name']]=data
        for mat in data.materials:
            if mat and mat.name not in done:
                tint(mat,'actor')
                done.add(mat.name)


def visitor(stage,x,y,z,yaw,*,outfit=0,model='casual-walker',action='idle',scale=1.,phase=0):
    load(model)
    mesh,speed=cycle(model,action,phase)
    person=stage.place(mesh,'Visitor | 访客',(x,y,z),yaw+pi/2,scale)
    person.color=(*HUES[outfit%len(HUES)],1.)
    person['visitor']=True
    if action=='walk':
        first=stage.shot.start
        last=stage.shot.end
        start=Vector(stage.offset)+person.location
        delta=Vector((cos(yaw),sin(yaw),0))*speed*scale*(last-first)/24.
        for frame,p in [(first,start),(last,start+delta)]:
            person.location=p
            person.keyframe_insert(data_path='location',frame=frame)
        person.location=(x,y,z)
        for curve in channels(person):
            for pt in curve.keyframe_points:
                pt.interpolation='LINEAR'
    return person


def populate(stage):
    def v(x,y,yaw,outfit=0,**kw):
        return visitor(stage,x,y,kw.pop('z',.02),yaw*pi/180,outfit=outfit,**kw)
    if stage.name=='engineering':
        v(-1.201,26.57,127,3,action='look_around')
        v(-.194,36.26,91,1,model='woman-in-sweater',action='walk',scale=.983)
    elif stage.name=='science':
        v(-1.318,22.093,153,5,action='look_around',phase=1)
        v(-1.147,23.18,-96,6,scale=.964)
        v(-.21,33.019,-90,4)
    elif stage.name=='life-sciences':
        v(-.718,29.27,107,2,action='walk',model='woman')
    elif stage.name=='workshop':
        v(3.012,14.671,183,1,scale=.97,phase=1)
        v(-3.116,23.421,162,6,action='look_around')
    elif stage.name=='library-atrium':
        v(-5.12,4.671,72,2,action='look_around')
        v(-5.847,4.028,32,3,scale=.946,phase=1)
        v(2.81,23.11,93,4,action='look_around',phase=1,z=4.222)
        v(-.96,49.927,5,1,z=4.21)
        v(12.31,70.032,-76,2,z=4.212,phase=1)
