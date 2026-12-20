"""Additional set dressing for close passes in the flight edition.

Photographic estimates only. The open court and stepped roof replace a solid
envelope in this edition. Hidden original shells remain available in the file.
"""
from math import radians, atan2, sin, cos, pi, hypot, sqrt
import random

import bpy
import numpy as np
from shapely import box, Point
from scipy.spatial import cKDTree

from facade import Elevation, edges, curtain, rooftop_plant
from meshkit import Batch, MAT, TAU, polar
from siteplan import shape, merge, smooth_line, BUILDINGS, FOOTPRINT, CHANNEL, STREET
from surfaces import surface
from lettering import sign

DETAILS = '03F · Flight details | 近景细化'
PAVILION = (-244.62,425.25)
PALETTE=('leaf0','leaf1','leaf3','leaf4','leaf5','leaf6','leaf8','leaf9')


def reserve(prefix):
    objects=[o for o in bpy.data.objects if o.name.startswith(prefix)]
    assert objects, prefix
    for obj in objects:
        obj.hide_set(True)
        obj.hide_render=True
        obj['alternate']='Original envelope. Replaced for the flight edition.'


def plants(b, x0,y0,x1,y1,z,seed,*,large=False,flowers=False):
    """Rooftop beds with a stone coping and mixed evergreen plants."""
    rng=random.Random(seed)
    rect=box(x0,y0,x1,y1)
    b.slab('ivory',rect,z+.28,z-.05)
    b.slab('mulch',rect.buffer(-.12,join_style='mitre'),z+.3,z+.272)
    for _ in range(round(rect.area*.91)):
        x=rng.uniform(x0+.33,x1-.33)
        y=rng.uniform(y0+.33,y1-.33)
        radius=rng.uniform(.35,.8)
        h=rng.uniform(.22,.52)
        b.ellipsoid(rng.choice(PALETTE),(x,y,z+.35),(radius,radius*.82,h),9,5,rng.random()*pi)
        for j in range(4):
            a=rng.random()*TAU
            u,v=x+.52*radius*cos(a),y+.52*radius*sin(a)
            b.ellipsoid(rng.choice(PALETTE),(u,v,z+.35+h*.55),(radius*.51,radius*.49,h*.7),6,4,a)
            if flowers:
                for i in range(4):
                    x1_=u+rng.uniform(-.14,.14)
                    y1_=v+rng.uniform(-.14,.14)
                    b.ellipsoid(rng.choice(['pinkPetal','petal','redFloret']),
                                (x1_,y1_,z+.41+h*1.22),(.087,.069,.051),5,3)
    if large:
        for _ in range(max(1,int(rect.area/24))):
            x=rng.uniform(x0+.6,x1-.6)
            y=rng.uniform(y0+.6,y1-.6)
            h=rng.uniform(1.2,2.54)
            b.post('bark',x,y,z+.27,z+h,.078,8,.046)
            for j in range(13):
                a=j*2.395
                u,v=x+cos(a)*.58,y+sin(a)*.58
                top=z+h+rng.uniform(-.26,.42)
                b.tube('twig',(x,y,z+h*.48),(u,v,top),.036,6,.021)
                b.ellipsoid(rng.choice(PALETTE),(u,v,top),(.71,.61,.53),9,5,a)


def observatory():
    """The white perforated enclosure, base, ribs, double sliding shutter and ladder."""
    reserve('E11 · terraces and equipment')
    b=Batch()
    wid=1087909088
    z=27.86
    rooftop_plant(b,201.5,118,z,77,13,0,wid,False)
    b.box('slate',231,68,z+.52,59,22,.32,-.045)
    for u in np.linspace(-28.5,28.5,27):
        b.box('solar',231+u*cos(-.045),68+u*sin(-.045),z+.76,1.95,21.56,.137,-.045)
    for x,y,w,d in [(189,71,13,21),(179.91,93.28,14.92,22.25)]:
        b.box('turf',x,y,z+.168,w,d,.31)
        for u in np.arange(-w*.5+.3,w*.5,.93):
            if round(u/.93)%5==0:
                b.box('paving',x+u,y,z+.33,.61,d,.07)
    b.block('granite',150.48,76.,173.14,106.82,z-.051,z+.051)
    for x in np.arange(151,173.,1.5):
        b.box('joint',x,91.4,z+.052,.016,30.7,.005)
    for y in np.arange(76.2,106.75,1.5):
        b.box('joint',161.86,y,z+.052,22.57,.016,.005)
    for x,y in [(168.64,80.82),(167.81,101.2),(155.5,97.4)]:
        b.box('flashing',x,y,z+.116,.88,.88,.085)
        b.box('edge',x,y,z+.16,.811,.811,.03)
    C=(162.,87.50)
    R=4.127
    base=z+2.19
    for r,lo,hi,mat in [(4.72,.06,.25,'stone'),(R-.191,.248,2.03,'white'),
                        (R+.059,1.71,1.96,'ivory'),(R-.01,1.96,2.22,'aluminium')]:
        b.post(mat,*C,z+lo,z+hi,r,88)
    for ang in np.linspace(0,TAU,37)[:-1]:
        b.tube('seam',polar(C,R-.188,ang,z+.28),polar(C,R-.188,ang,z+1.757),.009,5)
    b.arc('white',C,R,R,base-.127,base+.008,n=116)
    for j in range(32):
        a0,a1=j*pi/64,(j+1)*pi/64
        b.arc('white',C,R*cos(a0),R*cos(a1),base+R*sin(a0),base+R*sin(a1),n=112)
    for ang in np.arange(0,TAU,pi/15):
        for a in np.arange(0,pi/2-.01,pi/40):
            p=polar(C,(R+.014)*cos(a),ang,base+(R+.014)*sin(a))
            q=polar(C,(R+.014)*cos(a+pi/40),ang,base+(R+.014)*sin(a+pi/40))
            b.tube('aluminium',p,q,.014,5,cap=False)
    def shutter(t,v,r):
        return (C[0]+v,C[1]+r*cos(t),base+r*sin(t))
    # Revolving service aperture and its raised shutter.
    for v in (-1.25,1.25):
        for t in np.linspace(.132,pi-.22,51):
            b.tube('fin',shutter(t,v,4.01),shutter(t+.056,v,4.01),.078,7,cap=False)
    for j in range(41):
        t0,t1=1.04+(pi-1.19)*j/41,1.04+(pi-1.19)*(j+1)/41
        for a,c in [(-1.26,0.),(0.,1.26)]:
            b.face('ivory',[shutter(t0,a,4.31),shutter(t0,c,4.31),shutter(t1,c,4.31),shutter(t1,a,4.31)])
        for v in (-1.26,1.26):
            b.face('pearl',[shutter(t0,v,3.86),shutter(t0,v,4.31),shutter(t1,v,4.31),shutter(t1,v,3.86)])
        if j%4==0:
            b.tube('seam',shutter(t0,-1.255,4.32),shutter(t0,1.255,4.32),.013,5)
    for t in (1.04,pi-.15):
        b.face('pearl',[shutter(t,-1.26,3.89),shutter(t,1.26,3.89),
                        shutter(t,1.26,4.32),shutter(t,-1.26,4.32)])
    for v in (-.98,-.23):
        for t in np.linspace(0,1.09,24):
            b.tube('aluminium',shutter(t,v,4.4),shutter(t+.046,v,4.4),.039,6)
        b.post('aluminium',C[0]+v,C[1]+4.4,z+.25,base+.08,.039,7)
    for t in np.arange(0,1.12,.074):
        b.tube('pearl',shutter(t,-.98,4.4),shutter(t,-.23,4.4),.024,6)
    for zz in np.arange(z+.38,base,.32):
        b.tube('pearl',(C[0]-.98,C[1]+4.4,zz),(C[0]-.23,C[1]+4.4,zz),.024,6)
    for v in (-2.,1.63):
        b.post('aluminium',C[0]+v,C[1]+2.44,base+3.21,base+4.63,.035,6)
        b.post('fin',C[0]+v,C[1]+2.94,base+3.04,base+4.63,.035,6)
        b.tube('ivory',(C[0]+v,C[1]+2.44,base+4.63),(C[0]+v,C[1]+2.94,base+4.63),.035)
    for y in (C[1]+2.44,C[1]+2.94):
        for h in (3.71,4.11,4.63):
            b.tube('pearl',(C[0]-2.,y,base+h),(C[0]+1.63,y,base+h),.035)
        for t in np.linspace(-2.,1.63,8):
            b.post('flashing',C[0]+t,y,base+3.47,base+4.63,.023,6)
    b.emit('E11 · Observatory | 天文圆顶',DETAILS,[wid],code='E11',
           basis='Aperture, diameter and roof details are photographic estimates.')


def classroom():
    """A three-storey garden over the connecting bar; taller side wings."""
    reserve('E13 ·')
    b=Batch()
    wid=1087909091
    plan=shape(wid)
    west=plan.intersection(box(25,150,49.,245))
    north=plan.intersection(box(48.98,199.25,151.,244.))
    main=merge([west,north])
    east=plan.difference(main)
    levels=[5.97,10.84,15.71,20.58,25.45]
    for k,(outline,floors) in enumerate([(main,levels),(east,levels[:3])]):
        top=floors[-1]
        b.slab('wall',outline.buffer(-1.312,join_style='mitre'),top,.041)
        b.slab('gravel',outline,top+.54,top-.22,'ivory')
        b.slab('ivory',outline.difference(outline.buffer(-.41,join_style='mitre')),top+1.16,top+.488)
        for j,e in enumerate(edges(b,outline,1.2)):
            L=e.length
            x,y,_=e.at(L/2,0,0)
            if L<6.1:
                e.strip('ivory',-.43,top*.5,1.13,top,-.069)
                continue
            curtain(e,floors,'teaching',wid+j,columns=1.61,recess=1.29)
            e.strip("white",-.12,top+.267,.69,1.256,-.04)
            for u in (1.3,L-1.3):
                e.bar("ivory",u,-.55,top/2,2.53,1.347,top)
                for z in floors[:-1]:
                    e.bar('seam',u,.14,z,2.418,.019,.023)
            if k and (abs(x-70)<1. or abs(y-149)<.65 or abs(y-178)<.6):
                for z in np.arange(2.,top-.5,.57):
                    e.strip('slate',-.42,z,.91,.098,2.4)
                e.steel(top+1.17,-.222,1.61,1.052,glass=True)
            elif not k and (abs(y-161)<1 or abs(x-49)<1):
                for z in np.arange(21.92,25.23,.31):
                    e.strip('fin',-.39,z,1.,.052,2.54)
                e.strip('white',-.19,25.476,.593,.7)
            if L>9.1:
                for xx in np.arange(.29,L,.9):
                    e.bar('joint',xx,.236,top+.26,.011,.012,1.134)
        if not k:
            rooftop_plant(b,38,221,top+.6,34,14,pi/2,wid+1,False)
            rooftop_plant(b,38,183.5,top+.6,31,13,pi/2,wid+2,False)
            rooftop_plant(b,99,212,top+.6,65,16,0,wid,False)
    # Continuous paving draped over the roof of the low return.
    roof=16.28
    b.slab('paving',east.buffer(-.42,join_style='mitre'),roof,roof-.041)
    rng=random.Random(wid)
    for x in np.arange(49.5,111.6,.527):
        for y in np.arange(150,199,1.436):
            if rng.random()>.22:
                continue
            if east.contains(box(x-.25,y-.72,x+.25,y+.72)):
                b.box(rng.choice(['gravel','stone','warm']),x,y,roof+.006,.5,1.38,.01)
    plants(b,53.15,181.71,61.9,188.08,roof,55,large=True)
    plants(b,75.3,151.1,80.4,178.24,roof,62)
    plants(b,80.4,151.1,105.1,156.2,roof,64)
    plants(b,88.4,159.67,109.18,165.78,roof,96,large=True)
    plants(b,75.31,178.24,101.52,181.41,roof,63)
    b.block('stone',81.3,157.8,87.16,172.18,roof,roof+.51)
    b.block('pearl',81.03,157.53,87.43,172.45,roof+.5,roof+.673)
    plants(b,64.58,152.84,69.51,176.94,.115,151,large=True)
    for y in np.arange(149.4,176.8,1.4):
        for j in range(5):
            b.box(rng.choice(['gravel','warm','paving']),rng.uniform(49.7,63.39),y,.138,.59,1.384,.025)
    b.emit('E13 · Lecture court & gardens | 教学中心退台',DETAILS,[wid],code='E13',
           basis='Low roof, planted terraces and parapets interpreted for the film.')


def pavilion():
    """Open-sided garden pavilion, with swept ridge tiles and a planted approach."""
    b=Batch()
    cx,cy=PAVILION
    phi=radians(13)
    def pt(x,y,z):
        return cx+cos(phi)*x-sin(phi)*y,cy+sin(phi)*x+cos(phi)*y,z
    approach=smooth_line([(-264.,421.3),(-249.5,424.1),PAVILION,(-239.4,426.5),
                          (-229.,430.),(-223.7,437.7),(-222.55,445.38)],.61)
    b.slab('stone',approach.buffer(1.32,quad_segs=5),.123,.035)
    for d in np.arange(0,approach.length-1.1,1.26):
        x,y=approach.interpolate(d).coords[0]
        q=approach.interpolate(d+.15)
        b.box('joint',x,y,.124,.023,2.59,.01,atan2(q.y-y,q.x-x))
    for span,z,mat in [(6.72,.193,'granite'),(6.23,.317,'warm'),(5.84,.446,'stone')]:
        b.box(mat,cx,cy,z-.071,span,span,.154,phi)
    for x in [-2.32,2.32]:
        for y in [-2.32,2.32]:
            u,v,_=pt(x,y,0)
            for r,low,high,mat in [(.335,.433,.61,'stone'),(.226,.597,.854,'granite'),
                                   (.171,.851,4.11,'wood'),(.215,3.78,4.08,'bark')]:
                b.post(mat,u,v,low,high,r,12)
    for j in range(4):
        def local(x,y,z):
            a=j*pi/2
            return pt(cos(a)*x-sin(a)*y,sin(a)*x+cos(a)*y,z)
        angle=phi+j*pi/2
        for z,w,d,h in [(4.19,5.64,.36,.36),(3.73,4.71,.146,.15),
                        (3.38,4.69,.096,.09),(4.43,6.42,.267,.155)]:
            b.box('wood',*local(0,2.32,z),w,d,h,angle)
        for x in np.linspace(-2.08,2.08,25):
            b.box('bark',*local(x,2.32,3.56),.043,.065,.37,angle)
        for x in (-2.23,2.23):
            b.tube('wood',local(x,2.32,2.99),local(.625*x,2.32,3.85),.094,6)
            b.tube('wood',local(x,2.32,3.79),local(1.41*x,3.24,4.57),.121,6)
        if j in (0,2):
            b.box('wood',*local(0,2.21,.873),4.49,.46,.11,angle)
            b.box('wood',*local(0,2.41,1.37),4.44,.121,.095,angle)
            for x in np.linspace(-2,2,15):
                b.box('bark',*local(x,2.41,1.107),.051,.046,.52,angle)
                if abs(x)<1.9 and abs(x)>.93:
                    b.box('wood',*local(x,2.22,.62),.1,.16,.51,angle)
        def roof(u,t,dz=0):
            r=3.75*(1.-t)+.06
            h=4.49+2.08*t**2.11+1.02*abs(u)**4*(1-t)**2.7
            return local(u*r,r,h+dz)
        for i in range(48):
            left=-1.+i/24
            right=left+1./24
            for k in range(12):
                low,high=k/12,(k+1)/12
                b.face('charcoal',[roof(left,low),roof(left,high),roof(right,high),roof(right,low)])
                b.tube('roofdark',roof(left,low,.029),roof(left,high,.029),.057-.037*low,6,cap=False)
                if i==0:
                    b.tube('edge',roof(left,low,.147),roof(left,high,.147),.143-.044*low,8)
                if i%3==0:
                    b.tube('wood',roof(left,low,-.09),roof(left,high,-.09),.077-.037*low,6)
            b.tube('slate',roof(left,0,-.04),roof(right,0,-.04),.113,8)
        b.tube('charcoal',roof(-1,0,.143),local(-3.97,3.97,6.149),.13,8,.035)
    b.post('charcoal',cx,cy,6.26,7.18,.26,12,.052)
    b.ellipsoid('brassSill',(cx,cy,6.92),(.21,.21,.2))
    sign(b,'brassSill','云 谷',*pt(-2.48,0,3.837),.212,phi-pi/2,.012)
    b.emit('Garden pavilion | 水岸小亭',DETAILS,basis='Image-based pavilion form; placement approximate.')
    rng=random.Random(1413)
    for i in range(1200):
        dx=rng.uniform(-18.6,14.7)
        dy=rng.uniform(-12.5,12.5)
        if dx**2+dy**2<5.43**2:
            continue
        p=Point(cx+dx,cy+dy)
        if approach.distance(p)<1.97 or CHANNEL.distance(p)<1.43:
            continue
        if abs(hypot(dx,dy)-9.24)>2.02 and abs(dy-.34*dx+5)>1.08:
            continue
        a=rng.uniform(0,TAU)
        h=rng.uniform(.35,.57)
        b.ellipsoid(rng.choice(PALETTE),(p.x,p.y,h-.116),(.413,.36,.264),8,5,a)
        for _ in range(13):
            x1=p.x+rng.uniform(-.26,.26)
            y1=p.y+rng.uniform(-.26,.26)
            z1=h+rng.uniform(.13,.32)
            b.tube('stem',(p.x,p.y,h*.37),(x1,y1,z1),.011,4,cap=False)
            b.ellipsoid(rng.choice(['petal','creamPetal','pollen','pinkPetal']) if dy>0 else
                        rng.choice(['creamPetal','pollen','pollen']),(x1,y1,z1),(.061,.055,.039),5,3,a)
    b.emit('Pavilion meadow | 临水花带',DETAILS)


def arcade(e,span,base,upper,light=False):
    count=max(1,round(e.length/span))
    span=e.length/count
    radius=.5*span-.56
    key='warm' if light else 'greyBrick'
    for k in range(count):
        x=(k+.5)*span
        foot=base+1.81
        e.bar(key,x-span/2,0.,(base+foot)*.5,.83,1.03,foot-base)
        for u in [x-span/2,x+span/2]:
            e.bar('ivory',u,.08,base+.49,1.123,1.32,.792)
            e.bar('ivory',u,.042,foot-.072,1.026,1.22,.31)
        for j in range(19):
            t0=j*pi/19
            t1=(j+1)*pi/19
            u0,h0=x+radius*cos(t0),foot+radius*sin(t0)
            u1,h1=x+radius*cos(t1),foot+radius*sin(t1)
            h=upper+.036
            e.b.face(key,[e.at(u1,.5,h1),e.at(u0,.5,h0),e.at(u0,.5,h),e.at(u1,.5,h)])
            e.b.face('ivory',[e.at(u1,.5,h1),e.at(u1,-.53,h1),e.at(u0,-.53,h0),e.at(u0,.5,h0)])
            e.line('warm',(u1,.5,h1),(u0,.5,h0),.112,7)
        for u in [x-.5*span,x+.5*span]:
            e.bar(key,u,.01,(upper+foot)/2,1.14,1.,upper-foot)
        e.bar('ivory',x,.53,foot+radius,.32,.233,.407)
    e.bar(key,e.length,0.,(base+1.81+base)*.5,.83,1.03,1.81)
    e.strip('warm',.15,upper-.014,1.14,.32,-.33)


def education():
    """Open arch portico and double court seen from the garden side."""
    wid=1086146160
    reserve('G1 ·')
    b=Batch()
    g=shape(wid)
    z=6.57
    b.slab('paving',g.buffer(.88,join_style='mitre'),.216,.024,'granite')
    b.slab('greyBrick',g.buffer(-2.66,join_style='mitre'),z,.19)
    b.slab('paving',g.buffer(.414,join_style='mitre'),z+.16,z-.44,'ivory')
    for k,e in enumerate(edges(b,g,3.05)):
        if e.p[1]<455 and e.q[1]<455:
            continue
        arcade(e,5.42,.215,z)
        inside=Elevation(b,e.at(0,-2.534,0)[:2],e.at(e.length,-2.534,0)[:2])
        curtain(inside,[4.83],'link',wid+k,1.112,ends=False,recess=.071,cap=False)
    cx=-222.567
    portal=Elevation(b,(cx-4.85,453.84),(cx+4.85,453.84))
    arcade(portal,10,.21,6.93,True)
    for u in (0.,9.7):
        for z0,w in [(1.53,1.47),(4.33,1.23)]:
            portal.bar('ivory',u,.14,z0,w,1.18,2.92)
        for h in np.arange(.42,6.2,.537):
            portal.bar('seam',u,.75,h,1.24,.018,.023)
        portal.bar('warm',u,.048,6.12,1.21,1.364,2.063)
    portal.strip('ivory',.02,7.18,1.51,.41,-.74)
    b.box('warm',cx,457.22,6.99,9.91,6.72,.48)
    for u in (cx-3.97,cx+3.97):
        b.box('warm',u,457.12,3.53,.83,6.2,6.72)
    for i in range(13):
        b.box('paint',cx,445.544+i*.587,.069,4.14,.351,.022)
    b.block('granite',cx-4.72,453.21,cx+4.71,459.2,.033,.178)
    # Three tall wings, two opposing lower bridges; an open band runs
    # east-west along y=484. No imagined floor plan behind the facades.
    wings=[box(-239.29,462.,-197.68,473.52),
           box(-237.16,494.35,-198.01,505.75),
           box(-239.42,473.48,-229.47,478.92)]
    for part,outline in enumerate(wings):
        levels=3 if part!=2 else 2
        top=z+.14+levels*4.25
        b.slab('greyBrick',outline.buffer(-.33,join_style='mitre'),top,z+.125)
        b.slab('warm',outline.buffer(.336,join_style='mitre'),top+.37,top-.11)
        inner=outline.buffer(-1.09,join_style='mitre')
        b.slab('roofdark',inner,top+.761,top+.24,'charcoal')
        for k,e in enumerate(edges(b,outline)):
            n=max(1,int(e.length/3.52))
            w=e.length/n
            for i in range(n):
                x=(i+.5)*w
                e.bar('greyBrick',i*w,-.12,(z+top)/2,.622,.736,top-z)
                for level in range(levels):
                    h=z+2.38+level*4.25
                    e.sheet('glass'+str((i+level*2+k)%5),x,-.259,h,w-.82,2.91)
                    for u in (x-w*.5+.34,x,x+w*.5-.34):
                        e.bar('edge',u,-.21,h,.074,.167,3.02)
                    e.bar('flashing',x,-.22,h+.78,w-.8,.13,.097)
                    e.bar('ivory',x,-.126,h-1.525,w-.315,.444,.21)
                    e.bar('greyBrick',x,-.146,h+1.99,w-.497,.444,1.019)
                    e.bar('warm',x,.31,h+1.512,w+.013,.11,.067)
            e.strip('ivory',-.041,top+.06,1.09,.311,-.27)
            for i in range(5):
                e.strip('slate',-.455,top+.52+i*.139,.21,.061)
                e.strip('charcoal',-.493,top+.52+i*.139,.16,.093)
    for x0,x1 in [(-238.68,-233.77),(-200.92,-196.95)]:
        b.block('ivory',x0,473.38,x1,494.51,z-.11,z+.54)
        for x in [x0+.12,x1-.12]:
            e=Elevation(b,(x,473.57),(x,494.63))
            e.steel(z+.55,.025,.931,1.18)
        plants(b,x0+.38,479.35,x1-.38,490.54,z+.54,46,flowers=True)
    for x in [-226.24,-222.09,-217.94,-213.79,-209.64]:
        b.box('edge',x,485.83,z+.61,3.92,6.43,.39)
        for side in (-1,1):
            b.box('skylight',x+side*.932,485.87,z+.87,1.842,6.08,.126)
            for i in range(6):
                b.box('flashing',x+side*.932,483.21+i*1.021,z+.95,1.89,.054,.069)
            b.box('metalRoof',x+side*1.91,485.84,z+1.041,.099,6.28,.271)
        b.box('metalRoof',x,485.84,z+1.046,.163,6.28,.264)
    plants(b,-229.18,474.87,-220.54,478.81,z+.159,153,large=True,flowers=True)
    plants(b,-216.52,488.13,-203.78,492.78,z+.159,158,large=True,flowers=True)
    plants(b,-210.67,476.22,-203.34,481.11,z+.159,173,large=True,flowers=True)
    plants(b,-199.24,477.1,-191.69,481.27,z+.159,121,large=True)
    b.emit('G1 · General Education | 通识教育中心 · 内庭与拱廊',DETAILS,[wid],
           code='G1',basis='Perimeter follows OSM. Roof gardens, passage opening and courtyards inferred from the film.')


def distant_lights():
    """Low-power street strings over the existing OSM approaches at blue hour."""
    from siteplan import OUTSIDE,CAMPUS,WAYS
    from surfaces import shader,daylight_keys,rgb
    from .rig import curves
    rng=random.Random(298)
    for name,colour,power in [('Car headlamps','ffefda',11.45),('Car tail lamps','fa482a',4.67),
                               ('Warm city lights','ffb64e',3.73)]:
        m=surface(name,'706953',.465,.26,(colour,0,power))
        m.cycles.emission_sampling='NONE'
    b=Batch()
    mask=CAMPUS.buffer(12)
    for wid,(route,width) in OUTSIDE.items():
        kind=WAYS[wid]["tags"]["highway"]
        major=kind in ('primary','secondary','trunk','motorway','motorway_link')
        if width<6. or route.length<35:
            continue
        bridge=kind.startswith('motorway')
        height=9.66 if bridge else .111
        for sign_ in (-1,1):
            for distance in np.arange(1.6,route.length-3.,rng.uniform(20.,31.) if major else 42.):
                p=route.interpolate(distance)
                if max(abs(p.x),abs(p.y))>1425 or mask.contains(p):
                    continue
                q=route.interpolate(distance+.4)
                angle=atan2(q.y-p.y,q.x-p.x)
                def lane(off):
                    return p.x-sign_*off*sin(angle),p.y+sign_*off*cos(angle)
                if rng.random()>(.84 if major else .51):
                    continue
                # Small bright faces give a continuous distant impression
                # without thousands of extra shadow-casting lights.
                x,y=lane(width*.46)
                b.box('Warm city lights',x,y,height+.55,1.16 if major else .53,.48,.13,angle)
                if rng.random()<.51:
                    u,v=lane(width*rng.uniform(.16,.28))
                    for side in (-1,1):
                        for front in (-1,1):
                            c=front*sign_*1.92
                            b.box('Car headlamps' if front>0 else 'Car tail lamps',
                                  u+cos(angle)*c-sin(angle)*side*.71,v+sin(angle)*c+cos(angle)*side*.71,
                                  height+.7,.31,.31,.19,angle)
    b.emit('Road light traces | 远处灯火',DETAILS,basis='Illustrative points on mapped roads.')
    for key,gain in [('beacon',.42),('beaconShade',.145),('beaconCap',.52)]:
        _,bs=shader(key)
        bs.inputs['Emission Color'].default_value=rgb('ffbe86')
        daylight_keys(bs.inputs['Emission Strength'],0.,gain)
    for lamp in bpy.data.lights:
        if not lamp.name.startswith(('E12 · Vertical graze','E12 · Titanium wash')):
            continue
        for curve in curves(lamp.animation_data.action):
            if curve.data_path=='energy':
                for key in curve.keyframe_points:
                    key.co.y*=2.16
                curve.update()
    for key,gain in [('asphalt',1.66),('sodium',2.53),('towerLight',2.07)]:
        tree=MAT[key].node_tree
        for curve in curves(tree.animation_data.action):
            for key_ in curve.keyframe_points:
                key_.co.y*=gain
            curve.update()


def vegetation(shots, *, garden=True, margin=1.17):
    """Prune estimated plant instances intruding into the virtual flight volume.

    Operate on the local copy. A point is scaled down out of view rather than
    erased. The pristine master retains the original scale attribute.
    """
    route=np.concatenate([s.poses[:,:3] for s in shots])
    tree=cKDTree(route[:,:2])
    changes={}
    for obj in list(bpy.context.scene.objects):
        if 'prototype' not in obj or obj.name[:2] not in ('22','23','24','25','26','27','28'):
            continue
        choices=[n.inputs['Object'].default_value for n in obj.modifiers[0].node_group.nodes
                 if n.type=='OBJECT_INFO']
        full=max(choices,key=lambda o:len(o.data.polygons))
        b=np.array(full.bound_box)
        height=b[:,2].max()
        width=np.amax(np.abs(b[:,:2]))
        scales=obj.data.attributes['plant_scale'].data
        changed=0
        for i,v in enumerate(obj.data.vertices):
            x,y,z=v.co
            sx,sy,sz=scales[i].vector
            top=z+height*sz
            radius=max(sx,sy)*width
            near=tree.query_ball_point((x,y),radius+margin)
            path=bool(near) and np.min(route[near,2])<top+margin
            nuisance=False
            if garden:
                # Clear space for the newly modelled roof, pavilion and path.
                r=hypot(x-PAVILION[0],y-PAVILION[1])
                if r<4.81+radius or (r<12.8 and top>5.):
                    nuisance=True
                if -269.<x<-220. and abs(y-(425.25+(x+244.62)*.27))<1.71+radius*.5:
                    nuisance=True
                if 48.<x<71 and 143.<y<182.:
                    nuisance=True
            if not path and not nuisance:
                continue
            if path and not nuisance and z+2.2<np.min(route[near,2]) and top>4.:
                factor=np.clip((np.min(route[near,2])-z-margin-.25)/max(.1,top-z),.07,.89)
                scales[i].vector=(sx*factor,sy*factor,sz*factor)
            else:
                scales[i].vector=(.0001,.0001,.0001)
            changed+=1
        if changed:
            changes[obj.name]=changed
            obj['flight_pruned']=changed
            obj.data.update()
    print('Adjusted plant instances',sum(changes.values()),flush=True)
    return changes


def cast_check(shots):
    """Only omit actor passes that would obscure the camera or intersect a new set."""
    from .rig import channels
    from activity import ROAD, CAST
    ss=[n for n in bpy.data.collections[CAST].all_objects if 'movement' in n]
    ss+=[n for n in bpy.data.collections[ROAD].objects if 'speed_mps' in n]
    times=np.concatenate([np.arange(s.start,s.end+1) for s in shots])
    route=np.concatenate([s.poses[:,:3] for s in shots])
    clearance=float('inf')
    reserved=[]
    for ob in ss:
        vehicle='movement' not in ob
        if ob.animation_data:
            loc=sorted([f for f in channels(ob) if f.data_path=='location'],key=lambda f:f.array_index)
            p=np.array([[curve.evaluate(int(t)) for curve in loc] for t in times])
        else:
            p=np.tile(np.array(ob.location),(len(times),1))
        gap=p-route
        gap[:,2]=np.maximum(0,np.abs(gap[:,2]+.89)-.89)
        near=np.min(np.linalg.norm(gap,axis=1))
        distance=np.min(np.linalg.norm(p[:,:2]-np.array(PAVILION),axis=1))
        if near<(4.2 if vehicle else 1.88) or distance<4.5:
            for member in [ob,*ob.children_recursive]:
                member.hide_render=True
                member.hide_set(True)
            reserved.append(ob.name)
        else:
            clearance=min(clearance,float(near))
    print('Extras',len(ss),'out of shot',reserved,'closest actor axis',round(clearance,3))
    return {'excluded':reserved,'minimum_active_axis_m':round(clearance,4)}


def build():
    for key,color in [('metalRoof','71675f'),('pollen','dfbb5e'),('stem','528043'),
                      ('brassSill','b69d6a'),('white','eeefed'),('warm','dddad3'),
                      ('bark','453a32'),('twig','493830'),('wood','543b2c'),('mulch','493b28'),
                      ('creamPetal','f1ece0'),('redFloret','ac3346'),('pinkPetal','de7f95')]:
        if key not in MAT:
            surface(key,color)
    observatory()
    classroom()
    pavilion()
    education()
    distant_lights()


def portico_light():
    """Late morning for the portico take, placing a stripe of sun between piers."""
    from mathutils import Vector
    from activity import channels
    sun=next(o for o in bpy.context.scene.objects if o.type=='LIGHT' and o.data.type=='SUN')
    q=Vector((.46,.776,-.486)).to_track_quat('-Z','Y')
    for curve in channels(sun):
        if curve.data_path!='rotation_quaternion':
            continue
        original=curve.evaluate(724)
        for frame,v in [(715,q[curve.array_index]),(937,original)]:
            curve.keyframe_points.insert(frame,v).interpolation='CONSTANT'
        curve.update()
    for curve in channels(sun.data):
        if curve.data_path!='energy':
            continue
        energy=curve.evaluate(720)
        for frame,val in [(715,5.63),(865,6.78),(937,energy)]:
            curve.keyframe_points.insert(frame,val).interpolation='CONSTANT'
        curve.update()
    # Keep the glazing and the strip lights readable on the shaded side as
    # the camera banks into the portico. Only these two cuts use the fill.
    for lamp in bpy.data.lights:
        if lamp.name.startswith('E0 · Recess'):
            for curve in channels(lamp):
                if curve.data_path=='energy':
                    for frame,val in [(715,57.),(865,365.),(937,0.)]:
                        curve.keyframe_points.insert(frame,val).interpolation='CONSTANT'
                    curve.update()
