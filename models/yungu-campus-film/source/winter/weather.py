"""Overcast sky, winter sun, practicals and depth-dependent air."""
from math import radians
import bpy
from mathutils import Vector

from activity import channels
from surfaces import node,math_node,mix,image_data,rgb,scale_vec
from meshkit import MAT
from .cameras import BLUE,END,PROJECT


AIR_DAY=(1.006,1.102,1.195,1.)
AIR_BLUE=(.093,.151,.268,1.)


def hold(socket,day,night):
    for f,value in [(1,day),(BLUE-1,day),(BLUE,night),(END,night)]:
        socket.default_value=value
        socket.keyframe_insert(data_path='default_value',frame=f)


def constant(owner):
    if owner and owner.animation_data:
        for channel in channels(owner):
            for k in channel.keyframe_points:
                k.interpolation='CONSTANT'


def environment(scene):
    world=bpy.data.worlds.new('Cloudbreak · 雪天')
    world.use_nodes=True
    scene.world=world
    g=world.node_tree
    g.nodes.clear()
    coord=node(g,'ShaderNodeTexCoord',-1317,81)
    m=node(g,'ShaderNodeMapping',-1091,37)
    m.inputs['Rotation'].default_value[2]=1.675
    g.links.new(coord.outputs['Generated'],m.inputs[0])
    sky=node(g,'ShaderNodeTexEnvironment',-858,201,'Snow Field 2 · Poly Haven')
    sky.image=image_data('snow_field_2_puresky_4k.hdr')
    g.links.new(m.outputs[0],sky.inputs[0])
    other=node(g,'ShaderNodeTexEnvironment',-861,-214,'Kloofendal Overcast · Poly Haven')
    other.image=image_data('kloofendal_overcast_puresky_4k.hdr')
    g.links.new(m.outputs[0],other.inputs[0])
    light=mix(g,'MIX',sky.outputs[0],other.outputs[0],.221,-506,144)
    hold(light.node.inputs[0],.292,.673)
    clip=node(g,'ShaderNodeVectorMath',-284,174,'Soft disc')
    clip.operation='MINIMUM'
    clip.inputs[1].default_value=(3.,3.,3.)
    g.links.new(light,clip.inputs[0])
    tint=scale_vec(g,clip.outputs[0],1.,-32,222)
    hold(tint.node.inputs[1],(1.242,1.311,1.384),(.108,.177,.33))
    path=node(g,'ShaderNodeLightPath',-326,-205)
    strength=math_node(g,'MULTIPLY_ADD',path.outputs['Is Camera Ray'],.413,6,-123)
    strength.node.inputs[2].default_value=1.
    # The sky is effectively at infinity. Match its lowest band to the
    # scattering colour used on distant geometry in the composite.
    axis=node(g,'ShaderNodeSeparateXYZ',-781,-519)
    g.links.new(coord.outputs['Generated'],axis.inputs[0])
    elevation=math_node(g,'ABSOLUTE',axis.outputs['Z'],0.,-528,-483)
    band=node(g,'ShaderNodeMapRange',-224,-461,'Horizon falloff')
    band.interpolation_type='SMOOTHSTEP'
    band.inputs['From Min'].default_value=.006
    band.inputs['From Max'].default_value=.165
    band.inputs['To Min'].default_value=1.
    band.inputs['To Max'].default_value=0.
    g.links.new(elevation,band.inputs['Value'])
    mask=math_node(g,'MULTIPLY',band.outputs[0],path.outputs['Is Camera Ray'],44,-435)
    horizon=mix(g,'MIX',tint,AIR_DAY,mask,245,207)
    def visible(colour):
        return tuple(c/1.413 for c in colour[:3])+(1.,)
    hold(horizon.node.inputs[2],visible(AIR_DAY),visible(AIR_BLUE))
    bg=node(g,'ShaderNodeBackground',493,207)
    g.links.new(horizon,bg.inputs['Color'])
    g.links.new(strength,bg.inputs['Strength'])
    output=node(g,'ShaderNodeOutputWorld',762,200)
    g.links.new(bg.outputs[0],output.inputs[0])
    constant(g)
    sun=next(o for o in scene.objects if o.type=='LIGHT' and o.data.type=='SUN')
    sun.animation_data_clear()
    sun.data.animation_data_clear()
    sun.rotation_quaternion=Vector((.589,-.683,-.61)).to_track_quat('-Z','Y')
    sun.data.angle=radians(17.3)
    sun.data.color=(1.,.889,.741)
    for t,energy in [(1,1.74),(BLUE-1,1.74),(BLUE,.039),(END,.039)]:
        sun.data.energy=energy
        sun.data.keyframe_insert('energy',frame=t)
    constant(sun.data)


def atmosphere(scene):
    comp=scene.node_tree
    comp.animation_data_clear()
    # The opening drone view is above the heavier ground mist.
    extinction=comp.nodes['Aerial perspective'].inputs[1]
    city=comp.nodes['Past the campus'].inputs[1]
    for view in PROJECT:
        clear=view.shot.slug in ('first-snow','rooftops')
        extinction.default_value=-.000247 if clear else (-.00059 if view.colour=='blue' else -.000823)
        city.default_value=820. if clear else 575.
        for socket in (extinction,city):
            socket.keyframe_insert(data_path='default_value',frame=view.shot.start)
    comp.nodes['City atmosphere'].inputs[1].default_value=-.000793
    hold(comp.nodes['Atmosphere'].inputs[2],AIR_DAY,AIR_BLUE)
    hold(comp.nodes['Chroma'].inputs['Saturation'],.968,1.079)
    glow=comp.nodes['Lens bloom']
    for entry,a,b in [('Threshold',1.71,1.38),('Strength',.101,.133),('Size',.356,.429)]:
        hold(glow.inputs[entry],a,b)
    constant(comp)
    scene.view_settings.look='AgX - Medium High Contrast'
    scene.view_settings.exposure=.247
    scene.view_settings.gamma=1.


def warm_windows(scene):
    for i in range(8):
        mat=MAT['glass'+str(i)]
        tree=mat.node_tree
        bs=tree.nodes.get('Principled BSDF')
        bs.inputs['Emission Color'].default_value=rgb('ffbb77')
        for fc in channels(tree):
            if 'default_value' not in fc.data_path:
                continue
            dusk=fc.evaluate(BLUE)
            for k in fc.keyframe_points:
                k.co.y=dusk*(.181 if k.co.x<BLUE else 1.337)
            fc.update()
    for key in ['lineLight','gardenLED','streetLED','wallLight','pinlight','towerLight','lantern','glowLine']:
        if key not in MAT:
            continue
        tree=MAT[key].node_tree
        if not tree.animation_data:
            continue
        for fc in channels(tree):
            if 'default_value' not in fc.data_path:
                continue
            high=fc.evaluate(BLUE)
            for k in fc.keyframe_points:
                if k.co.x<BLUE:
                    k.co.y=max(.116*high,k.co.y)
            fc.update()
    for ob in scene.objects:
        if ob.type!='LIGHT' or ob.data.type=='SUN' or not ob.data.animation_data:
            continue
        early=ob.name.startswith(('Gate','E10 · Arcade','E0 · Recess','Garden'))
        if not early:
            continue
        for fc in channels(ob.data):
            if fc.data_path!='energy':
                continue
            high=fc.evaluate(BLUE)
            for k in fc.keyframe_points:
                if k.co.x<BLUE:
                    k.co.y=.151*high
                elif ob.name.startswith('Gate · Inscription'):
                    k.co.y=high*.785
                elif ob.name.startswith('Gate'):
                    k.co.y=high*1.173
            fc.update()


def build(scene):
    environment(scene)
    atmosphere(scene)
    warm_windows(scene)
