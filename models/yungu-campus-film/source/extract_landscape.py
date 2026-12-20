"""Optional reproducible extraction of coarse regional colours and skyline clues.

Contains modified Copernicus Sentinel data 2026. Inputs are 10 m L2A COGs
hosted by Element 84, cropped and reprojected to the model's local AEQD grid.
These are background appearance cues, not surveyed heights or legal boundaries.
"""
import json
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates, maximum_filter
import rasterio as rio
from rasterio.transform import from_origin
from rasterio.warp import reproject, Resampling
from pyproj import Transformer

REF = Path(__file__).resolve().parents[1]/"references"
METADATA = json.loads((REF/"campus-osm.json").read_text(encoding="utf8"))["manifest"]
LON, LAT = METADATA['reference_lon_lat']
X, Y = METADATA['origin_offset_m']
CRS = rio.CRS.from_string(f"+proj=aeqd +lat_0={LAT} +lon_0={LON} +ellps=WGS84")
SCENES = ["S2C_51RTP_20260731_0_L2A", "S2C_51RTP_20261009_0_L2A", "S2A_51RTP_20261130_0_L2A"]
BANDS = {"red":"B04", "green":"B03", "blue":"B02", "nir":"B08"}
RADIUS = 5120
SIDE = RADIUS//5
GEOTRANSFORM = from_origin(X-RADIUS,Y+RADIUS,10,10)


def read_clip(scene, band, folder):
    month = int(scene.split("_")[2][4:6])
    url = ("https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/"
           f"51/R/TP/2026/{month}/{scene}/{BANDS[band]}.tif")
    file = folder/f"{scene}-{band}.tif"
    if not file.is_file():
        print(url,flush=True)
        with rio.Env(GDAL_DISABLE_READDIR_ON_OPEN="EMPTY_DIR", CPL_VSIL_CURL_ALLOWED_EXTENSIONS=".tif",
                     GDAL_HTTP_TIMEOUT=90, GDAL_HTTP_MULTIRANGE="SERIAL"), rio.open(url) as src:
            x,y = Transformer.from_crs(CRS,src.crs,always_xy=True).transform(X,Y)
            r = RADIUS + 250
            window = src.window(x-r,y-r,x+r,y+r).round_offsets().round_lengths()
            data = np.zeros((1,SIDE,SIDE),dtype=np.uint16)
            reproject(src.read(window=window),data,src_transform=src.window_transform(window),
                      src_crs=src.crs,dst_crs=CRS,dst_transform=GEOTRANSFORM,resampling=Resampling.bilinear)
            with rio.open(file,"w",driver="GTiff",dtype=data.dtype,width=SIDE,height=SIDE,
                          count=1,crs=CRS,transform=GEOTRANSFORM,compress="deflate") as dst:
                dst.write(data)
    # earthsearch:boa_offset_applied is true on all three scenes. The integer
    # values are already offset-corrected bottom-of-atmosphere reflectances.
    with rio.open(file) as src:
        return src.read(1).astype(np.float32) * .0001


def read_all(folder):
    folder.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(4) as pool:
        jobs = [[pool.submit(read_clip,scene,band,folder) for band in BANDS] for scene in SCENES]
        return np.stack([[f.result() for f in row] for row in jobs])


def unit(x):
    return np.clip(x,0.,1.)


def landscape(bands, folder):
    red,green,blue,infrared = bands.transpose(1,0,2,3)
    ndvi = (infrared-red)/np.maximum(.001,infrared+red)
    green_cover = unit((ndvi.max(0)-.23)*2.15)
    water = unit(((green-infrared)/(infrared+green+.0001)).mean(0)*6+.18)
    # Retain the colour fields of the summer image with muted baked-in shadows.
    rgb = (.74*bands[0,:3] + .26*bands[1,:3]).transpose(1,2,0)
    mids = .55*green_cover+.1
    tint = np.stack([1.-mids*.16,1.+mids*.34,1.-mids*.13],axis=2)
    linear = unit((rgb*.72+.009)*tint)
    result = np.where(linear<.00313,linear*12.92,1.055*linear**(1./2.4)-.055)
    Image.fromarray(np.uint8(np.round(result*255))).save(folder/"hinterland.png")
    # Use the difference between high and low sun images as a coarse shadow
    # indicator. Long shadow + bright neutral roof is evidence of a skyline mass.
    winter = (.38*red[2]+.48*green[2]+.14*blue[2])
    summer = (.38*red[0]+.48*green[0]+.14*blue[0])
    shade = unit((.035-winter)*48)*unit((summer-.022)*29)*unit((.5-ndvi[0])*4)*unit(1-water)
    achromatic = unit((blue[0]+.01)/(red[0]+.01)*2.7-1.36)
    roof = unit((summer-.071)*10)*unit((.4-ndvi[0])*4.9)*achromatic
    roof = np.maximum(roof,unit((winter-.084)*10)*unit((.37-ndvi[2])*4)*achromatic*.84)
    fields = np.stack([green_cover,water,roof,shade],axis=-1)
    np.savez_compressed(folder/"cover.npz",cover=np.uint8(np.round(fields*255)))
    print("Regional land cover and colour", fields.shape)
    return fields


if __name__ == "__main__":
    bands = read_all(Path(sys.argv[1]))
    landscape(bands,REF)
