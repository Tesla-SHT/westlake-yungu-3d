"""Final domestic studio. The windows and backdrop are local to this set."""
from math import pi,cos,sin

import numpy as np

from .stage import Stage,garden_tree
from .furniture import F,bookstack,sofa
from meshkit import TAU


def wardrobe(b,x,y,z=0.,h=2.623,depth=.614):
    b.box('maple',x,y,z+h*.5,depth,1.183,h)
    b.box('stained',x-depth*.5-.003,y,z+1.33,.018,1.191,h-.083)
    for sign in [-1,1]:
        b.box('oak',x-depth*.5-.018,y+.299*sign,z+h*.5+.036,.032,.584,h-.087)
        b.box('steel',x-depth*.5-.062,y+.07*sign,z+1.131,.036,.016,.292)
        for delta in [-.131,.131]:
            b.box('edging',x-depth*.5-.044,y+.07*sign,z+1.131+delta,.061,.019,.019)


def duvet(b,x,y,z,width=1.13,length=1.924):
    nx,ny=25,45
    verts=[]
    for j in range(ny):
        for i in range(nx):
            u=i*2/(nx-1)-1.
            v=j*2/(ny-1)-1.
            px=x+width*.5*u
            py=y+length*.5*v
            crease=.011*sin(11*u+4*v)+.007*sin(21*v-3*u)+.003*sin(27*u+4*v)
            fold=.041*np.exp(-((v-.57-.052*u)/.084)**2)
            drop=.124*abs(u)**16+.061*abs(v)**18
            verts.append((px,py,z+fold+crease-drop))
    indices=[]
    for j in range(ny-1):
        for i in range(nx-1):
            k=j*nx+i
            indices.append((k,k+1,k+nx+1,k+nx))
    b.indexed('ivory',verts,indices,True)
    for i in (0,nx-1):
        for j in range(ny-1):
            a,c=verts[j*nx+i],verts[(j+1)*nx+i]
            b.face('oat',[a,c,(c[0],c[1],z-.21),(a[0],a[1],z-.21)],True)
    for j in (0,ny-1):
        for i in range(nx-1):
            a,c=verts[j*nx+i],verts[j*nx+i+1]
            b.face('oat',[a,c,(c[0],c[1],z-.21),(a[0],a[1],z-.21)],True)


def bed(s,x,y):
    b=s.b
    b.box('stained',x,y,.196,.98,1.899,.361)
    b.box('maple',x,y,.294,1.112,2.134,.351)
    for v in [-.621,0.,.621]:
        b.box('honey',x+.566,y+v,.271,.033,.601,.278)
        b.box('steel',x+.587,y+v,.326,.039,.128,.012)
    b.box('pillow',x,y,.48,1.047,1.962,.21)
    b.box('oak',x,y+1.018,.472,1.148,.094,.887)
    b.box('oak',x,y-1.032,.342,1.131,.081,.616)
    duvet(b,x,y-.013,.677)
    b.ellipsoid('pillow',(x+.032,y+.74,.692),(.445,.241,.098),23,12,.072)
    for v in (-.151,.281,.73):
        b.post('paint',x+.579,y+v,.392,.804,.014,9)
    b.tube('ivory',(x+.579,y-.151,.801),(x+.579,y+.73,.801),.017,10)


def window(s,x,y,w):
    b=s.b
    left,right=x-w*.5,x+w*.5
    b.box('shell',x,y,.203,w,.33,.406)
    s.glass((left,y),(right,y),.4,2.714,frame='ink',mat='clear',spacing=1.211,bars=(1.011,1.89),depth=.093)
    b.box('maple',x,y-.019,.411,w,.497,.052)
    b.box('paint',x,y,2.815,w,.367,.27)
    b.box('ivory',x,y-.087,2.625,w,.133,.164)
    for i in range(27):
        b.box('sand',x+w*.248,y-.142,2.573-i*.0188,w*.457,.019,.013)
    b.box('steel',x+w*.248,y-.142,2.074,w*.454,.034,.028)
    for k in range(2):
        b.post('linen',right-.131-.022*k,y-.184,1.548,2.561,.003,4)
    for i in range(13):
        b.post('headboard',left+.031+i*.031,y-.154+.034*cos(i*2.54),.19,2.671,.055,9,.029)
    for delta in (-.104,.104):
        b.post('technical',x+delta,y-.082,1.129,1.263,.014,8)
        b.box('ink',x+delta,y-.06,1.164,.049,.07,.041)
    s.lamp((x,y-.294,1.854),179.,w*.738,1.759,(.817,.927,1.),(0,-1.,-.31))


def room(s,centre):
    b=s.b
    left=centre-1.492
    right=centre+1.492
    door=centre-.266
    y=2.286
    s.wall((door-.577,y),(left,y),0,2.97,'paint',segments=None)
    s.wall((right,y),(door+.577,y),0,2.97,'paint',segments=None)
    s.wall((door+.578,y),(door-.578,y),2.353,2.977,'paint',segments=None,base=None)
    s.doors((door-.541,y),(door+.541,y),height=2.33,key='shell',open_angle=pi*.496)
    s.wall((left,2.253),(left,6.796),0.,2.977,'plaster',segments=None)
    s.wall((right,6.796),(right,2.257),0.,2.977,'paint',segments=None)
    window(s,centre,6.689,2.97)
    wardrobe(b,right-.322,3.072,h=2.784)
    b.box('paint',right-.322,3.082,2.871,.653,1.239,.199)
    for k in range(13):
        b.box('steel',right-.352,3.247-k*.027,2.764,.405,.014,.023)
    bed(s,left+.63,5.137)
    b.box('maple',centre+.57,6.152,.753,1.728,.738,.061)
    b.box('oak',right-.286,6.147,.375,.529,.717,.726)
    for k in range(3):
        b.box('honey',right-.286,5.781,.168+.221*k,.538,.041,.209)
        b.box('chrome',right-.286,5.742,.198+.221*k,.147,.047,.018)
    b.box('oak',centre-.212,6.155,.36,.063,.707,.734)
    F.chair(s,centre+.318,5.424,0.,-.071,mat='greySeat',kind='office')
    b.post('technical',centre+.318,5.157,.962,1.181,.019,8)
    b.ellipsoid('ink',(centre+.318,5.15,1.145),(.161,.049,.089),14,6)
    F.plant(s,centre+1.051,6.165,.791,.599,variant=4)
    b.box('ivory',centre+.197,5.99,.801,.38,.244,.024,.044)
    b.box('pen',centre+.244,5.928,.821,.141,.013,.016,-.187)
    b.box('ash',right-.026,5.937,1.277,.049,.231,.132)
    for k in range(5):
        b.box('technical',right-.059,5.87+.034*k,1.278,.003,.004,.023)
    # High cupboards with blue partitions and a small reading light.
    for z in (1.744,2.126,2.507):
        b.box('oak',right-.212,5.488,z,.407,1.942,.042)
    for k,y in enumerate((4.518,5.013,5.751,6.455)):
        b.box('oak' if k in (0,3) else 'darkBlue',right-.211,y,2.139,.406,.041,.79)
    b.box('maple',right-.027,5.487,2.117,.044,1.954,.777)
    b.box('steel',right-.256,5.929,1.681,.103,.941,.062)
    b.box('strip',right-.256,5.929,1.641,.057,.822,.021)
    bookstack(b,right-.224,5.414,1.768,s.rng)
    for k in range(7):
        b.box('cover'+str((k+7)%16),right-.238,4.641+k*.041,2.27,.176,.036,.249+.035*sin(k*4.2))
    s.lamp((right-.327,5.907,1.581),6.,.229,.795,(1.,.719,.495),(-.354,0.,-1.))
    s.lamp((centre,4.369,2.684),47.,1.271,1.938,(1.,.859,.727))
    s.flush('学生居室 | Study')


def common(s):
    b=s.b
    s.floor(-4.829,-3.991,14.36,6.981,0.,'planks',None)
    s.ceiling(-4.855,-4.114,14.472,6.88,2.914,'paint',step=2.179)
    s.wall((-4.782,-4.049),(14.33,-4.049),0.,2.982,'darkBlue',segments=None)
    s.wall((-4.781,-4.04),(-4.781,6.799),0.,2.949,'paint',segments=None)
    s.wall((-4.76,-1.247),(-.632,-1.247),0.,2.936,'technical',segments=None)
    s.wall((.627,-1.247),(5.071,-1.247),0.,2.936,'paint',segments=None)
    s.wall((-.658,-1.247),(.658,-1.247),2.392,2.936,'paint',segments=None,base=None)
    s.doors((.606,-1.247),(-.606,-1.247),height=2.363,key='ink',open_angle=pi*.48)
    b.box('technical',.704,-1.343,1.298,.139,.021,.292)
    b.box('cyan',.704,-1.359,1.328,.09,.018,.063)
    for c in (-.764,2.394,10.455):
        room(s,c)
    window(s,-3.516,6.689,2.551)
    sofa(b,-3.244,3.02,0.,2.061,.797,'headboard',-pi/2)
    b.box('oak',-2.447,4.243,.347,1.419,.529,.587)
    F.plant(s,-2.461,4.236,.642,.814,variant=2)
    for a,c in [(3.867,8.973),(11.919,14.369)]:
        s.wall((c,2.286),(a,2.286),0.,2.933,'plaster',segments=None)
    s.wall((5.023,-1.227),(5.023,.846),0.,2.931,'paint',segments=None)
    s.wall((5.022,.861),(14.427,.861),0.,2.963,'shell',segments=None)
    s.wall((14.33,6.853),(14.33,-4.199),0.,2.959,'plaster',segments=None)
    b.box('ivory',7.586,2.238,1.337,1.353,.085,.905)
    b.box('edging',7.607,2.186,1.331,1.252,.042,.843)
    for off in (-.318,.318):
        b.box('shell',7.599+off,2.147,1.33,.622,.033,.863)
        b.box('steel',7.589+off*.272,2.123,1.334,.049,.016,.062)
    for i in range(3):
        b.box('ivory',8.721+.09*i,2.267,1.211,.086,.061,.114)
    # A wood panel and a shallow wash counter across the hallway.
    b.box('technical',14.16,1.557,1.182,.258,1.421,2.361)
    b.box('maple',14.017,1.554,1.171,.088,1.263,2.267)
    b.box('chrome',13.93,1.979,1.069,.117,.14,.036)
    b.box('oak',11.003,1.091,.413,1.732,.462,.818)
    b.box('bright',11.003,1.119,.842,1.812,.637,.092)
    b.box('chrome',11.003,.939,1.638,1.733,.084,1.199)
    b.ellipsoid('ivory',(10.713,1.172,.921),(.301,.183,.066),22,7)
    b.post('chrome',10.713,1.01,.89,1.106,.027,9)
    b.box('chrome',10.713,1.062,1.117,.038,.148,.021)
    F.plant(s,11.643,1.144,.887,.341,variant=7)
    s.wash(-4.297,-.88,4.86,2.13,2.764,3.842,2.72,.641,(1.,.913,.828))
    s.wash(5.076,.942,14.117,2.074,2.751,2.173,1.13,1.157,(1.,.933,.873))
    s.lamp((-2.873,4.519,2.648),83.,1.833,2.056)
    s.flush('起居与过道 | Foyer')
    b.box('broad',4.7,19.6,-5.47,67.,25.6,.624)
    b.box('concrete',4.9,13.19,-5.138,60.,2.371,.093)
    for i in range(104):
        x=s.rng.uniform(-10.,28.)
        y=s.rng.choice((11.4,14.9,24.))+.44*s.rng.random()
        b.ellipsoid(s.rng.choice(['sprout','fern','broad']),(x,y,-4.748),(.971,.751,.861),7,4)
    for i,x in enumerate(np.arange(-11.9,25.39,5.086)):
        s.place(garden_tree(i%2),'Tree through window',(x,s.rng.uniform(14.383,20.922),-5.22),
                s.rng.uniform(0,TAU),s.rng.uniform(.924,1.29))
    b.box('ivory',3.,34.788,.481,42.,6.742,10.511)
    for z in [-3.76,.021,3.802]:
        b.box('paleBlue',3.,31.32,z,42.,.218,1.859)
        b.box('ivory',3.,31.14,z-.981,42.,.613,.188)
        for j in range(30):
            b.box('paint',-18.46+1.51*j,31.187,z,.11,.327,2.128)
    s.flush('晨间窗景 | Garden')


def make():
    return [(Stage(15,'residence','学生居室','Student Residences',[
        (6475,-.093,-3.324,1.224,-3.141,2.914,-1.591),
        (6488,-.015,-1.278,1.264,-1.747,2.211,-3.833),
        (6503,.428,.291,1.296,7.914,.388,-7.894),
        (6515,1.632,1.26,1.337,51.197,-1.141,-15.421),
        (6527,3.363,1.508,1.311,79.164,-1.314,-14.744),
        (6540,5.744,1.574,1.271,87.9,.96,-9.833),
        (6554,7.913,1.608,1.263,89.351,1.398,-2.99),
        (6569,9.432,1.659,1.29,75.92,3.214,6.181),
        (6582,10.132,1.907,1.306,41.822,2.728,9.492),
        (6595,10.288,2.597,1.31,13.647,2.492,6.337),
        (6610,10.317,3.71,1.345,10.318,4.331,1.476),
        (6626,10.508,4.559,1.422,13.514,5.241,-2.821),
        (6638,10.661,5.012,1.521,14.677,3.111,-4.631)
    ],lens=13.317,smooth=3.209),common)]
