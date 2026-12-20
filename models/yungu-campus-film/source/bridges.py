"""River crossings built from the same centre lines as the terrain cutouts."""
from math import pi,cos,sin,sqrt,hypot,atan2
import numpy as np
from shapely import box,LineString,Point
from meshkit import Batch,WEB,TAU
from siteplan import BRIDGES,CHANNEL,CAMPUS,WAYS,merge,curves
from ground import WATER_Z
from cinema import practical
from south_bridges import SOUTH_ARCHES, build_south_arch

GROUP="21 · Water crossings | 桥梁"
EAST_IDS=[1089412877,1421667863,1421667864,1421667866,1467716360]
ARCH_IDS=[1467716366,1467716332,1421667868]
CROSSING_GROUPS={
    'East · Y1':EAST_IDS,'East · Y2':EAST_IDS,'East · fork':EAST_IDS,
    'North · 17':[1467716347],'West · S':[1087634259]}
WIRE_IDS=[1467716366]


def lattice_tunnel(b,station,half,total):
    """The western FPV pass reaches the first hoop just after 74 seconds."""
    # In the footage the lattice continues past the east waterline. Use
    # the approach paving, not the channel intersection, to station the ribs.
    first,last=total*.398,total*.884
    radius=half-.126
    divisions=24
    count=14
    def point(t,u,h):
        x,y,a,z=station(t)
        return (x-u*sin(a),y+u*cos(a),z+h)

    previous=None
    for j,t in enumerate(np.linspace(first,last,count+1)):
        ring=[point(t,radius*cos(a),1.018+3.163*sin(a))
              for a in np.linspace(0,pi,divisions+1)]
        for u in (-radius,radius):
            b.tube('ivory',point(t,u,0),point(t,u,1.039),.072,8)
            b.tube('edge',point(t,u,0),point(t,u,.192),.117,8)
        for i in range(divisions):
            b.tube('ivory',ring[i],ring[i+1],.083 if j in (0,count) else .055,8,cap=False)
        if previous:
            for i in range(0,divisions,2):
                b.tube('pearl',previous[i],ring[i+2],.026,5,cap=False)
                b.tube('pearl',previous[i+2],ring[i],.026,5,cap=False)
            for i in (0,divisions//2,divisions):
                b.tube('flashing',previous[i],ring[i],.033,6,cap=False)
        previous=ring

    for t,sign in ((first,-1),(last,1)):
        x,y,a,z=station(t)
        b.box('edge',x,y,z+.009,.065,2*half-.24,.021,a)
        for k in range(2):
            q=t+sign*(1.83+1.35*k)
            for j in range(4):
                u=(k-.5)*2.31+(j-1.5)*.408
                b.box('stone',*point(q,u,.008),1.69,.365,.019,a)
                b.box('slate',*point(q,u+.191,.011),1.69,.042,.021,a)
        b.post('edge',*point(t+sign*1.946,.18,0)[:2],z-.023,z+.029,.259,20)


def build_crossing(wid,line,width):
    if wid in SOUTH_ARCHES:
        return build_south_arch(wid,line,width,GROUP)
    b=Batch()
    ribbon=isinstance(wid,str) and wid.startswith("East")
    north=wid=='North · 17'
    red=wid=='West · S' or wid==1467502016
    foot=isinstance(wid,str) or WAYS[wid]["tags"].get("highway")=="footway"
    if wid in WIRE_IDS:foot=True
    wide=width>7.8 and not foot
    inside=line.centroid.within(CAMPUS)
    if not inside and line.distance(CAMPUS)>7.5:
        inside=False
    if isinstance(wid,str):
        tag=wid
    elif wid in WIRE_IDS:
        tag='Lattice canopy | 格构拱桥'
    else:tag='Pedestrian bridge | 步桥' if foot else 'Road bridge | 车行桥'
    total=line.length
    segments=max(7,round(total/(2.82 if WEB else 1.72)))
    stations=np.linspace(0,total,segments+1)
    if north:
        # Pin both ends of the light well at identical stations in both LODs.
        stations=np.union1d(stations,[total*.581,total*.701])
        segments=len(stations)-1
    deck='paving' if foot else 'asphalt'
    amplitude=1.18 if north else 1.62 if ribbon else .53 if red else .43
    if red:deck='track'
    others=None
    if ribbon:
        others=merge([other.buffer(d*.5+.37) for name,(other,d) in BRIDGES.items()
                       if name!=wid and str(name).startswith('East')])
    # Under-deck haunches are centred on each channel. The waterline and deck
    # anchors are independent; no solid extrusion runs across the river itself.
    channels=[]
    for segment in curves(line.intersection(CHANNEL)):
        start=line.project(Point(segment.coords[0]))
        end=line.project(Point(segment.coords[-1]))
        if end-start>4:
            channels.append((start,end))
    def station(t):
        p=line.interpolate(t)
        pp=line.interpolate(max(0,t-.3))
        qq=line.interpolate(min(total,t+.3))
        a=atan2(qq.y-pp.y,qq.x-pp.x)
        elev=.109+amplitude*sin(t/total*pi)**2
        if wid in WIRE_IDS:
            # Iter20 bridge 11 has a nearly level paved deck at +0.12 m.
            elev=.085+.035*sin(t/total*pi)**2
        if ribbon:elev=.108+amplitude*sin(pi*max(0.,(t-46)/(total-46)))**2
        if wid=='East · fork':elev=.111
        return p.x,p.y,a,elev
    poses=[station(t) for t in stations]
    def knot(k,u,h):
        x,y,a,z=poses[k]
        return x-u*sin(a),y+u*cos(a),z+h
    def haunch(t):
        if not channels:return .88
        val=2.96
        for lo,hi in channels:
            midpoint=(lo+hi)*.5
            fraction=min(1.,abs(t-midpoint)/((hi-lo)*.54+1.74))
            val=min(val,.74+2.6*fraction**3.2)
        if north or ribbon:
            dist=43 if north else 109 if wid=='East · Y1' else 79
            val=min(val,.652+.036*max(0.,abs(t-dist)-4.8)**2)
        return val
    half=width*.5
    lanes=[(-half,half)]
    for j in range(segments):
        k=j+1
        t=(stations[j]+stations[k])/2
        z_a,z_b=haunch(stations[j]),haunch(stations[k])
        split=north and total*.581<t<total*.701
        lanes=[(-half,-2.65),(2.65,half)] if split else [(-half,half)]
        for lo,hi in lanes:
            b.face(deck,[knot(j,lo,0),knot(k,lo,0),knot(k,hi,0),knot(j,hi,0)])
            inner_lo=lo+.688
            inner_hi=hi-.688
            b.face("stone",[knot(j,inner_lo,-z_a),knot(j,inner_hi,-z_a),
                           knot(k,inner_hi,-z_b),knot(k,inner_lo,-z_b)])
            for side,u in [(-1,lo),(1,hi)]:
                inner=u-side*.688
                b.face('white',[knot(j,u,.008),knot(k,u,.008),knot(k,u,-.492),knot(j,u,-.492)])
                b.face('warm',[knot(j,u,-.492),knot(k,u,-.492),knot(k,inner,-z_b),knot(j,inner,-z_a)])
                # Avoid rails across intersections of the east fork.
                p=knot(j,u,0)
                if others is not None and others.covers(Point(p[:2])):continue
                h=1.105
                rail='wood' if foot and not north else 'flashing'
                b.tube(rail,knot(j,u,h),knot(k,u,h),.059 if foot else .074,7,cap=False)
                b.tube('pearl',knot(j,u,.006),knot(j,u,h),.042 if foot else .068,6)
                if wide:
                    b.face('sidewalk',[knot(j,u,.14),knot(k,u,.14),
                          knot(k,u-side*1.256,.14),knot(j,u-side*1.256,.14)])
                    b.face('ivory',[knot(j,u-side*1.256,.14),knot(k,u-side*1.256,.14),
                          knot(k,u-side*1.256,0),knot(j,u-side*1.256,0)])
                if wid in WIRE_IDS:
                    for z in np.linspace(.153,.966,8):
                        b.tube('flashing',knot(j,u,z),knot(k,u,z),.017,5,cap=False)
                    continue
                if north or ribbon:
                    b.face('vision',[knot(j,u,.117),knot(k,u,.117),knot(k,u,h-.04),knot(j,u,h-.04)])
                    b.tube('aluminium',knot(j,u,.098),knot(k,u,.098),.045,5,cap=False)
                    if not WEB and north:
                        t=(stations[j]+stations[k])*.5
                        x,y,angle,z=station(t)
                        b.post('flashing',x-sin(angle)*u,y+cos(angle)*u,z,z+h,.031,7)
                elif WEB:
                    continue
                else:
                    for z in np.linspace(.21,.95,7 if foot else 4):
                        b.tube('flashing',knot(j,u,z),knot(k,u,z),.014 if foot else .026,5,cap=False)
                b.tube('lineLight',knot(j,u-side*.018,.867),knot(k,u-side*.018,.867),.019,4,cap=False)
                if j%9==2 and inside:
                    practical('Bridge · edge wash',knot(j,u+.06,.77),17.2,radius=.52)
        if wide and j%3==1:
            b.tube('yellow',knot(j,0,.022),knot(k,0,.022),.052,4,cap=False)
        if not WEB and foot and j%2==0:
            for lo,hi in lanes:
                b.tube('seam',knot(j,lo,.003),knot(j,hi,.003),.012,4,cap=False)
    for begin,end in channels:
        for t in [begin-.48,end+.48]:
            if (north or ribbon) and abs(t-(43 if north else 109 if wid=='East · Y1' else 79))<5.65:continue
            x,y,angle,h=station(min(total,max(0,t)))
            b.box('wall',x,y,-2.412,1.42,width-.76,3.33,angle)
    for end in [0,segments]:
        b.face('stone',[knot(end,-half,0),knot(end,half,0),knot(end,half,-.574),knot(end,-half,-.574)])
    if north:
        # HY-BR-18: keep the centre opening and a supported stone tree bed
        # at the southern approach. Side lanes remain continuous.
        x,y,a,z=station(total*.545)
        b.box('stone',x,y,z+.056,6.62,4.76,.56,a)
        b.box('soil',x,y,z+.329,6.05,4.24,.146,a)
        b.box('turf',x,y,z+.425,5.95,4.12,.098,a)
        for side in (-1,1):
            b.box('granite',x-side*2.236*sin(a),y+side*2.236*cos(a),z+.447,6.61,.316,.33,a)
            b.box('granite',x+side*3.149*cos(a),y+side*3.149*sin(a),z+.447,.312,4.21,.33,a)
            for k in range(3):
                u=side*(2.104+k*.121)
                b.box('wood',x-u*sin(a),y+u*cos(a),z+.656,4.7,.11,.085,a)
        for t in (.581,.701):
            x,y,a,z=station(t*total)
            for side in (-1,1):
                u=side*3.25
                b.box('wall',x-u*sin(a),y+u*cos(a),(-4.16+z)/2-.28,1.12,.94,z+3.69,a)
            b.box('warm',x,y,z+.28,.3,7.27,.6,a)
            b.box('fin',x,y,z+1.07,.093,7.48,.091,a)
    if wid in WIRE_IDS:
        lattice_tunnel(b,station,half,total)
    ids=[wid] if isinstance(wid,int) else CROSSING_GROUPS[wid]
    b.emit(tag,GROUP,ids,width_m=width,plan_length_m=round(total,2),
           note="One deck segment. Branches and highway carriageways are not bridge counts.")


def build():
    for wid,(line,width) in BRIDGES.items():
        build_crossing(wid,line,width)
