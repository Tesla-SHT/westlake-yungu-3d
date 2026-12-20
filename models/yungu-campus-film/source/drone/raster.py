"""Native EGL rendering of the lightweight campus and the flight camera.

Uses the same metric GLB and procedural shaders as the walk. It reprojects
triangles, trunks, foliage and the city's elevation mesh for each pose. This
is an exterior preview renderer, independent of the Cycles hero plates.
"""
import csv
import gzip
import json
from pathlib import Path
import re
import struct
import math
import time

import cv2
import moderngl as gl
import numpy as np
from PIL import Image
from scipy.spatial.transform import Rotation

from encode import load

BASIS=np.array([[1.,0.,0.],[0.,0.,1.],[0.,-1.,0.]],dtype='f4')
FULLSCREEN="""#version 330
out vec2 coord;
void main(){
    vec2 uv=vec2((gl_VertexID<<1)&2, gl_VertexID&2);
    coord=uv;
    gl_Position=vec4(2.*uv-1.,0.,1.);
}
"""
BUILDING="""#version 330
in vec3 position;
in vec3 normal;
in vec3 color;
in vec2 uv;
out vec3 p;
out vec3 n;
out vec3 tint;
out vec2 lightUV;
uniform mat4 camera;
void main(){
    p=position;
    n=normalize(normal);
    tint=color;
    lightUV=uv;
    gl_Position=camera*vec4(position,1.);
}
"""
POST="""#version 330
in vec2 coord;
out vec4 result;
uniform sampler2D plate;
uniform sampler2D depth;
uniform vec2 texel;
uniform float evening;
uniform float nearZ;
uniform mat4 reprojection;
uniform float shutter;
float distanceAt(vec2 at){
    return nearZ/max(1.e-6,1.-texture(depth,at).r);
}
void main(){
    vec3 c=texture(plate,coord).rgb;
    float z=distanceAt(coord);
    // Grounded in the camera transform of this shot. Integrate within
    // a single exposure, without mixing adjacent frames or crossing a cut.
    if (shutter>0.) {
        vec4 projected=reprojection*vec4(coord*2.-1.,texture(depth,coord).r*2.-1.,1.);
        vec2 delta=(projected.xy/max(.16,projected.w)*.5+.5-coord)*shutter;
        float speed=length(delta/texel);
        if (speed>.5) {
            delta*=min(1.,94./speed);
            float weight=1.;
            for (int j=-5; j<=5; ++j) {
                if (j==0) continue;
                vec2 q=coord+delta*float(j)/11.;
                float dz=abs(z-distanceAt(q))/max(z,1.);
                float f=1.-.87*smoothstep(.042,.23,dz);
                c+=texture(plate,q).rgb*f;
                weight+=f;
            }
            c/=weight;
        }
    }
    float occlusion=0.;
    vec3 halo=vec3(0.);
    float angle=0.;
    for(int i=0;i<12;i++){
        vec2 ray=vec2(cos(angle),sin(angle));
        angle+=2.399963;
        float fraction=(float(i)+.4)/12.;
        vec2 d=texel*ray*(1.+fraction*min(24.,173./max(1.,z)));
        float za=distanceAt(coord+d);
        float dz=(z-za)/max(.8,min(9.,z*.147));
        occlusion+=smoothstep(.003,.078,dz)*(1.-smoothstep(.21,1.17,dz));
        vec3 lum=texture(plate,coord+ray*texel*(.7+fraction*8.)).rgb;
        halo+=max(lum-vec3(.55),vec3(0.));
    }
    c*=1.-.32*occlusion/12.;
    c+=mix(.065,.155,evening)*halo/12.;
    c=max(vec3(0.),c);
    // Soft shoulder tames bright glazing without clipping facade contrast.
    vec3 h=max(vec3(0.),c-.72);
    c=min(c,vec3(.72))+.325*(1.-exp(-h/.325));
    vec3 srgb=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));
    result=vec4(srgb,1.);
}
"""


def srgb(hexcode):
    c=np.array(list(bytes.fromhex(hexcode)),float)/255.
    return np.where(c>.04045,((c+.055)/1.055)**2.4,c/12.92)


def snippet(source, marker):
    return source.split(marker,1)[1].split(chr(96),2)[1]


def fragment(body, camera=True):
    head='#version 330\nout vec4 outputColor;\n'
    if camera:
        head+='uniform vec3 cameraPosition;\n'
    return head+body.replace('varying ','in ').replace('texture2D(','texture(').replace(
        '#include <colorspace_fragment>','').replace('gl_FragColor','outputColor')


def table(root):
    with (root/'FPV/poses.csv').open('r',encoding='utf8',newline='') as stream:
        rows=list(csv.DictReader(stream))
    positions=np.empty((len(rows),3,4),'f4')
    lenses=np.empty((len(rows),4),'f4')
    for i,r in enumerate(rows):
        assert int(r['frame'])==i
        positions[i]=BASIS @ np.array([[float(r[f'camera_to_world_{j}{k}']) for k in range(4)] for j in range(3)])
        lenses[i]=[r[k] for k in ('fx_px','fy_px','cx_px','cy_px')]
    return positions,lenses


class Glb:
    def __init__(self,path):
        binary=path.read_bytes()
        n=struct.unpack_from('<I',binary,12)[0]
        self.doc=json.loads(binary[20:20+n])
        self.contents=memoryview(binary)[28+n:]

    def buffer(self,i):
        view=self.doc['bufferViews'][i]
        offset=view.get('byteOffset',0)
        return self.contents[offset:offset+view['byteLength']]

    def attr(self,i):
        acc=self.doc['accessors'][i]
        dtype={5126:'<f4',5120:'i1',5121:'u1',5123:'<u2',5125:'<u4'}[acc['componentType']]
        cols={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[acc['type']]
        data=np.frombuffer(self.buffer(acc['bufferView']),dtype).reshape(acc['count'],-1)[:,:cols]
        if acc.get('normalized'):
            data=data.astype('f4')/np.iinfo(data.dtype).max
        return data

    def geometry(self,node):
        p=self.doc['meshes'][node['mesh']]['primitives'][0]
        attrs=p['attributes']
        x=self.attr(attrs['POSITION'])
        n=self.attr(attrs['NORMAL'])
        uv=self.attr(attrs['TEXCOORD_0']) if 'TEXCOORD_0' in attrs else np.zeros((len(x),2),'f4')
        color=self.attr(attrs['COLOR_0'])[:,:3]
        tri=self.attr(p['indices']).ravel()
        if 'extensions' in node:
            ins=node['extensions']['EXT_mesh_gpu_instancing']['attributes']
            scale=self.attr(ins['SCALE'])
            pos=self.attr(ins['TRANSLATION'])
            rot=Rotation.from_quat(self.attr(ins['ROTATION'])).as_matrix().astype('f4')
            tri=(tri[None,:]+len(x)*np.arange(len(pos),dtype='i4')[:,None]).ravel()
            x=((x[None,:,:]*scale[:,None,:])@rot.transpose(0,2,1)+pos[:,None,:]).reshape(-1,3)
            n=(n@rot.transpose(0,2,1)).reshape(-1,3)
            uv=np.tile(uv,(len(pos),1))
            color=np.tile(color,(len(pos),1))
        return x,n,color,uv,tri


class Campus:
    def __init__(self,web,delivery,width=1920,device=0,architecture=None):
        self.architecture=architecture
        self.web=web
        self.root=web/'assets'
        self.src=web/'src'
        self.poses,self.lenses=table(delivery)
        self.ctx=c=gl.create_standalone_context(backend='egl',device_index=device,require=330)
        print(c.info['GL_RENDERER'],'EGL',width,flush=True)
        self.width=width
        self.size=(width,width*9//16)
        self.depth=c.depth_texture(self.size)
        self.depth.compare_func=''
        self.depth.repeat_x=self.depth.repeat_y=False
        self.color=c.texture(self.size,4,dtype='f2')
        self.color.repeat_x=self.color.repeat_y=False
        self.screen=c.framebuffer([self.color],self.depth)
        self.output=c.simple_framebuffer(self.size,components=4)
        post=c.program(vertex_shader=FULLSCREEN,fragment_shader=POST)
        self.post=post
        self.post_vao=c.vertex_array(post,[])
        post['plate'].value=0
        post['depth'].value=1
        post['texel'].value=tuple(1./n for n in self.size)
        self.state={}
        self.uniforms={}
        self.textures={}
        self.samplers={}
        self.programs=[]
        self.draws=[]
        self.geometries=[]
        self.objects=0
        self.build()
        print('Prepared',self.objects,'visible assemblies',flush=True)

    def material(self,vertex,frag):
        shader=self.ctx.program(vertex_shader=vertex,fragment_shader=frag)
        self.programs.append(shader)
        return shader

    def texture(self,key,im,srgb_input=False,tile=True,mips=True):
        image=np.ascontiguousarray(im,dtype='u1')
        components=1 if image.ndim==2 else image.shape[2]
        kwargs={}
        if srgb_input:
            kwargs['internal_format']=0x8C43 if components==4 else 0x8C41
        tex=self.ctx.texture((image.shape[1],image.shape[0]),components,image.tobytes(),**kwargs)
        tex.repeat_x=tex.repeat_y=tile
        if mips:
            tex.build_mipmaps()
            tex.anisotropy=4.
        self.textures[key]=tex
        return tex

    def photo(self,key,path,srgb_input=False,tile=True,alpha=False):
        with Image.open(self.root/path) as pic:
            im=np.asarray(pic.convert('RGBA' if alpha else 'RGB'))[::-1]
        return self.texture(key,im,srgb_input,tile)

    def geometry(self,program,attributes,layout,indices=None):
        vertices=self.ctx.buffer(np.ascontiguousarray(attributes,dtype='f4').tobytes())
        index=None
        if indices is not None:
            index=self.ctx.buffer(np.ascontiguousarray(indices,dtype='u4').tobytes())
        self.geometries.append((vertices,index))
        return self.ctx.vertex_array(program,[(vertices,*layout)],index)

    def surfaces(self,building,x,n,color,uv,tri,options):
        batch=self.geometry(building,np.hstack([x,n,color,uv]),
                            ('3f 3f 3f 2f','position','normal','color','uv'),tri)
        a,b=x.min(0),x.max(0)
        self.draws.append((batch,options))
        self.bounds.append(np.r_[.5*(a+b),np.linalg.norm(b-a)*.5])
        self.objects+=1

    def build(self):
        source=(self.src/'materials.js').read_text()
        atm=snippet(source,'const atmosphere =')
        code=atm+snippet(source,'const fragment =')
        if self.architecture:
            from . import daylight
            code=daylight.surface(code)
        frag=fragment(code)
        self.building=building=self.material(BUILDING,frag)
        self.sky=sky=self.material(FULLSCREEN,fragment(atm+"""
        in vec2 coord;
        uniform mat3 rays;
        void main(){
            vec3 d=rays*vec3(coord*2.-1.,1.);
            gl_FragColor=vec4(clouds(d),1.);
        }"""))
        self.horizon=self.ctx.vertex_array(sky,[])
        for state in ('day','dusk'):
            sky_map=self.photo('sky-'+state,'sky/'+state+'.webp',True)
            sky_map.repeat_y=False
        for key,filename in zip(['granite','paving','turf','road','frost'],
            ['granite_tile','concrete_pavement_02','grass_ground','clean_asphalt','asphalt_snow']):
            self.photo(key,'surface/'+filename+'.webp')
        field=np.frombuffer(gzip.decompress((self.root/'lighting.gz').read_bytes()),'u1')
        self.texture('lightAtlas',field.reshape(2560,2560,4),False,False,False)
        glb=Glb(self.root/'campus.glb')
        compressed=glb.buffer(glb.doc['images'][0]['bufferView'])
        self.texture('shadows',cv2.imdecode(np.frombuffer(compressed,'u1'),0),False,False)
        self.bounds=[]
        forest=load(self.root/'trees.json')['species']
        plantings={profile['layer']:profile for profile in forest}
        self.trees_from_master={}
        if self.architecture:
            daylight.architecture(self,self.architecture)
            self.trees_from_master=load(self.architecture/'plantings.json')
        self.street=[]
        self.foliage=[]
        for i,node in enumerate(glb.doc['nodes']):
            if i in plantings:
                self.trees(glb,node,i-183,plantings[i])
                continue
            label=node['name']
            layer=int(node.get('extras',{}).get('layer','00')[:2])
            if self.architecture and (2<=layer<=21 or layer in (29,35)):
                continue
            p=glb.doc['meshes'][node['mesh']]['primitives'][0]
            props=dict(surface=int('TEXCOORD_0' in p['attributes']),loop=layer==3,canopy=False,
                       auditorium=layer==2,beacon='titanium' in label,
                       portal='South portal' in label,lettering='南门铜字' in label,
                       stoneName='South name wall' in label,lamp=bool(re.search('lamp|light|Bollard',label,re.I)))
            if i in (194,195):
                attrs=node['extensions']['EXT_mesh_gpu_instancing']['attributes']
                local=np.array([0.,3.44,0.] if i==194 else [1.97,7.13,0.])
                rotation=Rotation.from_quat(glb.attr(attrs['ROTATION']))
                centers=glb.attr(attrs['TRANSLATION'])+rotation.apply(local*glb.attr(attrs['SCALE']))
                self.street.extend((x,h,z,.86 if i==194 else 1.12) for x,h,z in centers)
            self.surfaces(building,*glb.geometry(node),props)
        if self.architecture:
            self.garden()
        self.make_grove()
        if self.architecture:
            daylight.ground_shade(self)
            self.mirror=self.ctx.texture((self.width//2,self.size[1]//2),4,dtype='f2')
            self.mirror.repeat_x=self.mirror.repeat_y=False
            self.mirror_screen=self.ctx.framebuffer([self.mirror],self.ctx.depth_renderbuffer(self.mirror.size))
        self.district()
        self.lights()
        if self.architecture:
            from .traffic import Company
            self.cast=Company(self,self.architecture/'cast')
        self.bounds=np.array(self.bounds,dtype='f4')
        self.centers=np.column_stack([self.bounds[:,:3],np.ones(len(self.bounds),'f4')])
        for prog in self.programs:
            for i,key in enumerate(('panorama','shadows','lightAtlas','granite','paving','turf',
                                    'road','frost','forest','cover','lights','keyShadow','skyShadow','treeShade','mirrorView')):
                if key in prog:
                    prog[key].value=i
                    self.samplers[key]=i


    def trees(self,glb,node,species,profile):
        attrs=node['extensions']['EXT_mesh_gpu_instancing']['attributes']
        xyz=glb.attr(attrs['TRANSLATION'])
        scale=glb.attr(attrs['SCALE'])
        if self.architecture:
            plants=np.asarray(self.trees_from_master[profile['name']],dtype='f4')
            xyz,scale=plants[:,:3],plants[:,3:]
        w=profile['scale']*scale[:,0]
        h=profile['scale']*scale[:,1]
        height=profile['center']*scale[:,1]
        center=xyz.copy()
        center[:,1]+=height
        self.foliage.append((species,center,w,h))
        # A six-sided trunk extends to the interior of the crown.
        theta=np.linspace(0,math.tau,6,endpoint=False)
        normals=np.vstack([np.column_stack((np.cos(theta),theta*0,np.sin(theta)))]*2)
        trunk=normals*np.repeat([.113,.066],6)[:,None]
        trunk[6:,1]=.68
        x=trunk[None,:,:]*scale[:,None,:]
        x[:,6:,1]=height[:,None]*.69
        x+=xyz[:,None,:]
        x=x.reshape(-1,3)
        n=np.tile(normals,(len(xyz),1))
        offsets=np.arange(6)
        loop=(offsets+1)%6
        ids=np.column_stack([offsets,loop,loop+6,offsets,loop+6,offsets+6]).ravel()
        tri=ids[None,:]+12*np.arange(len(xyz))[:,None]
        color=np.tile(srgb('6c5a4a'),(len(x),1))
        uv=np.zeros((len(x),2),'f4')
        self.surfaces(self.building,x,n,color,uv,tri,
                      dict(surface=0,loop=False,canopy=True,beacon=False,portal=False,
                           lettering=False,stoneName=False,lamp=False,auditorium=False))


    def garden(self):
        from encode import checksum
        folder=self.architecture
        shrubs=load(folder/'understory.json')
        texture=folder/'understory.png'
        assert checksum(texture)==shrubs['image']
        with Image.open(texture) as pic:
            self.texture('shrubs',np.asarray(pic.convert('RGBA'))[::-1],True,False)
        for i,profile in enumerate(shrubs['species']):
            points=np.asarray(shrubs['positions'][profile['name']],dtype='f4')
            if not len(points):
                continue
            center=points[:,:3].copy()
            center[:,1]+=profile['center']*points[:,4]
            w=profile['scale']*points[:,3]
            h=profile['scale']*points[:,4]
            self.foliage.append((i+12,center,w,h))

    def make_grove(self):
        source=(self.src/'grove.js').read_text()
        vertex="""#version 330
        uniform mat4 camera;
        uniform vec3 cameraPosition;
        in vec3 center;
        in vec2 dimensions;
        in vec2 corner;
        out vec2 xy;
        out float angle;
        out float variation;
        out float distanceToEye;
        void main(){
            variation=fract(dot(center.xz,vec2(37.04,31.417)));
            vec3 eye=normalize(cameraPosition-center);
            angle=clamp(asin(clamp(eye.y,0.,.9999))*57.296,5.,83.);
            vec3 right=normalize(cross(vec3(0.,1.,0.),eye+vec3(.00001,0.,0.)));
            vec3 top=mix(vec3(0.,1.,0.),normalize(cross(eye,right)),smoothstep(.014,.29,eye.y));
            vec3 p=center+right*(corner.x-.5)*dimensions.x+top*(corner.y-.5)*dimensions.y;
            xy=vec2(variation>.47 ? 1.-corner.x : corner.x,1.-corner.y);
            distanceToEye=distance(cameraPosition,center);
            gl_Position=camera*vec4(p,1.);
        }
        """
        self.photo('forest','trees.webp',True,False,True)
        paint=snippet(source,'fragmentShader:')
        if self.architecture:
            vertex=vertex.replace('out vec2 xy;', 'out vec2 xy;\n out vec3 gardenPosition;')
            vertex=vertex.replace('distanceToEye=distance(cameraPosition,center);',
                                  'gardenPosition=p;distanceToEye=distance(cameraPosition,center);')
            paint=paint.replace('uniform sampler2D forest;', '''
                uniform sampler2D forest;
                uniform sampler2D keyShadow;
                in vec3 gardenPosition;
            ''')
            paint=paint.replace('color*=sunTint;', '''
                vec2 uv=(gardenPosition.xz-gardenPosition.y*vec2(.922,.627))/1664.+.5;
                float height=texture2D(keyShadow,uv).r;
                float shade=smoothstep(.24,.87,height-gardenPosition.y);
                color*=mix(vec3(1.),vec3(.37,.448,.54),shade*(1.-sunset));
                color*=.78+.22*(1.-smoothstep(.42,1.,xy.y));
                color*=sunTint;
            ''')
        self.grove=self.material(vertex,fragment(paint))
        self.leaves=[]
        corners=np.array([[0.,0.],[1.,0.],[1.,1.],[0.,1.]],'f4')
        for species,center,w,h in self.foliage:
            anchors=np.repeat(np.column_stack((center,w,h)),4,axis=0)
            points=np.hstack([anchors,np.tile(corners,(len(w),1))])
            tri=np.array([0,1,2,0,2,3])[None,:]+4*np.arange(len(w))[:,None]
            geom=self.geometry(self.grove,points,('3f 2f 2f','center','dimensions','corner'),tri)
            self.leaves.append((species,geom))

    def district(self):
        text=(self.src/'district.js').read_text()
        stage=snippet(text,'fragmentShader:')
        if self.architecture:
            stage=stage.replace('float close=1.-smoothstep(1050.,3650.,eyeDistance);','''
                float close=1.-smoothstep(750.,2750.,eyeDistance);
                vec2 floorIndex=floor(face);
                float zone=rand(floor(p.xz/87.));
                vec3 concrete=mix(vec3(.91,1.,1.07),vec3(1.12,1.014,.86),zone);
                rgb*=concrete*(.79+.2*smoothstep(1.,34.,p.y));
                rgb*=1.-.21*smoothstep(.37,.49,inside.y);
                rgb*=1.-.15*smoothstep(.36,.49,inside.x);
                rgb+=.034*glass*rand(floorIndex)*vec3(.83,.96,1.);
            ''')
            stage=stage.replace('sightRange*1.14','sightRange*.81')
        vertex="""#version 330
        uniform mat4 camera;
        in vec3 position;
        in vec3 normal;
        out vec3 p;
        out vec3 n;
        void main(){
            p=position;
            n=normal;
            gl_Position=camera*vec4(p,1.);
        }"""
        ground=self.material(vertex,fragment(stage))
        buildings=self.material(vertex,fragment('#define USE_INSTANCING\n'+stage))
        data=(self.root/'district.bin').read_bytes()
        size,area,count,units=struct.unpack_from('<4i',data,0)
        envelope=np.frombuffer(data,'<f4',offset=16,count=count*7).reshape(-1,7)
        height=np.frombuffer(data,'<i2',offset=16+count*28).reshape(size,size)/units
        u=np.linspace(-area,area,size)
        x,z=np.meshgrid(u,u)
        terrain=np.stack([x,height,z],axis=-1)
        slope=np.cross(np.gradient(terrain,axis=0),np.gradient(terrain,axis=1))
        slope/=np.maximum(np.linalg.norm(slope,axis=2,keepdims=True),1.e-6)
        corner=np.arange(size*size).reshape(size,size)[:-1,:-1].ravel()
        tris=corner[:,None]+np.array([0,size,1,1,size,size+1])
        layout=('3f 3f','position','normal')
        self.ground=self.geometry(ground,np.hstack([terrain.reshape(-1,3),slope.reshape(-1,3)]),layout,tris)
        self.photo('cover','district.webp',True,False)
        self.photo('lights','roads.webp',False,False)
        box=[]
        for axis in range(3):
            for direction in (-1.,1.):
                n=np.eye(3)[axis]*direction
                u=np.eye(3)[(axis+1)%3]
                v=np.eye(3)[(axis+2)%3]*direction
                for i,j in [(-1,-1),(1,-1),(1,1),(-1,-1),(1,1),(-1,1)]:
                    box.append(np.r_[.5*(n+i*u+j*v),n])
        proto=np.array(box)
        pose=Rotation.from_euler('y',-envelope[:,6]).as_matrix().transpose(0,2,1)
        # District records use x, z, height. The native renderer is Y-up.
        scales=envelope[:,[3,5,4]]
        centers=envelope[:,[0,2,1]]
        xyz=(proto[None,:,:3]*scales[:,None,:])@pose+centers[:,None,:]
        normals=proto[:,3:]@pose
        self.blocks=self.geometry(buildings,np.hstack([xyz.reshape(-1,3),normals.reshape(-1,3)]),layout)

    def lights(self):
        source=(self.src/'lamps.js').read_text()
        vertex=snippet(source,'vertexShader:').replace('attribute ','in ').replace('varying ','out ')
        head='#version 330\nin vec3 position;\nuniform mat4 modelViewMatrix;\nuniform mat4 projectionMatrix;\n'
        shader=self.material(head+vertex,fragment(snippet(source,'fragmentShader:')))
        shader['pixels'].value=self.size[1]
        district=np.fromfile(self.root/'streetlights.bin','<f4').reshape(-1,4)
        points=np.vstack([self.street,district])
        self.bulbs=self.geometry(shader,points,('3f 1f','position','power'))

    @staticmethod
    def matrix(prog,key,value):
        if key in prog:
            prog[key].write(np.ascontiguousarray(value.T,dtype='f4').tobytes())

    def sample_pose(self,index):
        # Use the nearest proper rotation to the interpolated basis. In
        # particular this also handles roll crossing 180 degrees.
        frame=math.floor(index)
        t=index-frame
        if not t:
            return self.poses[frame], self.lenses[frame]
        blended=(1.-t)*self.poses[frame]+t*self.poses[frame+1]
        blended[:,:3]=Rotation.from_matrix(blended[:,:3]).as_matrix()
        return blended, (1.-t)*self.lenses[frame]+t*self.lenses[frame+1]

    def render(self,index,night,shutter=0.,direction=1,reflected=False):
        ctx=self.ctx
        frame_number=int(round(index))
        use_mirror=bool(self.architecture) and (
            145<=frame_number<=714 or 1512<=frame_number<=2020 or
            2770<=frame_number<=3545 or 6974<=frame_number<=7071)
        if use_mirror and not reflected:
            self.render(index,night,reflected=True)
        plane=-3.2
        target=self.mirror_screen if reflected else self.screen
        w,h=target.size
        pose,lens=self.sample_pose(index)
        eye=pose[:,3].copy()
        rot=pose[:,:3].copy()
        if reflected:
            eye[1]=2.*plane-eye[1]
            rot[1]*=-1.
        fx,fy,cx,cy=lens
        near=.077
        far=6200.
        view=np.eye(4)
        view[:3,:3]=rot.T
        view[:3,3]=-rot.T@eye
        proj=np.array([[fx/960.,0.,1.-cx/960.,0.],
                       [0.,fy/540.,cy/540.-1.,0.],
                       [0.,0.,(far+near)/(near-far),2.*far*near/(near-far)],
                       [0.,0.,-1.,0.]])
        camera=proj@view
        if shutter:
            next_pose,_=self.sample_pose(index+direction*.5)
            view2=view.copy()
            view2[:3,:3]=next_pose[:,:3].T
            view2[:3,3]=-view2[:3,:3]@next_pose[:,3]
            self.matrix(self.post,'reprojection',proj@view2@np.linalg.inv(camera))
        self.post['shutter'].value=2.*shutter
        rays=rot @ np.diag([960./fx,540./fy,-1.])
        self.matrix(self.sky,'rays',rays)
        self.textures['panorama']=self.textures['sky-dusk' if night else 'sky-day']
        if self.architecture:
            self.textures['mirrorView']=self.textures['panorama'] if reflected else self.mirror
        for key,unit in self.samplers.items():
            self.textures[key].use(unit)
        t=float(np.clip((eye[1]-70.)/370.,0.,1.))
        t=t*t*(3.-2.*t)
        evening_haze='566e99' if self.architecture else '7087ae'
        haze=srgb(evening_haze)*(1.-t*.98)+srgb('203558')*t*.98 if night else srgb('dde7f2')
        reach=1490*(1.+1.73*t) if night else 1550*(1.+.66*t)
        frame=dict(cameraPosition=tuple(eye),time=index/25.,mist=tuple(haze),sightRange=reach,
                   skyRotation=2.19 if night else 2.32,sunset=float(night),winter=0.,
                   sunTint=(.20,.26,.43) if night else (1.,1.,1.))
        if self.architecture:
            frame.update(pixelSize=(1./w,1./h),reflected=reflected,haveMirror=use_mirror,planeHeight=plane)
        for prog in self.programs:
            self.matrix(prog,'camera',camera)
            self.matrix(prog,'modelViewMatrix',view)
            self.matrix(prog,'projectionMatrix',proj)
            for key,value in frame.items():
                if key in prog:
                    prog[key].value=value
        target.use()
        ctx.viewport=(0,0,w,h)
        target.clear(.11,.12,.21,1.,depth=1.)
        ctx.enable_only(0)
        self.horizon.render(vertices=3)
        ctx.enable_only(gl.DEPTH_TEST)
        ctx.depth_func='<='
        self.ground.render()
        self.blocks.render()
        planes=np.vstack([camera[3]+camera[k]*sign for k in range(3) for sign in (-1,1)])
        planes/=np.linalg.norm(planes[:,:3],axis=1,keepdims=True)
        visible=(self.centers@planes.T>=-self.bounds[:,3:]).all(axis=1)
        previous=None
        for number in np.where(visible)[0]:
            geo,flags=self.draws[number]
            if flags!=previous:
                for key,value in flags.items():
                    self.building[key].value=value
                previous=flags
            geo.render()
        if self.architecture:
            target.depth_mask=True
            self.cast.render(index,eye,planes)
        for species,geo in self.leaves:
            if species==12:
                self.textures['shrubs'].use(self.samplers['forest'])
            self.grove['species'].value=species%12
            geo.render()
        if reflected:
            return
        if night:
            ctx.enable(gl.BLEND|gl.PROGRAM_POINT_SIZE)
            ctx.blend_func=(gl.SRC_ALPHA,gl.ONE)
            self.screen.depth_mask=False
            self.bulbs.render(mode=gl.POINTS)
            self.screen.depth_mask=True
        ctx.enable_only(0)
        self.output.use()
        self.color.use(0)
        self.depth.use(1)
        self.post['nearZ'].value=near
        self.post['evening'].value=float(night)
        self.post_vao.render(vertices=3)
        result=np.frombuffer(self.output.read(components=3,alignment=1),'u1').reshape(h,w,3)
        return np.ascontiguousarray(result[::-1,:,::-1])


if __name__=='__main__':
    import argparse
    opts=argparse.ArgumentParser(description=__doc__)
    opts.add_argument('web',type=Path)
    opts.add_argument('delivery',type=Path)
    opts.add_argument('directory',type=Path)
    opts.add_argument('--width',type=int,default=1536)
    opts.add_argument('--architecture',type=Path)
    opts.add_argument('--device',type=int,default=0)
    opts.add_argument('--frames',default='325,555,1090,1622,1787,1970,2500,3300,3800,6701,6800,7264,7461')
    args=opts.parse_args()
    cv2.setNumThreads(2)
    args.directory.mkdir(exist_ok=True,parents=True)
    app=Campus(args.web,args.delivery,args.width,args.device,args.architecture)
    for f in map(int,args.frames.split(',')):
        start=time.monotonic()
        image=app.render(f,f>=6639)
        elapsed=time.monotonic()-start
        assert cv2.imwrite(str(args.directory/f'{f:04}.jpg'),image,[cv2.IMWRITE_JPEG_QUALITY,96])
        print('FRAME',f,round(elapsed,4),np.round(image.mean(axis=(0,1)),2),
              app.cast.count if app.architecture else '',flush=True)
