"""Planting plan derived from road, path, bank, paving and footprint clearances.

Locations are visual estimates. No tree survey has been assumed. Central lawns
and entrances are art directed. The remaining plots use seeded spacing tests.
"""
from collections import defaultdict
from math import pi, atan2, sin, cos, floor, hypot
from random import Random
import numpy as np
import shapely
from shapely import Point, box, LineString

from meshkit import Batch, WEB, TAU
from siteplan import (CAMPUS, FOOTPRINT, CORE_LAWNS, LAWN_ARCHIPELAGO, PLANTABLE, NORTH_MEDIAN,
                      NORTH_GATE_MEDIAN, BRIDGE_DECK, WATER_IDS, CHANNEL, STREET, WALK, ROADS,
                      GRAND_LAWNS, AXIS, circle, curves, merge, area_list, shape)
from ground import grade, BANK_EDGE, TRACKS, TERRACE, LOW_MASK, path_drop
from trees import (SPECIMENS, CAMPHOR, LARGE, ZELKOVA, ELM, PLANE, RED, MYRTLE, GOLD, WILLOW,
                   SALIX, FIR, GOLDEN, radial, prepare)
from scatter import scatter, flush, register, stats

ALLEES = "22 · Avenues | 行道树"
WATERSIDE = "23 · Water garden | 滨水乔木"
CENTRE = "24 · Great lawn | 学术环植栽"
GROVES = "25 · Groves | 组团绿化"
AXIAL = "26 · North & south | 南北庭院"
SKY = "27 · Roof gardens | 屋顶绿化"
FRINGE = "37 · Green belt | 城市绿带 · 估算"
INNER = circle(0.,0.,111.,40)
EXCLUDE = merge([INNER,BRIDGE_DECK.buffer(1.5),FOOTPRINT.buffer(2.48),TERRACE,
                 TRACKS.buffer(1.05),NORTH_MEDIAN.buffer(2.),NORTH_GATE_MEDIAN.buffer(1.5),
                 LAWN_ARCHIPELAGO.buffer(.07),box(-51.,479.,42.,530.),
                 box(-21.,220.,9.,262.),box(-55.,137.,-16.,251.),
                 box(392,-103,446,-88),box(397,117,498,231),box(394,281,498,397)])
WILLOW_LIMITS = merge([TRACKS.buffer(6.8),WALK.buffer(4.25),BRIDGE_DECK.buffer(3.9),STREET.buffer(4.),
                        FOOTPRINT.buffer(4.4)])
shapely.prepare(WILLOW_LIMITS)
GROW = PLANTABLE.difference(EXCLUDE).buffer(-.49,quad_segs=3)
RIM = CHANNEL.buffer(5.74,quad_segs=4).difference(CHANNEL.buffer(1.72))
BORDER = GROW.intersection(RIM)
FLAT_GROW = GROW.difference(BANK_EDGE.buffer(.184,quad_segs=3))
for region in (GROW,FLAT_GROW,BORDER,CHANNEL,BANK_EDGE,CORE_LAWNS):
    shapely.prepare(region)
SEEN=defaultdict(list)
LOCATIONS=[]
SUPPORTS=[]


def room(x,y,gap):
    ix,iy=floor(x/7),floor(y/7)
    for i in range(ix-1,ix+2):
        for j in range(iy-1,iy+2):
            for a,b,limit in SEEN.get((i,j),()):
                if (a-x)**2+(b-y)**2<(.5*(limit+gap))**2:return False
    return True


def place(rng,x,y,key,size,group,gap=5.,z=None,stakes=False,guide=None):
    if guide is not None and not shapely.contains_xy(guide,x,y):return False
    if not room(x,y,gap):return False
    if z is None:
        z=grade(x,y) if shapely.contains_xy(BANK_EDGE,x,y) else .014-path_drop(x,y)
    if key in (WILLOW,SALIX) and shapely.contains_xy(WILLOW_LIMITS,x,y):
        key=ELM if abs(x+y)%8<5 else ZELKOVA
    if group in (GROVES,WATERSIDE,ALLEES):
        size*=1.214 if group!=ALLEES else 1.196
    if group==AXIAL:
        size*=1.429 if -504<y<-418 and abs(x-AXIS)>21 else 1.145
    spread=1.03 if key in (WILLOW,SALIX) else 1.254 if group!=CENTRE else 1.193
    rot=rng.uniform(-pi,pi)
    sx=spread*size*rng.uniform(.94,1.17)
    sy=spread*size*rng.uniform(.89,1.15)
    scatter(key,group,(x,y,z-.028),rot,(sx,sy,size),rng.uniform(-.044,.044),rng.uniform(-.053,.053))
    SEEN[floor(x/7),floor(y/7)].append((x,y,gap))
    LOCATIONS.append((x,y,z,key,size,group))
    if stakes:SUPPORTS.append((x,y,z,size,rot))
    return True


def core_trees(rng):
    # Clusters along the outside margin of the main lawns, open vistas towards
    # E0. A few specimens stand alone near the curved path intersections.
    centre=CORE_LAWNS.buffer(-1.46)
    shapely.prepare(centre)
    candidates=[
        (-79,-54),(-83,-58),(-91,-30),(-92,-20),(-102,-21),(-96,-14),
        (-101,14),(-99,28),(-87,28),(-86,41),(-67,62),(-61,72),(-70,71),
        (-61,86),(-40,79),(-37,89),(-27,90),(-17,99),(-13,95),(-7,79),
        (10,94),(22,81),(55,76),(71,78),(64,84),(56,81),(73,70),
        (-72,-71),(-69,-61),(-51,-83),(-35,-90),(-29,-98),(-23,-92),
        (-20,-72),(-18,-67),(-34,-62),(-47,-62),(-17,-59),(-37,-85),
        (7,-91),(14,-85),(31,-95),(41,-93),(52,-85),(53,-64),(65,-75),
        (75,-63),(74,-52),(81,-54),(84,-39),(88,-32),(94,-30),(98,-14),
        (95,-8),(100,-3),(101,8),(84,-12),(-64,33),(-58,35),(-72,-32)]
    for j,(x,y) in enumerate(candidates):
        key=rng.choice((ZELKOVA,ZELKOVA,ELM,ELM,ELM,CAMPHOR,PLANE))
        for trial in range(14):
            if trial:
                theta=trial*GOLDEN
                dx,dy=cos(theta)*trial*.55,sin(theta)*trial*.55
            else:dx=dy=0.
            if place(rng,x+dx,y+dy,key,rng.uniform(.73,1.13),CENTRE,5.32,.117,False,centre):
                break


def gate_trees(rng):
    # Narrow lawns and tree pits interrupt the paving around A1, A2 and the
    # stepped water garden. These positions are read from the southern aerial.
    b=Batch()
    for x in [-64.17,52.65]:
        for y in np.arange(-332.2,-261.8,7.85):
            if CHANNEL.buffer(1.3).covers(Point(x,y)):continue
            b.post('mulch',x,y,.066,.137,1.42,12)
            place(rng,x,y,CAMPHOR,rng.uniform(.69,.91),AXIAL,5.6,.135)
    for x0,x1,y in [(-127.,-83.,-407.62),(72.,115.7,-406.76),(-124.,-86.,-346.97),(72.,113.,-346.93)]:
        b.box("turf",(x0+x1)/2,y,.086,x1-x0+2.65,2.58,.14)
        for x in np.arange(x0+.65,x1,7.3):
            b.post("mulch",x,y,.15,.166,.85,10)
            place(rng,x,y,ELM,rng.uniform(.58,.85),AXIAL,4.95,.17)
    for sign in [-1,1]:
        # Dense avenue behind the fence, with shorter isolated trees on the lawns.
        for x in np.arange(26.48,106.,6.76):
            xx=AXIS+sign*x
            y=-474.77+rng.uniform(-1.68,1.6)
            if STREET.contains(Point(xx,y)) or FOOTPRINT.contains(Point(xx,y)):continue
            place(rng,xx,y,rng.choice((ELM,CAMPHOR,CAMPHOR,GOLD)),rng.uniform(.65,.93),AXIAL,4.89,.02)
        for y in np.arange(-466.36,-419.13,8.45):
            x=AXIS+sign*26.18
            place(rng,x,y,rng.choice((ZELKOVA,ELM)),rng.uniform(.64,.94),AXIAL,4.96,.036)
        for x in np.arange(35.12,113.,6.93):
            xx=AXIS+sign*x
            y=-507.55+rng.uniform(-8.27,6.55)
            if STREET.buffer(1.7).contains(Point(xx,y)):continue
            place(rng,xx,y,rng.choice((ZELKOVA,GOLD,CAMPHOR,RED,ELM)),rng.uniform(.59,.96),AXIAL,4.25,.014)
        for xx in [14.7,23.8,34.,48.,62.6,74.7,85.,96.8,108.55]:
            x=AXIS+sign*xx
            y=-519.81+.024*x
            if STREET.contains(Point(x,y)):continue
            b.post("soil",x,y,.02,.128,.72,12)
            place(rng,x,y,ELM,rng.uniform(.693,.821),AXIAL,4.61,.122,True)
        for y in np.arange(381.5,478.,7.72):
            for dx in [13.7,23.5]:
                place(rng,AXIS+sign*dx,y,ELM if dx<19 else ZELKOVA,rng.uniform(.676,.911),
                      AXIAL,5.9,.094,True)
    for x,y in [(-87,-437),(-70,-442),(-100,-466),(-112,-438),(-119,-455),
                (-39,-427),(-98,-428),(36,-466),(63,-454),(76,-450),(77,-465),
                (92,-462),(71,-442),(30,-433),(89,-431)]:
        place(rng,x,y,rng.choice((GOLD,ELM,ZELKOVA,MYRTLE)),rng.uniform(.71,1.03),AXIAL,4.93,guide=GROW)
    # Mixed evergreen crowns partially screen the domes from the gate.
    filler=Random(7336)
    for side in (-1,1):
        for j in range(95):
            x=AXIS+side*filler.uniform(25.5,93)
            y=filler.uniform(-481.3,-455.6)
            kind=filler.choice((CAMPHOR,CAMPHOR,LARGE,ELM,GOLD,ZELKOVA))
            place(filler,x,y,kind,filler.uniform(.713,.954),AXIAL,5.84,guide=FLAT_GROW)
    # A lawn on the east side of the amphitheatre descends to the channel.
    edge=box(13.66,-338.4,51.8,-256.2).difference(CHANNEL.buffer(.52)).difference(STREET.buffer(.58))
    b.slab('turf',edge.difference(BANK_EDGE),.134,.092)
    for x,y in [(18,-314),(24,-317),(18,-294),(28,-292),(37,-293),(44,-316),(52,-313),
                (-62,-312),(-69,-316),(-73,-287),(-63,-288),(-43,-259),(-21,-259),(16,-260),
                (19,-324),(28,-319),(29,-329),(42,-332),(47,-322),(46,-316),
                (18,-291),(29,-288),(32,-278),(41,-287),(49,-282),(35,-265),
                (3,-260),(-1,-264),(-14,-265),(-25,-263),(-32,-263),(-48,-265)]:
        if CHANNEL.covers(Point(x,y)):continue
        z=grade(x,y) if BANK_EDGE.contains(Point(x,y)) else .13
        if -58<x<13 and y<-261.6:continue
        place(rng,x,y,rng.choice((CAMPHOR,GOLD,LARGE,ELM,MYRTLE)),rng.uniform(.67,.99),AXIAL,4.31,z)
    b.emit("Tree pits and south approach | 树池",AXIAL)


def plant_banks(rng):
    # Some orientations in the source rings are clockwise. Try both normals,
    # checking the actual bank polygon before accepting a position.
    for line in curves(CHANNEL.boundary):
        if line.length<15:continue
        d=3.2
        while d<line.length-1.:
            p=line.interpolate(d)
            q=line.interpolate(min(line.length,d+.57))
            a=atan2(q.y-p.y,q.x-p.x)
            width=rng.uniform(1.97,4.98)
            for sign in [-1,1]:
                x=p.x+sign*width*sin(a)
                y=p.y-sign*width*cos(a)
                if not shapely.contains_xy(BORDER,x,y):continue
                willow_patch=(sin(.029*x+.038*y)+cos(.079*y-.063*x)>.25)
                key=rng.choice((WILLOW,SALIX)) if willow_patch and rng.random()<.81 else rng.choice(
                        (CAMPHOR,GOLD,ELM,ZELKOVA,MYRTLE,PLANE))
                scale=rng.uniform(.736,1.113) if willow_patch else rng.uniform(.64,1.)
                place(rng,x,y,key,scale,WATERSIDE,6.58)
            d+=rng.uniform(7.73,14.5)


def plant_rows(rng):
    for road,(line,width) in ROADS.items():
        if line.length<14.8 or line.distance(CAMPUS)>7:continue
        for sign in [-1,1]:
            kind=rng.choice((ELM,ELM,CAMPHOR,CAMPHOR,PLANE,ZELKOVA,LARGE))
            size=rng.uniform(.69,.92)
            step=rng.uniform(6.929,9.27)
            for t in np.arange(rng.uniform(2.9,7.2),line.length-.79,step):
                p=line.interpolate(t)
                q=line.interpolate(t+.64)
                a=atan2(q.y-p.y,q.x-p.x)
                delta=sign*(width*.5+3.52+rng.uniform(-.38,.51))
                x=p.x-sin(a)*delta
                y=p.y+cos(a)*delta
                if not shapely.contains_xy(FLAT_GROW,x,y):continue
                if abs(x-AXIS)<99 and -476<y<-422:continue
                place(rng,x,y,kind,size*rng.uniform(.835,1.132),ALLEES,5.398,stakes=rng.random()<.136)


def groves(rng):
    # Seed clusters rather than distributing each individual independently.
    gen=np.random.default_rng(18820)
    positions=gen.uniform([-510,-520],[530,552],size=(9930,2))
    positions=positions[shapely.contains_xy(FLAT_GROW,*positions.T)]
    for x,y in positions:
        if abs(x-AXIS)<113 and -488<y<-414:continue
        if abs(x-AXIS)<36 and -536<y<-476:continue
        open_lawn=(abs(x-AXIS)<158 and 377<y<487) or (365<x<411 and -268<y<-113)
        if open_lawn and rng.random()<.78:continue
        if -190<x<195 and -178<y<246 and rng.random()<.34:continue
        if -68<x<52 and -342<y<-252:continue
        species=rng.choice((LARGE,CAMPHOR,CAMPHOR,ZELKOVA,PLANE,FIR,FIR,MYRTLE,GOLD,ELM))
        scale=rng.uniform(.66,1.218)
        if open_lawn:scale*=.77
        gap=7.29 if species!=FIR else 4.76
        if not place(rng,x,y,species,scale,GROVES,gap,stakes=rng.random()<.11):continue
        for i in range(rng.randint(1,5)):
            a=rng.random()*TAU
            radius=rng.uniform(4.1,12.96)
            key=species if rng.random()<.53 else rng.choice((MYRTLE,ELM,GOLD,RED,PLANE,FIR))
            place(rng,x+cos(a)*radius,y+sin(a)*radius,key,rng.uniform(.64,1.069),
                  GROVES,4.61 if key in (RED,MYRTLE,FIR,GOLD) else 6.35,guide=GROW)


def supports():
    if WEB:return
    b=Batch()
    for x,y,z,s,a in SUPPORTS:
        h=2.395*min(1,s)
        for j in range(3):
            dx,dy=cos(a+j*TAU/3),sin(a+j*TAU/3)
            b.tube("wood",(x+1.252*dx,y+1.252*dy,z-.104),(x+.142*dx,y+.142*dy,z+h),.04,5,.032)
        b.post("rubber",x,y,z+h-.13,z+h-.021,s*.205,10)
    b.emit("Sapling supports | 树木支撑",GROVES)


def gardens(rng):
    from library import GARDENS
    import colleges
    for x,y,w,d,z in GARDENS:
        for k in np.arange(-max(w,d)*.5+1.19,max(w,d)*.5-.47,4.38):
            pos=(x+(k if w>d else 0),y+(k if w<=d else 0),z+.46)
            scatter(rng.choice((GOLD,MYRTLE,ELM)),SKY,pos,rng.random()*TAU,rng.uniform(.383,.612))
    for x,y,z in colleges.TERRACES:
        for step in range(5):
            pos=(x+rng.uniform(-2.9,2.9),y+rng.uniform(-2.9,2.9),z-.073)
            scatter(rng.choice((GOLD,MYRTLE,RED)),SKY,pos,
                    rng.random()*TAU,rng.uniform(.118,.235))
    for court in colleges.COURTS:
        l,d,r,u=court.bounds
        for x in (l+5.72,r-6.17):
            for y in (d+5.3,u-5.88):
                scatter(rng.choice((GOLD,ELM,RED)),GROVES,(x,y,.159),
                        rng.random()*TAU,rng.uniform(.681,.945))
    for start in (171.74,339.51):
        for offset in range(5):
            scatter(MYRTLE,GROVES,(430.48,start-3.7-offset*3.84,1.279),
                    rng.random()*TAU,rng.uniform(.522,.836))


def greenbelt(rng):
    import backdrop as bg
    blocked=merge([CAMPUS.buffer(.6),STREET.buffer(2.7),WALK.buffer(.4),bg.RIVERS.buffer(.9),
               CHANNEL.buffer(1.6),FOOTPRINT.buffer(1.3),bg.CONTEXT_BUILDINGS.buffer(2.49),
               bg.buffer_ways(bg.OUTSIDE,1.82),box(-36.,-615.,25.,-476.)])
    shapely.prepare(blocked)
    gen=np.random.default_rng(5472)
    # True trees in the first visual plane beyond the fence.
    p=gen.uniform([-1095,-1036],[1132,1187],size=(28540,2))
    p=p[~shapely.contains_xy(blocked,*p.T)]
    cx=np.int32((p[:,0]+5120)/10)
    cy=np.int32((5120-p[:,1])/10)
    mask=bg.COVER[cy,cx,0]*.83+bg.COVER[cy,cx,1]*(-.98)
    p=p[(mask>.28)&(mask>gen.random(len(mask)))]
    for x,y in p:
        if y<-513 and abs(x-AXIS)<32:continue
        if abs(x)<83 and y>500 and y<551:continue
        if abs(x)<257 and -555<y<-511:continue
        if -942<x<-544 and -505<y<-126 and rng.random()<.84:continue
        key=rng.choice((PLANE,LARGE,CAMPHOR,ELM,GOLD,RED,FIR,ZELKOVA))
        place(rng,x,y,key,rng.uniform(.6,1.16),FRINGE,6.27,.027)
    # Five small polygonal woodland clusters for long views, with no billboard
    # textures. They only occur in cells that show near-infrared vegetation.
    for j in range(5):
        key=f"Wood lot {j+1}"
        b=Batch()
        for k in range(16):
            x,y=rng.uniform(-12.,12.),rng.uniform(-12.,12.)
            size=rng.uniform(.688,1.21)
            h=9.74*size
            b.post('twig',x,y,-.65,h*.66,.18,4)
            for l in range(5):
                a=(l+2)*GOLDEN
                hue=rng.choice(['woods','leaf4','leaf2','leaf12','leaf5','leaf10'])
                b.ellipsoid(hue,(x+cos(a)*1.913*size,y+sin(a)*1.913*size,h*(.46+.097*l)),
                            (2.72*size,2.43*size,2.491*size),5,3,rotation=a)
        register(key,b.mesh(key))
    pts=gen.uniform([-4500,-4500],[4500,4500],size=(71200,2))
    x,y=pts.T
    cell=bg.COVER[np.int32((5120-y)/10),np.int32((5120+x)/10)]
    mask=(np.maximum(abs(x),abs(y))>1060)&(cell[:,0]>.67)&(cell[:,1]<.52)&(np.hypot(x,y)<4760)
    x,y=pts[mask].T
    z=bg.elevations(x,y)
    for xx,yy,zz in zip(x,y,z):
        scatter(f'Wood lot {rng.randint(1,5)}',FRINGE,(xx,yy,zz-.374),
                rng.random()*TAU,rng.uniform(.625,1.41))


def build():
    rng=Random(61828)
    prepare()
    core_trees(rng)
    gate_trees(rng)
    plant_banks(rng)
    plant_rows(rng)
    groves(rng)
    gardens(rng)
    # Separate from the banks so the deck height, not ground grade, sets the roots.
    from siteplan import BRIDGES
    from math import sin
    axis=BRIDGES['North · 17'][0]
    for i in (-1,1):
        t=.545+i*1.63/axis.length
        point=axis.interpolate(t,normalized=True)
        height=.109+1.18*sin(t*pi)**2+.455
        scatter(ELM,AXIAL,(point.x,point.y,height),i*.82,.542)
    supports()
    if not WEB:greenbelt(rng)
    flush()
    stats()
