"""Off-campus environment. Metric relief and optically inferred regional context.

All silhouettes outside the detailed site remain in a separately named collection.
Multi-season reflectance is used for massing and land cover, not address lookup.
"""
from math import pi, hypot, sin, cos, atan2, floor
from random import Random
import bpy
import numpy as np
import shapely
from shapely import Point, box, Polygon, LineString
from scipy.ndimage import map_coordinates, gaussian_filter, maximum_filter

from meshkit import Batch, MAT, WEB, REF
from siteplan import (WAYS, CAMPUS, CAMPUS_BUFFER, CHANNEL, OUTSIDE, STREET, ROADS, FOOTPRINT,
                      shape, area_list, merge, curves, buffer_ways)
from ground import FLAT, CAMPUS_GROUND, band_along
from facade import edges
from surfaces import surface, shader, node, math_node, mix, scale_vec, noise, ramp, rgb, daylight_keys

RELIEF = "50 · Terrain | 远山与地形"
DISTRICT = "51 · Context | 校外近景 · 估算"
HORIZON = "52 · Skyline | 城市轮廓 · 估算"
EXTERIOR = {i:shape(i) for i,w in WAYS.items() if not w["site"] and "building" in w["tags"]
            and len(w["xy"])>3 and w["tags"].get('layer')!='-1'}
RIVERS = merge([shape(i) for i,w in WAYS.items() if not w["site"] and w["tags"].get('natural')=='water'
                and len(w["xy"])>3]).difference(CHANNEL)
ELEVATED = {i:(line,w) for i,(line,w) in OUTSIDE.items()
            if WAYS[i]["tags"]["highway"] in ("motorway","motorway_link")}
CITY_ROADS = {i:part for i,part in OUTSIDE.items() if i not in ELEVATED}
COVER = np.load(REF/"cover.npz")["cover"].astype(np.float32)/255.
HEIGHTS = np.load(REF/"relief.npz")
LOCAL = HEIGHTS["local"].astype(np.float32)*.1
DISTANT = HEIGHTS["distant"].astype(np.float32)*.1
EDGE = 1435.
METRO = CAMPUS.buffer(27.,quad_segs=3)
UNSUITABLE = merge([METRO,STREET.buffer(3),buffer_ways(OUTSIDE,4),RIVERS.buffer(4),
                    CHANNEL.buffer(5),*EXTERIOR.values()])
shapely.prepare(UNSUITABLE)


def elevations(x,y):
    """Use a smooth collar at the project boundary, with no vertical exaggeration."""
    radius=np.maximum(np.abs(x),np.abs(y))
    local=map_coordinates(LOCAL,[y/20+210,x/20+210],order=1,mode='nearest')
    distant=map_coordinates(DISTANT,[y/88+250,x/88+250],order=1,mode='nearest')
    fac=np.clip((radius-3450)/730,0,1)
    delta=np.maximum(-.46,local*(1-fac)+distant*fac-5.7)
    u=np.clip((radius-EDGE)/535,0,1)
    return delta*u*u*(3-2*u)


def regional_material():
    surface("farmland","67744d",.91)
    tree,bs=shader("farmland")
    pos=node(tree,"ShaderNodeNewGeometry",-1450,310).outputs["Position"]
    scaled=scale_vec(tree,pos,1./10240,-1260,290)
    offset=node(tree,"ShaderNodeVectorMath",-1050,302)
    offset.operation="ADD"
    offset.inputs[1].default_value=(.5,.5,0.)
    tree.links.new(scaled,offset.inputs[0])
    tex=node(tree,"ShaderNodeTexImage",-835,315,"Contains modified Copernicus Sentinel data 2026")
    tex.image=bpy.data.images.load(str(REF/"hinterland.png"),check_existing=True)
    tex.extension="EXTEND"
    tree.links.new(offset.outputs[0],tex.inputs["Vector"])
    detail=noise(tree,pos,.46,3,-1020,-104)
    colours=ramp(tree,detail,[(.25,'818777'),(.7,'fffffc')],-760,-104)
    value=mix(tree,'MULTIPLY',tex.outputs['Color'],colours,.65,-382,360)
    tree.links.new(value,bs.inputs['Base Color'])
    bs.inputs['Specular IOR Level'].default_value=.14
    # In the distance, resolve the light/dark rhythm of blocks with physical
    # metre-spaced shader coordinates instead of many millions of window objects.
    for key,light,dark in [('newtown','b2b2ac','34444a'),('factory','d2d1ca','59636d'),
                           ('village','a4a19d','5e5850'),('towers','939a9d','2d3f4b')]:
        surface(key,light,.52,.09,('ffc890',0,.064))
        tree,bs=shader(key)
        geom=node(tree,"ShaderNodeNewGeometry",-1590,340)
        sep=node(tree,'ShaderNodeSeparateXYZ',-1395,329)
        tree.links.new(geom.outputs['Position'],sep.inputs[0])
        def periodic(coord,factor,limit,y):
            k=math_node(tree,'MULTIPLY',coord,factor,-933,y)
            wave=math_node(tree,'SINE',k,0,-751,y)
            return math_node(tree,'GREATER_THAN',wave,limit,-564,y)
        horizontal=math_node(tree,'ADD',sep.outputs[0],sep.outputs[1],-1133,465)
        window=periodic(horizontal,1.824,-.38 if key!="towers" else -.7,501)
        row=periodic(sep.outputs[2],2.0268 if key!='factory' else 1.653,-.18,266)
        mask=math_node(tree,'MULTIPLY',window,row,-358,365)
        value=mix(tree,'MIX',rgb(light),rgb(dark),mask,-135,380)
        tree.links.new(value,bs.inputs['Base Color'])
        rough=mix(tree,'MIX',rgb((.66,)*3),rgb((.23,)*3),mask,-158,128)
        tree.links.new(rough,bs.inputs['Roughness'])
        # Scattered warm, unoccupied and cooler panes at blue hour.
        factor=noise(tree,geom.outputs['Position'],.2,1,-836,-125)
        lights=ramp(tree,factor,[(.535,"070606"),(.59,"4b331f"),(.64,"ffd296")],-491,-96)
        lamps=mix(tree,'MULTIPLY',lights,mask,1.,-148,-182)
        tree.links.new(lamps,bs.inputs["Emission Color"])
        daylight_keys(bs.inputs["Emission Strength"],0.,.64)


def terrain():
    regional_material()
    b=Batch()
    b.slab("farmland",FLAT.difference(CAMPUS.buffer(33.)),.021)
    b.emit("Yungu outskirts | 校外地表",RELIEF,source="Contains modified Copernicus Sentinel data 2026")
    # Common coordinate grid with fewer vertices on the horizon. Its flat
    # central undersheet lies beneath the channel bed and never cuts the water.
    t=np.r_[np.arange(0,1401,140),1430.,1435.,np.arange(1443.,4250.,24.),np.arange(4260.,22001.,99.)]
    t=np.r_[-t[:0:-1],t]
    x,y=np.meshgrid(t,t)
    z=elevations(x,y)-.037
    z[np.maximum(abs(x),abs(y))<1434]=-6.1
    n=len(t)
    verts=np.stack((x,y,z),axis=-1).reshape(-1,3)
    a=np.arange(n*n,dtype=int).reshape(n,n)[:-1,:-1].ravel()
    quads=np.stack([a,a+1,a+n+1,a+n],axis=1)
    cut=np.maximum(abs(verts[a,0]),abs(verts[a,1]))<5084.
    b.indexed("farmland",verts.tolist(),quads[cut].tolist(),True)
    b.indexed("hills",verts.tolist(),quads[~cut].tolist(),True)
    b.emit("Hangzhou · 44 km relief | 杭州地形",RELIEF,origin=(0.,0.,0.),
           source="AWS Terrain Tiles / Tilezen · elevations relative to design datum +5.7 m",
           outer_spacing_m=99.,inner_spacing_m=24.,height_scale=1.)
    b.slab('water',RIVERS.intersection(CAMPUS_GROUND),.04)
    b.emit('Canals | 周边河道',RELIEF)


def freeways():
    b=Batch()
    # Local roads are draped on the flat collar. The double elevated road to
    # the north follows the OSM centre lines, with estimated deck elevations.
    local=buffer_ways(CITY_ROADS).intersection(CAMPUS_GROUND)
    b.slab('asphalt',local,.047)
    for i,(path,width) in CITY_ROADS.items():
        if width<6:continue
        for sign in (-1,1):
            band_along(b,"paint",path.offset_curve(sign*(width*.5-.39)),.15,.061,local)
    b.emit('District roads | 校外道路',DISTRICT)
    rng=Random(55)
    for i,(path,width) in ELEVATED.items():
        slab=path.buffer(width*.5,cap_style='flat',quad_segs=4)
        b.slab("asphalt",slab,9.59,8.4,"granite")
        b.slab("stone",path.buffer(.327*width,cap_style="flat"),8.52,7.61)
        for sign in (-1,1):
            parapet=path.offset_curve(sign*(width*.5-.121))
            b.slab("wall",parapet.buffer(.175,cap_style="flat"),10.5,9.5)
            band_along(b,"paint",path.offset_curve(sign*(width*.5-.84)),.176,9.627)
            if width>9:
                for run in curves(path.offset_curve(sign*width*.146)):
                    for d in np.arange(.1,run.length-5.41,13.):
                        b.line('paint',run.interpolate(d).coords[0],run.interpolate(d+5.4).coords[0],9.625,.164,.049)
        for d in np.arange(10,path.length,28.8):
            p=path.interpolate(d)
            q=path.interpolate(d+.4)
            a=atan2(q.y-p.y,q.x-p.x)
            b.box("stone",p.x,p.y,3.75,1.62,3.91,8.,a)
            b.box("granite",p.x,p.y,7.53,2.62,width*.649,1.04,a)
        for d in np.arange(rng.random()*41,path.length-8,rng.uniform(47.,71.)):
            p=path.interpolate(d)
            q=path.interpolate(d+.3)
            a=atan2(q.y-p.y,q.x-p.x)
            b.box(rng.choice(["warm","white","ivory","edge","roofdark","lineblue"]),p.x,p.y,10.32,5.,1.87,1.33,a)
            b.box("shadowglass",p.x,p.y,11.04,2.81,1.765,.69,a)
    b.emit("Northern viaduct | 高架背景",DISTRICT,tuple(ELEVATED),approximate_deck_m=9.59)


def neighbours():
    """OSM outlines just beyond the university. Their elevations are estimates."""
    b=Batch()
    for i,p in EXTERIOR.items():
        if p.is_empty:continue
        x,y=p.centroid.coords[0]
        adjacent=abs(x)<525
        h=11.88 if x<250 else 16.55
        if not adjacent:h=63.42 if x>1000 and y<0 else 7.63
        if WAYS[i]["tags"].get("building")=="greenhouse":h=4.1
        b.slab("roof",p,h,.024,("wall" if adjacent else "newtown"))
        b.slab("roofdark",p.buffer(-1.55,join_style='mitre'),h+.14)
        if adjacent:
            b.slab("paving",p.buffer(4.8,join_style="mitre").difference(STREET),.028)
            for e in edges(b,p,4):
                n=max(1,round(e.length/4.1))
                for k in range(round(h/4)):
                    e.pane("glass3",.45,e.length-.48,.062,1.+k*4.,3.71+4*k)
                    e.strip("brick",.084,.54+4*k,.17,.93)
                for a in range(n+1):
                    e.bar('ivory',.47+(e.length-.94)*a/n,.149,h*.5,.38,.31,h)
                e.strip('stone',.147,h,.595,.53)
                if e.length>16:
                    e.bar('offsite',e.length*.54,-3.5,h+.69,5.9,3.7,1.24)
        elif h>10:
            b.box('stone',x,y,h+1.,11.,7.6,2.01)
        b.emit("Neighbour · "+str(i),DISTRICT,[i],height_basis="visual estimate")


def skyline():
    """Infer skyline groups from local reflectance maxima and winter shadows.

    The satellite cannot resolve narrow footprints. Each neutral peak is only a
    candidate for a proxy envelope. OSM and the entire campus override this pass.
    """
    rng=Random(10708)
    green,water,roof,shadow=COVER.transpose(2,0,1)
    density=gaussian_filter(roof,1.05)
    shade=gaussian_filter(shadow,2.15)
    peaks=(density==maximum_filter(density,4)) & (density>.235)
    candidates=np.argwhere(peaks)
    x=(candidates[:,1]-511.5)*10
    y=(511.5-candidates[:,0])*10
    z=elevations(x,y)
    include=(np.hypot(x,y)<4880)&(z<69)&~shapely.contains_xy(UNSUITABLE,x,y)
    b=Batch()
    total=0
    kept=[]
    for (iy,ix),xp,yp,zp in zip(candidates[include],x[include],y[include],z[include]):
        if ix<10 or iy<10 or ix>=1014 or iy>=1014:continue
        vicinity=hypot(xp,yp)<1700
        district=shade[iy-7:iy+2,ix-5:ix+4].max()
        strip=[shade[iy-j,ix-round(.285*j)] for j in range(2,9)]
        winter=max(strip)
        tall=(district>.21 and winter>.12) or (district>.14 and winter>.104 and density[iy,ix]<.64)
        around=density[iy-2:iy+3,ix-2:ix+3]
        wide=float(np.mean(around[2,:])-np.mean(around[:,2]))>=-.025
        a=rng.uniform(-.065,.065)+(0 if wide or tall else pi/2)
        if tall:
            level=round(12+min(17.,winter*66)+rng.uniform(-2.8,1.9))
            height=round(level*3.05,2)
            w,d=rng.uniform(26.,44.),rng.uniform(12.4,18.4)
            material=rng.choice(['newtown','newtown','towers'])
        elif district>.09:
            w,d=rng.uniform(25.,39.),rng.uniform(11.,18.)
            height=rng.randint(5,11)*3.15
            material=rng.choice(['newtown','village'])
        elif density[iy,ix]>.52:
            w,d=rng.uniform(25.,46.),rng.uniform(14.,27.)
            height=rng.randint(2,5)*3.81
            material='factory'
        else:
            w,d=rng.uniform(18.,30.),rng.uniform(11.,17.)
            height=rng.randint(2,4)*3.23
            material='village'
        if vicinity:
            sx,sy=(w,d) if wide or tall else (d,w)
            outline=box(xp-.43*sx,yp-.43*sy,xp+.43*sx,yp+.43*sy)
            if UNSUITABLE.intersects(outline):continue
            kept.append(outline)
            b.slab('slate',outline.buffer(3.5,join_style='mitre'),zp+.027)
        total+=1
        b.box(material,xp,yp,zp+height*.5-2.1,w,d,height+4.2,a)
        b.box('roof',xp,yp,zp+height+.09,w+.29,d+.34,.38,a)
        if tall or vicinity:
            b.box('roofdark',xp,yp,zp+height+.38,w-1.87,d-1.48,.3,a)
            b.box('stone',xp,yp,zp+height+1.35,w*.29,d*.55,2.256,a)
        if vicinity and tall:
            for edge in [-1,1]:
                for along in [-.42,-.085,.089,.42]:
                    xx=xp+along*w*cos(a)-edge*d*.50*sin(a)
                    yy=yp+along*w*sin(a)+edge*d*.50*cos(a)
                    b.box('warm',xx,yy,zp+height*.5,1.72,1.13,height+.27,a)
                for f in np.arange(3.,height-.25,3.05):
                    b.box('stone',xp-edge*d*.533*sin(a),yp+edge*d*.533*cos(a),zp+f,w-.8,1.07,.24,a)
    print('Regional peaks represented as skyline masses',total)
    b.emit("Surrounding neighbourhoods | 天际线体量推估",HORIZON,origin=(0.,0.,0.),
           source="Contains modified Copernicus Sentinel data 2026",proxies=total,
           caution="Visual context only. Neither surveyed footprints nor surveyed building heights.")
    return kept


def build():
    if WEB:return
    terrain()
    freeways()
    neighbours()
    occupied=skyline()
    globals()['CONTEXT_BUILDINGS']=merge([*occupied,*EXTERIOR.values()])
