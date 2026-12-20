"""Dining pavilions, teaching and activities, the double curved sports hall."""
from math import sin,cos,pi,atan2,hypot
from random import Random
import numpy as np
from shapely import Polygon,box

from meshkit import Batch,WEB,TAU
from facade import Elevation,edges,curtain,granite_panel,rooftop_plant
from siteplan import shape,BUILDINGS,WAYS,merge
from surfaces import surface
from library import stairs

HUB="13 · Dining & student life | 食堂与学生活动"
SPORT="14 · Athletics | 体育场馆"
WORK="15 · Additional campus | 配套建筑"


def canteen(wid,code,high):
    g=shape(wid)
    b=Batch()
    x0,y0,x1,y1=g.bounds
    x,y=g.centroid.coords[0]
    height=high/2
    apron=g.buffer(.8,join_style='mitre')
    inner=g.buffer(-3.46,join_style='mitre')
    b.slab('glass2',inner.buffer(-.62),high-.04,.064)
    b.slab('paving',apron,.236,.024,'stone')
    b.slab('granite',g.buffer(-.29,join_style='mitre'),height+.03,height-.73,'ivory')
    b.slab('soffit',apron,high+.653,high-.51,'warm')
    b.slab('roof',g.buffer(-.31,join_style='mitre'),high+.754,high+.57)
    for k,e in enumerate(edges(b,inner)):
        curtain(e,[height,high-.4],"link",k*6+wid,1.66,recess=.29,ends=False,cap=False)
        for j in range(max(1,round(e.length/8.2))):
            u=e.length*(j+.51)/max(1,round(e.length/8.2))
            e.b.post('flashing',*e.at(u,2.374,0)[:2],.18,high-.43,.212,10)
            if j%2:
                e.bar('brick',u,.151,.744*high,3.67,.75,height-.047)
                if not WEB:
                    for m in range(16):
                        e.bar("copper",u+(m-7.5)*.252,.632,.74*high,.106,.36,height-.36)
            if not WEB:
                e.bar("lineLight",u,2.03,high-.538,3.87,.188,.068)
        e.steel(height+.1,3.041,1.67,1.16,glass=True)
    for e in edges(b,apron):e.strip('fin',.015,high+.3,.267,.956)
    L,D=x1-x0,y1-y0
    rooftop_plant(b,x,y,high+.71,max(6,L*.44),max(7,D*.42),0,wid,False)
    b.emit(f'{code} · Dining pavilion | 生活服务',HUB,[wid],code=code,levels=2)


def metal_box(wid,key,floors,height,group=WORK,green=False):
    b=Batch()
    g=shape(wid)
    x,y=g.representative_point().coords[0]
    levels=np.linspace(height/floors,height,floors)
    b.slab('glass2',g.buffer(-.96,join_style='mitre'),height,.09)
    for i,e in enumerate(edges(b,g)):
        if e.length<10 or (e.length<22 and i%3==0):
            granite_panel(e,.139,height,'wall' if wid%2 else 'warm',floors>1,step=4.01)
        else:
            curtain(e,levels,'teaching' if floors>2 else 'link',wid+i,columns=1.61,recess=.696)
            if wid%2:
                for x0 in np.linspace(1.29,e.length-1.29,max(2,round(e.length/8.1))):
                    e.bar("warm",x0,-.365,height/2,.914,1.14,height-.12)
            else:
                for z in levels:
                    e.strip('pearl',.072,z-.546,.59,.83)
    b.slab('turf' if green else 'gravel',g,height+.3,height-.064,'warm')
    b.slab('ivory',g.difference(g.buffer(-.344,join_style='mitre')),height+.974,height+.25)
    L=min(18,g.bounds[2]-g.bounds[0]-3.)
    if L>7 and floors>1:
        if wid==1089412888:
            rooftop_plant(b,230.4,426,height+.299,48,13,0,wid,False)
            rooftop_plant(b,228.4,360,height+.299,40,12,0,wid+1,False)
            rooftop_plant(b,265.4,392,height+.299,29,10,pi/2,wid+2,False)
            b.slab('pearl',box(193.7,368.8,198.1,413.8),14.9,13.78,'pearl')
            b.block('glass4',194.3,369,197.9,414,10.6,13.8)
            b.block('ivory',193.65,369,198.1,414,10.27,10.81)
        else:
            rooftop_plant(b,x,y,height+.29,L,7.04,0,wid,False)
    b.emit(f"{key} · {WAYS[wid].get('name','Campus annex')}",group,[wid],code=key,levels=floors)


def activity_centre():
    b=Batch()
    b.slab('pearl',box(287.13,270.46,337.19,325.12),7.7,6.68)
    b.slab('ivory',box(285.86,269.21,338.46,326.46),20.4,19.57)
    b.slab('glass3',box(291.52,273.97,333.44,321.4),19.91,.14)
    b.slab('gravel',box(286.17,269.57,338.1,326.04),20.52,20.347)
    for e in edges(b,box(285.86,269.21,338.46,326.46)):
        e.pane('charcoal',0,e.length,-.43,7.68,19.66)
        e.strip('ivory',-.02,7.795,.87,.812)
        e.strip('flashing',.132,13.77,.58,.32)
        if not WEB:
            for x in np.linspace(0,e.length,max(3,round(e.length/.428))):
                e.bar('pearl',x,.027,13.79,.123,.664,11.71)
        else:e.strip('seam',-.04,13.81,.142,11.4)
        e.strip("warm",-1.125,4.422,2.419,2.1)
        e.strip("wall",-1.224,.931,2.514,1.842)
    stairs(b,(302.63,248.39),(302.63,270.32),12.8,.064,7.61)
    rooftop_plant(b,309,296.6,20.53,23.1,15.85,0,63,False)
    b.emit("H5 · Screened gym | 学生活动中心",HUB,[1089412880],code="H5")
    for k,(x0,y0,x1,y1,h) in enumerate([(320.92,252.34,368.05,301.0,15.46),(341.3,310.2,374.9,324.75,12.1)]):
        block=box(x0,y0,x1,y1)
        b.slab('glass2',block.buffer(-1.99,join_style='mitre'),h,.064)
        for j,e in enumerate(edges(b,block)):
            if j==2 and k==0:continue
            curtain(e,[h*.342,h*.686,h],"link",k*5+j,columns=1.724,recess=.94,ends=False)
            e.strip('ivory',.075,h/3,.79,1.11)
            e.strip('warm',.04,h,.82,1.23)
            for x in [0,e.length]:e.bar("warm",x,-.569,h/2,1.18,1.835,h+.35)
        b.slab('roof',block,h+.41,h-.22,'ivory')
        b.slab('turf',block.buffer(-2.,join_style='mitre'),h+.53,h+.364)
        rooftop_plant(b,(x0+x1)/2,(y0+y1)/2,h+.52,23.37,9.19,0,128+k,False)
    b.emit('H5 · Dining | 学生活动中心餐厅',HUB,[1089412881,1089606312],code='H5')


def sports_hall():
    from surfaces import surface
    surface('bamboo','b76732',.56,.17)
    b=Batch()
    cx,cy=425.34,-51.43
    lower=box(368.15,-87.22,482.44,-15.46)
    b.slab('darkglass',lower,10.73,.076)
    for j,e in enumerate(edges(b,lower)):
        curtain(e,[5.36,10.7],"book",287+j,columns=2.31,recess=-.131)
        e.strip("pearl",.079,8.12,.65,2.65)
        e.steel(10.5,3.43,2,1,glass=True)
    b.slab('paving',lower.buffer(3.36,join_style='mitre'),11.06,10.,'ivory')
    for j,(yb,yt,minimum) in enumerate([(-90.55,-61.83,21.71),(-62.04,-12.35,25.18)]):
        # Slightly dished butterfly roof surfaces, a timber soffit and continuous
        # glazing. Both end rises are visible in the drone's stadium pass.
        def level(x):
            return minimum+3.47*((x-cx)/61.44)**2
        ys=(yb,yt)
        for sign,y in [(1,yb),(-1,yt)]:
            for i in range(66):
                x0=371.2+i*108.22/66
                x1=371.2+(i+1)*108.22/66
                y0=y+sign*5.32
                h0,h1=level(x0)-.85,level(x1)-.85
                b.face('glass3' if i%11 else 'glass4',[(x0,y0,11.),(x1,y0,11.),(x1,y0,h1),(x0,y0,h0)])
                b.box('flashing',x0,y0,(11+h0)/2,.091,.263,h0-11.)
            b.box('aluminium',cx,y+sign*5.32,16.84,108.43,.29,.157)
        for x in [371.2,479.43]:
            b.box('glass3',x,(yb+yt)/2,(level(x)+10.26)/2,.26,yt-yb-10.6,level(x)-11.8)
            if not WEB:
                for v in np.arange(yb+5.16,yt-4.9,1.67):
                    b.box("flashing",x,v,(level(x)+10.2)/2,.41,.107,level(x)-11.68)
        n=28 if WEB else 88
        for i in range(n):
            x0=cx-61.3+122.6*i/n
            x1=cx-61.3+122.6*(i+1)/n
            z0,z1=level(x0),level(x1)
            for dz,col in [(0,'pearl'),(-1.04,'bamboo')]:
                b.face(col,[(x0,yb,z0+dz),(x1,yb,z1+dz),(x1,yt,z1+dz),(x0,yt,z0+dz)])
            for v in ys:
                b.face('ivory',[(x0,v,z0-1.04),(x1,v,z1-1.04),(x1,v,z1),(x0,v,z0)])
            if not WEB:
                b.box('fin',x0,(yb+yt)/2,z0+.012,.038,yt-yb,.067)
                for v in (yb+.067,yt-.067):
                    b.tube('bamboo',(x0,v,z0-.963),(x1,v,z1-.963),.122,5)
                b.box('oak',x0,(yb+yt)/2,z0-1.059,.075,yt-yb-.14,.046)
                b.box('bamboo',x0,(yb+yt)/2,z0-1.072,.064,yt-yb-.18,.057)
        for x in [cx-61.3,cx+61.3]:
            b.box('ivory',x,(yb+yt)/2,level(x)-.531,.148,yt-yb,1.08)
    b.box('darkglass',425,-41.67,25.841,20.76,13.46,.86)
    for x in np.linspace(414.7,435.3,10):b.box('aluminium',x,-41.67,26.317,.103,13.38,.141)
    stairs(b,(393.,-95.44),(444,-95.4),5.,.15,11.051)
    b.emit('J1 · Recreation complex | 双曲屋盖体育馆',SPORT,[1084290001],code='J1')


def north_collegiate():
    # The General Education building is visible opposite the western water garden.
    b=Batch()
    wid=1086146160
    g=shape(wid)
    b.slab('greyBrick',g.buffer(-1.43,join_style='mitre'),16.48,.09)
    for idx,e in enumerate(edges(b,g)):
        if e.length<3.1:continue
        count=max(1,round(e.length/4.56))
        span=e.length/count
        for j in range(count):
            x=(j+.5)*span
            for z in (7.8,11.41,14.95):
                e.sheet('glass1',x,-1.294,z,span*.462,2.1)
                e.bar('ivory',x,-1.26,z-1.112,span*.561,.31,.253)
                if not WEB:e.bar('edge',x,-1.224,z,.086,.187,2.16)
            e.bar('greyBrick',j*span,0,2.33,.764,.925,4.67)
            if not WEB:
                for k in range(13):
                    a0,a1=pi*k/13,pi*(k+1)/13
                    radius=span*.45
                    e.line('warm',(x+radius*cos(a0),.074,3.21+radius*sin(a0)),
                           (x+radius*cos(a1),.074,3.21+radius*sin(a1)),.287,6)
        e.strip('white',0,5.672,.91,.662)
        e.strip('warm',-.246,16.7,2.74,.791)
    b.slab('roofdark',g.buffer(.42,join_style='mitre'),17.29,16.9,'charcoal')
    b.slab('charcoal',g.buffer(-1.46,join_style='mitre'),18.72,17.19)
    b.emit('G1 · North court | 北侧院楼',WORK,[wid],code='G1',basis="Exterior character and use are approximate")


def build():
    surface('greyBrick','81796e',.77,.018)
    for p in [(1084290027,'C17',12.1),(1084290028,'C18',12.1),
              (1084290030,'C19',10.52),(1087909154,'F16',12.91),(1087909163,'F17',15.16)]:
        canteen(*p)
    north_collegiate()
    sports_hall()
    activity_centre()
    for wid,key,count,total in [
        (1084290029,'C16',3,14.55),(1089412888,'H6',4,20.26),(1087634246,'J2',1,5.82),
        (1089412872,'G3',4,20.18),(1089412873,'G2',5,22.88),(1086861434,'Aux E',2,8.12),
        (1089606314,'H1/2 link',1,4.44),(1089606315,'H3/4 link',1,4.44),
        (1089412870,'G4',2,8.23),(1089606329,'West link',1,5.72),
        (1086861435,'F0',1,4.42),(1087909140,'C20',1,4.21),(1087634235,'A2 annex',1,5.48),
        (1089606299,'G6',1,4.56),(1089606300,'Annex I',1,5.11),
        (1089606301,'Annex II',1,5.17),(1089606302,'Annex III',1,5.1),(1089606326,'H7',1,4.3)]:
        metal_box(wid,key,count,total,green=key in ('H6','H3/4 link','H1/2 link','C16'))
