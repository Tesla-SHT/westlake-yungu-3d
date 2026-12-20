"""Continuous timber cove visible through the auditorium's glazed drum."""
from math import cos,sin,pi
import numpy as np

from cinema import practical
from meshkit import Batch,TAU,polar
from siteplan import HALL
from surfaces import (surface,shader,node,ramp,mix,scale_vec,noise,bump,math_node,
                      rgb,daylight_keys)


def material():
    surface('covedOak','c58d53',.424,.058,coat=.128)
    tree,bs=shader('covedOak')
    coord=node(tree,'ShaderNodeTexCoord',-1512,325)
    uv=coord.outputs["UV"]
    grain=scale_vec(tree,uv,(.78,29.,1.),-1237,548)
    tint=noise(tree,grain,3.49,3.5,-1026,623)
    timber=ramp(tree,tint,[(.12,'764423'),(.504,'c1945b'),(.87,'e7c387')],-816,794,'Oak grain')
    brick=node(tree,'ShaderNodeTexBrick',-1078,239,'Horizontal veneers')
    tree.links.new(uv,brick.inputs['Vector'])
    brick.offset=.46
    brick.offset_frequency=2
    brick.inputs['Color1'].default_value=rgb('fffcf5')
    brick.inputs['Color2'].default_value=rgb('e3d5bb')
    brick.inputs['Mortar'].default_value=rgb('6f4b29')
    brick.inputs['Scale'].default_value=1.
    brick.inputs['Brick Width'].default_value=1.853
    brick.inputs['Row Height'].default_value=.129
    brick.inputs['Mortar Size'].default_value=.00141
    brick.inputs['Mortar Smooth'].default_value=.00064
    panel=mix(tree,'MULTIPLY',timber,brick.outputs['Color'],.82,-473,625)
    tree.links.new(panel,bs.inputs["Base Color"])
    bump(tree,bs,panel,.138,.00135,78,-163)
    height=node(tree,'ShaderNodeSeparateXYZ',-814,-206)
    tree.links.new(uv,height.inputs[0])
    y=math_node(tree,'MULTIPLY',height.outputs[1],.067,-637,-201)
    glancing=ramp(tree,y,[(.0,'e18f49'),(.174,'ad672f'),(.416,'e98841'),
                           (.765,'ffb466'),(1.,'fff1bd')],-406,173,'Concealed wash')
    warm=mix(tree,'MULTIPLY',glancing,panel,.543,57,440)
    tree.links.new(warm,bs.inputs["Emission Color"])
    daylight_keys(bs.inputs["Emission Strength"],.064,2.987)
    surface('floorLobby','ccc6bb',.234,.203,coat=.227)
    surface('glowLine','f1d5a4',.234,.114,('ffdc8a',.016,13.82))


def radius(a):
    return 24.67+2.21*cos(a-.977)


def timber_wall(b,emit):
    # An elliptical, smoothly flared section follows the study section. The
    # eccentricity leaves a wider gallery towards the western entrance.
    material()
    nx,ny=318,41
    coords=[]
    uv=[]
    faces=[]
    for j in range(nx+1):
        angle=TAU*j/nx
        r0=radius(angle)
        ca,sa=cos(angle),sin(angle)
        arc=0.
        for k in range(ny+1):
            u=k/ny
            r=r0+(32.764-r0)*(1.-cos(u*pi*.5))**1.468
            z=.523+10.039*(1.-(1.-u)**1.905)
            if k:arc+=np.hypot(r-last_r,z-last_z)
            last_r,last_z=r,z
            coords.append((HALL[0]+r*ca,HALL[1]+r*sa,z))
            uv.append((angle*26.,arc))
            if j<nx and k<ny:
                i=j*(ny+1)+k
                faces.append((i,i+ny+1,i+ny+2,i+1))
    b.indexed('covedOak',coords,faces,smooth=True)
    wall=emit(b,'Foyer · timber shell | 弧形木饰面')
    mesh=wall.data
    indices=np.empty(len(mesh.loops),np.int32)
    mesh.loops.foreach_get('vertex_index',indices)
    layer=mesh.uv_layers.new(name="Metres")
    layer.data.foreach_set('uv',np.asarray(uv,np.float32)[indices].ravel())
    for j in range(nx):
        a,a1=j*TAU/nx,(j+1)*TAU/nx
        r,r1=radius(a),radius(a1)
        b.face('edge',[polar(HALL,r-.022,a,.319),polar(HALL,r1-.022,a1,.319),
                       polar(HALL,r1-.022,a1,.565),polar(HALL,r-.022,a,.565)])
        b.tube('lineLight',polar(HALL,r+.15,a,.43),polar(HALL,r1+.15,a1,.43),.017,5,cap=False)
    b.post('floorLobby',*HALL,.415,.426,32.75,266)
    # A ring of thin strips and a suspended door rail, seen through the glazing.
    b.annulus('glowLine',HALL,32.2,32.53,4.796,4.876,n=324)
    b.annulus('bronzeSill',HALL,32.32,32.6,4.887,4.994,n=324)
    b.annulus('glowLine',HALL,32.52,32.69,10.415,10.457,n=324)
    for j in range(24):
        a=TAU*(j+.5)/24
        r=radius(a)
        fixture=practical('E0 · Oak wash',polar(HALL,r+2.3,a,4.51),161,
                            colour=(1.,.473,.201),area=(3.42,3.67))
        fixture.rotation_euler=(pi*.5,0,a+pi*.5)
        for k in range(5):
            theta=a+TAU*(k-2)/120
            b.box('warm',*polar(HALL,32.5,theta,2.68),.175,.088,4.341,theta)
            if j%6==0 and k in (1,2,3):
                b.box('bronzeSill',*polar(HALL,r+.193,theta,1.99),.14,1.287,3.117,theta)
                b.box('oak',*polar(HALL,r+.279,theta,1.988),.057,1.153,2.998,theta)
                b.post('brassSill',*polar(HALL,r+.352,theta+.013,0)[:2],1.259,2.14,.03,8)
    emit(b,'Foyer · glazing reveals | 内侧门框与藏灯')
    b.annulus('floorLobby',HALL,32.754,40.91,.419,.421,n=324)
    for r in [32.78,36.637,40.168]:
        b.annulus('joint',HALL,r,r+.011,.421,.423,n=294)
    emit(b,'Colonnade · terrazzo | 柱廊水磨石')


def foyer(b,emit):
    surface('bronzeSill','8a6851',.295,.425)
    surface('brassSill','d8b374',.223,.721)
    timber_wall(b,emit)
