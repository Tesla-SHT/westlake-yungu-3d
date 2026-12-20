"""Exterior street scale, path lights and furniture. Placement is an art pass."""
from collections import defaultdict
from math import cos, sin, atan2, pi, hypot
from random import Random

import numpy as np
import shapely
from shapely import Point,LineString,box
from scipy.spatial import cKDTree

from meshkit import Batch, WEB, TAU, polar
from siteplan import (CORE_LAWNS,AXIS,START,END,BRIDGE_DECK,FOOTPRINT,CHANNEL,
                      STREET,CAMPUS,WALKS,WALK,ROADS,SPORT_AREAS,PLANTABLE,
                      MEDIAN,merge,circle,curves,area_list)
from surfaces import surface
from cinema import practical
from ground import grade, path_drop, TRACKS, TERRACE, BANK_EDGE, RED_PATH_IDS,DRIVABLE
from facade import Elevation
from scatter import register, scatter, flush
from lettering import sign
import planting

LIGHTS='33 · Luminaires | 庭院灯'
FURNITURE='34 · Street furniture | 场地设施'
EDGES='35 · Forecourts | 街道细部'
WAYFINDING='36 · Wayfinding | 标识'
LAMP='Flared lamp | 庭院灯'
STREETLIGHT='Street light | 路灯'
BENCH='Timber bench | 木座椅'
BIN='Waste stations | 分类箱'
POST='Bollard | 防撞柱'
TRAIL='Marker | 地灯'
GRATE='Gully | 雨箅'
SIGN='Information post | 导向柱'
POSITIONS=defaultdict(list)


def prototype(name,make):
    def construct(fast):
        b=Batch()
        make(b,fast)
        return b.mesh(name+(' · preview' if fast else ' · full'))
    low=construct(True)
    register(name,low if WEB else construct(False),low)


def cone_lamp(b,fast):
    # The top is a shallow white bell with a little overhanging disc, as seen
    # at the edge of the grass on the inner side of the Academic Loop.
    n=8 if fast else 24
    b.post('flashing',0,0,.0,3.018,.043,n,.033)
    b.post('edge',0,0,0,.183,.081,n,.074)
    b.post('flashing',0,0,2.947,3.037,.059,n,.069)
    b.post('gardenLED',0,0,3.037,3.389,.047,n,.213)
    b.post('ivory',0,0,3.382,3.435,.287,n,.275)
    b.post('flashing',0,0,3.435,3.483,.274,n,.068)
    if fast:return
    for a in np.linspace(0,TAU,4,endpoint=False):
        b.tube('aluminium',(.068*cos(a),.068*sin(a),3.01),
               (.234*cos(a),.234*sin(a),3.384),.007,6)
    b.annulus('edge',(0,0),.245,.286,3.406,3.429,n=24)
    for j in range(4):
        x,y,_=polar((0,0),.083,j*pi/2,0)
        b.post('slate',x,y,.025,.072,.015,6)


def roadway_lamp(b,fast):
    n=7 if fast else 17
    b.post('pearl',0,0,.11,7.135,.089,n,.052)
    b.post('charcoal',0,0,.0,.71,.151,n,.126)
    b.post('flashing',0,0,.693,.778,.135,n,.096)
    b.box('pearl',1.027,0,7.15,2.149,.112,.111)
    b.box('edge',1.949,0,7.16,.878,.347,.127)
    b.box('streetLED',1.943,0,7.089,.772,.278,.041)
    if fast:return
    b.tube('pearl',(.0,0,6.48),(1.4,0,7.128),.027,8)
    b.box('navy',.092,0,2.209,.017,.106,.288)
    for i in range(7):
        b.box('flashing',1.66+.086*i,0,7.241,.029,.31,.046)
    for j in range(4):
        x,y,_=polar((0,0),.052,j*pi/2,0)
        b.post('slate',x,y,.051,.078,.029,6)


def bench(b,fast):
    if fast:
        b.box('oak',0,0,.482,1.987,.559,.096)
        b.box('wood',0,.218,.731,1.97,.102,.393)
    else:
        for y in np.linspace(-.236,.234,6):
            b.box('teak',0,y,.468,1.967,.086,.063)
            for x in (-.702,.702):
                b.post('edge',x,y,.499,.502,.009,7)
        for h in (.59,.714,.838):
            b.box('teak',0,.203+(h-.58)*.182,h,1.982,.062,.108)
    for x in (-.71,.71):
        b.box('edge',x,0,.404,.087,.572,.068)
        b.box('edge',x,-.188,.215,.073,.084,.412)
        b.box('edge',x,.175,.215,.073,.084,.412)
        b.box('charcoal',x,0,.025,.121,.535,.061)
        b.tube('edge',(x,.235,.397),(x,.323,.882),.037,6)
        if not fast:
            b.tube('edge',(x,-.168,.45),(x,-.165,.685),.021,7)
            b.tube('edge',(x,-.185,.685),(x,.197,.685),.021,7)


def bin_pair(b,fast):
    b.box('charcoal',0,0,.54,.834,.433,1.041)
    b.box('aluminium',0,0,1.088,.918,.515,.052)
    for s in [-1,1]:
        x=.208*s
        b.box('dark',x,-.222,.885,.316,.021,.141)
        b.box('slate',x,-.222,.404,.393,.016,.658)
        b.box('lineblue' if s>0 else 'jade',x,-.241,.722,.349,.019,.093)
        if fast:continue
        for dx in np.linspace(-.157,.157,7):
            b.box('teak',x+dx,-.246,.381,.044,.023,.563)


def bollard(b,fast):
    n=6 if fast else 15
    b.post('edge',0,0,0,.698,.069,n,.062)
    b.post('aluminium',0,0,.701,.747,.064,n,.047)
    b.post('yellow',0,0,.562,.613,.069,n)
    b.post('aluminium',0,0,.01,.051,.104,n)


def marker(b,fast):
    n=6 if fast else 12
    b.post('charcoal',0,0,0,.366,.077,n)
    b.post('gardenLED',0,0,.365,.448,.07,n)
    b.post('edge',0,0,.447,.491,.08,n,.067)


def grate(b,fast):
    b.box('rubber',0,0,-.017,.628,.313,.037)
    if fast:return
    for y in (-.147,.147):
        b.box('edge',0,y,.003,.63,.022,.006)
    for x in np.linspace(-.307,.307,17):
        b.box('gully',x,0,.006,.027,.264,.009)


def signpost(b,fast):
    b.box('aluminium',0,0,1.28,.096,.095,2.56)
    b.box('navy',0,0,2.205,1.07,.11,.653)
    b.box('collegeGold',0,0,2.563,1.072,.116,.068)
    if fast:return
    for sign_,z in [(-1,2.351),(1,2.17),(1,1.988)]:
        b.box('white',0,-.061,z,.579,.016,.023)
        x=sign_*.421
        b.box('white',x,-.06,z,.132,.013,.016)
        for s in [-1,1]:
            b.tube('white',(x+sign_*.063,-.069,z),
                   (x+sign_*.03,-.069,z+.034*s),.009,5)


def models():
    surface('teak','986446',.64,.026,coat=.193)
    surface('gully','596269',.47,.56)
    surface('gardenLED','e3e5df',.36,.097,('ffe2b3',.045,8.17))
    surface('streetLED','efeddd',.3,.21,('ffe5bf',.04,8.38))
    for label,fn in [(LAMP,cone_lamp),(BENCH,bench),(STREETLIGHT,roadway_lamp),
        (BIN,bin_pair),(POST,bollard),(TRAIL,marker),(GRATE,grate),(SIGN,signpost)]:
        if WEB and label in [GRATE,BIN,TRAIL,SIGN]:continue
        prototype(label,fn)


def instance(key,group,x,y,z,angle=0.):
    if WEB and key in [GRATE,BIN,TRAIL,SIGN]:return
    POSITIONS[key].append((x,y,z))
    scatter(key,group,(x,y,z),angle)


def close(point,distance,items):
    x,y=point
    return any((x-u)**2+(y-v)**2<distance**2 for key in items for u,v,_ in POSITIONS[key])


def frame(line,t):
    p=line.interpolate(t)
    q=line.interpolate(min(t+.275,line.length))
    r=line.interpolate(max(0,t-.275))
    return p.x,p.y,atan2(q.y-r.y,q.x-r.x)


def garden_lighting(trees):
    inner=CORE_LAWNS.buffer(-.273,quad_segs=4)
    shapely.prepare(inner)
    for j,angle in enumerate(np.linspace(END+.008,TAU+END+.008,42,endpoint=False)):
        for change in (0,.011,-.011,.02,-.02,.031,-.031,.04):
            x,y,z=polar((0,0),108.841,angle+change,.115)
            if not shapely.contains_xy(inner,x,y) or trees.query([x,y])[0]<2.35:continue
            instance(LAMP,LIGHTS,x,y,z)
            practical('Garden · walk',(x,y,3.163),126,(1.,.733,.402),.387)
            practical('Garden · light pool',(x,y,2.945),77,(1.,.664,.343),area=(.44,.44))
            break
    # Low path lights finish in the turf, leaving the paved radius unobstructed.
    for g in area_list(CORE_LAWNS):
        edge=g.buffer(-.466)
        if edge.is_empty:continue
        for boundary in curves(edge.boundary):
            for d in np.arange(6.,boundary.length,17.57):
                x,y,a=frame(boundary,d)
                if hypot(x,y)>98 or trees.query([x,y])[0]<1.48:continue
                if close((x,y),9.,[TRAIL,LAMP]):continue
                instance(TRAIL,LIGHTS,x,y,.115,a)
                practical('Garden · marker',(x+.119*cos(a),y+.119*sin(a),.519),
                          38.6,(1.,.744,.288),.153)
                xx=x+.646*cos(a+.5*pi)
                yy=y+.646*sin(a+.5*pi)
                practical('Garden · bollard spill',(xx,yy,1.17),12.9,
                          (1.,.669,.255),area=(1.,1.))
    for y in np.arange(-463.,-421.,10.04):
        for sign_ in (-1,1):
            x=AXIS+sign_*16.6
            instance(LAMP,LIGHTS,x,y,.086)
            practical('Garden · axis',(x,y,3.277),56,(1.,.73,.48),.312)


def avenue_lighting(trees):
    rng=Random(773)
    outside=CAMPUS.buffer(5.)
    avoid=merge([FOOTPRINT.buffer(2.58),STREET.buffer(.412),BRIDGE_DECK.buffer(1.02),CHANNEL.buffer(1.09),
        TRACKS.buffer(.354),WALK.buffer(.148),TERRACE,SPORT_AREAS.buffer(1.047),circle(0.,0.,113.6),
        box(-21.,-526.,10.,-445.),box(-21.,252.,8.,526.)])
    for g in (outside,avoid):shapely.prepare(g)
    for wid,(line,width) in ROADS.items():
        boulevard=wid in (519457903,587823713,1569376491,1569376492,1569376494)
        if line.length<14.3 or width<5.:continue
        direction=rng.choice([-1,1])
        for j,d in enumerate(np.arange(10.,line.length-5.1,33.2 if boulevard else 26.7)):
            sx,sy,a=frame(line,d)
            side=(1 if wid in [519457903,1569376494] else -1) if boulevard else direction*(-1)**j
            arm=a+pi*side/2
            x=sx-(width*.5+1.14)*cos(arm)
            y=sy-(width*.5+1.14)*sin(arm)
            if not (shapely.contains_xy(outside,x,y) or boulevard and abs(x)<712):continue
            if shapely.contains_xy(avoid,x,y) or trees.query([x,y])[0]<1.78:continue
            if close((x,y),12.2,[STREETLIGHT,LAMP]):continue
            if boulevard and (y<-557 or -43<x<34):continue
            z=.078-path_drop(x,y)
            instance(STREETLIGHT,LIGHTS,x,y,z,arm)
            if not WEB and (j%2==0 or abs(x)<155 or boulevard):
                practical('Avenue · pole',(x+1.91*cos(arm),y+1.91*sin(arm),z+6.98),
                          379,(1.,.676,.338),1.04,area=(.732,.49))
        if WEB:continue
        for d in np.arange(6.,line.length-3.,19.5):
            x0,y0,a=frame(line,d)
            if not shapely.contains_xy(outside,x0,y0):continue
            for side in (-1,1):
                x=x0-sin(a)*(width*.5-.294)*side
                y=y0+cos(a)*(width*.5-.294)*side
                if DRIVABLE.covers(Point(x,y)) and not close((x,y),5.,[GRATE]):
                    instance(GRATE,EDGES,x,y,.043,a)
    if WEB:return
    grow=PLANTABLE.buffer(-.171,quad_segs=3)
    shapely.prepare(grow)
    for key,(line,width) in WALKS.items():
        red=key in RED_PATH_IDS
        span=23.88 if red else 21.64
        for j,d in enumerate(np.arange(5.64,line.length-3.56,span)):
            x,y,a=frame(line,d)
            side=rng.choice([-1,1])
            for s in [side,-side]:
                w=(2.38 if red else width*.5+.877)*s
                xx=x-w*sin(a)
                yy=y+w*cos(a)
                if not shapely.contains_xy(grow,xx,yy) or shapely.contains_xy(avoid,xx,yy):continue
                if trees.query([xx,yy])[0]<1.549 or close((xx,yy),8.67,[LAMP,STREETLIGHT]):continue
                if j%3==2 and trees.query([xx,yy])[0]>2.2:
                    instance(BENCH,FURNITURE,xx,yy,grade(xx,yy),a if s>0 else a+pi)
                else:
                    instance(LAMP,LIGHTS,xx,yy,grade(xx,yy))
                break


def focal_points(trees):
    # A quiet strip along the glass. No furniture is scattered across entrances.
    for j,a in enumerate(np.linspace(START+.127,END-.09,17)):
        x,y,_=polar((0.,0.),120.36,a,0)
        if j%3!=1:
            instance(BENCH,FURNITURE,x,y,.085,a-pi*.5)
        if j%2==0:
            dx,dy,_=polar((0.,0.),120.58,a+.021,0)
            instance(BIN,FURNITURE,dx,dy,.085,a-.5*pi)
    for a in (.19,.97,1.93,2.52,3.09,3.62,4.41,5.39):
        x,y,_=polar((0.,0.),43.5,a,0)
        x+=54.608
        y+=23.55
        if CORE_LAWNS.covers(Point(x,y)):continue
        if not WEB:instance(BIN,FURNITURE,x,y,.083,a+.5*pi)
    for x in (-65.3,54.48):
        for y in (-393.3,-381.81,-364.23,-353.51):
            angle=pi/2 if x<0 else -pi/2
            if not STREET.buffer(.382).contains(Point(x,y)):
                instance(BENCH,FURNITURE,x,y,.09,angle)
    for x,y,rot in [(-40.,-404.,0),(29.,-404.,0),(-40.,-349.,pi),(29.,-349.,pi),
                    (-117.,137.,pi),(-60.,138.,pi),(39.,138.,pi),(98.,126.,pi),
                    (-148.,252.,0),(-18.,244.,pi),(12.,244.,pi),
                    (349.,-92.,0),(-88.,-417.,0),(504.,-60.,1.57)]:
        if trees.query([x,y])[0]<1.28 or STREET.contains(Point(x,y)):continue
        instance(SIGN,WAYFINDING,x,y,.084,rot)
    for y,span,gap in [(-493.67,14.37,33.07),(-482.01,23.91,33.16),(-462.7,11.1,24.36),
                      (495.79,6.2,13.01)]:
        for side in (-1,1):
            for x in np.arange(span,gap,1.613):
                xx=AXIS+x*side
                if STREET.contains(Point(xx,y)) or FOOTPRINT.buffer(.495).contains(Point(xx,y)):continue
                instance(POST,EDGES,xx,y,.088)
    for y in [376.96,387.,412.,437.,462.,476.95]:
        for x in (-30.7,-16.3,5.13,19.15):
            instance(LAMP,LIGHTS,x,y,.078)
    for y in [380.1,404.2,432.,457.,468.4]:
        for x in (-30.5,19.25):
            instance(BENCH,FURNITURE,x,y,.08,pi/2 if x<0 else -pi/2)


def fence(b,p,q,h=1.682):
    e=Elevation(b,p,q)
    count=max(1,round(e.length/2.69))
    w=e.length/count
    e.strip('slate',0,.161,.297,.239)
    e.strip('edge',0,h+.014,.087,.064)
    e.strip('charcoal',0,.46,.057,.045)
    if not WEB:e.strip('charcoal',0,h-.213,.059,.042)
    for i in range(count+1):
        x=i*w
        e.bar('edge',x,0,h*.526,.084,.094,h*1.049)
        e.bar('flashing',x,0,h+.057,.122,.123,.071)
        if i==count:continue
        size=6 if WEB else max(8,round(w/.158))
        for j in range(1,size):
            e.bar('charcoal',x+w*j/size,0,(h+.365)*.5,.024,.036,h-.281)


def boundary():
    b=Batch()
    for x1,x2 in [(-163.73,-90.49),(-80.01,-27.65),(16.38,90.41),(107.1,204.2)]:
        fence(b,(x1,-480.16),(x2,-480.16),1.77)
    for side in (-1,1):
        fence(b,(AXIS+side*37.28,515.94),(AXIS+side*111.5,515.94),1.78)
        fence(b,(AXIS+side*21.15,514.72),(AXIS+side*31.55,514.72),1.994)
    for lo,hi in [(103.,197.),(208.,339.),(349.,393.)]:
        fence(b,(519.95,lo),(519.95,hi),1.973)
    b.emit('Garden fencing | 校前与东侧栏杆',EDGES)
    if WEB:return
    for side in (-1,1):
        for x in np.arange(15.4,28.88,1.667):
            u=AXIS+side*x
            b.post('charcoal',u,-463.621,.088,.727,.066,10)
            b.post('yellow',u,-463.621,.623,.688,.068,10)
            b.post('aluminium',u,-463.621,.717,.781,.069,10)
    # A narrow metal drainage slot along each side of the portal plaza.
    for y in [-481.64,-470.23,-512.81]:
        b.box('gully',AXIS,y,.098,48.28,.133,.019)
        for x in np.arange(AXIS-24.,AXIS+24.,.261):
            b.box('rubber',x,y,.108,.146,.061,.003)
    for x in (AXIS-20.85,AXIS+20.85):
        b.box('gully',x,-500.71,.097,.057,37.481,.012)
    b.emit('Drainage and edge posts | 铺地收边',EDGES)


def arrow(b,x,y,a,turn=False):
    e=Elevation(b,(x,y),(x+cos(a),y+sin(a)))
    points=[(-2.54,-.09),(.691,-.09),(.51,-.405),(2.01,0),
            (.51,.405),(.691,.09),(-2.54,.09)]
    b.face('paint',[e.at(u,v,.061) for u,v in points[::-1]])
    if turn:
        for p,q in [((-.99,0),(-.4,.764)),((-.4,.764),(.1,1.154))]:
            b.line('paint',e.at(*p,0),e.at(*q,0),.063,.179,.008)
        b.face('paint',[e.at(u,v,.068) for u,v in [(-.445,1.23),(.78,1.296),(-.184,.721)]])


def road_paint():
    if WEB:return
    b=Batch()
    for x in (-148.,-55.13,-27.24,68.3,78.45,161.13):
        for j in (-1,0,1):
            y=-526.7+.03155*x+3.44*j
            if DRIVABLE.contains(Point(x,y)):arrow(b,x,y,pi+.03155,turn=j==1 and x>53.)
    for x in (-160.,-70.41,-39.1,21.,33.41,93.44):
        for j in (-1,0,1):
            y=-540.8+.03155*x+3.43*j
            if DRIVABLE.contains(Point(x,y)):arrow(b,x,y,.03155,turn=j==-1 and x<42.)
    for x,y in [(-66.,-486.8),(49.3,-486.8),(90.,-486.8),(415.3,-106.9),(452.,-106.9)]:
        arrow(b,x,y-1.61,0)
        arrow(b,x,y+1.61,pi)
    for x,y in [(-83.,-513.),(93.,-480.),(393.,-131.)]:
        for k in (-1,1):
            xx=x+k*1.55
            if DRIVABLE.covers(Point(xx,y)):
                arrow(b,xx,y,pi/2 if k==1 else -pi/2)
    for x,y,w in [(55.68,-525.01,9.46),(-90.,-529.,9.44),(42.25,-539.6,9.7),
                  (408.,-107.,5.39),(373.,-22.,5.6)]:
        if DRIVABLE.covers(Point(x,y)):
            b.box('paint',x,y,.066,.328,w,.007,.031)
    b.emit('Lane arrows | 标线与指向箭头',EDGES)


def build():
    models()
    trees=cKDTree([(x,y) for x,y,*_ in planting.LOCATIONS])
    garden_lighting(trees)
    avenue_lighting(trees)
    focal_points(trees)
    boundary()
    road_paint()
    flush()
    print('Public furniture', {key:len(points) for key,points in POSITIONS.items()})
