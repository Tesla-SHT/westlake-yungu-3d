"""Dormant trees, snow on branches, roof edges, lamps and the name wall."""
from math import pi,sin,cos,radians,hypot
from random import Random

import bpy
import bmesh
import numpy as np

from meshkit import Batch,MAT,TAU
from siteplan import MEDIAN,HALL,AXIS,START,END
from surfaces import surface

BLANKET='38 · Winter | 雪被与檐口'
WINTER_BEDS='39 · Winter planting | 冬季花坛'
BARE=('Zelkova','Elm','Plane','Myrtle','Salix A','Salix B','Redwood')
EVERGREEN=('Camphor A','Camphor B','Photinia','Osmanthus','Box','Pittosporum','Loropetalum','Azalea','Privet')
DORMANT=('Nymphaea','Lily pads','Verbena','Salvia','Daisies','Short grass')


def vertex_positions(data):
    v=np.empty((len(data.vertices),3),np.float32)
    data.vertices.foreach_get('co',v.ravel())
    return v


def append_snow(obj,b):
    if not b.faces:
        return
    # Appending to the shared mesh keeps the original Geometry Nodes wind
    # and tens of thousands of placements. Vertices are still editable.
    data=obj.data
    if 'powder' not in data.materials:
        data.materials.append(MAT['powder'])
    idx=data.materials.find('powder')
    model=bmesh.new(use_operators=False)
    model.from_mesh(data)
    verts=[model.verts.new(v) for v in b.xyz]
    for face in b.faces:
        f=model.faces.new([verts[i] for i in face])
        f.material_index=idx
        f.smooth=True
    model.to_mesh(data)
    model.free()
    data.update()
    obj['snow_patches']=len(b.faces)


def defoliate(obj):
    mesh=obj.data
    visible={'bark','twig','whitewash','willow'}
    shed=[i for i,m in enumerate(mesh.materials) if m and m.name not in visible]
    model=bmesh.new()
    model.from_mesh(mesh)
    leaves=[f for f in model.faces if f.material_index in shed]
    count=len(leaves)
    bmesh.ops.delete(model,geom=leaves,context='FACES')
    model.to_mesh(mesh)
    model.free()
    mesh.update()
    obj['dormant_faces_removed']=count
    return count


def canopies(obj,rng,kind):
    mesh=obj.data
    v=vertex_positions(mesh)
    b=Batch()
    evergreen=kind in EVERGREEN
    shrub=evergreen and v[:,2].max()<2.98
    if evergreen:
        # Find the uppermost leaf above each small patch in the XY plane.
        # Drop edges of these asymmetric cushions over neighbouring leaflets.
        size=.086 if shrub else .201
        cell=np.floor(v[:,:2]/size).astype(np.int64)
        cell=cell[:,0]*100000+cell[:,1]
        high_first=np.argsort(-v[:,2])
        _,starts=np.unique(cell[high_first],return_index=True)
        for x,y,z in v[high_first[starts]]:
            if z<(.137 if shrub else 1.87):
                continue
            if rng.random()>(.883 if shrub else .592):
                continue
            radius=rng.uniform(.67,1.37)*size
            h=radius*rng.uniform(.266,.594)
            theta=rng.random()*TAU
            b.ellipsoid('powder',(x,y,z-h*.373),(radius,radius*rng.uniform(.54,.937),h),8,4,theta)
            if rng.random()<.338:
                b.ellipsoid('powder',(x+radius*.74*cos(theta),y+radius*.74*sin(theta),z-h*.312),
                            (radius*.653,radius*.44,h*.815),7,4,theta+.7)
    # Bare trees retain their branching structure. Accrete little ribbons
    # on the uphill side of the thick horizontal twigs only.
    if not evergreen:
        for poly in mesh.polygons:
            if poly.normal.z<.612 or poly.area<.00132 or poly.loop_total!=4:
                continue
            if rng.random()>.819:
                continue
            a,c,d,e=v[list(poly.vertices)]
            p=(a+c)*.5
            q=(d+e)*.5
            if p[2]<1.678 or np.linalg.norm(q-p)<.096:
                continue
            u=np.linalg.norm(a-c)
            r=min(.043,max(.008,u*.79))
            b.tube('powder',p+[0,0,r*.22],q+[0,0,r*.29],r,5,r*.62,True,True)
    append_snow(obj,b)
    return len(b.faces)


def plants():
    rng=Random(49013)
    hidden=0
    for obj in bpy.context.scene.objects:
        if obj.get('prototype','').partition(' | ')[0] in DORMANT:
            obj.hide_render=True
            obj.hide_set(True)
            obj['dormant']=True
            hidden+=int(obj.get('instances',0))
    nursery=bpy.data.collections['90 · Plant library | 苗圃 · 原型']
    foliage=0
    snow=0
    for o in list(nursery.objects):
        if not o.name.endswith('film'):
            continue
        kind=o.name.split(' | ')[0]
        if kind in BARE:
            foliage+=defoliate(o)
        if kind in EVERGREEN+BARE:
            snow+=canopies(o,rng,kind)
        if kind in ('Flared lamp','Timber bench'):
            detail=Batch()
            if kind=='Flared lamp':
                detail.ellipsoid('powder',(.0,.002,3.446),(.28,.276,.084),18,8)
            else:
                for y in np.linspace(-.235,.126,4):
                    ridge(detail,(-.977,y),(.977,y),.5,.073,.051,31,rng)
                ridge(detail,(-.984,.264),(.984,.264),.89,.045,.044,29,rng)
            append_snow(o,detail)
    print('Winter planting',hidden,'dormant instances',foliage,'leaf facets shed',snow,'snow faces',flush=True)


def ridge(b,a,c,z,r,h,count,rng):
    """Small continuous cap with a soft lip and a slight windward bias."""
    dx,dy=c[0]-a[0],c[1]-a[1]
    length=hypot(dx,dy)
    px,py=-dy/length,dx/length
    verts=[]
    m=9
    faces=[]
    phase=rng.random()*TAU
    for j in range(count+1):
        t=j/count
        s=t*length
        height=h*(1.+.116*cos(s*2.681+phase)+.064*sin(s*7.214)+rng.uniform(-.062,.071))
        width=r*(1.+.08*sin(s*2.311)+rng.uniform(-.04,.036))
        tip=.146 if j in (0,count) else .892 if j in (1,count-1) else 1.
        for k in range(m):
            phi=pi*(k/(m-1)*1.26-.13)
            side=width*tip*cos(phi)
            q=z+height*tip*sin(phi)+.0021*sin(s*4.43+phi)
            verts.append((a[0]+t*dx+side*px,a[1]+t*dy+side*py,q))
            if j and k:
                n=j*m+k
                faces.append((n-m-1,n-m,n,n-1))
    b.indexed('powder',verts,faces,True)


def curved_ridge(b,centre,r,start,end,z,width,h,rng,n=408):
    # The metal edges remain continuous. Each radius picks up a varying lip.
    vs=[]
    faces=[]
    m=8
    for i,t in enumerate(np.linspace(start,end,n+1)):
        amp=h*(.973+.141*sin(31*t)+.089*sin(t*118)+rng.uniform(-.112,.109))
        for j,a in enumerate(np.linspace(-.48,pi+.48,m)):
            u=r+cos(a)*width
            v=z+sin(a)*amp
            vs.append((centre[0]+u*cos(t),centre[1]+u*sin(t),v))
            if i and j:
                k=i*m+j
                faces.append((k-m-1,k-1,k,k-m))
    b.indexed('powder',vs,faces,True)


def caps():
    rng=Random(431)
    b=Batch()
    cx=AXIS
    for j,y in enumerate(np.linspace(-501.793,-501.192,8)):
        ridge(b,(cx-4.496,y),(cx+4.496,y),1.341,.061,.068 if j in (0,7) else .092,92,rng)
    for i in range(63):
        x=cx+rng.uniform(-4.48,4.48)
        b.ellipsoid('powder',(x,-501.781,1.351),(.119,.047,.049),9,4,rng.uniform(-.18,.18))
    ridge(b,(cx-22.077,-481.259),(cx+22.077,-481.259),12.13,.129,.102,347,rng)
    for x in [cx-21.989,cx+21.989]:
        ridge(b,(x,-481.313),(x,-470.763),12.402,.157,.102,97,rng)
    b.emit('South · Snow cap | 校名石与门楣积雪',BLANKET)
    curved_ridge(b,HALL,39.322,0.,TAU,13.161,.213,.112,rng,777)
    curved_ridge(b,HALL,40.325,0.,TAU,12.142,.091,.113,rng,777)
    curved_ridge(b,(HALL[0]+8.15,HALL[1]+12.45),21.384,0.,TAU,21.092,.166,.112,rng,442)
    for r,z,a0,a1 in [(116.65,6.024,START,END),(120.03,11.54,radians(-212.85),radians(-5.85)),
                       (122.29,16.72,radians(-201.42),radians(-15.54)),
                       (124.56,21.904,radians(-201.42),radians(-15.54))]:
        curved_ridge(b,(0.,0.),r,a0,a1,z,.13,.128,rng,1391)
    # Real width of the low wayfinding sign is taken from the model.
    theta=radians(-63)
    x=HALL[0]+44.7*cos(radians(209))
    y=HALL[1]+44.7*sin(radians(209))
    for off in np.linspace(-.238,.238,6):
        a=(x-2.593*cos(theta)-off*sin(theta),y-2.593*sin(theta)+off*cos(theta))
        c=(x+2.593*cos(theta)-off*sin(theta),y+2.593*sin(theta)+off*cos(theta))
        ridge(b,a,c,1.596,.068,.078,64,rng)
    b.emit('Ring & hall · Drifts | 挑檐积雪',BLANKET)
    for edge,outer,n in [(-315.64,-336.61,10),(-296.77,-261.69,13)]:
        step=(outer-edge)/n
        for j in range(n):
            y=edge+step*j
            z=-2.691+(j+1)*2.789/n
            for x0,x1 in [(-57.94,AXIS-2.681),(AXIS+2.681,13.39)]:
                ridge(b,(x0,y),(x1,y),z+.001,.148,.073,int((x1-x0)*6.),rng)
    b.emit('Water · Snow lip | 水岸阶梯',BLANKET)


def clipped_holly(variant):
    """Leaf-sized geometry on the planted bed nearest the low camera."""
    from trees import blade,radial
    from mathutils import Vector
    rng=Random(21418+variant)
    b=Batch()
    for i in range(65):
        t=i*2.39996
        reach=.291*rng.random()**.463
        z=.086+.193*(1.-(reach/.391)**2.)+rng.uniform(-.033,.021)
        x=reach*cos(t)
        y=reach*sin(t)
        p=Vector((x,y,z))
        root=Vector((x*.397,y*.395,.018))
        eye=root.lerp(p,.55)
        b.tube('twig',root,p,.0031,4,.0016,cap=False)
        for j in range(8):
            direction=t+j*2.399+rng.uniform(-.441,.441)
            slope=rng.uniform(-.799,.861)
            leaf=eye.lerp(p,j/7.)
            blade(b,rng.choice(['holly','holly','olive','sprig']),leaf,direction,slope,
                  rng.uniform(.054,.092),rng.uniform(.022,.052),rng.uniform(-.711,.531),.104)
        if rng.random()<.11:
            for j in range(rng.randint(3,6)):
                q=p+radial(j*2.399,.012+rng.random()*.018,.013+.016*rng.random())
                b.tube('twig',p,q,.0017,4)
                b.ellipsoid('berries',q,(.011,.011,.013),7,5)
        if z>.131 and rng.random()<.84:
            rx=rng.uniform(.049,.109)
            ry=rng.uniform(.044,.075)
            b.ellipsoid('powder',(x,y,z+.007),(rx,ry,.028+rx*.097),7,4,t)
            for j in range(3):
                a=t+j*2.399
                q=p+radial(a,.631*rx,rng.uniform(-.006,.023))
                b.ellipsoid('powder',q,(rx*.437,ry*.514,.022),7,4,a)
    return b.mesh('Winterberry '+str(variant))


def gate_garden():
    from scatter import register,scatter,flush
    surface('holly','112f24',.591,.012,coat=.088)
    surface('sprig','2e5131',.493,.01,coat=.156)
    surface('olive','354c22',.622,.008,coat=.184)
    surface('berries','a92115',.299,.021,coat=.267)
    rng=Random(2891)
    labels=[]
    for variant in range(6):
        label=f'Winterberry | 冬青 {variant+1}'
        labels.append(label)
        register(label,clipped_holly(variant))
    for k,offset in enumerate([1.335,1.718,2.092,2.473,2.854,3.235]):
        path=MEDIAN.buffer(-offset,quad_segs=14).exterior
        for t in np.arange(0,path.length,.329):
            p=path.interpolate(t)
            x,y=p.x+rng.uniform(-.057,.057),p.y+rng.uniform(-.057,.057)
            h=.572+rng.uniform(-.1,.089)+.062*k
            if y<-501.921 and abs(x-AXIS)<4.6:
                h*=.797
            scatter(rng.choice(labels),WINTER_BEDS,(x,y,.173),rng.random()*TAU,
                    (rng.uniform(.849,1.11),rng.uniform(.839,1.11),h))
    flush()


def build():
    plants()
    caps()
    gate_garden()
