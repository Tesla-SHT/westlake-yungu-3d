"""Asymmetric auditorium, 60 enamelled piers, raked academic ring and roof structure."""
from math import sin,cos,pi,radians,atan2
import random
import numpy as np

from meshkit import Batch, WEB, TAU, polar
from siteplan import HALL,START,END,RING_IN,RING_OUT,circle,sector
from cinema import practical
from lettering import sign

CENTRE=(0.,0.)
AUD="02 · E0 | 学术会堂"
RING="03 · E10 | 学术环"
DH=1044735126
DR=1044735117


def emit_auditorium(batch,label,**kwargs):
    return batch.emit("E0 · "+label,AUD,[DH],origin=(*HALL,0),code='E0',**kwargs)


def emit_ring(batch,label,**kwargs):
    return batch.emit("E10 · "+label,RING,[DR],origin=(0,0,0),code='E10',**kwargs)


def auditorium():
    h=HALL
    n=96 if WEB else 360
    b=Batch()
    # The map polygon also contains the outer landing. The canopy diameter
    # and eccentric lantern use the section and the as-built roof images.
    for r,z,height in [(43.08,.12,.10),(42.61,.218,.102),(42.14,.316,.105),(41.67,.414,.11)]:
        b.post('paving',*h,z-height,z,r,n)
    b.post('soffit',*h,10.98,11.68,39.85,n)
    b.post('ivory',*h,11.57,12.16,40.37,n)
    b.post('pearl',*h,12.08,12.92,39.43,n)
    b.post('stone',*h,12.94,13.02,39.32,n)
    b.annulus('ivory',h,39.14,39.51,12.91,13.17,n=n)
    b.annulus('fin',h,40.34,40.415,11.55,11.65,n=n)
    b.annulus('lineLight',h,39.33,39.44,11.51,11.59,n=n)
    b.arc('soffit',h,39.5,32.75,11.45,10.53,n=n,inside=True)
    emit_auditorium(b,'Roof and entrance steps | 外檐与台基')
    upper=(h[0]+8.15,h[1]+12.45)
    b.post('seam',*upper,12.8,20.58,21.25,n)
    b.post('pearl',*upper,20.55,20.91,21.59,n)
    b.post('ivory',*upper,20.92,20.98,21.32,n)
    b.annulus('fin',upper,21.25,21.52,20.85,21.10,n=n)
    if not WEB:
        for i in range(460):
            a=i*TAU/460
            b.box('white',*polar(upper,21.377,a,16.82),.27,.154,7.59,a)
        for i in range(94):
            a=i*TAU/94
            b.box('seam',*polar(h,39.458,a,12.61),.035,.022,1.02,a)
            b.box('seam',*polar(h,40.374,a,11.87),.031,.023,.56,a)
        for i in range(148):
            a=i*TAU/148
            b.line('seam',polar(h,32.5,a,0),polar(h,39.4,a,0),10.964,.015,.023)
        for c,r,z in [(h,39.21,13.031),(upper,21.26,20.989)]:
            for i in range(1,round(r*2.5)):
                v=i*.8-r
                half=(r*r-v*v)**.5
                b.box('seam',c[0]+v,c[1],z,.013,2*half,.016)
    emit_auditorium(b,'Eccentric lantern | 偏心上层与金属格栅',roof_height_m=21.1)
    # Teardrop section. Every blade turns through the same angle relative
    # to the radial line. Its shadow narrows across the facade.
    for j in range(60):
        angle=(j+.38)*TAU/60
        cx,cy,_=polar(h,38.29,angle,0)
        c,s=cos(angle-.29),sin(angle-.29)
        boundary=[]
        for i in range(10 if WEB else 26):
            t=i*TAU/(10 if WEB else 26)
            u=1.93*cos(t)
            v=.597*sin(t)*(1+.63*cos(t))
            boundary.append((cx+c*u-s*v,cy+s*u+c*v))
        for k,(low,top) in enumerate([(0.396,11.61)] if WEB else [(.392,3.132),(3.132,5.91),(5.91,8.692),(8.692,11.61)]):
            pts=[(x,y,z) for z in (low,top-.009) for x,y in boundary]
            m=len(boundary)
            b.indexed('columns',pts,[(i,(i+1)%m,(i+1)%m+m,i+m) for i in range(m)],smooth=True)
            if not WEB:
                b.indexed('seam',[(x,y,z) for z in (top-.01,top+.001) for x,y in boundary],
                          [(i,(i+1)%m,(i+1)%m+m,i+m) for i in range(m)],smooth=True)
        if not WEB:
            b.box('pinlight',*polar(h,38.4,angle-.028,.429),.399,.18,.018,angle)
            lamp=practical("E0 · Pier washer",polar(h,38.4,angle-.028,.46),34,
                           colour=(1,.524,.196),area=(.34,.138))
            lamp.rotation_euler=(pi,0,angle)
    emit_auditorium(b,'60 teardrop piers | 水滴形柱廊',pier_count=60)
    if not WEB:
        from hall import foyer
        foyer(b,emit_auditorium)
    # Full-height glazed drum. Opaque back-painted glass is tinted by bay.
    rand=random.Random(209)
    bays=120
    for j in range(bays):
        a0,a1=(j+.34)*TAU/bays,(j+1.34)*TAU/bays
        mid=(a0+a1)*.5
        lower=rand.choice(['atrium','atrium','glass3','nightglass'])
        if j%20 in range(7,12): lower='nightglass'
        if not WEB: lower='transparent'
        b.arc(lower,h,32.74,32.74,.384,4.9,a0,a1,2)
        b.arc('vision' if not WEB else 'glass4',h,32.75,32.75,4.89,10.65,a0,a1,2)
        b.box('aluminium',*polar(h,32.798,a0,5.522),.131,.083,10.22,a0)
        if not WEB:
            b.box('warm',*polar(h,32.864,a0,5.517),.026,.029,10.22,a0)
            if j%20 in (7,9,11):
                b.box('flashing',*polar(h,32.855,mid,1.852),.102,.066,2.84,mid)
                for side in [-1,1]:
                    b.post('aluminium',*polar(h,32.97,mid+side*.0034,1.22)[:2],1.15,2.37,.029,8)
            if j%20 in range(7,12):
                b.box('flashing',*polar(h,32.85,mid,3.25),.16,1.72,.09,mid)
    for z in [.49,4.858,4.97,10.45]:
        b.annulus('flashing',h,32.72,32.86,z,z+.082,n=n)
    if not WEB:
        for j in range(20):
            a=j*TAU/20
            b.box('lineLight',*polar(h,33.9,a,10.949),.04,9.71,.036,a)
            practical("E0 · Recess",polar(h,35.62,a,8.43),260,colour=(1,.535,.239),area=(4.,3.))
        # Paving joints and the contrasting guide at the edge of the colonnade.
        for j in range(180):
            a=j*TAU/180
            b.box('joint',*polar(h,37.14,a,.416),8.84,.012,.007,a)
        for radius in (34.31,35.84,37.37,38.9,40.43):
            b.annulus('joint',h,radius-.009,radius+.009,.414,.419,n=n)
        b.annulus('yellow',h,40.86,40.99,.414,.422,n=n)

    # The lawn sign faces the southwest path in the approach footage.
    angle=radians(-22.)
    x,y=36.18,-23.95
    b.box('stone',x,y,1.025,4.32,.435,2.03,angle)
    b.box('slate',x,y,.083,4.4,.49,.151,angle)
    if not WEB:
        x+=sin(angle)*.219
        y-=cos(angle)*.219
        sign(b,'dark','学 术 会 堂',x,y,1.04,.375,angle)
        sign(b,'edge','Auditorium',x,y,.697,.202,angle)
    # Recessed entrance bays and bronze transoms correspond to the
    # auxiliary hall mesh. Keep the original six door groups aligned.
    for group in range(6):
        mid=(20*group+9.84)*TAU/120
        for delta in (-.132,.132):
            a=mid+delta
            b.box('gold',*polar(h,32.99,a,2.832),.48,.115,4.86,a)
        b.annulus('gold',h,32.75,33.25,5.164,5.268,mid-.134,mid+.134,10)
        b.annulus('edge',h,32.71,33.47,.413,.438,mid-.131,mid+.131,10)
        if not WEB:
            for a in np.linspace(mid-.128,mid+.128,11):
                b.box('flashing',*polar(h,32.94,a,2.77),.114,.044,4.69,a)
                b.box('pearl',*polar(h,32.99,a,1.514),.013,.61,.048,a)
    emit_auditorium(b,'Lobby glass and signage | 玻璃与导视')


def radial_curtain(batch,ri,ro,z1,z2,count,exterior=False,base=False,limits=(START,END)):
    # One planar panel per module. Facet normals produce real shifts in reflections.
    rng=random.Random(int(z2*100))
    mid=(z1+z2)*.5
    start,end=limits
    count=round(count*(end-start)/(END-START))
    for j in range(count):
        a,b=[start+(end-start)*k/count for k in (j,j+1)]
        coords=[polar(CENTRE,ri,a,z1),polar(CENTRE,ri,b,z1),
                polar(CENTRE,ro,b,z2),polar(CENTRE,ro,a,z2)]
        window='glass'+str(rng.choice([1,1,2,2,3,4]))
        if base:
            window='vision' if not WEB else 'glass3'
        elif not exterior:
            window=rng.choice(['glass2','glass2','glass3','glass3','glass4'])
            if not WEB and (j//8+j//23+round(z1))%5 in (0,2):
                window='glowBand'
        batch.face(window,coords if exterior else coords[::-1])
        if WEB: continue
        ofs=.026 if exterior else -.026
        p,q=polar(CENTRE,ri+ofs,a,z1),polar(CENTRE,ro+ofs,a,z2)
        batch.tube('gasket',p,q,.036,4,cap=False,smooth=False)
        if base and j%4==0:
            batch.box('flashing',*polar(CENTRE,ri-.041,a,mid),.084,.061,z2-z1,a)
        if base and j%14 in (4,5):
            angle=(a+b)/2
            batch.box('aluminium',*polar(CENTRE,ri-.054,angle,3.153),.081,1.465,.062,angle)
            batch.box('edge',*polar(CENTRE,ri-.08,angle,1.574),.052,.052,3.15,angle)


def academic_ring():
    b=Batch()
    div=176 if WEB else 512
    glass_n=147 if WEB else 348
    # Both ends step down towards the library and the teaching centre. On
    # the west, the E9 junction falls at 158.58° and the outer end at 135.9°.
    # The intermediate terrace is seen at about 147° in the FPV sequence.
    entire=(START,END)
    middle=(radians(-212.85),radians(-5.85))
    high=(radians(-201.42),radians(-15.54))
    limits=entire
    def sweep(key,r1,r2,z1,z2):
        b.arc(key,CENTRE,r1,r2,z1,z2,*limits,div)
    def band(key,r1,r2,z1,z2,**options):
        b.annulus(key,CENTRE,r1,r2,z1,z2,*limits,div,**options)
    # UAD gives +7.2 then three +5.2 m storeys. The recess of the glass
    # follows the design section, with a cantilevered metal visor at each floor.
    if not WEB:
        band('granite',122.88,143.41,.056,.197)
        band('ivory',122.87,143.37,5.77,5.94)
        band('wall',140.4,141.5,.146,5.82)
        band('lineLight',130.16,130.32,5.69,5.79)
        for a in np.linspace(START,END,75):
            b.post('ivory',*polar(CENTRE,132.23,a,0)[:2],.13,5.82,.346,12)
            b.box('warm',*polar(CENTRE,139.94,a,2.75),1.15,1.96,5.312,a)
            b.box('lineLight',*polar(CENTRE,136.32,a,5.71),4.91,.118,.132,a)
        emit_ring(b,'Ground · depth layer | 首层反射后景')
    band('slate',122.22,150.34,.042,.21)
    radial_curtain(b,122.91,122.91,.19,5.96,glass_n,base=True)
    band('edge',122.79,123.14,.195,.339)
    band('flashing',122.818,123.14,3.355,3.426)
    band('seam',122.81,123.14,5.76,5.93)
    band('ivory',122.42,150.51,5.93,7.195)
    emit_ring(b,'Ground · curtain wall | 首层曲面幕墙')
    for j in range(74):
        a=START+(END-START)*(j+.45)/74
        if j%13 not in (0,1,2) and j not in [72,73]:
            continue
        b.box('ivory',*polar(CENTRE,121.79,a,3.01),2.44,1.54,5.92,a)
        b.box('warm',*polar(CENTRE,120.553,a,3.01),.06,1.64,5.96,a)
        if not WEB:
            b.box('slate',*polar(CENTRE,120.52,a,.238),.05,1.64,.16,a)
            b.box('lineLight',*polar(CENTRE,120.498,a,5.85),.041,1.63,.03,a)
    emit_ring(b,'Arcade · portals | 首层门廊')
    for j,(rb,rz,hi,sc) in enumerate([(122.6,5.88,7.34,5.95),(124.6,11.39,12.52,4.57),
                                     (126.68,16.57,17.71,4.39),(128.84,21.75,22.91,4.28)]):
        limits=[entire,middle,high,high][j]
        edge=rb-sc
        band('pearl',edge,rb+.05,rz,rz+.155,bottom='white')
        sweep('white',rb+.04,edge,hi,rz+.155)
        sweep('fin',edge-.034,edge-.034,rz-.016,rz+.172)
        # Close the folded aluminium ends where the two terraces step down.
        # The open triangle reads as a black slit from oblique flights.
        for side,a in enumerate(limits):
            lip=[polar(CENTRE,r,a,z) for r,z in [
                (edge,rz+.142),(rb+.017,rz+.142),(rb+.017,hi)]]
            b.face("white",lip[::-1] if side else lip)
        if j==0:
            sweep('lineLight',edge+.218,edge+.273,rz-.016,rz-.016)
        if not WEB:
            for i,a in enumerate(np.linspace(*limits,361)):
                b.tube('seam',polar(CENTRE,edge,a,rz+.157),polar(CENTRE,rb,a,hi+.003),.011,4,cap=False,smooth=False)
                if j==0:
                    b.box('joint',*polar(CENTRE,(edge+rb)/2,a,rz-.003),sc,.016,.009,a)
            if j==0:
                sweep('joint',edge+2.12,edge+2.15,rz-.007,rz-.007)
                for a in np.linspace(START+.018,END-.015,42):
                    practical("E10 · Arcade recessed",polar(CENTRE,119.23,a,5.73),147,area=(3.4,1.65))
        if j<3:
            limits=[middle,high,high][j]
            radial_curtain(b,rb,rb+2.08,hi-.17,hi+4.35,glass_n,limits=limits)
            band('gasket',rb-.073,rb+.13,hi-.11,hi+.06)
            band('flashing',rb+1.899,rb+2.221,hi+4.06,hi+4.24)
        emit_ring(b,f"L{j+1} · folded visor | 悬挑铝板与斜幕墙")
    sweep('pearl',131.36,128.68,26.87,22.5)
    sweep('white',126.25,124.66,26.9,21.91)
    sweep('white',131.33,126.25,26.91,26.88)
    sweep('fin',124.65,128.9,21.9,21.92)
    for side,a in enumerate(high):
        cap=[polar(CENTRE,r,a,z) for r,z in [
            (124.66,21.91),(129.2,21.91),(131.36,26.88),(126.25,26.9)]]
        b.face("white",cap[::-1] if side else cap)
    if not WEB:
        for a in np.linspace(*high,361):
            b.tube('seam',polar(CENTRE,124.664,a,21.92),polar(CENTRE,126.241,a,26.89),.012,4,cap=False)
            b.box('seam',*polar(CENTRE,128.8,a,26.903),5.05,.023,.023,a)
    for j,(z1,z2) in enumerate([(.18,6.21),(7.26,11.48),(12.46,16.68),(17.66,21.88)]):
        limits=[entire,middle,high,high][j]
        radial_curtain(b,150.17,150.17,z1,z2,glass_n,exterior=True,limits=limits)
        band('ivory',149.76,152.58,z2,z2+.22)
        sweep('pearl',152.58,150.1,z2+.22,z2+1.06)
        for side,a in enumerate(limits):
            section=[polar(CENTRE,r,a,z) for r,z in [
                (150.14,z2+.2),(152.58,z2+.2),(150.14,z2+1.06)]]
            b.face("white",section[::-1] if side else section)
        band('warm',149.55,150.22,z2+.19,z2+1.1)
    for tier,(span,base,top,inside) in enumerate([
           (entire,.17,7.23,122.78),(middle,7.16,12.45,124.82),(high,12.37,26.96,126.51)]):
        for side,a in enumerate(span):
            pts=[polar(CENTRE,r,a,z) for r,z in [(inside,base),(150.31,base),(150.31,top),(inside,top)]]
            b.face('ivory',pts[::-1] if side else pts)
            for z1,z2 in [(.24,5.95),(7.25,11.36),(12.52,16.51),(17.72,21.72)]:
                if z1<base-.1 or z2>top:continue
                theta=a+(.0009 if side else -.0009)
                b.box('glass2',*polar(CENTRE,136.74,theta,(z1+z2)/2),20.1,.163,z2-z1,a)
                b.box('ivory',*polar(CENTRE,136.74,theta,z2+.32),23.7,.474,.651,a)
                if not WEB:
                    for rr in np.linspace(126.66,146.8,14):
                        b.box('aluminium',*polar(CENTRE,rr,theta,(z1+z2)/2),.112,.277,z2-z1,a)
    for j,(span,above,z,inner) in enumerate([(entire,middle,7.17,122.46),(middle,high,12.41,124.44)]):
        for a0,a1 in [(span[0],above[0]),(above[1],span[1])]:
            limits=(a0,a1)
            b.annulus('warm',CENTRE,inner,150.08,z-.39,z+.16,a0,a1,24,top='roof')
            b.annulus('ivory',CENTRE,inner,inner+.65,z+.13,z+.64,a0,a1,24)
            b.annulus('ivory',CENTRE,149.47,150.16,z+.13,z+.64,a0,a1,24)
            cap=a0 if a0==span[0] else a1
            b.box('ivory',*polar(CENTRE,(inner+150)/2,cap,z+.376),150.11-inner,.63,.56,cap)
            if not WEB:
                for radius in [inner+3.1,141.2,146.6]:
                    b.annulus('seam',CENTRE,radius-.046,radius+.052,z+.156,z+.181,a0,a1,24)
                for aa in np.linspace(a0+.023,a1-.023,6):
                    b.box('seam',*polar(CENTRE,(150+inner)/2,aa,z+.17),149-inner,.03,.026,aa)
    limits=high
    emit_ring(b,'Outer elevation | 外环与两端')
    # The light grids above the service level are open in the drone footage.
    band('roofdark',130.06,150.3,22.65,22.94)
    band('gravel',131.1,149.04,22.94,23.14)
    band('seam',148.37,150.23,22.92,26.92)
    band('ivory',148.3,150.36,26.7,27.04)
    band('white',130.83,131.28,23.09,27)
    for r in [131.2,136.96,142.6,148.28]:
        band('ivory',r-.136,r+.136,26.48,26.94)
    for r in [134.1,139.75,145.4]:
        band('flashing',r-.075,r+.075,26.58,26.74)
    for a in np.linspace(*high,103):
        b.box('white',*polar(CENTRE,139.75,a,26.77),17.68,.263,.435,a)
    if not WEB:
        for r in [132.85,134.55,144.4,146.36]:
            band('aluminium',r-.18,r+.18,23.31,23.88)
        for i,a in enumerate(np.linspace(high[0]+.018,high[1]-.018,69)):
            b.box('condenser',*polar(CENTRE,139.92,a,23.89),4.14,4.1,1.48,a)
            b.box('roof',*polar(CENTRE,139.92,a,24.67),4.3,4.29,.14,a)
            if i%4:
                p=polar(CENTRE,139.95,a,0)
                b.post('dark',*p[:2],24.72,24.81,1.46,16)
                b.post('aluminium',*p[:2],24.77,24.93,.28,10)
                for j in range(4):
                    b.box('edge',*p[:2],24.87,2.78,.15,.071,j*pi/4+a)
        for i,a in enumerate(np.linspace(*high,204)):
            b.box('flashing',*polar(CENTRE,139.74,a,26.54),17.53,.07,.119,a)
    emit_ring(b,'Roof trellis and plant | 屋顶格栅与设备',floor_levels_m='0, 7.2, 12.4, 17.6, 22.8')


def build():
    auditorium()
    academic_ring()
