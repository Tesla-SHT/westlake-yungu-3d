"""Stepped library and the split titanium landmark, on the projected map frame."""
from math import pi,radians,sin,cos,atan2,hypot
import random
import numpy as np
from shapely import box, Point

from meshkit import Batch,WEB,TAU,polar,MAT
from facade import edges,curtain,Elevation
from cinema import practical
from siteplan import circle,TOWER,merge
from lettering import sign
from surfaces import surface,daylight_keys,rgb,shader

GROUP="06 · E12 | 图书中心与光锥"
IDs=[1087909084,1087909093,1087909094]
# X and Z follow the UAD elevation scaled by the 108 m spire. The setbacks
# were fitted in eight orbit views, then checked in separate FPV frames.
TIERS=[
    (-138.4,156.52,-64.9,224.35,0.,[5.91,11.60]),
    (-141.7,166.24,-72.15,227.52,11.47,[16.68,21.45,26.01]),
    (-144.9,175.8,-90.0,230.67,25.82,[31.08,35.81,39.61])
]
DECK=merge([box(-138.41,156.51,-38.27,224.36),box(-63.92,204.2,-27.36,226.93),
            box(-128.5,150.2,-57.0,161.99)]).difference(circle(*TOWER,13.32,56))
# The stair landing shares the deck edge. Cut the sloping runs out of the solid.
DECK=DECK.difference(box(-54.25,145.98,-42.35,169.79)).difference(box(-127.4,150.1,-100.28,157.75))
DECK2=merge([box(-138.4,156.52,-63.13,224.35),box(-74.4,216.43,-27.36,226.94)])
# The stair turns into the setback rather than running through its front wall.
TURN = box(-80.08, 155.84, -75.74, 162.4)
VESTIBULE = box(-81.65, 165.1, -74.17, 168.48)
DECK2 = DECK2.difference(TURN)
GARDENS=[
    (-68.9,164.68,2.34,14.1,12.16),(-67.6,193.46,3.41,26.9,12.16),
    (-136.3,161.42,2.26,7.35,12.16),(-88.42,160.65,12.24,2.52,12.16),
    (-60.28,166.13,5.11,11.41,5.81),(-54.52,175.41,6.21,6.32,5.81),
    (-54.,203.08,5.8,5.36,5.81),(-32.7,215.9,4.8,6.0,5.81),
    (-114.,171.02,43.93,2.46,26.57),(-77.,210.73,2.45,24.1,26.57),
    (-77.24,186.,2.12,14.,26.57),(-83.12,181.11,2.66,21.42,26.57),
    (-58.5,212.81,6.03,8.54,5.81),(-54.53,197.11,10.65,3.52,5.81),
    (-54.53,180.05,8.28,2.21,5.81)
]


def emit(b,label):
    return b.emit("E12 · "+label,GROUP,IDs,origin=(-102,196,0),code="E12")


def tower():
    c=TOWER
    b=Batch()
    if not WEB:
        # The west and east halves terminate at different heights. Their
        # observation bands are staggered. Only the fin on the west reaches 108 m.
        surface('tip','c9c6bd',.34,.62,('ffd59d',.0,.184))
    else:surface('tip','d4d3d3',.38,.6)
    profile=[(.08,5.59),(5,5.93),(13.1,6.26),(22,6.54),(32,6.75),
             (40,6.81),(48,6.79),(58,6.66),(69,6.33),(78,5.94),(84,5.51),
             (86.7,5.32),(92,4.53),(97,3.71),(102,2.66),(105.6,1.58),(107.2,.74),(108,.04)]
    rot=radians(86.0)
    def radius(z):
        lengths,rr=zip(*profile)
        return float(np.interp(z,lengths,rr))
    def slice_set(low,top):
        return [low]+[z for z,r in profile if low<z<top]+[top]
    for j,(begin,end,levels) in enumerate([
          (rot,rot+pi,[(.08,54.86,'beacon'),(54.86,56.52,'shadowglass'),
                        (56.52,86.77,'beacon'),(86.77,108,'tip')]),
          (rot+pi,rot+TAU,[(.08,33.6,'beacon'),(33.6,35.14,'shadowglass'),
                           (35.14,84.08,'beacon'),(84.08,85.45,'shadowglass')])]):
        panels=30 if WEB else 48
        for low,top,mat in levels:
            section=slice_set(low,top)
            for bottom,hi in zip(section,section[1:]):
                r0,r1=radius(bottom),radius(hi)
                if mat=='shadowglass':r0,r1=r0-.22,r1-.22
                b.arc(mat,c,r0,r1,bottom,hi,begin,end,panels)
                if not WEB:
                    for i,a in enumerate(np.linspace(begin,end,panels+1)):
                        wid=.032 if i not in [0,panels] else .07
                        ofs=.015 if mat=='shadowglass' else .047
                        if bottom<107.2:
                            b.tube('beaconShade' if mat!='shadowglass' else 'fin',
                                   polar(c,r0+ofs,a,bottom),polar(c,r1+ofs,a,hi),wid,4,
                                   cap=False,smooth=False)
                            if mat!='shadowglass' and i%2==0 and hi<89:
                                b.tube('fin',polar(c,r0+ofs,a+.009,bottom),
                                       polar(c,r1+ofs,a+.009,hi),.014,4,cap=False)
            if mat=='shadowglass':
                for z in [low,top]:
                    b.annulus('beaconShade',c,radius(z)-.29,radius(z)+.122,z-.08,z+.08,begin,end,panels)
                    b.annulus('towerLight',c,radius(z)+.125,radius(z)+.158,z+.025,z+.096,begin,end,panels)
        if not WEB:
            for h in np.arange(4.25,levels[-1][1]-.5,4.17):
                b.arc('beaconShade',c,radius(h)+.026,radius(h)+.026,h,h+.024,begin,end,panels)
    # A sealed, folded median face continues above the lower termination.
    top_levels=slice_set(84.96,108)
    for low,high in zip(top_levels,top_levels[1:]):
        b.face('beaconCap',[polar(c,radius(low),rot+pi,low),polar(c,radius(low),rot,low),
                            polar(c,radius(high),rot,high),polar(c,radius(high),rot+pi,high)])
        if not WEB:
            for i in np.arange(-.85,.91,.16):
                p=polar(c,radius(low)*i,rot,low)
                q=polar(c,radius(high)*i,rot,high)
                b.tube('beaconShade',p,q,.018,4,cap=False)
    b.arc('aluminium',c,5.56,.01,85.45,85.45,rot+pi,rot+TAU,48)
    for a in (rot,rot+pi):
        for (z,r),(z2,r2) in zip(profile,profile[1:]):
            b.tube('beaconShade',polar(c,r+.013,a,z),polar(c,r2+.013,a,z2),.087,6)
    b.post('edge',*c,-.17,.26,5.92,72)
    b.annulus('stone',c,5.83,6.33,.035,.17,n=96)
    b.annulus("lineLight",c,5.66,5.93,.26,.318,n=96)
    if not WEB:
        for a in np.linspace(0,TAU,9)[:-1]:
            practical('E12 · Titanium wash',polar(c,7.38,a,1.46),285,radius=.84)
        # Narrow grazing highlights similar to those above the plaza. The
        # split tip is illuminated by the same beams as the shaft.
        for theta in (-pi*.75,-pi*.38,.138*pi,.68*pi):
            fixture=practical('E12 · Vertical graze',polar(c,11.4,theta,44.7),
                                1265,(1.,.585,.354),area=(5.73,78.61))
            fixture.rotation_euler=(pi/2,0,theta+pi/2)
        practical('E12 · Tip',(*c,92.7),1293,radius=4.)
    b.emit("E12 · 108 m titanium beacon | 标志塔",GROUP,[1087909092],origin=(*c,0),
           code="E12",apex_m=108.,surface="Titanium · photo-derived panel spacing")


def stairs(b,start,end,width,base,top,rails=True):
    x,y=start
    dx,dy=end[0]-x,end[1]-y
    a=atan2(dy,dx)
    length=hypot(dx,dy)
    count=max(2,round((top-base)/.154))
    riser=(top-base)/count
    tread=length/count
    if WEB:
        count=max(3,count//3)
        riser=(top-base)/count
        tread=length/count
    for i in range(count):
        h=riser*(i+1)
        b.box('granite',x+dx*(i+.5)/count,y+dy*(i+.5)/count,base+h/2,
             tread+.008,width,h,a)
        if not WEB:
            b.box('edge',x+dx*i/count,y+dy*i/count,base+h-.05,.023,width-.04,.024,a)
    if not rails:return
    for sign_ in (-1,1):
        d=width*.5*sign_
        ox,oy=-sin(a)*d,cos(a)*d
        def v(t,z,h):
            return (x+dx*t+ox-sin(a)*h,y+dy*t+oy+cos(a)*h,base+t*(top-base)+z)
        for h in [-.18,.18]:
            b.face('ivory',[v(0,.0,h),v(1,-1.13,h),v(1,.225,h),v(0,.225,h)])
        b.face('warm',[v(0,.225,-.18),v(1,.225,-.18),v(1,.225,.18),v(0,.225,.18)])
        b.tube('flashing',v(0,1.123,0),v(1,1.123,0),.045,6)
        if not WEB:
            b.face('vision',[v(0,.21,0),v(1,.21,0),v(1,1.125,0),v(0,1.125,0)])
            for u in np.linspace(0,1,max(2,round(length/1.65))):
                b.tube('flashing',v(u,.224,0),v(u,1.123,0),.027,6)


def library_flights(b, start, end, width, base, top, flights):
    """Solid steps and level rests. The GLB and Blender share every tread."""
    dx,dy=end[0]-start[0],end[1]-start[1]
    length=hypot(dx,dy)
    angle=atan2(dy,dx)
    rest=1.65
    rise=(top-base)/sum(flights)
    run=(length-rest*(len(flights)-1))/sum(flights)
    if run<.30 or rise>.18:
        raise ValueError("Check the library landing positions")
    def point(t,offset,h):
        return (start[0]+(t*dx-offset*dy)/length,
                start[1]+(t*dy+offset*dx)/length,h)
    def step(t,length_,h,material):
        b.box(material,*point(t+length_/2,0,(base+h)/2),length_+.002,width,h-base,angle)
        if not WEB:
            b.box('edge',*point(t+.035,0,h-.009),.052,width-.08,.03,angle)
    distance=0.
    level=base
    path=[(0.,level)]
    for j,count in enumerate(flights):
        if j:
            step(distance,rest,level,'paving')
            distance+=rest
            path.append((distance,level))
        for _ in range(count):
            level+=rise
            step(distance,run,level,'granite')
            distance+=run
        path.append((distance,level))
    for side in (-1,1):
        offset=side*(width/2-.06)
        for (t0,h0),(t1,h1) in zip(path,path[1:]):
            edge=point(t0,offset,h0)
            finish=point(t1,offset,h1)
            b.tube('flashing',(*edge[:2],h0+1.105),(*finish[:2],h1+1.105),.047,8)
            b.face('vision',[point(t0,offset,h0+.17),point(t1,offset,h1+.17),
                             point(t1,offset,h1+1.062),point(t0,offset,h0+1.062)])
            b.tube('ivory',point(t0,offset,h0+.16),point(t1,offset,h1+.16),.105,8)
            posts=max(1,round((t1-t0)/1.62))
            for u in np.linspace(0.,1.,posts,endpoint=False):
                z=h0+(h1-h0)*u
                b.post('flashing',*point(t0+(t1-t0)*u,offset,z)[:2],z,z+1.11,.038,7)
        b.post('flashing',*point(length,offset,top)[:2],top,top+1.11,.038,7)


def third_floor_entry(b):
    # A shaded return on the third floor. The glazed doors close the model
    # at the threshold. No inferred interior circulation beyond this point.
    for x in (-81.65,-74.17):
        b.box('ivory',x,167.27,14.26,.21,2.74,4.22)
    b.block('warm',-81.76,165.65,-74.06,168.65,16.22,16.55)
    b.block('rubber',-80.51,166.23,-75.31,168.22,12.155,12.186)
    for j in range(6):
        x=-81.45+(j+.5)*1.18
        b.box('glass4' if j in (0,5) else 'glass1',x,168.21,14.19,1.164,.077,4.02)
        b.box('flashing',x-.586,168.13,14.19,.075,.14,4.04)
        b.box('frost',x,168.1,13.32,1.11,.035,.067)
        if j in (2,3):
            b.box('pearl',x+(.48 if j==2 else -.48),168.024,13.58,.04,.063,1.38)
    b.box('flashing',-77.91,168.135,15.49,7.24,.15,.134)
    b.box('lineLight',-77.91,166.07,16.176,6.72,.073,.052)


def stair_access(b):
    # V44 steps.library44, fitted to this model's existing terrace levels.
    library_flights(b,(-48.3,146.29),(-48.3,169.79),11.90,.065,5.81,(14,13,14))
    library_flights(b,(-52.7,247.11),(-52.7,226.93),6.02,.062,5.81,(14,13,13))
    library_flights(b,(-121.28,154.21),(-100.28,154.21),7.08,.054,5.81,(14,13,13))
    library_flights(b,(-98.4,154.12),(-80.08,154.12),3.44,5.81,10.043,(14,14))
    b.block('paving',-80.08,152.4,-75.74,155.84,5.81,10.043)
    b.block('ivory',-80.08,155.84,-75.74,162.4,5.81,10.043)
    # The west flight ends at a level return before the narrower flights.
    Elevation(b,(-100.28,150.59),(-98.42,150.59)).steel(5.81,glass=True)
    Elevation(b,(-98.42,150.59),(-98.42,152.4)).steel(5.81,glass=True)
    library_flights(b,(-77.91,155.84),(-77.91,162.4),4.34,10.043,12.159,(14,))
    Elevation(b,(-80.08,152.4),(-75.74,152.4)).steel(10.043,glass=True)
    Elevation(b,(-75.74,152.4),(-75.74,155.84)).steel(10.043,glass=True)
    # Short supports leave the north approach clear down the centre.
    for x in (-56.16,-49.24):
        for y in (227.61,233.87,240.13,246.39):
            b.box('white',x,y,5.758,.31,.38,11.45)
        b.box('ivory',x,236.96,11.37,.41,20.1,.58)
    b.block('paving',-56.54,226.94,-48.86,247.,11.52,11.87)
    b.box('lineLight',-52.7,236.96,11.488,.108,19.8,.052)


def entry(b):
    # Transparent entry frame, grilles, pull handles and an inset charcoal mat.
    e=Elevation(b,(-63.13,175.24),(-63.13,201.92))
    e.strip('white',.12,10.297,.96,.69)
    for x in (.293,e.length-.293):
        e.bar('white',x,.13,8.098,.68,.932,4.68)
    for k in range(8):
        x=e.length*.5+(k-3.5)*1.216
        e.sheet('glass4' if k in (0,7) else 'glass1',x,.185,7.632,1.193,3.523)
        e.bar('flashing',x-.594,.223,7.621,.076,.149,3.606)
        e.bar('edge',x,.251,6.052,1.193,.162,.34)
        e.bar('lineLight',x,.203,9.388,1.174,.067,.057)
        sign_=(-1)**k
        e.bar('pearl',x+sign_*.458,.319,7.442,.038,.06,1.629)
        e.bar('frost',x,.211,6.968,1.121,.016,.069)
    e.bar('warm',e.length/2,.95,9.61,11.435,2.618,.31)
    e.bar('rubber',e.length/2,1.764,5.858,10.92,2.29,.045)
    for j in range(9):
        e.bar('slate',e.length/2,.84+.217*j,5.883,10.74,.038,.017)
    for k in range(6):
        practical('Library · entrance',(-61.55,182.61+k*2.4,9.32),93,area=(1.17,.38))


def terrace_paving(b,deck,z):
    # Pale rectangular flagstones with staggered darker inserts. Clip the
    # pattern to exposed terraces, including the cutout around the spire.
    x0,y0,x1,y1=deck.bounds
    for row,y in enumerate(np.arange(y0+.04,y1,.86)):
        for col,x in enumerate(np.arange(x0+.04+.846*(row%2),x1,1.692)):
            if (row*7+col*11)%17 not in (0,2,5):
                continue
            paver=box(x,y,x+1.668,y+.824).intersection(deck)
            if not paver.is_empty:
                b.slab('granite' if (row+col)%4 else 'joint',paver,z+.006)


def library():
    b=Batch()
    b.slab("stone",DECK,5.72,.057,'ivory')
    b.slab("paving",DECK,5.81,5.68,'warm')
    b.slab("paving",DECK2,12.159,11.381,'ivory')
    for k,e in enumerate(edges(b,DECK)):
        if e.length>6 and not (-57<e.at(e.length/2,0,0)[0]<-39.3 and e.at(e.length/2,0,0)[1]<170.5):
            curtain(e,[5.39],"link",42+k,columns=1.61,cap=False,recess=-.094)
            e.strip('ivory',.1,5.07,.58,1.393)
        if e.length<2.1 and not WEB:
            e.strip('ivory',-.036,3.1,.22,5.51)
    for k,e in enumerate(edges(b,DECK2)):
        mx,my,_=e.at(e.length/2,0,0)
        if abs(my-226.94)<.02 or abs(my-216.43)<.02:
            # The northern stair passes under the upper slab, between columns.
            for left,right in ((min(e.p[0],e.q[0]),-56.1),(-49.3,max(e.p[0],e.q[0]))):
                if right>left:
                    part=Elevation(b,(left,my),(right,my))
                    curtain(part,[11.1],"link",371+k,columns=1.72,cap=False,recess=.25,base=5.78)
            e.strip('ivory',0,11.367,.59,1.53)
        elif e.length>12:
            curtain(e,[11.1],"link",371+k,columns=1.72,cap=False,recess=.25,base=5.78)
            e.strip('ivory',0,11.367,.59,1.53)
    # North wing of the podium. The void round the tower is open to the sky.
    for radius,z in [(13.16,5.81),(13.29,.12)]:
        b.annulus('white',TOWER,radius-.22,radius+.17,z-.23,z+.043,
                  radians(83),radians(262),95)
    b.annulus('glass3',TOWER,13.23,13.35,.079,5.31,radians(83),radians(262),95)
    b.annulus('flashing',TOWER,13.12,13.18,6.87,6.937,radians(85),radians(262),82)
    b.annulus('stone',TOWER,5.87,13.74,.051,.094,n=96)
    entry(b)
    third_floor_entry(b)
    b.box('granite',-47.625,175.935,6.003,.452,12.08,.473)
    if not WEB:
        terrace_paving(b,DECK.difference(DECK2).buffer(-.065),5.81)
        terrace_paving(b,DECK2.difference(box(*TIERS[1][:4])).buffer(-.065),12.159)
    emit(b,'Podium | 首层与环形庭院')
    for i,(xmin,ymin,xmax,ymax,z0,levels) in enumerate(TIERS):
        g=box(xmin,ymin,xmax,ymax)
        top=levels[-1]
        if i==0:
            g=g.difference(TURN)
        if i==1:
            g=g.difference(VESTIBULE)
        core=box(xmin+.97,ymin+.97,xmax-.97,ymax-.97)
        b.slab('shadowglass',core.intersection(g),top,z0+.033)
        b.slab('ivory',g,z0+.84,z0+.01)
        roof=box(xmin,ymin,xmax,ymax) if i==1 else g
        b.slab('warm',roof,top+.52,top-.815,'ivory')
        b.slab('paving',roof.buffer(-.24,join_style='mitre'),top+.56,top+.49)
        for k,e in enumerate(edges(b,g)):
            mx,my,_=e.at(e.length/2,0,0)
            if i==1 and VESTIBULE.buffer(.01).covers(Point(mx,my)):
                if abs(my-168.48)<.01:
                    # Only the entrance storey is recessed.
                    facade=Elevation(b,(-81.65,ymin),(-74.17,ymin))
                    b.block('shadowglass',-81.65,ymin+.97,-74.17,168.49,16.4,top)
                    curtain(facade,levels[1:],'book',i*119+k,columns=1.71,base=16.55)
                    facade.strip('ivory',-.04,top-.16,.69,1.55)
                    facade.strip('warm',0.,16.58,.72,.57)
                continue
            if i==0 and TURN.buffer(.01).covers(Point(mx,my)):
                continue
            curtain(e,levels,'book',i*119+k,columns=1.71,recess=.68,ends=True,base=z0+.83)
            e.strip('ivory',-.04,top-.16,.69,1.55,-.046)
            e.strip('warm',-.028,z0+.475,.74,.94,-.041)
            if not WEB:
                for x in np.linspace(.1,e.length-.08,int(e.length/1.5)):
                    e.bar("seam",x,.317,top-.192,.016,.016,1.46)
                for x in [1.11,e.length-1.11]:
                    e.bar('ivory',x,-.291,(z0+top)*.5,2.12,1.04,top-z0)
                if i>0 and k==0:
                    for j in range(20):
                        e.bar('lineLight',(j+.5)*e.length/20,-.771,top-1.38,.56,.173,.143)
        if i<2:
            if not WEB:
                terrace_paving(b,g.difference(box(*TIERS[i+1][:4])).buffer(-.38),top+.56)
            if i==1:
                for e in edges(b,roof):
                    e.steel(top+.59,-.19,1.93,1.03,glass=True)
            else:
                for e in edges(b,DECK2):
                    mx,my,_=e.at(e.length/2,0,0)
                    if not TURN.buffer(.015).covers(Point(mx,my)):
                        e.steel(12.17,-.11,1.93,1.03,glass=True)
        emit(b,f'Volume {i+1} | 退台与垂直遮阳')
    # Bridge views reveal a recessed skylight and regularly spaced white roof blades.
    x,y=-117.45,203.235
    z=39.66
    b.box('pearl',x,y,z+.349,55.42,55.4,.353)
    b.box('roofdark',x,y,z+.544,53.83,54.2,.066)
    for j in range(26):
        u=x-26.2+j*(52.4/25)
        split=abs(u-x)<13.5
        if split:
            for k in (-1,1):b.box('fin',u,y+k*19.41,z+.806,1.57,14.8,.45)
        else:b.box('fin',u,y,z+.806,1.57,53.77,.45)
    b.box('skylight',x,y,z+.725,27.92,24.1,.277)
    for u in np.linspace(x-13.91,x+13.9,16):b.box('edge',u,y,z+.902,.071,24.2,.084)
    for v in np.linspace(y-12,y+12,14):b.box('aluminium',x,v,z+.902,27.82,.081,.078)
    for e in edges(b,box(x-27.63,y-27.6,x+27.63,y+27.6)):
        e.strip('ivory',0,z+.564,.32,1.152)
    emit(b,'Atrium glazing | 屋顶采光带')
    stair_access(b)
    b.block('granite',-65.22,151.51,-56.77,156.98,.065,5.47)
    for x,y,w,d,z in GARDENS:
        b.box('stone',x,y,z+.162,w+.46,d+.45,.428)
        b.box('turf',x,y,z+.408,w,d,.128)
        if not WEB:
            for k in [-1,1]:
                b.box("lineLight",x,y+k*(d/2+.237),z+.16,w,.044,.047)
            if w>10:
                for u in np.arange(x-w/2+1.8,x+w/2-1.,4.38):
                    for strip in range(4):
                        b.box('wood',u,y-d/2-.065-.082*strip,z+.397,2.13,.073,.069)
    if not WEB:
        # Individual letters are mounted on the inclined stair balustrade.
        from lettering import contours
        title='Westlake University  Library Center'
        size=1.014
        tracking=.081
        widths=[(contours(c)[1]+tracking)*size for c in title]
        cursor=158.024-sum(widths)*.5
        for c,step in zip(title,widths):
            y=cursor+step/2
            z=.412+(y-146.29)*(5.794-.065)/23.50
            sign(b,'pearl',c,-54.24,y,z,size,pi/2,.086)
            cursor+=step
        sign(b,'ivory','WESTLAKE UNIVERSITY  LIBRARY',-47.61,175.201,6.239,.615,pi/2,.09)
        for x in np.arange(-63,-40,1.2):
            b.box('slate',x,182.1,5.837,.032,24,.028)
        for y in np.arange(165.39,215.1,2.41):
            for j in range(14):
                if j%4==0 and y<185:
                    b.box('slate',-63+j*1.186,y,5.839,1.144,.83,.025)
        for y in [164.,184.,211.,231.]:
            practical("E12 · terrace",(-56.62,y,7.8),149,radius=1.3)
    emit(b,'Stairs and terraces | 室外阶梯与花池')


def build():
    library()
    tower()
