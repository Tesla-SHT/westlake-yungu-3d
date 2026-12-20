"""Original low vegetation, water plants, lawn blades, hedges and planting beds."""
from math import pi, sin, cos, atan2, hypot, sqrt
from random import Random

import numpy as np
import shapely
from shapely import Point, box, LineString
from mathutils import Vector

from meshkit import Batch, WEB, TAU, polar, unit_ring
from siteplan import (CAMPUS, PLANTABLE, CHANNEL, STREET, CORE_LAWNS, FOOTPRINT, BRIDGE_DECK, PLAZA,
                      AXIS, MEDIAN, NORTH_MEDIAN, NORTH_GATE_MEDIAN, LAWN_ARCHIPELAGO, BASIN,
                      ROADS, WALK, WALKS, area_list, merge, circle, curves)
from ground import grade, path_drop, BANK_EDGE, TERRACE, LOW_MASK, TRACKS, WATER_Z, RED_PATH_IDS
from scatter import register, scatter, flush, SEEDS
from ground import channel_edges, READING_BAYS
from trees import blade, shoot, limb, direction, radial, GOLDEN, Z, X
from surfaces import surface, leaf_surface
import planting

SHRUBS="28 · Understory | 灌木花境"
LAKE="29 · Pond life | 睡莲与水草"
GRASS="30 · Meadow | 草丛与草坪"
HEDGE="31 · Hedges | 绿篱"
FORMAL="32 · Parterres | 校前花坛"
SMALL="Box | 黄杨"
SAGE="Pittosporum | 海桐"
CARMINE="Loropetalum | 红花檵木"
AZALEA="Azalea | 杜鹃"
LIME="Privet | 金叶女贞"
SEDGE="Sedge | 苔草"
REED="Reed | 芦苇"
LAWN="Short grass | 细草"
FESCUE="Fescue | 草丛"
LOTUS="Nymphaea | 睡莲"
PADS="Lily pads | 浮叶"
LAVENDER="Salvia | 鼠尾草"
VERBENA="Verbena | 美女樱"
DAISY="Daisies | 雏菊"
PARTERRE=[VERBENA,LAVENDER,DAISY]


def colour_library():
    for key,lo,hi in [
        ('brush0','19351a','548631'),('brush1','172614','809628'),('brush2','346025','9ab639'),
        ('brush3','31511f','a8c460'),('brush4','301814','893327'),('brush5','3c3618','b4c340'),
        ('blade0','436215','87af34'),('blade1','42631b','b2c65c'),('blade2','204b16','76a72e'),
        ('bulrush','426b21','99b447'),('lilypad','16532f','729437'),
        ('redFloret','9f1524','ea3541'),('purpleFloret','462762','a572dc')]:
        leaf_surface(key,lo,hi)
    for k,col in [('creamPetal','fff0de'),('heart','f4c056'),('pinkPetal','df80a4'),
                  ('seedHead','cbb579'),('stem','799645'),('ear','70462a'),('pebble','878573'),
                  ('grit','4d4535'),('banksoil','534c34'),('flowerStem','567634')]:
        surface(k,col,.78)


def flower(b,p,r,a,colour,count=5):
    # Five cupped petals and a slightly raised yellow centre.
    for j in range(count):
        angle=a+TAU*j/count
        u=radial(angle,r)
        v=radial(angle+pi*.5,r*.38)
        high=p+u*.82+Z*r*.21
        b.face(colour,[tuple(p),tuple(high-v),tuple(high+u*.18+Z*r*.09),tuple(high+v)])
    b.ellipsoid('heart',p+Z*(r*.064),(r*.23,r*.23,r*.126),4,2)


def shrub(rng,key):
    b=Batch()
    colours={SMALL:('brush0','brush0','leaf4'),SAGE:('brush1','leaf7','leaf4'),
             LIME:('brush2','brush3','brush5'),CARMINE:('brush4','brush4','leaf11'),
             AZALEA:('leaf4','leaf9','brush0')}[key]
    # Sunlit leaves grow in irregular fan-shaped groups. The darker basal
    # foliage limits pinholes when a hedge is viewed from eye level.
    for j in range(98):
        a=j*GOLDEN+rng.uniform(-.23,.28)
        u=sqrt((j+.034)/98)
        top=.28+.82*sqrt(max(.06,1-u*u))+rng.uniform(-.087,.102)
        reach=.786*u
        p=radial(a,.19*u,-.24)
        q=radial(a+.03,reach,top)
        m=p.lerp(q,.69)+Z*.041
        limb(b,"twig",[p,m,q],.0121,.0026,4)
        mat=rng.choice(colours)
        for k in range(7):
            t=.26+k*.122
            alpha=a+GOLDEN*k
            stem=p.lerp(q,min(1.,t))
            pitch=rng.uniform(-.56,1.09)
            tip=stem+direction(alpha,pitch)*rng.uniform(.17,.35)
            shoot(b,stem,tip,mat,rng,.119 if key!=LIME else .136,.624,8)
        if key==AZALEA and rng.random()<.37:
            for k in range(5):
                p=q+radial(k*GOLDEN,.057,rng.uniform(.03,.079))
                flower(b,p,.049,rng.uniform(-pi,pi),rng.choice(("rose","petal","pinkPetal")))
    return b


def long_leaf(b,key,p,a,h,span,w,bend):
    c,s=cos(a),sin(a)
    coords=[]
    for t in [0.,.37,.73,1.]:
        x,y,z=p
        d=span*t**1.38
        half=.5*w*(1.-t**2.7)
        x+=c*d
        y+=s*d
        z+=h*(t-bend*t*t)
        coords.append((x-s*half,y+c*half,z))
        if t<1:coords.append((x+s*half,y-c*half,z))
    b.indexed(key,coords,[(0,1,3,2),(2,3,5,4),(4,5,6)],True)


def grasses(rng,key):
    b=Batch()
    if key in (SEDGE,REED):
        for j in range(16 if key==REED else 11):
            a=j*GOLDEN
            p=radial(a,rng.random()*.463,-.29 if key==REED else -.164)
            for l in range(16):
                mat=rng.choice(('bulrush','blade2','brush2','blade1'))
                elev=rng.uniform(.23,.73)
                size=rng.uniform(.53,.97)*(1.68 if key==REED else 1.)
                long_leaf(b,mat,p,l*GOLDEN+.23*a,size,.71*size*(elev+.24),
                          rng.uniform(.018,.043),elev)
            if key==REED and rng.random()<.42:
                q=p+radial(a,.124,rng.uniform(1.35,2.08))
                b.tube("stem",p,q,.0074,4,.003,False)
                b.ellipsoid('ear',q,(.019,.019,.119),5,4)
    elif key in PARTERRE:
        for j in range(65):
            a=j*GOLDEN
            r=sqrt(rng.random())*.52
            p=radial(a,r,-.052)
            q=p+radial(a,.069,rng.uniform(.216,.371))
            shoot(b,p,q,rng.choice(('leaf0','brush2','leaf2')),rng,.114,.583,12)
            if key==DAISY:
                flower(b,q,.044,a,'creamPetal',8)
            else:
                for k in range(4 if key==VERBENA else 9):
                    loc=q+radial(k*GOLDEN,.021,.017*k)
                    flower(b,loc,.032,k*GOLDEN,'redFloret' if key==VERBENA else 'purpleFloret')
    else:
        # Tufts are independent geometry. Distance culling is achieved by
        # restricting the short blades to footpath edges and foreground lawns.
        for j in range(280 if key==LAWN else 106):
            a=j*GOLDEN
            r=sqrt(rng.random())*(1.09 if key==LAWN else .44)
            p=radial(a,r,-.012 if key==LAWN else -.067)
            lean=rng.uniform(.13,.82)
            for k in range(6):
                phi=a+k*1.0037
                h=rng.uniform(.033,.094) if key==LAWN else rng.uniform(.132,.341)
                span=h*rng.uniform(.12,.71)
                w=rng.uniform(.003,.012) if key==LAWN else rng.uniform(.009,.017)
                mat=rng.choice(('blade0','blade1','blade2','blade2'))
                if key==FESCUE:
                    long_leaf(b,mat,p,phi,h,span,w,lean*.49)
                    continue
                ortho=radial(phi+pi/2,w*.5)
                mid=p+radial(phi,span*.31,h*.61)
                tip=p+radial(phi,span,h)
                b.indexed(mat,[tuple(p-ortho),tuple(p+ortho),tuple(mid+ortho*.71),
                               tuple(mid-ortho*.71),tuple(tip)],[(0,1,2,3),(3,2,4)],True)
    return b


def lily(rng,blossoms):
    b=Batch()
    for j in range(41):
        a=j*GOLDEN
        r=sqrt(j/41)*rng.uniform(.87,1.43)
        origin=radial(a,r,.019+rng.uniform(-.013,.035))
        length=rng.uniform(.086,.221)
        opening=rng.uniform(-pi,pi)
        h=rng.uniform(.008,.044)
        coords=[tuple(origin)]
        for k in range(21):
            alpha=opening+.12+(TAU-.24)*k/20.
            t=length*(1+.07*sin(alpha*5.))
            coords.append(tuple(origin+radial(alpha,t,h+.016*cos(alpha*3.))))
        b.indexed(rng.choice(('lilypad','lilypad','leaf13')),coords,
                  [(0,k+1,k+2) for k in range(20)],True)
        for k in range(0,20,3):
            b.tube('blade1',origin+Z*.0019,Vector(coords[k+1])+Z*.0019,.00145,3,.0004,False)
    if blossoms:
        for j in range(4):
            p=radial(j*GOLDEN,.571,rng.uniform(.18,.39))
            b.tube('stem',Vector((p.x,p.y,-.137)),p,.0051,5)
            for i in range(19):
                angle=i*GOLDEN
                v=direction(angle,.23+.837*i/19)
                side=radial(angle+pi*.5,.032)
                end=p+v*.132+Z*.029
                mid=p+v*.079
                b.indexed("pinkPetal" if i<8 else "petal",
                          [tuple(p),tuple(mid-side),tuple(end),tuple(mid+side),tuple(mid-Z*.018)],
                          [(0,1,2,4),(0,4,2,3)],True)
            b.ellipsoid("heart",p+Z*.058,(.025,.025,.019),8,5)
    return b


def models():
    rng=Random(4791)
    for key in (SMALL,SAGE,LIME,AZALEA,CARMINE,SEDGE,REED,LAWN,FESCUE,LOTUS,PADS,*PARTERRE):
        draft=Batch()
        turf=key in [LAWN,FESCUE]
        if turf:
            draft.face("turf",[(-.19,0,0),(.19,0,0),(0,.2,0)])
        elif key in (PADS,LOTUS):
            draft.ellipsoid("lily",(0.,0.,.047),(.941,.887,.038),6,2)
        else:
            col={LIME:'brush2',AZALEA:'leaf7',CARMINE:'brush4',REED:'brush1',DAISY:'creamPetal',
                 VERBENA:'redFloret',LAVENDER:'purpleFloret'}.get(key,'leaf0')
            draft.ellipsoid(col,(0.,0.,.424),(.83,.78,.612),6,4)
        if key in (SMALL,SAGE,LIME,CARMINE,AZALEA):
            mesh=shrub(rng,key)
        elif key in (LOTUS,PADS):
            mesh=lily(rng,key==LOTUS)
        else:
            mesh=grasses(rng,key)
        register(key,mesh.mesh(key+" · film"),draft.mesh(key+" · draft"))


def waterside(rng):
    # The hard terraces and piers deliberately remain free of reeds or pads.
    avoid=merge([TERRACE.buffer(.8),BRIDGE_DECK.buffer(1.4),FOOTPRINT.buffer(.91),
                 WALK.buffer(.193),STREET.buffer(.23),TRACKS.buffer(.19),PLAZA])
    shapely.prepare(avoid)
    iris=CHANNEL.buffer(-.74,quad_segs=3)
    shapely.prepare(iris)
    b=Batch()
    count=0
    for line in curves(CHANNEL.boundary):
        if line.length<8:continue
        offset=rng.uniform(0.,42.)
        for d in np.arange(.44,line.length-.54,1.18):
            p=line.interpolate(d)
            if abs(p.x)>545 or abs(p.y)>552 or shapely.contains_xy(avoid,p.x,p.y):continue
            q=line.interpolate(d+.49)
            a=atan2(q.y-p.y,q.x-p.x)
            nx,ny=-sin(a),cos(a)
            if shapely.contains_xy(CHANNEL,p.x+.5*nx,p.y+.5*ny):nx,ny=-nx,-ny
            phase=d+offset
            cluster=sin(.083*phase)+cos(.193*phase)+.62*sin(.348*phase)
            # Boulders range from partly submerged gravel to water-worn coping.
            if cluster>-.754:
                for j in range(rng.randint(1,3)):
                    k=rng.uniform(.15,.53)
                    u=rng.uniform(-.53,.53)
                    x=p.x+u*cos(a)-nx*k
                    y=p.y+u*sin(a)-ny*k
                    b.ellipsoid(rng.choice(('bank','pebble','slate','bank')),(x,y,-3.177+rng.uniform(-.063,.128)),
                                (rng.uniform(.155,.48),rng.uniform(.14,.35),rng.uniform(.115,.31)),6,4,a+rng.uniform(-.38,.38))
            if cluster>.14:
                s=rng.uniform(.43,1.07)
                k=rng.uniform(.365,.615)
                x,y=p.x+nx*k,p.y+ny*k
                if not shapely.contains_xy(avoid,x,y) and shapely.contains_xy(BANK_EDGE,x,y):
                    scatter(REED if cluster>1.27 else SEDGE,LAKE,(x,y,grade(x,y)-.068),a,(s,s,s*.947))
            if cluster>.38 and rng.random()<.58:
                k=rng.uniform(1.14,2.73)
                x,y=p.x+nx*k,p.y+ny*k
                if not shapely.contains_xy(avoid,x,y):
                    scatter(rng.choice((SMALL,LIME,SAGE,SEDGE,AZALEA)),LAKE,
                            (x,y,grade(x,y)-.105),a,rng.uniform(.74,1.48))
            if cluster>1.42 and rng.random()<.506:
                k=rng.uniform(1.14,3.27)
                x,y=p.x-nx*k,p.y-ny*k
                if shapely.contains_xy(iris,x,y) and not shapely.contains_xy(avoid,x,y):
                    scatter(LOTUS if rng.random()<.315 else PADS,LAKE,(x,y,WATER_Z),a,rng.uniform(.65,1.28))
                    count+=1
    b.emit("Shoreline cobbles | 滨水卵石",LAKE)
    print('Lily patches',count)


def low_planting(rng):
    beds=PLANTABLE.difference(merge([TRACKS.buffer(.484),BRIDGE_DECK.buffer(.68),TERRACE,
            circle(0.,0.,112.05),NORTH_MEDIAN,NORTH_GATE_MEDIAN,LAWN_ARCHIPELAGO,
            box(-34,-516,23,-478),box(-26,479,19,538),
            box(397,117,498,231),box(394,281,498,397)])).buffer(-.21,quad_segs=2)
    shapely.prepare(beds)
    # Drifts of different heights, with the densest plantings under tree canopies.
    for x,y,z,kind,s,group in planting.LOCATIONS:
        if group in (planting.CENTRE,planting.SKY):continue
        if group==planting.FRINGE and (max(abs(x),abs(y))>610 or rng.random()<.79):continue
        if group==planting.ALLEES and rng.random()<.57:continue
        if group==planting.GROVES and rng.random()<.32:continue
        if group==planting.WATERSIDE and rng.random()<.16:continue
        phi=rng.uniform(-pi,pi)
        main=rng.choice((SMALL,SAGE,SAGE,CARMINE,AZALEA,LIME,SEDGE))
        reach=rng.uniform(2.2,4.73)
        for j in range(rng.randint(4,13)):
            t=GOLDEN*j
            r=reach*rng.uniform(.38,1.04)
            xx=x+r*cos(phi)*sin(t)-.54*r*sin(phi)*cos(t)
            yy=y+r*sin(phi)*sin(t)+.54*r*cos(phi)*cos(t)
            if not shapely.contains_xy(beds,xx,yy):continue
            key=main if rng.random()<.75 else rng.choice((SMALL,SEDGE,FESCUE,SAGE))
            sz=rng.uniform(.671,1.42)*s
            high=grade(xx,yy) if shapely.contains_xy(BANK_EDGE,xx,yy) else .018-path_drop(xx,yy)
            scatter(key,SHRUBS,(xx,yy,high-.067),rng.uniform(-pi,pi),
                    (sz*1.14,sz,sz*rng.uniform(.735,1.27)))
    # Low ribbons along the running path make its divergence from the bridge
    # and the graded apron visible through low-travelling camera shots.
    for wid in RED_PATH_IDS:
        if wid not in WALKS:continue
        line=WALKS[wid][0]
        sides=(-1.,1.)
        for t in np.arange(.2,line.length-.6,.871):
            p=line.interpolate(t)
            q=line.interpolate(t+.37)
            a=atan2(q.y-p.y,q.x-p.x)
            for k in sides:
                w=k*rng.uniform(2.27,2.83)
                x,y=p.x-w*sin(a),p.y+w*cos(a)
                if not shapely.contains_xy(beds,x,y):continue
                z=grade(x,y)
                key=SEDGE if sin(.189*t+k)<.65 else SAGE
                if rng.random()<.24:key=FESCUE
                if shapely.contains_xy(LOW_MASK,x,y):key=FESCUE
                scatter(key,HEDGE,(x,y,z-.032),a,rng.uniform(.52,.924))
    # Trimmed planting at the foot of selected building fronts.
    clear=FOOTPRINT.buffer(5.5,quad_segs=3).boundary.intersection(beds)
    for line in curves(clear):
        if line.length<9:continue
        key=rng.choice((SAGE,LIME,SMALL,SMALL,CARMINE))
        for t in np.arange(.66,line.length-.46,1.06):
            p=line.interpolate(t)
            if shapely.contains_xy(BANK_EDGE,p.x,p.y):continue
            scatter(key,HEDGE,(p.x,p.y,.013),rng.uniform(-pi,pi),(.847,.81,.645))


def grass_edges(rng):
    # The most visible, perceptually important lawn edge is a few centimetres
    # above the hard pavement. Real blades interrupt that line.
    surface_mask=CORE_LAWNS.buffer(-1.37,quad_segs=3)
    shapely.prepare(surface_mask)
    for lawn,h in [(CORE_LAWNS,.117),(LAWN_ARCHIPELAGO,.138)]:
        for line in curves(lawn.buffer(-.512).boundary):
            for d in np.arange(.06,line.length,.825):
                p=line.interpolate(d)
                q=line.interpolate(d+.15)
                a=atan2(q.y-p.y,q.x-p.x)
                scatter(LAWN,GRASS,(p.x,p.y,h),a,(rng.uniform(.665,.931),.417,rng.uniform(.55,.784)))
    # A jittered staggered lattice avoids isolated dark circles and stray blades
    # across paved paths. The shorter stems lie below the longer perimeter row.
    for row,y0 in enumerate(np.arange(-109.,109.1,1.149)):
        for x0 in np.arange(-109.+.671*(row%2),109.2,1.326):
            x=x0+rng.uniform(-.193,.193)
            y=y0+rng.uniform(-.145,.145)
            if not shapely.contains_xy(surface_mask,x,y):continue
            scatter(LAWN,GRASS,(x,y,.112),rng.uniform(-pi,pi),
                    (rng.uniform(.943,1.16),rng.uniform(.945,1.129),rng.uniform(.516,.731)))
    b=Batch()
    for x,y,z,key,s,group in planting.LOCATIONS:
        if group not in (planting.CENTRE,planting.AXIAL,planting.ALLEES):continue
        if group==planting.ALLEES and rng.random()<.75:continue
        if abs(x)>520 or abs(y)>542 or z<-.24:continue
        r=.421*s
        if group==planting.CENTRE:
            b.post('grit',x,y,.12,.132,r,14)
            for j in range(19):
                a=rng.uniform(-pi,pi)
                k=r*rng.uniform(1.,1.354)
                scatter(FESCUE,GRASS,(x+cos(a)*k,y+sin(a)*k,.122),a,rng.uniform(.32,.543))
        else:
            if z>.048:continue
            for j in range(3):
                a=rng.random()*TAU
                scatter(FESCUE,GRASS,(x+.39*cos(a),y+.39*sin(a),z),a,rng.uniform(.59,1.14))
    b.emit("Mulch beds | 环内树穴",GRASS)


def parterres(rng):
    from library import GARDENS
    b=Batch()
    # Three planting bands wrap round the name wall; the inner edge remains low
    # so that the bottom of each character stays readable from the street.
    for j,(offset,key,w) in enumerate([(1.641,LAVENDER,1.12),(2.582,VERBENA,.94),(3.296,VERBENA,.44)]):
        curb=MEDIAN.buffer(-offset,quad_segs=9)
        bed=curb.buffer(w*.465).difference(curb.buffer(-w*.465))
        b.slab('banksoil',bed,.175,.13)
        for line in curves(curb.boundary):
            for d in np.arange(.01,line.length,.312 if j!=2 else .286):
                p=line.interpolate(d)
                q=line.interpolate(d+.14)
                a=atan2(q.y-p.y,q.x-p.x)
                scatter(key,FORMAL,(p.x,p.y,.171),a,(.77,w,rng.uniform(.626,.929) if j!=2 else .622))
    b.slab('stone',MEDIAN.buffer(.132).difference(MEDIAN.buffer(.004)),.182,.072)
    no_flower=merge([STREET.buffer(.18),box(-39.1,-523.2,28.,-481.)])
    shapely.prepare(no_flower)
    for side in [-1,1]:
        for x in np.arange(24.28,104.83,1.036):
            xx=AXIS+side*x
            for y,kind in [(-479.1,CARMINE),(-477.56,SMALL),(-478.31,SAGE),(-497.18,LIME)]:
                if shapely.contains_xy(no_flower,xx,y):continue
                scatter(kind,FORMAL,(xx,y,.018),rng.random()*TAU,(.84,.827,rng.uniform(.61,.99)))
        for y in np.arange(-470.73,-420.61,1.024):
            x=AXIS+side*24.267
            scatter(SMALL,FORMAL,(x,y,.051),rng.random()*TAU,(.989,.87,.58))
    # Planting islands at each approach and the two reflecting-pool edges.
    for x,y,w,d,z in GARDENS:
        for k in np.arange(-max(w,d)*.5+.5,max(w,d)*.5,.996):
            xx,yy=x+(k if w>d else 0),y+(k if w<=d else 0)
            scatter(rng.choice((SMALL,SAGE,LIME)),HEDGE,(xx,yy,z+.465),rng.random()*TAU,(.883,.76,.634))
    for s in (-1,1):
        for y in np.arange(-460.,-424.5,1.35):
            scatter(SMALL,FORMAL,(AXIS+s*6.698,y,.154),rng.random()*TAU,(.927,.713,.462))
    b.emit('Beds around the name wall | 校名石花坛',FORMAL)
    from siteplan import SOUTH_DIVIDER
    for plot in area_list(SOUTH_DIVIDER):
        left,_,right,_=plot.bounds
        for x in np.arange(left+1.43,right-1.32,.901):
            for k in (-1,0,1):
                key=SMALL if k==0 else LIME if x>18.5 else CARMINE
                scatter(key,FORMAL,(x,-533.97+.03155*x+.737*k,.183),
                        rng.uniform(0,TAU),(.941,.931,rng.uniform(.642,.983)))


def water_gardens():
    # Thin the existing seeds after the random draws, keeping distant
    # planting unchanged. Tree trunks occupy the gaps between bays.
    beds=[]
    for left,right in READING_BAYS:
        low,high=[channel_edges(x,260.,300.)[0] for x in (left,right)]
        beds.append(box(left-.36,min(low,high)-7.65,right+.36,max(low,high)+.08))
    seats=merge(beds)
    for points in SEEDS.values():
        points[:]=[p for p in points if not (270<p[0][1]<283 and
                   shapely.contains_xy(seats,*p[0][:2]))]

    rng=Random(6127)
    ring_y=channel_edges(19.1)[1]+.93
    for row in range(3):
        for x in np.arange(14.45,51.2,.69):
            y=channel_edges(x)[1]+1.53+.674*row+.13*sin(.39*x)
            if (x-19.1)**2+(y-ring_y)**2<1.05:
                continue
            h=.81+.08*sin(x*.17)+rng.uniform(-.04,.045)
            scatter(CARMINE,HEDGE,(x,y,grade(x,y)-.118),rng.uniform(0,TAU),(.87,.82,h))
    for x in np.arange(14.8,52,.36):
        y=channel_edges(x)[1]+rng.uniform(.31,.82)
        kind=LIME if rng.random()<.31 else SEDGE
        scatter(kind,HEDGE,(x,y,grade(x,y)-.054),rng.uniform(0,TAU),
                (.56,.48,rng.uniform(.38,.673)))
    for x in np.arange(20.,52.,.76):
        y=channel_edges(x)[0]-rng.uniform(.33,.86)
        scatter(SEDGE,HEDGE,(x,y,grade(x,y)-.063),rng.uniform(0,TAU),
                (.81,.47,rng.uniform(.22,.43)))


def build():
    if WEB:return
    rng=Random(183749)
    colour_library()
    models()
    waterside(rng)
    low_planting(rng)
    grass_edges(rng)
    parterres(rng)
    water_gardens()
    flush()
