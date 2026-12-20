"""Photographic studies of a simulated snowfall, in campus XY metres.

All trajectories are original. Frames include handles for the still cameras.
A camera's portrait framing uses the physical horizontal gate, with lower
horizontal focal lengths for the rotated output. No image is stretched.
"""
from dataclasses import dataclass
from math import sin, cos, radians

from drone.trajectory import Shot, aim, polar, validate

FPS=24
GATE=-5.65
HALL=(54.608,23.55)
BEACON=(-36.13,200.59)
PAVILION=(-244.62,425.25)


@dataclass
class View:
    shot: Shot
    format: str
    colour: str
    focus: float
    density: float
    duration: int

    @property
    def portrait(self):
        return self.format in ('portrait','portrait-photo')

    @property
    def photo(self):
        return self.format in ('photo','portrait-photo')

    @property
    def raster(self):
        return (2160,3840) if self.portrait else (3840,2160)

    @property
    def middle(self):
        return (self.shot.start+self.shot.end)//2


PROJECT=[]


def frame(slug,title,caption,lens,focus,density,points,*,portrait=False,blue=False):
    first=PROJECT[-1].shot.end+1 if PROJECT else 1
    if len(points)==1:
        kind='portrait-photo' if portrait else 'photo'
        duration=3
        points=points+points
    else:
        kind='portrait' if portrait else 'cinema'
        duration=FPS*(6 if portrait else 7)
    keys=[]
    for i,(p,target) in enumerate(points):
        k=first+round((duration-1)*i/(len(points)-1))
        keys.append(aim(k,p,target))
    take=Shot(slug,title,caption,lens,keys,0. if duration==3 else 7.521,'snow')
    PROJECT.append(View(take,kind,'blue' if blue else 'morning',focus,density,duration))


def walk(radius,angle,z,bias,up):
    p=polar((0.,0.),radius,angle,z)
    d=radians(angle+bias)
    return p,(p[0]+50.*cos(d),p[1]+50.*sin(d),z+up)


def around(angle,radius,z,off,up):
    p=polar(HALL,radius,angle,z)
    d=radians(angle+180.+off)
    return p,(p[0]+51.*cos(d),p[1]+51.*sin(d),z+up)


frame('first-snow','雪落云谷','First snow',40.42,494.,.43,[
    ((468.,-219.,227.),(-26.28,21.14,5.8)),
    ((449.61,-251.32,216.),(-22.28,21.22,5.34)),
    ((426.13,-281.35,203.),(-18.37,21.19,4.76))])
frame('winter-gate','门前初白','Below the portal',23.51,16.,1.08,[
    ((GATE-2.82,-529.27,1.215),(GATE-.95,-487.41,4.41)),
    ((GATE-1.386,-525.21,1.379),(GATE-.627,-487.4,4.36)),
    ((GATE,-521.33,1.584),(GATE,-487.31,4.214))])
frame('still-water','水环听雪','Still water',35.41,42.,.94,[
    ((-33.282,-307.74,-1.819),(55.72,-304.49,.66)),
    ((-26.46,-307.23,-1.373),(56.03,-304.32,1.307)),
    ((-19.831,-306.742,-.579),(56.34,-304.22,2.094))])
frame('winter-spire','白塔与雪','Spire in the mist',34.13,118.,.746,[
    ((-71.171,63.21,13.11),(-49.91,190.06,41.41)),
    ((-60.047,65.16,16.456),(-49.016,190.07,43.141)),
    ((-48.605,66.877,19.94),(-48.135,190.084,44.71))],portrait=True)
frame('rooftops','屋顶的雪线','Rooftops',50.4,472.,.36,[
    ((-326.97,-382.38,294.151),(-4.2,3.36,0.))])
frame('inscription','校名石','In bronze',48.327,10.2,1.14,[
    ((GATE-4.614,-514.934,1.112),(GATE-.356,-501.488,1.213))])
frame('arbours','树影之间','In the arcade',31.73,34.,1.02,[
    walk(115.55,152.12,1.529,101.371,2.512)])
frame('snow-garden','雪中小亭','Snow garden',29.35,15.,1.134,[
    ((-257.616,418.276,2.074),(-244.84,425.63,3.58))])
frame('winter-hall','会堂素描','An ivory drum',38.18,89.,.784,[
    ((-19.816,-39.5,2.928),(48.11,20.21,8.217))])
frame('portrait-pier','柱间','Between the piers',29.18,18.,1.191,[
    around(217.28,50.775,1.22,25.178,7.341)],portrait=True)

BLUE=PROJECT[-1].shot.end+1
frame('ribbon','暮雪归途','Home through the snow',27.97,18.,1.244,[
    walk(115.11,-160.317,1.717,-118.733,5.013),
    walk(115.24,-162.301,1.683,-120.624,5.372),
    walk(115.42,-164.26,1.633,-122.582,5.712)],blue=True)
frame('lantern','雪夜会堂','The lantern',28.113,24.,1.163,[
    around(199.271,69.782,2.281,8.616,5.668),
    around(205.338,67.639,2.516,7.839,5.178),
    around(211.147,64.711,2.794,7.321,4.724)],blue=True)
frame('evening-snow','万家灯火','Blue hour',40.141,469.,.588,[
    ((193.629,373.48,191.124),(-24.963,-8.843,9.289)),
    ((216.251,391.8,209.17),(-19.296,-4.132,9.592)),
    ((239.128,409.433,227.91),(-13.78,.126,9.607))],blue=True)
frame('night-portal','门灯','The gate at dusk',26.628,21.,1.238,[
    ((GATE-.214,-524.621,1.296),(GATE-.104,-480.447,6.716)),
    ((GATE-.076,-521.104,1.304),(GATE-.031,-480.315,6.313)),
    ((GATE,-517.691,1.317),(GATE,-480.185,5.912))],portrait=True,blue=True)
frame('night-sign','华灯初上','At the gate',24.632,20.,1.113,[
    ((GATE,-524.83,1.341),(GATE,-481.292,4.188))],blue=True)
frame('library-lights','雪落图书中心','The library in snow',26.247,117.,.743,[
    ((-131.21,43.212,39.764),(-67.46,191.913,51.541))],blue=True)
frame('still-court','一盏暖意','On the lawn',28.6,95.,.878,[
    ((31.27,-87.611,2.727),(35.721,22.386,14.05))],blue=True)
frame('hall-glow','金色回廊','Golden colonnade',19.182,19.,1.274,[
    around(202.72,57.562,2.213,7.1,5.776)],portrait=True,blue=True)
frame('winter-spiral','雪色回环','From above',43.65,407.,.462,[
    ((-156.99,-196.167,368.612),(2.38,16.424,7.031))],blue=True)
frame('evening-walk','雪径','The last walk',20.99,19.,1.361,[
    walk(115.45,153.184,1.49,103.284,3.616)],portrait=True,blue=True)

END=PROJECT[-1].shot.end
SHOTS=validate([v.shot for v in PROJECT],1,END)
VIEWS={v.shot.slug:v for v in PROJECT}


def view_at(frame):
    return next(v for v in PROJECT if v.shot.start<=frame<=v.shot.end)


if __name__=='__main__':
    for v in PROJECT:
        print(v.format,v.shot.slug,v.shot.start,v.middle,v.shot.end,v.colour)
