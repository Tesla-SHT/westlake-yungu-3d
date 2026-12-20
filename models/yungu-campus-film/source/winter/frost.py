"""Spatially masked winter finishes. Geometry positions and map heights are metres."""
import bpy
from meshkit import MAT
from surfaces import (shader,surface,mix,noise,node,math_node,plug,texture,ramp,
                      scale_vec,rgb,bump)

from . import atlas as shelter

ARCHITECTURE=('white ivory pearl warm fin stone flashing aluminium oak wood teak '
              'roof roofdark skylight solar condenser panel trim wall graniteSign '
              'domeCap metalRoof columns dark edge gully runoff shade bamboo soffit '
              'bluePanel greenPanel yellowPanel brassSill bronzeSill greyBrick terracotta').split()
PLANTED=('turf meadow soil mulch banksoil bank grit collegeSedum gravel pebble '
         'fieldA fieldB tennis court court2 highJump').split()
FOOTWAY='sidewalk paving promenade granite slate redTartan track paint lineblue yellow'.split()
CARWAY=['asphalt']
DISTANT='village factory newtown midtown offsite farmland hills woods towers'.split()
BRANCHES=['bark','willow','twig','whitewash']
FOLIAGE=[f'leaf{i}' for i in range(14)]+[f'brush{i}' for i in range(6)]
BLADES=['blade0','blade1','blade2','ear','bulrush','reed','stem','flowerStem','pinkPetal','creamPetal',
        'lilypad','redFloret','purpleFloret','petal','pollen','lily','tip','heart']


def group(title,sockets):
    tree=bpy.data.node_groups.new(title,'ShaderNodeTree')
    for name,kind in sockets:
        tree.interface.new_socket(name=name,in_out='OUTPUT',socket_type='NodeSocket'+kind)
    return tree


def insert(tree,sub,x,y):
    block=node(tree,'ShaderNodeGroup',x,y,sub.name)
    block.node_tree=sub
    return block


def remap(tree,value,lo,hi,x,y,out=(0.,1.),name=''):
    n=node(tree,'ShaderNodeMapRange',x,y,name)
    n.clamp=True
    n.interpolation_type='SMOOTHSTEP'
    plug(tree,n.inputs[0],value)
    for socket,v in zip(('From Min','From Max','To Min','To Max'),(lo,hi,*out)):
        n.inputs[socket].default_value=v
    return n.outputs['Result']


def sky_mask():
    g=group('Snow · Exposed to sky | 无遮挡面',[('Coverage','Float')])
    geo=node(g,'ShaderNodeNewGeometry',-1327,185)
    pos=geo.outputs['Position']
    coord=scale_vec(g,pos,1./shelter.SPAN,-1113,294)
    centre=node(g,'ShaderNodeVectorMath',-886,291)
    centre.operation='ADD'
    centre.inputs[1].default_value=(.5,.5,0.)
    g.links.new(coord,centre.inputs[0])
    atlas=node(g,'ShaderNodeTexImage',-672,337,'Highest surface · m')
    atlas.image=bpy.data.images.load(str(shelter.MAP),check_existing=True)
    atlas.image.colorspace_settings.name='Non-Color'
    atlas.extension='CLIP'
    atlas.interpolation='Linear'
    g.links.new(centre.outputs[0],atlas.inputs[0])
    z=math_node(g,'MULTIPLY_ADD',atlas.outputs[0],shelter.HIGH-shelter.BASE,-362,266)
    z.node.inputs[2].default_value=shelter.BASE
    separate=node(g,'ShaderNodeSeparateXYZ',-672,-128)
    g.links.new(pos,separate.inputs[0])
    dz=math_node(g,'SUBTRACT',z,separate.outputs['Z'],-151,154)
    fac=remap(g,dz,.167,1.28,57,181,(1.,.017),'Shelter')
    output=node(g,'NodeGroupOutput',291,169)
    g.links.new(fac,output.inputs[0])
    return g


def snow_surface(pressed=False):
    g=group('Snow · '+('Footfall | 踩实的雪' if pressed else 'Powder | 新雪'),
            [('Surface','Shader')])
    pos=node(g,'ShaderNodeNewGeometry',-1475,291).outputs['Position']
    coords=scale_vec(g,pos,(.367,.367,.331) if pressed else (.288,.288,.231),-1229,195)
    asset='snow_01' if pressed else 'snow_02'
    tex=texture(g,coords,asset,-982,471)
    high=texture(g,coords,asset,-982,-21,'nor_gl')
    micro=noise(g,pos,54.41,1.73,-944,-396)
    broad=noise(g,pos,.631,3.67,-994,748)
    variation=ramp(g,broad,[(.183,'c2d1e0'),(.442,'e4ecf3'),(.811,'fdfdfa')],
                   -638,754,'Blue shadows')
    if pressed:
        stops=[(.192,'85929b'),(.343,'b5bfc7'),(.504,'e1e5e3'),(.631,'f3f4f3')]
    else:
        stops=[(.161,'9cabb6'),(.288,'c5d4df'),(.388,'eef3f6'),(.49,'fcfcf9')]
    ice=ramp(g,tex,stops,-627,457,'Snow crystals')
    colour=mix(g,'MULTIPLY',ice,variation,.742,-329,564)
    bs=node(g,'ShaderNodeBsdfPrincipled',254,416,'Compressed' if pressed else 'Powder')
    g.links.new(colour,bs.inputs['Base Color'])
    bs.inputs['Roughness'].default_value=.483 if pressed else .742
    bs.inputs['Specular IOR Level'].default_value=.377
    bs.inputs['IOR'].default_value=1.312
    bs.inputs['Sheen Weight'].default_value=.097
    bs.inputs['Coat Weight'].default_value=.116 if pressed else .031
    bs.inputs['Coat Roughness'].default_value=.185
    normal=node(g,'ShaderNodeNormalMap',-582,-94,'XY world projection')
    normal.space='WORLD'
    normal.inputs['Strength'].default_value=.389 if pressed else .556
    g.links.new(high,normal.inputs['Color'])
    fine=bump(g,bs,micro,.189,.0031,-96,-239)
    g.links.new(normal.outputs[0],fine.inputs['Normal'])
    output=node(g,'NodeGroupOutput',558,397)
    g.links.new(bs.outputs[0],output.inputs['Surface'])
    return g


def coverage(mode,shelter_map):
    """Slope, shelter and accumulation patches, independent of viewing angle."""
    g=group('Snow depth · '+mode,[('Amount','Float')])
    geo=node(g,'ShaderNodeNewGeometry',-1363,431)
    normal=node(g,'ShaderNodeSeparateXYZ',-1139,566)
    g.links.new(geo.outputs['True Normal'],normal.inputs[0])
    pos=geo.outputs['Position']
    up=normal.outputs['Z']
    if mode in ('leaves','blades'):
        # Leaves are single, double-sided surfaces.
        up=math_node(g,'ABSOLUTE',up,0.,-967,558)
    elif mode=='wood':
        # Exclude back faces of closed branch surfaces.
        front=math_node(g,'SUBTRACT',1.,geo.outputs['Backfacing'],-1106,815)
        up=math_node(g,'MULTIPLY',up,front,-922,718)
    lo,hi,scale,limits,gain={
        'roof':(.431,.855,.592,(.225,.347),.984),
        'grass':(.136,.683,.399,(.191,.354),.992),
        'path':(.621,.979,.207,(.424,.581),.907),
        'road':(.65,.982,.183,(.493,.622),.739),
        'distant':(.073,.813,.097,(.237,.621),.897),
        'leaves':(.197,.724,1.499,(.321,.711),.826),
        'blades':(.071,.561,2.53,(.162,.531),.948),
        'wood':(.218,.869,2.001,(.238,.627),.942)
    }[mode]
    slope=remap(g,up,lo,hi,-717,527,name='Up-facing facets')
    broad=noise(g,pos,scale,3.79,-1087,108)
    mask=broad
    if mode in ('grass','path','road'):
        coords=scale_vec(g,pos,.248 if mode=='grass' else .391,-1062,-206)
        grain=texture(g,coords,'asphalt_snow' if mode=='road' else 'snow_03',-811,-177)
        small=remap(g,grain,.027,.568,-481,-206,(.238,.696))
        mask=mix(g,'MIX',broad,small,{'path':.29,'road':.28,'grass':.213}[mode],-235,61)
    drifts=remap(g,mask,*limits,9,39,(0.,gain),'Intermittent cover')
    fac=math_node(g,'MULTIPLY',drifts,slope,242,466)
    if mode in ('roof','grass','path','road'):
        sky=insert(g,shelter_map,216,207)
        fac=math_node(g,'MULTIPLY',fac,sky.outputs['Coverage'],479,426)
    output=node(g,'NodeGroupOutput',721,429)
    g.links.new(fac,output.inputs['Amount'])
    return g


def soften(key,mode):
    tree,bs=shader(key)
    if not bs:
        return
    if mode in ('road','path'):
        old=bs.inputs['Base Color']
        src=old.links[0].from_socket if old.is_linked else tuple(old.default_value)
        wet=.407 if mode=='road' else .579
        shade=mix(tree,'MULTIPLY',src,(wet,wet+.024,wet+.052,1.),.907,103,764)
        tree.links.new(shade,old)
        bs.inputs['Roughness'].default_value=.348
        bs.inputs['Coat Weight'].default_value=.491
        bs.inputs['Coat Roughness'].default_value=.192
    if mode in ('leaves','blades','grass','distant'):
        for n in list(tree.nodes):
            if n.type!='VALTORGB':
                continue
            for j,c in enumerate(n.color_ramp.elements):
                a,b,d,w=c.color
                luma=.218*a+.691*b+.091*d
                if mode=='blades':
                    c.color=(luma*.621+.013,luma*.479+.011,luma*.336+.006,w)
                elif mode=='leaves':
                    c.color=(a*.329+luma*.151+.009,b*.336+luma*.121+.011,d*.442+luma*.19+.013,w)
                elif mode=='grass':
                    c.color=(.712*a+.124*luma,.464*b+.19*luma,.471*d+.262*luma,w)
                else:
                    c.color=(.47*a+.51*luma,.47*b+.51*luma,.47*d+.56*luma,w)


def coat(key,mode,mask,base):
    if key not in MAT:
        return False
    soften(key,mode)
    tree=MAT[key].node_tree
    out=next(n for n in tree.nodes if n.type=='OUTPUT_MATERIAL' and n.is_active_output)
    old=out.inputs['Surface'].links[0].from_socket
    x,y=out.location
    fac=insert(tree,mask,x-41,y+367)
    snowy=insert(tree,base,x-36,y-315)
    blend=node(tree,'ShaderNodeMixShader',x+303,y+36,'Snow cover | 积雪')
    tree.links.new(fac.outputs[0],blend.inputs[0])
    tree.links.new(old,blend.inputs[1])
    tree.links.new(snowy.outputs[0],blend.inputs[2])
    out.location=(x+603,y)
    tree.links.new(blend.outputs[0],out.inputs['Surface'])
    return True


def winter():
    sky=sky_mask()
    powder=snow_surface()
    pressed=snow_surface(True)
    groups=[('roof',ARCHITECTURE),('grass',PLANTED),('path',FOOTWAY),('road',CARWAY),
            ('distant',DISTANT),('leaves',FOLIAGE),('blades',BLADES),('wood',BRANCHES)]
    # Tree tips and the distant skyline only need a single diffuse lobe.
    crystals=group('Snow · Rime | 霜凇',[('Surface','Shader')])
    f=node(crystals,'ShaderNodeBsdfDiffuse',-247,142)
    f.inputs['Color'].default_value=rgb('e0eaf1')
    f.inputs['Roughness'].default_value=.495
    crystals.links.new(f.outputs[0],node(crystals,'NodeGroupOutput',81,135).inputs[0])
    count=0
    for mode,names in groups:
        layer=pressed if mode in ('path','road') else powder if mode in ('grass','roof') else crystals
        mask=coverage(mode,sky)
        count+=sum(coat(key,mode,mask,layer) for key in names)
    print('Winter finishes',count,flush=True)
    surface('powder','f5f7fb',.682,.011,coat=.074)
    tree,bs=shader('powder')
    pos=node(tree,'ShaderNodeNewGeometry',-1076,242).outputs['Position']
    fac=noise(tree,pos,2.31,3,-855,287)
    shade=ramp(tree,fac,[(.18,'bdcfe0'),(.51,'eaf1f7'),(.817,'fdfcf7')],-562,392)
    tree.links.new(shade,bs.inputs['Base Color'])
    grain=noise(tree,pos,58.6,2,-684,-72)
    bump(tree,bs,grain,.237,.0041,107,-194)
    tree,bs=shader('water')
    n=next(n for n in tree.nodes if n.type=='VALTORGB')
    for e,c in zip(n.color_ramp.elements,['091e27','1d383f','37565d']):
        e.color=rgb(c)
    bs.inputs['Roughness'].default_value=.089
    # Keep the raised bronze readable against the bright winter sky.
    _,bs=shader('bronze')
    bs.inputs['Base Color'].default_value=rgb('ae682e')
    bs.inputs['Roughness'].default_value=.352
    tree,bs=shader('graniteSign')
    pos=node(tree,'ShaderNodeNewGeometry',-829,-525).outputs['Position']
    grit=noise(tree,pos,141.,2.84,-557,-547)
    bump(tree,bs,grit,.243,.0024,112,-426)
    bs.inputs['Roughness'].default_value=.643
