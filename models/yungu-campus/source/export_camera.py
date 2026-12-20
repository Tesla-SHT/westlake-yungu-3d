"""Export the active perspective camera, including constraints, for each rendered frame.

blender -b Yungu.blend -P export_camera.py -- camera.json
"""

import json
import sys
from pathlib import Path

import bpy


def export_camera(scene, output):
    render = scene.render
    width = render.resolution_x * render.resolution_percentage // 100
    height = render.resolution_y * render.resolution_percentage // 100
    fps = render.fps / render.fps_base
    original = scene.frame_current
    frames = []
    try:
        for frame in range(scene.frame_start, scene.frame_end + 1, scene.frame_step):
            scene.frame_set(frame)
            graph = bpy.context.evaluated_depsgraph_get()
            camera = scene.camera.evaluated_get(graph)
            if camera.data.type != 'PERSP':
                raise ValueError("请选中透视相机作为场景相机后再导出")
            projection = camera.calc_matrix_camera(
                graph, x=width, y=height,
                scale_x=render.pixel_aspect_x, scale_y=render.pixel_aspect_y,
            )
            frames.append({
                'frame': frame,
                'seconds': (frame - scene.frame_start) / fps,
                'camera': camera.name,
                'lens_mm': camera.data.lens,
                'camera_to_world': [list(row) for row in camera.matrix_world],
                'projection': [list(row) for row in projection],
            })
    finally:
        scene.frame_set(original)

    data = {
        'world': 'Blender, meters, +X east, +Y north, +Z up',
        'camera_axes': '+X right, +Y up, -Z forward',
        'matrices': 'Row-major, column vectors. Clip space = projection @ inverse(camera_to_world) @ world.',
        'width': width,
        'height': height,
        'fps': fps,
        'frames': frames,
    }
    with output.open('x', encoding='utf-8') as stream:
        json.dump(data, stream, indent=2, ensure_ascii=False, allow_nan=False)
        stream.write('\n')


if __name__ == '__main__':
    if '--' not in sys.argv or sys.argv.index('--') + 2 != len(sys.argv):
        raise ValueError("请在 -- 后提供一个新的 JSON 文件路径")
    export_camera(bpy.context.scene, Path(sys.argv[-1]))
