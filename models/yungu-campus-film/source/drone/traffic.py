"""World-space character animation, vehicles and parking for the FPV study."""
import moderngl as gl
import numpy as np
from scipy.spatial.transform import Rotation

from encode import load, checksum

BASIS=np.array([[1.,0.,0.],[0.,0.,1.],[0.,-1.,0.]],dtype='f4')
VERTEX="""#version 330
uniform mat4 camera;
uniform mat4 pose;
uniform float morph;
uniform vec3 wardrobe;
uniform int human;
in vec3 startPosition;
in vec3 endPosition;
in vec4 pigment;
out vec3 p;
out vec3 tint;
out float height;
void main(){
    vec3 local=mix(startPosition,endPosition,morph);
    p=(pose*vec4(local,1.)).xyz;
    height=local.z;
    vec3 ink=max(pigment.rgb,vec3(.012));
    vec3 shifted=wardrobe;
    if (human==1) {
        float h=(wardrobe.x-.5)*6.2831853;
        vec3 axis=normalize(vec3(1.));
        shifted=ink*cos(h)+cross(axis,ink)*sin(h)+axis*dot(axis,ink)*(1.-cos(h));
        shifted=mix(vec3(dot(axis,shifted)*.57735),shifted,wardrobe.y)*wardrobe.z;
    }
    tint=mix(ink,max(shifted,vec3(.008)),pigment.a);
    gl_Position=camera*vec4(p,1.);
}
"""
FRAGMENT="""#version 330
in vec3 p;
in vec3 tint;
in float height;
out vec4 result;
uniform sampler2D keyShadow;
uniform vec3 mist;
uniform float sightRange;
uniform vec3 cameraPosition;
uniform vec3 sunTint;
uniform float sunset;
uniform bool reflected;
uniform float planeHeight;
void main(){
    if(reflected && p.y<planeHeight)discard;
    vec3 n=normalize(cross(dFdx(p),dFdy(p)));
    vec3 l=normalize(vec3(.922,1.,.627));
    vec3 v=normalize(cameraPosition-p);
    n=faceforward(n,-v,n);
    vec2 uv=(p.xz-p.y*vec2(.922,.627))/1664.+.5;
    float direct=1.-smoothstep(.10,.4,texture(keyShadow,uv).r-p.y);
    float fresnel=pow(1.-max(dot(n,v),0.),5.);
    float shine=pow(max(dot(normalize(l+v),n),0.),60.);
    vec3 ambient=vec3(.422,.49,.61)*(.71+.25*n.y);
    vec3 sunlight=vec3(.98,.87,.73)*direct*max(dot(l,n),0.);
    vec3 rgb=tint*(ambient+sunlight*(1.-sunset));
    rgb+=vec3(.063,.085,.124)*fresnel+.26*direct*shine;
    rgb*=mix(.59,1.,smoothstep(.0,.23,height));
    rgb*=sunTint;
    float f=1.-exp(-pow(distance(p,cameraPosition)/sightRange,1.86));
    result=vec4(mix(rgb,mist,f),1.);
}
"""
BASE_VERTEX="""#version 330
uniform mat4 camera;
uniform mat4 pose;
uniform vec2 radius;
in vec2 corner;
out vec2 xy;
void main(){
    xy=corner;
    gl_Position=camera*pose*vec4(corner*radius,.026,1.);
}
"""
BASE_FRAGMENT="""#version 330
in vec2 xy;
out vec4 result;
void main(){
    float t=length(xy);
    float shade=1.-smoothstep(.26,1.,t);
    result=vec4(.008,.013,.02,shade*.63);
}
"""


class Asset:
    def __init__(self,ctx,shader,path,entry):
        assert checksum(path)==entry['sha256']
        with np.load(path) as data:
            colours=ctx.buffer(data['tint'].tobytes())
            indices=ctx.buffer(data['triangles'].tobytes())
            self.clock=data['phase']
            self.frames=[ctx.buffer(vertices.tobytes()) for vertices in data['points']]
        self.buffers=[colours,indices]
        self.spans=[]
        for i in range(max(len(self.frames)-1,1)):
            first=self.frames[i]
            last=self.frames[min(i+1,len(self.frames)-1)]
            model=ctx.vertex_array(shader,[(first,'3f','startPosition'),(last,'3f','endPosition'),
                                          (colours,'4f','pigment')],indices)
            self.spans.append(model)

    def phase(self,frame):
        if len(self.spans)==1:
            return self.spans[0],0.
        i=int(frame)
        now=float(self.clock[i])
        future=float(self.clock[i+1])
        step=(future-now)%len(self.spans)
        t=(now+(frame-i)*step)%len(self.spans)
        k=int(t)
        return self.spans[k],t-k


class Company:
    def __init__(self,app,directory):
        doc=load(directory/'cast.json')
        ctx=app.ctx
        self.app=app
        self.program=app.material(VERTEX,FRAGMENT)
        self.shadow=app.material(BASE_VERTEX,BASE_FRAGMENT)
        self.footprint=app.geometry(self.shadow,np.array([[-1,-1],[1,-1],[-1,1],[1,1]],'f4'),
                                   ('2f','corner'))
        self.assets=[Asset(ctx,self.program,directory/item['file'],item) for item in doc['meshes']]
        assert checksum(directory/'actions.npy')==doc['source']
        self.data=np.load(directory/'actions.npy',mmap_mode='r')
        self.items=doc['items']
        self.parents=np.asarray([e['parent'] for e in self.items])
        self.children=np.flatnonzero(self.parents>=0)
        self.types=np.asarray([int(e['layer']) for e in self.items])
        self.roots=np.where(self.parents>=0,self.parents,np.arange(len(self.items)))
        self.radius=np.where(self.types==46,3.6,1.65)
        self.reach=np.select([self.types==46,self.types==44],[312.,84.],default=176.)
        self.reach[0]=2000.
        self.radius[0]=600.
        self.matrices=np.tile(np.eye(4,dtype='f4'),(len(self.items),1,1))
        self.count=0
        print('Acting company',len(self.items),'parts in',len(self.assets),'assets',flush=True)

    def render(self,frame,eye,planes):
        j=int(frame)
        params=self.data[j]+(frame-j)*(self.data[j+1]-self.data[j])
        self.matrices[:,:3,:3]=Rotation.from_euler('xyz',params[:,3:6]).as_matrix()*params[:,None,6:9]
        self.matrices[:,:3,3]=params[:,:3]
        child=self.children
        self.matrices[child]=self.matrices[self.parents[child]]@self.matrices[child]
        self.matrices[:,:3,:]=BASIS@self.matrices[:,:3,:]
        center=self.matrices[self.roots,:3,3].copy()
        center[:,1]+=.86
        within=np.linalg.norm(center-eye,axis=1)<self.reach
        inside=(center@planes[:,:3].T+planes[:,3]>=-self.radius[:,None]).all(axis=1)
        visible=np.flatnonzero(within & inside)
        self.count=len(visible)
        animated={}
        for i in visible:
            item=self.items[i]
            shape=item['mesh']
            if shape not in animated:
                animated[shape]=self.assets[shape].phase(frame)
            batch,t=animated[shape]
            self.app.matrix(self.program,'pose',self.matrices[i])
            self.program['morph'].value=t
            self.program['human'].value=int(self.types[i]<44)
            self.program['wardrobe'].value=tuple(item['tint'])
            batch.render()
        ctx=self.app.ctx
        ctx.enable(gl.BLEND)
        ctx.blend_func=(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA)
        for i in visible:
            if self.parents[i]>=0 or self.types[i]==44:
                continue
            self.app.matrix(self.shadow,'pose',self.matrices[i])
            self.shadow['radius'].value=(1.49,3.15) if self.types[i]==46 else (.38,.63)
            self.footprint.render(mode=gl.TRIANGLE_STRIP)
        ctx.disable(gl.BLEND)
