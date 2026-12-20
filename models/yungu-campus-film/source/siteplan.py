"""Yungu surface layout. Never store photographs, floor plans or map tiles in the scene."""
from math import pi, sin, cos, hypot
from pathlib import Path
import json

import numpy as np
from scipy.interpolate import CubicSpline
from scipy.ndimage import gaussian_filter1d
from shapely import Polygon, LineString, Point, box, union_all, make_valid, set_precision
from shapely.geometry import MultiPolygon
from shapely.ops import substring
from shapely.affinity import scale

REF = Path(__file__).resolve().parents[1]/"references"
DATABASE = json.loads((REF/"campus-osm.json").read_text(encoding="utf-8"))
INFO = DATABASE["manifest"]
WAYS = {int(k):v for k,v in DATABASE["ways"].items()}
HALL = tuple(INFO["hall_xy_m"])
TOWER = (-36.13,200.59)
RING_IN = INFO["ring_inner_m"]
RING_OUT = INFO["ring_outer_m"]
START,END = np.radians([-224.1,3.94])
CENTER = (-5.65,0)
AXIS = -5.65


def coords(i):
    return WAYS[i]["xy"]


def shape(i):
    return Polygon(coords(i)).buffer(0)


def circle(x, y, r, n=40):
    return Point(x,y).buffer(r,quad_segs=n)


def capsule(x,y,w,h):
    r = min(w,h)/2
    return box(x-w*.5+r,y-h*.5+r,x+w*.5-r,y+h*.5-r).buffer(r,quad_segs=22)


def sector(c,small,large,a,b,n=150):
    v = np.linspace(a,b,n+1)
    return Polygon([(c[0]+r*cos(t),c[1]+r*sin(t)) for r,ar in [(large,v),(small,v[::-1])] for t in ar])


def rounded(poly, amount):
    return poly.buffer(-amount,quad_segs=8).buffer(amount,quad_segs=8)


def smooth_line(points, step=1.65):
    p = np.asarray(points,dtype=float)
    if len(p)<3:
        return LineString(p)
    d = np.hypot(*np.diff(p,axis=0).T)
    p = p[np.r_[True,d>.02]]
    t = np.r_[0.,np.cumsum(np.hypot(*np.diff(p,axis=0).T))]
    q = np.linspace(0,t[-1],max(len(t),1+round(t[-1]/step)))
    return LineString(CubicSpline(t,p,bc_type="natural")(q))


def area_list(geo, minimum=0.):
    if geo.is_empty:
        return []
    if geo.geom_type=="Polygon":
        return [geo] if geo.area>minimum else []
    return [p for g in getattr(geo,"geoms",[]) for p in area_list(g,minimum)]


def curves(geo):
    if geo.is_empty:
        return []
    if geo.geom_type=="LineString" or geo.geom_type=="LinearRing":
        return [geo]
    return [p for g in getattr(geo,"geoms",[]) for p in curves(g)]


def merge(parts):
    return union_all([p for p in parts if p is not None and not p.is_empty],grid_size=.004)


CAMPUS = shape(587362728)
BUILDINGS = {i:shape(i) for i,w in WAYS.items() if w["site"] and "building" in w["tags"]}
LOOP = sector((0,0),RING_IN,RING_OUT,START,END)
BUILDINGS[1044735117] = LOOP
BUILDINGS[1044735126] = circle(*HALL,40.6,64)
BUILDINGS[1087909092] = circle(*TOWER,6.8)
FOOTPRINT = merge(BUILDINGS.values())
PLAZA_BLOCKS = [
    box(-124.6,-412.6,116.5,-343.2), box(-30.3,-481,19.2,-413),
    box(-39.1,-523.2,28,-480),box(-57.94,-336,13.39,-315.6),
    box(-57.94,-296.81,13.39,-261.7), box(-81,-419,69.8,-409.1),
    box(-146,144,-22,247), box(23,143,147,246),
    box(-23.7,151,11.8,263.1), box(-20,375,9.6,482),
    box(-51.2,479.6,39.6,528.6), box(135,43.7,279.7,133.6),
    box(-240,-335,-141,-316),
    box(107,-485,218,-417),box(358,-100.2,494,-6.4)
]
GRAND_LAWNS = [box(x,y,x+24.1,y+24.3) for x in (-58.,22.4) for y in (-406,-375)]
LAWN_ARCHIPELAGO = merge(GRAND_LAWNS)
BASIN = box(-11.05,-460.6,-.26,-424.7)
MEDIAN = capsule(AXIS,-501.61,19.75,10.61)
CAMPUS_BUFFER = CAMPUS.buffer(80)
WATER_IDS = [1467502034,1421667871,1270320854,1467502033,586918088,1421667885]
# The linear spillway through the south garden is a hard-edged reflecting basin.
CHANNEL = merge(shape(i) for i in WATER_IDS)
CHANNEL = CHANNEL.buffer(1.4,quad_segs=4).buffer(-2.75,quad_segs=5).buffer(1.6,quad_segs=4)
CHANNEL = merge(area_list(CHANNEL,80)).simplify(.115)
def soften_shore(line):
    samples=np.arange(0,line.length,.96)
    coords=np.asarray([line.interpolate(t).coords[0] for t in samples])
    return gaussian_filter1d(coords,3.1,axis=0,mode="wrap")

CHANNEL = merge(Polygon(soften_shore(g.exterior),
              [soften_shore(h) for h in g.interiors if h.length>11]).buffer(0)
               for g in area_list(CHANNEL,70)).simplify(.059)
CHANNEL = CHANNEL.difference(box(-58.37,-317.12,13.46,-295))
CHANNEL = merge([CHANNEL,box(-58.39,-315.6,13.51,-296.8)])
CHANNEL = CHANNEL.buffer(.8).buffer(-.8).simplify(.12)

# Preserve all path junctions. Round the spaces between the splines, rather than
# taking an arbitrary number of rays aimed at the rotunda.
FLOW_IDS = list(range(1392538181,1392538204))
FLOW = {i:smooth_line(coords(i)) for i in FLOW_IDS if i in WAYS}
FLOW_WIDTHS = {1392538181:4.3,1392538191:6,1392538192:4.7,1392538195:4,
               1392538196:4.1,1392538197:4.3,1392538198:4.8,1392538202:4.5}
LAWN_BOUNDARY = circle(0,0,109.5,100)
PLINTH = circle(*HALL,47.1,72)
PATHS = merge([p.buffer(FLOW_WIDTHS.get(i,4.35)*.5) for i,p in FLOW.items()]+[PLINTH])
CORE_LAWNS = merge(rounded(g,4.4) for g in area_list(LAWN_BOUNDARY.difference(PATHS),12))
CORE_LAWNS = merge(area_list(CORE_LAWNS,14)).simplify(.025)
CORE_PAVING = circle(0,0,126.0,120).difference(CORE_LAWNS)
# The open north-east side has a service carriageway. Its inner edge only
# touches the apron in the gap between the academic ring's end walls.
CROWN = sector((0,0),109.5,132.5,END,START+2*pi,120)
CORE_PAVING = CORE_PAVING.difference(CROWN)
INNER_ROAD = sector((0,0),110,119.4,.102,2.35,128)
NORTH_MEDIAN = capsule(AXIS,191,13.1,79.8)
NORTH_GATE_MEDIAN = capsule(AXIS,425,12.,95.)
NORTH_COURTS = [box(-32.15,375.5,-15.0,473.3),box(3.78,375.5,20.7,473.3)]
RUNWAY = capsule(455.2,-195.5,83.6,176.1)
SPORT = {i:shape(i) for i,w in WAYS.items() if w["site"] and
         w["tags"].get("leisure") in {"sports_centre","pitch"}}
# The red exercise yard in the outdoor FPV pass sits between J1 and the ball courts.
CALISTHENICS = box(346.9,-113.47,378.8,-98.47)
SPORT_AREAS = merge(list(SPORT.values())+[RUNWAY,CALISTHENICS])

# Ribbon bridge centre lines are shared by the deck, rail, arch and path cutout.
CUSTOM_BRIDGES = {
    "East · Y1":(smooth_line([(154,186),(187.3,193.4),(214.7,190.5),(240,187.9),
                 (257.4,187.8),(270.3,190.5),(282.6,194.4),(302,207.3),(317,216)]),7.6),
    "East · Y2":(smooth_line([(181,193.5),(178.2,216),(180.3,244),(186,261),
                 (188.5,278),(189.4,296),(183.6,314),(166.4,343)]),7.6),
    "North · 17":(LineString([(-5.27,254.1),(-4.85,375.3)]),34.8),
    "West · S":(smooth_line([(-293,-117),(-279,-116),(-265,-118),(-253,-123),(-239,-125)]),4.35),
}
EAST_Y_FORK = smooth_line([(179,217),(187.5,204.2),(196,197.6),(211.5,191.2)])
BRIDGES = {}
ROADS = {}
WALKS = {}
OUTSIDE = {}
SKIP = {824020955,1392305176,1392538204,1467716376,1467716375,1467716374,
        1467716347,1421667866,1467716360,1421667863,1421667864,1089412877,1383216191,
        1087634259,1421667857,1467716352,1467716353,1467716348,1467716349,1467716350,1467716351}
for i,w in WAYS.items():
    tags = w["tags"]
    kind = tags.get("highway")
    if not kind or kind=="construction" or i in SKIP or i in FLOW or "tunnel" in tags:
        continue
    line = LineString(coords(i))
    if line.distance(CAMPUS)>810:
        continue
    walk = kind in ("footway","pedestrian","path","cycleway","steps")
    width = {"unclassified":6.6,"service":6.1,"secondary":10.3,"tertiary":7.6,
             "motorway":11.5,"motorway_link":6.8,"primary":11.5,"trunk":11,
             "trunk_link":7.5,"residential":7.}.get(kind,2.75 if walk else 7.)
    if i in (1392543554,1421667859): width=10.6
    if i in (1467716332,1467716366,1467716354): width=5.7
    if i in (1087634260,1421667888,1467502021,1467502014,1467502029): width=9.1
    if i in (1467716342,1467716343): width=8.1
    if i in (1087909135,1087909136,824020954): width=7.5
    if i in (1392305177,1084289992): width=8.6
    if walk and len(coords(i))>3 and line.length<550:
        line = smooth_line(coords(i))
    if tags.get("bridge")=="yes" and line.distance(CAMPUS)<68:
        BRIDGES[i] = (line,width)
    elif line.distance(CAMPUS)>75:
        OUTSIDE[i] = (line,width)
    elif walk:
        WALKS[i] = (line,width)
    else:
        ROADS[i] = (line,width)
BRIDGES.update(CUSTOM_BRIDGES)
BRIDGES["East · fork"] = (EAST_Y_FORK,7.6)

# Newer north garden is only partly traced on OSM. Mirror its repeated cross-paths,
# then use the built lawns and north-gate silhouette in the photographic study.
for j,y in enumerate([375.4,399,423.5,447.2,473.5]):
    WALKS[f"North east {j}"] = (LineString([(3.6,y),(20.95,y)]),2.8)
    WALKS[f"North west {j}"] = (LineString([(-32.2,y),(-14.7,y)]),2.8)
for j,x in enumerate([-32.2,-14.7,3.6,20.95]):
    WALKS[f"North long {j}"] = (LineString([(x,375.5),(x,476)]),2.8)
for j,p in enumerate([
 [(20.6,472),(52,477),(88,468),(122,434),(137,396),(143,365),(163,342)],
 [(20.6,424),(72,412),(106,407),(136,396)],[(20.6,375),(71,364),(119,364),(143,365)],
 [(53,478),(89,491),(129,497)],[(141,367),(176,363),(197,368)],
 [(-33,375),(-89,366),(-119,383)],[(11,244),(43,255),(90,247),(149,230),(179,216)],
 [(-27,253),(-61,261),(-121,264),(-161,255)],
 [(11,124),(14,142),(33,146),(88,140),(136,122)],
 [(-294,-116),(-312,-109),(-328,-106)],
 [(278,81),(301,70),(320,58),(351,26)],
 [(320,217),(338,221),(365,200),(380,183)],
 [(205,342),(180,337),(166,343)],[(217,-263),(254,-278),(311,-294),(385,-302)],
 [(-202,-234),(-186,-253),(-179,-272),(-159,-281)],
 [(-282,59),(-278,90),(-263,118),(-247,151)],
 [(150,25),(157,35),(173,40),(191,42)],
]):
    WALKS[f"Garden {j}"] = (smooth_line(p),2.7)
ROADS["North entrance"] = (LineString([(AXIS,480),(AXIS,529)]),27.4)
ROADS["Ring north rim"] = (smooth_line([(-107,106),(-76,129),(-36,144),(0,148.3),
        (36,144),(76,129),(108,104),(132,74),(151,25)],2.2),6.8)

# The drop-off lanes and J1 south service drive are visible in exterior
# photography. They connect to mapped centre lines at their respective ends.
ROADS["Gate west"] = (LineString([(-85.35,-493.48),(-85.4,-486.78),(-33.9,-486.78)]),9.52)
ROADS["Gate east"] = (LineString([(22.55,-486.78),(101.64,-486.78)]),9.52)
ROADS["J1 apron"] = (LineString([(390.1,-119.5),(390.09,-106.97),(505.15,-106.97)]),5.72)
# Each direction has three lanes with a planted divide. A short break carries
# the marked pedestrian crossing to the south forecourt.
SOUTH_DIVIDER = merge([capsule(a,-533.97,w,3.23) for a,w in
                       [(-112.3,185.8),(18.37,52.),(131.,120.)]])
from shapely.affinity import rotate as rotate_shape
SOUTH_DIVIDER = rotate_shape(SOUTH_DIVIDER,1.807,origin=(0.,-533.97))

def buffer_ways(mapping, width_extra=0, cap="round"):
    return merge(line.buffer(w*.5+width_extra, cap_style=cap, join_style="round",quad_segs=5)
                 for line,w in mapping.values())


BRIDGE_DECK = buffer_ways(BRIDGES,cap="flat")
STREET = merge([buffer_ways(ROADS),INNER_ROAD]).difference(LOOP.buffer(.2))
STREET = STREET.buffer(2.3,quad_segs=4).buffer(-2.3,quad_segs=4).simplify(.065)
STREET = STREET.difference(merge([NORTH_MEDIAN,NORTH_GATE_MEDIAN,MEDIAN,LAWN_ARCHIPELAGO,BASIN]))
STREET = STREET.difference(SOUTH_DIVIDER)
SIDEWALK = STREET.buffer(1.85,quad_segs=4).difference(SOUTH_DIVIDER)
WALK = buffer_ways(WALKS)
# Avoid artificial grass under the facade frames, colliding with pedestrian paving.
SUBPLAZAS = merge([g.buffer(4.25,join_style="mitre",mitre_limit=2)
                   for i,g in BUILDINGS.items() if i not in [1044735117,1044735126,1392542874]])
PLAZA = merge([SUBPLAZAS,*PLAZA_BLOCKS,CORE_PAVING,sector((0,0),144.7,156,START,END)])
PLAZA = PLAZA.difference(merge([LAWN_ARCHIPELAGO,BASIN,MEDIAN,NORTH_MEDIAN,NORTH_GATE_MEDIAN]))
WALK_REGION = merge([WALK,PLAZA,SIDEWALK])
PAVED = merge([WALK_REGION,BRIDGE_DECK,SPORT_AREAS,FOOTPRINT,STREET,MEDIAN,BASIN])
PLANTABLE = CAMPUS.difference(merge([PAVED,CHANNEL.buffer(1.5)]))
PLANTABLE = merge(area_list(PLANTABLE,8)).simplify(.06)
