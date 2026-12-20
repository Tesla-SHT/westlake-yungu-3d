"""Optional motion layer. Population and traffic are illustrative, not observations."""
from collections import defaultdict
from math import cos,sin,atan2,pi,hypot
from random import Random
from pathlib import Path
import os

import bpy
from mathutils import Vector
import numpy as np
import shapely
from shapely import Point, LineString, box
from scipy.spatial import cKDTree
from scipy.interpolate import CubicSpline

from meshkit import ASSETS, WEB, Batch, GROUPS, TAU, collection, link_mesh, polar
from siteplan import (ROADS, WALKS, STREET, FLOW, START, END, AXIS, BRIDGES, CAMPUS,
                      FOOTPRINT, CHANNEL, CORE_LAWNS, PLAZA, WALK_REGION, merge, WAYS)
from ground import path_drop, TRACKS, TERRACE
from schedule import LAST as FILM_END, PATH_FRAMES as LAST
from surfaces import node, rgb, daylight_keys
from prepare_motion import STRIDES, CARS, BIKES
from scatter import register,scatter,flush
import planting

CAST='40 · People & traffic | 人与车 · 可整组关闭'
WALK='41 · Walking | 步行'
STAND='42 · Standing | 停留'
RUN='43 · Athletics | 跑步'
RACK='44 · Bikes | 非机动车'
STILL='45 · Parking | 停车'
ROAD='46 · Traffic | 车流'
ASSET={}
VARIANTS={}
ROOTS=[]
TIMES=np.r_[np.arange(1,LAST,6),LAST].astype(int)
HUES=[(.5,.96,1.),(.548,.91,1.06),(.517,.44,.72),(.863,.468,1.091),
      (.67,.47,.82),(.38,.6,1.22),(.17,.77,1.26),(.578,.24,.63),(.938,.51,.916)]


def layers():
    root=collection(CAST)
    for key in [WALK,STAND,RUN,RACK,STILL,ROAD]:
        sub=bpy.data.collections.new(key)
        root.children.link(sub)
        GROUPS[key]=sub


def channels(target):
    # Since Blender 4.4, key data and an object may occupy separate slots in
    # the same action. Never modify a neighbouring slot's interpolation.
    data=target.animation_data
    for layer in data.action.layers:
        for strip in layer.strips:
            bag=strip.channelbag(data.action_slot)
            if bag:
                yield from bag.fcurves


def progress_curve(target,cyclic=False):
    for f in channels(target):
        for pt in f.keyframe_points:
            pt.interpolation='LINEAR'
        if cyclic:f.modifiers.new('CYCLES')


def tint(mat,kind):
    tree=mat.node_tree
    bs=next((n for n in tree.nodes if n.type=='BSDF_PRINCIPLED'),None)
    if not bs:return
    input_=bs.inputs['Base Color']
    if not input_.is_linked:return
    tex=input_.links[0].from_socket
    x,y=bs.location
    info=node(tree,'ShaderNodeObjectInfo',x-974,y+492,'Wardrobe')
    separate=node(tree,'ShaderNodeSeparateXYZ',x-697,y+462,'Hue, saturation, gain')
    adjust=node(tree,'ShaderNodeHueSaturation',x-292,y+484,'Property colour')
    tree.links.new(info.outputs['Color'],separate.inputs[0])
    for j,label in enumerate(['Hue','Saturation','Value']):
        tree.links.new(separate.outputs[j],adjust.inputs[label])
    tree.links.new(tex,adjust.inputs['Color'])
    if kind=='actor':
        mask=node(tree,'ShaderNodeAttribute',x-676,y+751,'Fabric mask')
        mask.attribute_name='fabric_tint'
        tree.links.new(mask.outputs['Fac'],adjust.inputs['Fac'])
    tree.links.new(adjust.outputs[0],input_)


def read_catalogue():
    for key in [*STRIDES, *CARS, *BIKES]:
        with bpy.data.libraries.load(str(ASSETS/'life'/(key+'.blend')),link=False) as (src,dst):
            dst.meshes=src.meshes
        seen=set()
        for me in dst.meshes:
            me.use_fake_user=False
            label=me.get('action_name',me.get('component'))
            ASSET[key,label]=me
            for mat in me.materials:
                if mat is None or mat in seen:continue
                seen.add(mat)
                tag=mat.name.split(' · ')[-1]
                if key in STRIDES:
                    tint(mat,'actor')
                elif key in BIKES and 'body' in tag:
                    tint(mat,'bike')
                elif key in CARS and tag in ['paint','paint_body']:
                    tree=mat.node_tree
                    bs=next((n for n in tree.nodes if n.type=='BSDF_PRINCIPLED'),None)
                    if not bs:continue
                    info=node(tree,'ShaderNodeObjectInfo',bs.location.x-326,bs.location.y+495,'Paint colour')
                    tree.links.new(info.outputs['Color'],bs.inputs['Base Color'])
                    bs.inputs['Coat Weight'].default_value=.387
                    bs.inputs['Coat Roughness'].default_value=.167
                elif key in CARS and any(w in tag for w in ['projector','lamp_red','light_front','light_rear']):
                    tree=mat.node_tree
                    bs=next((n for n in tree.nodes if n.type=='BSDF_PRINCIPLED'),None)
                    if not bs:continue
                    front=('front' in tag or 'projector' in tag)
                    bs.inputs['Emission Color'].default_value=rgb('f3f4ed' if front else 'e31c09')
                    daylight_keys(bs.inputs['Emission Strength'],.023,2.6 if front else .77)


def cycle(model,method,variant):
    key=(model,method,variant)
    if key in VARIANTS:return VARIANTS[key]
    prototype=ASSET[model,method]
    me=prototype if variant==0 else prototype.copy()
    keys=me.shape_keys
    if keys.animation_data:
        keys.animation_data_clear()
    duration=me['cycle_frames']*(1.0,.939,1.086)[variant]
    offset=(.173,.661,.413)[variant]*duration
    for t,value in [(-offset,.0),(duration-offset,keys.key_blocks[-1].frame)]:
        keys.eval_time=value
        keys.keyframe_insert(data_path='eval_time',frame=t)
    keys.animation_data.action.name=f'{model} · {method} {variant+1}'
    progress_curve(keys,True)
    VARIANTS[key]=(me,me['stride_m']*24/duration)
    return VARIANTS[key]


def walker(rng,group=WALK,model=None,method='walk',scale=None,variant=None):
    if not model:
        if group==STAND:
            model='casual-walker'
            method=rng.choice(['idle','look_around'])
        elif group==RUN:
            model=rng.choice(['man-in-t-shirt','female-athlete'])
            method='run'
        else:
            model=rng.choices(list(STRIDES)[:-1],[4,3,3,1,1,3])[0]
            # Keep the two people sharing a lane visually distinct.
            partners={19:'business-woman',30:'teacher'}
            if len(ROOTS) in partners:
                model=partners[len(ROOTS)]
    if variant is None:variant=rng.randrange(2)
    if scale is None:scale=rng.uniform(.943,1.034)
    data,speed=cycle(model,method,variant)
    ob=link_mesh(data,f'{method.capitalize()} · {model}',group,scale=(scale,)*3)
    ob.color=(*rng.choice(HUES),1.)
    ob['movement']=method
    ob['speed_mps']=speed*scale
    ob['asset_id']=model
    ROOTS.append(ob)
    return ob,speed*scale


def animate(ob,track):
    angles=np.unwrap([a for x,y,z,a in track])
    ob.rotation_mode='XYZ'
    for start in range(0,FILM_END,LAST):
        # A cut at the start of golden hour resets route positions. No object
        # jumps in the middle of any of the twelve continuous shots.
        for f,p,a in zip(TIMES,track,angles):
            ob.location=p[:3]
            ob.rotation_euler[2]=a+pi*.5
            ob.keyframe_insert(data_path='location',frame=float(start+f))
            ob.keyframe_insert(data_path='rotation_euler',index=2,frame=float(start+f))
    ob.animation_data.action.name=ob.name+' · path'
    progress_curve(ob)


def curve_samples(line,smooth):
    coords=np.asarray(line.coords)[:,:2]
    keep=np.r_[True,np.linalg.norm(np.diff(coords,axis=0),axis=1)>.01]
    coords=coords[keep]
    s=np.r_[0.,np.cumsum(np.linalg.norm(np.diff(coords,axis=0),axis=1))]
    spline=CubicSpline(s,coords,bc_type='natural')
    if smooth:
        return spline,s[-1]
    # Resample long, near-collinear boulevard sections so a short turn at an
    # intersection cannot pull the road spline into the opposite carriageway.
    dense=np.arange(0.,s[-1]-.01,2.73)
    dense=np.r_[dense,s[-1]]
    p=np.stack([np.interp(dense,s,coords[:,axis]) for axis in (0,1)],axis=1)
    return CubicSpline(dense,p,bc_type='natural'),dense[-1]


def travel(line,distance,lane,z,start=None,backwards=False):
    route,L=curve_samples(line,line.length<1200)
    if start is None:start=(L-distance)/2
    if start<0 or start+distance>L+.03:
        raise ValueError((str(line)[:106],start,distance,L))
    d=start+distance*(TIMES-1)/(LAST-1)
    if backwards:d=d[::-1]
    xy=route(d)
    tan=route(d,1)
    angles=np.arctan2(tan[:,1],tan[:,0])+int(backwards)*pi
    xy+=lane*np.stack((-np.sin(angles),np.cos(angles)),axis=1)
    zs=[z(t,x,y) if callable(z) else z for t,(x,y) in zip(d,xy)]
    return [(*p,h,a) for p,h,a in zip(xy,zs,angles)]


def pedestrian(rng,line,level,lateral=.0,backwards=False,location=.5,group=WALK,**kw):
    ob,v=walker(rng,group=group,**kw)
    distance=v*(LAST-1)/24.
    if distance>line.length-.33:
        factor=(line.length-.36)/distance
        if factor<.84:raise ValueError(f'Path too short · {ob.name}, {factor}')
        ob.scale*=factor
        ob['speed_mps']*=factor
        distance*=factor
    start=(line.length-distance)*location
    track=travel(line,distance,lateral,level,start,backwards)
    animate(ob,track)
    return ob


def people():
    rng=Random(5713)
    # Segregate opposing streams into two lanes. The annular path has no ends
    # close to the motion extents. Brushes, benches and lamps occupy the edges.
    mid_time=(TIMES-(1.+LAST)*.5)/24
    for direction in [-1,1]:
        for j,angle in enumerate(np.linspace(START+.318,END-.319,13)):
            angle+=rng.uniform(-.055,.055)
            r=(112.19 if direction<0 else 116.61)+rng.uniform(-.381,.532)
            for step in range(2 if j in (2,8,11) else 1):
                ob,v=walker(rng)
                radius=r+step*1.26
                arc=angle+(mid_time*v*direction+step*.13)/radius
                track=[(*polar((0,0),radius,a,.084),a+pi/2*direction) for a in arc]
                animate(ob,track)
    for j,wid in enumerate([1392538198,1392538202,1392538203,1392538182,1392538183,1392538186]):
        pedestrian(rng,FLOW[wid],.083,lateral=.206,backwards=bool(j%2) and wid!=1392538186,location=rng.uniform(.16,.86))
    for j,wid in enumerate(['East · Y1','East · Y2','North · 17']):
        line,width=BRIDGES[wid]
        L=line.length
        def deck(t,x,y):
            if wid.startswith('East'):return .11+1.62*sin(pi*max(0.,(t-46)/(L-46)))**2
            return .11+1.18*sin(pi*t/L)**2
        for k in range(6 if j==2 else 4):
            pedestrian(rng,line,deck,lateral=-(4.53+2.81*(k%2) if j==2 else .683+.87*(k%2)),
                       backwards=k%3==0,location=(k+.4)/(6 if j==2 else 4))
    # South and north forecourts, the approach to the hall, and E13.
    for a,b in [((-16.43,-482.),(-16.6,-412.9)),((4.28,-483.),(4.5,-413.)),
                ((6.7,-416.21),(6.84,-483.)),((-19.3,-426.),(-19.3,-496.)),
                ((-57.,-379.97),(50.19,-379.97)),((37.,-378.72),(-57.,-378.72)),
                ((-52.,-377.25),(51.1,-377.85)),((-61.3,-406.),(-61.7,-337.)),
                ((-78.79,-417.),(-78.69,-350.)),((49.,-347.37),(49.,-412.)),
                ((-17.51,382.),(-17.51,470.)),((6.23,466.),(6.63,384.5)),
                ((-15.21,468.4),(-15.21,400.)),((4.13,384.),(4.1,456.)),
                ((22.,167.61),(22.,237.73)),((18.88,231.21),(18.88,163.32))]:
        pedestrian(rng,LineString([a,b]),.092,location=rng.uniform(.15,.91))
    for wid in [1467716362,1467716364,1087634249,1467716341,1467716361,'Garden 0','Garden 2']:
        line,w=WALKS[wid]
        for k in range(3 if line.length>237 else 1):
            def ground(t,x,y):
                if TRACKS.contains(Point(x,y)):return .111-path_drop(x,y)
                return .083-path_drop(x,y)
            pedestrian(rng,line,ground,lateral=.271 if wid==1467716341 else -.469,backwards=bool(k%2),location=(k+.41)/(3 if line.length>237 else 1))
    # Pace calculated from the contact part of each baked running cycle.
    for j in range(5):
        radius=34.286+1.035*j
        track=box(455.2-.003,-241.787,455.2+.003,-149.23).buffer(radius,quad_segs=52)
        pedestrian(rng,LineString(track.exterior.coords),.152,group=RUN,location=(j+.57)/5)
    for x,y,a,z in [(-14.6,-472.,1.7,.093),(2.96,-469.,3.18,.093),(-29.,-353.,-.3,.09),
        (-92.,148.,.7,.09),(-58.4,187.77,.01,5.881),(-55.,189.63,-.22,5.829),
        (-50.,184.87,2.13,5.839),(-55.61,183.35,1.9,5.842),(-135.,-248.32,.79,.081),
        (-76.,68.,2.547,.09),(-12.,277.,1.52,.483),(401.,159.,-.03,.142),
        (416.,164.,3.524,.144)]:
        ob,v=walker(rng,STAND)
        ob.location=(x,y,z)
        ob.rotation_euler[2]=a+pi*.5


def cycle_parking():
    rng=Random(7086)
    # Separate racks, thin enough to let grass, wheels and pavement show through.
    b=Batch()
    avoid=merge([FOOTPRINT.buffer(.318),STREET.buffer(.11),CHANNEL.buffer(1.36),TERRACE,
                 box(-132.,150.,-31.,173.12)])
    shapely.prepare(avoid)
    trees=cKDTree([(x,y) for x,y,*_ in planting.LOCATIONS])
    bays=[
        (400.81,155.63,18,.0),(399.72,152.19,19,.0),(406.32,168.06,11,.0),
        (-136.43,146.26,17,0),(-118.,146.09,19,0),(-94.,145.93,14,.0),
        (75.38,-411.13,18,.0),(-120.,-411.23,21,.0),(-80.,-401.7,14,pi*.5),
        (67.,-388.,17,pi*.5),(66.81,-361.,12,pi*.5),(-57.78,-245.73,23,0),
        (-24.,-245.69,18,0),(15.,-245.72,23,0),(108.,143.8,22,0),
        (377.66,-93.91,13,0),(454.,-92.94,19,.0),(474.28,-93.27,12,0),
        (311.89,212.77,26,pi*.5),(301.4,266.12,18,0),
        (-439.62,194.91,27,0),(-441.27,-286.6,18,0),(-427.82,-232.8,16,0)]
    parking=merge([PLAZA.buffer(.448),box(399.,148.95,422.,171.)])
    shapely.prepare(parking)
    for x,y,n,a in bays:
        for i in range(n):
            u=i*.933
            v=rng.uniform(-.132,.164)
            xx=x+cos(a)*u-sin(a)*v
            yy=y+sin(a)*u+cos(a)*v
            if shapely.contains_xy(avoid,xx,yy) or not shapely.contains_xy(parking,xx,yy):continue
            if trees.query([xx,yy])[0]<1.813:continue
            if i%3==0:
                cx,cy=xx+.282*cos(a),yy+.282*sin(a)
                for k in [-1,1]:
                    b.post('aluminium',cx-k*.376*sin(a),cy+k*.376*cos(a),.092,.812,.024,8)
                b.box('flashing',cx,cy,.812,.047,.763,.054,a)
            if rng.random()<.173:continue
            model=rng.choices(BIKES,[.4,.29,.22,.09])[0]
            lean=rng.uniform(.03,.133)
            heading=a+rng.choice((0.,0.,pi))+rng.uniform(-.132,.164)
            obj=link_mesh(ASSET[model,'body'],model,RACK,(xx,yy,.098 if model!='motor-scooter' else .115),heading)
            obj.rotation_euler[1]=lean
            obj.color=(rng.random(),rng.uniform(.256,1.0),rng.uniform(.53,1.21),1.)
    b.emit('Cycle stands | 自行车架',RACK)


COLOURS=['c6c7c8','dcdfe1','494e57','273341','d7d6c6','323233','8e999e',
         '31333a','24282b','c7cacc','363e4d','656973','7e3334','e0ddda']


def vehicle(key,tint,path=None,speed=0.,pos=None,yaw=0.):
    moving=path is not None
    group=ROAD if moving else STILL
    ob=link_mesh(ASSET[key,'body'],key,group)
    ob.color=rgb(tint)
    ob['asset_id']=key
    ob['speed_mps']=speed
    if moving:
        animate(ob,path)
    else:
        ob.location=pos
        ob.rotation_euler[2]=yaw
    for name in ['wheel_FL','wheel_FR','wheel_RL','wheel_RR']:
        data=ASSET[key,name]
        offset=tuple(data["axle_xyz_m"])
        wheel=link_mesh(data,key+' · '+name,group)
        wheel.parent=ob
        wheel.location=offset
        if moving:
            wheel.rotation_euler[0]=0
            wheel.keyframe_insert(data_path='rotation_euler',index=0,frame=1)
            wheel.rotation_euler[0]=speed*(FILM_END-1)/(offset[2]*24)
            wheel.keyframe_insert(data_path='rotation_euler',index=0,frame=FILM_END)
            progress_curve(wheel)
    return ob


def automobiles():
    rng=Random(824631)
    def route(ids):
        pts=[]
        for i in ids:
            pts.extend(ROADS[i][0].coords)
        coords=np.array(pts)
        keep=np.r_[True,np.linalg.norm(np.diff(coords,axis=0),axis=1)>.16]
        return LineString(coords[keep])
    # Lanes run in opposite directions. The traffic flow is illustrative.
    for j,way in enumerate([(519457903,1569376494),(1569376492,1569376491,587823713)]):
        line=route(way)
        for lane in (-1,0,1):
            speed=10.72+lane*1.476
            length=speed*(LAST-1)/24.
            for i in range(6):
                x=(-555.7+187.43*i+rng.uniform(-41.,41.))*(1 if j else -1)
                d=line.project(Point(x,-533.86+.032*x))
                if d+length>=line.length:continue
                path=travel(line,length,lane*3.345,.04,d)
                key=rng.choices(CARS,[42.,26.,25.,7.])[0]
                paint=rng.choice(COLOURS) if key!='delivery-van' else 'd4d4d2'
                vehicle(key,paint,path,speed)
    for x,y,a in [(-158.2,-485.,0),(-162.32,-485.,0),(70.2,-491.41,pi/2),
                   (181.2,-477.5,pi),(152.83,-477.48,pi),(-200.24,-502.4,.06),
                   (465.,-99.1,0),(-269.85,465.76,pi/2)]:
        if CHANNEL.intersects(box(x-2.,y-2.5,x+2.,y+2.5)):continue
        if FOOTPRINT.intersects(box(x-1.2,y-2.45,x+1.2,y+2.45)):continue
        road=STREET.contains(Point(x,y))
        z=.044 if road else .092 if PLAZA.covers(Point(x,y)) else .082
        if not road and not WALK_REGION.covers(Point(x,y)):continue
        vehicle(rng.choice(CARS[:3]),rng.choice(COLOURS),pos=(x,y,z),yaw=a)


def build():
    if WEB:return
    layers()
    read_catalogue()
    people()
    automobiles()
    cycle_parking()
    print('Motion assets',len(ROOTS),'people',len(VARIANTS),'shared cycles',
          len(GROUPS[RACK].objects)-1,'bikes',sum('speed_mps' in o for o in GROUPS[ROAD].objects),'moving vehicles')
