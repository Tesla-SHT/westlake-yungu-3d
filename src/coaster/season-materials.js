import * as T from 'three'

// Refresh the same two depth maps when the track changes.
// Leave out the already shaded tree billboards, moving people and vehicles.
export function sunAtlas({ renderer, scene, kit }, east, west, size) {
  function target() {
    const texture = new T.DepthTexture(size, size, T.UnsignedIntType)
    texture.compareFunction = T.LessEqualCompare
    texture.minFilter = texture.magFilter = T.LinearFilter
    return new T.WebGLRenderTarget(size, size, { depthTexture: texture })
  }
  const dawn = target()
  const dusk = target()
  const uniforms = {
    dawnDepth: { value: dawn.depthTexture },
    duskDepth: { value: dusk.depthTexture },
    dawnVP: { value: new T.Matrix4() },
    duskVP: { value: new T.Matrix4() },
  }

  function capture(direction, buffer, foliage, depth, matrix) {
    const camera = new T.OrthographicCamera(-755, 755, 490, -490, 10, 2250)
    camera.position.copy(direction).multiplyScalar(1100)
    camera.lookAt(0, 0, 0)
    renderer.setRenderTarget(buffer)
    renderer.render(scene, camera)
    // A second pass into the same depth attachment uses the tree atlas's
    // alpha cutout, which leaves pockets of sun between individual branches.
    const clear = renderer.autoClear
    scene.overrideMaterial = null
    renderer.autoClear = false
    camera.layers.set(29)
    for (const tree of foliage) {
      tree.visible = true
      tree.layers.enable(29)
    }
    try {
      renderer.render(scene, camera)
    } finally {
      scene.overrideMaterial = depth
      renderer.autoClear = clear
      for (const tree of foliage) {
        tree.layers.disable(29)
        tree.visible = false
      }
    }
    matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
  }

  function refresh() {
    const hidden = []
    const foliage = []
    const oldTarget = renderer.getRenderTarget()
    const depth = new T.MeshDepthMaterial({ side: T.DoubleSide })
    depth.colorWrite = false
    const previous = scene.overrideMaterial
    scene.traverseVisible((o) => {
      if (!o.isMesh && !o.isPoints && !o.isLine) return
      if (o.material.uniforms?.forest) foliage.push(o)
      if (
        o === kit.sky ||
        o.isPoints ||
        o.isLine ||
        o.isSkinnedMesh ||
        o.material.uniforms?.forest ||
        o.name === '远景地形' ||
        o.name === '周边城市 · 估算' ||
        (!o.isInstancedMesh && !o.material.uniforms?.lightAtlas)
      ) {
        hidden.push(o)
      }
    })
    for (const mesh of hidden) mesh.visible = false
    scene.overrideMaterial = depth
    try {
      capture(east, dawn, foliage, depth, uniforms.dawnVP.value)
      capture(west, dusk, foliage, depth, uniforms.duskVP.value)
    } finally {
      renderer.setRenderTarget(oldTarget)
      scene.overrideMaterial = previous
      for (const mesh of hidden) mesh.visible = true
      depth.dispose()
    }
  }
  refresh()
  return { uniforms, refresh }
}

const atmosphere = `
uniform bool touring;
uniform float sunrise, goldenHour, rain, damp, overcast;
uniform vec3 solar;
uniform sampler2D twilightSky, stormSky;
vec3 seasonalSky(vec3 d,vec2 uv,vec2 dx,vec2 dy,vec3 color) {
  vec3 cloud=textureGrad(stormSky,uv,dx,dy).rgb;
  vec3 dusk=textureGrad(twilightSky,uv,dx,dy).rgb;
  float gold=sunrise+goldenHour;
  float alignment=max(0.,dot(d,solar));
  float height=smoothstep(.015,.56,d.y);
  float light=dot(color,vec3(.26,.63,.11));
  float cloudiness=smoothstep(.29,.79,light);
  vec3 blue=color*vec3(.73,.98,1.22);
  vec3 high=mix(vec3(.143,.29,.55),vec3(.94,.50,.24),cloudiness);
  vec3 low=mix(vec3(1.,.49,.245),vec3(1.32,.83,.45),cloudiness);
  vec3 sky=mix(blue,mix(low,high,height)*(.72+light*.49),gold);
  sky=mix(sky,cloud*vec3(.69,.79,.92),overcast);
  sky+=vec3(1.,.66,.32)*gold*(.48*pow(alignment,8.)+1.28*pow(alignment,120.)+5.*pow(alignment,1500.)
            +7.*smoothstep(.99989,.99995,alignment));
  return mix(sky,dusk*vec3(.42,.53,.78),sunset);
}`

const shadows = `
uniform highp sampler2DShadow dawnDepth, duskDepth;
uniform mat4 dawnVP,duskVP;
float shadeAt(highp sampler2DShadow atlas,mat4 matrix,vec3 p,vec3 normal){
  vec4 projected=matrix*vec4(p+normal*.29,1.);
  vec3 uv=projected.xyz*.5+.5;
  uv.z-=.00013;
  vec2 r=.7/vec2(textureSize(atlas,0));
  return .25*(texture(atlas,uv+vec3(r,0.))+texture(atlas,uv-vec3(r,0.))+
    texture(atlas,uv+vec3(-r.x,r.y,0.))+texture(atlas,uv+vec3(r.x,-r.y,0.)));
}`

const indirect = `
  if(touring) {
    float gold=sunrise+goldenHour;
    float facing=max(0.,dot(normal,solar));
    vec3 indirectSky=vec3(.354,.46,.625)*(.64+.36*up);
    ambient=mix(ambient,indirectSky,.41*gold);
    direct=mix(direct,vec3(1.63,.86,.36)*facing,gold);
    direct*=1.-.83*overcast;
    ambient*=1.+.38*overcast;
    if(lawn) {
      base*=mix(vec3(1.),vec3(1.38,.89,.55),amberLeaves);
      base*=mix(vec3(1.),vec3(1.05,1.09,.93),blossoms);
    }
    if (damp>.001 && !water && !lawn && up>.69) {
      float roughness=texture2D(road,p.xz*.084).r;
      float film=damp*(.26+.74*smoothstep(.22,.74,roughness))*smoothstep(.69,.98,up);
      base*=1.-.45*film;
      base+=clouds(r)*film*(.092+.6*glancing);
    }
  }
`
const gloss = `
  if(touring && !water){
    vec3 daySun=vec3(1.,.93,.77);
    vec3 lowSun=vec3(1.,.48,.17);
    float gold=sunrise+goldenHour;
    vec3 key=mix(daySun,lowSun,gold);
    float alignment=max(0.,dot(r,solar));
    float strength=sunlight*(1.-overcast)*(1.-sunset);
    bool glazing=tint.b>tint.r*1.16 && tint.b>tint.g*1.02 && tint.r<.29 && abs(normal.y)<.64;
    if(glazing && surface==0) {
      result+=key*strength*(.85*pow(alignment,92.)+2.94*pow(alignment,690.));
      result+=clouds(r)*(.055+.077*glancing)*(1.-sunset);
    } else if(!lawn){
      result+=key*strength*pow(alignment,42.)*.094;
    }
    float skyLight=max(0.,dot(eye,solar));
    result+=.064*gold*key*pow(skyLight,7.)*smoothstep(8.,120.,meters);
    if (p.x>399. && p.x<510. && p.z>112. && p.z<280. && p.y<2.5){
      vec2 edge=vec2(abs(p.x-455.24),abs(p.z-195.53));
      float beam=smoothstep(0.,44.,edge.x)*(.65+.35*cos(edge.y*.1026));
      result+=sunset*(.43+.51*beam)*base*vec3(.84,.93,1.);
    }
  }
`
const foliage = `
  if(touring){
    float deciduous=step(1.5,species)*(1.-step(5.5,species))+step(9.5,species);
    float flowering=1.-step(.45,abs(species-5.));
    float lum=dot(color,vec3(.21,.69,.1));
    float crown=smoothstep(.005,.085,lum)*(1.-smoothstep(.52,.84,xy.y));
    vec3 blossomsColor=mix(vec3(1.,.17,.295),vec3(1.,.61,.63),variation);
    float pink=max(flowering,step(.655,variation)*deciduous);
    color*=mix(vec3(1.),vec3(1.18,1.19,.82),blossoms);
    color=mix(color,blossomsColor*(.39+2.56*lum),crown*pink*blossoms*.93);
    vec3 russet=mix(vec3(.88,.105,.021),vec3(1.24,.71,.055),smoothstep(.07,.85,variation));
    float shift=amberLeaves*(.23+.77*max(deciduous,flowering));
    color=mix(color,russet*(lum*2.03+.021),shift*(.38+.62*crown));
    color*=mix(vec3(1.),vec3(1.34,1.,.76),sunrise+goldenHour);
  }
`

const treeUniforms = 'uniform float blossoms,amberLeaves;'
function polish(shader, state) {
  if (!shader.isShaderMaterial) return
  const source = shader.fragmentShader
  if (source.includes('vec3 clouds(vec3 direction)')) {
    const depth = state.dawnDepth && source.includes('result*=occlusion')
    const horizon = depth
      ? `
      if (touring && sunrise>.001)
        sunlight=mix(sunlight,shadeAt(dawnDepth,dawnVP,p,normal),sunrise);
      if (touring && goldenHour>.001)
        sunlight=mix(sunlight,shadeAt(duskDepth,duskVP,p,normal),goldenHour);
    `
      : ''
    const updated = source
      .replace(
        'vec3 clouds(vec3 direction)',
        treeUniforms + atmosphere + (depth ? shadows : '') + '\nvec3 clouds(vec3 direction)',
      )
      .replace(
        'float horizon=1.',
        'if(touring) color=seasonalSky(d,uv,dx,dy,color);\n  float horizon=1.',
      )
      .replace('vec3 diffuseLight=mix(', horizon + indirect + '\n  vec3 diffuseLight=mix(')
      .replace('float amount=1.-exp(', gloss + '\n  float amount=1.-exp(')
    if (updated === source) throw Error('Unexpected campus shader')
    shader.fragmentShader = updated
  } else if (source.includes('vec3 paint = mix(')) {
    shader.fragmentShader = source
      .replace('step(.72, light)*windows', 'step(.77, light)*windows*(1.-smoothstep(.05,.7,n.y))')
      .replace('1. - .81 * exp', '1. - (.81-.14*sunset) * exp')
  } else if (shader.uniforms.cover) {
    shader.fragmentShader = source
      .replace('winter*.69*max(0.,n.y)', 'winter*.69*max(0.,n.y)*(1.-.94*sunset)')
      .replace(
        'float haze=1.',
        `
        rgb=mix(rgb,rgb*vec3(.48,.67,.96),sunset*.87);
        float edge=max(max(-547.-p.x,p.x-563.),max(-575.-p.z,p.z-566.));
        float verge=1.-smoothstep(2.,46.,edge);
        float lightPools=.5+.5*cos((p.x+p.z)*.2014);
        rgb=mix(rgb,mix(vec3(.048,.082,.043),vec3(.082,.137,.243),winter),.76*verge);
        rgb+=sunset*verge*vec3(.25,.14,.074)*lightPools;
        float haze=1.`,
      )
      .replace('asphalt*vec3(.95,.405,.12)', 'pow(asphalt,1.45)*vec3(.49,.215,.062)')
  } else if (shader.uniforms.forest) {
    shader.fragmentShader =
      'uniform bool touring; uniform float sunrise,goldenHour;' +
      treeUniforms +
      source.replace('color=mix(color,vec3(dot(color', foliage + 'color=mix(color,vec3(dot(color')
  } else return
  Object.assign(shader.uniforms, state)
  shader.needsUpdate = true
}

// Brushed steel, painted tubing and the black rubber grip have different
// reflectance. Apply distance haze to the track and its supports as well.
function railReflections(material, state, shared) {
  material.onBeforeCompile = (shader) => {
    const { mist, sightRange, sunset } = shared
    Object.assign(shader.uniforms, { mist, sightRange, sunset, ...state })
    shader.fragmentShader =
      `uniform vec3 mist,solar;
    uniform float sightRange,sunset,sunrise,goldenHour,damp;
    uniform bool touring;
    ` +
      shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
      if(touring){
        vec3 reflected=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
        float sheen=pow(1.-abs(dot(normalize(vViewPosition),normal)),4.);
        vec3 sky=mix(vec3(.022,.03,.036),mist, smoothstep(-.11,.14,reflected.y));
        float sunspot=max(0.,dot(reflected,solar));
        sky+=mix(vec3(1.,.95,.87),vec3(1.,.54,.24),goldenHour+sunrise)*pow(sunspot,94.)*1.58*(1.-sunset);
        float polished=smoothstep(.18,.97,specular.r);
        float coat=.045+.11*damp+.18*sheen+.58*polished;
        outgoingLight=mix(outgoingLight,sky,coat);
        outgoingLight=mix(outgoingLight,mist,1.-exp(-pow(length(vViewPosition)/sightRange,1.68)));
      }
      #include <opaque_fragment>
    `,
      )
  }
  material.needsUpdate = true
}

export function prepareMaterials({ scene, reflections, flakes, points }, state) {
  const shaders = new Set(reflections.materials)
  scene.traverse((o) => {
    if (o.isMesh) shaders.add(o.material)
  })
  for (const shader of shaders) {
    if (shader.isMeshPhongMaterial && shader.userData.track)
      railReflections(shader, state, points.material.uniforms)
    polish(shader, state)
  }
  const snow = flakes.material
  Object.assign(snow.uniforms, state)
  snow.vertexShader = snow.vertexShader.replace('(.014+.012*position.x)', '(.018+.021*position.x)')
  snow.fragmentShader =
    'uniform bool touring; uniform float snowfall;' +
    snow.fragmentShader.replace('*exposure);', '*exposure*(touring?snowfall:1.));')
  points.material.fragmentShader =
    'uniform float sunset;' +
    points.material.fragmentShader.replace('glow*strength', 'glow*strength*sunset')
  points.material.needsUpdate = snow.needsUpdate = true
}

// World-space swept drops. Their screen direction is set by gravity, wind,
// the train velocity and the actual pitch and roll of the passenger camera.
export function addWeather(scene, state) {
  const group = new T.Group()
  const params = { ...state, time: { value: 0 }, travel: { value: new T.Vector3() } }
  let seed = 71073
  function samples(n, pairs) {
    const data = new Float32Array(n * (pairs ? 6 : 3))
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    for (let i = 0; i < data.length; i += pairs ? 6 : 3) {
      for (let j = 0; j < 3; j++) data[i + j] = random()
      if (pairs) data.copyWithin(i + 3, i, i + 3)
    }
    const mesh = new T.BufferGeometry()
    mesh.setAttribute('position', new T.BufferAttribute(data, 3))
    return mesh
  }
  const rain = new T.LineSegments(
    samples(9100, true),
    new T.ShaderMaterial({
      uniforms: params,
      transparent: true,
      depthWrite: false,
      vertexShader: `
      uniform float time, rain;
      uniform vec3 travel;
      varying float opacity;
      void main(){
        vec3 span=vec3(44.,29.,44.);
        vec3 velocity=vec3(2.8,-10.-position.x*4.,.46);
        vec3 p=mod(position*span+velocity*time-cameraPosition+.5*span,span)-.5*span;
        float tail=float(gl_VertexID%2);
        float d=length(p);
        opacity=(.34-.16*tail)*rain*smoothstep(1.,4.,d)*(1.-smoothstep(9.,21.,d));
        p-=(velocity-travel)*tail*.009;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*p,1.);
      }`,
      fragmentShader: `varying float opacity; void main(){
      gl_FragColor=vec4(.68,.82,.98,opacity);
      #include <colorspace_fragment>
    }`,
    }),
  )
  const lamps = []
  for (const side of [-1, 1]) {
    for (const z of [134.31, 195.53, 256.75]) {
      for (let i = -1; i <= 1; i++) lamps.push(455.24 + side * 42.8, 24.58, z + i * 1.37)
    }
  }
  const heads = new T.BufferGeometry()
  heads.setAttribute('position', new T.Float32BufferAttribute(lamps, 3))
  const floodlights = new T.Points(
    heads,
    new T.ShaderMaterial({
      uniforms: params,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      vertexShader: `
      varying float light;
      uniform float snowfall;
      void main() {
        vec4 p=modelViewMatrix*vec4(position,1.);
        float distance=length(p.xyz);
        light=snowfall*(1.-smoothstep(180.,460.,distance));
        gl_Position=projectionMatrix*p;
        gl_PointSize=clamp(6900./distance,3.,146.);
      }`,
      fragmentShader: `varying float light; void main(){
      vec2 q=gl_PointCoord-.5;
      float r=dot(q,q);
      gl_FragColor=vec4(.83,.92,1.,light*(1.39*exp(-r*600.)+.15*exp(-r*25.)));
    }`,
    }),
  )
  const leaves = new T.Points(
    samples(310, false),
    new T.ShaderMaterial({
      uniforms: params,
      depthWrite: false,
      transparent: true,
      vertexShader: `
      uniform float time, blossoms, amberLeaves;
      varying vec3 shade;
      varying float opacity, angle;
      void main(){
        vec3 span=vec3(44.,29.,44.);
        float sway=6.28*position.x+time*(1.+position.z);
        vec3 p=mod(position*span+vec3(1.2,-1.1,.29)*time+
          vec3(sin(sway),sin(.47*sway)*.23,cos(.84*sway))-.1*span-cameraPosition,span)-.5*span;
        vec3 view=mat3(viewMatrix)*p;
        float d=length(p);
        opacity=(blossoms+amberLeaves)*smoothstep(.65,2.8,d)*(1.-smoothstep(9.,19.,d))*
          (1.-smoothstep(14.,38.,p.y+cameraPosition.y));
        shade=mix(vec3(1.,.61,.7),vec3(.96,.33,.045),amberLeaves);
        angle=sway*2.6;
        gl_Position=projectionMatrix*vec4(view,1.);
        gl_PointSize=clamp((27.+position.z*36.)/max(1.,-view.z),1.,19.);
      }`,
      fragmentShader: `varying vec3 shade; varying float opacity,angle;
      void main(){
        vec2 q=gl_PointCoord-.5;
        q=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*q;
        q.x*=1.1+abs(sin(angle))*.83;
        gl_FragColor=vec4(shade,opacity*(1.-smoothstep(.25,.48,length(q))));
        #include <colorspace_fragment>
      }`,
    }),
  )
  for (const mesh of [rain, leaves, floodlights]) {
    mesh.frustumCulled = false
    mesh.renderOrder = 49
    group.add(mesh)
  }
  const last = new T.Vector3()
  group.update = (eye, time, dt) => {
    const speed = params.travel.value
    speed.subVectors(eye.position, last).divideScalar(Math.max(dt, 0.001))
    if (speed.length() > 78) speed.set(0, 0, 0)
    last.copy(eye.position)
    params.time.value = time
    rain.visible = state.rain.value > 0.001
    leaves.visible = state.blossoms.value + state.amberLeaves.value > 0.001
  }
  scene.add(group)
  return group
}
