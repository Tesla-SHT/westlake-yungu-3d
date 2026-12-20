"""The nine research wings, their bridges and the two northern complexes."""
from math import pi,hypot,cos,sin
from random import Random
import numpy as np
from shapely import Polygon, box

from meshkit import Batch,WEB
from siteplan import shape,coords,circle,merge,LOOP
from facade import Elevation,edges,curtain,granite_panel,rooftop_plant
from lettering import sign
from surfaces import surface

GROUP="04 · Institutes | 四大学院"
NORTH="05 · Northern courts | 教学科研"
PITCH=(7.20,12.40,17.60,22.80)
# Roof arrays follow the different lengths and jogs of the individual wings.
WINGS=[
 (1044735122,'E1','engineering',[(173,-58,55,24,0)]),
 (1392538177,'E2','engineering',[(156,-111.7,88,23,0)]),
 (1044735121,'E3','engineering',[(89.9,-161.1,65,23,90),(133,-173.4,60,22.4,0),(171,-162.7,27,18,90)]),
 (1044735119,'E4','science',[(29.4,-187.7,78.5,23.5,90)]),
 (1044735118,'E5','science',[(-42.5,-186.2,80,23.4,90)]),
 (1044735125,'E6','life',[(-106.3,-137,45,22.1,90),(-154,-141,65,23.4,0)]),
 (1392538178,'E7','life',[(-156.6,-82.6,50.5,23.4,0),(-194,-92.5,31,22,0)]),
 (1044735124,'E8','medical',[(-182,-21.6,60.3,22.9,0),(-222,-12,55.8,21,0)]),
 (1044735123,'E9','medical',[(-187,36.9,78.7,22.6,0)])
]
LINKS=[(1087634224,'E8–E9'),(1087634225,'E6–E7'),(1392538179,'E1–E2'),(1392538180,'E2–E3'),(1044735120,'E4–E5')]


def wing_frame(e):
    # The white perimeter wraps the set-back glass. A dark drip channel
    # separates the aluminium soffit from the end piers.
    e.strip('ivory',.34,25.896,2.68,.942)
    e.strip('edge',1.491,25.392,.108,.087)
    e.strip('stone',.125,.222,1.86,.168)
    for x in (.708,e.length-.708):
        e.bar('ivory',x,.339,12.93,1.426,2.674,25.46)
        if not WEB:
            for z in PITCH:
                e.bar('seam',x,1.683,z,1.409,.023,.019)
    if not WEB:
        for x in np.arange(1.43,e.length-1.4,1.746):
            e.bar('seam',x,.415,25.414,.012,2.43,.028)


def light_slot(e,at_end):
    """Vertical glazing in the staggered returns of the laboratory wings."""
    x=e.length-.863 if at_end else .863
    e.bar('darkglass',x,.07,12.864,1.56,.083,25.284)
    for u in (-.788,.788):
        e.bar('ivory',x+u,.125,12.817,.138,.39,25.61)
    for z in PITCH:
        e.bar('edge',x,.137,z,1.466,.161,.175)
        if not WEB:
            e.bar('aluminium',x,.119,z-1.56,1.458,.123,.052)
    e.bar('flashing',x,.124,12.875,.048,.116,25.21)


def build_wing(wid,code,style,arrays):
    b=Batch()
    g=shape(wid)
    centre=(*g.centroid.coords[0],0)
    def emit(part):
        b.emit(f"{code} · {part}",GROUP,[wid],origin=centre,code=code,levels=4)
    # Two short risers match the iter20 plinth without projecting into
    # the loop's inner walkway. Each outline follows its individual OSM wing.
    for distance,z,material in ((.77,.165,'granite'),(.384,.299,'stone')):
        surround=g.buffer(distance,join_style='mitre').difference(g)
        b.slab(material,surround,z,-.034,'trim')
    # High-level grilles, roof curb, projecting white perimeter frame.
    b.slab('dark',g.buffer(-1.02,join_style='mitre'),22.94,.041)
    b.slab('gravel',g,26.05,25.25,'ivory')
    b.slab('roof',g.buffer(-1.405,join_style='mitre'),25.45,22.85,'edge')
    parapet=g.difference(g.buffer(-.32,join_style='mitre'))
    b.slab('ivory',parapet,26.48,26.035)
    for k,e in enumerate(edges(b,g)):
        L=e.length
        # Curved joints are internal where the bars run into the ring.
        p=e.at(L*.5,0,0)
        if hypot(*p[:2])<151.1:
            e.strip('ivory',-.14,24.48,.27,3.97)
            continue
        if L>27.18:
            curtain(e,PITCH,style,wid+k,columns=1.82,slats=True,recess=.702)
            wing_frame(e)
            e.strip("pearl",-.89,24.001,.525,2.418)
            e.strip("warm",-.52,23.036,1.19,.41)
            e.strip("flashing",-.3,26.401,.74,.12)
            if not WEB:
                for z in np.arange(23.3,25.38,.24):
                    e.strip("aluminium",-.54,z,.28,.077,.38)
                for x in [1.414,L-1.414]:
                    e.bar("ivory",x,-.423,13.224,2.51,1.26,26.45)
                for x in np.linspace(3.2,L-3.2,max(2,round(L/10.8))):
                    e.bar("flashing",x,-.664,24.245,.12,.572,2.48)
                # Entrances, kick rails, paired grips and soffit seams.
                if L>48:
                    centre_x=L*.476
                    e.bar("flashing",centre_x,1.38,4.84,11.4,4.201,.323)
                    e.bar("lineLight",centre_x,3.38,4.681,11.3,.06,.056)
                    for offset in [-3.52,-1.76,0,1.76,3.52]:
                        e.bar("edge",centre_x+offset,-.486,2.08,.133,.15,4.09)
                        if abs(offset)<3.4:
                            e.bar("flashing",centre_x+offset+.166,-.371,1.47,.052,.067,1.54)
                    e.bar("pearl",centre_x,-.42,4.033,7.213,.246,.18)
                    for offset in [-4.5,4.5]:
                        e.bar("stone",centre_x+offset,-.05,2.45,1.96,1.34,4.75)
        else:
            granite_panel(e,.068,26.35,'ivory',step=5.22,start=.008)
            if 13.1<L<26.8:
                light_slot(e,code in ('E2','E4','E6','E8'))
            if not WEB and L>5.5:
                # Fine flutes and small cladding joints are silhouettes near an entrance.
                for x in np.arange(.15,L-.13,.237):
                    e.bar('pearl',x,.022,13.46,.038,.043,25.59)
                e.strip('ivory',-.56,24.56,1.24,3.97)
    emit('White frames and shading | 白色外框与遮阳')
    for k,(x,y,length,depth,rot) in enumerate(arrays):
        rooftop_plant(b,x,y,26.08,length,depth,rot*pi/180,seed=wid+k)
        # Parallel maintenance runs and grating on the exposed equipment deck.
        angle=rot*pi/180
        for offset in (-depth*.432,depth*.432):
            u,v=x-sin(angle)*offset,y+cos(angle)*offset
            b.box('slate',u,v,26.564,length-.55,1.185,.192,angle)
            if not WEB:
                for t in np.arange(-length/2+.58,length/2-.39,1.24):
                    b.box('aluminium',u+cos(angle)*t,v+sin(angle)*t,26.669,.04,1.153,.035,angle)
    emit('Roof | 机械层与格栅')


def bridge_link(wid,code):
    b=Batch()
    g=shape(wid)
    main=wid==1044735120
    low=5.87 if main else 6.01
    top=23.2 if main else 18.11
    b.slab('glass2',g.buffer(-.216,join_style='mitre'),top,low)
    b.slab('pearl',g,low+.38,low-.3)
    b.slab('gravel',g,top+.47,top-.25,'ivory')
    for k,e in enumerate(edges(b,g)):
        if main and e.length<25:continue
        curtain(e,[z for z in PITCH if z>low+.9 and z<=top],'link',wid+k,1.86,recess=.104,ends=False,base=low)
        if main:
            # A projecting frame, vertical joints and transoms stay visible
            # through the deep reveal at the south end of the science court.
            e.strip('ivory',.568,low-.132,1.65,.433)
            for z in (7.24,12.4,17.6,22.79):
                e.strip('pearl',.246,z,.965,.617)
                e.strip('edge',.572,z-.367,.24,.089)
            for u in np.linspace(.146,e.length-.146,21):
                e.bar('aluminium',u,.19,(top+low)/2,.075,.385,top-low)
        if not WEB:
            n=max(2,round(e.length/4.7))
            for i in range(n):
                for z in ([7.24,17.6] if main else [7.24]):
                    a,bh=(z,z+4.98) if i%2 else (z+4.98,z)
                    e.line('edge' if main else 'pearl',(i*e.length/n,.156,a),
                           ((i+1)*e.length/n,.156,bh),.063 if main else .119,6)
            if main:
                e.strip('pearl',.27,12.55,1.042,.67)
                e.strip('pearl',.27,17.68,1.042,.67)
                for z in (7.17,12.41,17.59):
                    e.strip('white',.39,z,1.27,1.034)
                    e.strip('aluminium',.47,z+1.189,.87,.176)
        e.strip('ivory',.228,top+.27,.9,.73)
    b.emit(code+" · Elevated link | 空中连廊",GROUP,[wid],code=code)


def northern(wid,code,style,levels,roof_config):
    b=Batch()
    g=shape(wid)
    top=levels[-1]
    b.slab('wall',g.buffer(-1.31,join_style='mitre'),top,.05)
    b.slab('gravel',g,top+.55,top-.21,'ivory')
    b.slab('ivory',g.difference(g.buffer(-.415,join_style="mitre")),top+1.32,top+.49)
    for j,e in enumerate(edges(b,g)):
        L=e.length
        if L<6.05 or (L<17 and j%3):
            granite_panel(e,.052,top+.61,step=4.6)
        else:
            curtain(e,levels,'teaching' if style!='lab' else 'book',wid+j,
                    columns=1.63,recess=1.108)
            if style=='lab':
                for z in levels:
                    e.strip('white',-.026,z-.41,.96,.825)
            e.strip("white",-.1,top+.272,.637,1.26,-.04)
            for x in (1.32,L-1.32):
                e.bar("ivory",x,-.55,top/2,2.5,1.347,top)
            if not WEB:
                for x in (1.36,L-1.36):
                    for z in levels[:-1]:
                        e.bar('seam',x,.14,z,2.418,.019,.023)
                e.strip('edge',-.612,.699,.54,1.21)
                if L>60:
                    e.strip('seam',-.57,top+.796,.693,.12)
                    e.bar("white",L*.452,.79,5.25,17.1,4.3,.347)
    b.emit(f"{code} · {style} | 楼体与外遮阳",NORTH,[wid],code=code,levels=len(levels))
    for index,(x,y,w,d,ang,kind) in enumerate(roof_config):
        z=top+.6
        if kind=="units":
            rooftop_plant(b,x,y,z,w,d,ang,wid+index,False)
        elif kind=="garden":
            b.box("turf",x,y,z+.168,w,d,.31,ang)
            if not WEB:
                for v in np.arange(-w*.5,w*.5,.85):
                    if round(v/.85)%6==0:b.box('paving',x+v*cos(ang),y+v*sin(ang),z+.33,.6,d,.05,ang)
        elif kind=="solar":
            b.box('slate',x,y,z+.52,w,d,.32,ang)
            for u in np.linspace(-w/2+1,w/2-1,max(2,round(w/2.17))):
                b.box('solar',x+u*cos(ang),y+u*sin(ang),z+.76,1.95,d-.44,.137,ang)
    if wid==1087909088:
        b.post('ivory',162,87.5,z+.08,z+2.02,3.65,48)
        b.ellipsoid('pearl',(162,87.5,z+2.),(3.64,3.64,2.98),32,12)
    b.emit(f"{code} · terraces and equipment | 屋面",NORTH,[wid],code=code)


def build():
    for k,col in [('greenPanel','96ad50'),('yellowPanel','d4b444'),('oxide','b6412f'),
                  ('rust','b95836'),('bluePanel','497594')]:
        surface(k,col,.42,.23)
    for params in WINGS:build_wing(*params)
    for params in LINKS:bridge_link(*params)
    northern(1087909091,"E13","Teaching · 教学中心",[5.97,10.84,15.71,20.58,25.45],
        [(38,221,34,14,pi/2,'garden'),(38,183.5,31,13,pi/2,'units'),
         (99,212,65,16,0,'units'),(92,166,29,22,0,'garden'),(77,189,24,12,0,'solar')])
    northern(1087909088,"E11","Research · 科研中心",[6.46,11.66,16.86,22.06,27.26],
        [(201.5,118,77,13,0,'units'),(231,68,59,22,-.045,'solar'),
         (189,71,13,21,0,'garden'),(169,92.5,23,16,0,'units')])
    g=shape(1084289989)
    b=Batch()
    b.slab('ivory',g,20.21,.044)
    b.slab('roof',g.buffer(-.45,join_style='mitre'),20.53,20.16)
    for e in edges(b,g):
        for z in (1.31,9.28,18.73,20.14):
            e.strip('joint',.015,z,.08,.15)
        if not WEB:
            for u in np.arange(0,e.length,.56):
                e.bar("pearl",u,.03,10.71,.044,.068,18.14)
    rooftop_plant(b,-202.9,104.57,20.49,46.3,20.2,0,711,False)
    b.emit('E · West service building | 西北配套',NORTH,[1084289989])
