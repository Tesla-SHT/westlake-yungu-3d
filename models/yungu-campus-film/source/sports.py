"""Playing surfaces, athletics furniture and court markings."""
from math import pi,cos,sin,atan2,hypot
import numpy as np
from shapely import box,LineString
from shapely.affinity import scale
from meshkit import Batch,WEB,TAU,polar
from siteplan import RUNWAY,SPORT,WAYS,circle,capsule,merge,shape
from facade import edges,Elevation
from cinema import practical
from ground import band_along

GROUP="14 · Athletics | 体育场馆"


def loop(b,mat,c,r,w,z,a=0,end=TAU,n=48):
    b.arc(mat,c,r+w*.5,r-w*.5,z,z,a,end,n,False)


def athletic():
    b=Batch()
    cx,cy=455.24,-195.53
    # The red track is a pair of 92.5 m straights and two semicircular ends.
    b.slab('track',RUNWAY,.146,.015,'trim')
    b.slab('runoff',capsule(cx,cy,67.03,160.2),.153)
    b.slab('trim',RUNWAY.buffer(.25).difference(RUNWAY),.17,.03,underside=False)
    for j in range(9):
        dr=j*1.032
        line=capsule(cx,cy,67.1+2*dr,159.64+2*dr)
        b.slab('paint',line.buffer(.032).difference(line.buffer(-.032)),.165)
    for side in [-1,1]:
        for k in range(9):
            b.box('paint',cx+side*(34.042+k*1.03),cy+side*(36.6-k*1.25),.169,.997,.08,.007)
        b.box('paint',cx+side*37.61,cy+side*44.4,.169,8.24,.101,.008)
        for j in (-1,1):
            xx=cx+j*9.34
            yy=cy+side*(62.45+1.53*j)
            b.box('navy',xx,yy,.483,7.27,4.04,.65)
            b.box('highJump',xx,yy,.879,7.31,4.08,.247)
            for sign in (-1,1):
                b.post('flashing',xx+sign*3.33,yy-side*1.79,.154,2.24,.031,7)
            if not WEB:
                for k in range(5):
                    b.box('lineblue',xx+(k-2)*1.33,yy,1.005,.021,4.06,.012)
    for i in range(15):
        b.box("fieldA" if i%2==0 else "fieldB",cx,cy-49.+7.*i,.198,66.71,7.,.064)
    b.box('paint',cx,cy,.232,64.1,.136,.013)
    loop(b,"paint",(cx,cy),9.15,.135,.238)
    b.post('paint',cx,cy,.231,.239,.193,20)
    for side in [-1,1]:
        end=cy+side*50.2
        b.box('paint',cx+side*32.,cy,.234,.14,100.4,.013)
        b.box('paint',cx,end,.234,64.11,.147,.013)
        for w,d in [(40.21,16.5),(18.32,5.5)]:
            b.box('paint',cx,end-side*d,.234,w,.125,.013)
            for sign in [-1,1]:
                b.box('paint',cx+sign*w/2,end-side*d/2,.233,.123,d,.018)
        b.post('paint',cx,end-side*11,.231,.249,.16,12)
        angle=-pi*.5*side
        loop(b,'paint',(cx,end-side*11),9.15,.132,.24,angle-.911,angle+.911)
        for sign in [-1,1]:
            b.post('white',cx+sign*3.66,end,.138,2.6,.064,8)
            b.tube('white',(cx+sign*3.66,end,2.6),(cx+sign*3.66,end+side*1.97,.234),.049,6)
            b.post('yellow',cx+sign*32,end,.173,1.887,.032,6)
            b.face('red',[(cx+sign*32,end,1.889),(cx+sign*32,end,1.52),(cx+sign*32+.56,end+.128,1.68)])
        b.box('white',cx,end,2.595,7.48,.136,.136)
        # Rear frame and side nets of the goals, seen on the banked turn.
        b.box('white',cx,end+side*1.97,.263,7.39,.075,.077)
        for post in (cx-3.66,cx+3.66):
            b.tube('white',(post,end,.26),(post,end+side*1.97,.26),.039,6)
            if not WEB:
                for i in range(1,12):
                    v=i/12
                    y=end+side*1.97*v
                    top=2.558-2.33*v
                    b.tube('paint',(post,y,.262),(post,y,top),.008,4,cap=False)
                    b.tube('paint',(post,end,top),(post,y,top),.008,4,cap=False)
        if not WEB:
            for x in np.linspace(cx-3.66,cx+3.66,35):
                b.tube('paint',(x,end,2.554),(x,end+side*1.97,.23),.0064,4,cap=False)
            for i in range(14):
                t=i/14
                b.box('paint',cx,end+side*1.97*t,2.56-t*2.33,7.31,.013,.013)
    # Staggered relay marks and the inside drainage channel follow the bends.
    for side in (-1,1):
        centre=(cx,cy+side*46.27)
        for lane in range(8):
            r=34.063+lane*1.032
            a=side*(.095+lane*.173)
            b.box('paint',*polar(centre,r,a,.174),.951,.088,.018,a)
            b.box('yellow',*polar(centre,r,a+side*.033,.175),.41,.069,.018,a)
        if not WEB:
            for a in np.linspace(.02,pi-.02,111):
                b.box('edge',*polar(centre,33.44,side*a,.174),.108,.416,.026,side*a)
    if not WEB:
        for x in [cx-43.12,cx+43.12]:
            for y in [cy-61.22,cy,cy+61.22]:
                b.post('aluminium',x,y,.02,24.83,.252,14,.093)
                b.box("edge",x,y,24.58,.352,4.219,1.693)
                for j in range(6):
                    for k in [-1,1]:
                        b.box('coolLight',x+(.216 if x<cx else -.216),y+(j-2.5)*.675,24.61+k*.36,.236,.6,.59)
                from mathutils import Vector
                direction=Vector((cx-x,.7*(cy-y),-23.62))
                light=practical('Stadium · flood',(x+(.9 if x<cx else -.9),y,24.48),
                                 18560,(.82,.907,1.),area=(6.24,2.384))
                light.rotation_euler=direction.to_track_quat('-Z','Y').to_euler()
    b.emit('J · Football and running track | 田径场',GROUP,[1089606335])


def basketball(b,x,y,w,d,i):
    a=0 if w<d else pi/2
    sx=min(w,d)/15.
    sy=max(w,d)/28.
    def v(u,v,z):
        return x+cos(a)*u*sx-sin(a)*v*sy,y+sin(a)*u*sx+cos(a)*v*sy,z
    def segment(u,v0,x1,y1):
        b.line('paint',v(u,v0,0),v(x1,y1,0),.165,.076,.009)
    b.box("court" if i%2 else 'court2',x,y,.129,min(w,d),max(w,d),.048,a)
    for s in [-1,1]:
        segment(7.07*s,-13.57,7.07*s,13.57)
        segment(-7.07,13.57*s,7.07,13.57*s)
        b.box("court2" if i%2 else 'court',*v(0,10.75*s,.157),4.72*sx,5.58*sy,.006,a)
        segment(-2.36,7.94*s,2.36,7.94*s)
        for side in [-1,1]:
            segment(2.36*side,13.57*s,2.36*side,7.94*s)
        loop(b,'paint',v(0,7.94*s,0)[:2],1.65*sx,.076,.174,n=22)
        loop(b,'paint',v(0,12.23*s,0)[:2],6.55*sx,.075,.174,a-pi*.5*s-1.74,a-pi*.5*s+1.74,28)
        b.tube('edge',v(0,14.*s,.121),v(0,13.7*s,2.742),.102,6)
        b.tube('edge',v(0,13.7*s,2.742),v(0,12.71*s,3.277),.104,6)
        b.box("white",*v(0,12.693*s,3.54),1.834,.093,1.164,a)
        if not WEB:
            loop(b,'red',v(0,12.29*s,0)[:2],.236,.045,3.17,n=16)
            for j in range(8):
                theta=j*pi/4
                b.tube('paint',v(.221*cos(theta),12.29*s+.221*sin(theta),3.18),
                       v(.157*cos(theta),12.29*s+.157*sin(theta),2.829),.01,4)
    segment(-7.1,0,7.1,0)
    loop(b,'paint',(x,y),1.68*sx,.076,.17,n=24)


def courts():
    b=Batch()
    for wid,g in SPORT.items():
        t=WAYS[wid]['tags']
        if t['leisure']=='sports_centre':
            b.slab('court2',g,.101,.014)
            for e in edges(b,g):
                if e.length<4:continue
                for j in np.linspace(0,e.length,max(2,round(e.length/3.8)+1)):
                    e.bar('edge',j,.1,1.91,.089,.089,3.795)
                    if not WEB and round(j)%10==0:
                        e.bar('aluminium',j,.1,3.89,.109,.109,7.85)
                        e.bar('coolLight',j,-.36,7.59,.781,1.21,.269)
                if not WEB:
                    for z in np.arange(.19,3.81,.34):
                        e.strip("gasket",.1,z,.019,.015)
        elif wid!=1089606335:
            x0,y0,x1,y1=g.bounds
            cx,cy=g.centroid.coords[0]
            what=t.get('sport')
            if what=='basketball':
                basketball(b,cx,cy,x1-x0,y1-y0,wid)
            else:
                key='tennis' if what=='tennis' else 'fieldB' if what=='soccer' else 'court'
                b.slab(key,g,.143,.036)
                inner=g.buffer(-.639,join_style='mitre')
                b.slab('paint',inner.difference(inner.buffer(-.081,join_style='mitre')),.162)
                b.box('paint',cx,cy,.164,x1-x0-1.12,.082,.012)
                if what!='soccer' and wid!=1087909141:
                    for x in (x0+.52,x1-.52):b.post('white',x,cy,.14,1.46,.063,6)
                    b.box('paint',cx,cy,1.36,x1-x0-.95,.041,.067)
                    if not WEB:
                        for z in np.arange(.31,1.34,.09):
                            b.box('edge',cx,cy,z,x1-x0-1.07,.015,.015)
    b.emit('Pitches · Basketball, tennis & volleyball | 球场',GROUP,[i for i in SPORT if i!=1089606335])


def equipment():
    from siteplan import CALISTHENICS
    b=Batch()
    b.slab('redTartan',CALISTHENICS,.151,.026,'trim')
    b.slab('trim',CALISTHENICS.buffer(.21,join_style='mitre').difference(CALISTHENICS),.157,.058)
    for k in range(9):
        x=349.31+k*3.334
        for j in range(3):
            y=-110.705+j*1.998
            h=2.63 if k%3 else 2.27
            b.post('flashing',x,y,.15,h,.067,9)
            b.post('white',x,y,h-.36,h+.081,.075,9)
            b.post('red',x,y,.144,.471,.099,8)
            if j!=2:
                b.box('edge',x,y+1,h-.118,.052,2,.054)
        for side in (-1,1):
            px=x+side*.338
            for v in (-103.71,-101.47):
                b.post('pearl',px,v,.151,1.651,.057,8)
                b.post('red',px,v,.813,1.122,.059,8)
            b.tube('edge',(px,-103.9,1.64),(px,-101.28,1.64),.045,9)
    b.emit('Exercise yard | 单杠与双杠',GROUP,basis='FPV outdoor observation, extent and count approximate')


def build():
    from surfaces import surface,mottled
    surface('runoff','81978b',.79,0)
    surface('highJump','3475bd',.49,.12)
    surface('redTartan','b33e4c',.87,0)
    if not WEB:
        mottled('runoff','6c867a','a2afa3',.26,4,.23)
        mottled('redTartan','a2283f','c0414b',.145,4,.27)
    athletic()
    equipment()
    courts()
