"""Install the south-axis dolly in a copy of the active Yungu master scene.

Open Yungu-Campus.blend or Yungu-Snow.blend, run this file in Blender and
choose the matching cameras.json. Neither file is saved by this script.
"""
import json
from pathlib import Path

import bpy
from bpy_extras.io_utils import ImportHelper
from mathutils import Matrix

MASTER = "Yungu · 云谷校区"
WINTER = "Yungu | 雪落云谷"


def fresh_scene(source, title, frames):
    target = source.copy()
    target.name = '中轴入冬 · '+title
    for marker in list(target.timeline_markers):
        target.timeline_markers.remove(marker)
    target.frame_start, target.frame_end = frames[0]['frame'], frames[-1]['frame']
    target.use_preview_range = False
    name = target.name
    camera = bpy.data.objects.new(name, bpy.data.cameras.new(name))
    target.collection.objects.link(camera)
    target.camera = camera
    target.timeline_markers.new(name,frame=target.frame_start).camera = camera
    lens = camera.data
    k = frames[0]['K']
    lens.sensor_fit = 'HORIZONTAL'
    lens.sensor_width = 36.
    lens.lens = k[0][0]*36/1920
    lens.shift_x = .5-k[0][2]/1920
    lens.shift_y = (k[1][2]-720)/1920
    lens.clip_start, lens.clip_end = .12,52000.
    camera.matrix_world = Matrix(frames[0]['camera_to_world_blender'])
    for sample in (frames[0], frames[-1]):
        camera.location = Matrix(sample['camera_to_world_blender']).translation
        camera.keyframe_insert(data_path='location',frame=sample['frame'])
    animation = camera.animation_data
    for layer in animation.action.layers:
        for strip in layer.strips:
            bag = strip.channelbag(animation.action_slot)
            for curve in bag.fcurves if bag else []:
                for key in curve.keyframe_points:
                    key.interpolation = 'LINEAR'
    render = target.render
    render.resolution_x, render.resolution_y = 1920,1440
    render.resolution_percentage = 100
    render.pixel_aspect_x = render.pixel_aspect_y = 1.
    render.fps, render.fps_base = 24,1.
    render.use_border = render.use_overwrite = render.use_sequencer = False
    render.filepath = '//renders/axis-'+str(len(bpy.data.scenes))+'/rgb/'
    graph = getattr(target,'compositing_node_group',None) or getattr(target,'node_tree',None)
    if graph:
        if hasattr(target,'compositing_node_group') and graph.users>1:
            graph = graph.copy()
            target.compositing_node_group = graph
        for node in graph.nodes:
            if node.type=='R_LAYERS' and node.scene==source:
                node.scene=target
            if node.type=='OUTPUT_FILE':
                node.mute=True
    # The snowfield is exposed separately from Z and the camera path.
    for view in target.view_layers:
        for layer in view.layer_collection.children:
            if layer.name.startswith('00X · Native snowfall'):
                layer.exclude = True
    if bpy.context.window:
        bpy.context.window.scene = target
    if bpy.context.scene==target:
        bpy.context.view_layer.update()
        bpy.context.evaluated_depsgraph_get()
    target.frame_set(target.frame_start)
    return target


def install(path):
    data = json.loads(Path(path).read_text(encoding='utf-8-sig'))
    if (data.get('width'),data.get('height'),data.get('fps'),data.get('reference_frame')) != (1920,1440,24,144):
        raise ValueError('请使用中轴入冬文件夹的 cameras.json')
    frames = data['frames']
    plan = [(0,132,'晴天'),(96,204,'白昼落雪'),(192,1038,'暮雪亮灯')]
    if len(frames)!=288:
        raise ValueError('所选相机表应共 288 帧')
    for start,first,_ in plan:
        for offset in range(96):
            record = frames[start+offset]
            if record['frame']!=first+offset or record['index']!=start+offset:
                raise ValueError('所选相机表与三段镜头不匹配')
    source = bpy.data.scenes.get(WINTER) or bpy.data.scenes.get(MASTER)
    if not source:
        raise ValueError('请先打开交付版的 Yungu-Campus.blend 或 Yungu-Snow.blend')
    shots = plan[1:] if source.name==WINTER else plan[:1]
    created = [fresh_scene(source,label,frames[index:index+96]) for index,_,label in shots]
    if bpy.context.window:
        bpy.context.window.scene = created[0]
    for area in bpy.context.screen.areas if bpy.context.screen else []:
        if area.type=='VIEW_3D':
            area.spaces.active.camera=created[0].camera
            area.spaces.active.region_3d.view_perspective='CAMERA'
    return created


class YUNGU_OT_south_camera(bpy.types.Operator, ImportHelper):
    bl_idname = 'yungu.load_south_camera'
    bl_label = '选择《中轴入冬》的 cameras.json'
    bl_options = {'REGISTER','UNDO'}
    filename_ext = '.json'
    filter_glob: bpy.props.StringProperty(default='*.json', options={'HIDDEN'})

    def execute(self, context):
        try:
            result = install(self.filepath)
        except (OSError,KeyError,ValueError,TypeError,IndexError) as error:
            self.report({'ERROR'},str(error))
            return {'CANCELLED'}
        self.report({'INFO'},'已新增 '+str(len(result))+' 个场景，请另存工程')
        return {'FINISHED'}


if __name__=='__main__':
    previous=getattr(bpy.types,'YUNGU_OT_south_camera',None)
    if previous:
        bpy.utils.unregister_class(previous)
    bpy.utils.register_class(YUNGU_OT_south_camera)
    bpy.ops.yungu.load_south_camera('INVOKE_DEFAULT')
