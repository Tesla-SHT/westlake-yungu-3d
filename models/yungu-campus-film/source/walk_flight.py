"""Write the 25 fps, roll-preserving exterior cine-camera for the WebGL viewer."""
from argparse import ArgumentParser
import csv
from pathlib import Path
import math
import numpy as np
from scipy.spatial.transform import Rotation

from drone.minute import plan, COUNT
from encode import write_json

BLENDER_TO_GLTF = np.array([[1.,0.,0.], [0.,0.,1.], [0.,-1.,0.]])


def make_route(delivery, web):
    fpv = delivery/'FPV'
    shots = plan(fpv)
    with (fpv/'poses.csv').open('r',encoding='utf8',newline='') as source:
        records = list(csv.DictReader(source))
    frames = []
    cuts = []
    for segment, cue in shots:
        cuts.append(dict(first=cue['first'], length=cue['length'], name=cue['title'],
                         source=cue['master_start'], light='dusk' if cue['first']>=1000 else 'day'))
        assert segment['stage'] == 'campus'
        for number in range(segment['first'],segment['last']+1):
            record = records[number]
            assert int(record['frame']) == number and record['clip'] == cue['slug']
            assert float(record['cx_px']) == 960 and float(record['cy_px']) == 540
            matrix = np.array([[float(record[f'camera_to_world_{i}{j}']) for j in range(4)]
                               for i in range(3)])
            gltf = BLENDER_TO_GLTF @ matrix
            q = Rotation.from_matrix(gltf[:,:3]).as_quat()
            fov = math.degrees(2*math.atan(540/float(record['fy_px'])))
            frames.append([*gltf[:,3], *q, fov])
    buffer = np.ascontiguousarray(frames,dtype='<f4')
    assert buffer.shape == (COUNT,8) and np.isfinite(buffer).all()
    destination = web/'assets'/'flight'
    destination.mkdir(exist_ok=True,parents=True)
    buffer.tofile(destination/'camera.bin')
    write_json(destination/'minute.json',dict(fps=25, frames=COUNT, cuts=cuts,
               format='glTF metres • little endian Float32 (X, Y, Z, quat X, Y, Z, W, vertical field of view in degrees)'))
    print('Flight', len(cuts), buffer.shape, 'vertical positions',buffer[:,1].min(),buffer[:,1].max())


if __name__ == '__main__':
    cli=ArgumentParser(description=__doc__)
    cli.add_argument('delivery',type=Path)
    cli.add_argument('web',type=Path)
    args=cli.parse_args()
    make_route(args.delivery,args.web)
