"""Film materials, with a compact base-colour fallback for the web model."""
import os
from math import pi, sin, cos, radians
from pathlib import Path
import bpy
from mathutils import Vector

from meshkit import MAT, ASSETS, WEB, collection
from schedule import GOLD_END, LAST


def rgb(value):
    if isinstance(value,(list,tuple)):
        return (*value,1.) if len(value)==3 else tuple(value)
    def linear(c):
        v = int(c,16)/255
        return v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4
    return tuple(linear(value[i:i+2]) for i in (0,2,4))+(1.,)


def node(tree,kind,x,y,name=""):
    ob = tree.nodes.new(kind)
    ob.location = (x,y)
    if name:
        ob.name = name
        ob.label = name
    return ob


def plug(tree, socket, value):
    if isinstance(value,bpy.types.NodeSocket):
        tree.links.new(value,socket)
    else:
        socket.default_value = value


def shader(key):
    tree = MAT[key].node_tree
    return tree,tree.nodes.get("Principled BSDF")


def daylight_keys(socket,day,evening):
    # One shared changeover on a cut. No interpolated exposure sweep.
    for frame,value in [(1,day),(GOLD_END,day),(GOLD_END+1,evening),(LAST,evening)]:
        socket.default_value=value
        socket.keyframe_insert(data_path="default_value",frame=frame)


def surface(key, colour, rough=.6, metal=0., emission=None, label="", coat=0.):
    mat = bpy.data.materials.new(label or key)
    MAT[key] = mat
    mat.use_nodes = True
    tree,bs = shader(key)
    bs.location = (460,100)
    tree.nodes.get("Material Output").location = (825,100)
    mat.diffuse_color = rgb(colour)
    mat.metallic = metal
    mat.roughness = rough
    bs.inputs["Base Color"].default_value = rgb(colour)
    bs.inputs["Roughness"].default_value = rough
    bs.inputs["Metallic"].default_value = metal
    bs.inputs["Coat Weight"].default_value=coat
    bs.inputs["Coat Roughness"].default_value=.125
    if emission:
        bs.inputs["Emission Color"].default_value = rgb(emission[0])
        if WEB:
            bs.inputs["Emission Strength"].default_value=0
        else:
            daylight_keys(bs.inputs["Emission Strength"],*emission[1:])
    return mat


def ramp(tree,fac,pairs,x,y,name=""):
    node_ramp = node(tree,"ShaderNodeValToRGB",x,y,name)
    ramp = node_ramp.color_ramp
    e0,e1 = ramp.elements
    e0.position,e0.color = pairs[0][0],rgb(pairs[0][1])
    e1.position,e1.color = pairs[-1][0],rgb(pairs[-1][1])
    for t,c in pairs[1:-1]:
        ramp.elements.new(t).color = rgb(c)
    tree.links.new(fac,node_ramp.inputs['Fac'])
    return node_ramp.outputs['Color']


def math_node(tree,op,a,b,x=0,y=0):
    k=node(tree,'ShaderNodeMath',x,y)
    k.operation=op
    plug(tree,k.inputs[0],a)
    plug(tree,k.inputs[1],b)
    return k.outputs[0]


def mix(tree,kind,a,b,fac,x,y):
    k=node(tree,"ShaderNodeMixRGB",x,y)
    k.blend_type=kind
    for j,v in enumerate([fac,a,b]):
        plug(tree,k.inputs[j],v)
    return k.outputs[0]


def scale_vec(tree,source,s,x,y):
    vec=node(tree,"ShaderNodeVectorMath",x,y)
    vec.operation="MULTIPLY"
    plug(tree,vec.inputs[0],source)
    plug(tree,vec.inputs[1],s if isinstance(s,tuple) else (s,s,s))
    return vec.outputs[0]


def noise(tree,source,scale,detail,x,y,rough=.56):
    k=node(tree,'ShaderNodeTexNoise',x,y)
    k.inputs['Scale'].default_value=scale
    k.inputs['Detail'].default_value=detail
    k.inputs['Roughness'].default_value=rough
    tree.links.new(source,k.inputs['Vector'])
    return k.outputs[0]


def bump(tree,bs,fac,amount,distance,x=200,y=-190):
    b=node(tree,"ShaderNodeBump",x,y)
    b.inputs["Strength"].default_value=amount
    b.inputs["Distance"].default_value=distance
    tree.links.new(fac,b.inputs["Height"])
    tree.links.new(b.outputs[0],bs.inputs["Normal"])
    return b


def image_data(filename,non_colour=False):
    f=ASSETS/filename
    if not f.is_file():
        raise FileNotFoundError(f"Missing {f}. Use fetch_materials.py before the film build.")
    img=bpy.data.images.load(str(f),check_existing=True)
    if non_colour: img.colorspace_settings.name='Non-Color'
    return img


def texture(tree,coords,key,x,y,mode="diff",projection="FLAT"):
    t=node(tree,"ShaderNodeTexImage",x,y,key+" · "+mode)
    t.image=image_data(f"{key}_{mode}_2k.jpg",mode!='diff')
    t.projection=projection
    if projection=="BOX":
        t.projection_blend=.22
    plug(tree,t.inputs["Vector"],coords)
    return t.outputs[0]


def real_surface(key,asset,width,lo,hi,mean,high,macro=None,relief=.3,
                 box_mapping=False,slabs=False,mode="diff"):
    """Constrain scanned albedo to the colour and lightness measured in the visual study."""
    tree,bs=shader(key)
    geom=node(tree,"ShaderNodeNewGeometry",-1720,280)
    point=geom.outputs["Position"]
    if box_mapping:
        point=node(tree,'ShaderNodeTexCoord',-1720,-120).outputs['Object']
    coords=scale_vec(tree,point,1./width,-1510,340)
    albedo=texture(tree,coords,asset,-1300,340,mode,"BOX" if box_mapping else "FLAT")
    colour=ramp(tree,albedo,[(mean,lo),(high,hi)],-950,390,"Albedo range")
    if macro:
        patch=noise(tree,point,macro[0],4,-1240,-40)
        blotches=ramp(tree,patch,[(.24,macro[1]),(.56,macro[2]),(.77,macro[3])],-980,-40)
        colour=mix(tree,"MULTIPLY",colour,blotches,macro[4],-620,310)
    # Object-space box projection uses a height bump. Flat pavement and lawn
    # use the actual CC0 OpenGL surface normal in world space.
    if not box_mapping:
        normal=texture(tree,coords,asset,-740,-490,'nor_gl')
        normal_map=node(tree,'ShaderNodeNormalMap',-370,-520)
        normal_map.space='WORLD'
        normal_map.inputs['Strength'].default_value=relief
        tree.links.new(normal,normal_map.inputs['Color'])
        tree.links.new(normal_map.outputs[0],bs.inputs['Normal'])
    elif relief:
        bump(tree,bs,albedo,relief,.045)
    if slabs:
        tile=node(tree,'ShaderNodeTexBrick',-495,-36,'Paving joints · 900 × 450 mm')
        tile.offset=.5
        tile.offset_frequency=2
        tile.inputs['Color1'].default_value=rgb('f8f8f4')
        tile.inputs['Color2'].default_value=rgb('d5d3d3')
        tile.inputs['Mortar'].default_value=rgb('585551')
        tile.inputs['Scale'].default_value=1.
        tile.inputs['Brick Width'].default_value=.9
        tile.inputs['Row Height'].default_value=.45
        tile.inputs['Mortar Size'].default_value=.0031
        tile.inputs['Mortar Smooth'].default_value=.0009
        tree.links.new(point,tile.inputs['Vector'])
        colour=mix(tree,'MULTIPLY',colour,tile.outputs['Color'],.84,-92,340)
        b=bump(tree,bs,tile.outputs['Color'],.29,.004)
        tree.links.new(normal_map.outputs[0],b.inputs['Normal'])
    tree.links.new(colour,bs.inputs['Base Color'])


def mottled(key,low,high,scale=1,detail=3,strength=0,depth=.004):
    tree,bs=shader(key)
    pos=node(tree,"ShaderNodeNewGeometry",-745,300).outputs["Position"]
    fac=noise(tree,pos,scale,detail,-515,310)
    colour=ramp(tree,fac,[(.23,low),(.78,high)],-210,340)
    tree.links.new(colour,bs.inputs["Base Color"])
    if strength:
        bump(tree,bs,noise(tree,pos,77,2,-234,-142),strength,depth)


def leaf_surface(key,shade,sun):
    surface(key,sun,.54)
    if WEB: return
    tree,bs=shader(key)
    pos=node(tree,"ShaderNodeNewGeometry",-1020,170).outputs["Position"]
    fac=noise(tree,pos,.71,2,-785,350)
    random=node(tree,"ShaderNodeObjectInfo",-755,30).outputs["Random"]
    combined=math_node(tree,'ADD',fac,math_node(tree,'MULTIPLY',random,.24,-555,0),-377,98)
    colour=ramp(tree,combined,[(.278,shade),(.829,sun)],-180,403,"Crown variation")
    tree.links.new(colour,bs.inputs['Base Color'])
    bs.inputs['Specular IOR Level'].default_value=.23
    translucency=node(tree,'ShaderNodeBsdfTranslucent',400,330)
    tree.links.new(colour,translucency.inputs["Color"])
    mixer=node(tree,'ShaderNodeMixShader',808,294)
    mixer.inputs[0].default_value=.42
    tree.links.new(bs.outputs[0],mixer.inputs[1])
    tree.links.new(translucency.outputs[0],mixer.inputs[2])
    tree.nodes['Material Output'].location=(1080,240)
    tree.links.new(mixer.outputs[0],tree.nodes["Material Output"].inputs[0])


def water():
    surface('water','255552',.104,.17,coat=.19)
    if WEB: return
    tree,bs=shader("water")
    bs.inputs["IOR"].default_value=1.334
    bs.inputs["Specular IOR Level"].default_value=.75
    p=node(tree,'ShaderNodeNewGeometry',-1650,50).outputs['Position']
    ripple=scale_vec(tree,p,(.84,2.85,1),-1390,-40)
    stripe=node(tree,"ShaderNodeTexNoise",-1110,57,"Moving wind ripples")
    stripe.noise_dimensions='4D'
    for f,w in [(1,0.),(LAST,13.74)]:
        stripe.inputs['W'].default_value=w
        stripe.inputs['W'].keyframe_insert(data_path='default_value',frame=f)
    stripe.inputs['Scale'].default_value=2.08
    stripe.inputs['Detail'].default_value=3
    stripe.inputs['Roughness'].default_value=.54
    tree.links.new(ripple,stripe.inputs[0])
    dist=noise(tree,p,.21,4,-1220,470)
    a=ramp(tree,dist,[(.2,'10231e'),(.58,'213932'),(.8,'3a4f40')],-880,483)
    tree.links.new(a,bs.inputs['Base Color'])
    coarse=noise(tree,scale_vec(tree,p,(1.,.53,1.),-1120,-314),1.24,3,-850,-314)
    heights=mix(tree,'MIX',coarse,stripe.outputs[0],.46,-360,0)
    height=bump(tree,bs,heights,.36,.036,0,0)
    # Persistent soft sky reflections at both grazing and overhead incidence.
    bs.inputs['Coat Roughness'].default_value=.095
    tree.links.new(height.outputs[0],bs.inputs['Coat Normal'])


def palette():
    for key,colour,rough,metal in [
        ('ivory','e5e4df',.48,.08),('white','eff0ed',.43,.09),('pearl','d2d4d5',.36,.48),
        ('flashing','aeb5bc',.31,.61),('fin','edece6',.4,.51),('warm','e1d9cd',.55,.12),
        ('aluminium','88929a',.27,.76),('gasket','34404a',.47,.44),('joint','6a6b69',.75,.1),
        ('seam','8e9291',.71,.12),('dark','1b252b',.64,.18),('edge','636b72',.28,.75),
        ('soffit','c89560',.53,.13),('oak','a5734b',.55,0),('brick','a54d35',.58,.18),
        ('copper','c16a45',.41,.48),('peach','e5a16c',.48,.28),('amber','dc862a',.47,.18),
        ('sunset','df7045',.61,.09),('clay','b76450',.64,.02),('jade','718884',.46,.38),
        ('charcoal','59606a',.52,.34),('stone','bebbb1',.59,0),('glaze','466470',.12,.55),
        ('roof','a1a2a0',.75,.13),('roofdark','555e61',.74,.21),('condenser','747c82',.52,.39),
        ('panel','344b62',.21,.58),('columns','d4d4ce',.54,.1),('gold','c19a52',.33,.74),
        ('asphalt','515052',.84,0),('sidewalk','aaa7a0',.72,0),('slate','777a7d',.68,.01),
        ('paving','cfcbc3',.64,.02),('granite','b2b0a9',.71,.02),('wall','c7c3b9',.59,.12),
        ('trim','c0bfb4',.76,0),('paint','e6e4d9',.74,.02),('yellow','ebbd53',.72,.02),
        ('soil','685441',.92,0),('mulch','534532',.9,0),('turf','749342',.9,0),
        ('meadow','7b8c43',.93,0),('bank','716d60',.88,.02),('gravel','acaaa7',.89,0),
        ('track','b55745',.8,0),('court','3a9cb2',.71,0),('court2','5582ae',.7,0),
        ('tennis','208579',.79,0),('fieldA','507e33',.85,0),('fieldB','63943a',.85,0),
        ('bark','66513b',.98,0),('willow','615344',.93,0),('twig','50402a',.85,0),
        ('whitewash','c6c6bb',.86,0),('reed','977948',.9,0),('wood','76513c',.7,0),
        ('beacon','dedbd4',.269,.713),('beaconShade','83878b',.29,.86),
        ('beaconCap','dcd9cc',.4,.54),('smoke','485158',.58,.14),
        ('solar','263957',.25,.69),('woods','455b32',.96,0),('hills','516046',.97,0),
        ('midtown','a7aaa8',.86,0),('offsite','848d86',.93,0),('lakefloor','163a3d',.9,0),
        ('lineblue','285988',.39,.18),('rubber','222527',.86,.1),('navy','223143',.72,0),
        ('sage','708778',.8,0),('linen','e6dcc3',.86,0),('red','a73623',.46,.25),
        ('rose','cb5c6b',.62,0),('skin','ba8864',.77,0),('hair','221b19',.71,0),
        ('petal','e9b4bf',.46,0),('pollen','e9b857',.59,0),('lily','3a753d',.38,0)
    ]:
        surface(key,colour,rough,metal)
    for i,colour in enumerate(['1a303a','1c3742','283f49','344a53','465861','5e6c71','67777c','859395']):
        surface(f'glass{i}',colour,.104+i*.015,.39,('ffd6a4',0,[.008,.06,.014,.13,.22,.045,.5,.82][i]),
                label=f'Curtain wall {i+1:02d}',coat=.36)
    for key,colour,rough,metal,dusk in [
        ('atrium','243c45',.1,.42,.48),('nightglass','394954',.19,.34,1.48),
        ('skylight','637f89',.18,.34,.18),('shadowglass','21333a',.136,.42,.05),
        ('darkglass','12232c',.175,.4,.024),('frost','bec4c0',.25,.2,.34),
        ('screen','b7bbc2',.23,.61,.175)]:
        surface(key,colour,rough,metal,('ffcd8e',0,dusk),coat=.34)
    for key,colour,day,dusk in [('pinlight','ffdeb0',.11,8),('lineLight','ffe0ab',.16,5),
                    ('gardenLamp','ffd59e',.05,11),('wallLight','ffc184',0,2.878),
                    ('coolLight','deecff',.04,3.2),('lantern','ffce82',.12,1.85),
                    ('towerLight','ffe6b2',0,1.12)]:
        surface(key,'e7e3d7',.44,.12,(colour,day,dusk))
    for i,(a,b) in enumerate([('062809','70953a'),('153a0b','92ac32'),('0c2d15','769040'),
               ('273410','a6b055'),('122c0a','548536'),('142c1b','598654'),('304610','c7c75e'),
               ('162e10','8caa3d'),('36471d','b0bd58'),('142d0d','709236'),('283d13','8da848'),
               ('54251e','ab5435'),('173917','6a8e45'),('224d14','98b14b')]):
        leaf_surface(f'leaf{i}',a,b)
    water()
    clear_panel('transparent','375261',.76)
    surface('glowBand','626e70',.162,.32,('ffcf81',0,.547),coat=.32)
    clear_panel('vision','304a57',.56)
    if WEB: return
    real_surface('paving','gravel_ground_01',4.4,'b2aea5','edeae4',.10,.64,(.12,'b5b1ad','fefcf9','eeebe6',.48),.09,slabs=True)
    real_surface('granite','concrete_pavement_02',2.7,'8e8c8b','d9d7d4',.04,.37,(.09,'bbaea6','fffefa','eeebe9',.38),.26)
    real_surface('turf','grass_ground',4.25,'244920','91b646',.047,.26,(.061,'73823e','f6f7df','a3b34f',.62),.58)
    real_surface('meadow','leafy_grass',3.6,'224023','8fa952',.064,.42,(.113,'485c2f','eef4dc','a2c567',.64),.6)
    real_surface('asphalt','clean_asphalt',3.65,'37363a','686868',.024,.114,(.12,'bcaeaa','efeded','ffffff',.67),.45)
    real_surface('sidewalk','pavement_03',3.7,'858482','d0cbc1',.04,.45,None,.21)
    real_surface('gravel','gravel_ground_01',2.5,'686764','d9d3cb',.048,.56,None,.56)
    real_surface('bark','japanese_zelkova_bark',1.4,'30291f','8f826a',.036,.36,None,.52,True)
    real_surface('willow','bark_willow',1.95,'362c25','9b886b',.006,.115,None,.69,True)
    real_surface('bank','pebble_ground_01',2.9,'51483b','a59c87',.02,.46,None,.38,True)
    for key,c1,c2,s,st in [
        ('ivory','d6d5d0','efeeeb',.66,.12),('columns','d6d5d0','eeede8',1.55,.065),
        ('stone','b3b0aa','dbd8cd',.22,.22),('wall','aca9a1','d4d3c9',.96,.17),
        ('soffit','b78255','d9ae70',1.1,.08),('slate','626367','91918f',.5,.16),
        ('soil','655640','8f7655',1.8,.33),('track','974337','c36651',1.5,.24),
        ('roof','909195','bcbbb8',.32,.2),('hills','293e2c','637859',.014,0),
        ('midtown','767e80','c4c6c3',.11,0),('woods','273720','607742',.076,0),
        ('offsite','596345','8c9566',.017,.11)]:
        mottled(key,c1,c2,s,4,st)



def clear_panel(key,tint,amount):
    surface(key,tint,.047,.48,coat=.65)
    if WEB: return
    tree,bs=shader(key)
    bs.inputs["Coat Roughness"].default_value=.035
    plate=node(tree,'ShaderNodeBsdfTransparent',427,411)
    plate.inputs[0].default_value=(.74,.89,.94,1.)
    edge=node(tree,'ShaderNodeLayerWeight',-274,240)
    edge.inputs[0].default_value=.22
    factor=math_node(tree,'MULTIPLY',edge.outputs['Facing'],amount,35,330)
    slope=math_node(tree,'SUBTRACT',amount,factor,183,315)
    mix_glass=node(tree,'ShaderNodeMixShader',818,335)
    tree.links.new(slope,mix_glass.inputs[0])
    tree.links.new(bs.outputs[0],mix_glass.inputs[1])
    tree.links.new(plate.outputs[0],mix_glass.inputs[2])
    tree.nodes["Material Output"].location=(1070,331)
    tree.links.new(mix_glass.outputs[0],tree.nodes["Material Output"].inputs[0])
