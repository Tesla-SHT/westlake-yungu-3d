"""Optional raw data passes and stable material/assembly indices for image guidance."""
import bpy

from prepare_motion import STRIDES,BIKES,CARS
from surfaces import node

LABELS=[
    ('sky','天空','7bacde'),
    ('structure','建筑实体','b7aea6'),
    ('glass','玻璃','577b9b'),
    ('roof','屋面与设备','d3b48c'),
    ('turf','草坪','8ebb51'),
    ('tree','乔木','286340'),
    ('understory','低矮植被','499756'),
    ('asphalt','车道','695e70'),
    ('paving','铺装','b6bdc9'),
    ('bridge','桥梁','e69f64'),
    ('water','水面','2370bd'),
    ('sport','运动场地','bd695d'),
    ('person','人物','f82660'),
    ('motorcar','汽车','453ce2'),
    ('two-wheeler','自行车与电动车','42dce8'),
    ('sign','标识','ffd124'),
    ('lamp','灯具','f5e9a8'),
    ('furniture','场地设施','a868af'),
    ('earth','裸地与石岸','856750'),
    ('distant','远处环境','707581'),
    ('landmark','标志塔','d1dce3')
]
CATEGORIES={
    2:'frost vision transparent glaze shadowglass nightglass atrium darkglass hotelGlass skylight glass glowBand',
    3:'roof roofdark gravel solar panel condenser domeCap',
    4:'turf meadow fieldA fieldB collegeGreen collegeSedum sedum',
    5:'bark willow whitewash twig',
    6:'bulrush creamPetal ear heart lilypad lily petal pinkPetal purpleFloret redFloret stem',
    7:'asphalt',
    8:'paving granite sidewalk promenade floorLobby',
    10:'water lakefloor',
    11:'court court2 highJump redTartan track runoff tennis',
    15:'bronze bronzeEdge graniteSign',
    16:'sodium glowLine lineLight pinlight coolLight gardenLED gardenLamp streetLED wallLight towerLight',
    18:'bank banksoil mulch soil grit pebble',
    19:'newtown factory hills farmland midtown offsite woods village towers',
    20:'beacon beaconCap beaconShade tip'
}
LOOKUP={item:k for k,names in CATEGORIES.items() for item in names.split()}
LOOKUP.update({'Banner red':15,'Gold stars':15})


def category(name):
    prefix=name.split(' · ')[0]
    if prefix in STRIDES:return 12
    if prefix in CARS:return 13
    if prefix in BIKES:return 14
    if name.startswith(('Curtain wall','clayGlass')):return 2
    if name.startswith('leaf'):return 5
    if name.startswith(('blade','brush')):return 6
    return LOOKUP.get(name,1)


def override(obj):
    """A park bench or bridge with several materials has one semantic label."""
    name=obj.name
    folders=[c.name for c in obj.users_collection]
    group=folders[0] if folders else ''
    prefix=group.split(' · ')[0]
    if prefix=='21':return 9
    if prefix=='33':return 16
    if prefix=='44':return 14
    if prefix in ('41','42','43'):return 12
    if prefix in ('45','46'):return 13
    if prefix in ('22','23','24','25','26','27','37'):return 5
    if prefix in ('28','29','30','31','32'):return 6
    if group.startswith('34 · Street'):return 17
    if group.startswith('36 · Wayfinding'):return 15
    if group.startswith(('52 · Skyline','51 · Context')):return 19
    if name.startswith(('E12 · 108 m','E12 · Landmark')):return 20
    if name.startswith(('South name wall','西湖大学','South court · Flag')):return 15
    if name.startswith(('Asphalt','Way markings','Lane arrows')):return 7
    if name.startswith(('Stone courts','Sidewalks','Arcade paving','Access covers','Raised granite curbs')):return 8
    if name.startswith(('Axial lawns','Graded banks')):return 4
    if name.startswith(('Garden fencing','Drainage and edge','Lamp')):return 17
    if prefix=='90':
        if any(k in name for k in ('Flared lamp','Street light','Marker |')):return 16
        if any(k in name for k in ('Waste stations','Timber bench','Bollard','Gully |')):return 17
        if 'Information post' in name:return 15
        if any(k in name for k in ('Camphor','Elm','Salix','Plane |','Zelkova','Redwood',
                                        'Photinia','Myrtle','Osmanthus')):return 5
        if 'bicycle' in name or 'scooter' in name:return 14
        return 6
    return None


def index_scene():
    # Assigned once, before saving. A reopened file retains the same keys if
    # the user renames a mesh. The ID refers to an editable assembly, not a face.
    meshes=sorted((o for o in bpy.data.objects if o.type=='MESH'),key=lambda o:o.name)
    for index,obj in enumerate(meshes,1):
        obj.pass_index=index
        label=override(obj)
        if label is not None:obj['class_override']=label
    for mat in bpy.data.materials:
        mat.pass_index=category(mat.name)


def file_output(graph,signal,key,x,y,bits=8,divisor=1):
    normal=key=='normal_world'
    if divisor>1:
        scale=node(graph,'CompositorNodeMath',x-234,y,'Scale '+key)
        scale.operation='DIVIDE'
        graph.links.new(signal,scale.inputs[0])
        scale.inputs[1].default_value=float(divisor)
        signal=scale.outputs[0]
    file=node(graph,'CompositorNodeOutputFile',x,y,key)
    file.base_path='//renders/'+key
    file.file_slots[0].path='Yungu_'
    file.format.file_format='OPEN_EXR' if normal else 'PNG'
    file.format.color_depth=str(bits)
    file.format.color_mode='RGB' if normal else 'BW'
    if normal:
        file.format.exr_codec='ZIPS'
    else:
        file.format.compression=23
    file.format.color_management='OVERRIDE'
    file.format.view_settings.view_transform='Raw'
    file.format.view_settings.look='None'
    file.format.view_settings.exposure=0
    file.format.view_settings.gamma=1
    file.file_slots[0].save_as_render=False
    graph.links.new(signal,file.inputs[0])


def build():
    scene=bpy.context.scene
    index_scene()
    view=scene.view_layers[0]
    view.use_pass_normal=True
    view.use_pass_object_index=True
    view.use_pass_material_index=True
    graph=scene.node_tree
    raw=next(n for n in graph.nodes if n.type=='R_LAYERS')
    file_output(graph,raw.outputs['Normal'],'normal_world',61,-582,bits=16)
    file_output(graph,raw.outputs['IndexMA'],'materials',-258,-963,bits=8,divisor=255)
    file_output(graph,raw.outputs['IndexOB'],'objects',293,-963,bits=16,divisor=65535)
