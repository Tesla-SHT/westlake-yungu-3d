"""Build the public exterior footprint file and surrounding low-resolution relief.

Optional step. The derived, pinned data is distributed alongside the generator.
Use an unmodified Geofabrik Zhejiang 2026-12-18 extract as the first argument.
"""
import json
import math
from pathlib import Path
import sys
from concurrent.futures import ThreadPoolExecutor

import numpy as np
import osmium
from PIL import Image
from pyproj import Transformer
import requests
from scipy.ndimage import map_coordinates
from shapely.geometry import Polygon, LineString

ROOT = Path(__file__).resolve().parents[1] / "references"
REF = (120.03195, 30.3363)
PROJ = Transformer.from_crs("EPSG:4326",
    f"+proj=aeqd +lat_0={REF[1]} +lon_0={REF[0]} +ellps=WGS84", always_xy=True)
ATTRIBUTION = "© OpenStreetMap contributors · https://www.openstreetmap.org/copyright · ODbL 1.0"
KEPT = {"natural", "water", "building", "building:levels", "leisure", "highway",
        "landuse", "bridge", "sport", "surface", "width", "waterway", "layer",
        "roof:shape", "lanes", "height", "tunnel"}


class Extract(osmium.SimpleHandler):
    def __init__(self):
        super().__init__()
        self.ways = {}

    def way(self, way):
        if len(way.nodes) < 2:
            return
        first = way.nodes[0]
        if not first.location.valid() or not (120.012 < first.lon < 120.052 and 30.320 < first.lat < 30.352):
            return
        tags = {k: v for k, v in way.tags if k in KEPT}
        if not tags and way.id != 587362728:
            return
        coords = np.array([PROJ.transform(n.lon, n.lat) for n in way.nodes if n.location.valid()])
        if len(coords) >= 2:
            self.ways[way.id] = (coords, tags, way.tags.get("name", ""))


def circle(coords):
    system = np.c_[coords*2, np.ones(len(coords))]
    x, y, k = np.linalg.lstsq(system, np.square(coords).sum(axis=1), rcond=None)[0]
    return np.array([x,y]), float(np.sqrt(x*x+y*y+k))


def extract(path):
    extract = Extract()
    extract.apply_file(str(path), locations=True, idx="flex_mem")
    ways = extract.ways
    ring = ways[1044735117][0]
    origin = np.mean([ring.min(axis=0), ring.max(axis=0)], axis=0)
    # Recover the centre from the outer arc, not the bbox of the open horseshoe.
    origin[1] += 23
    for _ in range(5):
        outer = ring[np.linalg.norm(ring-origin,axis=1) > 139.5]
        origin, radius = circle(outer)
    inner = ring[np.linalg.norm(ring-origin,axis=1) < 133]
    hall, radius_hall = circle(ways[1044735126][0][:-1]-origin)
    campus = Polygon(ways[587362728][0] - origin)
    out = {}
    for wid,(coords,tags,name) in sorted(ways.items()):
        p = coords-origin
        line = LineString(p)
        if line.distance(campus)>900 or line.length>9000:
            continue
        inside = campus.covers(line.centroid)
        if not inside and not any(k in tags for k in ("natural","building","landuse","highway")):
            continue
        entry = {"xy": p.round(3).tolist(), "tags": tags, "site": inside}
        if "building" in tags and inside and name:
            entry["name"] = name
        out[wid] = entry
    header = dict(credit=ATTRIBUTION, date="2026-12-18", source="https://download.geofabrik.de/asia/china/zhejiang.html",
                  axes="X east, Y north, metres, AEQD on WGS84", reference_lon_lat=REF,
                  origin_offset_m=origin.tolist(), centre_lon_lat=PROJ.transform(*origin,direction="INVERSE"),
                  site_area_m2=round(campus.area,2), ring_outer_m=round(radius,3),
                  ring_inner_m=round(circle(inner)[1],3), hall_xy_m=hall.round(3).tolist(),
                  hall_outline_radius_m=round(radius_hall,3))
    data = json.dumps({"manifest":header,"ways":out},ensure_ascii=False,separators=(",",":"))
    (ROOT/"campus-osm.json").write_text(data+"\n",encoding="utf8")
    print(len(out),header)
    return origin


def relief(centre, cache):
    """Decode Terrarium. Retain a metric grid outside the flat campus for the skyline."""
    cache.mkdir(parents=True,exist_ok=True)
    def terrain(z, extent, n):
        samples = np.linspace(-extent,extent,n)
        xs,ys = np.meshgrid(samples, samples)
        lon,lat = PROJ.transform(xs+centre[0],ys+centre[1],direction="INVERSE")
        tx = (lon+180)/360 * 2**z
        ty = (1-np.arcsinh(np.tan(np.radians(lat)))/math.pi)*2**(z-1)
        xmin,ymin = int(tx.min()),int(ty.min())
        xmax,ymax = int(tx.max()),int(ty.max())
        urls = [(x,y) for y in range(ymin,ymax+1) for x in range(xmin,xmax+1)]
        tiles = np.zeros(((ymax-ymin+1)*256,(xmax-xmin+1)*256),dtype=np.float32)
        def load_tile(pair):
            x,y = pair
            file = cache/f"terrarium-{z}-{x}-{y}.png"
            if not file.is_file():
                url = f"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"
                result = requests.get(url,timeout=45)
                result.raise_for_status()
                file.write_bytes(result.content)
            rgb = np.array(Image.open(file).convert("RGB"),dtype=float)
            h = rgb[:,:,0]*256 + rgb[:,:,1] + rgb[:,:,2]/256 - 32768
            l,b = (x-xmin)*256,(y-ymin)*256
            tiles[b:b+256,l:l+256] = h
        with ThreadPoolExecutor(4) as pool:
            list(pool.map(load_tile,urls))
        samples = map_coordinates(tiles,[(ty-ymin)*256-.5,(tx-xmin)*256-.5],order=1,mode="nearest")
        print("DEM",z,len(urls),samples.min(),samples.max())
        return np.round(samples*10).astype(np.int16)
    np.savez_compressed(ROOT/"relief.npz", local=terrain(13,4200,421), distant=terrain(11,22000,501),
                        radius_m=[4200,22000],unit_m=.1)


if __name__ == "__main__":
    centre = extract(Path(sys.argv[1]))
    relief(centre, Path(sys.argv[2]))
