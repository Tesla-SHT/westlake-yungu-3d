"""Furniture-scale meshes for the studio. Reuse seat geometry across aisles."""
from math import cos, sin, atan2, pi, hypot
from random import Random

import numpy as np
from shapely import box

from meshkit import Batch, TAU
from lettering import sign


class Furniture:
    def __init__(self):
        self.catalogue={}

    def get(self,label,make):
        if label not in self.catalogue:
            batch=Batch()
            make(batch)
            self.catalogue[label]=batch.mesh(label)
        return self.catalogue[label]

    def chair(self,stage,x,y,z=0.,angle=0.,mat='seat',kind='visitor',size=1.):
        """Chairs face local +Y. Widths include armrests and toe room."""
        def model(b):
            if kind=='office':
                b.post('technical',0,0,.084,.391,.037,10,.024)
                b.post('chrome',0,0,.143,.356,.029,10,.023)
                for phi in np.arange(5)*TAU/5:
                    c,s=cos(phi),sin(phi)
                    b.tube('ink',(0.,0.,.176),(.274*c,.274*s,.086),.026,6,.018)
                    b.tube('rubber',(.264*c,.264*s,.054),(.304*c,.304*s,.054),.045,9)
                b.box('ink',0,-.141,.401,.29,.431,.067)
                b.box('ink',0,-.254,.608,.087,.054,.457)
            elif kind=='hall':
                for u in [-.174,.174]:
                    b.box('ink',u,-.037,.091,.071,.321,.117)
                    b.box('ink',u,-.068,.279,.054,.103,.474)
                b.box('stained',0,-.233,.678,.515,.066,.611)
                b.box('stained',0,.003,.389,.46,.448,.075)
            else:
                for u in (-1,1):
                    for v in (-1,1):
                        b.tube('chrome' if kind!='wood' else 'oak',(.227*u,.217*v,.021),
                               (.18*u,.183*v,.447),.0187,7,.021)
                        b.post('rubber',.227*u,.217*v,.001,.026,.022,7)
                    b.box('technical',.193*u,-.039,.392,.021,.406,.033)
                    b.tube('steel',(.19*u,-.177,.426),(.203*u,-.263,.83),.017,7)
            if kind=='stool':
                b.post(mat,0,0,.43,.494,.251,20)
                return
            # The two cushions are swept, with a rounded crown and shallow
            # return at the seam. The back leans away from the seat.
            n=13
            def pad(outline,profile):
                xyz=[]
                for radius,h in profile:
                    for j in range(n*2):
                        a=j*pi/n
                        c,s=cos(a),sin(a)
                        c=np.sign(c)*abs(c)**.37
                        s=np.sign(s)*abs(s)**.37
                        xyz.append(outline(radius*c,radius*s,h))
                m=n*2
                faces=[(i*m+j,i*m+(j+1)%m,(i+1)*m+(j+1)%m,(i+1)*m+j)
                       for i in range(len(profile)-1) for j in range(m)]
                b.indexed(mat,xyz,faces,True)
                b.face(mat,xyz[:m][::-1])
                b.face(mat,xyz[-m:])
            pad(lambda u,v,h:(.24*u,.224*v+.023,.447+h-.018*v*v+.021*u*u),
                [(.89,-.044),(.984,-.027),(1.,.009),(.948,.038),(.841,.047)])
            large=kind in ('office','hall')
            w=.234 if not large else .246
            tall=.152 if not large else .245
            z0=.812 if large else .755
            def back(u,v,h):
                return w*u,-.237-.027*v+.069*u*u+h,z0-v*tall
            pad(back,[(.89,-.046),(.977,-.029),(1.,.014),(.942,.042),(.831,.047)])
            if kind=='hall':
                b.box('ivory',0,-.28,.875,.106,.017,.036)
            if kind in ('office','hall'):
                for u in (-.269,.269):
                    b.box('ink',u,-.041,.482,.029,.082,.329)
                    b.box('walnut' if kind=='hall' else 'mat',u,-.046,.679,.043,.394,.038)
        key=f'Chair | {kind} · {mat}'
        return stage.place(self.get(key,model),key,(x,y,z),angle,size)

    def row(self,stage,x0,x1,y,z,*,angle=0.,step=.572,kind='hall',mat='redSeat'):
        n=max(1,round((x1-x0)/step))
        for i in range(n):
            self.chair(stage,x0+(x1-x0)*(i+.5)/n,y,z,angle,mat,kind)

    def plant(self,stage,x,y,z=0.,height=1.,variant=0,mat='pot'):
        def model(b):
            prev=stage.b
            stage.b=b
            stage.plant(0.,0.,0.,1.,mat,24+variant%8)
            stage.b=prev
        label=f'Planter · {mat} {variant%4}'
        return stage.place(self.get(label,model),label,(x,y,z),stage.rng.random()*TAU,height)


F=Furniture()


def study_table(b,x,y,z=0.,w=1.71,d=.835,h=.757,top='maple',legs='chrome',slab=False):
    b.box(top,x,y,z+h-.017,w,d,.036)
    b.box('ink',x,y,z+h-.041,w-.052,d-.045,.014)
    for side in (-1,1):
        xx=x+side*(w*.5-.117)
        if slab:
            b.box(top,xx,y,z+h*.475,.057,d-.056,h*.95)
            continue
        for s in (-1,1):
            b.box(legs,xx,y+s*(d*.5-.091),z+h*.479,.041,.049,.955*h)
        b.box(legs,xx,y,z+h-.088,.057,d-.14,.069)
    b.box(legs,x,y,z+h-.091,w-.181,.037,.063)


def cafe(b,x,y,z=0.,diameter=.84,h=.748,key='maple'):
    b.post('chrome',x,y,z+.023,z+.065,.277,18,.255)
    b.post('steel',x,y,z+.05,z+h-.038,.044,12)
    b.post('edging',x,y,z+h-.061,z+h-.022,.16,16,.216)
    b.post(key,x,y,z+h-.038,z+h,diameter*.5,36)


def sofa(b,x,y,z,w=2.,d=.81,mat='felt',angle=0):
    def p(u,v,h):
        return x+u*cos(angle)-v*sin(angle),y+u*sin(angle)+v*cos(angle),z+h
    b.box('ink',*p(0,0,.115),w*.91,d*.9,.17,angle)
    b.box(mat,*p(0,0,.303),w,d,.267,angle)
    b.box(mat,*p(0,-d*.4,.542),w,d*.22,.511,angle)
    for u in [-w*.46,w*.46]:
        b.box(mat,*p(u,.03,.46),.143,d-.081,.38,angle)
    n=round(w/.7)
    for j in range(n):
        u=(j+.5-n/2)*(w-.273)/n
        b.box(mat,*p(u,.072,.428),(w-.31)/n-.018,d*.73,.112,angle)
        b.box(mat,*p(u,-d*.29,.611),(w-.31)/n-.021,d*.19,.346,angle)
    for i in [-1.,1.]:
        b.ellipsoid('oat',p(i*(w*.345),-d*.112,.638),(.222,.16,.223),12,7,angle)


def display(b,p,w=.63,yaw=0.,mat='screen',details=False):
    """Flat workstation monitor, stand and a generic non-text UI."""
    x,y,z=p
    def at(u,v,h):
        return x+u*cos(yaw)-v*sin(yaw),y+u*sin(yaw)+v*cos(yaw),z+h
    def box_(key,u,v,h,width,depth,height):
        b.box(key,*at(u,v,h),width,depth,height,yaw)
    box_('ink',0,0,.013,w*.505,w*.34,.024)
    box_('steel',0,0,.171,.053,.048,.315)
    h=w*.593
    top=.157+h
    box_('ink',0,-.041,.155+h*.5,w,.046,h)
    box_(mat,0,-.065,.161+h*.5,w-.024,.004,h-.029)
    box_('cyan',w*.354,-.068,.16,.012,.006,.006)
    if details:
        box_('pixel',-.16*w,-.069,top-.061,.531*w,.002,.021)
        for i in range(12):
            hh=(.039+.096*abs(sin(i*.681)))*w
            box_('cyan' if i%3 else 'pixel',(i-5.5)*w*.061,-.069,.224+hh*.5,w*.029,.002,hh)
    box_('technical',0,-.267,.019,.418,.136,.023)
    for j in range(4):
        box_('mat',0,-.312+j*.03,.035,.376,.023,.009)
    b.ellipsoid('ink',at(.314,-.253,.032),(.032,.06,.023),8,4,yaw)


def bookstack(b,x,y,z,rng,count=4):
    high=z
    for j in range(count):
        a=rng.uniform(-.141,.141)
        w,d=rng.uniform(.138,.213),rng.uniform(.193,.275)
        h=rng.uniform(.022,.051)
        key='cover'+str(rng.randrange(16))
        b.box(key,x,y,high+.002,w,d,.004,a)
        b.box('pageWhite',x,y,high+h*.5,w-.006,d-.007,h-.007,a)
        b.box(key,x,y,high+h-.002,w,d,.004,a)
        high+=h
    return high


def stationery(b,x,y,z,rng):
    r=rng.random()
    if r<.54:
        bookstack(b,x,y,z,rng,rng.randint(1,4))
    elif r<.82:
        b.post(rng.choice(['ivory','ink','frost']),x,y,z,z+.112,.041,12,.046)
        b.post('cocoa',x,y,z+.111,z+.114,.038,12)
        for h in [.027,.092]:
            b.tube('ivory',(x+.038,y,z+h),(x+.078,y,z+h),.008,6)
        b.post('ivory',x+.078,y,z+.026,z+.092,.008,6)
    else:
        b.box('ink',x,y,z+.012,.082,.154,.014,.21)
        b.box('steelBlue',x,y,z+.02,.076,.142,.005,.21)


def bookcase(stage,p,q,z,h=2.18,shelves=5,back='oak',key='maple',density=.92,seed=0):
    """Double-sided (two calls) or against a wall. Faces the edge's right normal."""
    from facade import Elevation
    e=Elevation(stage.b,p,q)
    rng=Random(seed)
    count=max(1,round(e.length/.959))
    pitch=e.length/count
    gap=(h-.11)/shelves
    e.strip(back,-.142,z+h/2,.047,h)
    e.strip(back,-.007,z+.076,.327,.143)
    for x in np.linspace(.011,e.length-.011,count+1):
        e.bar(key,x,0,z+h/2,.036,.378,h)
    for level in range(shelves+1):
        e.strip(key,.027,z+.12+level*gap,.37,.029)
    for i in range(count):
        for j in range(shelves):
            left=i*pitch+.032
            right=(i+1)*pitch-.037
            if rng.random()>.983:
                continue
            sign_x=left+.127
            while left<right-.059:
                w=rng.uniform(.02,.051)
                height=rng.uniform(.521,.81)*gap
                grey=rng.randrange(16)
                color='cover'+str(grey)
                bottom=z+.138+j*gap
                depth=rng.uniform(.16,.238)
                offset=rng.uniform(-.032,.033)
                x=left+w/2
                e.bar(color,x,.06+offset,bottom+height/2,w,depth,height)
                if rng.random()<.624:
                    e.sheet('paper',x,.062+offset+depth/2,bottom+.043,w*.871,.024)
                if rng.random()<.68:
                    e.sheet('page' if grey<=9 else 'cover1',x,.062+offset+depth/2,
                            bottom+height*.73,w*.56,height*.091)
                left+=w+.002
                if rng.random()>density:
                    left+=rng.uniform(.033,.114)
            if j==shelves-1:
                e.bar('ink',sign_x,.218,z+h-.069,.161,.038,.078)
                if i%3==1:
                    sign(stage.b,'bright',
                         f'{(seed+i)%82+12:02d}',*e.at(sign_x,.24,z+h-.09),.057,e.a,.002)
    return e
