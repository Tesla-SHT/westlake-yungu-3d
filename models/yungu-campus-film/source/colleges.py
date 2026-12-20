"""H1–H4. Courtyard blocks with planted terraces, rising parapets and open loggias."""
from math import pi,sin,cos
from random import Random

import numpy as np
from shapely import Polygon, Point, box, LineString
from shapely.affinity import scale
from shapely.ops import substring

from meshkit import Batch,WEB,TAU
from facade import edges,Elevation
from siteplan import shape,merge,area_list,rounded
from surfaces import surface

GROUP = '11 · H1–H4 | 本科生书院'
IDS = {1086146163:1,1086146164:2,1089412875:3,1089412876:4}
# A pair of C-shaped blocks share each courtyard approach. The dimensions of the
# window reveals and parapet slopes are optical estimates from the outdoor views.
PLINTH = 4.32
STOREY = 3.52
TERRACES = []
COURTS = []


def tier_masks(wid,number):
    g=shape(wid)
    west,south,east,north=g.bounds
    masks=[g]
    for i in range(2):
        if number in [1,3]:
            # A high west wing falls east in both directions round the court.
            u=west+(59 if not i else 44)
            v=west+(29.1 if not i else 14.8)
            region=merge([box(west-1,south-2,v,north+1),
                          box(west-1,south+18.4,u,north+1)])
        else:
            # The two taller ends of H4 flank the lower southeast corner.
            u=west+(55.4 if not i else 39.3)
            v=south+(17.4 if not i else 34)
            region=merge([box(west-1,south-1,u,north+1),
                          box(east-20.9,v,east+1,north+1),
                          box(west-1,north-17.4,east+1,north+1)])
        masks.append(g.intersection(region))
    return masks


def solid_screen(e,key,shape2d,d0,d1):
    """Extrude section polygons in elevation with real openings and jambs."""
    i=len(e.b.xyz)
    e.b.slab(key,shape2d,d1,d0)
    for k in range(i,len(e.b.xyz)):
        u,h,d=e.b.xyz[k]
        e.b.xyz[k]=e.at(u,d,h)


def loggia(e,x,width,z,glass):
    # The dorm room is recessed behind a terracotta screen. The two bottom
    # corners on each wide opening are filleted. The narrow balcony is open.
    l,r=x-width/2,x+width/2
    top=z+STOREY
    if WEB:
        e.pane('terracotta',l,r,0,z,top)
        e.sheet(glass,x-width*.108,.021,z+1.73,width*.716,2.58)
        e.sheet('darkglass',x+width*.382,.021,z+1.73,width*.18,2.58)
        return
    holes=[]
    for a,b in [(l+.209,l+width*.768),(l+width*.809,r-.149)]:
        y0,y1=z+.45,top-.46
        rad=min(.61,(b-a)*.3)
        coords=[(a,y1),(a,y0+rad)]
        for f in np.linspace(pi,1.5*pi,8)[1:]:
            coords.append((a+rad+rad*cos(f),y0+rad+rad*sin(f)))
        for f in np.linspace(1.5*pi,TAU,8):
            coords.append((b-rad+rad*cos(f),y0+rad+rad*sin(f)))
        coords.append((b,y1))
        holes.append(Polygon(coords))
    panel=box(l,z,r,top).difference(merge(holes))
    solid_screen(e,'terracotta',panel,-.229,.058)
    e.pane('redshade',l,r,-1.535,z,top)
    e.pane(glass,l+.307,l+.747*width,-.356,z+.49,top-.47)
    for j in range(4):
        e.bar('charcoal',l+.334+j*(.737*width-.334)/3,-.318,z+1.775,.072,.116,2.633)
    e.bar('charcoal',l+.518*width,-.312,z+1.31,width*.445,.096,.06)
    e.bar('ivory',l+.512*width,-.795,z+.435,width*.434,1.136,.061)
    e.pane('darkglass',l+.832*width,r-.15,-1.478,z+.16,top-.5)
    e.bar('slate',r-.208,-.866,z+1.78,.164,1.46,3.44)
    e.bar('redshade',l+.787*width,-.854,z+1.79,.29,1.5,3.48)
    e.bar('terracotta',l+.024,-.85,z+1.77,.371,1.566,3.56)
    e.bar('terracotta',x,-.86,z+.119,width,1.66,.252)
    for a,b in [(l+width*.81,r-.18)]:
        e.pane('vision',a,b,-.251,z+.39,z+1.16)
        e.bar('charcoal',(a+b)/2,-.237,z+1.17,b-a,.049,.038)


def window(e,x,w,z,number,rng,glass,end=False):
    main={1:'ivory',2:'warm',4:'porcelain'}[number]
    if number!=4:
        e.pane(main,x-w/2,x+w/2,0,z,z+STOREY)
        e.sheet(glass,x,.024,z+1.8,w*.89,2.41)
        e.bar(main,x,.31,z+.072,w+.025,.798,.239)
        if not WEB:
            for u in (x-w*.462,x+.113,x+w*.462):
                e.bar('edge',u,.147,z+1.781,.082,.249,2.48)
            e.bar('aluminium',x,.743,z+1.161,w,.047,.06)
            e.sheet('vision',x,.713,z+.62,w,1.02)
            e.bar(main,x-w/2,.275,z+1.761,.265,.934,3.53)
        return
    f=rng.random()
    trim=f<.33
    balcony=trim and f<.156 or f>.834
    narrow=.36<f<.75
    if end:
        trim,balcony,narrow=False,False,True
    hw=min(1.94,w*.651)
    low=z+.746 if not balcony else z+.307
    high=z+2.85
    if WEB:
        e.pane(main,x-w/2,x+w/2,0,z,z+STOREY)
        if trim:e.sheet('collegeGold',x,.021,(low+high)/2,hw+.32,high-low+.32)
        e.sheet(glass,x,.051,(low+high)/2,hw,high-low)
        return
    inset=1.637 if balcony else .241
    for side in (-1,1):
        e.bar(main,x+side*(w+hw)*.25,-.122,z+1.76,(w-hw)/2,.244,STOREY)
    e.bar(main,x,-.122,(low+z)/2,hw,.244,low-z)
    e.bar(main,x,-.122,(high+z+STOREY)/2,hw,.244,z+STOREY-high)
    if trim or balcony:
        liner='collegeGold' if trim else 'celadon'
        lip=.513 if trim else -.006
        depth=inset+lip+.019
        for side in [-1,1]:
            e.bar(liner,x+side*(hw/2+.061),lip-depth/2,(low+high)/2,.137,depth,high-low+.24)
        for k in [low-.052,high+.052]:
            e.bar(liner,x,lip-depth/2,k,hw+.052,depth,.118)
    e.sheet('gasket',x,-inset,(low+high)/2,hw+.053,high-low+.063)
    e.sheet(glass,x,-inset+.021,(low+high)/2,hw-.196,high-low-.19)
    e.bar(main if narrow else 'charcoal',x,-inset+.086,(low+high)/2,
          .196 if narrow else .076,.152,high-low)
    e.bar('charcoal',x,-inset+.052,z+1.376,hw,.061,.066)
    if balcony:
        e.bar('flashing',x,-.068,z+1.146,hw,.059,.054)
        e.sheet('vision',x,-.078,z+.714,hw,.836)


def rooftop(b,num,g,upper,z,main,rng):
    # Offset by 8 mm to suppress numerical slivers where two oblique edges
    # coincide. A zero-width sliver would generate walls across upper windows.
    terrace=g.difference(upper.buffer(.008,join_style='mitre')) if upper is not None else g
    b.slab('stone',terrace,z+.09,z-.142,main)
    roof=terrace.buffer(-.38,join_style='mitre')
    if upper is None:
        b.slab('collegeGreen',roof,z+.154,z+.084,'ivory')
    # The parapet continues on a slope even where the floor beneath steps down.
    for e in edges(b,terrace):
        tx,ty,_=e.at(e.length*.5,.138,0)
        if upper is not None and upper.contains(Point(tx,ty)):continue
        def rise(t):
            x,y,_=e.at(t,.0,.0)
            extra=0 if upper is None else STOREY*max(0,1-upper.distance(Point(x,y))/14.3)
            return z+1.134+extra
        count=max(1,round(e.length/(3. if WEB else 1.37)))
        d=np.linspace(0,e.length,count+1)
        for t0,t1 in zip(d,d[1:]):
            h0,h1=rise(t0),rise(t1)
            for pos in (0,-.234):
                face=[e.at(t0,pos,z-.14),e.at(t1,pos,z-.14),e.at(t1,pos,h1),e.at(t0,pos,h0)]
                b.face(main,face if not pos else face[::-1])
            b.face('warm',[e.at(t0,0,h0),e.at(t1,0,h1),e.at(t1,-.234,h1),e.at(t0,-.234,h0)])
            if not WEB:
                e.line('flashing',(t0,-.1,h0),(t1,-.1,h1),.047,5)
    # Service clusters are kept on the large upper flats.
    if upper is None:
        for part in area_list(roof,60):
            p=part.buffer(-4.34,join_style='mitre').representative_point()
            if p.is_empty:continue
            x,y=p.x,p.y
            b.box(main,x,y,z+1.47,6.05,5.76,2.705)
            b.box('collegeGreen',x,y,z+2.89,6.04,5.78,.172)
            b.box('shade',x,y-2.891,z+1.55,3.71,.22,1.31)
            if WEB:continue
            for dx,dy in [(0,-1),(0,1),(-1,0),(1,0)]:
                for j in range(9):
                    u=x+(4.719+1.46*j)*dx
                    v=y+(4.719+1.46*j)*dy
                    if not part.covers(box(u-1.3,v-1.3,u+1.3,v+1.3)):break
                    b.box('flashing',u,v,z+.79,1.22,1.21,1.24)
                    b.post('slate',u,v,z+1.416,z+1.454,.494,10)
        return
    for part in area_list(terrace,70):
        l,t,r,h=part.bounds
        for x in np.arange(l+7.69,r-4.63,13.63):
            for y in np.arange(t+7.39,h-4.25,13.28):
                if not part.covers(box(x-4.77,y-4.7,x+4.77,y+4.7)):continue
                b.box(main,x,y,z+.369,9.16,8.84,.571)
                b.box('collegeSedum',x,y,z+.667,8.47,8.26,.138)
                TERRACES.append((x,y,z+.72))
                if not WEB:
                    for a in [-1,1]:
                        for c in [-1,1]:
                            b.box('ivory',x+a*3.427,y+c*3.349,z+.825,.641,.659,.19)


def building(wid,num):
    masks=tier_masks(wid,num)
    b=Batch()
    rng=Random(901+num)
    main={1:'ivory',2:'warm',3:'terracotta',4:'porcelain'}[num]
    g=masks[0]
    # Recessed ground storey below the occupied levels, on independent piers.
    b.slab('glass2',g.buffer(-2.12,join_style='mitre'),PLINTH-.12,.086)
    b.slab('granite',g.buffer(.28,join_style='mitre'),.149,.079)
    b.slab(main,g,PLINTH+.07,PLINTH-.45)
    for e in edges(b,g):
        count=max(1,round(e.length/6.55))
        for x in np.linspace(.3,e.length-.3,count+1):
            e.bar(main,x,-.775,2.12,.411,.531,4.26)
            if not WEB:
                for dx in [-.915,.915]:
                    e.bar('edge',x+dx,-2.125,2.99,.064,.147,1.96)
        e.strip('charcoal',-.76,PLINTH-.591,1.318,.29)
    for level in range(6):
        tier=max(0,level-3)
        mask=masks[tier]
        z=PLINTH+level*STOREY
        # Opaque backing is set deep enough to leave true recesses at every bay.
        if not WEB:
            b.slab('shadowglass',mask.buffer(-2.,join_style='mitre'),z+STOREY,z)
        for e in edges(b,mask):
            L=e.length
            if L<.41:continue
            if g.contains(Point(e.at(L*.5,.19,0)[:2])):
                e.pane(main,0,L,0,z,z+STOREY)
                if not WEB:
                    e.strip('slate',.02,z+.11,.1,.069)
                    e.sheet('shade',L*.52,.01,z+1.73,min(2.52,L*.4),1.63)
                continue
            count=max(1,round(L/(9.624 if num==3 else 3.796)))
            w=L/count
            for j in range(count):
                x=w*(j+.5)
                tint=rng.choice(('glass1','glass2','glass2','glass3','glass4','glass5','glass7'))
                if num==3 and w>4.88 and (L>19.4 or level>=4):
                    loggia(e,x,w,z,'clayGlass'+str((j*17+level*29+round(L*.8))%5))
                elif num==3 and w>1.22:
                    e.pane(main,x-w/2,x+w/2,0,z,z+STOREY)
                    e.sheet('glass3',x,.016,z+1.862,1.536,2.46)
                elif w>1.32:
                    window(e,x,w,z,num,rng,tint,L<16.1)
                else:
                    e.pane(main,x-w/2,x+w/2,0,z,z+STOREY)
            if num==3:
                e.bar(main,.027,-.75,z+STOREY/2,.144,1.67,STOREY)
                e.bar(main,L-.027,-.75,z+STOREY/2,.144,1.67,STOREY)
        if level>=3:
            rooftop(b,num,mask,masks[tier+1] if tier<2 else None,z+STOREY,main,rng)
    b.emit(f'H{num} · Courtyard college | 书院',GROUP,[wid],code=f'H{num}',levels=7,
        basis='OSM plan. Recesses, terrace breaks, pitch and parapet slopes interpreted from exterior views.')


def courtyard(y):
    b=Batch()
    delta=y-171.74
    # A pair of planted courts, a paved path round each and a folded canopy between.
    for x0,base,x1,top,colour,rad in [(410,187,462.25,225,'stone',2.8),
                                     (440,124.3,493.1,163.3,'promenade',13.31)]:
        base+=delta
        top+=delta
        ground=box(x0-.76,base-.79,x1+.76,top+.72)
        middle=rounded(ground.buffer(-5.86,join_style='mitre'),rad)
        b.slab(colour,ground,.127,.058,'stone')
        b.slab('turf',middle,.168,.109,'soil')
        COURTS.append(middle)
        if WEB:continue
        for i in range(3):
            u=x0+13.+8.61*i
            b.box('wood',u,base+5.08,.642,2.19,.677,.1)
            for dx in (-.74,.74):
                b.box('charcoal',u+dx,base+5.08,.343,.117,.381,.512)
    apron=box(399,y-22.8,441,y+.09)
    if y<200:
        # V44-H34-GRASS and V44-H34-RIM, registered to our H3 southwest
        # corner. Cut through the forecourt so the lawn is not buried.
        grass=box(393.32,161.07,413.394051,165.785727)
        rim=box(392.959,160.787,413.755,166.121)
        apron=box(391.48,y-22.8,441,y+.09).difference(rim)
        b.slab('soil',grass,.161,.061)
        b.slab('turf',grass,.193,.161)
        b.slab('granite',rim.difference(grass),.281,.061)
        for x in (396.22,401.58,406.94,411.32):
            for v in (160.939,165.949):
                b.box('stone',x,v,.393,2.57,.36,.229)
                for k in (-1,0,1):
                    b.box('wood',x,v+k*.144,.548,2.63,.133,.082)
        if not WEB:
            for i in range(1,20):
                x=393.32+i*1.004
                for v in (160.939,165.949):
                    b.box('joint',x,v,.281,.013,.309,.004)
    b.slab('paving',apron,.143,.101)
    # West-facing opening with an inclined roof and recessed glass running back
    # to the courtyard. Narrow planter behind the spine.
    fold=Elevation(b,(425,y-.02),(425,y-23.8))
    w=fold.length
    face=Polygon([(0,.127),(0,11.437),(13.6,5.39),(w,4.74),(w,.127)])
    door=Polygon([(1.45,1.24),(1.45,8.516),(6.29,6.42),(6.29,1.24)])
    for t in (9.6,13.1,16.6,20.1):
        door=door.union(box(t,1.76,t+1.621,3.72))
    solid_screen(fold,'celadon',face.difference(door),-3.06,-2.7)
    for u,v,h,j in [(0,13.6,11.437,5.39),(13.6,w,5.39,4.74)]:
        solid_screen(fold,'ivory',Polygon([(u,h),(v,j),(v,j-.347),(u,h-.347)]),-4.42,3.97)
    fold.bar('ivory',.184,.035,5.78,.368,7.91,11.32)
    fold.bar('collegeGold',.367,.609,5.51,.22,6.466,10.75)
    fold.bar('ivory',13.37,.41,2.606,.211,5.63,5.129)
    for x in np.arange(3.9,23.,2.46):
        fold.bar('edge',x,-3.364,2.18,.123,.214,4.13)
    fold.pane('glass1',0,w,-3.393,.173,4.18)
    b.box("stone",430.48,y-11.66,.681,3.85,20.63,1.14)
    b.box("turf",430.48,y-11.66,1.254,3.41,20.21,.148)
    # Sheltered walkway opening on the opposite side of the court.
    b.box('terracotta' if y<200 else 'warm',470.56,y+17.64,4.12,10.21,28.07,.64)
    for v in np.arange(y+6,y+31,5.93):
        for u in (466.2,474.6):
            b.box('pearl',u,v,2.096,.424,.42,3.97)
    b.emit(('H3 / H4' if y<200 else 'H1 / H2')+' · Courtyards | 连廊与庭院',GROUP)


def build():
    surface('terracotta','d6846d',.673,.038)
    for i,color in enumerate(['53606a','506671','526168','657786','3b515c']):
        surface('clayGlass'+str(i),color,.125,.42,('ffcc8e',0,[.12,.425,.045,.67,.027][i]),coat=.432)
    surface('redshade','a45945',.66,.09)
    surface('porcelain','e5e9dc',.65,.026)
    surface('celadon','b6d1bb',.66,.027)
    surface('collegeGold','ee8d33',.5,.073)
    surface('collegeGreen','307545',.76,.021)
    surface('collegeSedum','6a773f',.91,.0)
    surface('promenade','edcf9d',.82,.014)
    for wid,num in IDS.items():
        building(wid,num)
    courtyard(171.74)
    courtyard(339.51)
