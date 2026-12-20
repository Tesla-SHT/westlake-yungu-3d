"""Optional reconstruction of the relief on the entrance stone from its public view.

Use this command on the full 1408 x 924 photograph. Only metric outlines are
kept. The image is not part of the materials or of the distributable scene.
"""
import argparse
import hashlib
import json
from pathlib import Path

import cv2
import numpy as np
from shapely import Polygon, GeometryCollection, make_valid, get_parts
from scipy.ndimage import gaussian_filter1d

URL="https://medai.lab.westlake.edu.cn/__local/E/E6/21/C8B008A8822CEFE5F220D91F09A_5AF79BC2_1EF549.png"
REF=Path(__file__).resolve().parents[1]/"references"

def measure(source):
    pixels=cv2.imread(str(source))
    assert pixels.shape==(924,1408,3)
    # Rectify the four corners to the front face seen on the plaza axis.
    transform=cv2.getPerspectiveTransform(
        np.float32([(124,615.6),(1274,616.4),(1280,748.7),(114.6,747.5)]),
        np.float32([(-4.48,1.02),(4.48,1.02),(4.48,0),(-4.48,0)]))
    b,g,r=pixels[622:730,400:1000].astype(float).transpose(2,0,1)
    selected=((r-b>32)&(r-g>8)).astype('uint8')
    contours,_=cv2.findContours(selected,cv2.RETR_LIST,cv2.CHAIN_APPROX_NONE)
    relief=GeometryCollection()
    for contour in contours:
        if cv2.contourArea(contour)<10.:continue
        pts=contour.astype('float32')+(400.,622.)
        uv=cv2.perspectiveTransform(pts.astype('float32'),transform)[:,0]
        # The fillets between strokes are much smaller than the stone itself.
        uv=gaussian_filter1d(uv,.863,axis=0,mode='wrap')
        part=make_valid(Polygon(uv)).buffer(0.)
        relief=relief.symmetric_difference(part)
    def ring(r):
        return [[round(x,5),round(y,5)] for x,y in list(r.coords)[:-1]]
    measurements=[]
    for g in get_parts(relief.buffer(.0014).simplify(.00295)):
        if g.area<.0002:continue
        measurements.append([ring(g.exterior)]+[ring(r) for r in g.interiors])
    return dict(reference=URL,sha256=hashlib.sha256(source.read_bytes()).hexdigest(),
                basis="Plaza stone local coordinates, metres. Estimated panel size from overhead and oblique views.",
                width_m=8.96,height_m=1.02,polygon_rings=measurements)


if __name__=='__main__':
    ap=argparse.ArgumentParser()
    ap.add_argument('photo',type=Path)
    ap.add_argument('--out',type=Path,default=REF/'portal-relief.json')
    args=ap.parse_args()
    result=measure(args.photo)
    args.out.write_text(json.dumps(result,separators=(',',':'))+'\n')
    print(len(result['polygon_rings']),'islands')
