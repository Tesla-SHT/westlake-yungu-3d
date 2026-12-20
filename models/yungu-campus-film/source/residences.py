"""Modular surfaces for residences: courtyard colleges, balconies, villas and roof gardens."""
import re
from random import Random
from math import pi,cos,sin,hypot
import numpy as np
from shapely import Polygon,box,LineString
from shapely.affinity import rotate,translate

from meshkit import Batch,WEB,TAU
from siteplan import WAYS,BUILDINGS,shape,merge,rounded
from facade import edges,Elevation,curtain,granite_panel,rooftop_plant
from surfaces import surface
from lettering import sign

WEST='10 · C & F | 西侧公寓'
GARDEN='12 · Garden houses | 庭院住宅'
GARDEN_IDS=list(range(1421667890,1421667901))
WEST_BLOCKS={i:w['name'] for i,w in WAYS.items() if i in BUILDINGS and
             re.search(r'(?:[CF])(?:[1-9]|1[0-5])$',w.get('name',''))}


def panel(e,centre,z,w,h,glass,trim,project=.115,coloured=False,balcony=False):
    e.sheet('dark',centre,.021,z,w+.213,h+.216)
    e.sheet(glass,centre,.045,z,w,h)
    if WEB:return
    for sign_ in [-1,1]:
        e.bar(trim,centre+sign_*(.5*w+.073),project/2+.053,z,.142,project+.134,h+.292)
        e.bar(trim,centre,project/2+.055,z+sign_*(.5*h+.074),w+.133,project+.12,.145)
    if coloured:e.bar('charcoal',centre,.081,z,.05,.128,h)
    if balcony:
        e.bar(trim,centre,.523,z-h*.5-.071,w+.25,1.033,.149)
        e.bar('edge',centre,1.012,z-h*.5+.94,w+.232,.064,.058)
        e.sheet('vision',centre,1.007,z-h*.5+.455,w+.211,.9)
        for direction in (-1,1):
            e.bar('flashing',centre+direction*w*.49,1.02,z-h*.5+.5,.051,.045,.91)


def west_block(wid,name):
    group=re.search(r'([CF])(\d{1,2})$',name)
    code=group.group(0)
    n=int(group.group(2))
    phase1=group.group(1)=='C'
    if phase1:
        count,ht=(10,32.4) if n<7 else (12,39.9) if n<11 else (10,33.5) if n!=15 else (12,39.9)
    else:
        if n in [6,7,8]:
            count,ht=10,33.6
        elif n==1:count,ht=10,34.2
        elif n in [2,3,4,5]:count,ht=12,39.8
        else:count,ht=11,36.56
    rng=Random(wid)
    g=shape(wid)
    b=Batch()
    concrete='warm' if (n%3==1 and phase1) else 'ivory' if phase1 else 'pearl'
    b.slab("shadowglass",g.buffer(-.39,join_style="mitre"),ht,.079)
    b.slab("granite",g.buffer(.38,join_style='mitre'),.241,.064)
    story=(ht-.18)/count
    for j,e in enumerate(edges(b,g)):
        L=e.length
        if L<5.02:
            granite_panel(e,.15,ht-.04,concrete,False)
            continue
        long=abs(e.c)>.82 and L>=9
        extent=3.34 if long else 3.66
        cells=max(1,round((L-.68)/extent))
        step=(L-.68)/cells
        solid=not long and (n+j)%4==0
        if solid:
            granite_panel(e,.18,ht-.18,concrete,True,step=6.48)
            for k in range(count):
                e.sheet('glass2',L*.23,.07,(k+.545)*story,1.52,2.21)
            continue
        e.pane('wall' if phase1 else 'charcoal',0,L,0,.16,ht)
        for k in range(count):
            z=.18+story*k
            if phase1 or k%2==0:
                e.strip(concrete,.225,z+.24,.544,.485,-.118)
            elif not WEB:
                e.strip('dark',.239,z+.08,.551,.16,-.118)
            for m in range(cells):
                x=.34+(m+.5)*step
                room=rng.choice(['glass2','glass2','glass3','glass3','glass4','glass6','glass7'])
                balcony=(m+n)%3==0 and long and k>0
                if k==0 or not long:
                    e.bar(concrete,x,.068,z+story*.51,step+.045,.116,story-.14)
                    e.sheet(room,x,.16,z+story*.548,step*.66,story*.534)
                    if not WEB:e.bar('edge',x,.206,z+story*.548,.047,.074,story*.54)
                else:
                    e.sheet(room,x,.061,z+story*.53,step-.147,story-.91)
                    if m%2==0 or phase1:
                        e.bar(concrete,x-step/2,.21,z+story*.52,.342,.651,story)
                    if not WEB:
                        e.bar('edge',x,.137,z+story*.52,.053,.184,story-.69)
                        if m%5==n%5:
                            e.bar('copper' if phase1 else 'peach',x+step*.39,.292,z+story*.523,.411,.48,story-.69)
                        if k%2==0 or phase1:
                            e.bar('flashing',x,.299,z+story-.238,step,.52,.377)
                        if balcony or not phase1:
                            e.bar(concrete,x,.504,z+.252,step+.084,.982,.233)
                            e.sheet('glass4',x,.936,z+.751,step-.123,.837)
                            e.bar('aluminium',x,.958,z+1.174,step,.076,.063)
                            for side in (-1,1):
                                e.bar('gasket',x+side*(step/2-.043),.944,z+.741,.058,.054,.873)
            if long and k%3==1:
                e.bar(concrete,L*.101,.272,z+story*.52,.739,.73,story+.012)
        for x in (0,L):
            e.bar(concrete,x,.15,ht*.5,.64,.88,ht)
        e.strip(concrete,.2,ht-.179,.678,.511,-.178)
        if long and L>23:
            e.bar('flashing',L*.442,1.124,3.267,7.84,2.778,.283)
            e.bar('darkglass',L*.442,.34,1.671,5.83,.63,2.79)
    b.slab('gravel',g,ht+.187,ht-.091,'edge')
    b.slab(concrete,g.difference(g.buffer(-.28,join_style='mitre')),ht+1.32,ht+.158)
    l,bottom,r,top=g.bounds
    for t in ([.22,.5,.78] if r-l>43 else [.32,.69]):
        x=l+(r-l)*t
        y=(bottom+top)/2
        if not g.covers(box(x-3.55,y-3.25,x+3.55,y+3.25)):
            pt=g.representative_point()
            x,y=pt.x,pt.y
        b.box("wall",x,y,ht+1.72,6.65,5.78,3.25)
        b.box("roof",x,y,ht+3.38,6.94,6.06,.22)
        if not WEB:
            b.box("shade",x,y-2.918,ht+1.81,3.31,.075,1.14)
            for i in range(4):
                b.box('flashing',x+4.3,y+(i-1.5)*1.32,ht+.58,1.56,1.04,.91)
    b.emit(code+' · '+name,WEST,[wid],code=code,levels=count,roof_datum_m=ht,
           height_basis='Phase I project type or photo estimate; not an as-built survey')


def garden_house(wid):
    b=Batch()
    g=shape(wid)
    floors=2 if wid in GARDEN_IDS[:2] else 4
    z=7.2 if floors==2 else 13.35
    b.slab('ivory',g,z,.09)
    b.slab('roof',g.buffer(.222,join_style='mitre'),z+.35,z-.025)
    b.slab('warm',g.difference(g.buffer(-.312,join_style='mitre')),z+.69,z+.312)
    for k,e in enumerate(edges(b,g)):
        if e.length<2.52:continue
        count=max(1,round(e.length/3.8))
        width=e.length/count
        for floor in range(floors):
            mid=(floor+.53)*z/floors
            for j in range(count):
                x=width*(j+.5)
                panel(e,x,mid,width*.695,2.28,'glass3','flashing',.077,True)
            e.strip('warm',.078,mid+1.54,.422,.277)
        if e.length>12.8:
            e.bar('wood',e.length*.25,.47,3.22,5.1,1.91,.236)
            e.sheet('glass1',e.length*.25,.218,1.685,2.21,2.906)
    b.emit(f'D{wid-GARDEN_IDS[0]+1} · Garden houses',GARDEN,[wid],levels=floors)


def build():
    surface('shade','34414c',.42,.28)
    for wid,name in WEST_BLOCKS.items():
        west_block(wid,name)
    for wid in GARDEN_IDS:
        garden_house(wid)
    import colleges
    colleges.build()
