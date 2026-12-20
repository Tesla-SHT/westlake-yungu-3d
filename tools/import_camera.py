"""Load a Yungu Walk camera into a new scene in the matching Blender project.

Interactive: open the indicated campus or snow project, then use Scripting >
Open > Run Script. Choose a JSON take. This script never saves the open file.
CLI: blender -b Yungu-Campus.blend --python-exit-code 1 -P import_camera.py
     -- take.json --save New-Camera.blend
"""
import argparse
import json
import math
from pathlib import Path
import random
import sys

import bpy
from bpy_extras.io_utils import ImportHelper

# These 15 second windows avoid the parent scenes' lighting cuts.
STARTS = {"day": 121, "dusk": 1081, "snow": 169}
CAMPUS = "Yungu · 云谷校区"
SNOW = "Yungu | 雪落云谷"
FIELDS = ["x", "y", "z", "qw", "qx", "qy", "qz", "vertical_fov_deg"]


def read_take(path):
    if path.stat().st_size > 512 * 1024:
        raise ValueError("文件太大，请选择从云谷漫游导出的相机 JSON")
    data = json.loads(path.read_text("utf-8-sig"))
    if not isinstance(data, dict) or data.get("schema") != "westlake.yungu.camera/1":
        raise ValueError("请使用云谷漫游的相机 JSON")
    if data.get("weather") not in STARTS or data.get("fps") != 24 or data.get("fields") != FIELDS:
        raise ValueError("相机数据格式或帧率不匹配")
    size = data.get("size")
    if (not isinstance(size, list) or len(size) != 2 or
            any(type(n) is not int or n < 4 or n % 2 or n > 1920 for n in size)):
        raise ValueError("画幅无效")
    frames = data.get("frames")
    if not isinstance(frames, list) or not 1 <= len(frames) <= 360:
        raise ValueError("相机帧数应在 1 到 360 之间")
    for i, row in enumerate(frames):
        if (not isinstance(row, list) or len(row) != 8 or
                any(type(n) not in (int, float) or not math.isfinite(n) for n in row)):
            raise ValueError(f"第 {i+1} 帧相机数据不完整")
        if max(map(abs, row[:3])) > 5000 or not 10 <= row[7] <= 140:
            raise ValueError(f"第 {i+1} 帧相机位置或视角无效")
        if abs(math.hypot(*row[3:7]) - 1) > 1e-4:
            raise ValueError(f"第 {i+1} 帧旋转无效")
        if i and sum(a*b for a, b in zip(row[3:7], frames[i-1][3:7])) < 0:
            row[3:7] = [-v for v in row[3:7]]
    return data


def curves(owner):
    for layer in owner.animation_data.action.layers:
        for strip in layer.strips:
            for bag in strip.channelbags:
                if bag.slot_handle == owner.animation_data.action_slot.handle:
                    yield from bag.fcurves


def animate(camera, start, frames):
    camera.rotation_mode = "QUATERNION"
    data = camera.data
    data.sensor_fit = "VERTICAL"
    data.sensor_height = 24.
    data.clip_start = .092
    data.clip_end = 52000.
    data.dof.use_dof = False
    data.passepartout_alpha = 1.
    for i, row in enumerate(frames, start):
        camera.location = row[:3]
        camera.rotation_quaternion = row[3:7]
        data.lens = 12. / math.tan(math.radians(row[7]) / 2.)
        camera.keyframe_insert("location", frame=i)
        camera.keyframe_insert("rotation_quaternion", frame=i)
        data.keyframe_insert("lens", frame=i)
    for owner in (camera, data):
        for curve in curves(owner):
            for point in curve.keyframe_points:
                point.interpolation = "LINEAR"
            curve.update()


def snow_preview(scene, start, frames):
    """Use the winter model's Geometry Nodes tree at the new camera path.

    Exclude the old frustum-specific patches from this view layer only. The
    new, modest-density flurries are a preview without a roof collision pass.
    """
    for layer in scene.view_layers:
        for child in layer.layer_collection.children:
            if child.name.startswith("00X · Native snowfall"):
                child.exclude = True
    group = bpy.data.node_groups.get("Winter · Falling snow | 飘雪")
    if not group:
        return
    rng = random.Random(11029)
    tiles = set()
    # Back-project the camera through the prevailing fall vector, then fill
    # the swept volume once. Crystals belong to the scene, not the screen.
    for j, row in enumerate(frames):
        if j % 8 and j != len(frames)-1:
            continue
        t = j/24.
        centre = [row[0]-.31*t, row[1]+.12*t, row[2]+1.03*t]
        ix, iy, iz = (math.floor(v/10.) for v in centre)
        for x in range(ix-2, ix+3):
            for y in range(iy-2, iy+3):
                for z in range(max(-1, iz-2), iz+3):
                    tiles.add((x, y, z))
    if len(tiles) > 2500:
        return
    xyz, speed, radii, life = [], [], [], []
    ground = min(-.05, min(row[2] for row in frames)-1.65)
    for tile in sorted(tiles):
        for _ in range(88):
            p = [(k+rng.random())*10 for k in tile]
            if p[2] < ground:
                continue
            vertical = rng.uniform(.6, 1.53)
            xyz.append(p)
            speed.extend((rng.uniform(.17, .46), rng.uniform(-.21, .06), -vertical))
            radii.append(.0032+.0079*rng.random()**2)
            life.append((p[2]-ground)/vertical)
    mesh = bpy.data.meshes.new("飘雪 · 漫游运镜")
    mesh.from_pydata(xyz, [], [])
    for key, kind, values in (("velocity", "FLOAT_VECTOR", speed),
                              ("size_m", "FLOAT", radii), ("fall_time", "FLOAT", life)):
        attr = mesh.attributes.new(key, kind, "POINT")
        attr.data.foreach_set("vector" if kind == "FLOAT_VECTOR" else "value", values)
    mesh.update()
    flakes = bpy.data.objects.new(mesh.name, mesh)
    scene.collection.objects.link(flakes)
    flakes.visible_shadow = flakes.visible_diffuse = flakes.visible_glossy = False
    flakes.visible_transmission = flakes.visible_volume_scatter = False
    mod = flakes.modifiers.new("雪 · 速度与大小", "NODES")
    mod.node_group = group
    channel = group.interface.items_tree["Shot start"].identifier
    if hasattr(getattr(mod, "properties", None), "inputs"):
        # Blender 5.2 groups per-socket values on the modifier interface.
        getattr(mod.properties.inputs, channel).value = float(start)
    else:
        mod[channel] = float(start)


def import_take(path):
    take = read_take(Path(path))
    weather = take["weather"]
    source = bpy.data.scenes.get(SNOW if weather == "snow" else CAMPUS)
    if not source:
        expected = "Yungu-Snow.blend" if weather == "snow" else "Yungu-Campus.blend"
        raise ValueError("请先打开交付包的 " + expected)
    start = STARTS[weather]
    frames = take["frames"]
    scene = source.copy()
    scene.name = "云谷运镜 · " + {"day":"晴天", "snow":"落雪", "dusk":"蓝调"}[weather]
    for marker in list(scene.timeline_markers):
        scene.timeline_markers.remove(marker)
    camera = bpy.data.objects.new(scene.name, bpy.data.cameras.new(scene.name))
    scene.collection.objects.link(camera)
    camera["source"] = take["schema"]
    camera["weather"] = weather
    scene.camera = camera
    scene.frame_start, scene.frame_end = start, start+len(frames)-1
    scene.use_preview_range = False
    animate(camera, start, frames)
    scene.timeline_markers.new("漫游运镜", frame=start).camera = camera
    render = scene.render
    render.resolution_x, render.resolution_y = take["size"]
    render.resolution_percentage = 100
    render.pixel_aspect_x = render.pixel_aspect_y = 1.
    render.fps, render.fps_base = 24, 1.
    render.use_border = False
    render.use_overwrite = False
    render.use_sequencer = False
    subdir = "//renders/walk-" + weather + "-" + str(len(bpy.data.scenes)) + "/"
    render.filepath = subdir + "rgb/"
    # Redirect auxiliary outputs on the duplicate only. Blender 5 migrated
    # the compositor to a group with individually named file items.
    graph = getattr(scene, "compositing_node_group", None) or getattr(scene, "node_tree", None)
    if graph:
        if hasattr(scene, "compositing_node_group") and graph.users > 1:
            graph = graph.copy()
            scene.compositing_node_group = graph
        for node in graph.nodes:
            if node.type == "R_LAYERS" and node.scene == source:
                node.scene = scene
            if node.type == "OUTPUT_FILE":
                if hasattr(node, "base_path"):
                    node.base_path = subdir+"depth"
                elif hasattr(node, "directory"):
                    node.directory = subdir+"depth"
    if weather == "snow":
        snow_preview(scene, start, frames)
    if bpy.context.window:
        bpy.context.window.scene = scene
    # Background bpy has no redraw to initialise the copied scene's
    # dependency graph. Resolve the camera before setting its first frame.
    if bpy.context.scene == scene:
        bpy.context.view_layer.update()
        bpy.context.evaluated_depsgraph_get()
    scene.frame_set(start)
    for area in bpy.context.screen.areas if bpy.context.screen else []:
        if area.type == "VIEW_3D":
            area.spaces.active.camera = camera
            area.spaces.active.region_3d.view_perspective = "CAMERA"
    print("Imported", scene.name, len(frames), "frames", flush=True)
    return scene


class YUNGU_OT_import_camera(bpy.types.Operator, ImportHelper):
    bl_idname = "yungu.import_camera"
    bl_label = "选择云谷漫游的相机轨迹"
    bl_options = {"REGISTER", "UNDO"}
    filename_ext = ".json"
    filter_glob: bpy.props.StringProperty(default="*.json", options={"HIDDEN"})

    def execute(self, context):
        try:
            scene = import_take(self.filepath)
        except (ValueError, KeyError, TypeError, OSError) as error:
            self.report({"ERROR"}, str(error))
            return {"CANCELLED"}
        self.report({"INFO"}, f"已创建场景 {scene.name}，请另存工程")
        return {"FINISHED"}


def main():
    if not bpy.app.background and "--" not in sys.argv:
        previous = getattr(bpy.types, YUNGU_OT_import_camera.__name__, None)
        if previous:
            bpy.utils.unregister_class(previous)
        bpy.utils.register_class(YUNGU_OT_import_camera)
        bpy.ops.yungu.import_camera("INVOKE_DEFAULT")
        return
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("take", type=Path)
    parser.add_argument("--save", type=Path)
    args = parser.parse_args(sys.argv[sys.argv.index("--")+1:] if "--" in sys.argv else None)
    if args.save and (args.save.exists() or args.save.suffix.lower() != ".blend"):
        parser.error("--save needs a new .blend path")
    import_take(args.take)
    if args.save:
        bpy.ops.wm.save_as_mainfile(filepath=str(args.save.resolve()), compress=True)


if __name__ == "__main__":
    main()
