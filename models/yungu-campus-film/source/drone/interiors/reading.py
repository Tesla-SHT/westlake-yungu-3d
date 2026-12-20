"""Tiered classroom and a single continuous studio run through the library."""
from math import sin,cos,pi,atan,atan2,radians
import numpy as np
from shapely import box

from meshkit import Batch,TAU
from facade import Elevation
from lettering import sign
from .stage import Stage,garden_tree
from .furniture import F,study_table,cafe,bookcase,bookstack,stationery,display,sofa


def classroom(s):
    b=s.b
    s.floor(-6.8,-6.,7.,14.61,key='terrazzo',tile=None)
    s.ceiling(-6.8,-6.,7.,14.61,4.504,key='ivory',step=1.943)
    s.wall((-6.7,-6),(-6.7,14.61),0,4.5,'oak',segments=1.1)
    s.wall((6.82,14.6),(6.82,-5.96),0,4.5,'oak',segments=.945)
    s.wall((6.82,.1),(-3.561,.1),0,4.5,'ash',segments=1.2)
    s.wall((-5.764,.1),(-6.807,.1),0,4.5,'ash')
    s.wall((-5.765,.1),(-3.561,.1),2.518,4.51,'maple')
    b.box('walnut',-4.664,.05,2.497,2.331,.226,.125)
    for x in (-5.788,-3.54):
        b.box('walnut',x,.05,1.263,.117,.218,2.527)
    s.blinds((-6.71,14.55),(6.84,14.55),.738,4.5,1.887,frame='ink',bars=(3.312,))
    b.box('maple',.013,14.543,.369,13.61,.337,.768)
    for x in [-6.03,6.21]:
        for j in range(13):
            b.post('curtain',x-.648+.107*j,14.319+.061*sin(j*pi/2),.016,4.51,.079,7)
    for i,x in enumerate(np.arange(-22,24,5.704)):
        s.place(garden_tree(i%2),'Window landscape',(x,21.733+(i%3)*1.922,-4.418-i%3),
                s.rng.uniform(0,TAU),s.rng.uniform(.81,1.17))
    b.box('shell',.09,15.72,-.493,16.,2.81,.611)
    b.box('fern',.09,27.93,-2.68,66.,22.1,1.56)
    b.box('concrete',1.44,53.23,-.389,49.3,8.9,12.91)
    for j in range(3):
        b.box('steelBlue',1.44,48.61,4.92-3.18*j,48.17,.411,1.78)
        for k in range(27):
            b.box('paint',-21.16+k*1.74,48.33,4.92-3.18*j,.089,.141,1.97)
    # Two independent writing surfaces and a concealed AV header.
    for side,key in [(-1,'bright'),(1,'board')]:
        x=-6.516 if side==-1 else 6.623
        b.box('technical',x,7.49,2.08,.167,8.64,2.334)
        b.box(key,x-side*.098,7.49,2.08,.047,8.548,2.27)
        for h in [.917,2.08,3.25]:
            b.box('chrome',x-side*.136,7.49,h,.119,8.68,.045)
        for y in [3.219,7.49,11.771]:
            b.box('chrome',x-side*.146,y,2.08,.063,.04,2.35)
        b.box('bright',x-side*.128,7.49,3.408,.235,9.31,.224)
        for i in range(8):
            b.box('chalk',x-side*.174,4.68+i*.153,.98,.033,.096,.029)
    s.doors((6.712,13.706),(6.712,12.24),height=2.325,key='walnut',pane=True)
    s.wayfinding((6.687,13.418),(6.687,12.472),'EXIT',z=2.614,size=.144,text='exit')
    for y in [2.84,11.944]:
        b.box('audio',6.43,y,3.302,.299,.323,.619)
        b.box('ink',6.264,y,3.302,.044,.293,.58)
        b.box('steel',6.445,y,.934,.136,.12,.267)
    b.box('technical',5.17,10.72,.563,.686,1.257,1.093)
    b.box('maple',5.17,10.72,1.128,.861,1.45,.061)
    display(b,(5.38,10.6,1.189),.604,pi/2)
    for i in range(5):
        x=-3.147+1.516*i
        z=.15*(4-i)
        def front(y):
            return x+.0361*(y-7.578)**2
        n=20
        first=1.712
        last=12.148
        span=(last-first)/n
        for j in range(n):
            y0=first+j*span
            y1=y0+span
            x0,x1=front(y0),front(y1)
            u,v=(x0+x1)/2,(y0+y1)/2
            a=atan2(y1-y0,x1-x0)
            w=np.hypot(x1-x0,y1-y0)
            if z:
                b.line('ash',(x0-.511,y0),(x1-.511,y1),z/2,1.694,z)
            b.box('maple',u,v,z+.771,w+.022,.471,.061,a)
            b.box('oak',u+.154,v,z+.396,w+.023,.056,.717,a)
            b.box('walnut',u+.118,v,z+.086,w+.022,.138,.122,a)
            b.box('chrome',u-.171,v,z+.693,w+.011,.048,.082,a)
            if j%2==1:
                b.box('technical',u-.069,v,z+.806,.144,.079,.008,a)
            if j in (0,19):
                b.box('maple',u,v,z+.371,.079,.53,.73,a)
        for j in range(15):
            y=first+.473+j*.676
            angle=atan(.072*(y-7.578))
            F.chair(s,front(y)-.66,y,z,-pi/2-angle,'felt','office',.921)
            if s.rng.random()<.102:
                stationery(b,front(y),y,z+.806,s.rng)
    for j in range(6):
        a=2.85*j-6.7
        def curve(x):
            return a+.681*sin(x*.48+j*.4)+.122*x
        for i in range(48):
            x0=-6.77+.287*i
            x1=x0+.287
            p,q=(x0,curve(x0)+5.26),(x1,curve(x1)+5.26)
            if min(p[1],q[1])<.35 or max(p[1],q[1])>14.44:
                continue
            b.line('plaster',p,q,4.389,.661,.238)
            b.line('strip',p,q,4.261,.357,.037)
    b.box('plaster',-.032,7.62,4.143,.541,.455,.231)
    b.box('steel',-.032,7.62,4.311,.144,.134,.251)
    b.tube('ink',(.241,7.62,4.15),(.339,7.62,4.15),.087,10)
    s.flush('弧形阶梯与座席 | Tables and lights')
    s.wash(-6.31,-1.,6.3,14.4,3.954,5.,5.8,.656,(1.,.89,.751))
    s.lamp((.21,14.31,2.615),521.,10.,2.16,(.801,.911,1.),(0,-1,-.432))


def library_steps(s):
    b=s.b
    s.floor(-10.5,-9.,11.5,22.,key='polished',tile=1.26)
    s.wall((-10.34,-7.8),(-10.34,22.),0,17.,'honey',segments=1.1)
    s.wall((11.36,22.),(11.36,-7.8),0,17.,'maple',segments=1.2)
    s.wall((-10.47,22.2),(11.43,22.2),8.36,16.94,'ash',segments=1.02)
    # Layered balconies wrap the atrium. Side aisles appear in the gaps.
    for z in [4.2,8.51,12.82]:
        for side in [-1,1]:
            x=-7.78 if side<0 else 8.62
            wall_x=-10.33 if side<0 else 11.35
            b.box('paint',(x+wall_x)/2,7.216,z-.287,abs(x-wall_x),29.92,.594)
            b.box('honey',x+side*.234,7.2,z+.045,.467,29.936,.111)
            b.box('linear',x-side*.017,7.2,z-.494,.039,29.865,.038)
            s.guard((x,-7.61),(x,21.953),z+.091,1.12)
            for y in np.arange(-6.,21.8,5.94):
                b.post('paint',wall_x-side*1.27,y,z-4.136,z-.437,.287,20)
                F.plant(s,x+side*.52,y+1.36,z,.848,variant=int(y))
                start=y+.617
                stop=y+4.591
                xx=wall_x-.029*side
                b.box('walnut',xx,(start+stop)/2,z+1.584,.192,stop-start,2.91)
                for n in range(6):
                    h=z+.154+n*.447
                    b.box('oak',xx-side*.096,(start+stop)/2,h,.259,stop-start,.061)
                    for i in range(29):
                        b.box('cover'+str(s.rng.randint(0,15)),xx-side*.158,start+.117+i*.133,
                              h+.212,.151,.119,s.rng.uniform(.24,.35))
        if z>4.3:
            b.box('ivory',.53,20.073,z-.313,16.38,4.137,.636)
            s.guard((-7.717,17.996),(8.74,17.996),z+.012)
            for x in np.arange(-6.91,7.,1.04):
                b.box('maple',x,20.512,z+1.651,.946,.48,3.232)
                for h in np.arange(.164,2.87,.48):
                    b.box('stained',x,20.243,z+h+.149,.842,.134,.36)
                    for j in range(11):
                        b.box('cover'+str(s.rng.randint(0,15)),x-.37+j*.072,20.14,z+h+.128,
                              .068,.189,s.rng.uniform(.177,.368))
    for x in (-6.378,7.47):
        for y in [1.67,17.91]:
            b.post('paint',x,y,.004,17.32,.417,24)
            b.post('edging',x,y,.004,.144,.429,24)
    b.block('ivory',-10.52,-8.,-5.08,22.3,16.977,17.284)
    b.block('ivory',6.86,-8.,11.57,22.3,16.977,17.284)
    for x in np.arange(-5.,6.92,1.48):
        b.box('bright',x,7.51,17.012,.128,30.83,.38)
    for y in np.arange(-7.,22.07,2.662):
        b.box('bright',.877,y,17.041,12.31,.128,.28)
    # Freestanding letters and a low circular floor inlay.
    for i in range(6):
        r=2.921+i*.431
        b.annulus('ivory',(.2,.95),r-.024,r+.024,.001,.005,n=90)
    sign(b,'ivory','L I B R A R Y',.21,1.481,.009,1.274,0,.264,.201)
    for side in (-1,1):
        a,bound=((-6.913,-3.58) if side<0 else (3.451,6.749))
        for j in range(28):
            y=5.486+j*.451
            height=(j+1)*.15
            b.block('maple',a,y,bound,y+.451,.015,height)
            b.box('ash',(a+bound)*.5,y+.21,height+.006,bound-a,.42,.012)
            b.box('goldLed',(a+bound)*.5,y-.01,height-.058,bound-a,.042,.021)
            x=a if side<0 else bound
            b.box('oak',x,y+.227,(height+.88)/2,.18,.463,height+.92)
            b.box('bright',x,y+.227,height+.94,.194,.46,.037)
            b.tube('brass',(x-side*.092,y,height+.86),(x-side*.092,y+.451,height+1.01),.035,8)
    for j in range(7):
        y=5.51+j*1.804
        h=(j+1)*.6
        b.block('oak',-3.549,y,3.486,y+1.817,0,h)
        b.box('ash',-.031,y+.921,h+.01,7.081,1.834,.048)
        if j!=3:
            bookcase(s,(-3.455,y-.039),(3.424,y-.039),h-.577,.552,1,seed=193+j)
        for side in (-1,1):
            if (j+side+1)%3:
                F.plant(s,side*3.146,y+.419,h+.064,.65+j*.031,variant=j)
        for k in range(3):
            if j in (2,4,6):
                b.box('fawn',-2.214+k*2.216,y+.593,h+.124,1.589,1.1,.186)
    sign(b,'ivory','READING',-.021,10.513,1.917,1.237,0,.16,.081)
    for j,x in enumerate([-3.2,-.66,1.88,4.42]):
        z=11.455
        b.box(('plaster','maple','teal','lapis')[j],x,16.23,z+.29,1.389,.042,6.42)
        for k,ch in enumerate(('READ','BOOK','IDEA','OPEN')[j]):
            sign(b,'bright',ch,x,16.191,z+2.09-k*1.264,.841,0,.028)
        for u in (-.622,.622):
            b.post('steel',x+u,16.23,z+3.311,17.21,.012,6)
    for k in range(2):
        for y in (3.16,8.125,13.68):
            s.lamp((-1.53+k*4.91,y,16.45),489.,3.86,4.12,(1.,.899,.771))
    s.lamp((-6.43,4.91,7.61),751.,5.62,4.26,(1.,.846,.638),(.831,.371,-.706))
    s.lamp((.23,16.07,10.415),1153.,6.92,2.49,(1.,.797,.584),(0,-1,-.6))
    s.flush('大台阶与回廊 | Atrium')


def library_lobby(s):
    b=s.b
    z=4.2
    s.floor(-10.32,18.114,11.43,35.36,z,'terrazzo',tile=1.17)
    s.ceiling(-10.32,21.94,11.43,35.54,z+4.36,step=1.782)
    for x in (-6.162,7.477):
        for y in (22.68,30.31):
            b.post('paint',x,y,z,z+4.39,.367,22)
    s.wall((-10.11,18.51),(-10.11,35.19),z,z+4.39,'maple',segments=.91)
    s.wall((11.25,35.19),(11.25,18.51),z,z+4.39,'maple',segments=.91)
    b.box('oak',-.935,25.281,z+.577,9.01,1.477,1.141)
    b.box('honey',-.933,25.028,z+1.181,9.16,1.668,.102)
    b.box('goldLed',-.93,24.529,z+.189,8.918,.041,.032)
    sign(b,'bright','WELCOME',-.943,24.52,z+.5,.398,0,.029,.091)
    for x in [-4.065,-.743,2.636]:
        F.chair(s,x,26.566,z,pi,mat='ink',kind='office')
        display(b,(x,25.39,z+1.239),.613,pi,details=True)
        F.plant(s,x+.653,24.647,z+1.24,.374)
    b.box('oak',-.911,28.281,z+2.02,9.201,.197,4.092)
    sign(b,'bright','西 湖 大 学 图 书 馆',-.821,28.161,z+2.082,.427,0,.014,.093)
    sign(b,'stained','WESTLAKE UNIVERSITY LIBRARY',-.801,28.162,z+1.56,.192,0,.014,.064)
    bookcase(s,(6.09,23.44),(10.07,23.44),z,2.573,4,density=.524,seed=79)
    b.box('ink',6.337,22.06,z+.019,1.28,.572,.038)
    b.box('lapis',6.337,22.06,z+1.218,1.29,.088,2.394)
    for k,(label,size,h) in enumerate([('读 书 季',.217,1.76),('BOOK',.296,1.31),('FAIR',.307,1.016)]):
        sign(b,'bright',label,6.327,22.011,z+h,size,0,.012)
    for j in range(19):
        a=TAU*j/19
        b.tube('bright',(6.28+.336*cos(a),22.006,z+.463+.24*sin(a)),
               (6.28+.336*cos(3*a),22.006,z+.463+.24*sin(3*a)),.008,4)
    for x,y,h in [(-6.052,22.211,1.594),(9.01,28.08,1.521),(3.29,32.44,1.796)]:
        F.plant(s,x,y,z,h)
    s.glass((-10.09,32.68),(3.608,32.68),z,z+4.318,mat='clear',bars=(z+2.75,))
    s.glass((6.813,32.68),(11.28,32.68),z,z+4.318,mat='clear',bars=(z+2.75,))
    s.glass((3.618,32.68),(6.816,32.68),z+2.753,z+4.318,mat='clear')
    for x in [3.7,6.571]:
        b.box('oak',x,32.794,z+1.345,.121,.238,2.71)
    s.wash(-7.24,18.47,10.26,33.36,7.887,5.,5.,.647,(1.,.824,.686))
    s.flush('读者服务 | Library lobby')


def library_reading(s):
    b=s.b
    z=4.2
    top=z+3.45
    s.floor(-8.36,35.36,13.53,80.04,z,'carpet',tile=None)
    s.floor(13.53,55.41,41.39,80.04,z,'carpet',tile=None)
    for x in np.arange(-8.,38.,3.1):
        y0=35.47 if x<13.53 else 55.52
        b.box('sand',x,(y0+79.9)/2,z+.001,.068,79.9-y0,.002)
    for y in np.arange(36.,79.4,1.1):
        start=-8.01+s.rng.random()*6.9
        b.box('technical',start,y,z+.00075,3.941,.022,.0015)
    s.ceiling(-8.4,35.05,13.55,80.04,top,'paint',step=2.773)
    s.ceiling(13.55,55.41,41.4,80.04,top,'paint',step=2.713)
    for x in [-3.14,2.22,7.776,12.02]:
        for y in np.arange(37.71,76.8,6.29):
            b.box('edging',x,y,top-.021,.126,6.32,.047)
            b.box('led',x,y,top-.05,.081,6.18,.019)
    for y in [67.314,72.1,77.54]:
        b.box('edging',25.41,y,top-.021,.126+24.5,.122,.047)
        b.box('led',25.41,y,top-.05,24.53,.086,.019)
    s.blinds((-8.17,32.679),(-8.17,79.66),z+.08,top,1.743,mat='clear')
    s.blinds((-8.17,79.72),(41.189,79.72),z+.08,top,1.732,mat='clear')
    s.wall((13.32,55.4),(13.32,32.62),z,top,'maple',segments=.9)
    s.wall((41.03,55.41),(13.32,55.41),z,top,'ash',segments=.91)
    s.wall((41.03,79.78),(41.03,55.41),z,top,'honey',segments=1.31)
    for y in (38.98,46.57,54.16,61.75,69.34,76.93):
        b.post('paint',-2.156,y,z,top,.341,22)
        b.post('steel',-2.156,y,z,z+.081,.346,22)
        if y>45:
            b.box('ink',-2.149,y-.337,z+1.67,.214,.029,.16)
            sign(b,'ivory',str(int(y/5)),-2.13,y-.356,z+1.622,.086)
        b.post('paint',9.19,y,z,top,.341,22)
    for x in (16.78,24.37,31.96,39.55):
        b.post('paint',x,70.32 if x<30. else 71.84,z,top,.341,22)
    s.terrace(-8.2,34.3,78.44,-1)
    # Rows stop before each corner. Walking aisles are authored around columns.
    for i,x in enumerate([-.166,2.891,5.948,9.005,12.062]):
        for j,y in enumerate([46.421,53.121,59.821]):
            bookcase(s,(x,y+5.317),(x,y),z,2.215,5,density=.927,seed=6*i+j)
            bookcase(s,(x+.317,y),(x+.317,y+5.317),z,2.215,5,density=.891,seed=41+6*i+j)
            b.box('maple',x+.158,y-.024,z+1.12,.73,.079,2.231)
            b.box('cover10',x+.158,y-.071,z+1.478,.346,.018,.172)
            sign(b,'bright',f'Q{10+i*3+j}',x+.158,y-.084,z+1.447,.082)
            b.box('maple',x+.158,y+5.342,z+1.12,.731,.073,2.231)
            if not (i%2):
                F.plant(s,x+.137,y+3.74,z+2.258,.397,variant=i+j)
        s.flush('书架 | Stacks '+str(i+1))
    for i,x in enumerate([2.1,6.49,10.88,15.27,19.66,24.05,28.44]):
        for left in (False,True):
            y=68.85+(.318 if left else 0.)
            p=(x-1.863,y)
            q=(x+1.863,y)
            bookcase(s,*( (q,p) if left else (p,q) ),z,2.24,5,density=.846,seed=59+i+int(left)*21)
        b.box('honey',x-1.88,69.014,z+1.133,.084,.762,2.267)
        b.box('walnut',x,69.014,z+2.27,3.86,.742,.075)
    s.flush('书架 | North stacks')
    for i,y in enumerate([42.8,45.58,48.36,51.14,53.92,56.7,59.48,62.26,65.04,67.82]):
        study_table(b,-7.112,y,z,.87,2.731,.787,'maple','steel',slab=i%2==1)
        for j in (-1,1):
            y1=y+j*.671
            F.chair(s,-6.19,y1,z,pi/2+s.rng.uniform(-.17,.17),mat='felt',kind='office',size=.983)
            stationery(b,-7.095,y1,z+.79,s.rng)
            if i%4==1 and j>0:
                display(b,(-7.333,y1,z+.787),.506,pi/2,'screen',True)
            b.box('technical',-7.321,y1,z+.798,.166,.114,.011)
        if i%3==2:
            F.plant(s,-7.221,y,z+.802,.42,variant=i)
    for x,y,mat,angle in [(3.086,38.2,'felt',0.),(6.45,41.59,'oat',pi/2),
                          (4.18,44.1,'blueSeat',pi),(-5.96,38.036,'moss',-pi/2)]:
        sofa(b,x,y,z,2.931,.908,mat,angle)
        F.plant(s,x+1.565*cos(angle),y+1.565*sin(angle),z,1.131,variant=int(x))
    cafe(b,3.832,41.11,z,1.071,.467)
    bookstack(b,3.81,41.18,z+.475,s.rng)
    for x in (1.71,5.379,9.048,12.717,16.386,20.055,23.724,27.393):
        for y in [74.48,77.13]:
            study_table(b,x,y,z,2.732,1.017,.771,'walnut','chrome')
            for si in (-1,1):
                x1=x+si*.651
                display(b,(x1,y+.086,z+.773),.581,details=s.rng.random()>.4)
                F.chair(s,x1,y-.833,z,angle=s.rng.uniform(-.216,.216),
                        mat='technical',kind='office',size=.933)
                if s.rng.random()<.418:
                    stationery(b,x1-.451,y-.079,z+.775,s.rng)
            if y<76 and x<23:
                b.box('cherry',x,y,top-.464,.631,.04,.642)
                sign(b,'ivory','阅',x,y-.031,top-.618,.342)
                for u in (-.22,.22):
                    b.post('steel',x+u,y,top-.191,top,.008,5)
    for x in np.arange(-6.,41.,6.076):
        F.plant(s,x,78.767,z,1.269,variant=round(x))
        s.lamp((x,79.21,z+1.869),164.,4.011,2.12,(.891,.951,1.),(0,-1,-.51))
    for y in np.arange(37.85,78.,7.046):
        s.lamp((-7.97,y,z+1.997),187.,4.946,2.3,(.851,.94,1.),(1,0,-.471))
    for x in np.arange(-10.,41.,3.13):
        F.plant(s,x,85.13,z-1.26,2.68,variant=int(x))
    for x in np.arange(-6.,40.,9.16):
        b.box('concrete',x,99.4,z-.224,8.713,6.42,8.33)
        for j in range(3):
            b.box('paleBlue',x,96.01,z-3.1+j*2.934,8.34,.377,1.37)
    b.box('honey',34.066,70.35,z+1.417,6.09,.696,2.775)
    b.box('ink',34.04,70.719,z+1.481,5.82,.062,1.846)
    sign(b,'displayWhite','READ  THE  WORLD',34.14,70.766,z+1.528,.354,pi,.004)
    for x in np.arange(31.271,36.94,.213):
        F.plant(s,x,70.413,z+2.743,s.rng.uniform(.24,.56),variant=round(x*10),mat='green')
    s.glass((37.724,79.734),(37.724,74.49),z,top,bars=(z+2.61,))
    s.glass((37.724,71.399),(37.724,63.28),z,top,bars=(z+2.61,))
    s.wash(-6.69,34.05,11.76,77.8,top-.23,4.451,6.31,.46,(1.,.921,.812))
    s.wash(13.73,57.54,39.33,77.76,top-.23,4.826,5.41,.472,(1.,.921,.812))
    s.flush('阅览与自习 | Reading room')


def library(s):
    library_steps(s)
    library_lobby(s)
    library_reading(s)


def make():
    return [
        (Stage(8,'classroom','阶梯教室','Classroom',[
            (4618,-4.728,-3.51,1.731,2.451,-1.27,2.65),
            (4632,-4.647,.261,1.782,8.789,-2.65,1.16),
            (4653,-4.755,4.411,2.096,24.24,-3.57,4.91),
            (4672,-4.586,8.651,2.319,43.82,-4.18,8.19),
            (4695,-3.143,11.812,2.374,91.531,-6.91,14.33),
            (4709,-1.474,12.83,2.21,104.68,-7.97,13.88),
            (4728,.946,12.92,1.995,114.03,-3.52,6.612),
            (4742,2.957,12.5,1.834,122.29,-3.78,1.984),
            (4753,4.199,11.76,1.725,117.119,-1.55,1.38),
            (4767,4.839,10.571,1.685,132.731,-.11,.18)
        ],lens=14.28),classroom),
        (Stage(9,'library-atrium','图书馆大台阶与阅览区','Library',[
            (4768,.112,-5.471,1.926,.11,.48,.33),
            (4783,.196,-2.147,2.131,1.21,.92,.45),
            (4804,.517,2.851,2.206,3.91,1.861,-1.85),
            (4818,1.171,5.566,2.483,15.67,1.912,-5.53),
            (4834,2.67,7.16,2.831,24.61,.14,-10.631),
            (4851,4.444,8.68,3.135,16.52,1.41,-11.414),
            (4865,5.279,10.79,3.592,4.277,2.243,-5.336),
            (4886,5.312,14.37,4.897,-2.974,3.216,1.875),
            (4906,5.308,18.04,5.63,-1.839,-.57,2.781),
            (4921,5.041,20.871,5.748,-6.778,-.96,3.085),
            (4935,4.635,22.552,5.675,-17.55,-1.516,5.771),
            (4952,4.517,25.801,5.594,-3.463,-2.351,.075),
            (4971,5.1,29.214,5.552,8.34,-1.597,-4.36),
            (4987,5.072,32.871,5.708,-9.278,-1.542,4.441),
            (5005,3.311,36.874,5.65,-34.518,-2.571,8.131),
            (5022,.044,39.781,5.699,-38.781,-1.316,12.019),
            (5042,-3.469,43.547,5.647,-16.47,-1.043,-3.64),
            (5060,-4.159,47.646,5.639,.82,-2.219,-12.571),
            (5079,-3.721,52.118,5.784,5.362,-2.107,-10.641),
            (5098,-3.56,57.638,5.991,-.484,-3.315,-5.562),
            (5114,-3.714,62.632,6.192,-1.293,-3.45,-2.074),
            (5132,-3.773,67.029,6.084,7.132,-2.441,-8.853),
            (5149,-3.039,70.926,5.833,41.519,-2.337,-15.27),
            (5163,-1.032,72.115,5.644,69.81,-2.981,-19.26),
            (5181,2.586,72.431,5.624,86.641,-3.033,-13.02),
            (5203,7.949,72.381,5.782,85.772,-3.671,-6.78),
            (5219,12.291,72.338,5.729,89.411,-.367,-1.55),
            (5237,16.953,72.906,5.603,94.139,-1.673,1.53),
            (5257,22.21,72.52,5.624,100.88,-2.417,3.835),
            (5274,26.981,71.19,5.688,103.849,-1.38,4.16),
            (5290,30.285,71.71,5.829,86.874,-.88,-1.019),
            (5306,32.572,72.998,6.091,76.46,-3.647,-3.434),
            (5320,35.035,73.243,5.879,91.883,-3.934,2.694),
            (5329,36.881,73.068,5.829,92.441,-2.436,2.604)
        ],lens=13.143,smooth=2.67),library)
    ]
