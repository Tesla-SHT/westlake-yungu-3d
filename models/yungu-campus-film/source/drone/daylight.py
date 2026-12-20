"""Static, world-space campus lighting for the architectural flight preview.

Each visibility map stores the highest intercepted world Y in sheared XZ.
A finite set of directions keeps the indirect lighting stable during camera
motion. These maps are generated on the local GPU, not saved in the web app.
"""
import math
from pathlib import Path

import moderngl as gl
import numpy as np

from encode import load, checksum

SKY_SAMPLES = 20
AREA = 1664.
HIGH = 8192
LOW = 2048

VERTEX = """#version 330
in vec3 position;
uniform vec2 slope;
out float height;
void main(){
    height=position.y;
    vec2 ground=position.xz-slope*height;
    gl_Position=vec4(ground/832.,.58-height*.010,1.);
}
"""
FRAGMENT = """#version 330
in float height;
out float obstacle;
void main(){obstacle=height;}
"""


def architecture(scene, directory):
    data = load(directory/'surfaces.json')
    path = directory/'surfaces.bin'
    assert data['format'] == 'Yungu surfaces 2'
    assert checksum(path) == data['data_sha256']
    assert checksum(directory/'plantings.json') == data['trees_sha256']
    reader = np.memmap(path, dtype='f4', mode='r')
    keep = scene.ctx.program(vertex_shader=VERTEX, fragment_shader=FRAGMENT)
    site = []
    for item in data['objects']:
        a, b = np.asarray(item['low']), np.asarray(item['high'])
        offset = item['offset']//4
        points = reader[offset:offset+item['vertices']*11].reshape(-1,11)
        layout = ('3f 3f 3f 2f','position','normal','color','uv')
        batch = scene.geometry(scene.building, points, layout)
        vertex_buffer, _ = scene.geometries[-1]
        site.append(scene.ctx.vertex_array(keep, [(vertex_buffer,'3f 32x','position')]))
        scene.draws.append((batch, item['flags']))
        scene.bounds.append(np.r_[.5*(a+b), np.linalg.norm(b-a)*.5])
        scene.objects += 1
    print('FPV architecture', data['triangles'], 'triangles', flush=True)
    light_maps(scene, keep, site)
    for item in site:
        item.release()
    keep.release()


def light_maps(scene, program, batches):
    ctx = scene.ctx
    ctx.enable_only(gl.DEPTH_TEST)
    ctx.depth_func = '<'
    def cast(target, slope):
        target.use()
        ctx.viewport = (0,0,*target.size)
        target.clear(-40., 0., 0., 1., depth=1.)
        program['slope'].value = tuple(slope)
        for batch in batches:
            batch.render()
    key = ctx.texture((HIGH,HIGH), 1, dtype='f2')
    key.repeat_x=key.repeat_y=False
    key.filter=(gl.NEAREST,gl.NEAREST)
    buffer=ctx.depth_renderbuffer(key.size)
    frame=ctx.framebuffer([key],buffer)
    cast(frame,(.922,.627))
    scene.textures['keyShadow']=key
    frame.release()
    buffer.release()
    low = ctx.texture((LOW,LOW), 1, dtype='f2')
    buffer = ctx.depth_renderbuffer(low.size)
    frame = ctx.framebuffer([low], buffer)
    atlas = ctx.texture_array((LOW,LOW,SKY_SAMPLES), 1, dtype='f2')
    atlas.repeat_x=atlas.repeat_y=False
    atlas.filter=(gl.NEAREST,gl.NEAREST)
    # Equal solid angles with a small grazing cutoff at 13 degrees.
    slopes = []
    for j in range(SKY_SAMPLES):
        s = .218+.782*(j+.5)/SKY_SAMPLES
        a = (j+.4)*2.39996323
        v = math.sqrt(1.-s*s)/s
        slopes.append((math.cos(a)*v, math.sin(a)*v))
        cast(frame,slopes[-1])
        atlas.write(low.read(),viewport=(0,0,j,LOW,LOW,1))
    scene.building['directions'].write(np.asarray(slopes,'f4').tobytes())
    scene.textures['skyShadow']=atlas
    frame.release()
    buffer.release()
    low.release()
    print('Baked world-space light fields', HIGH, LOW, SKY_SAMPLES, flush=True)


FUNCTIONS = """
uniform sampler2D keyShadow;
uniform sampler2D treeShade;
uniform sampler2D mirrorView;
uniform sampler2D cover;
uniform sampler2D lights;
uniform vec2 pixelSize;
uniform float planeHeight;
uniform bool reflected;
uniform bool haveMirror;
uniform sampler2DArray skyShadow;
uniform vec2 directions[20];
float partition(float x) {
    float aa=min(.49,fwidth(x)*.62+.0001);
    return (1.-smoothstep(.021,.021+aa,abs(fract(x+.5)-.5)))*min(1.,.052/aa);
}
float keyVisibility(vec3 p,vec3 ns) {
    vec3 offset=p+ns*.156;
    vec2 uv=(offset.xz-offset.y*vec2(.922,.627))/1664.+.5;
    float value=0.;
    for (int j=0;j<9;j++) {
        float a=float(j)*2.39996;
        vec2 shift=vec2(cos(a),sin(a))*sqrt(float(j))*.35/8192.;
        float obstacle=texture(keyShadow,uv+shift).r;
        value+=1.-smoothstep(.035,.20,obstacle-offset.y);
    }
    return value/9.;
}
float skyVisibility(vec3 p,vec3 ns) {
    vec3 offset=p+ns*.68;
    float total=0.;
    float visible=0.;
    for (int j=0;j<20;j++) {
        vec2 slope=directions[j];
        float weight=max(.026,dot(ns,normalize(vec3(slope.x,1.,slope.y))));
        vec2 uv=(offset.xz-offset.y*slope)/1664.+.5;
        float height=texture(skyShadow,vec3(uv,float(j))).r;
        float block=smoothstep(.19,.99,height-offset.y);
        total+=weight;
        visible+=weight*(1.-block);
    }
    return visible/total;
}
float largeNoise(vec2 p) {
    vec2 base=floor(p);
    vec2 f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(noise2(base),noise2(base+vec2(1,0)),f.x),
               mix(noise2(base+vec2(0,1)),noise2(base+vec2(1)),f.x),f.y);
}
"""


DETAILS = """
  // Material identity comes from the film master. Only the paved ground
  // stores UV coordinates in the second attribute.
  if (reflected && (p.y<planeHeight+.015 || water)) discard;
  int material=surface==0 ? int(lightUV.x+.5) : 0;
  vec2 along=abs(normal.x)>abs(normal.z) ? p.zy : p.xy;
  vec2 panel=abs(normal.y)>.66 ? p.xz : along;
  float clean=1.-smoothstep(165.,535.,meters);
  float broad=largeNoise(p.xz*.083+vec2(p.y*.13,0.));
  float streak=largeNoise(along*vec2(1.2,.077));
  float sampleStone=texture2D(granite,panel*.173).r;
  float sampleTar=texture2D(road,panel*.175).r;
  bool groundGrass=(lawn && surface==1) || material==7;
  if (groundGrass) {
      vec3 lawnTex=texture2D(turf,p.xz*.178).rgb;
      float tufts=(lawnTex.r+lawnTex.g+lawnTex.b)*.33333;
      float stripe=.032*cos(dot(p.xz,vec2(.685,1.09)));
      base*=vec3(.83,.90,.91)*(.81+stripe+.31*broad+.18*streak);
      base*=mix(.96,clamp(.54+tufts*1.1,.62,1.41),clean);
      vec2 site=abs(p.xz)/vec2(566.,584.);
      float edge=smoothstep(.935,1.115,max(site.x,site.y));
      vec2 aerialUV=p.xz*vec2(1.,-1.)/10240.+.5;
      vec3 soil=texture2D(cover,aerialUV).rgb;
      float street=texture2D(lights,aerialUV).r;
      base=mix(base,mix(base*.47,soil*.97,.83),edge);
      base=mix(base,vec3(.127,.131,.136),edge*smoothstep(.075,.4,street));
      localLight+=edge*street*1.21;
  } else if (material==1) {
      // A shallow room layer sits behind the outside glass. The view
      // reflected by a vertical pane depends on its *world-space* normal.
      float arc=loop ? atan(p.x,-p.z)*122.9 : along.x;
      vec2 grid=vec2(arc/1.67,(p.y-.36)/3.74);
      vec2 cell=floor(grid);
      vec2 fringe=vec2(dot(eye.xz,vec2(-normal.z,normal.x)),eye.y)/max(.18,abs(dot(eye,normal)));
      vec2 interior=grid+fringe*vec2(.8,.385);
      float curtain=noise2(floor(interior)*vec2(.84,1.27));
      float shade=1.-smoothstep(.0,.046,abs(fract(interior.x)-.5));
      float shadeLine=partition(interior.y*14.);
      float pane=noise2(cell+floor(p.xz/48.));
      float sill=max(partition(grid.x*.5),partition(grid.y));
      float reflectedTree=largeNoise(p.xz*.068+r.xz*5.4);
      vec3 ray=normalize(r+vec3(.006*(pane-.5),.002,0.));
      float band=smoothstep(-.086,.065,ray.y-.125*reflectedTree);
      vec3 skyColour=clouds(ray);
      vec3 back=mix(vec3(.061,.082,.071), vec3(.192,.23,.231), .61*reflectedTree);
      vec3 reflection=mix(back,skyColour,band);
      vec3 body=base*(.74+.25*curtain+.23*shade+.12*shadeLine*clean);
      float metallic=.116+.48*glancing;
      base=mix(body,reflection*.69,metallic)*(.862+.23*pane);
      base*=1.-.31*clean*sill;
      lit*=.69+.28*curtain+.31*shade+.1*shadeLine;
      lit*=1.-.48*sill*clean;
  } else if (material==2) {
      lit=max(lit,1.24);
      base*=.64;
  } else if (material==3) {
      vec2 rel=p.xz-vec2(-36.11,-200.58);
      float ridges=partition(atan(rel.x,rel.y)*52.);
      base*=.92+.175*sampleStone-.32*ridges*clean;
  } else if (material==4) {
      float grid=joints(panel/vec2(2.45,1.25),.0024);
      base*=(.867+.19*sampleStone+.07*streak)*(1.-.33*grid*clean);
      base+=vec3(.032,.04,.052)*glancing;
  } else if (material==5) {
      vec2 brick=panel/vec2(.455,.128);
      brick.x+=.5*mod(floor(brick.y),2.);
      float mortar=joints(brick,.029);
      float irregular=noise2(floor(brick));
      base*=.71+.19*streak+.165*irregular+.135*sampleStone;
      base=mix(base,vec3(.229,.192,.179),.56*mortar*detail);
  } else if (material==6) {
      base*=.67+.21*broad+.23*streak+.36*sampleTar;
      base*=1.-.29*joints(panel*vec2(.71,.421),.0045)*clean;
  } else if (material==8) {
      float grain=largeNoise(panel*vec2(46.,1.1));
      base*=.61+.44*grain+.24*streak;
  } else if (material==9) {
      float seam=joints(panel/vec2(1.5,.9),.004);
      base*=(.73+.21*streak+.23*sampleStone+.083*broad)*(1.-.34*seam*clean);
  }
  float skyLight=skyVisibility(p,normal);
  float contact=.57+.43*skyLight;
  float shadowCast=keyVisibility(p,normal);
  sunlight=mix(sunlight,shadowCast,.94);
  float treeLevel=1.-smoothstep(.21,5.4,p.y);
  vec2 shade=texture2D(treeShade,p.xz/1664.+.5).rg;
  float shadeNoise=largeNoise(p.xz*5.3)+largeNoise(p.xz*2.7);
  float dapple=clamp(.5+.37*shadeNoise,.18,1.);
  sunlight*=1.-clamp(.24*ambientMap.a+.99*shade.x*dapple,0.,.98)*treeLevel;
  contact*=1.-clamp(shade.y*.84+.18*shade.x,0.,.84)*treeLevel;
  float baseFade=1.-.22*exp(-max(.0,p.y)*1.43)*(1.-up);
  float indirectFace=.72+.28*up;
  vec3 bounced=mix(vec3(.52,.437,.344),vec3(.405,.50,.68),.24+.76*skyLight);
  vec3 ambient=bounced*indirectFace*(.56+.47*skyLight);
  vec3 direct=vec3(.925,.853,.744)*diffuse;
"""
WATER = """
    float w1=sin(dot(p.xz,vec2(2.87, .973))+time*1.53);
    float w2=sin(dot(p.xz,vec2(-3.57, 5.13))-time*2.34);
    float w3=sin(dot(p.xz,vec2(.727,3.6))+w2*.45+time*.76);
    r.y+=.009*(w1+.75*w2+1.43*w3);
    r.x+=.004*w2;
    vec3 refl=clouds(r);
    float edge=largeNoise(p.xz*.055+r.xz*5.1);
    float banks=smoothstep(.007,.064,r.y-.156*edge);
    refl=mix(vec3(.032,.073,.052)*(.66+.66*edge),refl,banks);
    if (haveMirror && !reflected && abs(p.y-planeHeight)<.14) {
        float aspect=pixelSize.y/pixelSize.x;
        vec2 uv=gl_FragCoord.xy*pixelSize;
        vec2 distortion=vec2((w2+w1*.3)*.0013/aspect, (w1+w2*.38+.86*w3)*.0031);
        vec2 q=clamp(uv+distortion,.001,.999);
        vec3 site=texture2D(mirrorView,q).rgb;
        site+=texture2D(mirrorView,q+vec2(.0004,.0009)).rgb;
        site+=texture2D(mirrorView,q-vec2(.0004,.0009)).rgb;
        refl=mix(refl,site/3.,.94);
    }
    result=mix(vec3(.017,.067,.072)*sunTint,refl,.395+.52*glancing);
    result*=.73+.13*shadow+.14*skyLight;
    float shine=pow(max(dot(sun,normalize(r)),0.),96.);
    result+=2.65*shine*(1.-sunset)*sunlight*vec3(1.,.915,.73);
"""


def surface(main):
    """Extend the site's existing material library only for offline rendering."""
    original = main
    main = main.replace('void main() {', FUNCTIONS+'\nvoid main() {',1)
    old = 'bool glass=tint.b>tint.r*1.19 && tint.b>tint.g*1.045 && tint.r<.279 && abs(normal.y)<.66;'
    assert old in main
    main = main.replace(old, 'bool glass=abs(lightUV.x-1.)<.01;')
    a = main.index('  vec3 ambient=vec3(')
    b = main.index('  vec3 diffuseLight=',a)
    main = main[:a]+DETAILS+main[b:]
    main = main.replace('result*=occlusion;', 'result*=occlusion*baseFade*mix(1.,contact,.68+sunset*.3);')
    main = main.replace('lit*vec3(1.35,.582,.162)', 'lit*vec3(1.19,.562,.19)')
    a = main.index('    float ripple=')
    b = main.index('  }\n  float amount=',a)
    main = main[:a]+WATER+main[b:]
    main=main.replace('float detail=1.-smoothstep(60.,200.,meters);','float detail=1.-smoothstep(85.,243.,meters);')
    assert len(main)>len(original) and main.count('skyVisibility(')==2
    return main



def ground_shade(scene):
    """Project irregular crowns in the sun direction and keep contact at each foot."""
    import cv2
    size = 6144
    scale = size/AREA
    rng = np.random.default_rng(9713)
    light = np.zeros((size,size),np.uint8)
    contact = np.zeros_like(light)
    for species,centres,widths,heights in scene.foliage:
        for middle, w, h in zip(centres,widths,heights):
            x,y,z=middle
            rx=int(w*scale*.273)
            if rx<2 or abs(x)>820. or abs(z)>820.:
                continue
            # Palm-sized contact and broad bounced-light falloff.
            foot=(round(x*scale+size*.5),round(z*scale+size*.5))
            cv2.circle(contact,foot,max(1,round(rx*.49)),135,-1)
            cv2.circle(contact,foot,max(1,round(rx*.21)),238,-1)
            # The apparent crown projects slightly farther than its centre.
            sx=round((x-.922*y)*scale+size*.5)
            sz=round((z-.627*y)*scale+size*.5)
            radius=rx*(.73 if species==10 else 1.)
            offsets=rng.standard_normal((14,2))
            for dx,dz in offsets:
                pos=round(sx+(dx*.46+dz*.19)*radius),round(sz+(dz*.39+dx*.08)*radius)
                diam=max(1,round(radius*rng.uniform(.355,.66)))
                cv2.circle(light,pos,diam,int(rng.uniform(125,245)),-1)
            cv2.line(light,foot,(sx,sz),176,max(1,round(rx*.11)))
    contact=cv2.GaussianBlur(contact,(21,21),3.1)
    light=cv2.GaussianBlur(light,(5,5),.74)
    scene.texture('treeShade',np.dstack([light,contact]),False,False)
