"""Yungu's south axis, the two reversed arches, the north gates and conference centre."""
from math import sin,cos,pi,sqrt,atan2
from random import Random
import numpy as np
from shapely import box,Polygon

from meshkit import Batch,WEB,polar,TAU,REF
import json
from surfaces import surface,mottled
from cinema import practical
from siteplan import AXIS,shape,coords,merge,rounded
from facade import Elevation,edges,curtain,granite_panel,rooftop_plant
from lettering import sign

AXIAL="07 · South campus | 南门与行政楼"
CONF="08 · Conference centre | 学术交流中心"
GATES="09 · Entrances | 南北门"


def inscription(b,x,y,z,angle=0.,size=1.):
    # Separate bronze strokes on the front face of the stone. The name is
    # geometry and casts its own shadow. It has no photo projected onto it.
    data=json.loads((REF/'portal-relief.json').read_text())
    for polygon in data['polygon_rings']:
        outline=Polygon(polygon[0],polygon[1:])
        start=len(b.xyz)
        b.slab('bronze',outline,.044,-.003,'bronzeEdge')
        for i in range(start,len(b.xyz)):
            u,v,t=b.xyz[i]
            b.xyz[i]=(x+size*(cos(angle)*u+sin(angle)*t),
                      y+size*(sin(angle)*u-cos(angle)*t),z+size*v)


def south_gate():
    surface('bronze','ce8d4e',.307,.717,coat=.186)
    surface('bronzeEdge','955f28',.331,.672)
    surface('graniteSign','bbb8b0',.69,.145)
    if not WEB:mottled('graniteSign','837e71','deddd7',144.,2,.083)
    b=Batch()
    c=AXIS
    front,rear=-481.28,-470.81
    w=22.1
    # The jambs, soffit and back reveal taper into a smaller white frame.
    inner_f,inner_r=w-.37,w-5.41
    top,low=12.13,11.69
    zback=10.42
    for side in (-1,1):
        def point(r,y,z):return (c+side*r,y,z)
        b.face('ivory',[point(w,front,.013),point(w,front,top),point(w,rear,top),point(w,rear,.013)])
        b.face('warm',[point(inner_f,front,.03),point(inner_r,rear,.03),point(inner_r,rear,zback),point(inner_f,front,low)])
        b.face('ivory',[point(w,rear,.03),point(inner_r,rear,.03),point(inner_r,rear,top),point(w,rear,top)])
        b.face('white',[point(w,front,.03),point(inner_f,front,.03),point(inner_f,front,top),point(w,front,top)])
        b.face('ivory',[point(w,rear,.02),point(inner_r,rear,.02),point(inner_f,front,.02),point(w,front,.02)])
        if not WEB:
            for r in np.linspace(.0,1,7):
                y=front+(rear-front)*r
                x=inner_f+(inner_r-inner_f)*r
                b.box('seam',c+side*(x-.009),y,(low+r*(zback-low))/2,.025,.022,low+r*(zback-low))
                b.box('seam',c+side*(w+.004),y,top/2,.022,.023,top)
            for h in np.arange(1.15,11.1,1.15):
                b.line("seam",point(inner_f-.009,front,h),point(inner_r-.009,rear,h),h,.016,.016)
                b.box("seam",c+side*(w+.006),(front+rear)/2,h,.02,rear-front,.018)
            b.box('glass3',c+side*(inner_r+.62),rear+.06,1.62,1.22,.104,3.)
            b.box('aluminium',c+side*(inner_r+.61),rear+.143,3.12,1.45,.24,.18)
    b.face('white',[(c-inner_f,front,low),(c+inner_f,front,low),(c+inner_r,rear,zback),(c-inner_r,rear,zback)])
    b.box("white",c,front+.11,top-.204,w*2,.24,.42)
    b.box("pearl",c,rear-.057,(top+zback)/2,2*w,.156,top-zback)
    b.box("stone",c,(front+rear)/2,top-.074,w*2,rear-front,.16)
    for j in (-1,1):
        b.box("fin",c+j*(w-.14),(front+rear)/2,top+.123,.267,rear-front,.313)
    if not WEB:
        for t in np.linspace(.02,.98,7):
            b.box("seam",c,front+(rear-front)*t,low+t*(zback-low)-.008,2*(inner_f+(inner_r-inner_f)*t),.024,.016)
        for t in np.linspace(-.99,.99,23):
            b.tube('seam',(c+inner_f*t,front,low-.006),(c+inner_r*t,rear,zback-.006),.011,4,cap=False)
        for x in np.linspace(c-w+1,c+w-1,27):
            b.box('flashing',x,(front+rear)/2,top+.024,.043,rear-front,.045)
        for x in np.linspace(c-14,c+14,8):
            b.post('pinlight',x,-475.48,10.962,11.01,.108,12)
            practical('Gate · canopy',(x,-475.4,10.71),322,area=(2.1,1.6))
    b.emit('South portal | 南校门',GATES,[1392542874],code='South gate',eave_height_m=top)
    y=-501.49
    b.box('slate',c,y,.217,8.72,.51,.187)
    b.box('graniteSign',c,y,.821,8.96,.631,1.02)
    b.box('graniteSign',c,y,1.338,8.922,.593,.015)
    b.emit('South name wall | 校名石',GATES,code='South inscription',panel_width_m=8.96)
    inscription(b,c,y-.3155,.311)
    if not WEB:
        for dx in (-2.4,-.8,.8,2.4):
            light=practical('Gate · Inscription',(c+dx,y-1.55,.435),31,
                            colour=(1.,.702,.443),area=(1.525,.247))
            light.rotation_euler.x=1.91
            b.box('wallLight',c+dx,y-1.55,.211,1.38,.193,.078)
    b.emit('西湖大学 | 南门铜字',GATES,code='South lettering',basis='Photographic dimensions · medai.lab.westlake.edu.cn')


def north_gate():
    b=Batch()
    # Four transverse white frames, paired on both sides of the main walk.
    for sign_ in [-1,1]:
        for j,(offset,z,d) in enumerate([(18.3,11.4,19.6),(34.4,9.8,16.)]):
            x=AXIS+offset*sign_
            y=507.6+1.8*j
            b.box('ivory',x,y,z-.77,5.71,d,1.54)
            for v in [y-d/2+1.51,y+d/2-1.51]:
                b.box('ivory',x,v,z/2,5.71,3.02,z)
                if not WEB:
                    for h in np.arange(2.,z,2.):
                        b.box('seam',x,v+1.51,h,5.71,.027,.029)
            b.box('ivory',x,y,z-.79,5.71,d,1.55)
            if not j:
                b.box('glass4',x,y,1.72,5.74,d,3.42)
                b.box('aluminium',x,y,3.47,5.82,d+.29,.158)
        for x in np.linspace(22.1,30.65,13):
            b.post('aluminium',AXIS+sign_*x,514,.02,2,.061,6)
    b.box('stone',AXIS,519.24,.783,10.23,.79,1.49)
    inscription(b,AXIS,519.636,.646,pi,.792)
    if not WEB:sign(b,'gold','WESTLAKE UNIVERSITY',AXIS,519.656,.357,.309,pi,.033,.094)
    b.emit('North portals | 北校门',GATES,code='North gate',basis="Visual estimate · UAD 2026, north entrance")


def arch_screen(e,inverted):
    L=e.length
    span=L*.5
    def profile(t):
        # The curved lower edge on the main front inverts on the garden facade.
        arch=1-(2*t-1)**2
        return 17.83-14.1*arch if inverted else .26+14.32*arch
    count=round(L/1.73)
    thickness=.83
    for j in range(count+1):
        t=j/count
        x=L*t
        bound=profile(t)
        low,top=(.1,bound) if inverted else (bound,18.32)
        w=.782 if j not in (0,count) else .64
        if j in [0,count]:low,top=.023,18.48
        e.bar('brick',x,-.54,(low+top)/2,w,1.41,top-low)
        e.bar('ivory',x,.21,(low+top)/2,w+.058,.21,top-low)
        if not WEB:
            for z in np.arange(2.37,top,2.37):
                if z>low+.03:e.bar("seam",x,.323,z,w,.021,.023)
    for j in range(78 if not WEB else 32):
        n=78 if not WEB else 32
        x0,x1=L*j/n,L*(j+1)/n
        h0,h1=profile(j/n),profile((j+1)/n)
        dz=-1 if inverted else 1
        for d,key in [(.386,'ivory'),(-1.31,'brick')]:
            e.b.face(key,[e.at(x0,d,h0-.58*dz),e.at(x1,d,h1-.58*dz),
                          e.at(x1,d,h1+.69*dz),e.at(x0,d,h0+.69*dz)])
        for t in [-.58,.69]:
            e.b.face('copper',[e.at(x0,.386,h0+t*dz),e.at(x1,.386,h1+t*dz),
                                e.at(x1,-1.31,h1+t*dz),e.at(x0,-1.31,h0+t*dz)])
        if not WEB:
            e.line("seam",(x0,.402,h0-.56*dz),(x0,.402,h0+.658*dz),.009,4)
    e.strip('ivory',-.241,18.218,1.29,.821,-.31)
    e.strip('fin',.365,18.65,.15,.083,-.307)
    e.steel(18.59,-.445,1.85,1.052,glass=True)


def dome(b,c):
    # Segmented stepped elliptical-in-section lantern with projecting, ribbed
    # silver caps and a blue-grey glass ring recessed under each lip.
    # The original crown rose to 29.15 m. The two iter20 roof envelopes
    # finish near 23.8 m, with wide, shallow tiers in the close flyover.
    radii=[18.38,17.54,16.14,14.27,12.8,9.13,4.67,1.44]
    heights=[18.917,19.89,20.82,21.69,22.45,23.10,23.61,23.79]
    sections=64 if WEB else 160
    b.post('aluminium',*c,18.45,18.956,radii[0]+.47,sections)
    for j in range(len(radii)-1):
        r0,r1=radii[j:j+2]
        low,high=heights[j:j+2]
        apron=(high-low)*.55
        start=r0+.102
        b.arc('glaze',c,r0,r0,low,high-apron-.065,n=sections)
        b.arc('domeCap',c,start+.338,r1,high-apron,high,n=sections)
        b.arc('white',c,start+.338,start+.338,high-apron-.135,high-apron,n=sections)
        b.arc('seam',c,r1,start+.338,high-.092,high-apron-.102,n=sections)
        b.arc('edge',c,r0,start+.338,high-apron-.112,high-apron-.101,n=sections)
        if not WEB:
            n=max(22,round(2*pi*r0/1.15))
            for i in range(n):
                a=i*TAU/n
                b.tube('seam',polar(c,start+.339,a,high-apron+.004),polar(c,r1,a,high+.006),.012,4,cap=False)
                b.tube('edge',polar(c,r0+.013,a,low),polar(c,r0+.013,a,high-apron-.083),.024,4,cap=False)
    b.post('fin',*c,23.72,23.83,1.48,48)
    b.annulus('edge',c,1.42,1.49,23.81,23.852,n=48)
    if not WEB:
        for k in range(24):
            a = k*TAU/24
            b.box('flashing',*polar(c,16.48,a,20.69),.32,.153,.12,a)
            b.box('frost',*polar(c,16.48,a,20.76),.21,.091,.052,a)


def roof_garden(b,cx,cy,w,d):
    # Laid pavers, perimeter drain, thin orange parapet rail and a small
    # service hatch are visible over the two garden facades.
    for e in edges(b,box(cx-w/2,cy-d/2,cx+w/2,cy+d/2)):
        e.strip('brick',-.51,18.755,.39,.24)
        e.strip('gravel',-1.17,18.755,.86,.088)
        if not WEB:
            for t in np.arange(.5,e.length-.34,.87):
                e.bar('granite',t,-2.32,18.768,.69,1.02,.116)
                e.bar('seam',t,-1.48,18.812,.031,.24,.019)
    for side in (-1,1):
        for j in range(4):
            b.box('granite',cx+side*(16.1+j*.82),cy+side*18.71,18.793,.66,1.02,.123)
    b.box('edge',cx+15.2,cy-18.84,18.94,2.06,2.83,.51)
    for j in range(10):
        b.box('flashing',cx+15.2,cy-20.13+j*.29,19.24,2.19,.213,.121)


def administration(wid,code):
    b=Batch()
    g=shape(wid)
    cx,cy=g.centroid.coords[0]
    x0,y0,x1,y1=g.bounds
    shell=box(x0+.2,y0+.2,x1-.2,y1-.2)
    inner=box(x0+4.57,y0+3.82,x1-4.57,y1-3.82)
    b.slab('shadowglass',inner.buffer(-.84,join_style='mitre'),17.47,.04)
    for j,e in enumerate(edges(b,inner)):
        curtain(e,[4.94,9.21,13.42,17.42],'link',wid+j,columns=1.54,ends=False,recess=.12)
        if abs(e.s)<.4:
            if code=='A2':
                for z in [4.12,8.48,12.94]:
                    e.strip('brick',.096,z,.642,2.246)
                e.bar('brick',e.length*.61,.209,6.38,e.length*.45,.95,8.7)
            else:
                for p in np.linspace(.121,e.length-.12,44):
                    e.bar('aluminium',p,.082,9,.137,.397,17.64)
        else:
            e.strip('brick',.141,14.65,.74,1.2)
            e.strip('glass4',.16,2.03,.114,3.08)
    b.box('brick',cx,cy,17.73,x1-x0-.24,y1-y0-.24,1.16)
    b.box('turf',cx,cy,18.49,x1-x0-.94,y1-y0-.94,.48)
    for e in edges(b,shell):
        inverted=abs(e.s)<.4
        arch_screen(e,inverted)
        if not WEB:
            for x in np.arange(.52,e.length-.2,1.05):
                e.bar('seam',x,.409,18.217,.019,.024,.803)
        if not inverted:
            for u in range(-2,3):
                e.bar('flashing',e.length/2+1.61*u,-3.89,1.811,.104,.51,3.628)
            e.bar('lineLight',e.length/2,-3.21,4.29,12.01,.49,.22)
            practical(f'{code} · gate',e.at(e.length*.5,-1.26,9.6),673,area=(5,4))
    roof_garden(b,cx,cy,x1-x0-.4,y1-y0-.4)
    b.emit(f'{code} · Curved garden facade | 拱形立面',AXIAL,[wid],code=code,origin=(cx,cy,0))
    dome(b,(cx,cy))
    b.emit(f'{code} · Layered dome | 阶梯穹顶',AXIAL,[wid],code=code,origin=(cx,cy,0))



def conference():
    b=Batch()
    podium=shape(1084289996)
    b.slab('granite',podium,12.44,11.58,'ivory')
    b.slab('turf',podium.buffer(-2.15),12.58,12.36)
    b.slab('darkglass',podium.buffer(-.96,join_style='mitre'),11.63,.132)
    for k,e in enumerate(edges(b,podium)):
        if e.length<16.2:
            e.strip('warm',-.08,6.01,1.23,12.02)
        else:
            curtain(e,[5.54,11.76],'book',k,recess=.76)
            e.strip('stone',-.176,9.4,1.13,3.53)
        e.strip('flashing',0,12.628,.315,.241)
    # The exchange centre has a sedum roof with a screened service bay,
    # visible at 00:15. Leave the elliptical tower footprint clear.
    green = podium.buffer(-2.12).difference(shape(1392542876).buffer(1.08))
    plant_room = box(129.1,-462.2,157.9,-442.6)
    beds = green.difference(plant_room.buffer(1.13,join_style='mitre'))
    b.slab('gravel',green,12.61,12.54)
    for x in np.arange(117.,210.,7.83):
        for y in np.arange(-477.,-422.,8.51):
            bed = beds.intersection(box(x,y,x+7.36,y+8.02))
            if bed.area>2.0:
                b.slab('sedum',bed,12.74,12.59,'stone')
    rooftop_plant(b,143.5,-452.41,12.62,28.,19.,0,463,False)
    for x in np.arange(129.1,158.,.615 if not WEB else 1.19):
        b.box('aluminium',x,-452.4,16.86,.267,19.63,.26)
    for y in (-462.1,-452.4,-442.7):
        b.box('edge',143.5,y,16.66,28.94,.137,.22)
        for x in (129.14,136.32,143.5,150.68,157.86):
            b.box('flashing',x,y,14.64,.121,.149,4.12)
    b.emit('Conference · Podium | 交流中心裙楼',CONF,[1084289996],code='B')
    shell=shape(1392542876)
    c=shell.centroid.coords[0]
    n=46 if WEB else 104
    outer=shell.exterior
    # Pilot the elliptical fins from the non-axis-aligned mapped footprint.
    points=[outer.interpolate(i/n,normalized=True).coords[0] for i in range(n)]
    shell=Polygon(points)
    b.slab('shadowglass',shell.buffer(-.319),78.47,.1)
    rng=Random(54)
    zlist=np.r_[.058,6.5,12.83,np.linspace(17.0,75.7,15),78.51]
    for k,e in enumerate(edges(b,shell)):
        for j,(z0,z1) in enumerate(zip(zlist,zlist[1:])):
            e.pane('hotelGlass' if rng.random()<.66 else rng.choice(['glass4','glass6','glass7']),
                   0,e.length,0,z0,z1)
            if not WEB:
                e.strip('edge',.022,z1-.14,.12,.292,-.006)
                e.strip('pearl',.028,z1-.719,.148,.627)
                if j%2==0:
                    e.strip('fin',.219,z1,.637,.227,-.014)
            if j%2==0:
                e.strip('ivory',.354,z1-.27,.621,.182,-.016)
        e.bar('ivory',0,.137,39.344,.196,.506,78.66)
        if not WEB:
            for offset in (.33,.66):
                e.bar('fin',offset*e.length,.092,39.344,.069,.339,78.66)
    b.slab('roof',shell,78.981,78.13,'pearl')
    b.slab('fin',shell.difference(shell.buffer(-.47)),79.59,78.931)
    rooftop_plant(b,192.,-445.,79.,19.86,9.7,-1.06,564,False)
    if not WEB:
        for i in range(8):
            x,y=points[round(i*n/8)]
            b.post('aluminium',x,y,79.33,80.86,.063,7)
    b.emit('Conference · Elliptical tower | 交流中心主楼',CONF,[1392542876,1392542875],code='B',origin=(*c,0))


def build():
    surface('domeCap','e4e2da',.41,.184,coat=.126)
    surface('hotelGlass','709aa5',.161,.49,('f3dca1',.01,.061),coat=.51)
    surface('sedum','888548',.93,.01)
    if not WEB:
        mottled('sedum','4a4c24','aea65e',2.06,4,.46)
        mottled('domeCap','cccac6','f4f3ed',.88,3,.054)
    south_gate()
    north_gate()
    administration(1084289998,'A1')
    administration(1084289997,'A2')
    conference()
