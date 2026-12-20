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


def south_grand_stair(b,deck):
    # Four equal flights share the south parapet alignment. The last landing
    # bridges the former gap to the concourse at the break in the handrail.
    start,y=393.,-93.14
    width=4.72
    run=11.25
    landing=2.
    risers=22
    height=(deck-.102)/(4*risers)
    for flight in range(4):
        x=start+flight*(run+landing)
        z=.102+height*flight*risers
        for i in range(risers):
            tread=x+i*run/risers
            top=z+(i+1)*height
            b.block('granite',tread,y-width/2,tread+run/risers,y+width/2,.015,top)
            if not WEB:
                b.box('trim',tread+.031,y,top-.018,.078,width,.048)
        high=z+risers*height
        end=x+run
        b.block('paving',end,y-width/2,end+landing,y+width/2,.015,high)
        for side in (-1,1):
            v=y+side*width/2
            for u,h in ((x,z),(end,high),(end+landing,high)):
                b.post('flashing',u,v,h,h+1.12,.045,7)
            for level,radius in ((.31,.031),(1.114,.052)):
                b.tube('flashing',(x,v,z+level),(end,v,high+level),radius,7)
                b.tube('flashing',(end,v,high+level),(end+landing,v,high+level),radius,7)
            if not WEB:
                b.face('vision',[(x,v,z+.26),(end,v,high+.26),
                                 (end,v,high+1.09),(x,v,z+1.09)])
                for i in range(2,risers,3):
                    u=x+i*run/risers
                    b.post('flashing',u,v,z+i*height,z+i*height+1.13,.024,6)
    b.block('paving',446.,y-width/2,451.,-90.56,deck-.72,deck)
    for p,q in [((446.,-95.5),(451.,-95.5)),((451.,-95.5),(451.,-90.57))]:
        Elevation(b,p,q).steel(deck,0.,1.29,1.12,glass=True)
    for x in (446.47,450.54):
        b.box('ivory',x,-91.55,deck/2,.58,.62,deck-.38)


def sports_hall():
    surface('bamboo','b76732',.56,.17)
    b=Batch()
    cx=425.34
    deck=13.46
    lower=box(368.15,-87.22,482.44,-15.46)
    b.slab('darkglass',lower,deck-.35,.076)
    for j,e in enumerate(edges(b,lower)):
        curtain(e,[6.51,deck-.4],"book",287+j,columns=2.31,recess=-.131)
        e.strip("pearl",.079,10.97,.65,2.73)
        if not WEB:
            for z in np.arange(9.67,12.4,.215):
                e.strip('flashing',.479,z,.23,.061)
    podium=lower.buffer(3.36,join_style='mitre')
    b.slab('paving',podium,deck,deck-1.06,'ivory')
    for e in edges(b,podium):
        if e.at(e.length/2,0,0)[1]<-90.5:
            for left,right in ((364.79,445.98),(451.02,485.8)):
                Elevation(b,(left,-90.58),(right,-90.58)).steel(deck,0.,1.54,1.12,glass=True)
        else:
            e.steel(deck,0.,1.54,1.12,glass=True)
        e.strip('flashing',.025,deck-.164,.16,.117)
    south_grand_stair(b,deck)

    # The taller court has a clerestory above the lower court. The two
    # eaves follow one parabolic profile, with a timber-lined overhang.
    for j,(yb,yt,minimum) in enumerate([(-90.55,-61.92,23.91),(-61.92,-12.35,27.4)]):
        def level(x):
            return minimum+4.12*((x-cx)/61.3)**2
        y0=yb+5.32 if j==0 else yb
        y1=yt-5.32 if j==1 else yt
        ywall=y0 if j==0 else y1
        for i in range(66):
            x0=371.2+i*108.22/66
            x1=371.2+(i+1)*108.22/66
            h0,h1=level(x0)-1.,level(x1)-1.
            pane=[(x0,ywall,deck),(x1,ywall,deck),(x1,ywall,h1),(x0,ywall,h0)]
            b.face('glass3' if i%11 else 'glass4',pane[::-1] if j else pane)
            b.box('flashing',x0,ywall,(deck+h0)/2,.091,.263,h0-deck)
            if j:
                b.face('glaze',[(x0,yb,h0-2.53),(x1,yb,h1-2.53),(x1,yb,h1),(x0,yb,h0)])
                b.box('aluminium',x0,yb,h0-1.26,.094,.21,2.61)
        for h in (deck+3.87,deck+7.51):
            b.box('aluminium',cx,ywall,h,108.43,.29,.124)
        for x in [371.2,479.42]:
            high=level(x)-1.
            b.box('glass3',x,(y0+y1)/2,(high+deck)/2,.26,y1-y0,high-deck)
            for v in np.arange(y0,y1,1.67):
                b.box('flashing',x,v,(high+deck)/2,.41,.107,high-deck)
        n=36 if WEB else 96
        for i in range(n):
            x0=cx-61.3+122.6*i/n
            x1=cx-61.3+122.6*(i+1)/n
            z0,z1=level(x0),level(x1)
            b.face('pearl',[(x0,yb,z0),(x1,yb,z1),(x1,yt,z1),(x0,yt,z0)])
            b.face('bamboo',[(x0,yt,z0-1.04),(x1,yt,z1-1.04),(x1,yb,z1-1.04),(x0,yb,z0-1.04)])
            for v in (yb,yt):
                fascia=[(x0,v,z0-1.04),(x1,v,z1-1.04),(x1,v,z1),(x0,v,z0)]
                b.face('ivory',fascia if v==yb else fascia[::-1])
                b.tube('bamboo',(x0,v,z0-.946),(x1,v,z1-.946),.145,6)
            if not WEB:
                b.box('fin',x0,(yb+yt)/2,z0+.012,.038,yt-yb,.067)
                for k in range(4):
                    u=x0+k*(x1-x0)/4
                    b.box('oak',u,(yb+yt)/2,level(u)-1.073,.076,yt-yb-.14,.076)
        for x in [cx-61.3,cx+61.3]:
            b.box('ivory',x,(yb+yt)/2,level(x)-.531,.148,yt-yb,1.08)
    # Raised translucent skylight with a continuous curb.
    b.box('slate',cx,-41.67,27.52,21.12,13.82,.49)
    b.box('skylight',cx,-41.67,27.85,20.76,13.46,.24)
    for x in np.linspace(cx-10.38,cx+10.38,14):
        b.box('aluminium',x,-41.67,28.014,.103,13.58,.15)
    for y in np.linspace(-48.4,-34.94,8):
        b.box('flashing',cx,y,28.014,20.89,.083,.106)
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
