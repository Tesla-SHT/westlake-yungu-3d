"""Lighting designed for the last wide pull-back.

The reference is a much later hour than the five low passes. The lamps,
occupancy, colours and light distribution are a lighting design. Only the road
centre lines and the resulting perspective are geographically constrained.
"""
from math import cos, sin, pi
from pathlib import Path
import json
from tempfile import TemporaryDirectory

import bpy
import cv2
import numpy as np
from shapely import LineString,box

from activity import channels
from meshkit import MAT,REF,Batch
from surfaces import node,shader,scale_vec,rgb,surface
from siteplan import WALKS,CUSTOM_BRIDGES,ROADS,smooth_line
from .exterior import NIGHT

CUT=NIGHT[-1].start
END=NIGHT[-1].end
GROUP='53 · Final aerial | 灯火云谷'
WIDTH={'motorway':11.4,'trunk':11.5,'primary':11.4,'secondary':10.3,
       'tertiary':7.7,'unclassified':6.6}
POWER={'motorway':.196,'trunk':.827,'primary':.884,'secondary':.883,
       'tertiary':.761,'unclassified':.397}


def final(socket,value):
    """Hold the current state before the last cut, even for unanimated inputs."""
    socket.keyframe_insert('default_value',frame=CUT-1)
    socket.default_value=value
    socket.keyframe_insert('default_value',frame=CUT)
    socket.keyframe_insert('default_value',frame=END)


def steps(tree):
    if tree and tree.animation_data and tree.animation_data.action:
        for channel in channels(tree):
            for key in channel.keyframe_points:
                if key.co.x>=CUT-1:
                    key.interpolation='CONSTANT'


def illumination(key,amount,colour=None):
    tree,bs=shader(key)
    if colour:
        if bs.inputs['Emission Color'].is_linked:
            raise ValueError('Linked colour on '+key)
        final(bs.inputs['Emission Color'],rgb(colour))
    final(bs.inputs['Emission Strength'],amount)
    steps(tree)


def atmosphere(scene):
    graph=scene.node_tree
    final(graph.nodes['Aerial perspective'].inputs[1],-.000034)
    final(graph.nodes['Past the campus'].inputs[1],1285.)
    final(graph.nodes['City atmosphere'].inputs[1],-.000189)
    final(graph.nodes['Atmosphere'].inputs[2],(.059,.082,.142,1.))
    final(graph.nodes['Chroma'].inputs['Saturation'],1.031)
    bloom=graph.nodes['Lens bloom']
    for key,value in [('Threshold',1.34),('Strength',.213),('Size',.467)]:
        final(bloom.inputs[key],value)
    steps(graph)
    world=scene.world.node_tree
    background=next(n for n in world.nodes if n.type=='BACKGROUND')
    prev=background.inputs['Color'].links[0].from_socket
    night=scale_vec(world,prev,1.,365,623)
    night.node.label='After dusk · night fill'
    final(night.node.inputs[1],(.721,.748,.726))
    world.links.new(night,background.inputs['Color'])
    steps(world)


def additional(tree,colour,power):
    output=next(n for n in tree.nodes if n.type=='OUTPUT_MATERIAL')
    source=output.inputs['Surface'].links[0].from_socket
    radiance=node(tree,'ShaderNodeEmission',1285,-958,'Night interior')
    tree.links.new(colour,radiance.inputs['Color'])
    radiance.inputs['Strength'].default_value=0.
    final(radiance.inputs['Strength'],power)
    add=node(tree,'ShaderNodeAddShader',1513,373,'After dusk')
    tree.links.new(source,add.inputs[0])
    tree.links.new(radiance.outputs[0],add.inputs[1])
    output.location=(1792,374)
    tree.links.new(add.outputs[0],output.inputs[0])
    steps(tree)


def interiors(scene):
    # A continuous horizontal band on the teaching buildings and library,
    # fewer lights in residential blocks. Never turn whole buildings into a
    # single light source. Retain the bay-by-bay variation in the glazing.
    gains={'03':.926,'04':.913,'05':.823,'06':1.158,'07':.48,'08':.037,
           '10':.001,'11':.002,'12':.043,'13':.138,'14':.792,'15':.123}
    rng=np.random.default_rng(201890)
    for obj in sorted(scene.objects,key=lambda o:o.name):
        if obj.type!='MESH':
            continue
        group=obj.users_collection[0].name[:2]
        if group not in gains or not any(m and m.name.startswith('Curtain wall') for m in obj.data.materials):
            continue
        obj['Aerial luminance']=round(gains[group]*rng.uniform(.624,1.297),5)
    for i,amount in enumerate((.054,.963,.116,1.63,2.24,.275,2.69,3.27)):
        key='glass'+str(i)
        tree,bs=shader(key)
        final(bs.inputs['Emission Strength'],[.002,.007,.003,.012,.023,.007,.093,.276][i])
        prop=node(tree,'ShaderNodeAttribute',695,-862,'Occupancy')
        prop.attribute_type='OBJECT'
        prop.attribute_name='Aerial luminance'
        warm=[(.816,.937,1.),(.876,.949,.971),(1.,.831,.521),
              (1.,.846,.591),(1.,.892,.678)][i%5]
        colour=scale_vec(tree,prop.outputs['Fac'],warm,1022,-925)
        additional(tree,colour,amount)
        MAT[key].cycles.emission_sampling='NONE'
    for key,level,colour in [
            ('domeCap',2.139,'fff2a7'),('beacon',4.407,'ffdc92'),('beaconShade',1.482,'e0b982'),
            ('beaconCap',5.621,'ffeec7'),('columns',1.224,'ffcc71'),('asphalt',.064,None),
            ('towers',.273,None),('newtown',.197,None),('village',.289,None),('factory',.326,None),
            ('sodium',4.27,None),('Warm city lights',1.167,None),
            ('lineLight',13.244,None),('glowLine',26.2,None),('glowBand',1.58,None),
            ('towerLight',14.118,None),('streetLED',16.47,None),('gardenLED',24.47,None),
            ('fieldA',.272,'8ae858'),('fieldB',.301,'a5e65b'),('track',.096,'f27456'),
            ('court',.816,'70e8dc'),('court2',.436,'72c2f6'),('tennis',.482,'52ffa2')]:
        if key in MAT:
            illumination(key,level,colour)
    for key in ('beacon','beaconCap'):
        tree,bs=shader(key)
        lamp=bs.inputs['Emission Color']
        for frame,hexcode in ((CUT,'ead6ff'),(7423,'f1dbff'),(7475,'fff2a8'),(END,'ffdf8c')):
            lamp.default_value=rgb(hexcode)
            lamp.keyframe_insert('default_value',frame=frame)
        for fc in channels(tree):
            if fc.data_path==lamp.path_from_id('default_value'):
                for k in fc.keyframe_points:
                    if k.co.x>=CUT:
                        k.interpolation='LINEAR'
    # Retain large pools around the portico and the tower.
    for light in bpy.data.lights:
        if not light.animation_data or not light.name.startswith(('E0 · ','E12 · ','Arcade','Gate')):
            continue
        for curve in channels(light):
            if curve.data_path!='energy':
                continue
            amount=curve.evaluate(CUT-1)*(4.73 if light.name.startswith('E0') else 2.55)
            curve.keyframe_points.insert(CUT,amount).interpolation='CONSTANT'
            curve.keyframe_points.insert(END,amount,options={'REPLACE'}).interpolation='CONSTANT'
            curve.update()


def line_is_north(coordinates):
    return min(p[1] for p in coordinates)>395.


def centre_lines():
    database=json.loads((REF/'city-arteries.json').read_text('utf8'))
    for wid,kind,coordinates in database['segments']:
        cls=kind.removesuffix('_link')
        gain=.061 if cls=='motorway' and line_is_north(coordinates) else POWER[cls]
        width=WIDTH[cls]*(.614 if kind.endswith('_link') else 1.)
        line=LineString(coordinates)
        if abs(line.centroid.x)<540 and 500.<line.centroid.y<566. and cls!='motorway':
            gain=1.472
            width=11.86
        yield line,width,gain,cls=='motorway'
    for name,(route,width) in CUSTOM_BRIDGES.items():
        if 'North' not in name:
            yield route,width,.172,False
    for name in ['Ring north rim','Gate east','Gate west']:
        line,w=ROADS[name]
        yield line,w,.114,False
    # The two sides of the north bridge and its garden steps.
    for x in (-21.63,11.43):
        yield LineString([(x,252.),(x,375.)]),3.7,.656,False
    for key,(path,width) in WALKS.items():
        if isinstance(key,str) and key.startswith(('North','Garden')):
            yield path,width,.127,False
    # The garden west of the north axis is unresolved in the OSM parcel.
    # These two light strings follow the bends visible in the closing shot.
    for points in [
            [(-81,481),(-111,455),(-141,414),(-146,383),(-119,368),(-64,361)],
            [(-88,485),(-70,451),(-62,423),(-74,397),(-68,369),(-58,359)]]:
        yield smooth_line(points),1.55,.421,False


def sample_lamps(entries):
    points=[]
    rng=np.random.default_rng(92308)
    for line,width,gain,elevated in entries:
        pts=np.array(line.coords)
        origin=pts[:-1]
        direction=np.diff(pts,axis=0)
        lengths=np.linalg.norm(direction,axis=1)
        tangents=direction/np.maximum(lengths,.0001)[:,None]
        cumulative=np.r_[0.,np.cumsum(lengths)]
        spacing=13.72 if width<4. else rng.uniform(28.,39.)
        along=np.arange(rng.uniform(0.,min(spacing,line.length*.84)),line.length,spacing)
        idx=np.searchsorted(cumulative,along,side='right')-1
        local=origin[idx]+tangents[idx]*(along-cumulative[idx])[:,None]
        hand=(-1.)**np.arange(len(along))
        local+=(.436*width)*hand[:,None]*np.column_stack((-tangents[idx,1],tangents[idx,0]))
        power=rng.uniform(.607,1.297,len(local))*gain
        points.append(np.column_stack((local,power,np.full(len(local),9.49 if elevated else 0.))))
    return np.concatenate(points)


def atlas(entries,lamps,full):
    """Metre-scaled direct radiance and overlapping sodium pools on asphalt."""
    span,n,bottom=(16384.,4096,-13312.) if full else (2880.,2880,-1440.)
    k=n/span
    patch=box(-span*.5,bottom,span*.5,bottom+span)
    cache=np.zeros((n,n),'u1')
    jitter=np.zeros_like(cache)
    def pixel(points):
        return np.rint((np.asarray(points)+[span/2,-bottom])*k-.5).astype('i4')
    for line,w,energy,highway in entries:
        if not line.intersects(patch):
            continue
        brightness=round(140*energy)
        width=max(1,round(w*k))
        cv2.polylines(cache,[pixel(line.coords)],False,brightness,width,cv2.LINE_AA)
    pos=pixel(lamps[:,:2])
    good=(pos[:,0]>0)&(pos[:,0]<n)&(pos[:,1]>0)&(pos[:,1]<n)
    for (u,v),power in zip(pos[good],lamps[good,2]):
        cv2.circle(jitter,(int(u),int(v)),max(1,round(4.*k)),int(min(255,268*power)),-1,cv2.LINE_AA)
    line=cv2.GaussianBlur(cache,(0,0),max(.47,k*1.5))
    pool=cv2.GaussianBlur(jitter,(0,0),max(.9,k*4.62))
    result=cv2.addWeighted(line,.763,pool,1.23,0.)
    if not full:
        result=cv2.addWeighted(result,.936,cv2.GaussianBlur(cache,(0,0),5.87),.183,0.)
    with TemporaryDirectory() as tmp:
        name='regional-night.png' if full else 'local-night.png'
        path=Path(tmp)/name
        assert cv2.imwrite(str(path),np.flipud(result))
        image=bpy.data.images.load(str(path))
        image.colorspace_settings.name='Non-Color'
        image.pack()
        image.filepath_raw='//textures/'+name
    return image,span,bottom


def ground_shader(key,data,strength):
    image,span,bottom=data
    tree,bs=shader(key)
    pos=node(tree,'ShaderNodeNewGeometry',-974,-1590).outputs['Position']
    coord=scale_vec(tree,pos,1./span,-733,-1675)
    translate=node(tree,'ShaderNodeVectorMath',-526,-1661)
    translate.operation='ADD'
    translate.inputs[1].default_value=(.5,-bottom/span,0.)
    tree.links.new(coord,translate.inputs[0])
    layer=node(tree,'ShaderNodeTexImage',-281,-1662,'Night road network · OSM')
    layer.image=image
    layer.extension='CLIP'
    tree.links.new(translate.outputs[0],layer.inputs['Vector'])
    bright=scale_vec(tree,layer.outputs[0],(1.,.359,.089),54,-1581)
    additional(tree,bright,strength)
    MAT[key].cycles.emission_sampling='NONE'


def roof_lights(b,rng):
    # Model a sparse selection of office roof lighting on the existing
    # Sentinel-derived building proxies. These are accents, not signs.
    block=bpy.data.objects['Surrounding neighbourhoods | 天际线体量推估'].data
    material=block.materials.find('roof')
    count=0
    for face in block.polygons:
        if face.material_index!=material or face.normal.z<.92:
            continue
        x,y,z=face.center
        if y>-1210. or z<19. or abs(x)>.493*(1450.-y):
            continue
        far=y<-2440.
        if rng.random()>(.119 if far else .047):
            continue
        corners=[block.vertices[i].co for i in face.vertices]
        tint=rng.choice(['night-amber','night-white','night-blue'],p=[.46,.46,.08])
        intensity=.691 if far else .441
        border=list(zip(corners,corners[1:]+corners[:1]))
        for p,q in border:
            b.line(tint,p,q,z+.44,intensity,1.35*intensity)
        if z>51. and rng.random()<.38:
            for p in corners:
                b.line(tint,p,(x,y),p.z+.74,.386,.545)
                b.box(tint,p.x,p.y,p.z-8.,.34,.41,16.)
        count+=1
    print('Lighting treatments on distant blocks',count,flush=True)


def frontage(lamps):
    """Small area lights drawn as emissive faces at the height of each road."""
    from backdrop import elevations
    rng=np.random.default_rng(41990)
    for code,colour,energy in [('honey','ffb766',18.23),('ice','daf0ff',22.13),
                               ('ruby','ff4d2e',7.93),('amber','ffbf6e',4.47),
                               ('white','d5f1ff',5.27),('blue','5f99ff',4.11)]:
        m=surface('night-'+code,'35291f',.82,emission=(colour,energy,energy))
        m.node_tree.animation_data_clear()
        m.cycles.emission_sampling='NONE'
    b=Batch()
    floor=elevations(lamps[:,0],lamps[:,1])
    for (x,y,gain,deck),base in zip(lamps,floor):
        dist=np.hypot(x,y)
        if dist>12900. or (dist>2200. and gain<.45 and rng.random()<.65):
            continue
        if y>800. and abs(x)>1250.:
            continue
        h=base+deck+(6.29 if gain>.247 else 2.21)
        size=(.492+min(dist,2250.)*.000111)*(.365+gain)*rng.uniform(.69,1.32)
        if y<-1800.:
            size*=max(.341,1.-(-y-1800.)*.000145)
        if y>565. and deck>5.:
            size*=.255
        if gain<.235:
            size*=.908
        warm=.731 if dist<2070. else .387
        colour='night-honey' if rng.random()<warm else 'night-ice'
        b.face(colour,[(x-size,y,h),(x,y,h+size*.863),(x+size,y,h),(x,y,h-size*.863)])
        if gain>.24 and rng.random()<.391:
            u,v=x+rng.uniform(-3.,3.),y+rng.uniform(-3.,3.)
            z=base+deck+1.31
            c='night-ruby' if rng.random()<.45 else 'night-ice'
            b.face(c,[(u-size,v,z),(u,v,z+size*.527),(u+size,v,z),(u,v,z-size*.527)])
    # Point lights around the grass, the crossing and sports field remain
    # legible at the half-pixel scale of this high camera only.
    for sign in (-1.,1.):
        for y in np.arange(260.,375.,12.78):
            b.box('night-honey',-5.4+sign*16.85,y,3.57,.914,.984,.847)
    for angle in np.linspace(-pi*.91,pi*.89,49):
        b.box('night-honey',111.5*cos(angle),111.5*sin(angle),4.,.734,.739,.698)
    for x in (411.,497.):
        for y in (-264.,-126.):
            b.box('night-ice',x,y,15.54,1.541,1.256,1.673)
    roof_lights(b,rng)
    obj=b.emit('City at night | 外围灯阵',GROUP,origin=(0.,0.,0.),
               credit='© OpenStreetMap contributors · ODbL. Estimated luminous footprints.')
    obj.visible_shadow=False
    obj.visible_diffuse=False
    obj.visible_transmission=False
    obj.visible_glossy=False
    for f,hide in ((0,True),(CUT-1,True),(CUT,False),(END,False)):
        obj.hide_render=hide
        obj.keyframe_insert('hide_render',frame=f)
        obj.hide_viewport=hide
        obj.keyframe_insert('hide_viewport',frame=f)
    steps(obj)
    print('Regional lamps',len(lamps),len(obj.data.polygons),'emitters',flush=True)


def build(scene):
    cv2.setNumThreads(2)
    scene.frame_set(CUT-36)
    atmosphere(scene)
    interiors(scene)
    entries=list(centre_lines())
    lamps=sample_lamps(entries)
    nearby=atlas(entries,lamps,False)
    distant=atlas(entries,lamps,True)
    for key,energy in [('asphalt',1.014),('meadow',.241),('paving',.767),
                       ('sidewalk',.477),('track',.297),('turf',.221)]:
        ground_shader(key,nearby,energy)
    for key in ('hills','farmland'):
        ground_shader(key,distant,.386)
    frontage(lamps)
    scene.frame_set(0)
