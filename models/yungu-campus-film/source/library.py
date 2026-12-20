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
DECK=DECK.difference(box(-56.61,145.98,-39.98,169.78)).difference(box(-127.4,150.1,-100.29,157.68))
DECK2=merge([box(-138.4,156.52,-63.13,224.35),box(-74.4,216.43,-27.36,226.94)])
GARDENS=[
    (-68.9,164.68,2.34,14.1,12.16),(-67.6,193.46,3.41,26.9,12.16),
    (-136.3,161.42,2.26,7.35,12.16),(-85.08,160.65,18.92,2.52,12.16),
    (-60.28,166.13,5.11,11.41,5.81),(-54.52,175.41,6.21,6.32,5.81),
    (-54.,203.47,5.8,7.92,5.81),(-32.7,215.9,4.8,6.0,5.81),
    (-114.,171.02,43.93,2.46,26.57),(-77.,210.73,2.45,24.1,26.57),
    (-77.24,186.,2.12,14.,26.57),(-83.12,181.11,2.66,21.42,26.57),
    (-58.5,212.81,6.03,9.64,5.81),(-54.53,197.11,13.27,3.52,5.81),
    (-54.53,180.05,13.27,2.21,5.81)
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
    # Silver-clad landing, stone nosings and the shallow rail at grade.
    for y in (151.32,157.53):
        e=Elevation(b,(-98.45,y),(-72.21,y))
        for x in np.linspace(.1,e.length-.15,14):
            e.bar('flashing',x,0,6.219+x*.242,.051,.055,.88)
        e.line('flashing',(0,0,6.663),(e.length,0,13.033),.044,7)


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
        if e.length>12:
            curtain(e,[11.1],"link",371+k,columns=1.72,cap=False,recess=.25,base=5.78)
            e.strip('ivory',0,11.367,.59,1.53)
    # North wing of the podium. The void round the tower is open to the sky.
    for radius,z in [(13.16,5.81),(13.29,.12)]:
        b.annulus('white',TOWER,radius-.22,radius+.17,z-.23,z+.043,
                  radians(83),radians(262),95)
    b.annulus('glass3',TOWER,13.23,13.35,.079,5.31,radians(83),radians(262),95)
    b.annulus('flashing',TOWER,13.12,13.18,6.87,6.937,radians(85),radians(262),82)
    b.annulus('stone',TOWER,5.87,13.74,.051,.094,n=96)
    if not WEB:
        entry(b)
        terrace_paving(b,DECK.difference(DECK2).buffer(-.065),5.81)
        terrace_paving(b,DECK2.difference(box(*TIERS[1][:4])).buffer(-.065),12.159)
    emit(b,'Podium | 首层与环形庭院')
    for i,(xmin,ymin,xmax,ymax,z0,levels) in enumerate(TIERS):
        g=box(xmin,ymin,xmax,ymax)
        top=levels[-1]
        b.slab('shadowglass',g.buffer(-.97,join_style='mitre'),top,z0+.033)
        b.slab('ivory',g,z0+.84,z0+.01)
        b.slab('warm',g,top+.52,top-.815,'ivory')
        b.slab('paving',g.buffer(-.24,join_style='mitre'),top+.56,top+.49)
        for k,e in enumerate(edges(b,g)):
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
            for e in edges(b,g):
                e.steel(top+.59,-.19,1.93,1.03,glass=True)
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
    stairs(b,(-48.3,146.29),(-48.3,169.79),16.31,.065,5.794)
    stairs(b,(-52.7,247.11),(-52.7,226.58),18.82,.062,5.789)
    stairs(b,(-127.36,154.21),(-100.28,154.21),6.77,.054,5.797)
    stairs(b,(-98.4,154.12),(-72.25,154.12),6.68,5.794,12.159)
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
            sign(b,'pearl',c,-56.307,y,z,size,pi/2,.086)
            cursor+=step
        b.box('granite',-47.625,175.201,6.003,.452,12.08,.473)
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
