"""Two timber halls, one flat open floor and one raked, curved auditorium."""
from math import sin,cos,pi,radians
import numpy as np

from meshkit import TAU,polar
from facade import Elevation
from lettering import sign
from .stage import Stage
from .furniture import F


def sconces(s,p,q,z,key='stained',count=None):
    e=Elevation(s.b,p,q)
    n=count or max(1,round(e.length/3.17))
    w=e.length/n
    e.strip(key,-.128,z+2.168,.281,4.353)
    for zz in [.139,.397,1.111,3.71,4.16]:
        e.strip('brass' if zz==1.111 else 'walnut',.085,z+zz,.18,.059)
    for k in range(n):
        x=w*(k+.5)
        e.bar('walnut',w*k,.106,z+2.08,.144,.33,4.19)
        for dx in (-.387*w,.387*w):
            e.bar('brass',x+dx,.046,z+2.103,.023,.092,2.636)
        for h in [.793,3.42]:
            e.bar('brass',x,.046,z+h,.784*w,.092,.022)
        e.bar('bronze',x,.116,z+2.518,.529,.124,1.112)
        e.bar('lamp',x,.201,z+2.518,.419,.104,.97)
        for u in [-.21,0.,.21]:
            e.bar('brass',x+u,.271,z+2.518,.021,.04,1.)
        for h in (2.018,3.018):
            e.bar('bronze',x,.2,z+h,.478,.149,.062)
        s.lamp(e.at(x,.329,z+2.48),36.,.574,1.,(1.,.51,.239),(e.s,-e.c,-.38))


def multi(s):
    b=s.b
    s.floor(-10.51,-13.89,10.51,14.61,key='planks',tile=None)
    s.ceiling(-10.51,-13.89,10.51,14.61,11.51,'stained',step=None)
    for x in np.arange(-10.,10.,2.022):
        b.box('walnut',x,.497,11.313,.219,27.996,.422)
        for y in np.arange(-12.41,13.64,2.912):
            b.box('walnut',x+1.01,y,11.313,1.997,.124,.342)
            if x<8.:
                b.post('ink',x+1.016,y+1.442,11.26,11.529,.144,16)
                b.post('sconce',x+1.016,y+1.442,11.24,11.272,.092,16)
    for side in (-1,1):
        x=side*10.294
        a,q=(x,-13.91),(x,14.71)
        if side==1:
            a,q=q,a
        sconces(s,a,q,0.)
        sconces(s,a,q,5.118,key='walnut')
        b.box('stained',x,.17,9.39,.36,28.69,4.291)
        # Overhanging galleries with raised panels and cast balustrade.
        u=side*7.327
        b.box('walnut',side*8.86,-2.634,4.63,3.369,21.604,.883)
        b.box('planks',side*8.86,-2.634,5.087,3.261,21.604,.062)
        b.box('oak',u,-2.64,5.181,.36,21.604,1.12)
        for y in np.arange(-12.37,7.967,1.531):
            b.box('stained',u-side*.181,y,5.225,.083,1.421,.851)
            b.box('walnut',u-side*.23,y,5.227,.069,1.304,.719)
            for z in [4.881,5.581]:
                b.box('bronze',u-side*.273,y,z,.054,1.269,.023)
            for m in range(3):
                b.box('oak',u-side*.279,y-.51+.506*m,5.231,.048,.025,.681)
        s.guard((u,-13.269),(u,7.94),5.576,.626,False)
        for y in np.arange(-13.1,7.8,.231):
            b.post('ink',u,y,5.742,6.182,.014,5)
        for row in range(2):
            for y in np.arange(-12.68,7.32,.642):
                F.chair(s,side*(8.288+.895*row),y,5.134,
                        angle=side*pi/2,mat='plum',kind='wood',size=.961)
    sconces(s,(10.31,-13.757),(-10.31,-13.757),0.)
    b.box('stained',0,-13.951,7.813,21.03,.248,7.099)
    b.box('walnut',0,-12.31,4.697,20.36,3.131,.847)
    for x in [-5.84,5.84]:
        b.box('ink',x,-13.31,1.521,2.063,.28,3.067)
        b.box('shadeWindow',x,-13.119,1.43,1.868,.061,2.824)
        b.box('exit',x,-13.121,3.381,.501,.028,.209)
        b.box('steel',x,-13.061,1.38,.061,.098,2.773)
    for row in range(15):
        y=4.346-row*.973
        for a,q in [(-6.113,-.729),(.729,6.113)]:
            F.row(s,a,q,y,.021,step=.569,kind='visitor',mat='greySeat')
    s.flush('二层挑台与座席 | Balcony')
    # Stage masking, concert screen and suspended truss.
    b.box('ink',0,11.02,.527,20.81,6.381,1.038)
    b.box('technical',0,11.018,1.058,20.918,6.393,.062)
    b.box('stained',0,14.651,5.673,20.872,.32,11.7)
    b.box('navy',0,13.83,5.18,15.447,.418,8.243)
    b.box('ink',0,13.541,5.18,12.264,.336,5.895)
    b.box('mat',0,13.356,5.178,12.056,.046,5.686)
    for side in [-1,1]:
        b.box('stained',side*8.786,10.59,5.639,3.474,4.467,11.138)
        for k in range(22):
            x=side*(7.219+k*.1463)
            b.box('walnut',x,8.326,5.671,.073,.209,11.257)
        b.box('ink',side*6.426,10.323,1.648,.66,.517,1.116)
        b.box('walnut',side*6.42,10.274,2.214,.743,.493,.138)
        for i in range(5):
            b.box('audio',side*6.828,8.341,6.418+i*.298,.758,.61,.271)
            b.box('technical',side*6.828,8.029,6.43+i*.298,.616,.031,.203)
        for j in range(6):
            b.box('walnut',side*6.629,6.381+j*.257,.087*(j+1),1.276,.256,.174*(j+1))
    for y in [8.795,9.286]:
        for z in [8.706,9.034]:
            b.tube('steel',(-7.52,y,z),(7.52,y,z),.047,7)
    for x in np.arange(-7.,7.,.438):
        b.tube('technical',(x,8.797,8.701),(x+.438,8.797,9.036),.031,5)
    for x in np.linspace(-6.6,6.6,13):
        b.tube('ink',(x,9.1,8.836),(x,9.372,8.274),.153,10,.163)
        b.tube('cold',(x,9.372,8.263),(x,9.384,8.213),.111,10)
        if abs(x)<6.22:
            s.lamp((x,9.322,8.147),127.,1.14,.61,(.62,.788,1.),(0,.357,-1),65.)
    for j,x in enumerate(np.arange(-5.861,5.903,.264)):
        F.plant(s,x,7.861,1.146,.55+s.rng.random()*.141,j%3,'clay')
        for k in range(7):
            b.ellipsoid('blossom' if k%3==0 else 'scarlet',
                        (x+s.rng.uniform(-.135,.135),7.641+s.rng.uniform(-.117,.117),1.53+s.rng.uniform(-.112,.133)),
                        (.056,.068,.037),6,4)
    s.flush('舞台与吊挂 | Screen')
    s.wash(-6.51,-10.811,6.51,7.68,10.943,4.52,5.828,.728,(1.,.665,.401))
    for x in [-4.6,.0,4.6]:
        s.lamp((x,2.231,8.82),348.,2.06,2.048,(1.,.706,.442),(0,.45,-1),68.)


def theatre(s):
    b=s.b
    s.floor(-23.5,-21.7,23.5,19.4,key='redCarpet',tile=None)
    b.block('ink',-23.6,-21.83,23.6,-21.4,-.5,18.71)
    center=(0.,12.2)
    c=pi*1.5
    for j in range(22):
        r0=8.4+j*1.03
        r1=r0+1.03
        z=.217*j+.076
        span=min(.764,.674+1.51/r0)
        b.annulus('redCarpet',center,r0,r1,-.18,z,c-span,c+span,n=80)
        b.annulus('maple',center,r0-.007,r0+.012,z-.073,z+.008,c-span,c+span,n=80)
        for a0,a1 in [(-span+.041,-.343),(-.278,.278),(.343,span-.041)]:
            n=max(1,int((a1-a0)*r0/.591))
            for a in np.linspace(a0,a1,n,endpoint=False)+(a1-a0)*.5/n:
                x,y,_=polar(center,r0+.64,c+a,z)
                F.chair(s,x,y,z,a,mat='redSeat',kind='hall')
                b.box('oat',x+.225*sin(a),y-.232*cos(a),z+.814,.453,.051,.316,a)
                b.box('maple',x+.292*sin(a),y-.297*cos(a),z+.934,.526,.057,.031,a)
        for a in [-.313,.313]:
            p=polar(center,r0+.079,c+a,z+.02)
            b.box('lamp',*p,.058*r0,.027,.015,a)
    s.flush('弧形排座 | Curved tier seating')
    for side in [-1,1]:
        # Folded acoustic shell and warm overhanging timber panels.
        for j in range(8):
            y0=-21.7+j*4.826
            y1=y0+4.826
            x0=side*(21.44-j*.993)
            x1=side*(20.447-j*.993)
            edge=Elevation(b,(x1,y1),(x0,y0)) if side==1 else Elevation(b,(x0,y0),(x1,y1))
            edge.strip('walnut',-.531,8.91,1.61,18.76,-.68)
            edge.strip('oak',.261,10.28,.493,10.871,-.218)
            for n in range(4):
                edge.bar('maple',(n+.452)*edge.length/4,.623,10.267,
                         edge.length*.246,.597,10.75)
            edge.strip('walnut',.111,2.67,.409,5.21)
            for z in [1.162,2.31,3.46,4.71,7.561,10.56,13.559]:
                edge.strip('stained',.337 if z<5 else .938,z,.04,.013)
            for u in np.arange(.17,edge.length,.613):
                edge.bar('stained',u,.343,2.48,.01,.039,4.742)
            if j in (0,3,6):
                edge.bar('ink',2.38,.449,1.411,1.571,.238,2.825)
                edge.bar('exit',2.38,.474,3.065,.537,.039,.216)
            if j in (3,5):
                edge.bar('audio',1.33,1.013,6.491,.469,.598,1.052)
        for i in range(6):
            b.box('audio',side*10.834,8.4,7.116+.409*i,.868,.71,.386)
            b.box('technical',side*10.834,8.026,7.115+.409*i,.714,.053,.284)
    b.block('audio',-15.37,8.79,15.37,19.23,.01,1.227)
    b.block('ink',-14.67,8.775,14.67,19.27,1.194,1.312)
    b.box('black',0,19.064,8.556,39.7,.266,17.127)
    b.box('ink',0,8.979,13.48,28.141,.365,7.719)
    for i in range(151):
        x=-13.11+i*.175
        b.post('ceilingBlack',x,16.21+.116*sin(i*1.82),1.14,11.871,.147,8)
    for side in [-1,1]:
        b.box('stained',side*13.518,11.03,6.064,4.328,7.19,12.461)
        b.box('walnut',side*12.817,7.54,6.622,.916,.916,13.317)
        for j in range(7):
            b.box('walnut',side*10.345,5.042+j*.336,.092*(j+1),1.953,.343,.184*(j+1))
    for x in (-10.76,10.76):
        b.box('led',x,12.061,2.86,.267,.087,.174)
        s.lamp((x,11.77,3.243),36.,.351,.261,(.61,.771,1.),(-x,1.,-2.19))
        for i in range(9):
            b.box('audio',x+i*.017,11.238+i*.57,4.989,.138,.361,7.424)
    b.annulus('oak',(0.,37.09),30.84,31.117,.027,1.187,c-.39,c+.39,n=59,top='maple')
    for x in np.arange(-10.57,11.04,3.424):
        y=37.09-(31.125**2-x**2)**.5
        b.box('technical',x,y-.034,.627,.41,.097,.298,radians(x*2.))
    s.flush('舞台和吸音板 | Stage and acoustic shell')
    for j in range(9):
        y=-20.091+j*4.174
        z=16.562-j*.477
        b.box('walnut',0,y,z+.322,47.181,4.487,.581)
        b.box('ink',0,y-2.009,z-.012,47.26,.186,.197)
        for x in np.arange(-20.67,20.931,1.332):
            b.box('stained',x,y,z-.011,.037,4.17,.031)
        if j>=8:
            continue
        for x in np.arange(-16.22,16.66,1.275):
            for k in (-.133,.133):
                b.post('ink',x+k,y-.989,z-.112,z+.087,.097,10)
                b.post('strip',x+k,y-.989,z-.124,z-.102,.068,10)
        for x in (-15.6,-6.1,6.1,15.6):
            b.box('ink',x,y+.611,z-.031,3.64,.19,.088)
            for k in range(7):
                b.box('sconce',x-1.353+k*.465,y+.611,z-.078,.16,.129,.022)
    s.wash(-16.87,-17.9,16.87,6.17,10.93,7.211,5.96,.724,(1.,.822,.707))
    for x in (-12.37,-5.3,3.861,11.09):
        s.lamp((x,7.12,11.886),354.,3.363,2.663,(.84,.923,1.),(-.15,-.44,-1.))
    s.flush('灯阵 | Downlights')


def make():
    return [
        (Stage(10,'multifunction','多功能厅','Multi-functional Hall',[
            (5330,-8.34,-8.97,7.435,19.13,-23.281,5.18),
            (5348,-6.841,-5.235,7.051,24.16,-24.7,10.19),
            (5365,-5.397,-1.581,6.438,35.13,-26.44,15.58),
            (5380,-3.559,1.506,5.561,51.72,-30.11,18.74),
            (5397,-1.294,4.191,4.312,77.29,-32.61,20.17),
            (5411,1.076,5.368,3.517,101.71,-32.38,22.19),
            (5425,3.771,5.147,2.988,122.39,-25.71,23.38),
            (5441,5.286,3.644,2.374,146.69,-17.35,25.02),
            (5457,5.682,.412,1.967,164.29,-9.62,20.17),
            (5471,5.553,-2.604,1.806,172.77,-8.23,10.56),
            (5488,5.388,-6.489,1.676,177.04,-6.234,6.13),
            (5500,5.431,-9.65,1.596,179.412,-5.114,3.96)
        ],lens=13.871,smooth=2.764),multi),
        (Stage(11,'auditorium','会堂观众席','Auditorium',[
            (5501,-2.021,-18.473,6.391,4.61,-8.818,13.71),
            (5519,-4.161,-16.347,6.005,6.822,-8.617,11.523),
            (5537,-6.873,-14.903,5.86,14.317,-7.879,8.724),
            (5558,-9.913,-12.239,5.583,26.39,-9.716,4.245),
            (5582,-11.027,-7.148,5.05,35.77,-7.816,2.176),
            (5602,-10.916,-2.545,4.241,43.883,-6.183,3.833),
            (5620,-9.383,1.692,3.227,53.793,-6.618,5.218),
            (5642,-5.445,4.018,2.26,40.446,-5.772,4.117),
            (5660,-1.356,4.868,1.913,22.311,-4.13,1.376)
        ],lens=14.48,smooth=3.08),theatre)
    ]
