"""Turn a small number of wayfinding labels into real extruded outlines."""
from functools import lru_cache
from math import sin,cos
from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.pens.basePen import BasePen
from shapely import Polygon, GeometryCollection, affinity
import os

FONT_PATH=Path(os.environ.get("YUNGU_FONT","/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc"))


class Outline(BasePen):
    def __init__(self,glyphs):
        super().__init__(glyphs)
        self.paths=[]
        self.stroke=[]

    def _moveTo(self,p):
        self.stroke=[p]

    def _lineTo(self,p):
        self.stroke.append(p)

    def _curveToOne(self,p1,p2,p3):
        p0=self._getCurrentPoint()
        for t in (.2,.4,.6,.8,1.):
            self.stroke.append(tuple((1-t)**3*x+3*t*(1-t)**2*y+3*t*t*(1-t)*z+t**3*w
                                     for x,y,z,w in zip(p0,p1,p2,p3)))

    def _closePath(self):
        if len(self.stroke)>=3:
            self.paths.append(Polygon(self.stroke).buffer(0))
        self.stroke=[]


@lru_cache(maxsize=2)
def font():
    face=TTFont(FONT_PATH,fontNumber=2)
    return face.getGlyphSet(),face.getBestCmap(),face['head'].unitsPerEm


@lru_cache(maxsize=128)
def contours(char):
    glyphs,cmap,em=font()
    glyph=glyphs[cmap[ord(char)]]
    pen=Outline(glyphs)
    glyph.draw(pen)
    outline=GeometryCollection()
    for part in pen.paths:
        outline=outline.symmetric_difference(part)
    return outline,glyph.width/em


def sign(b,key,txt,x,y,z,size,a=0,depth=.016,tracking=.03):
    """Text baseline along plan angle a, readable from its right-hand normal."""
    em=font()[2]
    metrics=[contours(c) for c in txt]
    total=sum(advance for _,advance in metrics)+(len(txt)-1)*tracking
    cursor=-total/2
    for g,width in metrics:
        if not g.is_empty:
            k=len(b.xyz)
            shape=affinity.translate(affinity.scale(g,size/em,size/em,origin=(0,0)),xoff=cursor*size)
            b.slab(key,shape,depth,0)
            for i in range(k,len(b.xyz)):
                u,v,h=b.xyz[i]
                b.xyz[i]=(x+cos(a)*u+sin(a)*h,y+sin(a)*u-cos(a)*h,z+v)
        cursor+=width+tracking
