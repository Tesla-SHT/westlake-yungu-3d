"""Shared drafting helpers. Each independent stage has a distinct translation."""
from math import sin,cos,pi,hypot,atan2
from random import Random

import bpy
from mathutils import Vector
import numpy as np

from meshkit import Batch,MAT,TAU,collection
from facade import Elevation
from lettering import sign
from ..trajectory import Shot
from functools import lru_cache


@lru_cache(maxsize=2)
def garden_tree(index):
    from trees import broad,SPECIMENS,CAMPHOR,ZELKOVA
    from surfaces import surface,leaf_surface
    for m,c in [('bark','655239'),('whitewash','d6d1c4')]:
        if m not in MAT:
            surface(m,c,.92)
    for rank,(low,hi) in enumerate([('193901','75a537'),('173211','77a835'),('1d3c11','457123'),
                                   ('303604','a4a946'),('162b18','658446'),('1b361d','5b8c53'),
                                   ('3a5110','93a647'),('152c0c','94aa3c'),('37570c','95b639'),
                                   ('142d12','6b9a3e'),('1b3b11','82ab4a')]):
        if 'leaf'+str(rank) not in MAT:
            leaf_surface('leaf'+str(rank),low,hi)
    name=(CAMPHOR,ZELKOVA)[index]
    return broad(SPECIMENS[name]).mesh('Backdrop · '+name)


class Stage:
    """Authored camera keys and props use the same metre-based local coordinates."""
    def __init__(self, number, name, title, caption, keys, *, lens=13.57, smooth=2.86):
        self.num=number
        self.name=name
        self.title=title
        self.group=f'S{number:02d} · {title} | {name}'
        self.offset=((number-1)%5*195.,(number-1)//5*202.,0.)
        self.rng=Random(7921+number)
        ox,oy,_=self.offset
        data=[(t,x+ox,y+oy,z,heading,pitch,tilt) for t,x,y,z,heading,pitch,tilt in keys]
        self.shot=Shot(name,title,caption,lens,data,smooth,stage='studio')
        self.b=Batch()
        self.extra_shots=[]

    def flush(self,label,radius=0):
        return self.b.emit(self.name+' · '+label,self.group,bevel=radius,stage_set=self.name,
                           interpretation='Studio set | 示意布景，无校园定位')

    def lamp(self,p,power,w,d,colour=(1.,.922,.831),aim=(0,0,-1),spread=165,shadows=True):
        data=bpy.data.lights.new(self.name+' · softbox','AREA')
        data.energy=power
        data.shape='RECTANGLE'
        data.size=w
        data.size_y=d
        data.color=colour
        data.spread=spread*pi/180.
        data.use_shadow=shadows
        # Light sources are paired with modelled ceiling fixtures or windows.
        if hasattr(data,'specular_factor'):
            data.specular_factor=.372
        ob=bpy.data.objects.new(data.name,data)
        collection(self.group).objects.link(ob)
        ob.location=p
        ob.rotation_euler=Vector(aim).to_track_quat('-Z','Y').to_euler()
        ob['stage_set']=self.name
        return ob

    def finish(self):
        self.flush('细部 | Set dressing')
        group=collection(self.group)
        group['description']='Illustrative stage set. No geographic location.'
        group['reference_frames']=[self.shot.start,self.shot.end]
        group['local_offset']=self.offset
        for ob in list(group.objects):
            ob.location+=Vector(self.offset)
            for frame,hidden in [(self.shot.start-1,True),(self.shot.start,False),(self.shot.end+1,True)]:
                ob.hide_render=hidden
                ob.keyframe_insert('hide_render',frame=frame)
            if ob.type=='LIGHT':
                ob.hide_set(True)
        print('Set',self.group,len(group.objects),self.shot.length,'frames',flush=True)

    def place(self,mesh,label,pos,angle=0.,scale=1.):
        obj=bpy.data.objects.new(self.name+' · '+label,mesh)
        collection(self.group).objects.link(obj)
        obj.location=pos
        obj.rotation_euler.z=angle
        obj.scale=(scale,scale,scale) if isinstance(scale,(int,float)) else scale
        obj['stage_set']=self.name
        return obj

    def wash(self, x0,y0,x1,y1,height,dx=5.,dy=5.4,strength=1.,colour=(1.,.91,.817)):
        """Soft ceiling ambience over a rectangular zone, in watts per square metre."""
        n=max(1,round((x1-x0)/dx))
        m=max(1,round((y1-y0)/dy))
        sx,sy=(x1-x0)/n,(y1-y0)/m
        for i in range(n):
            for j in range(m):
                self.lamp((x0+(i+.5)*sx,y0+(j+.5)*sy,height),
                          strength*8.33*sx*sy,sx*.76,sy*.75,colour)

    def floor(self,x0,y0,x1,y1,z=0.,key='polished',tile=1.2,joints=.005):
        b=self.b
        b.block(key,x0,y0,x1,y1,z-.144,z)
        if tile:
            tw,td=(tile,tile) if isinstance(tile,(int,float)) else tile
            for x in np.arange(x0+tw,x1-.013,tw):
                b.box('pebble',x,(y0+y1)/2,z+.0001,joints,y1-y0,.0003)
            for y in np.arange(y0+td,y1-.013,td):
                b.box('pebble',(x0+x1)/2,y,z+.0001,x1-x0,joints,.0003)

    def ceiling(self,x0,y0,x1,y1,z=3.3,key='paint',*,step=2.08,spots=True,light='led'):
        b=self.b
        b.block(key,x0,y0,x1,y1,z,z+.23)
        if not step:
            return
        for x in np.arange(x0+step*.5,x1-.08,step):
            for y in np.arange(y0+step*.5,y1-.08,step):
                if spots:
                    b.post('technical',x,y,z-.035,z+.003,.093,12)
                    b.post(light,x,y,z-.043,z-.03,.07,12)
                else:
                    b.box('edging',x,y,z-.023,.637,.633,.045)
                    b.box(light,x,y,z-.05,.586,.586,.013)

    def wall(self,p,q,z0,z1,key='paint',*,segments=1.2,thick=.163,base='edging',rail=False):
        e=Elevation(self.b,p,q)
        e.strip(key,-thick/2,(z0+z1)/2,thick,z1-z0,-.004)
        if base:
            e.strip(base,.014,z0+.057,.029,.114)
        if segments:
            count=max(1,round(e.length/segments))
            for u in np.linspace(0,e.length,count+1):
                e.bar('edging',u,.002,(z1+z0)/2,.007,.009,z1-z0)
        if rail:
            e.strip('oak',.072,z0+.88,.148,.055)
        return e

    def glass(self,p,q,z0,z1,*,spacing=1.53,mat='glass',frame='steel',bars=(),depth=.131):
        """Glazing runs in elevation; the local outward normal faces the room."""
        e=Elevation(self.b,p,q)
        n=max(1,round(e.length/spacing))
        for i in range(n):
            x=e.length*i/n
            e.pane(mat,x,x+e.length/n,0,z0,z1)
        for x in np.linspace(.016,e.length-.016,n+1):
            e.bar(frame,x,0,(z0+z1)*.5,.054,depth,z1-z0)
        for z in [z0,*bars,z1]:
            e.strip(frame,0,z,depth,.062)
        return e

    def doors(self, p,q, *,z=0., height=2.26, key='ash', open_angle=0.,handle=1, pane=False, half=False):
        e=Elevation(self.b,p,q)
        w=e.length-.111
        for x in ((0,) if half else (0,e.length)):
            e.bar('technical',x,.012,z+height/2,.111,.196,height+.085)
        e.strip('technical',.009,z+height,.196,.101,-.049)
        angle=e.a+open_angle
        hinge=e.at(.061,0.,z)
        bottom=(hinge[0]+w*cos(angle),hinge[1]+w*sin(angle))
        leaf=Elevation(self.b,hinge[:2],bottom)
        leaf.strip(key,0,z+height*.5-.022,.062,height-.069)
        if pane:
            leaf.sheet('steelBlue',w*.748,.032,z+1.478,w*.24,.671)
            for u in (.621,.875):
                leaf.bar('steel',w*u,.032,z+1.478,.021,.018,.711)
        x=w-.139 if handle else .139
        for direction in (-1,1):
            leaf.bar('steel',x,.041*direction,z+1.,.068,.019,.237)
            leaf.bar('chrome',x-.051,.082*direction,z+1.015,.147,.032,.028)
        return e

    def blinds(self,p,q,bottom,top,step=1.79,**kw):
        e=self.glass(p,q,bottom,top,spacing=step,**kw)
        n=round(e.length/step)
        if not n:
            return e
        w=e.length/n
        for i in range(n):
            z=top-self.rng.uniform(.47,1.01)
            e.bar('ivory',(i+.5)*w,.079,(z+top)/2,w-.016,.026,top-z)
            e.bar('chrome',(i+.5)*w,.077,z,w-.018,.043,.027)
            e.line('linen',(i*w+.057,.151,z+.1),(i*w+.057,.151,z-.41),.004,4)
        return e

    def terrace(self,x,y0,y1,side=1):
        """A shallow, entirely modelled garden behind the bright window line."""
        b=self.b
        start=x+side*1.42
        distance=18.1
        b.box('fern',x+side*distance*.5,(y0+y1)*.5,-2.8,distance,y1-y0+23,1.24)
        for j,y in enumerate(np.arange(y0-7.4,y1+7.4,5.6)):
            xx=start+side*self.rng.uniform(6.6,14.51)
            z=-5.24+self.rng.uniform(-1.7,.9)
            self.place(garden_tree(j%2),'Garden · 窗外乔木',(xx,y,z),
                       self.rng.random()*TAU,self.rng.uniform(.74,1.04))
        for j,y in enumerate(np.arange(y0-27,y1+28,19.1)):
            xx=start+side*self.rng.uniform(25.,42.)
            h=self.rng.uniform(4.8,14.11)
            b.box('pebble',xx,y,h/2-2.11,6.,16.14,h+4.22)
            for z in np.arange(1.,h-.91,3.22):
                b.box('paleBlue',xx-side*3.03,y,z,.183,15.46,1.73)
                b.box('ivory',xx-side*3.12,y,z-.917,.643,16.57,.31)
                for i in range(8):
                    b.box('paint',xx-side*3.11,y-7.33+i*2.061,z,.386,.103,1.92)
        self.flush('窗外 | Daylight garden')

    def plant(self,x,y,z=0.,h=1.2,mat='pot',leaves=25):
        rng=self.rng
        b=self.b
        b.post(mat,x,y,z,z+.26*h,.112*h,18,.149*h)
        b.post('soil',x,y,z+.261*h,z+.267*h,.139*h,14)
        b.annulus(mat,(x,y),.138*h,.153*h,z+.243*h,z+.273*h,n=18)
        for i in range(leaves):
            a=2.39996*i+rng.uniform(-.4,.4)
            reach=rng.uniform(.097,.288)*h
            tip=rng.uniform(.41,1.)*h
            root=(x,y,z+.241*h)
            ox=x+reach*.61*cos(a)
            oy=y+reach*.61*sin(a)
            oz=z+tip*.75
            b.tube('twig',root,(ox,oy,oz),.0048*h,4,.0024*h,cap=False)
            colour=rng.choice(['fern','broad','calathea','sprout','sheen'])
            length=reach*1.15
            for j in range(4):
                def patch(u,v):
                    s=length*u
                    t=.064*h*sin(pi*u)*v
                    return (ox+s*cos(a)+t*sin(a),oy+s*sin(a)-t*cos(a),
                            oz+h*(.158*u-.144*u*u-.029*abs(v)*sin(pi*u)))
                for k in (-1,0):
                    b.face(colour,[patch(j/4,k),patch((j+1)/4,k),patch((j+1)/4,k+1),patch(j/4,k+1)],True)

    def guard(self,p,q,z,height=1.098,glass=True):
        e=Elevation(self.b,p,q)
        n=max(1,round(e.length/1.32))
        e.strip('steel',0,z+height,.064,.052)
        e.strip('chrome',0,z+.076,.067,.062)
        for i in range(n):
            if glass:
                e.pane('glass',(i+.01)*e.length/n,(i+.99)*e.length/n,0,z+.061,z+height-.036)
        for x in np.linspace(.015,e.length-.015,n+1):
            e.bar('steel',x,0,z+height/2,.027,.047,height)

    def wayfinding(self,p,q,label,*,z=2.25,colour='ink',text='bright',size=.146):
        e=Elevation(self.b,p,q)
        e.strip(colour,.03,z,.057,size*1.93)
        sign(self.b,text,label,*e.at(e.length/2,.064,z-.39*size),size,e.a,.007)
        return e
