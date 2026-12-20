"""Four lighting states and camera support."""
from math import pi, radians, cos, sin
import math
import os
import bpy
from mathutils import Vector, Quaternion

from meshkit import collection, WEB
from schedule import DAY_END, GOLD_END, LAST, NEAR, FAR, FPS, cues, animate_socket
from surfaces import node, plug, math_node, mix, rgb, daylight_keys, image_data

RIG = "00 · Camera department | 镜头"
LIGHTS = "01 · Sun & practicals | 光照"
SUN=(.828,-.288,.419)
WEST=(-.801,-.366,.284)


def sun():
    data=bpy.data.lights.new('Directional sun','SUN')
    obj=bpy.data.objects.new('Sun | 上午与斜阳',data)
    collection(LIGHTS).objects.link(obj)
    obj.location=(0,-5,230)
    obj.rotation_mode='QUATERNION'
    morning=((.802,.479,.32),6.07,.914,(1.,.841,.677))
    day=(SUN,5.51,1.21,(1.,.883,.742))
    late=(WEST,6.36,1.06,(1.,.758,.515))
    night=(WEST,0.,1.06,(1.,.758,.515))
    for f,(direction,power,diameter,tint) in cues(day,late,night,morning):
        obj.rotation_quaternion=(-Vector(direction)).to_track_quat('-Z','Y')
        obj.keyframe_insert(data_path='rotation_quaternion',frame=f)
        data.energy=power
        data.angle=radians(diameter)
        data.color=tint
        for attr in ('energy','angle','color'):
            data.keyframe_insert(data_path=attr,frame=f)
    return obj


def practical(name,location,power,colour=(1,.63,.32),radius=1.2,area=None):
    if WEB: return
    data=bpy.data.lights.new(name,'AREA' if area else 'POINT')
    if area:
        data.shape='RECTANGLE'
        data.size,data.size_y=area
    else:
        data.shadow_soft_size=radius
    data.color=colour
    obj=bpy.data.objects.new(name,data)
    collection(LIGHTS).objects.link(obj)
    obj.location=location
    for frame,energy in [(1,0),(GOLD_END,0),(GOLD_END+1,power),(LAST,power)]:
        data.energy=energy
        data.keyframe_insert(data_path="energy",frame=frame)
    return obj


def environment(scene):
    world=bpy.data.worlds.new('Clouds & blue hour · Poly Haven')
    world.use_nodes=True
    scene.world=world
    tree=world.node_tree
    tree.nodes.clear()
    pos=node(tree,'ShaderNodeTexCoord',-1250,260).outputs['Generated']
    backgrounds=[]
    for j,(filename,radians_z,limit,gain,tint) in enumerate([
        ('kloofendal_48d_partly_cloudy_puresky_4k.hdr',.049,3.,1.823,(1.,1.,1.)),
        ('qwantani_late_afternoon_puresky_4k.hdr',2.93,4.3,1.98,(1.,.96,.93)),
        ('qwantani_dusk_2_puresky_4k.hdr',2.28,4,.49,(.273,.406,.789))]):
        y=660-j*515
        mapping=node(tree,'ShaderNodeMapping',-1014,y)
        mapping.inputs['Rotation'].default_value[2]=radians_z
        if j==0:
            neutral=(0.,0.,radians_z)
            animate_socket(mapping.inputs['Rotation'],neutral,neutral,neutral,(0.,0.,-.78))
        tree.links.new(pos,mapping.inputs[0])
        hdr=node(tree,'ShaderNodeTexEnvironment',-768,y,('Day','Low sun','Blue hour')[j])
        hdr.image=image_data(filename)
        tree.links.new(mapping.outputs[0],hdr.inputs[0])
        clip=node(tree,'ShaderNodeVectorMath',-460,y,'Limit solar disc')
        clip.operation='MINIMUM'
        clip.inputs[1].default_value=(limit,limit,limit)
        tree.links.new(hdr.outputs['Color'],clip.inputs[0])
        multiplier=node(tree,'ShaderNodeVectorMath',-235,y)
        multiplier.operation='MULTIPLY'
        multiplier.inputs[1].default_value=tuple(c*gain for c in tint)
        if j==0:
            animate_socket(multiplier.inputs[1],(gain,)*3,(gain,)*3,(gain,)*3,(1.355,)*3)
        tree.links.new(clip.outputs[0],multiplier.inputs[0])
        backgrounds.append(multiplier.outputs[0])
    daytime=mix(tree,'MIX',*backgrounds[:2],0,4,441)
    animate_socket(daytime.node.inputs[0],0.,1.,1.)
    sky=mix(tree,'MIX',daytime,backgrounds[2],0,274,331)
    daylight_keys(sky.node.inputs[0],0.,1.)
    path=node(tree,'ShaderNodeLightPath',-270,-259)
    bg=node(tree,'ShaderNodeBackground',576,350)
    tree.links.new(sky,bg.inputs['Color'])
    strength=math_node(tree,'ADD',
                math_node(tree,'MULTIPLY',path.outputs['Is Camera Ray'],1.1,0,-117),.88,207,22)
    tree.links.new(strength,bg.inputs['Strength'])
    output=node(tree,'ShaderNodeOutputWorld',845,350)
    tree.links.new(bg.outputs[0],output.inputs['Surface'])
    sun()


def composite(scene):
    scene.use_nodes=True
    scene.view_layers[0].use_pass_z=True
    graph=scene.node_tree
    graph.nodes.clear()
    raw=node(graph,'CompositorNodeRLayers',-1060,150,'Beauty & raw Z')
    # Height haze for distant topography. Preserve real sky pixels at infinity.
    def fn(operation,a,b,x,y,title):
        m=node(graph,"CompositorNodeMath",x,y,title)
        m.operation=operation
        plug(graph,m.inputs[0],a)
        plug(graph,m.inputs[1],b)
        return m.outputs[0]
    z=raw.outputs['Depth']
    # Short optical path in the forecourt and progressively thicker air over
    # the off-campus ridges. Cap the depth before the exponential at infinity.
    distance=fn('MINIMUM',z,25000.,-900,-67,'Optical Z, metres')
    a=fn('MULTIPLY',distance,-.000057,-706,-16,'Aerial perspective')
    animate_socket(a.node.inputs[1],-.000057,-.000082,-.000052,-.000075)
    beyond=fn('SUBTRACT',distance,877.,-706,-199,'Past the campus')
    reach=fn('MAXIMUM',beyond,0.,-528,-173,'Far field')
    b=fn('MULTIPLY',reach,-.000205,-340,-156,'City atmosphere')
    falloff=fn('ADD',a,b,-146,-10,'Air by depth')
    extinction=fn('POWER',math.e,falloff,24,-12,'Extinction')
    air=fn('SUBTRACT',1.,extinction,216,-9,'Haze amount')
    sky=fn('LESS_THAN',z,46000.,26,-215,'Keep sky')
    alpha=fn('MULTIPLY',air,sky,410,-42,'Haze mask')
    haze=node(graph,'CompositorNodeMixRGB',618,158,'Atmosphere')
    graph.links.new(alpha,haze.inputs[0])
    graph.links.new(raw.outputs['Image'],haze.inputs[1])
    animate_socket(haze.inputs[2],(.704,.821,1.01,1),(.877,.814,.725,1),(.113,.156,.244,1),(.892,.808,.725,1))
    grade=node(graph,'CompositorNodeHueSat',857,161,'Chroma')
    animate_socket(grade.inputs['Saturation'],1.073,1.088,1.091,1.036)
    graph.links.new(haze.outputs[0],grade.inputs['Image'])
    glow=node(graph,'CompositorNodeGlare',1073,156,'Lens bloom')
    glow.glare_type='FOG_GLOW'
    glow.quality='HIGH'
    # Blender 4.5 has socket-based glare settings.
    for name,value in [('Threshold',1.7),('Strength',.093),('Size',.36),('Smoothness',.23)]:
        if name in glow.inputs:glow.inputs[name].default_value=value
    graph.links.new(grade.outputs[0],glow.inputs[0])
    final=node(graph,'CompositorNodeComposite',1312,156)
    graph.links.new(glow.outputs[0],final.inputs[0])
    # Additional output is connected to pre-grade Z, never to display RGB.
    depth=node(graph,'CompositorNodeMapRange',-655,-557,'1 near · 0 at 1600 m')
    depth.inputs['From Min'].default_value=NEAR
    depth.inputs['From Max'].default_value=FAR
    depth.inputs['To Min'].default_value=1.
    depth.inputs['To Max'].default_value=0.
    depth.use_clamp=True
    graph.links.new(z,depth.inputs[0])
    file=node(graph,'CompositorNodeOutputFile',-243,-578,'Depth PNG')
    file.base_path="//renders/depth"
    file.format.file_format="PNG"
    file.format.color_mode='BW'
    file.format.color_depth="16"
    file.format.compression=26
    file.format.color_management='OVERRIDE'
    file.format.view_settings.view_transform='Raw'
    file.format.view_settings.look='None'
    file.file_slots[0].path='Yungu_'
    file.format.view_settings.exposure=0.
    file.format.view_settings.gamma=1.
    file.file_slots[0].save_as_render=False
    graph.links.new(depth.outputs[0],file.inputs[0])


def settings(scene):
    scene.name="Yungu · 云谷校区"
    scene.unit_settings.system='METRIC'
    scene.unit_settings.scale_length=1
    scene.render.engine='CYCLES'
    scene.render.fps=FPS
    scene.render.fps_base=1.
    scene.frame_start=1
    scene.frame_end=LAST
    scene.render.resolution_x=3840
    scene.render.resolution_y=2160
    scene.render.resolution_percentage=100
    scene.render.use_persistent_data=True
    scene.render.use_border=False
    scene.render.image_settings.file_format='PNG'
    scene.render.image_settings.color_mode='RGB'
    scene.render.image_settings.color_depth='8'
    scene.render.image_settings.compression=20
    scene.render.film_transparent=False
    scene.render.filepath="//renders/rgb/Yungu_"
    scene.render.use_overwrite=False
    scene.render.dither_intensity=0.
    scene.cycles.samples=64
    scene.cycles.use_auto_tile=False
    scene.cycles.use_denoising=True
    scene.cycles.use_adaptive_sampling=True
    scene.cycles.adaptive_threshold=.04
    scene.cycles.adaptive_min_samples=6
    scene.cycles.max_bounces=5
    scene.cycles.diffuse_bounces=2
    scene.cycles.glossy_bounces=3
    scene.cycles.transmission_bounces=3
    scene.cycles.transparent_max_bounces=6
    scene.cycles.volume_bounces=0
    scene.cycles.sample_clamp_indirect=5.
    scene.cycles.blur_glossy=.5
    scene.cycles.use_animated_seed=False
    scene.cycles.caustics_reflective=False
    scene.cycles.caustics_refractive=False
    scene.view_settings.view_transform='AgX'
    scene.view_settings.look='AgX - Medium High Contrast'
    scene.view_settings.exposure=.046
    scene.view_settings.gamma=1
    environment(scene)
    composite(scene)


def set_pose(obj,loc,target):
    obj.location=loc
    obj.rotation_mode='QUATERNION'
    obj.rotation_quaternion=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y')


def camera(name,loc,target,lens,shift=0,ratio=None):
    data=bpy.data.cameras.new(name)
    data.clip_start=.12
    data.clip_end=52000.
    data.lens=lens
    data.sensor_fit='HORIZONTAL'
    data.sensor_width=36.
    data.shift_y=shift
    data.passepartout_alpha=1.
    data.display_size=1.8
    obj=bpy.data.objects.new(name,data)
    collection(RIG).objects.link(obj)
    set_pose(obj,loc,target)
    return obj


def scout_cameras():
    camera("Scout · South axis",(-5.0,-687.65,105.8),(-5.45,312.35,105.8),31.55,-.2443).data.shift_x=-.00279
    camera("Scout · Gate",(-5.65,-514.925,1.732),(-5.65,-455.,1.732),14.916,.063)
    camera("Scout · North",(-6,492,51),(-2,90,21),50)
    camera("Scout · Treetops",(-391,-538,337),(22,28,4),37)
    camera("Scout · Inner court",(-92,-67,1.64),(1,4,9),28)
    camera("Scout · Columns",(-12,4,1.65),(54.6,23.55,6.6),26)
    camera("Scout · Waterfront",(290,230,8),(68,179,12),37)
    camera("Scout · Library",(63,101,51),(-89,195,34),39)
    camera("Scout · Bend",(-87.5,77,1.65),(-112,7,5.2),23)
    camera("Scout · Colonnade",(27.25,-.4,1.65),(57,-15.4,4),21)
    camera("Scout · Flight",(343,425,447),(0,21,12),43)
    camera("Scout · Skyline",(-162,311,117),(-4,15,5),26)
    cam=camera("Scout · Plan",(0,2,1590),(0,2,0),35)
    cam.data.type='ORTHO'
    cam.data.ortho_scale=2130
