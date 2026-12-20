"""Panelised envelopes and modular roof equipment. No room layouts."""
from math import pi,atan2,cos,sin,hypot,ceil
from random import Random
import numpy as np
from shapely import orient_polygons
from meshkit import WEB,Batch
from siteplan import area_list


class Elevation:
    """Local coordinates are distance along edge, outward offset and elevation."""
    def __init__(self,batch,p,q):
        self.b=batch
        self.p=p
        self.q=q
        self.length=hypot(q[0]-p[0],q[1]-p[1])
        self.a=atan2(q[1]-p[1],q[0]-p[0])
        self.c,self.s=cos(self.a),sin(self.a)

    def at(self,x,d,z):
        return (self.p[0]+self.c*x+self.s*d,self.p[1]+self.s*x-self.c*d,z)

    def bar(self,mat,x,d,z,width,depth,height):
        self.b.box(mat,*self.at(x,d,z),width,depth,height,self.a)

    def strip(self,mat,d,z,depth,height,margin=0):
        self.bar(mat,self.length/2,d,z,self.length-2*margin,depth,height)

    def pane(self,mat,l,r,d,bottom,top):
        self.b.face(mat,[self.at(l,d,bottom),self.at(r,d,bottom),self.at(r,d,top),self.at(l,d,top)])

    def sheet(self,mat,x,d,z,width,height):
        self.pane(mat,x-width/2,x+width/2,d,z-height/2,z+height/2)

    def line(self,mat,p,q,r=.045,n=6):
        self.b.tube(mat,self.at(*p),self.at(*q),r,n,smooth=False)

    def steel(self,z,d=0,spacing=1.7,height=1.12,mat='flashing',glass=False):
        count=max(1,round(self.length/spacing))
        self.strip(mat,d,z+height,.084,.076)
        if WEB: return
        if glass:
            self.pane('vision',0,self.length,d,z+.051,z+height-.035)
        else:
            for h in (.23,.48,.73):
                self.strip(mat,d,z+h*height,.021,.021)
        for x in np.linspace(.017,self.length-.017,count+1):
            self.bar(mat,x,d,z+height/2,.052,.067,height)


def edges(b,geo,min_length=.1):
    for part in area_list(orient_polygons(geo)):
        for line in (part.exterior,*part.interiors):
            for p,q in zip(line.coords,list(line.coords)[1:]):
                e=Elevation(b,p,q)
                if e.length>=min_length:
                    yield e


def granite_panel(e,base,height,key='ivory',detail=True,step=4.35,start=-.02):
    L=e.length
    bevel=min(1.9,L*.48)
    e.strip(key,start-.30,base+height*.5,.60,height,-.03)
    if WEB or not detail:
        return
    for x in np.linspace(0,L,max(2,round(L/step)+1)):
        e.bar("seam",x,start+.006,base+.5*height,.016,.019,height)
    for z in np.arange(base+step,base+height-.33,step):
        e.strip("seam",start+.008,z,.023,.016)
    e.strip("slate",start+.004,base+.17,.064,.34)
    e.strip("fin",start,base+height,.19,.12)


def sun_screen(e,style,low,high,margin):
    """Thin coloured fins, a silver leading edge and recessed wall brackets."""
    # Use the three widely spaced rows in the iter20 science facade with
    # storey-relative levels, retaining the local 7.2 / 5.2 m slab lines.
    colour={'medical':'greenPanel','life':'copper','science':'rust','engineering':'bluePanel'}[style]
    clear=e.length-2*margin
    panels=max(1,round(clear/4.82))
    pitch=clear/panels
    for fraction in (.26,.59,.915):
        z=low+(high-low)*fraction
        e.strip(colour,.126,z,.497,.115,margin)
        if not WEB:
            e.strip('aluminium',.361,z-.063,.042,.033,margin)
            for j in range(panels+1):
                x=margin+j*pitch
                e.bar('flashing',x,-.159,z-.069,.086,1.044,.132)
                e.bar('gasket',x,.381,z,.021,.026,.123)
    for j in range(panels+1):
        e.bar('edge',margin+j*pitch,-.275,(low+high)/2,.102,.126,high-low)
    if not WEB:
        for j in range(panels):
            x=margin+(j+.5)*pitch
            e.bar('joint',x,-.143,high-.557,pitch-.06,.053,.028)


def curtain(e,heights,style,seed,columns=1.8,slats=False,recess=.68,cap=True,ends=True,base=0):
    if e.length<.2:return
    rng=Random(seed)
    L=e.length
    bottom=base
    height=heights[-1]-base
    margin=min(1.18,L*.099) if ends else .023
    count=max(1,round((L-2*margin)/columns))
    width=(L-2*margin)/count
    shade=rng.randint(0,2)
    for floor,top in enumerate(heights):
        mid=(bottom+top)*.5
        hf=top-bottom
        for j in range(count):
            x=margin+j*width
            if style=='lobby':
                glass='vision' if not WEB else 'glass3'
            elif style=='link':
                glass='glass'+str(rng.choice([1,2,3,4]))
            elif style=='hotel':
                glass='glass'+str(rng.choice([3,4,4,5,6,7,5]))
            else:
                brightness=rng.choices([0,1,2,3,4,5,6,7],[2,12,27,31,14,8,4,2],k=1)[0]
                glass='glass'+str(max(0,min(brightness+shade-1,7)))
            e.pane(glass,x,x+width,-recess,bottom,top)
            if not WEB:
                if floor>0 and rng.random()<.14 and style not in ['link','lobby','hotel']:
                    extent=rng.uniform(.12,.62)*hf
                    e.pane(rng.choice(['glass5','glass6','glass2']),x+.032,x+width-.03,-recess+.008,top-extent,top-.05)
                e.bar('edge',x,-recess+.012,mid,.061,.117,hf)
                if style in ('book','teaching'):
                    e.bar('fin',x,-recess+.115,mid,.118,.402,hf)
                    if style=='book':
                        e.bar('pearl',x+width*.5,-recess+.087,mid,.057,.298,hf)
        if style in ('link','hotel','lobby'):
            e.strip('flashing',-recess+.18,top-.166,.37,.312)
            if not WEB:e.strip('seam',-recess+.027,bottom+hf*.48,.13,.063)
        elif style=='book':
            e.strip('ivory',-recess+.14,top-.122,.41,.213)
            e.strip('flashing',-recess+.064,top-.308,.24,.106)
        elif style=='teaching':
            e.strip('ivory',-recess+.24,top-.357,.88,.714)
            e.strip('edge',-recess+.22,top-.776,.48,.116)
        else:
            # A double skin. Dark reflected glass recedes behind horizontal
            # brises-soleil and the four independently coloured spandrels.
            e.strip('pearl',-recess+.19,top-.73,.66,1.35,.1)
            e.strip('fin',-recess+.22,bottom+.265,.69,.53,.1)
            e.strip('aluminium',-recess+.20,top-1.46,.69,.076,.09)
            for z in [bottom+.63,top-1.52]:
                e.strip('gasket',-recess+.36,z,.711,.16,.03)
            if not WEB:
                e.strip('edge',-recess+.07,mid-.12,.18,.064)
                for k in range(1,4):
                    e.strip('seam',-recess+.532,top-k*.29,.027,.022,.17)
                for x in np.linspace(margin,L-margin,max(2,int(L/5.2))):
                    e.bar('seam',x,-recess+.534,top-.71,.017,.04,1.42)
                if floor==0:
                    for z in [2.91,3.11,4.47]:
                        e.strip('edge',-recess+.18,z,.48,.097)
            if slats:
                sun_screen(e,style,bottom,top,margin)
        bottom=top
    if ends:
        for x in [margin/2,L-margin/2]:
            e.bar('ivory',x,-recess*.5-.13,base+height/2,margin+.02,recess+.33,height)
    if cap:
        e.strip('ivory',-recess*.5+.1,heights[-1]+.04,recess+1.33,.48,-.07)
    if not WEB and style not in ('book','lobby','hotel','link'):
        for j in np.linspace(margin,L-margin,round(L/10.5)+1):
            e.bar('aluminium',j,-recess+.26,base+height*.5,.108,.46,height)


def rooftop_plant(batch,x,y,z,length,depth,angle=0,seed=0,grid=True):
    """Custom-size mechanical screen with louvres, air intakes, fans and a roof grid."""
    r=Random(seed)
    c,s=cos(angle),sin(angle)
    def world(u,v):return x+c*u-s*v,y+s*u+c*v
    def box(key,u,v,h,a,d,t,rot=0):
        batch.box(key,*world(u,v),z+h,a,d,t,angle+rot)
    box('roofdark',0,0,.166,length,depth,.36)
    for sign in (-1,1):
        box('roof',0,sign*depth/2,1.41,length,.316,2.82)
        box('ivory',0,sign*depth/2,2.847,length+.3,.53,.21)
        box('pearl',sign*length/2,0,1.36,.29,depth,2.7)
        box('ivory',sign*length/2,0,2.84,.49,depth,.22)
        if not WEB:
            for h in np.arange(.45,2.67,.21):
                box('flashing',0,sign*(depth/2+.18),h,length,.127,.07)
            for i in np.linspace(-length/2,length/2,round(length/4.9)+1):
                box('fin',i,sign*(depth/2+.23),1.398,.088,.156,2.74)
    if grid:
        for dy in np.linspace(-depth*.5,depth*.5,1+max(2,round(depth/5.29))):
            box('fin',0,dy,2.811,length,.215,.36)
        for dx in np.linspace(-length*.5,length*.5,1+round(length/5.18)):
            box('ivory',dx,0,2.884,.216,depth,.319)
    if WEB:return
    for dy in [-.16,-.043,.31]:
        box('aluminium',0,dy*depth,.772,length-.3,.431,.637)
    n=max(1,int(length/5.5))
    for i in range(n):
        dx=(i+.5)*length/n-length*.5
        sign=r.choice([-1,1])
        wide=min(3.8,depth*.38)
        for j in [-1,1]:
            dy=depth*.25*j
            h=r.uniform(.87,1.64)
            box('condenser',dx,dy,h*.5+.36,length/n-.94,wide,h)
            box('flashing',dx,dy,h+.399,length/n-.79,wide+.11,.11)
            if j==sign or r.random()<.48:
                u,v=world(dx,dy)
                rad=min(1.36,wide*.39)
                batch.post('edge',u,v,z+h+.46,z+h+.57,rad,14)
                batch.post('dark',u,v,z+h+.575,z+h+.61,rad*.89,14)
                batch.post('flashing',u,v,z+h+.58,z+h+.72,rad*.19,8)
                for spoke in range(4):
                    box('aluminium',dx,dy,h+.668,rad*1.73,.17,.11,spoke*pi/4+.1)
            else:
                for nslot in range(4):
                    box('gasket',dx+(nslot-1.5)*.735,dy,h+.504,.49,wide*.86,.084)
