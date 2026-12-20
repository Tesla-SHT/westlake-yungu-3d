"""Four open academic galleries, the institute lobby and two working studios."""
from math import sin, cos, pi, tan, atan2, radians
import numpy as np

from meshkit import TAU, Batch
from facade import Elevation
from lettering import sign
from .stage import Stage
from .furniture import F, study_table, cafe, display, stationery


def network(b,p,q,z,key,accent,seed):
    """A non-figurative illustration, original for this production."""
    e=Elevation(b,p,q)
    c=e.length*.5
    for j in range(29):
        a=TAU*j/29
        r=.467+.181*cos(seed+a*3)
        u,v=c+r*sin(a),z+r*cos(a)
        e.line(key,(u,.041,v),(c+.444*cos(a*2),.041,z+.38*sin(a*2)),.008,5)
        b.ellipsoid(accent,e.at(u,.043,v),(.033,.037,.032),7,4)
    for i in range(9):
        a=i*TAU/9
        u,v=c+.54*cos(a),z+.52*sin(a)
        b.ellipsoid(key,e.at(u,.068,v),(.051,.048,.058),7,4)


def open_grid(stage,x0,y0,x1,y1,z,key='paint',accent='pebble',spacing=2.54):
    b=stage.b
    stage.ceiling(x0,y0,x1,y1,z,key,step=None)
    for x in np.arange(x0+.16,x1,.81):
        b.box(key,x,(y0+y1)*.5,z-.112,.058,y1-y0,.184)
    for y in np.arange(y0+.1,y1,spacing):
        b.box(key,(x0+x1)*.5,y,z-.126,x1-x0,.202,.241)
        b.box(accent,(x0+x1)*.5,y+.242,z-.401,x1-x0,.257,.267)
        b.box('edging' if key!='paint' else 'bright',(x0+x1)*.5,y+.242,z-.531,x1-x0,.219,.023)
    for x in np.arange(x0+.54,x1-.01,2.419):
        for offset,r in [(-.123,.074),(.078,.043),(.266,.025)]:
            b.tube(key,(x+offset,y0,z-.33),(x+offset,y1,z-.33),r,8)
        for y in np.arange(y0+.72,y1,2.67):
            b.box(key,x,y,z-.431,.533,.033,.043)
            for d in [-.25,.25]:
                b.post(key,x+d,y,z-.427,z-.04,.011,5)


def gallery(stage,mode):
    b=stage.b
    rng=stage.rng
    accent,english,cn=[
        ('lapis','ENGINEERING','工学院'),
        ('orange','SCIENCE','理学院'),
        ('orange','DISCOVERY','探索'),
        ('teal','LIFE SCIENCES','生命科学学院')][mode]
    L=60.
    h=4.21
    stage.floor(-7.2,-8.,5.85,L,key='polished',tile=1.125)
    open_grid(stage,-7.2,-8.,5.85,L,h,'paint',accent if mode==2 else 'paint')
    stage.wall((-7.16,-8),(-7.16,L),0,h,accent if mode!=2 else 'paint',segments=2.52)
    stage.wall((-7.16,L),(5.8,L),0,h,'plaster')
    for i,y in enumerate(np.arange(-7.4,L-.8,1.59)):
        # Lean the curtain wall out into a continuous horizontal glazing band.
        y1=y+1.59
        def point(u,z,dx=0.):
            return 5.04+.18*z+dx,u,z
        for z0,z1 in [(.47,2.83),(2.83,h)]:
            b.face('clear',[point(y,z0),point(y,z1),point(y1,z1),point(y1,z0)])
            b.tube('edging',point(y,z0),point(y,z1),.045,6)
        b.tube('steel',point(y,2.83),point(y1,2.83),.041,6)
        if i%4==1:
            b.tube('paint',point(y,.07,-.16),point(y,h,-.16),.169,8)
        if i%3==0 and mode!=2:
            b.box(accent,-4.382,y,h-.701,5.48,.313,.279)
            b.box('led',-4.38,y,h-.846,3.72,.068,.025)
        if i%2==1:
            b.box('led',.02,y,h-.657,.069,2.99,.068)
    b.box('ivory',5.12,26.,.231,.628,L+8,.482)
    b.box('ivory',5.43,26.,3.92,.561,L+8,.63)
    b.box('chrome',4.987,26.,.478,.77,L+8,.076)
    for i,y in enumerate(np.arange(-4,L,7.35)):
        b.post('paint',1.87,y,.013,h-.091,.392,24)
        b.post('steel',1.87,y,.013,.103,.397,24)
        if i%2==1:
            F.plant(stage,2.31,y+.643,height=1.38,variant=i)
    if mode==0:
        # Simulated open atrium and another gallery above the first bay.
        for z in [1.044,4.83]:
            b.box('ivory',3.77,3.566,z-.47,.451,19.452,1.)
            b.box('edging',3.77,3.566,z+.049,.494,19.452,.042)
            stage.guard((3.78,-6.17),(3.78,13.28),z+.055,.73)
        b.box('ivory',3.77,32.43,.514,.473,36.,1.032)
        b.box('maple',3.77,32.43,1.049,.491,36.,.046)
        for h0 in np.arange(.28,.86,.15):
            for y in np.arange(14.8,42.,.561):
                b.box('bright',3.52,y,h0,.038,.238,.072)
    if mode!=2:
        # Lettering faces the camera side of a shallow glazed exhibition bay.
        stage.glass((-2.58,4.35),(-2.58,15.64),0,3.41,spacing=1.42,mat='glass',frame='chrome')
        b.box(accent,-2.61,9.995,.114,.154,11.31,.216)
        b.box(accent,-2.618,9.995,3.442,.147,11.33,.249)
        b.box('panel',-4.606,10.2,3.275,3.923,10.77,.104)
        b.box(accent,-4.59,4.31,1.608,4.17,.124,3.242)
        b.box(accent,-4.59,15.714,1.608,4.17,.124,3.242)
        for x in np.arange(-6.511,-3.581,.554):
            b.box('edging',x,10.38,.033,.211,10.,.008)
        sign(b,'bright',english,-2.519,10.16,.84,.918,pi/2,.024,.04)
        sign(b,'bright',cn,-2.508,10.18,1.78,.542,pi/2,.022,.139)
        for y in [6.89,10.19,13.06]:
            b.box('ivory',-4.92,y,.555,1.04,1.34,1.07)
            for i in range(12):
                a=i*TAU/12
                p=(-4.92+.408*cos(a),y+.421*sin(a),1.65+.359*sin(a*3))
                b.ellipsoid(accent,p,(.069,.069,.069))
                b.tube('chrome',p,(-4.92,y,1.68),.017,6)
    for i in range(10 if mode!=2 else 0):
        y=17.5+i*4.2
        t=i%4
        if t<3:
            x=-2.98-.041*i
            e=stage.wall((x,y),(x,y+4.04),0,3.25,'paint',segments=None)
            e.bar(accent,.157,.148,1.62,.191,.362,3.226)
            e.sheet('pebble',2.54,.021,1.682,1.84,1.04)
            if t==1:
                e.sheet('displayWhite',2.54,.029,1.682,1.795,1.)
            network(b,e.at(1.74,.042,0)[:2],e.at(3.41,.042,0)[:2],1.72,accent,'steelBlue',i+1)
            sign(b,'steelBlue',f'{i+1:02}',*e.at(.831,.044,2.29),.227,e.a,.006)
            for j in range(5):
                e.bar('technical',.906,.031,1.948-j*.127,.91-j*.039,.009,.028)
            e.bar('led',1.71,.121,3.052,2.78,.141,.081)
        else:
            F.plant(stage,-2.34,y+1.99,height=1.48,variant=i)
    if mode==2:
        # Original geometric covers avoid replaying the gallery's portrait art.
        for j,y in enumerate(np.arange(-3.,45.,2.19)):
            x=-2.561
            c=('lapis','peacock','navy','teal','orange')[j%5]
            e=stage.wall((x,y),(x,y+1.862),0,2.716,c,segments=None,base='steel')
            e.strip('edging',-.04,2.754,.19,.071)
            b.box('led',-.542,y+1.43,3.572,3.8,.081,.06)
            network(b,(x,y),(x,y+1.862),1.565,'ivory','yellow',j)
            sign(b,'bright',['LIGHT','MATTER','ENERGY','LIFE','TIME'][j%5],
                 *e.at(.86,.057,.392),.216,e.a,.007)
            sign(b,'bright',str(2002+j),*e.at(.56,.057,2.324),.114,e.a,.007)
        b.box('maple',2.86,27.,1.067,1.143,52.,.086)
        b.box('paint',2.87,27.,.534,1.12,52.,1.034)
        for y in np.arange(2.4,L,2.81):
            display(b,(2.95,y,1.12),.47,-pi/2,'displayWhite')
    elif mode==1:
        for j,y in enumerate([6.8,14.76,22.,39.4]):
            b.post('paint',3.54,y,.02,.685,.71,36,1.02)
            b.post('ivory',3.54,y,.675,.783,1.13,48)
            b.post('edging',3.54,y,.783,.796,1.116,48)
            for t in range(4):
                a=t*pi/2+.75
                F.chair(stage,3.54+1.284*cos(a),y+1.284*sin(a),angle=a+pi/2,mat='ivory')
            F.plant(stage,3.54,y,.805,.354)
        cx,cy=.231,32.15
        b.annulus('maple',(cx,cy),1.381,1.912,.036,1.155,n=56)
        b.annulus('ivory',(cx,cy),1.33,1.971,1.155,1.215,n=56)
        b.annulus('led',(cx,cy),2.032,2.18,2.934,3.06,n=80)
        for i in range(5):
            a=i*TAU/5
            b.post('edging',cx+2.11*cos(a),cy+2.11*sin(a),3.03,h-.17,.013)
            display(b,(cx+1.59*cos(a),cy+1.59*sin(a),1.218),.423,a-pi/2)
        stage.lamp((cx,cy,3.21),92.,1.73,1.73)
    elif mode==3:
        for i,y in enumerate(np.arange(2.65,48.,4.713)):
            b.post('ivory',3.31,y,.025,.901,.683,24)
            b.post('maple',3.31,y,.901,.963,.731,24)
            b.ellipsoid('frost',(3.31,y,1.334),(.29,.29,.29),18,9)
            b.post('clear',3.31,y,1.,1.33,.041)
            b.box('paint',3.98,y+.612,1.444,.211,1.066,2.864)
            network(b,(3.86,y+1.12),(3.86,y+.11),1.762,'teal','orange',i+2)
            if i%2:
                b.post('chrome',.418,y,3.05,3.75,.009)
                b.ellipsoid('panel',(.418,y,2.882),(.226,.226,.226),12,8)
        for y in [24.,27.,30.,33.]:
            b.post('maple',-2.283,y,0,.488,.732,24)
            b.box('glass',-2.169,y,1.698,.134,1.08,2.372)
            b.box('led',-2.175,y,2.904,.156,1.074,.04)
    else:
        for y in np.arange(.4,L,4.2):
            b.box('lapis',-3.7,y,3.676,4.64,.649,.046)
    stage.flush('学术展廊 | Exhibition')
    stage.terrace(5.8,-7.,45.)
    stage.wash(-3.5,-5.,4.87,43.,3.289,6.,6.32,.51,(.96,.982,1.))
    for y in np.arange(1,46.,9.05):
        stage.lamp((4.92,y,2.07),207.,7.4,2.39,(.83,.936,1.),(-1,0,-.271))


def reception(stage):
    b=stage.b
    stage.floor(-7,-5,9,27,key='polished',tile=1.51)
    stage.ceiling(-7,-5,9,27,3.92,'paint',step=2.23)
    stage.wall((-5.9,-5),(-5.9,6.12),0,3.93,'paint',segments=.92)
    stage.wall((-5.9,6.12),(-1.18,6.12),0,3.93,'oak',segments=.784)
    stage.wall((-1.18,6.12),(-1.18,22.03),0,3.93,'honey',segments=.932)
    stage.glass((-1.18,22.03),(9,22.03),0,3.93,spacing=1.544,bars=(2.72,))
    stage.wall((-1.18,22.03),(-1.18,29.),0,3.93,'paint',segments=2.437)
    stage.glass((8.,22.),(8.,-4.91),0,3.907,spacing=1.69,bars=[2.71])
    stage.terrace(8.4,-4.8,24)
    for y in np.arange(5.12,21,2.41):
        b.box('ink',.45,y,3.814,3.848,2.419,.183)
        b.box('panel',.45,y,3.708,3.773,2.318,.051)
    # Abstract concentric bronze and cobalt mark, not an institutional logo.
    for i in range(3):
        r=.413+i*.101
        for a in np.linspace(0,5.43,29):
            t=a+i*TAU/3
            p=(-1.117,7.61+r*cos(t),1.887+r*sin(t))
            q=(-1.117,7.61+r*cos(t+.194),1.887+r*sin(t+.194))
            b.tube('signBlue' if i!=1 else 'brass',p,q,.038,6)
    for text,y,z,size in [('RESEARCH',10.56,2.119,.532),('CENTER',10.18,1.654,.462),
                          ('科研中心',10.19,1.216,.307),('西湖大学',17.39,1.927,.593),
                          ('WESTLAKE UNIVERSITY',17.41,1.437,.233)]:
        sign(b,'signBlue',text,-1.125,y,z,size,pi/2,.036,.035)
    b.box('technical',.863,9.247,.533,.871,6.63,1.047)
    b.box('ink',.75,9.32,1.057,1.342,6.981,.117)
    b.box('goldLed',1.306,9.247,.213,.024,6.56,.029)
    for y in [7.692,10.58]:
        display(b,(.631,y,1.119),.592,-pi/2)
        F.chair(stage,-.336,y,angle=-pi/2,mat='ink',kind='office')
    F.plant(stage,1.09,6.532,1.118,.385)
    F.plant(stage,1.213,5.152,height=1.683)
    F.plant(stage,4.471,20.89,height=1.384,variant=2)
    for y in [3.67,10.41,17.16]:
        b.post('paint',6.233,y,.027,3.94,.366,24)
    stage.wash(-1.05,0.,7.61,21.7,3.372,4.,5.,.726)
    stage.lamp((2.652,11.31,2.913),288.,5.23,1.95,(1.,.801,.636),(-1,0,-.51))


def studios(stage,workshop=False):
    """General-purpose teaching/workshop props, with no procedure or real lab plan."""
    b=stage.b
    rng=stage.rng
    L=34.
    stage.floor(-8.2,-6.,8.2,L,key='vinyl',tile=0)
    if workshop:
        open_grid(stage,-8.2,-6,8.2,L,4.67,'ceilingBlack','technical',2.43)
        stage.wall((-8.2,-6),(-8.2,L),0,4.67,'bright',segments=.91)
        stage.wall((8.2,L),(8.2,-6),0,4.67,'plaster',segments=.91)
        stage.glass((-8.2,L),(8.2,L),.37,3.98,spacing=1.478,bars=(2.54,))
        stage.wall((-8.2,L),(8.2,L),-.06,.411,'bright')
        b.block('honey',-8.,-.17,-1.12,0.,.04,4.37)
        b.block('honey',1.21,-.17,8.,0.,.04,4.37)
        b.box('honey',0,-.07,3.315,2.56,.174,2.119)
        stage.doors((-1.1,-.117),(.097,-.117),height=2.317,open_angle=pi*.49,half=True)
        stage.doors((1.1,-.117),(.079,-.117),height=2.317,open_angle=-pi*.49,half=True)
    else:
        stage.ceiling(-8.2,-6.,8.2,L,3.816,'paint',step=2.584,spots=False,light='cold')
        stage.blinds((-8.2,-6),(-8.2,L),.743,3.799,1.833,bars=[2.79])
        stage.wall((-8.21,-6),(-8.21,L),0,.756,'ivory')
        stage.wall((8.2,L),(8.2,-6),0,3.815,'bright',segments=1.197)
        stage.wall((-8.2,L),(8.2,L),0,3.815,'paint',segments=1.214)
        stage.terrace(-8.4,-5.,L,-1)
    for x in [-5.25,-1.61,1.68,5.33]:
        for y in [5.21,12.55,19.89,27.23]:
            for j in range(7):
                yy=y+(j-3)*.827
                b.box('paint',x,yy,.462,1.377,.801,.864)
                for si in (-1,1):
                    for zz,d in [(.321,.471),(.699,.257)]:
                        b.box(rng.choice(['bright','shell','bright']),x+si*.699,yy,zz,.033,.742,d)
                        b.box('steel',x+si*.733,yy,zz+d/2-.064,.024,.212,.025)
                        if j%3==1:
                            b.box('fileBlue',x+si*.721,yy+.132,zz,.011,.184,.082)
                b.box('technical' if not workshop else 'shell',x,yy,.931,1.5,.827,.079)
                if j in (0,3,6):
                    for k in [-1,1]:
                        b.post('bright',x+k*.137,yy,.944,2.162,.031,7)
                if j%2==1:
                    b.box('paint',x,yy,1.756,.486,1.826,.054)
                    for n in range(7):
                        top=rng.uniform(.175,.313)
                        b.box(rng.choice(['fileBlue','bright','linen','paleBlue','greySeat']),
                              x,yy-.69+n*.213,1.782+top/2,.317,.18,top)
                if j%3==1:
                    display(b,(x-.427 if x>0 else x+.427,yy,.982),
                            .54,-pi/2 if x>0 else pi/2,'screen',details=True)
                elif j%3==2:
                    b.box('ivory',x-.063,yy,1.166,.574,.57,.369)
                    b.box('edging',x-.063,yy,1.349,.583,.574,.036)
                    for k in [-1,1]:
                        b.box('ink',x+k*.362-.063,yy,1.151,.04,.316,.065)
                else:
                    for k in range(2):
                        stationery(b,x+.446,yy+k*.286-.164,.979,rng)
            for x1 in [x-.267,x+.267]:
                b.tube('bright',(x1,y-2.67,2.051),(x1,y+2.68,2.051),.028,8)
            b.box('cold',x,y,3.199,.231,5.684,.098)
            for yy in (y-2.3,y+2.3):
                b.post('steel',x,yy,3.17,4.17,.019,6)
            if abs(x)>3.:
                F.chair(stage,x+1.29,y+.448,angle=pi/2,kind='office',mat='ink')
    for y in (2.8,10.1,17.4,24.7,32.):
        b.post('paint',3.84,y,0,4.67,.367,12)
        if y!=2.8:
            F.chair(stage,-3.17,y-.59,angle=-pi/2,kind='office',mat='technical')
        if not workshop:
            b.box('teal',7.949,y,1.62,.043,1.06,.64)
    for x in (-6.831,3.678):
        for y in np.arange(3.6,L,7.312):
            b.box('paint',x,y,1.079,.781,1.53,2.121)
            for k in (-1,1):
                b.box('steel',x+.411,y+k*.374,1.097,.064,.731,1.938)
                b.box('ivory',x+.447,y+k*.374,1.097,.027,.685,1.891)
            b.box('steel',x+.493,y,1.04,.044,.168,.586)
    for i,y in enumerate([3.9,11.3,18.7,26.1]):
        side=-1 if i%2 else 1
        F.chair(stage,.563*side,y-.41,angle=-side*pi/2,mat='mat',kind='office',size=.867)
        b.box('fileBlue',side*1.338,y,1.297,.511,.412,.601)
        for k in range(4):
            b.box('steel',side*1.059,y,1.121+.126*k,.063,.356,.059)
    stage.flush('工作台与储柜 | Benches and lockers')
    stage.wash(-7.5,-3.,7.5,L-1,3.085,3.98,5.11,.752,(.89,.966,1.))


def make():
    return [
        (Stage(1,'engineering','工程展廊','Academic Ring',[
            (3971,1.18,-1.07,2.37,-13.12,-11.15,19.72),
            (3989,.262,4.05,1.986,-5.63,-5.87,12.46),
            (4013,-.416,11.43,1.51,.49,-1.53,1.89),
            (4036,-.327,18.21,1.528,4.4,-1.94,-1.27),
            (4056,.163,24.89,1.568,3.67,-1.25,-.41)],lens=13.33),lambda s:gallery(s,0)),
        (Stage(2,'science','科学展廊','Academic Ring',[
            (4057,.153,2.91,1.623,2.58,-2.76,1.19),
            (4074,.157,8.25,1.583,3.62,-2.1,-2.11),
            (4096,.35,15.279,1.493,9.16,-1.91,-6.43),
            (4118,.526,21.73,1.402,7.18,-.86,-5.16),
            (4140,-.58,26.48,1.371,13.29,.67,2.31),
            (4155,-1.316,28.05,1.52,29.77,.11,5.37)]),lambda s:gallery(s,1)),
        (Stage(3,'exhibition','发现长廊','Exhibition Gallery',[
            (4156,.06,-1.217,1.537,.56,-2.682,.92),
            (4174,-.16,4.81,1.481,-.24,-1.06,-1.01),
            (4196,-.251,12.04,1.554,.68,-2.34,-1.113),
            (4216,-.227,18.32,1.509,1.781,-1.61,-.37)]),lambda s:gallery(s,2)),
        (Stage(4,'life-sciences','生命科学展廊','Academic Ring',[
            (4217,-.137,1.94,1.627,-2.84,-1.417,4.82),
            (4244,-.337,9.171,1.55,-1.17,-.37,1.49),
            (4270,-.15,17.97,1.403,2.346,-1.961,-1.813),
            (4293,-.208,25.673,1.476,4.278,-1.816,.68)]),lambda s:gallery(s,3)),
        (Stage(5,'reception','科研中心前厅','Research Center',[
            (4294,4.17,4.516,1.639,-46.683,.1,13.611),
            (4313,3.138,8.176,1.601,-37.611,1.873,12.028),
            (4332,2.26,11.148,1.619,-21.48,.124,5.114),
            (4350,1.204,14.132,1.681,-10.46,.173,1.325),
            (4368,.579,16.771,1.776,2.11,1.31,-1.132)]),reception),
        (Stage(6,'workroom','明亮工作室','Research Center',[
            (4369,-.24,.342,1.62,1.625,-3.035,-1.73),
            (4405,-.113,8.438,1.53,4.627,-2.474,-3.79),
            (4434,.047,15.684,1.73,-1.814,-2.164,.22),
            (4458,-.14,22.483,1.648,-5.245,-3.134,4.41),
            (4474,-.21,26.019,1.487,-2.814,-4.641,3.52)]),studios),
        (Stage(7,'workshop','教学工作室','Teaching Studio',[
            (4475,-.06,-1.641,1.369,2.529,-4.28,7.54),
            (4493,.156,1.341,1.515,2.855,-.61,1.351),
            (4520,.12,6.931,1.458,-.415,-2.413,-3.71),
            (4546,-.235,13.198,1.467,-1.557,-1.258,-1.861),
            (4583,-.112,22.232,1.554,8.712,-1.18,-4.091),
            (4600,.145,27.841,1.613,-7.93,-2.416,-8.188),
            (4617,.25,31.362,1.719,-63.58,-3.941,1.571)]),lambda s:studios(s,True))
    ]
