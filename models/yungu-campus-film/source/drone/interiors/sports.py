"""Studio sports interiors. A continuous run from table tennis to the pool."""
from math import sin,cos,pi,atan2,hypot
from random import Random

import numpy as np
from shapely import box

from meshkit import Batch,TAU
from facade import Elevation
from lettering import sign
from .stage import Stage,garden_tree
from .furniture import F
from .gallery import open_grid


def ping_pong(b,x,y,z=0.,angle=0.):
    def transform(u,v,h):
        return (x+u*cos(angle)-v*sin(angle),y+u*sin(angle)+v*cos(angle),z+h)
    def block(mat,u,v,h,w,d,thick):
        b.box(mat,*transform(u,v,h),w,d,thick,angle)
    block('technical',0,0,.697,1.526,2.74,.094)
    block('lapis',0,0,.748,1.524,2.74,.026)
    for side in (-1,1):
        block('bright',side*.746,0,.763,.018,2.717,.004)
        block('bright',0,side*1.352,.764,1.487,.018,.006)
        block('ink',side*.833,0,.813,.024,.031,.218)
        for side2 in (-1,1):
            u,v=side*.551,side2*.948
            block('ink',u,v,.387,.068,.068,.573)
            block('scarlet',u,v,.115,.108,.144,.103)
            b.tube('rubber',transform(u-.047,v,.067),transform(u+.047,v,.067),.058,10)
            b.tube('steel',transform(u,v,.271),transform(u*.68,0,.681),.028,6)
    block('paint',0,0,.763,.007,2.71,.004)
    block('paint',0,0,.916,1.768,.013,.01)
    for j in range(11):
        block('technical',0,0,.769+j*.0131,1.642,.003,.004)
    for u in np.arange(-.827,.835,.019):
        block('technical',u,0,.844,.003,.003,.147)
    block('oak',.463,-1.067,.779,.045,.294,.021)
    b.ellipsoid('scarlet',transform(.463,-.994,.801),(.085,.099,.014),13,5,angle)
    b.ellipsoid('bright',transform(.181,-1.227,.79),(.021,.021,.021),8,5)


def bench(b,x,y,z,length=2.3,angle=0.):
    b.box('maple',x,y,z+.444,length,.471,.072,angle)
    for t in (-.397*length,.397*length):
        b.box('ink',x+cos(angle)*t,y+sin(angle)*t,z+.213,.093,.419,.435,angle)
        b.box('steel',x+cos(angle)*t,y+sin(angle)*t,z+.026,.164,.524,.041,angle)


def exercise_machine(s,x,y,z,angle,choice):
    """Shared geometry for the dark silhouettes of three equipment families."""
    def make(b):
        steel='technical'
        def line(a,c,r=.027,key=None):
            b.tube(key or steel,a,c,r,7)
        def wheel(cx,cy,z,r,w,colour):
            b.tube(colour,(cx-w/2,cy,z),(cx+w/2,cy,z),r,17)
        for side in (-1,1):
            b.box('ink',side*.383,0,.089,.068,1.611,.121)
            for v in [-.711,.716]:
                b.box('rubber',side*.383,v,.034,.126,.147,.069)
        if choice==0:
            b.box('mat',0,0,.192,.769,1.941,.139)
            b.box('rubber',0,-.141,.267,.672,1.723,.018)
            for side in (-1,1):
                x=side*.416
                line((x,.612,.213),(x,.394,1.314),.048)
                line((x,.434,1.054),(x,-.227,.927),.035,'ink')
                b.box('edging',x,-.09,.257,.067,1.673,.061)
            b.box('ink',0,.407,1.271,.983,.264,.151)
            b.box('mat',0,.431,1.484,.466,.077,.267)
            b.box('screen',0,.387,1.484,.428,.012,.231)
            b.box('scarlet',0,.252,1.24,.117,.035,.036)
        elif choice==1:
            line((-.429,-.61,.154),(.429,-.61,.154),.042)
            line((-.429,.614,.154),(.429,.614,.154),.042)
            line((0,-.603,.189),(0,.606,.204),.092,'ink')
            wheel(0,.409,.443,.328,.178,'technical')
            wheel(0,.409,.443,.284,.183,'ink')
            wheel(0,.409,.443,.228,.191,'greySeat')
            line((0,.414,.537),(0,.114,1.367),.065,'ink')
            line((0,-.239,.144),(0,-.379,1.),.059,'chrome')
            b.ellipsoid('ink',(0,-.381,.992),(.152,.169,.074),12,6)
            b.box('ink',0,.172,1.411,.381,.199,.092)
            b.box('pixel',0,.061,1.433,.152,.019,.052)
            for side in [-1,1]:
                line((.113*side,.408,.493),(.219*side,-.581,.176),.029)
                line((.28*side,-.194,1.042),(.233*side,.334,1.319),.035,'rubber')
                line((.241*side,.277,1.289),(0,.225,1.223),.035)
                b.box('rubber',side*.221,-.226,.291,.168,.301,.041)
        else:
            for side in (-1,1):
                x=side*.371
                for v in (-.45,.615):
                    b.box('ink',x,v,1.21,.069,.079,2.362)
                    for h in np.arange(.36,2.168,.089):
                        b.box('steel',x,v-.041,h,.019,.012,.019)
                b.box('ink',x,.08,2.364,.081,1.229,.056)
            b.box('steel',0,.613,1.19,.841,.136,2.281)
            b.box('ink',0,.529,1.184,.694,.091,2.105)
            b.box('technical',0,-.449,2.334,.799,.073,.093)
            for h in np.arange(.171,1.212,.063):
                b.box('mat',0,.375,h,.476,.211,.056)
                b.box('ivory',.164,.264,h,.045,.013,.026)
            b.box('rubber',0,-.421,.499,.417,.591,.151)
            b.box('ink',0,-.394,.309,.148,.578,.253)
            line((-.618,-.462,1.685),(.618,-.462,1.685),.024,'chrome')
            for side in (-1,1):
                for j in range(3):
                    wheel(side*(.45+.068*j),-.462,1.685,.184,.052,'ink')
    mesh=F.get(f'Fitness · {choice}',make)
    s.place(mesh,'Fitness equipment',(x,y,z),angle)


def stair_room(s):
    b=s.b
    s.floor(-7.01,-9.,8.04,10.894,key='softRed',tile=None)
    s.ceiling(-7.019,-9.11,8.041,10.962,4.81,'paint',step=2.387)
    s.wall((-6.834,-8.842),(-6.834,10.81),0,4.82,'ash',segments=1.174)
    s.wall((7.931,10.81),(7.931,-9.),0,4.82,'paint',segments=None)
    s.wall((-4.353,10.81),(7.982,10.81),0,4.82,'plaster',segments=None)
    s.wall((-6.823,10.81),(-4.35,10.81),3.74,4.82,'paint',segments=None)
    b.block('paint',-4.379,7.882,-4.127,11.159,.01,1.62)
    for j in range(7):
        h=(j+1)*.17
        y=8.133+j*.373
        b.box('terrazzo',-5.571,y,h*.5,2.381,.374,h)
        b.box('edging',-5.571,y-.178,h+.002,2.361,.031,.007)
    b.box('terrazzo',-5.61,10.996,.602,2.348,1.154,1.184)
    b.box('paint',-5.576,10.813,3.787,2.54,.238,.126)
    for x in [-5.16,-2.311,.423,3.598,6.164]:
        for y in [-4.83,.721,6.216]:
            b.box('led',x,y,4.744,.141,4.685,.059)
            if x<0:
                b.box('steel',x+.514,y,4.781,.368,.651,.041)
                for d in range(7):
                    b.box('paint',x+.38+d*.046,y,4.756,.026,.61,.031)
    for x in (-2.04,3.957):
        for y in (-2.039,4.211):
            ping_pong(b,x,y)
        bench(b,x,10.36,0.,2.342)
    for x in (-4.41,.44,6.628):
        for y in [-2.216,.831,3.932,6.998]:
            b.box('darkBlue',x,y,.434,.034,2.76,.741)
            b.box('chrome',x,y,.818,.047,2.768,.021)
            for yy in (-1.356,1.356):
                b.post('steel',x,y+yy,0,.828,.021,7)
                b.box('ink',x,y+yy,.027,.414,.052,.052)
            sign(b,'bright','WESTLAKE',x-.021,y,.372,.134,-pi/2,.004)
    s.wash(-6.57,-7.753,7.46,10.871,4.441,5.119,6.14,.923,(1.,.823,.761))
    s.flush('乒乓与楼梯 | Table tennis')


def gym(s):
    b=s.b
    z=1.19
    h=6.712
    s.floor(-8.1,10.901,16.02,34.061,z,'rubber',tile=None)
    b.block('terrazzo',3.917,11.111,15.984,33.99,z,z+.017)
    for x in np.arange(-7.751,3.87,.991):
        b.box('technical',x,22.106,z+.003,.007,22.16,.006)
    for y in np.arange(11.113,34.,.99):
        b.box('technical',-2.,y,z+.003,11.321,.009,.006)
    open_grid(s,-8.19,10.957,16.112,34.226,h,'ceilingBlack','technical',3.611)
    s.wall((-7.96,10.86),(-7.96,34.19),z,h,'technical',segments=2.121)
    s.wall((-7.96,33.987),(16.,33.987),z,h,'brick',segments=None)
    s.wall((15.719,28.881),(15.719,11.07),z,h,'paint',segments=1.125)
    s.wall((15.719,34.067),(15.719,31.812),z,h,'brick',segments=None)
    s.wall((15.719,31.812),(15.719,28.881),z+2.62,h,'brick',segments=None)
    s.wall((15.716,11.13),(-4.114,11.13),z,h,'pebble',segments=1.32)
    for x in np.arange(-7.181,15.,3.312):
        for y in np.arange(12.24,33.93,5.253):
            b.box('ink',x,y,h-.809,.177,4.615,.132)
            b.box('cold',x,y,h-.882,.124,4.506,.023)
    for x in [-2.127,5.231,12.589]:
        for y in [13.991,22.132,32.821]:
            b.box('technical' if x<0 else 'paint',x,y,(h+z)/2,.804,.804,h-z)
            b.box('ink',x,y,z+.075,.836,.838,.169)
            b.box('orange',x,y,z+2.73,.826,.826,.07)
    for j,x in enumerate([-6.87,-4.78,-2.689,-.598,1.493,3.584,5.675,7.766,9.857,11.948,14.039]):
        exercise_machine(s,x,32.082,z+.019,0,0 if x<3 else 1)
        if j not in (1,2,9):
            exercise_machine(s,x,12.672,z+.018,pi,2)
    for y in [17.47,20.891,24.121,27.351]:
        for x in [1.176,2.7,7.142,9.051,10.96]:
            if y>24.712 and x>4.:
                continue
            exercise_machine(s,x,y,z+.019,-pi/2,int(round(y+x))%3)
    for y in [15.52,19.444,23.368,27.292]:
        exercise_machine(s,-6.84,y,z+.019,-pi/2,2)
        b.box('mat',-7.43,y,z+.311,.923,3.337,.578)
        for j in range(8):
            yy=y-1.498+j*.414
            for x in [-7.54,-7.224]:
                b.tube('chrome',(x,yy-.14,z+.697),(x,yy+.14,z+.697),.023,7)
                for side in (-1,1):
                    b.tube('ink',(x,yy+side*.077,z+.697),(x,yy+side*.138,z+.697),.094,9)
    for x,y in [(-3.34,16.83),(-3.34,23.16),(-3.34,26.811)]:
        b.box('ink',x,y,z+.414,1.23,.356,.117)
        for k in (-.397,.397):
            b.box('steel',x+k,y,z+.21,.084,.344,.441)
    # Repeated mirror wall with narrow metal joints.
    for i in range(9):
        b.box('chrome',-7.791,12.29+2.409*i,z+1.706,.068,2.397,3.15)
    for y in (14.41,18.07,21.73,25.39):
        b.box('steelBlue',15.591,y,z+1.669,.066,3.61,2.69)
        b.box('glass',15.544,y,z+1.669,.016,3.601,2.69)
    b.block('orange',13.724,28.211,15.817,32.111,z+.017,z+.031)
    for y in [28.946,31.747]:
        b.box('orange',15.672,y,z+1.394,.39,.432,2.809)
        b.box('steel',15.069,y,z+.524,.51,.49,1.047)
    s.wash(-7.652,11.421,15.416,33.412,h-1.124,4.,5.,.92,(.922,.957,1.))
    s.flush('器械与镜墙 | Recreation room')


def lobby(s):
    b=s.b
    z=1.19
    s.floor(15.64,22.9,36.16,37.44,z,'polished',tile=1.226)
    s.ceiling(15.67,22.84,36.21,37.641,4.944,'paint',step=1.935)
    s.wall((15.619,32.146),(23.717,32.146),z,4.952,'paint',segments=None)
    s.wall((23.813,28.734),(15.73,28.734),z,4.952,'brick',segments=None)
    s.wall((36.12,22.99),(15.733,22.99),z,4.952,'paint',segments=None)
    s.wall((36.12,37.313),(36.12,22.99),z,4.952,'paint',segments=1.17)
    for x in (21.722,23.382):
        for y in [28.792,32.096]:
            b.box('brick',x,y,3.047,.277,.873,3.767)
        b.box('brick',x,30.464,4.271,.273,3.291,1.404)
        b.box('exit',x-.15,30.464,3.981,.043,.51,.188)
    for x in np.arange(24.05,35.89,1.863):
        b.box('technical',x,30.27,4.747,1.812,13.71,.283)
        b.box('led',x+.273,30.27,4.583,.064,13.43,.037)
    for x0,x1 in [(15.81,28.034),(30.777,36.164)]:
        s.wall((x0,37.317),(x1,37.317),z,5.06,'brick',segments=None)
        s.wall((x0,36.039),(x1,36.039),z,4.642,'brick',segments=None)
    s.wall((28.034,36.039),(30.777,36.039),z+2.711,4.645,'brick',segments=None)
    for v in (-1,1):
        x=29.391+v*1.351
        b.box('darkBlue',x,36.693,z+1.321,.073,1.417,2.663)
        b.box('ink',x-v*.074,35.497,z+1.305,.069,1.235,2.653)
        for u in [2.67,3.824]:
            b.box('steel',29.391+u*v,34.662,z+.53,.287,1.252,1.044)
            b.box('steelBlue',29.391+u*v,34.661,z+1.107,.163,.773,.122)
        F.plant(s,x+v*3.737,35.4,z,1.47,variant=int(x))
    s.wash(15.81,24.13,35.96,36.744,4.444,4.18,5.93,.673,(1.,.859,.744))
    s.flush('更衣前厅 | Passage')


def truss(b,p,q,z,h,n,mat='paint'):
    x0,y0=p
    x1,y1=q
    for v in (0,h):
        b.tube(mat,(x0,y0,z+v),(x1,y1,z+v),.095,7)
    for i in range(n):
        a=i/n
        c=(i+1)/n
        p0=(x0+(x1-x0)*a,y0+(y1-y0)*a,z+h*(i%2))
        p1=(x0+(x1-x0)*c,y0+(y1-y0)*c,z+h*(1-i%2))
        b.tube(mat,p0,p1,.057,6)


def natatorium(s):
    b=s.b
    z=1.19
    water=z-.166
    top=9.88
    s.floor(-2.,37.467,1.6,62.49,z,'padBlue',tile=None)
    s.floor(26.6,37.467,34.81,62.49,z,'padBlue',tile=None)
    s.floor(1.6,37.467,26.6,41.88,z,'padBlue',tile=None)
    s.floor(1.6,56.88,26.6,62.49,z,'padBlue',tile=None)
    b.block('ripple',1.59,41.867,26.609,56.894,water-1.941,water-1.894)
    b.block('poolTile',1.39,41.661,26.822,41.88,water-1.961,z)
    b.block('poolTile',1.39,56.88,26.822,57.101,water-1.961,z)
    for x in (1.5,26.697):
        b.box('poolTile',x,49.38,water-.847,.213,15.086,2.063)
    b.face('water',[(1.584,41.875,water),(26.611,41.875,water),(26.611,56.892,water),(1.584,56.892,water)])
    for side,y in ((-1,41.86),(1,56.899)):
        b.box('paint',14.173,y+side*.432,z+.006,26.831,.873,.02)
        for i in range(319):
            b.box('dove',1.13+i*.082,y+side*.636,z+.022,.018,.389,.011)
        for x in (4.04,19.411):
            for off in (-.33,.33):
                b.post('chrome',x+off,y+side*.48,z+.02,z+.887,.041,10)
                b.tube('chrome',(x+off,y+side*.48,z+.84),(x+off,y-side*.19,z+.84),.044,10)
                b.post('chrome',x+off,y-side*.19,z-.922,z+.887,.04,10)
        x=9.583 if side<0 else 21.637
        yy=y+side*1.746
        for j in range(8):
            b.box('brightBlue',x+side*.116*j,yy,z+.264*j+.142,.317,1.141,.153)
        for v in (-.531,.531):
            for u in (-.511,.543):
                b.tube('lapis',(x+u,yy+v,z),(x+side*.83+u*.633,yy+v*.751,z+2.429),.064,6)
        b.box('lapis',x+side*.83,yy,z+2.246,.826,1.119,.128)
        b.box('lapis',x+side*.83,yy+side*.481,z+2.668,.83,.163,.796)
    for lane in range(6):
        y=43.13+lane*2.5
        b.box('signBlue',14.1,y,water-1.87,23.112,.221,.03)
        for x in [2.643,25.557]:
            b.box('signBlue',x,y,water-1.87,.216,1.04,.031)
        b.box('ivory',26.986,y,z+.237,.766,.694,.464)
        b.box('steelBlue',26.896,y,z+.5,.771,.674,.089)
    for i in range(1,6):
        y=41.88+2.5*i
        for j in range(202):
            x=1.631+.1233*j
            mat=('scarlet' if (j<38 or j>163) else ('lapis' if i%2==0 else 'yellow'))
            b.tube('ivory' if j%7 in (0,1) else mat,(x,y,water+.022),(x+.1,y,water+.022),.06,7)
    s.wall((-1.904,37.395),(28.031,37.395),z,top,'paint',segments=None)
    s.wall((28.031,37.395),(30.852,37.395),z+2.743,top,'bright',segments=None)
    s.wall((30.84,37.395),(34.733,37.395),z,top,'paint')
    s.wall((-1.846,37.23),(-1.846,62.363),z,top,'shell',segments=1.536)
    s.wall((-1.904,62.32),(34.79,62.32),z,top,'paint',segments=1.382)
    s.wall((34.78,62.349),(34.78,37.21),z,top,'paint',segments=1.294)
    # Daylight-facing glazing is kept clear of the adjacent fictional studio.
    s.glass((-1.681,37.592),(26.283,37.592),z+.484,top-.962,spacing=1.752,
            frame='dove',mat='shadeWindow',bars=(z+1.52,z+3.25,z+5.412),depth=.224)
    for u in np.linspace(-1.681,26.283,9):
        b.box('bright',u,37.751,(top+z)/2,.224,.322,top-z)
    for u in (28.037,30.828):
        b.box('lapis',u,38.711,z+1.432,.129,2.834,2.884)
        for i in range(21):
            b.box('steelBlue',u+(.069 if u<29 else -.069),38.711,z+.09+i*.131,.017,2.824,.016)
    b.box('bright',29.426,38.684,z+2.811,2.869,2.844,.179)
    b.box('led',29.426,38.684,z+2.711,.642,.638,.037)
    for x in np.arange(-1.79,34.33,3.401):
        b.box('paint',x,49.71,top-.17,.221,25.449,.341)
        truss(b,(x,37.62),(x,62.21),top-1.59,1.149,15,'paint')
        b.box('cold',x,49.63,top-1.77,.096,16.741,.083)
    s.ceiling(-2.,37.141,34.82,62.67,top,'ceiling',step=0)
    for y in [45.61,53.1]:
        for x in [1.511,8.317,15.112,21.934,28.717]:
            s.lamp((x,y,top-1.951),331.,4.237,6.44,(.752,.931,1.))
    for x in [1.132,6.571,12.01,17.449,22.888]:
        s.lamp((x,37.811,z+3.163),485.,3.98,5.811,(.723,.889,1.),(.064,1.,-.412))
    s.lamp((29.28,39.481,z+3.4),541.,2.716,2.761,(.648,.89,1.),(0,-1,-.59))
    for y in [42.215,48.535,54.855]:
        s.glass((-1.688,y-2.883),(-1.688,y+2.883),z+4.211,top-1.14,
                mat='shadeWindow',frame='steel',spacing=1.46,bars=(z+5.783,))
    for y in [43.29,49.45,55.61]:
        b.box('steelBlue',34.596,y,z+1.497,.119,5.923,2.605)
        for k in range(5):
            b.box('bright',34.514,y-2.91+1.467*k,z+1.49,.091,.06,2.69)
    s.flush('水道与桁架 | Pool')


def sports_chain(s):
    stair_room(s)
    gym(s)
    lobby(s)
    natatorium(s)


def hoop(b,side):
    y=12.79*side
    b.box('clear',0,y,3.481,1.819,.025,1.068)
    for w,h,z in [(1.818,1.062,3.48),(.586,.45,3.288)]:
        for k in [-1,1]:
            b.box('bright',k*w*.5,y-side*.021,z,.038,.019,h)
            b.box('bright',0,y-side*.021,z+h*.5*k,w+.03,.019,.038)
    b.box('lapis',0,y,2.931,1.874,.135,.114)
    b.box('scarlet',0,y-.081*side,3.028,.17,.171,.084)
    cy=y-.388*side
    b.annulus('orange',(0,cy),.224,.245,3.034,3.057,n=36)
    # Two counter-wound helical families form the net.
    for j in range(12):
        for slope in (-1,1):
            def node(i):
                radius=.23-.0137*i
                a=pi*(j/6+i*slope/12)
                return radius*cos(a),cy+radius*sin(a),3.038-i*.063
            for k in range(6):
                b.tube('bright',node(k),node(k+1),.0042,4,cap=False)
    b.box('darkBlue',0,16.32*side,.334,1.392,2.22,.606)
    b.box('lapis',0,15.363*side,1.044,1.391,.472,2.051)
    b.box('darkBlue',0,15.087*side,1.038,1.301,.092,1.947)
    b.box('paint',0,15.642*side,2.404,.27,.214,1.889)
    b.box('paint',0,14.167*side,3.339,.199,2.721,.156)
    for k in [-1,1]:
        b.box('ink',.568*k,16.32*side,.113,.08,2.238,.171)
        b.tube('bright',(0,15.622*side,3.348),(.463*k,17.118*side,.562),.069,8)
        b.tube('bright',(.483*k,15.351*side,2.067),(.511*k,12.851*side,3.352),.047,8)
        b.tube('dove',(.51*k,15.572*side,.551),(.324*k,14.169*side,3.271),.064,8)
        b.box('paint',.571*k,12.86*side,3.433,.065,.097,.803)


def bleachers(s,hand):
    b=s.b
    def seat(colour):
        def build(b):
            b.box('ink',0,0,.189,.181,.284,.327)
            b.box('ink',0,.02,.03,.419,.188,.056)
            # A formed stadium shell with a folded back and raised side edges.
            profile=[(.196,.358),(.22,.414),(.183,.446),(-.012,.419),(-.162,.431),
                     (-.206,.49),(-.236,.638),(-.256,.741),(-.291,.754),(-.309,.708),
                     (-.253,.468),(-.231,.401),(-.169,.366)]
            us=[-.237,-.223,-.168,-.061,.061,.168,.223,.237]
            for j,(y,z) in enumerate(profile):
                y1,z1=profile[(j+1)%len(profile)]
                def form(x,v,h):
                    return (x,v+x*x*.763,h+x*x*.409)
                for u,v in zip(us,us[1:]):
                    b.face(colour,[form(u,y,z),form(v,y,z),form(v,y1,z1),form(u,y1,z1)],True)
            for u in us[::len(us)-1]:
                b.face(colour,[form(u,y,z) for y,z in profile])
        return F.get('Stadium seat · '+colour,build)
    n=10
    for j in range(n):
        z=.347*(j+1)
        x=hand*(11.873+j*.816)
        b.box('mat',x,0,z*.5,.817,32.993,z)
        b.box('technical',x,0,z-.038,.818,33.,.086)
        b.box('edging',x-.395*hand,0,z,.038,33.,.021)
        for start in [-14.18,-7.234,0.,7.234,14.18]:
            b.box('greySeat',x,start,z+.018,.819,1.24,.021)
            b.box('edging',x+.214*hand,start,z+.104,.391,1.253,.181)
            b.box('bright',x+.045*hand,start,z+.196,.04,1.22,.011)
        for i in range(60):
            y=(i-29.5)*.548
            if min(abs(abs(y)-v) for v in (0.,7.234,14.18))<.875:
                continue
            colour='scarlet' if (hand>0 and abs(y)<6.374) else 'yellow'
            s.place(seat(colour),'Folding seat',(x+.027*hand,y,z+.016),hand*pi/2)
    for end in (-16.491,16.491):
        for x in np.arange(11.598,19.629,.819):
            h=.347*int((x-11.463)/.816+1)
            b.box('steel',x*hand,end,h+.391,.061,.069,1.212)
        for z in (.437,1.051):
            b.tube('steel',(11.511*hand,end,z+.25),(19.676*hand,end,z+3.724),.044,9)
    s.flush('伸缩看台 | Stands')


def arena(s):
    b=s.b
    top=14.3
    s.floor(-20.612,-22.734,20.612,22.734,0.,'gymFloor',None)
    for side in [-1,1]:
        y=22.538*side
        s.wall((-20.444*side,y),(20.444*side,y),0.,top,'shell',segments=1.214)
        b.box('greySeat',0,y-.141*side,1.731,40.681,.41,3.572)
        b.box('ash',0,y-.138*side,8.553,22.21,.311,10.032)
        b.box('ink',0,y-.35*side,7.029,6.651,.203,3.84)
        b.box('backdrop',0,y-.458*side,7.029,6.318,.021,3.49)
        for hand in (-1,1):
            b.box('brick',13.824*hand,y-.239*side,7.113,5.42,.63,14.272)
            b.box('shadeWindow',13.824*hand,y-.567*side,1.487,3.174,.051,2.974)
            for k in range(5):
                b.box('steel',13.824*hand+(k-2)*.792,y-.643*side,1.51,.069,.156,3.055)
            b.box('edging',13.824*hand,y-.64*side,2.441,3.169,.114,.077)
            b.box('exit',13.824*hand,y-.651*side,3.158,.465,.167,.183)
            s.lamp((13.824*hand,y-side*.89,1.861),407.,2.781,2.413,(.674,.845,1.),(0,-side,-.376))
        for row in range(10):
            for j in range(35):
                b.box('honey',.566*(j-17),y-side*.447,.343+row*.282,.542,.157,.222)
        s.wall((20.417*side,-22.733),(20.417*side,22.733),0.,top,'plaster',segments=2.227)
        # Free throws, restricted areas, centre and three point circles.
        b.box('paint',0,side*14,.0064,15.034,.048,.009)
        b.box('paint',side*7.5,0,.0068,.048,28,.009)
        b.box('bright',0,side*8.2,.006,4.944,.047,.008)
        for u in (-1,1):
            b.box('paint',u*2.45,side*11.106,.007,.048,5.814,.009)
            b.box('paint',u*6.6,side*12.51,.007,.048,2.983,.009)
            for t in range(4):
                b.box('paint',u*2.535,side*(9.07+t*.934),.0068,.171,.043,.009)
        b.annulus('paint',(0,side*8.2),1.765,1.815,.002,.009,n=64)
        start=.211 if side<0 else pi+.211
        b.annulus('paint',(0,side*12.42),6.727,6.775,.002,.01,start,start+pi-.422,n=64)
        hoop(b,side)
    b.annulus('paint',(0,0),1.777,1.826,.002,.008,n=72)
    b.box('paint',0,0,.007,14.991,.052,.009)
    for x in (-9.034,9.034):
        for y in [-8.818,-2.798,3.221,9.216]:
            bench(b,x,y,.014,3.778,pi/2)
        b.box('ink',x,.34,1.193,.149,1.083,.791)
        b.post('technical',x,.34,.108,1.143,.039,7)
        for yi in (-.36,.36):
            b.tube('technical',(x,.34,.527),(x+.16,.34+yi,.024),.028,7)
    s.flush('球场 | Markings')
    bleachers(s,1)
    bleachers(s,-1)
    s.ceiling(-20.56,-22.939,20.56,22.937,top,'technical',step=0)
    for x in np.linspace(-19.748,19.748,11):
        truss(b,(x,-22.471),(x,22.471),11.948,1.91,27,'dove')
        for y in np.linspace(-18.861,18.861,10):
            b.post('technical',x,y,11.674,11.989,.036,7)
            b.post('technical',x,y,11.529,11.812,.212,12,.07)
            b.post('led',x,y,11.511,11.54,.191,12)
    for y in np.linspace(-21.687,21.687,11):
        truss(b,(-20.361,y),(20.361,y),12.046,1.711,24,'paint')
    for y in (-19.53,19.53):
        b.box('oak',0,y,11.844,40.84,6.517,.618)
        for x in np.arange(-19.3,20.41,2.126):
            b.box('linear',x,y,11.463,.149,5.214,.16)
    s.wash(-20.32,-22.,20.32,22.,11.231,5.41,5.881,1.062,(1.,.953,.892))
    s.flush('采光顶 | Space frame')


def climbing(s):
    b=s.b
    rng=s.rng
    s.floor(-12.9,-16.2,12.89,15.31,0.,'padBlue',None)
    for x in [-6.163,5.56]:
        for y in (-8.017,2.263):
            b.box('matWhite',x,y,.035,8.262,8.681,.069)
            for k in (-1,1):
                b.box('paint',x+k*3.083,y,.07,.04,8.077,.006)
                b.box('bright',x,y+k*4.03,.07,6.202,.046,.006)
                b.box('paint',x,y+k*2.344,.07,6.202,.049,.006)
                b.box('yellow',x+k*3.399,y,.126,.522,.66,.098)
                b.post('yellow',x+k*3.399,y,.139,1.661,.033,10)
            for dz in np.arange(.848,1.511,.04):
                b.box('soot',x,y,dz,6.778,.018,.006)
            for xx in np.arange(x-3.342,x+3.342,.041):
                b.box('soot',xx,y,1.165,.008,.017,.698)
            b.box('paint',x,y,1.544,6.852,.035,.066)
    top=10.18
    s.wall((-12.719,-16.042),(12.879,-16.042),0.,top,'plaster')
    s.wall((12.706,15.211),(12.706,-16.192),0.,top,'paint',segments=2.33)
    s.wall((12.657,15.204),(12.657,-16.183),0.,3.948,'dove',segments=1.212)
    s.wall((-12.876,15.156),(12.872,15.156),0.,top,'technical',segments=None)
    s.wall((-12.801,-16.06),(-12.801,15.174),4.03,top,'paint')
    s.glass((-12.782,-16.024),(-12.782,15.202),.132,4.081,spacing=1.73,
            frame='edging',bars=(1.268,3.146))
    b.box('pebble',-12.673,-.49,.108,.641,31.21,.214)
    s.terrace(-12.854,-16.828,15.332,-1)
    for y in (-13.122,-6.798,-.474,5.85,12.174):
        b.box('paint',-12.339,y,2.231,.917,1.194,4.464)
        b.box('paint',12.396,y,5.122,.696,.556,10.244)
        b.box('technical',12.012,y,8.091,.157,.854,.706)
        for i in range(10):
            b.box('dove',11.911,y,7.827+i*.059,.055,.801,.026)
        s.lamp((-12.197,y+2.02,2.826),316.,3.811,2.087,(.668,.787,1.),(1.,0,-.35))
    for y in (-11.281,-4.418,1.89,7.231):
        b.box('mat',12.57,y,1.307,.181,2.547,2.682)
        for dy in [-.584,.584]:
            b.box('steelBlue' if y>4 else 'technical',12.457,y+dy,1.34,.077,1.141,2.597)
            b.box('chrome',12.388,y+dy*.37,1.187,.059,.061,.512)
        b.box('exit',12.521,y,2.829,.107,.521,.186)
        bench(b,11.494,y+2.138,.007,1.956,pi/2)
    s.ceiling(-12.975,-16.384,12.934,15.454,top,'oak',step=0)
    for x in np.arange(-12.64,12.66,.319):
        b.box('stained',x,-.521,top-.027,.021,31.81,.059)
    for y in (-13.131,-6.782,-.433,5.916,12.265):
        for u in np.arange(-10.822,12.321,2.399):
            b.post('technical',u,y,top-.076,top,.094,10)
            b.post('led',u,y,top-.091,top-.068,.077,10)
        for x in (-8.413,-.341,7.744):
            b.box('linear',x,y-1.043,top-.166,.153,3.926,.173)
    s.wash(-12.17,-15.4,12.25,14.52,top-.443,5.144,5.18,.83,(.893,.926,1.))
    s.flush('羽毛球场 | Courts')
    # Adjacent triangular planes share every vertex. Holds are generated in
    # their own plane coordinates and protrude along its actual normal.
    grid=[
        [(-12.873,14.631,0.),(-6.412,14.831,0.),(-.336,14.158,0.),(5.681,14.829,0.),(12.851,14.831,0.)],
        [(-12.873,14.631,5.53),(-5.734,13.311,3.923),(.671,13.754,5.72),(6.141,12.663,4.511),(12.851,14.631,5.59)],
        [(-12.873,14.631,10.14),(-7.941,13.883,10.14),(-.972,12.911,10.14),(6.994,12.718,10.14),(12.851,14.631,10.14)]]
    facets=['dove','climbing','yellow','climbing2','paint','climbing','climbing2','pebble',
            'dove','yellow','climbing','paint','yellow','dove','climbing','yellow']
    for r in range(2):
        for c in range(4):
            a,d=grid[r][c:c+2]
            f,e=grid[r+1][c:c+2]
            tris=[(a,d,e),(a,e,f)] if c%2 else [(a,d,f),(d,e,f)]
            for t,corners in enumerate(tris):
                mat=facets[8*r+2*c+t]
                b.face(mat,corners)
                p,q,v=np.asarray(corners)
                normal=np.cross(q-p,v-p)
                size=np.linalg.norm(normal)
                normal/=size
                for start,end in [(p,q),(q,v),(v,p)]:
                    b.tube('edging',start,end,.011,4)
                for _ in range(int(size*3.16)):
                    u0,u1=sorted((rng.random(),rng.random()))
                    base=p*u0+q*(u1-u0)+v*(1.-u1)
                    if base[2]<.42:
                        continue
                    if rng.random()<.629:
                        b.tube('chalkGrey',base-.001*normal,base+.006*normal,.012,5)
                        continue
                    radius=rng.uniform(.052,.111)
                    colour=rng.choice(['scarlet','scarlet','lime','yellow','ink','bright',
                                       'orange','turquoise','scarlet' if c<2 else 'navy'])
                    b.ellipsoid(colour,base+.035*normal,(radius*1.35,radius*.81,radius*.858),
                                9,4,rng.uniform(-.521,.481))
                    b.tube('technical',base+.084*normal,base+normal*(radius*.81+.041),.009,6)
    for u in (-9.447,-5.137,-.227,4.411,9.821):
        b.tube('rope',(u,12.273,.33),(u,12.179,9.668),.009,5)
        b.box('technical',u,12.289,9.73,.198,.623,.341)
    b.box('paleBlue',0.,12.461,.147,25.16,4.419,.287)
    s.flush('攀岩墙 | Faceted wall')


def make():
    return [
        (Stage(12,'recreation-interior','运动场馆与泳池','Recreation Complex',[
            (5661,-3.167,-5.992,1.492,8.93,-4.311,-3.427),
            (5672,-2.693,-3.242,1.713,-4.11,-5.117,7.92),
            (5687,-3.461,.916,1.776,-18.34,-3.431,12.434),
            (5700,-4.978,5.001,1.498,-9.633,-.945,6.163),
            (5711,-5.593,7.93,1.619,-1.791,6.862,3.468),
            (5725,-5.631,10.618,2.766,1.566,3.664,2.475),
            (5738,-5.237,13.879,2.723,14.476,-4.314,-8.31),
            (5752,-4.994,19.281,2.786,38.16,-5.377,-13.73),
            (5767,-4.991,24.946,2.811,55.673,-6.338,-14.427),
            (5780,-3.411,28.734,2.72,73.87,-5.719,-13.112),
            (5795,1.344,29.702,2.67,97.325,-6.164,-8.722),
            (5810,5.257,29.884,2.646,108.662,-3.659,-3.428),
            (5829,9.473,30.04,2.715,103.861,-1.691,6.873),
            (5846,12.777,30.336,2.638,91.365,-2.643,8.862),
            (5860,16.01,30.364,2.641,90.773,-1.155,6.349),
            (5877,20.577,30.38,2.563,90.861,-1.341,12.321),
            (5894,24.548,30.391,2.589,76.141,-3.742,11.223),
            (5908,27.775,30.947,2.447,41.917,-3.843,8.491),
            (5920,29.078,32.462,2.462,7.065,-2.88,3.904),
            (5939,29.364,35.284,2.477,.481,-1.05,1.362),
            (5952,29.391,37.546,2.536,.034,-.367,1.413),
            (5965,29.332,41.119,2.467,-8.141,-2.538,8.735),
            (5983,28.806,48.941,2.373,-28.211,-4.44,14.477),
            (5996,27.056,54.295,2.417,-48.694,-4.79,16.791),
            (6011,23.044,56.505,2.433,-74.377,-3.671,14.036),
            (6028,17.301,56.028,2.211,-93.314,-4.781,7.593),
            (6043,11.817,55.18,2.013,-101.896,-5.919,2.197),
            (6058,6.431,54.074,1.924,-126.165,-6.726,8.422),
            (6071,3.159,50.283,2.154,-164.178,-8.449,17.589)
        ],lens=13.42,smooth=2.92),sports_chain),
        (Stage(13,'arena','篮球场','Basketball Arena',[
            (6072,18.37,-13.15,4.836,-45.361,-12.91,-3.341),
            (6087,17.71,-7.973,5.278,-53.853,-16.185,-6.718),
            (6105,16.63,-1.554,5.393,-61.443,-17.316,-8.044),
            (6122,14.621,4.714,5.449,-74.471,-18.001,-7.037),
            (6142,11.397,11.669,5.294,-95.633,-17.739,-6.524),
            (6158,7.737,16.044,4.896,-112.414,-15.181,-7.549),
            (6175,4.771,18.401,4.261,-130.714,-12.136,-5.748),
            (6192,2.397,18.926,3.962,-152.747,-11.647,-4.838),
            (6204,.151,18.814,3.877,-178.331,-9.827,-1.487),
            (6222,-4.719,16.366,3.791,-196.294,-11.039,4.274),
            (6236,-6.744,11.522,3.104,-199.626,-11.591,7.678),
            (6254,-8.861,4.246,2.596,-193.728,-10.861,7.791),
            (6271,-9.035,-2.819,2.226,-187.713,-6.482,10.874),
            (6291,-8.749,-10.883,2.251,-199.25,-3.527,16.149),
        ],lens=13.976,smooth=3.17),arena),
        (Stage(14,'climbing','羽毛球与攀岩墙','Badminton & Climbing',[
            (6292,-7.365,-14.817,2.186,8.479,-7.361,-7.664),
            (6311,-9.631,-10.213,2.167,10.328,-5.932,-6.337),
            (6331,-10.872,-4.122,2.047,15.612,-4.776,-3.636),
            (6352,-10.742,2.447,1.791,22.244,-1.37,-1.718),
            (6371,-9.514,6.931,1.772,38.298,1.752,-4.621),
            (6390,-6.639,9.854,1.967,63.851,3.269,-12.148),
            (6411,-1.741,10.777,2.243,91.557,.971,-20.107),
            (6432,3.661,9.876,2.268,118.726,-4.758,-18.133),
            (6451,7.642,6.719,2.109,132.488,-6.167,-13.224),
            (6474,9.986,.975,1.774,153.892,-3.199,-4.511)
        ],lens=13.782,smooth=3.19),climbing)
    ]
