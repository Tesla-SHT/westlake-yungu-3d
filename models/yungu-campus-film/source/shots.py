"""The original, 24 fps Yungu edit. All camera moves are in the model's metric coordinates.

A three-point path passes through its middle sample, avoiding an animation
constraint or driver dependency in the portable file. Changes to focal length
and vertical shift are per shot. The photos used for geometry QA are separate
from the creative cameras here.
"""
from dataclasses import dataclass
from math import radians, cos, sin
import bpy
import numpy as np
from mathutils import Vector

from cinema import camera, set_pose
from schedule import TAKE, LAST, FPS
from siteplan import AXIS, HALL


def interpolate(values,t):
    a,b,c=map(np.asarray,values)
    return a+(c-a)*t+4.*t*(1.-t)*(b-(a+c)*.5)


def cartesian(positions,targets):
    def pose(t):
        return interpolate(positions,t),interpolate(targets,t)
    return pose


def promenade(radius,angles,bias,heights,pitch):
    def pose(t):
        a=radians(interpolate(angles,t))
        r=interpolate(radius,t)
        h=interpolate(heights,t)
        direction=a+radians(interpolate(bias,t))
        p=np.array([r*cos(a),r*sin(a),h])
        return p,p+np.array([60*cos(direction),60*sin(direction),pitch])
    return pose


def portico(t):
    angle=radians(interpolate((192.43,201.06,209.35),t))
    reach=interpolate((65.17,62.88,61.38),t)
    h=interpolate((5.19,5.63,5.98),t)
    p=np.array([HALL[0]+reach*cos(angle),HALL[1]+reach*sin(angle),h])
    aim=angle+radians(193.-t*5.)
    return p,p+np.array([49*cos(aim),49*sin(aim),1.346])


@dataclass(frozen=True)
class Take:
    slug:str
    title:str
    lens:float
    shift:float
    pose:object
    focus:float
    light:str


PROGRAM=[
    Take('first-light','晨光入环',40.38,.006,cartesian(
        [(-474,-488,336),(-441.9,-516.9,325),(-405.,-541.,314.6)],
        [(-12.,-3.,2.),(-10.,.1,1.),(-8.,3.,.0)]),703,'Morning'),
    Take('south-gate','南校门',17.32,.076,cartesian(
        [(AXIS,-521.79,1.677),(AXIS,-518.14,1.733),(AXIS,-514.51,1.812)],
        [(AXIS,-461.,1.677),(AXIS,-460.,1.733),(AXIS,-459.,1.812)]),20.,'Day'),
    Take('waterside','水上阶庭',28.83,.021,cartesian(
        [(-49.12,-308.12,-1.734),(-32.45,-307.61,-.55),(-15.66,-306.34,2.48)],
        [(54.2,-303.5,1.67),(59.81,-305.1,1.87),(64.43,-309.2,3.44)]),63.,'Day'),
    Take('academic-loop','漫步学术环',23.76,.008,promenade(
        (115.31,115.41,115.58),(149.896,151.53,153.18),(99.36,100.6,101.73),
        (1.654,1.673,1.663),2.92),21.,'Day'),
    Take('athletics','体育馆和田径场',35.87,.004,cartesian(
        [(289.9,-244.5,74.6),(310.4,-258.6,68.1),(333.2,-269.8,61.26)],
        [(418.,-103.,6.3),(417.,-105.4,6.1),(415.7,-108.,5.78)]),202.,'Day'),
    Take('fork','水网与书院',33.12,.016,cartesian(
        [(191.2,87.26,89.5),(214.4,97.21,78.6),(237.61,109.9,69.8)],
        [(330.,206.,9.3),(344.,207.,7.9),(362.,211.,6.26)]),188.,'Day'),
    Take('beacon','标志塔与图书中心',25.11,.034,cartesian(
        [(-131.,42.7,42.8),(-109.64,48.6,46.59),(-87.5,51.1,50.37)],
        [(-65.,191.,45.91),(-66.,190.4,44.36),(-68.,190.,46.4)]),161.,'Late afternoon'),
    Take('southeast','迎着斜阳',40.94,.004,cartesian(
        [(504.,-217.,211.4),(484.,-248.91,201.8),(461.,-279.,192.1)],
        [(-16.,34.1,3.),(-11.,28.6,3.54),(-6.,22.2,4.2)]),564.,'Late afternoon'),
    Take('court','草坪边',27.54,.009,cartesian(
        [(42.42,-94.46,2.21),(47.06,-94.44,2.4),(51.91,-93.92,2.784)],
        [(25.78,18.,10.21),(24.8,20.,10.37),(24.31,21.7,10.52)]),65.,'Late afternoon'),
    Take('return','亮灯时分',21.88,.012,promenade(
        (115.22,115.16,115.08),(-161.77,-163.58,-165.43),(-124.93,-125.6,-126.12),
        (1.721,1.738,1.732),4.72),30.,'Blue hour'),
    Take('hall','学术会堂',22.71,.004,portico,22.,'Blue hour'),
    Take('evening','云谷入夜',35.06,.005,cartesian(
        [(207.,402.,226.),(226.9,431.47,249.56),(244.1,462.,274.)],
        [(-9.,1.,9.),(-7.,.2,9.12),(-5.,-.8,9.43)]),533.,'Blue hour')
]


def pose_at(take,frame_in_take):
    t=(frame_in_take-1)/(TAKE-1)
    # Cut in motion with gentle attenuation near the end points.
    return take.pose(t+.053*t*(1.-t)*(2.*t-1.))


def build():
    scene=bpy.context.scene
    assert len(PROGRAM)*TAKE==LAST
    for i,take in enumerate(PROGRAM):
        first=i*TAKE+1
        title=f'{i+1:02} · {take.title} | {take.slug}'
        obj=camera(title,*pose_at(take,1),take.lens,take.shift)
        obj['first_frame']=first
        obj['last_frame']=first+TAKE-1
        obj['lighting']=take.light
        obj['slug']=take.slug
        obj.data.dof.focus_distance=take.focus
        obj.data.dof.aperture_fstop=8.
        obj.data.display_size=.562 if take.focus<40 else 1.75
        marker=scene.timeline_markers.new(title,frame=first)
        marker.camera=obj
        prev=None
        for step in range(TAKE):
            set_pose(obj,*pose_at(take,step+1))
            if prev is not None and obj.rotation_quaternion.dot(prev)<0:
                obj.rotation_quaternion.negate()
            prev=obj.rotation_quaternion.copy()
            for name in ('location','rotation_quaternion'):
                obj.keyframe_insert(data_path=name,frame=first+step)
        action=obj.animation_data.action
        action.name=title
        for layer in action.layers:
            for strip in layer.strips:
                bag=strip.channelbag(obj.animation_data.action_slot)
                if not bag:continue
                for curve in bag.fcurves:
                    for key in curve.keyframe_points:key.interpolation='LINEAR'
        if not i:scene.camera=obj
    scene.frame_set(1)
