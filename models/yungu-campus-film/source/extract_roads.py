"""Select public road centre lines for the final blue-hour aerial.

Optional, like extract_site. The bundled vector file can be used offline.
Project with the same reference and offset as the main campus. Beyond the
campus only the larger arteries are drawn. Road widths and lights are estimates.
"""
import argparse
import json
from pathlib import Path

import numpy as np
import osmium
from shapely import LineString, box

from extract_site import PROJ, ROOT

FRAME=box(-7800.,-12500.,7800.,1700.)
LOCAL=box(-1750.,-1810.,1750.,1480.)
CLASS=('motorway','trunk','primary','secondary','tertiary','unclassified')


class Roads(osmium.SimpleHandler):
    def __init__(self,header):
        super().__init__()
        self.origin=np.array(header['origin_offset_m'])
        self.lines=[]

    def way(self,way):
        if len(way.nodes)<2:
            return
        kind=way.tags.get('highway','')
        road=kind.removesuffix('_link')
        if road not in CLASS or way.tags.get('tunnel','no')!='no':
            return
        start=way.nodes[0]
        if not start.location.valid() or not (119.86<start.lon<120.22 and 30.12<start.lat<30.40):
            return
        xy=[PROJ.transform(n.lon,n.lat) for n in way.nodes if n.location.valid()]
        if len(xy)<2:
            return
        track=LineString(np.asarray(xy)-self.origin)
        area=LOCAL if road=='unclassified' else FRAME
        if not track.intersects(area):
            return
        for line in self.edges(track.intersection(area)):
            if line.length<4.:
                continue
            points=np.array(line.simplify(.83 if line.intersects(LOCAL) else 2.14).coords)
            self.lines.append([way.id,kind,points.round(2).tolist()])

    def edges(self,geometry):
        if geometry.geom_type=='LineString':
            yield geometry
        elif hasattr(geometry,'geoms'):
            for item in geometry.geoms:
                yield from self.edges(item)


def run(pbf):
    header=json.loads((ROOT/'campus-osm.json').read_text(encoding='utf8'))['manifest']
    roads=Roads(header)
    roads.apply_file(str(pbf),locations=True,idx='flex_mem')
    values=sorted(roads.lines)
    info={k:header[k] for k in ('source','credit','date','axes','reference_lon_lat','origin_offset_m')}
    info['coverage']='Clipped selection of exterior highways, for drawing the distant lights only.'
    package=dict(manifest=info,fields=['way','highway','xy'],segments=values)
    (ROOT/'city-arteries.json').write_text(json.dumps(package,ensure_ascii=False,separators=(',',':'))+'\n','utf8')
    print('Mapped segments',len(values),'ways',len(set(item[0] for item in values)))


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('pbf',type=Path)
    args=parser.parse_args()
    run(args.pbf)
