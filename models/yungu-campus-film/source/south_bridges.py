"""South water ring. Stations follow each existing road from north to south.

The two openings, thin edge and curved deck follow the silhouettes in iter20
(06, 07) and the elevations in sheets 6-3/6-4. All geometry is generated here
in the local map frame. No transforms from the reference campus are reused.
"""
from math import atan2, sin
from random import Random

import numpy as np
from shapely import Polygon

from cinema import practical
from meshkit import Batch, WEB

# Approach rise in metres and half-distance between supports. The west
# waterway is narrower. Keep its piers out of the channel and inside the bank.
SOUTH_ARCHES = {1421667859: (1.30, 10.9), 1392543554: (1.08, 9.4)}


def road_height(station, half_length, rise):
    # Parabolic crest between two tangent grades. Both joints meet the asphalt.
    distance = abs(station)
    tangent = half_length * .43
    slope = rise / (half_length - tangent / 2)
    if distance < tangent:
        return .036 + rise - slope * distance ** 2 / (2 * tangent)
    return .036 + slope * (half_length - distance)


def arch_section(half_length, pier, height, samples):
    """Side elevation with two rounded, triangular through-openings."""
    top = [(s, height(s)-.27) for s in np.linspace(-half_length, half_length, samples+1)]
    spring = -2.89
    crown = height(0)-.89

    def soffit(s):
        if s <= pier:
            return crown + (spring-crown)*(s/pier)**2
        fraction = (s-pier)/(half_length-pier)
        return spring + 2.28*(1-(1-fraction)**2) - .39*fraction**4

    positive = np.r_[np.linspace(0,pier,samples//3+1), np.linspace(pier,half_length,samples//3+1)[1:]]
    underside = [(s,soffit(abs(s))) for s in np.r_[-positive[:0:-1],positive]]
    # A rounded void over each pier leaves a solid rib above the water.
    outline = []
    for s in np.linspace(.57*pier,1.48*pier,31):
        outline.append((s, height(s)-.58))
    for s in np.linspace(1.48*pier,.57*pier,41):
        outline.append((s, soffit(s)+.57))
    opening = Polygon(outline).buffer(-.29).buffer(.29,quad_segs=6)
    if opening.is_empty or not opening.is_valid:
        raise ValueError('Invalid pier opening')
    holes = [[(side*s,h) for s,h in opening.exterior.coords] for side in (-1,1)]
    profile = Polygon(top+underside[::-1],holes)
    if not profile.is_valid:
        from shapely import is_valid_reason
        raise ValueError(is_valid_reason(profile))
    return profile


def build_south_arch(wid, line, width, group):
    rise, pier = SOUTH_ARCHES[wid]
    half_length = line.length / 2
    half_width = width / 2
    center = line.interpolate(half_length)
    dx,dy = (np.array(line.coords[-1])-line.coords[0])/line.length
    angle = atan2(dy,dx)
    b = Batch()
    rng = Random(wid)

    def height(s):
        return road_height(s,half_length,rise)

    def at(s,u,z):
        return center.x+dx*s-dy*u, center.y+dy*s+dx*u, z

    def deck(s,u,offset):
        return at(s,u,height(s)+offset)

    panels = 32
    samples = panels if WEB else panels*3
    profile = arch_section(half_length,pier,height,samples)
    # Rotate the extruded elevation into the bridge frame, preserving winding.
    inset = half_width-.39
    b.slab('ivory',profile,inset,-inset,'warm')
    b.xyz = [at(s,-u,z) for s,z,u in b.xyz]
    for sign in (-1,1):
        b.box('stone',*at(sign*pier,0,-3.765),1.14,width-1.02,2.15,angle)
        b.box('wall',*at(sign*(half_length-.58),0,-1.925),1.16,width-.7,3.78,angle)

    # One continuous cross section. The narrow edge overhang casts a shadow
    # along the white arch. The walk slopes down near both road joints.
    def section(s):
        curb = min(.14,.022+.05*(half_length-abs(s)))
        side = [(half_width-1.39,0),(half_width-1.39,curb),(half_width,curb),
                (half_width,-.254),(half_width-.16,-.31),(half_width-.48,-.31)]
        return [(-u,h) for u,h in side[::-1]] + side

    materials = ['stone','pearl','white','sidewalk','trim','asphalt',
                 'trim','sidewalk','white','pearl','stone']
    grid = np.linspace(-half_length,half_length,samples+1)
    for start,end in zip(grid,grid[1:]):
        near = [deck(start,u,h) for u,h in section(start)]
        far = [deck(end,u,h) for u,h in section(end)]
        for i,material in enumerate(materials):
            b.face(material,[near[i],far[i],far[i+1],near[i+1]])
        if not WEB:
            for side in (-1,1):
                b.tube('lineLight',deck(start,side*inset,-.33),deck(end,side*inset,-.33),.018,5,cap=False)
    for s in (-half_length,half_length):
        points = [deck(s,u,h) for u,h in section(s)]
        b.face('stone',points[::-1] if s>0 else points)
    for side in (-1,1):
        u = side*(half_width-.136)
        bays = np.linspace(-half_length,half_length,panels+1)
        for j,s in enumerate(bays):
            b.box('flashing',*deck(s,u,.712),.085,.097,1.16,angle)
            if j==panels:
                continue
            end = bays[j+1]
            for z,r in ((.258,.03),(1.115,.035),(1.284,.052)):
                b.tube('pearl',deck(s,u,z),deck(end,u,z),r,6,cap=False)
            for t in np.linspace(s,end,6 if WEB else 12)[1:-1]:
                b.box('flashing',*deck(t,u,.68),.027,.032,.87,angle)
            if j%3!=0:
                # Climbers trail down the outside of the rail in the FPV pass.
                d = side*(half_width+.032)
                b.box('flashing',*deck((s+end)/2,d,1.005),end-s-.118,.214,.153,angle)
                for k in range(5):
                    t = s+(end-s)*(k+.5)/5
                    if WEB:
                        b.ellipsoid('leaf4',deck(t,d,1.13),(.24,.169,.168),6,4,angle)
                        continue
                    for leaf in range(12):
                        p=deck(t+rng.uniform(-.166,.166),d+rng.uniform(-.144,.18),rng.uniform(1.021,1.291))
                        b.ellipsoid(rng.choice(('leaf0','leaf4','leaf7')),p,
                                    (.108,.077,.052),5,3,angle+leaf)
                    length = rng.uniform(.17,.894)
                    for a in np.arange(0,length,.051):
                        p = deck(t+.067*sin(9*a+k),d+side*.134,1.13-a)
                        b.ellipsoid(rng.choice(('leaf0','leaf3','leaf7')),p,
                                    (.093,.045,.053),5,3,angle+a*5)
            if not WEB and j%8==3:
                practical('South arch · railing',deck(s,u-side*.18,.87),14,radius=.45)
    b.emit('Road bridge | 车行桥',group,[wid],width_m=width,
           plan_length_m=round(line.length,2),deck_rise_m=rise,
           side_openings=2,reference='Water ring 3/4 · WestlakeHive iter20 06/07')
