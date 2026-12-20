"""Seasonal broadleaf, willow and dawn redwood meshes for the exterior.

Branches, petioles and blades are 3D geometry. Shared source plants are
deterministic, while planting size, azimuth and species vary over the site.
"""
from math import pi, sin, cos, atan2, hypot, radians, sqrt
from random import Random
from mathutils import Vector
from meshkit import Batch, WEB, TAU, unit_ring
from scatter import register

GOLDEN=2.399963229728653
Z=Vector((0.,0.,1.))
X=Vector((1.,0.,0.))
P0=Vector((0.,0.,0.))

# Key, seed, crown form, nominal height, x-radius, leaf colour set, trunk style.
SPECIMENS={
    'Camphor A | 香樟':(4801,'camphor',9.4,3.82,(4,9,2,7),'wash'),
    'Camphor B | 香樟':(301,'camphor',9.9,4.19,(0,4,7,12),'bark'),
    'Zelkova | 榉树':(223,'zelkova',10.3,3.96,(1,7,3,10),'bark'),
    'Elm | 榆树':(690,'elm',8.76,3.26,(0,9,10,7),'wash'),
    'Plane | 悬铃木':(239,'plane',11.5,4.16,(10,3,1,8),'wash'),
    'Photinia | 石楠':(115,'photinia',5.52,2.48,(0,4,11,11),'bark'),
    'Myrtle | 紫薇':(637,'myrtle',5.85,2.69,(7,1,4,3),'bark'),
    'Osmanthus | 桂花':(532,'osmanthus',5.6,2.26,(0,2,4,12),'bark'),
    'Salix A | 垂柳':(636,'willow',7.89,3.59,(1,6,8,7),'willow'),
    'Salix B | 垂柳':(997,'willow',8.72,3.94,(7,1,3,13),'willow'),
    'Redwood | 水杉':(590,'redwood',13.2,2.47,(2,5,4,12),'bark'),
}
CAMPHOR,LARGE,ZELKOVA,ELM,PLANE,RED,MYRTLE,GOLD,WILLOW,SALIX,FIR=SPECIMENS.keys()


def radial(angle,l=1.,z=0.):
    return Vector((l*cos(angle),l*sin(angle),z))


def direction(angle,elev):
    return radial(angle,cos(elev),sin(elev))


def along(path,t):
    k=t*(len(path)-1)
    j=min(int(k),len(path)-2)
    return path[j].lerp(path[j+1],k-j)


def limb(b,mat,path,start,tip,sides=5,taper=.9):
    """Connected tapered branch with a transported cross-section."""
    vertices=[]
    faces=[]
    prev=X
    for j,p in enumerate(path):
        forward=(path[min(len(path)-1,j+1)]-path[max(0,j-1)]).normalized()
        v=forward.cross(prev)
        if v.length_squared<1e-7:v=forward.cross(Z)
        v.normalize()
        u=v.cross(forward)
        prev=u
        r=tip+(start-tip)*(1-j/(len(path)-1))**taper
        for x,y in unit_ring(sides):
            vertices.append(tuple(p+u*(r*x)+v*(r*y)))
    for k in range(0,(len(path)-1)*sides,sides):
        for u in range(sides):
            v=(u+1)%sides
            faces.append((k+u,k+v,k+v+sides,k+u+sides))
    b.indexed(mat,vertices,faces,True)


def blade(b,mat,p,angle,elev,length,width,twist,fold=.07):
    """One folded, double-sided leaf. Its long axis is on the stem."""
    c,s=cos(angle),sin(angle)
    v,w=cos(elev),sin(elev)
    a=cos(twist)*width*.5
    z=sin(twist)*width*.5
    xx,yy,zz=p
    dx,dy,dz=c*v*length,s*v*length,w*length
    ex,ey,ez=-s*a-c*w*z,c*a-s*w*z,v*z
    mid=length*fold
    xx1,yy1,zz1=xx+.426*dx,yy+.426*dy,zz+.426*dz+mid*.16
    k=len(b.xyz)
    b.xyz.extend([(xx,yy,zz),
                  (xx+.164*dx-.61*ex,yy+.164*dy-.61*ey,zz+.164*dz-.61*ez),
                  (xx1-ex,yy1-ey,zz1-ez),
                  (xx+.75*dx-.59*ex,yy+.75*dy-.59*ey,zz+.75*dz-.59*ez),
                  (xx+dx,yy+dy,zz+dz-mid*.55),
                  (xx+.75*dx+.59*ex,yy+.75*dy+.59*ey,zz+.75*dz+.59*ez),
                  (xx1+ex,yy1+ey,zz1+ez),
                  (xx+.164*dx+.61*ex,yy+.164*dy+.61*ey,zz+.164*dz+.61*ez),
                  (xx1,yy1,zz1+mid)])
    b.faces.extend([(k,k+1,k+2,k+3,k+4,k+8),(k,k+8,k+4,k+5,k+6,k+7)])
    b.smooth.extend([True,True])
    i=b.slot(mat)
    b.indices.extend((i,i))


def shoot(b,p,q,mat,rng,length,width,count,soft=False):
    """Opposite and alternating small blades carried on a flexible, woody shoot."""
    dx,dy,dz=q-p
    a=atan2(dy,dx)
    el=atan2(dz,hypot(dx,dy))
    b.tube("twig",p,q,.0032,3,.001,False)
    for j in range(count):
        t=(j+.6)/count
        loc=p.lerp(q,t)
        spin=(j%2-.5)*rng.uniform(.88,2.53)
        elev=rng.uniform(-.41,.65)+.45*el
        if soft:elev-=.21
        l=length*rng.uniform(.64,1.3)*(1.14-.29*t)
        blade(b,mat,loc,a+spin,elev,l,l*width,rng.uniform(-.8,.8))


def trunk(b,rng,h,level,r,style,sway=.28):
    """An unevenly flared root collar and a curved central leader."""
    phi=rng.uniform(-pi,pi)
    offset=rng.uniform(-1.2,1.2)
    def pos(z):
        t=max(0,z/level)
        return radial(phi,sway*t*t,z)+radial(phi+1.53,.09*(sin(t*6.+offset)-sin(offset))*t)
    zvals=[-.4,.018,.184,.63,1.02]
    zvals.extend([1.2+(level-1.2)*j/11 for j in range(12)])
    pts=[pos(z) for z in zvals]
    mat='willow' if style=='willow' else 'bark'
    start=r*1.45
    for j in range(len(pts)-1):
        z=max(0.,zvals[j+1])
        end=r*(1.09-.94*(z/level)**1.62)
        if z<.15:end*=1.36
        surface='whitewash' if style=='wash' and z<1.16 else mat
        b.tube(surface,pts[j],pts[j+1],start,11,end,False)
        start=end
    for j in range(6):
        a=phi+j*1.047+rng.uniform(-.32,.32)
        b.tube('whitewash' if style=='wash' else mat, pos(.19),radial(a,r*2.12,-.05),r*.57,6,r*.138,False)
    return pos


def broad(spec):
    seed,form,h,r,colours,style=spec
    rng=Random(seed)
    b=Batch()
    lower={'camphor':.24,'plane':.275,'zelkova':.208,'elm':.24,'myrtle':.27,
           'photinia':.223,'osmanthus':.247}[form]
    broadleaf=form in ('camphor','plane','osmanthus')
    airy=form in ('zelkova','elm')
    top=h*(.82 if airy else .796)
    pos=trunk(b,rng,h,top,.0178*h,style,.44 if airy else .32)
    n=12 if broadleaf else (9 if airy else 10)
    colours=['leaf'+str(i) for i in colours]
    primary_offset=rng.random()*TAU
    for j in range(n+1):
        t=j/n
        t0=lower+(.77-lower)*t+rng.uniform(-.016,.016)
        a=primary_offset+j*GOLDEN+rng.uniform(-.33,.33)
        z0=h*t0
        start=pos(z0)
        reach=r*(.75-.51*t**2)*rng.uniform(.81,1.09)
        crest=h*(.54+.405*t**.86+rng.uniform(-.07,.051))
        if airy:
            crest=h*(.722+.187*t+rng.uniform(-.09,.066))
            reach*=.89
        sway=rng.uniform(-.5,.5)
        branch=[start]
        # A free crown divides into alternating limbs. The last three leaders
        # grow upwards, avoiding a flat, spherical canopy silhouette.
        for u in [.16,.33,.49,.68,.83,1.]:
            direction_a=a+sway*u+rng.uniform(-.086,.086)
            lift=(crest-z0)*u**(.8 if not airy else 1.076)
            v=reach*u*(1.+.072*sin(u*4.6))
            branch.append(start+radial(direction_a,v,lift+rng.uniform(-.11,.11)))
        limb(b,'bark',branch,h*(.0086-.0043*t),.011,7)
        secondary_count=7 if broadleaf else 6
        for k in range(secondary_count):
            u=.2+.76*(k+rng.random()*.61)/secondary_count
            s=along(branch,u)
            sign=1 if k%2 else -1
            angle=a+sway*u+sign*rng.uniform(.52,1.4)*(1.05-u*.54)
            incline=rng.uniform(.18,1.05)+(.31 if airy else -.03)
            length=r*rng.uniform(.268,.5)*(1.16-.54*t)
            if k==secondary_count-1:
                s=branch[-1]
                angle=a+sway+rng.uniform(-.6,.6)
            twig=[s]
            for q in range(1,4):
                phi=angle+rng.uniform(-.32,.32)
                twig.append(twig[-1]+direction(phi,incline+rng.uniform(-.21,.21))*length/3)
            limb(b,'twig',twig,.017*h/9,.0046,5)
            leaf_mat=colours[rng.choice((0,0,1,1,2,3))] if form!='photinia' else colours[0]
            major=5 if not airy else 4
            for p in range(major):
                at=(p+.82)/major
                base=along(twig,at)
                v1=angle+(1 if p%2 else -1)*rng.uniform(.39,1.55)
                v2=incline+rng.uniform(-1.12,.88)
                span=rng.uniform(.13,.246)*r
                centre=base+direction(v1,v2)*span*.51
                tip=centre+direction(v1+rng.uniform(-.34,.34),v2+rng.uniform(-.05,.51))*.49*span
                limb(b,'twig',[base,centre,tip],.007,.0024,4)
                if form=='photinia' and rng.random()<.42:leaf_mat='leaf11'
                for m in range(4 if airy else 5):
                    root=base.lerp(centre,(m+1)*.5) if m<2 else centre.lerp(tip,(m-1)/3)
                    azimuth=v1+m*GOLDEN+rng.uniform(-.44,.44)
                    pitch=rng.uniform(-.39,1.23)
                    delta=r*rng.uniform(.051,.157)
                    q=root+direction(azimuth,pitch)*delta
                    blade_length=(.151 if form=='plane' else .119)*(.77 if h<7 else 1.)
                    shade=rng.choice(colours) if rng.random()<.24 else leaf_mat
                    shoot(b,root,q,shade,rng,blade_length,.56,9)
                    for z in range(2 if airy else 3):
                        root2=root.lerp(q,(z+1.0)/(2 if airy else 3))
                        hang=-.35 if t<.3 else .08
                        end=root2+direction(azimuth+(1 if z%2 else -1)*rng.uniform(.61,1.61),
                                     rng.uniform(-.52,1.3)+hang)*delta*rng.uniform(.42,.86)
                        shoot(b,root2,end,shade,rng,blade_length,.61,6,soft=j<3)
                    if form=='myrtle' and rng.random()<.16:
                        for petal in range(7):
                            pt=q+radial(petal*GOLDEN,.054,(petal-3)*.025)
                            b.ellipsoid('petal',pt,(.04,.038,.058),4,3)
    return b


def willow(spec):
    seed,form,h,r,colours,style=spec
    rng=Random(seed)
    b=Batch()
    pos=trunk(b,rng,h,h*.642,.188,"willow",.68)
    colours=['leaf'+str(i) for i in colours]
    wind=radial(rng.random()*TAU)
    for j in range(12):
        t=j/11.
        s=pos(h*(.219+.41*t))
        a=GOLDEN*j+rng.uniform(-.35,.35)
        rise=h*(.29+.162*t)
        length=r*rng.uniform(.61,.97)*(1.-.56*t)
        end=s+radial(a,length,rise*.724)
        branch=[s]
        for u in [.24,.49,.68,.86,1]:
            point=s.lerp(end,u)+radial(a+pi*.5,rng.uniform(-.26,.26),rise*.26*sin(pi*u))
            branch.append(point)
        limb(b,'willow',branch,.082,.015,8)
        for k in range(6):
            p=along(branch,.22+.149*k)
            phi=a+(1 if k%2 else -1)*rng.uniform(.27,1.37)
            pitch=rng.uniform(.16,.91)
            span=r*rng.uniform(.23,.59)
            arch=[p]
            for i in range(1,5):
                u=i/4.
                arch.append(p+direction(phi+rng.uniform(-.08,.08),pitch)*span*u+Z*(span*.244*sin(pi*u)))
            limb(b,"twig",arch,.026,.003,5)
            mat=rng.choice(colours)
            for f in range(16):
                pt=along(arch,(f+.7)/16)
                theta=phi+f*GOLDEN
                v=rng.uniform(.27,.89)
                root=pt+radial(theta,v,rng.uniform(-.29,.71))
                limb(b,'twig',[pt,pt.lerp(root,.56)+Z*.17,root],.006,.0029,4)
                stream=[root]
                drop=min(root.z-rng.uniform(.28,.89),rng.uniform(2.45,5.84)*(1.16-.33*t))
                count=max(6,round(drop/.255))
                bias=rng.uniform(.22,.54)
                phase=rng.random()*TAU
                for i in range(1,count+1):
                    u=i/count
                    point=root+radial(theta,bias*sqrt(u),-drop*u)
                    point+=wind*(.45*u**2+.061*sin(phase+u*9)*u)
                    point+=radial(theta+pi/2,.05*sin(u*13.+phase)*u)
                    stream.append(point)
                limb(b,"twig",stream,.004,.00091,3)
                for i in range(count):
                    for l in range(5):
                        loc=stream[i].lerp(stream[i+1],(l+.318)/5.)
                        angle=theta+(i*5+l)*GOLDEN
                        blade(b,mat,loc,angle,rng.uniform(-1.44,-.52),rng.uniform(.12,.249),
                              rng.uniform(.021,.049),rng.uniform(-1.32,1.32),.031)
    return b


def redwood(spec):
    seed,form,h,r,colours,style=spec
    rng=Random(seed)
    b=Batch()
    pos=trunk(b,rng,h,h*.987,.157,"bark",.15)
    matlist=['leaf'+str(i) for i in colours]
    for j in range(58):
        t=(j+.1)/58
        a=j*GOLDEN+rng.uniform(-.31,.31)
        start=pos(h*(.14+.842*t))
        span=r*rng.uniform(.72,1.04)*(1.-t*.92)
        angle=rng.uniform(-.07,.43)+.28*t
        mid=start+direction(a,angle-.15)*span*.55
        tip=mid+direction(a+rng.uniform(-.21,.21),angle+.36)*span*.45
        limb(b,'twig',[start,mid,tip],.043*(1.-.75*t),.004,5)
        for k in range(17):
            u=(k+.82)/17
            p=along([start,mid,tip],u)
            phi=a+(-1 if k%2 else 1)*rng.uniform(.47,1.18)
            q=p+direction(phi,angle+rng.uniform(-.31,.44))*span*(.44-.27*u)
            limb(b,'twig',[p,q],.007,.0019,3)
            for l in range(7):
                p0=p.lerp(q,(l+.68)/7)
                theta=phi+(-1 if l%2 else 1)*rng.uniform(.26,1.12)
                shoot(b,p0,p0+direction(theta,rng.uniform(-.058,.88))*rng.uniform(.12,.31),
                      rng.choice(matlist),rng,.13,.35,6)
    return b


def proxy(spec,coarse=False):
    seed,form,h,r,colours,style=spec
    rng=Random(seed)
    b=Batch()
    b.post("bark",0,0,-.17,h*.679,h*.017,5,.063)
    conical=form=='redwood'
    willow_like=form=='willow'
    count=6 if conical else (8 if coarse else 12)
    for j in range(count):
        t=(j+.12)/count
        offset=GOLDEN*j
        z=h*(.403+.465*t)
        cx,cy,_=radial(offset,r*.64*(1-t**2.22))
        rx=r*(.57-.17*t)
        ry=rx*rng.uniform(.71,1.39)
        depth=h*rng.uniform(.14,.223)
        if conical:
            cx,cy=0.,0.
            z=h*(.259+.69*t)
            rx=ry=r*(1.02-.84*t)
            depth=.146*h
        if willow_like:
            depth*=1.57
            z-=.127*h
        if not coarse and not WEB:
            b.tube("bark",(0,0,h*(.246+.43*t)),(cx,cy,z),.063,4,.028,False)
        b.ellipsoid("leaf"+str(rng.choice(colours)),(cx,cy,z),(rx,ry,depth),5 if coarse or WEB else 7,3 if coarse or WEB else 4,offset)
    return b


def prepare():
    for name,spec in SPECIMENS.items():
        draft=proxy(spec,True).mesh(name+" · silhouette")
        if WEB:
            register(name,draft)
            continue
        fn={'willow':willow,'redwood':redwood}.get(spec[1],broad)
        full=fn(spec).mesh(name+" · branches and leaves")
        register(name,full,draft)
        print('Tree study',name,len(full.polygons),'faces',flush=True)
