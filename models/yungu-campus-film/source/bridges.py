"""River crossings built from the same centre lines as the terrain cutouts."""
from math import pi,cos,sin,sqrt,hypot,atan2
import numpy as np
from shapely import box,LineString,Point
from meshkit import Batch,WEB,TAU
from siteplan import BRIDGES,CHANNEL,CAMPUS,WAYS,merge,curves
from ground import WATER_Z
from cinema import practical

GROUP="21 · Water crossings | 桥梁"
EAST_IDS=[1089412877,1421667863,1421667864,1421667866,1467716360]
ARCH_IDS=[1467716366,1467716332,1421667868]
CROSSING_GROUPS={
    'East · Y1':EAST_IDS,'East · Y2':EAST_IDS,'East · fork':EAST_IDS,
    'North · 17':[1467716347],'West · S':[1087634259]}
WIRE_IDS=[1467716366]


def build_crossing(wid,line,width):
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
                if WEB:continue
                if north:
                    for dz in [.124,.93]:
                        b.tube('stone',knot(j,u,dz),knot(k,u,dz),.116,5,cap=False)
                    for d in [0,.5]:
                        a1,a2=knot(j,u,.1),knot(k,u,.1)
                        x=a1[0]*(1-d)+a2[0]*d
                        y=a1[1]*(1-d)+a2[1]*d
                        z=a1[2]*(1-d)+a2[2]*d
                        b.post('stone',x,y,z,z+1.01,.116,6)
                elif ribbon:
                    b.face('vision',[knot(j,u,.117),knot(k,u,.117),knot(k,u,h-.04),knot(j,u,h-.04)])
                    b.tube('aluminium',knot(j,u,.098),knot(k,u,.098),.045,5,cap=False)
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
        # The 17 bridge carries a central planting/light well, seen from the tower.
        for t in (.581,.701):
            x,y,a,z=station(t*total)
            b.box('warm',x,y,z+.28,.3,7.27,.6,a)
            b.box('fin',x,y,z+1.07,.093,7.48,.091,a)
    if wid in WIRE_IDS:
        begin,end=channels[0] if channels else (0,total)
        mid=(begin+end)*.5
        span=min(36.,end-begin+9.9)
        n=round(span/2.27)
        prev=None
        radius=half-.132
        for j,t in enumerate(np.linspace(max(0,mid-span*.5),min(total,mid+span*.5),n+1)):
            x,y,a,z=station(t)
            ring=[]
            for h in range(29):
                u=radius*cos(h*pi/28)
                v=radius*sin(h*pi/28)
                ring.append((x-u*sin(a),y+u*cos(a),z+.84+v))
            for i,(p,q) in enumerate(zip(ring,ring[1:])):
                b.tube('ivory',p,q,.082 if j in [0,n] else .064,8,cap=False)
                if prev and i%2==0:
                    b.tube('pearl',prev[i],p,.037,6,cap=False)
                    if not WEB and (j+i//2)%2==0:
                        b.tube('pearl',prev[i+2],p,.025,5,cap=False)
            prev=ring
    ids=[wid] if isinstance(wid,int) else CROSSING_GROUPS[wid]
    b.emit(tag,GROUP,ids,width_m=width,plan_length_m=round(total,2),
           note="One deck segment. Branches and highway carriageways are not bridge counts.")


def build():
    for wid,(line,width) in BRIDGES.items():
        build_crossing(wid,line,width)
