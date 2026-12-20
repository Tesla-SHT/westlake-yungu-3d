"""Stepped water terraces, paved courtyards and graded riverbanks on a local datum."""
import math
from math import sin,cos,pi,hypot,atan2
from random import Random
import numpy as np
import shapely
from shapely import Point,Polygon,LineString,box,intersection,constrained_delaunay_triangles
from meshkit import Batch,WEB,TAU,polar
from siteplan import (WAYS,CHANNEL,BASIN,MEDIAN,BRIDGES,BRIDGE_DECK,PLANTABLE,CAMPUS,CAMPUS_BUFFER,FOOTPRINT,
                      STREET,WALK,WALKS,PLAZA,PLAZA_BLOCKS,ROADS,OUTSIDE,GRAND_LAWNS,SIDEWALK,SPORT_AREAS,
                      CORE_LAWNS,CORE_PAVING,RING_IN,START,END,AXIS,HALL,LOOP,LAWN_ARCHIPELAGO,FLOW_IDS,
                      NORTH_MEDIAN,NORTH_GATE_MEDIAN,area_list,curves,merge,circle,rounded,capsule,sector,shape)
from surfaces import surface,shader,mottled
from cinema import practical
from facade import Elevation

SURFACES="16 · Paving & greens | 场地与铺装"
GARDEN="17 · Central garden | 中央花园"
RIVER="18 · Water ring | 水环与驳岸"
ROAD="19 · Paths & streets | 道路"
PLAZAS="20 · South plaza | 校前广场"
WATER_Z=-3.20
# Analysed in the 5.7 m campus datum; water at +2.5 m in the design report.
RIVER_LEVEL=WATER_Z
TERRACE=box(-57.94,-336.6,13.4,-261.7)
BANK_BUFFER=7.43
RED_PATH_IDS=[1467716362,1467716364,1467716355,1467716333,1087634249,1087634242,1087909136]
TRACKS=merge([WALKS[i][0].buffer(1.72) for i in RED_PATH_IDS if i in WALKS])
# The two plaza footprints under the steps must not raise the ends of the bank.
FOOTINGS=merge([STREET.buffer(.52,quad_segs=3),FOOTPRINT.buffer(.66,quad_segs=3),
                PLAZA.difference(TERRACE.buffer(.5)).buffer(.28,quad_segs=3),WALK.buffer(.59,quad_segs=3),
                SPORT_AREAS.buffer(.33,quad_segs=3),TRACKS.buffer(.32)])
BANK_EDGE=CHANNEL.buffer(BANK_BUFFER,quad_segs=4).difference(FOOTINGS).union(CHANNEL)
BANK_EDGE=merge(area_list(BANK_EDGE,1.)).simplify(.074).union(CHANNEL)
BANK_FACE=BANK_EDGE.difference(CHANNEL).difference(TERRACE)
CAMPUS_GROUND=box(-1435,-1435,1435,1435)
FLAT=CAMPUS_GROUND.difference(BANK_EDGE).difference(TERRACE).difference(BASIN)
DRIVABLE=STREET.difference(CHANNEL.buffer(.02)).difference(TERRACE)
WALKABLE=merge([SIDEWALK,WALK]).difference(TERRACE).difference(CHANNEL)
FLAGS=box(-8.4,-348.73,-2.4,-345.56)
RADIAL=sector((0,0),109.3,125.8,START,END)
LOW_POINTS=[TRACKS.intersection(BRIDGES[key][0]).centroid.coords[0]
            for key in ["East · Y1","East · Y2","North · 17"]]
LOW_REGIONS=[circle(x,y,21.2,28) for x,y in LOW_POINTS]
LOW_MASK=merge(LOW_REGIONS)


def path_drop(x,y):
    # Gradually lower the pedestrian paths where they run underneath a bridge.
    depth=0.
    for x0,y0 in LOW_POINTS:
        u=min(1,max(0,(21.-hypot(x-x0,y-y0))/16.))
        depth=max(depth,u*u*(3.-2.*u)*2.39)
    return depth


def grade_surface(b,key,poly,z):
    if key in ('sidewalk','track'):
        for line in curves(shapely.segmentize(poly.boundary,1.4)):
            for p,q in zip(line.coords,list(line.coords)[1:]):
                a,c=z-path_drop(*p),z-path_drop(*q)
                b.face('trim' if key=='sidewalk' else 'track',
                       [(*p,a-.206),(*q,c-.206),(*q,c),(*p,a)])
    if not poly.intersects(LOW_MASK):
        b.slab(key,poly,z)
        return
    outside=poly.difference(LOW_MASK)
    b.slab(key,outside,z)
    for x,y in LOW_POINTS:
        for radius in [5.,9.,13.,17.,21.2]:
            ring=circle(x,y,radius,32)
            if radius>5:ring=ring.difference(circle(x,y,radius-(4.2 if radius>19 else 4),32))
            part=poly.intersection(ring)
            if part.is_empty:continue
            for tri in constrained_delaunay_triangles(shapely.segmentize(part,1.9)).geoms:
                pts=list(tri.exterior.coords)[:3]
                if not tri.exterior.is_ccw:pts=pts[::-1]
                b.face(key,[(xx,yy,z-path_drop(xx,yy)) for xx,yy in pts])

BANK_MESH=None


def grade(x,y):
    if BANK_MESH is not None:
        hit=BANK_MESH.ray_cast((x,y,2.0),(0.,0.,-1.),8.)[0]
        if hit is not None:return hit.z
    p=Point(float(x),float(y))
    if not BANK_EDGE.covers(p):return .014-path_drop(x,y)
    d=p.distance(CHANNEL)
    if d<=.003:return -2.84
    width=d+p.distance(BANK_EDGE.boundary)
    return -2.84+(2.854-path_drop(x,y))*d/max(width,.001)


def channel_edges(x, y_min=-330., y_max=-280.):
    section=LineString([(x,y_min),(x,y_max)]).intersection(CHANNEL)
    return section.bounds[1],section.bounds[3]


# The north reading steps in iter20 follow the shore. Use the local water
# line and leave strips of planting around the existing waterside trees.
READING_BAYS=[(-116.35+8*i,-111.05+8*i) for i in range(6)]


def reading_steps(b):
    for left,right in READING_BAYS:
        y0=channel_edges(left,260.,300.)[0]
        y1=channel_edges(right,260.,300.)[0]

        def tier(start,end,near,far,top,thickness,key):
            def point(x,d):
                return x,y0+(y1-y0)*(x-left)/(right-left)-d
            profile=Polygon([point(start,near),point(start,far),
                             point(end,far),point(end,near)])
            b.slab(key,profile,top,top-thickness,'stone')

        # Two ordinary risers per seating tier. The lowest tread overhangs
        # the coping and the last one is flush with the lawn.
        for i in range(8):
            rise=-2.816+(i+1)*.356
            d=.915*i
            tier(left,right-1.42,d,d+.915,rise,.62,'granite')
            for k in range(2):
                t=d+.4575*k
                tier(right-1.42,right,t,t+.4575,rise-.178*(1-k),.46,'paving')
            if i in (2,4,6):
                for k in range(1 if WEB else 5):
                    offset=d+.077+.087*k
                    tier(left+.14,right-1.56,offset,offset+(.423 if WEB else .078),
                         rise+.046,.049,'wood')
            if not WEB:
                tier(left,right-1.42,d-.016,d+.063,rise+.005,.065,'trim')


def rescue_ring(b):
    x=19.1
    y=channel_edges(x)[1]+.93
    base=grade(x,y)
    b.post('flashing',x,y,base-.1,base+1.53,.048,8)
    # The outer face looks upstream towards the reflecting pool.
    points=[(x-.09,y+.337*cos(t),base+1.126+.337*sin(t)) for t in np.linspace(0,TAU,33)]
    for i,(a,c) in enumerate(zip(points,points[1:])):
        b.tube('white' if i%8<2 else 'red',a,c,.078,8,cap=False)


def embankment():
    global BANK_MESH
    from mathutils.bvhtree import BVHTree
    b=Batch()
    grade_surface(b,'meadow',FLAT,.014)
    b.slab('soil',CAMPUS_GROUND,-5.76)
    b.emit('Terrain · main plateau | 基准地面',SURFACES)
    # Triangulate between the two boundaries with a constrained sloping surface.
    # The street edge has priority when the bank runs up against a promenade.
    rims=shapely.segmentize(BANK_FACE,4.8)
    for part in area_list(rims):
        triangles=constrained_delaunay_triangles(part)
        if not len(triangles.geoms):continue
        xyz=shapely.get_coordinates(triangles).reshape(-1,4,2)[:,:3,:]
        unique,indices=np.unique(xyz.reshape(-1,2),axis=0,return_inverse=True)
        idx=indices.reshape(-1,3)
        d=shapely.distance(shapely.points(unique),CHANNEL)
        high=shapely.distance(shapely.points(unique),BANK_EDGE.boundary)
        dz=np.array([path_drop(x,y) for x,y in unique])
        heights=-2.84+(2.854-dz)*d/np.maximum(d+high,.01)
        sign=(xyz[:,1,0]-xyz[:,0,0])*(xyz[:,2,1]-xyz[:,0,1])-(xyz[:,2,0]-xyz[:,0,0])*(xyz[:,1,1]-xyz[:,0,1])
        idx[sign<0]=idx[sign<0,::-1]
        b.indexed('meadow',np.c_[unique,heights].tolist(),idx.tolist(),True)
    BANK_MESH=BVHTree.FromPolygons(b.xyz,b.faces,all_triangles=True)
    for line in curves(shapely.segmentize(BANK_EDGE.boundary.intersection(LOW_MASK),1.35)):
        for p,q in zip(line.coords,list(line.coords)[1:]):
            a,c=.023-path_drop(*p),.023-path_drop(*q)
            b.face('meadow',[(*p,a-.46),(*q,c-.46),(*q,c+.036),(*p,a+.036)])
    b.emit('Graded banks | 草坡',RIVER)
    b.slab('water',CHANNEL.buffer(.074,quad_segs=3),WATER_Z)
    b.slab('lakefloor',CHANNEL,-4.95)
    b.emit('Moving water | 水环',RIVER,water_level_m=2.5,z_local_m=WATER_Z)
    curb=CHANNEL.buffer(.335,quad_segs=3).difference(CHANNEL.buffer(-.156,quad_segs=3))
    b.slab('bank',curb,-2.792,-4.09,underside=False)
    b.slab('bank',CHANNEL.buffer(.05).difference(CHANNEL.buffer(-.206)),-2.983,-3.56,underside=False)
    # A graded bank narrows down to a retaining wall wherever it meets
    # foundations or an apron. Close all near-vertical transition seams.
    hard=CHANNEL.boundary.intersection(FOOTINGS.buffer(.214)).difference(TERRACE.buffer(.43))
    for section in curves(hard):
        if section.length>.02:
            b.slab("bank",section.buffer(.346,quad_segs=3),.047,-3.63,underside=False)
    terrace_edge=TERRACE.buffer(.139)
    for line in curves(shapely.segmentize(BANK_EDGE.boundary,1.75)):
        for left,right in zip(line.coords,list(line.coords)[1:]):
            if terrace_edge.covers(Point(left)):continue
            zl=.015-path_drop(*left)
            zr=.015-path_drop(*right)
            b.face('soil',[(*left,zl-3.74),(*right,zr-3.74),(*right,zr),(*left,zl)])
    reading_steps(b)
    rescue_ring(b)
    b.emit('Revetment | 石驳岸',RIVER)
    if not WEB:
        rng=Random(228)
        for path in curves(CHANNEL.boundary):
            if path.length<4:continue
            for t in np.arange(.12,path.length,.98):
                p=path.interpolate(t)
                if not CAMPUS_BUFFER.covers(p) or TERRACE.contains(p):continue
                q=path.interpolate(min(path.length,t+.14))
                a=atan2(q.y-p.y,q.x-p.x)
                b.box(rng.choice(['bank','bank','slate','bank','roofdark']),
                      p.x,p.y,-3.101+rng.uniform(-.09,.073),rng.uniform(.82,1.14),
                      rng.uniform(.45,.714),rng.uniform(.45,.64),a)
        b.emit('Bank coping | 沿岸毛石',RIVER)


def hardscape():
    b=Batch()

    # The lawn plane must stop at the carriageway. The 9 cm pale reveal below
    # the walk is visible from a pedestrian camera.
    b.slab('asphalt',DRIVABLE,.036)
    b.emit('Asphalt | 车道',ROAD)
    foot=WALKABLE.difference(STREET)
    grade_surface(b,'sidewalk',foot,.082)
    b.emit('Sidewalks | 人行道',ROAD)
    curb=STREET.buffer(.154,quad_segs=3).difference(STREET)
    curb=curb.difference(CHANNEL.buffer(.213)).difference(TERRACE).difference(FOOTPRINT).simplify(.03)
    b.slab('trim',curb,.139,.022,underside=False)
    b.emit('Raised granite curbs | 花岗石路缘',ROAD)
    plaza=PLAZA.difference(merge([TERRACE,CORE_PAVING,STREET,BASIN,MEDIAN,CHANNEL,FLAGS]))
    b.slab('paving',plaza,.089,.009,'stone',False)
    b.emit('Stone courts | 楼前铺地',SURFACES)
    red=TRACKS.difference(CHANNEL.buffer(.12)).difference(FOOTPRINT).difference(TERRACE)
    grade_surface(b,'track',red,.108)
    b.emit('Riverside run | 滨水慢行道',ROAD,[i for i in RED_PATH_IDS if i in WALKS])
    b.slab('turf',merge([NORTH_MEDIAN,NORTH_GATE_MEDIAN,LAWN_ARCHIPELAGO,MEDIAN]),.138,.023,'stone')
    b.emit('Axial lawns | 中轴草坪',PLAZAS)
    from siteplan import SOUTH_DIVIDER
    b.slab('trim',SOUTH_DIVIDER,.192,.044)
    b.slab('turf',SOUTH_DIVIDER.buffer(-.14),.209,.174,'soil')
    b.emit('Boulevard median | 校前分隔带',ROAD)
    # The central planting cells have a small rounded grass lip against the stone.
    b.slab('paving',CORE_PAVING,.083,.001,'stone',False)
    b.slab('turf',CORE_LAWNS,.117,.017,'soil',False)
    b.slab('trim',CORE_LAWNS.buffer(.075,quad_segs=3).difference(CORE_LAWNS),.095,.061,underside=False)
    b.emit('Central garden · 16 swards | 辐射草坪',GARDEN,FLOW_IDS,landscape_cells=len(area_list(CORE_LAWNS)))
    if not WEB:
        # Curved paving in concentric courses; radial joints are staggered by course.
        for i,radius in enumerate(np.arange(109.52,122.49,.582)):
            b.arc('seam',(0,0),radius+.015,radius,.086,.086,START,END,456,False)
            n=round((END-START)*radius/1.29)
            for t in range(n):
                a=START+(END-START)*(t+.5*(i%2))/n
                p=polar((0,0),radius,a,.087)
                q=polar((0,0),radius+.584,a,.087)
                b.line('joint',p,q,.086,.011,.002)
        b.emit('Arcade paving joints | 环廊弧形分缝',GARDEN)
        for j,a in enumerate(np.linspace(START+.033,END-.018,39)):
            r=118.3+sin(3*a)
            x,y,_=polar((0,0),r,a,0)
            b.box('joint',x,y,.089,.94,.73,.007,a)
            b.box('paving',x,y,.095,.889,.679,.01,a)
        b.emit('Access covers | 路面井盖',GARDEN)


def band_along(b,mat,line,w,z,cut=None):
    if cut is not None:line=line.intersection(cut)
    for seg in curves(line):
        pts=list(seg.coords)
        for (x,y),(xx,yy) in zip(pts,pts[1:]):
            a=atan2(yy-y,xx-x)
            s=sin(a)*w/2
            c=cos(a)*w/2
            b.face(mat,[(x+s,y-c,z),(xx+s,yy-c,z),(xx-s,yy+c,z),(x-s,y+c,z)])


def markings():
    from shapely.ops import substring
    b=Batch()
    rng=Random(205)
    for wid,(line,width) in ROADS.items():
        if line.distance(CAMPUS)>77 or width<5.18 or line.length<7:continue
        main=width>7.42 or not isinstance(wid,int) or WAYS.get(wid,{}).get("tags",{}).get("highway") in ('secondary','tertiary')
        boulevard=wid in (519457903,587823713,1569376491,1569376492,1569376494)
        if boulevard:
            for s in (-1,1):
                lane=line.offset_curve(s*width/6.)
                for seg in curves(lane):
                    for d in np.arange(2.,seg.length-.39,8.88):
                        band_along(b,'paint',substring(seg,d,min(seg.length,d+4.03)),.153,.052,DRIVABLE)
        elif line.length>27 and width>=5.4:
            dash=3.92 if main else 2.51
            for d in np.arange(.7,line.length-.71,dash*2.06):
                frag=substring(line,d,min(line.length,d+dash))
                if frag.distance(CHANNEL)>.29 and frag.distance(TERRACE)>.6:
                    band_along(b,'paint' if width>9 else 'yellow',frag,.14 if main else .103,.049)
        if WEB: continue
        if main:
            for side in [-1,1]:
                offset=line.offset_curve(side*(width/2-.38))
                band_along(b,'paint',offset,.124,.049,DRIVABLE)
    if not WEB:
        # Crossing locations are public plazas and main path intersections.
        for x,y,a,width in [(-70.77,-342.7,0,8.2),(60.56,-344.77,0,7.8),
                (-71.04,-254.2,0,7.),(60.5,-251.4,0,6.87),(AXIS,-416,pi/2,6.7),
                (-5,147.82,pi/2,6.4),(148,24.98,pi/2,7.1),(-148.8,61,0,6.8),
                (172.52,26.,pi/2,6.1),(219.33,21.91,0,6.1),(376.65,6.64,0,6.1),
                (-231.91,58.57,pi/2,5.9),(-163.49,-344.84,pi/2,6),
                (-17.9,230.55,0,7.4),(8.32,230.55,0,7.4),(-159.5,-536.14,pi/2,18.03),
                (48.88,-532.56,1.602,24.1),(-84.66,-518.87,.0315,6.84)]:
            for s in np.arange(-width/2+.5,width/2-.32,.75):
                if STREET.covers(Point(x+cos(a)*s,y+sin(a)*s)):
                    b.box('paint',x+cos(a)*s,y+sin(a)*s,.057,.369,3.84,.016,a)
        for x,y in [(-70.43,-346.7),(60.71,-346.7),(-71.1,-249),(60.68,-247),
                    (173.43,25.33),(-148.61,59.53),(-247.34,58.49),(-206.4,-251.3)]:
            for i in range(5):
                for a in (pi/4,-pi/4):
                    delta=1.63*(i-2)
                    b.box('yellow',x+delta*cos(a),y+delta*sin(a),.061,.103,7.59-abs(i-2)*3.1,.013,a)
    b.emit('Way markings | 路面标线',ROAD)


def terraces():
    b=Batch()
    x0,x1=-57.94,13.4
    # Tiered lawns run down to the reflecting pool on the centre line.
    for south in [True,False]:
        edge=-315.64 if south else -296.77
        outer=-336.61 if south else -261.69
        n=10 if south else 13
        step=(outer-edge)/n
        for j in range(n):
            z=-2.691+(j+1)*2.789/n
            y=edge+(j+.5)*step
            nose=edge+j*step
            lawn=not south and j in (3,6,9,12)
            b.box('granite',(x0+x1)*.5,y,z-.333,x1-x0,abs(step)+.001,.666)
            b.box('trim',(x0+x1)*.5,nose,z-.157,x1-x0,.196,.321)
            if lawn:
                limit=-33.22-(j-3)*.264
                b.box('turf',(limit+x1)*.5,y,z-.142,x1-limit-.39,abs(step)-.524,.339)
            # Close each end at its own level so the sight line along the
            # water is open. The adjacent lawn now slopes to the same bank.
            for x in (x0+.165,x1-.165):
                b.box('bank',x,y,(z-3.46)/2,.33,abs(step),z+3.46)
                b.box('trim',x,y,z+.026,.372,abs(step)-.009,.074)
                # Seal the cut face wherever the adjoining grass is higher.
                rim=x0 if x<x0+1 else x1
                sample_x=rim+(-.015 if rim==x0 else .015)
                ends=np.linspace(nose,nose+step,6)
                for a,c in zip(ends,ends[1:]):
                    ha,hc=grade(sample_x,a),grade(sample_x,c)
                    if max(ha,hc)>z:
                        b.face('bank',[(rim,a,z-.13),(rim,c,z-.13),
                                       (rim,c,max(hc,z)),(rim,a,max(ha,z))])
            if WEB:continue
            b.box('wall',(x0+x1)*.5,nose,z-.024,x1-x0,.222,.042)
            b.box('slate',(x0+x1)*.5,nose,z-.059,x1-x0,.212,.009)
            for x in np.arange(x0+.36+.6*(j%2),x1-.2,1.204):
                b.box('seam',x,y,z+.003,.009,abs(step)-.022,.008)
                b.box('joint',x,nose,z-.124,.009,.208,.244)
            # A shallow tread let into each riser at the middle stairs.
            landing=nose+(.187 if south else -.187)
            b.box('warm',AXIS,landing,z-.174,5.211,.416,.096)
            b.box('trim',AXIS,landing,z-.114,5.24,.421,.036)
        if not WEB:
            v=edge-.152 if south else edge+.152
            for x in np.arange(x0+.485,x1-.332,.912):
                b.box('wall',x,v,-2.974,.896,.531,.536)
                b.box('bank',x,v,-3.188,.899,.573,.261)
                b.box('stone',x,v,-2.681,.904,.544,.089)
    for v in (-315.57,-296.79):
        b.box('bank',(x0+x1)*.5,v,-3.247,x1-x0,.56,1.13)
    b.slab('water',box(x0-.063,-315.61,x1+.075,-296.80),WATER_Z+.004)
    b.emit('Terraces | 南侧滨水台阶',RIVER)
    b.slab('water',BASIN,-.053)
    b.slab('slate',BASIN.buffer(.556,join_style='mitre').difference(BASIN),.159,-.328)
    for k in range(4):
        for y in [-424.83,-460.1]:
            b.box('edge',AXIS,y+(k+1)*.064,.125,10.62,.029,.097)
    b.slab('slate',BASIN,-.46)
    b.emit('Reflection pool | 南门镜池',PLAZAS,[1383215796])
    plaza_c=(AXIS,-378.71)
    b.post('granite',*plaza_c,.06,.104,17.11,128)
    for radius,thick,key in [(17.02,.439,'joint'),(16.48,.12,'gold'),(16.18,1.34,'slate'),(14.7,.429,'joint'),(14.1,.134,'gold')]:
        b.annulus(key,plaza_c,radius-thick,radius,.102,.118,n=144)
    if not WEB:
        for a in np.linspace(0,TAU,54,endpoint=False):
            b.box('seam',*polar(plaza_c,15.62,a,.121),2.61,.022,.014,a)
    b.slab('warm',FLAGS,.437,.02)
    for i in range(3):
        x=AXIS+(i-1)*2.17
        h=17.2-abs(i-1)*1.18
        b.post('flashing',x,-347.14,.34,h,.139,14,.046)
        b.post('gold',x,-347.14,h,h+.209,.066,10)
    b.emit('Forecourt and flagstaffs | 校前广场',PLAZAS)


def build():
    embankment()
    hardscape()
    terraces()
    markings()
