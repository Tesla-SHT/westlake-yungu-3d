"""Calibrated-looking interior finishes and fixtures for the studio stage."""
from math import pi
import bpy
from mathutils import Vector

from meshkit import MAT, collection
from surfaces import surface,shader,rgb,node,noise,bump,scale_vec,texture,ramp,plug

COLOURS={
    'paint':'e8e6df','bright':'f9f8f6','ceiling':'dfdfdc','plaster':'ddd8cf','pebble':'aeaba4',
    'linen':'d1c7ae','sand':'bd9b73','cocoa':'7e593e','edging':'979797','mat':'373942',
    'technical':'4c5152','ink':'22262c','lacquer':'22252a','black':'101116','concrete':'9d9994',
    'deep':'17191c','backdrop':'0e2133','frost':'c0dadc','steelBlue':'386278','chrome':'c1c5c7',
    'bronze':'b69674','brass':'bc8946','ivory':'ece9de','chalk':'eeebdf','board':'153834',
    'teal':'009788','lapis':'154a97','orange':'e9692c','apricot':'dc8340','lime':'92ad35',
    'scarlet':'b33129','cherry':'931e1a','redCarpet':'802a28','rose':'d09186','peacock':'146978',
    'paleBlue':'678996','brightBlue':'225bb8','darkBlue':'102d5d','navy':'16283e',
    'rope':'989a93','yellow':'f2b718','green':'406953','turquoise':'30a5b4','marine':'0e6a8a',
    'greySeat':'57575a','padded':'4a4e54','seat':'7c8287','fawn':'b7937c','parchment':'dfccaa',
    'ribbon':'184467','page':'cbc2a4','pillow':'c6c6c8','clay':'915339','pen':'374350',
    'ceilingBlack':'282522','pot':'fdfaf2','twig':'565c32','soil':'472f1e','fern':'296332',
    'broad':'235725','sprout':'689b33','calathea':'274c35','sheen':'49703e','blossom':'e4b7ac',
    'chalkBlue':'a5ccdf','dove':'a6b0b3','signBlue':'004d89','puff':'ebdecd','rubber':'28282a',
    'vinyl':'80a9c5','climbing':'3158a7','climbing2':'507fc9','padBlue':'245ca9',
    'brick':'bd5d3a','softRed':'924035','shell':'dedacd','panelBlue':'6593be',
    'audio':'1a191d','foam':'252423','matWhite':'d3d1c4','poolTile':'6dc5d8',
    'steel':'898d8b','reflector':'f7f4e2','soot':'2d3538','paper':'efece3','chalkGrey':'7c807d',
    'lobbyTan':'b59374','fileBlue':'1c72ba','pageWhite':'eee8cf','cover0':'ae8a57',
    'cover1':'593e2e','cover2':'a24438','cover3':'164053','cover4':'597b8b','cover5':'2f5853',
    'cover6':'928768','cover7':'d2c1a4','cover8':'b2b0a3','cover9':'ba7f37','cover10':'243140',
    'cover11':'a8b8c1','cover12':'b5b88f','cover13':'5c4b59','cover14':'382f2c','cover15':'e9e2d3',
}
GLOW={
    'led':('fff9f0',7.1),'linear':('ffecdb',11.6),'strip':('fff5df',5.7),
    'cold':('e5f3ff',8.9),'panel':('fdf7ed',3.7),'lamp':('ffc26e',8.4),
    'sconce':('ffbc71',2.66),'skylight':('edf8ff',6.4),'cyan':('93eaff',1.04),
    'exit':('a8ffbd',1.44),'pixel':('90d8ff',1.6),'screen':('547586',.49),
    'goldLed':('ffbd69',5.1),'emergency':('e5513c',1.08),
    'shadeWindow':('f6faff',2.1),'displayWhite':('e7edef',.91),
}


def textile(label,col,amount=.2):
    mat=surface(label,col,.71)
    tree,bs=shader(label)
    bs.inputs['Sheen Weight'].default_value=.208
    pos=node(tree,'ShaderNodeTexCoord',-937,57).outputs['Object']
    fac=noise(tree,pos,198.,2,-715,82)
    bump(tree,bs,fac,.17,.0018,19,-129)
    c=rgb(col)
    color=ramp(tree,fac,[(.12,tuple(x*(1-amount) for x in c[:3])),
                         (.84,tuple(x*(1+amount) for x in c[:3]))],-371,164)
    tree.links.new(color,bs.inputs['Base Color'])
    return mat


def timber(key,asset,colour,roughness,span,gain,variation=.63,coat=.11):
    surface(key,colour,roughness,.012,coat=coat)
    tree,bs=shader(key)
    pos=node(tree,'ShaderNodeTexCoord',-1574,36).outputs['Object']
    coordinates=scale_vec(tree,pos,1./span,-1325,54)
    tex=texture(tree,coordinates,asset,-1104,51,projection='BOX')
    colored=scale_vec(tree,tex,gain,-824,77)
    mix=node(tree,'ShaderNodeMixRGB',-401,193)
    mix.inputs[0].default_value=variation
    mix.inputs[1].default_value=rgb(colour)
    tree.links.new(colored,mix.inputs[2])
    tree.links.new(mix.outputs[0],bs.inputs["Base Color"])
    bump(tree,bs,tex,.146,.0013,101,-172)
    return bs


def clear_glass(key, tint,amount=.086):
    mat=surface(key,tint,.122,.49,coat=.344)
    tree,bs=shader(key)
    mix=node(tree,'ShaderNodeMixShader',700,91)
    p=node(tree,'ShaderNodeBsdfTransparent',396,412)
    p.inputs[0].default_value=(.974,.989,.999,1.)
    mix.inputs[0].default_value=amount
    tree.links.new(p.outputs[0],mix.inputs[1])
    tree.links.new(bs.outputs['BSDF'],mix.inputs[2])
    tree.links.new(mix.outputs[0],tree.nodes.get('Material Output').inputs['Surface'])
    mat.diffuse_color=(*rgb(tint)[:3],amount)
    return mat


def pool():
    surface('water','55bfcc',.156,.039,coat=.46)
    tree,bs=shader('water')
    bs.inputs['IOR'].default_value=1.333
    bs.inputs['Transmission Weight'].default_value=.755
    bs.inputs['Coat Roughness'].default_value=.071
    pos=node(tree,'ShaderNodeNewGeometry',-1361,34).outputs["Position"]
    drift=node(tree,'ShaderNodeVectorMath',-1104,45,'Wave translation')
    drift.operation='ADD'
    tree.links.new(pos,drift.inputs[0])
    for f,v in [(5950,(0,0,0)),(6071,(.486,-.104,.123))]:
        drift.inputs[1].default_value=v
        drift.inputs[1].keyframe_insert('default_value',frame=f)
    coords=scale_vec(tree,drift.outputs[0],(1.,2.94,1.),-902,111)
    waves=noise(tree,coords,1.65,3,-628,121)
    bump(tree,bs,waves,.394,.041,142,-111)
    surface('ripple','4dcee1',.188,.11)
    tree,bs=shader('ripple')
    coords=node(tree,'ShaderNodeTexCoord',-1014,89).outputs["Object"]
    cells=node(tree,'ShaderNodeTexVoronoi',-821,62)
    cells.feature='DISTANCE_TO_EDGE'
    tree.links.new(coords,cells.inputs['Vector'])
    cells.inputs['Scale'].default_value=2.71
    pattern=ramp(tree,cells.outputs[0],[(0.,'95eeed'),(.052,'4ac3d3'),(.51,'438fb8')],-512,49)
    tree.links.new(pattern,bs.inputs['Base Color'])
    tree.links.new(pattern,bs.inputs['Emission Color'])
    bs.inputs['Emission Strength'].default_value=.36


def build():
    MAT.clear()
    polished={'lacquer','ink','vinyl','frost','panelBlue','pot','poolTile','chalkBlue','board','cover0',
              'technical','signBlue','matWhite','pebble','bright','ivory','yellow','white','fawn','shell'}
    metal={'chrome':(.185,.85),'edging':(.281,.68),'steel':(.319,.594),'bronze':(.301,.59),
           'brass':(.228,.74),'enamel':(.19,.29),'soot':(.33,.41)}
    for k,c in COLOURS.items():
        r,m=metal.get(k,(.273 if k in polished else .615,.013))
        surface(k,c,r,m,coat=.17 if k in polished else 0.)
    for name,col in [('carpet','918a7e'),('headboard','afaaa2'),('felt','76818a'),
                     ('seatBrown','80685a'),('redSeat','9d2324'),('blueSeat','233746'),
                     ('curtain','321b20'),('plum','562836'),('moss','588461'),('oat','dacaae')]:
        textile(name,col,.35)
    for key,(col,power) in GLOW.items():
        mat=surface(key,col,.25)
        _,bs=shader(key)
        bs.inputs['Emission Color'].default_value=rgb(col)
        bs.inputs['Emission Strength'].default_value=power
        # The scene uses area photometry. Thin strips remain visible in
        # reflections without creating thousands of secondary light samples.
        mat.cycles.emission_sampling='NONE'
    for params in [
        ('maple','oak_veneer_03','d8b283',.333,1.66,(1.01,.931,.822),.65),
        ('oak','white_oak_veneer','c9955d',.434,1.25,(2.36,1.91,1.36),.78),
        ('honey','oak_veneer_03','dc9851',.352,2.414,(.916,.677,.413),.72),
        ('walnut','natural_walnut_veneer','935f40',.329,1.46,(1.11,.74,.481),.74),
        ('stained','natural_walnut_veneer','6d3e2b',.336,1.9,(.584,.366,.248),.72),
        ('ash','white_oak_veneer','d8c2a6',.473,1.75,(2.72,2.66,2.35),.59),
        ('planks','wood_floor','ad7549',.277,3.82,(2.42,2.02,1.71),.761,.212),
        ('gymFloor','oak_wood_planks','e7b466',.247,2.731,(2.41,2.65,2.514),.52,.295),
        ('polished','granite_tile','bfb9af',.203,2.41,(1.38,1.32,1.29),.28,.24),
        ('terrazzo','granite_tile','d1c8b8',.244,1.84,(1.21,1.165,1.14),.31),
    ]:
        timber(*params)
    clear_glass('glass','8ba6b5',.143)
    clear_glass('clear','ccd8de',.079)
    pool()


def lighting(scene):
    world=bpy.data.worlds.new("Studio · 天光")
    world.use_nodes=True
    scene.world=world
    tree=world.node_tree
    bg=tree.nodes.get('Background')
    tex=node(tree,'ShaderNodeTexCoord',-1120,129)
    separate=node(tree,'ShaderNodeSeparateXYZ',-887,171)
    tree.links.new(tex.outputs['Normal'],separate.inputs[0])
    mapper=node(tree,'ShaderNodeMapRange',-674,151)
    tree.links.new(separate.outputs['Z'],mapper.inputs[0])
    mapper.inputs['From Min'].default_value=-.74
    mapper.inputs['From Max'].default_value=.59
    colour=ramp(tree,mapper.outputs[0],[(0.,'8bb4e8'),(.49,'e2edfa'),(.61,'f1f4ed'),(1.,'babcae')],-410,100)
    tree.links.new(colour,bg.inputs[0])
    bg.inputs[1].default_value=2.65
    data=bpy.data.lights.new('Sun through glazing | 斜照','SUN')
    data.energy=3.81
    data.angle=.075
    data.color=(1.,.846,.689)
    ob=bpy.data.objects.new(data.name,data)
    ob.location=(0,0,21.)
    ob.rotation_mode='QUATERNION'
    for start,direction,energy in [(3971,(.812,-.493,-.722),3.81),
                                   (4618,(.36,-1.,-.717),3.94),
                                   (4768,(.24,-.30,-1.),4.95),
                                   (5330,(.782,-.216,-.855),3.817)]:
        ob.rotation_quaternion=Vector(direction).to_track_quat('-Z','Y')
        ob.keyframe_insert(data_path='rotation_quaternion',frame=start)
        data.energy=energy
        data.keyframe_insert(data_path='energy',frame=start)
    from activity import channels
    for controller in [data,ob]:
        for f in channels(controller):
            for k in f.keyframe_points:
                k.interpolation='CONSTANT'
    collection("01 · Studio light | 采光").objects.link(ob)
    scene.use_nodes=True
    tree=scene.node_tree
    tree.nodes.clear()
    src=node(tree,'CompositorNodeRLayers',-614,118)
    glare=node(tree,'CompositorNodeGlare',-294,124,'Diffusion')
    glare.glare_type='FOG_GLOW'
    glare.quality='MEDIUM'
    for name,val in [('Threshold',2.54),('Size',.32),('Smoothness',.42),('Strength',.078)]:
        if name in glare.inputs:
            glare.inputs[name].default_value=val
    tree.links.new(src.outputs['Image'],glare.inputs[0])
    tree.links.new(glare.outputs[0],node(tree,'CompositorNodeComposite',147,111).inputs[0])
