"""Optional single-take daytime flight. This camera has no timeline cuts."""
import bpy
import numpy as np
from scipy.interpolate import CubicSpline

from cinema import camera,set_pose
from schedule import TAKE,DAY_END

NAME='Flight · 从南门到标志塔 | south-to-tower'
FIRST=TAKE+1
END=DAY_END
# Outer Yungu approach, central steps, a high turn above the loop and an
# oblique view of the north court. All points are in local metres.
KEYS=[
    (0.,(-44.,-644.,126.),(-11.,-396.,-8.)),
    (.174,(-73.,-494.,124.),(-12.,-257.,-1.)),
    (.355,(-91.,-328.,146.),(-17.,-113.,6.)),
    (.497,(-60.,-206.,143.),(6.,-13.,11.)),
    (.629,(-12.,-106.,124.),(27.,72.,12.5)),
    (.746,(52.,-26.,102.),(5.,144.,28.)),
    (.873,(122.,44.,84.),(-39.,187.,46.)),
    (1.,(174.,114.,59.),(-71.,198.,44.))
]


def activate(scene):
    for marker in list(scene.timeline_markers):
        scene.timeline_markers.remove(marker)
    scene.frame_start=FIRST
    scene.frame_end=END
    scene.camera=bpy.data.objects[NAME]
    scene.frame_set(FIRST)


def build():
    times,locations,goals=zip(*KEYS)
    path=CubicSpline(times,locations,bc_type='natural')
    look=CubicSpline(times,goals,bc_type='natural')
    flight=camera(NAME,locations[0],goals[0],27.23,.01)
    flight.data.dof.focus_distance=217.7
    flight['slug']='south-to-tower'
    flight['first_frame']=FIRST
    flight['last_frame']=END
    flight['lighting']='Day'
    previous=None
    for j,progress in enumerate(np.linspace(0.,1.,END-FIRST+1)):
        set_pose(flight,path(progress),look(progress))
        if previous is not None and flight.rotation_quaternion.dot(previous)<0:
            flight.rotation_quaternion.negate()
        previous=flight.rotation_quaternion.copy()
        for key in ('location','rotation_quaternion'):
            flight.keyframe_insert(data_path=key,frame=j+FIRST)
    action=flight.animation_data.action
    action.name=NAME
    for layer in action.layers:
        for strip in layer.strips:
            bag=strip.channelbag(flight.animation_data.action_slot)
            if not bag:continue
            for channel in bag.fcurves:
                for p in channel.keyframe_points:p.interpolation='LINEAR'
