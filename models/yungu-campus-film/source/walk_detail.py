"""Pack near-field film geometry as optional, independently culled WebGL draws.

Positions are 16-bit within each mesh's exact bounds. Instances, collision,
paths and the location of the camera use the original site coordinate frame.
"""
from argparse import ArgumentParser
from pathlib import Path
import gzip
import json
import struct
import tempfile

import numpy as np
from PIL import Image

from encode import checksum, load

MAGIC = b'YGD2'


def meshes(file,item):
    first=item['offset']//4
    points=file[first:first+item['vertices']*11].reshape(-1,11)
    if item['label'].startswith('Pitches · '):
        triangles=points.reshape(-1,3,11)
        key=np.floor(np.mean(triangles[:,:,:3],axis=1)[:,[0,2]]/188.)
        for location in np.unique(key,axis=0):
            subset=triangles[(key==location).all(axis=1)]
            yield subset.reshape(-1,11)
        return
    yield points


def collect(points, item):
    low=points[:,:3].min(axis=0).astype('f8')
    high=points[:,:3].max(axis=0).astype('f8')
    span=np.maximum(high-low,1.e-6)
    packed=np.zeros((len(points),13),dtype='u1')
    local=np.clip(np.rint((points[:,:3]-low)*(65535./span)),0,65535).astype('<u2')
    packed[:,:6]=local.view('u1')
    packed[:,6:9]=np.rint(np.clip(points[:,3:6],-1.,1.)*127.).astype('i1').view('u1')
    packed[:,9:12]=np.rint(np.clip(points[:,6:9],0.,1.)*255.).astype('u1')
    packed[:,12]=points[:,9].astype('u1')
    _,first_index,inv=np.unique(packed.view('V13').reshape(-1),return_index=True,return_inverse=True)
    order=np.argsort(first_index)
    vertices=packed[first_index[order]]
    lookup=np.empty(len(vertices),dtype='u4')
    lookup[order]=np.arange(len(vertices))
    ids=lookup[inv.reshape(-1)]
    assert np.array_equal(vertices[ids],packed)
    delta=np.diff(ids.astype('i4'),prepend=np.int32(0))
    # Zigzag differences tend to be 0, 1, 2 or 3 for adjacent faces.
    encoded=((delta<<1) ^ (delta>>31)).astype('<u4')
    raw=vertices.T.copy().tobytes()+encoded.view('u1').reshape(-1,4).T.copy().tobytes()
    assert len(raw)==len(vertices)*13+len(points)*4
    error=float(np.max(np.abs(local.astype('f8')*(span/65535.)+low-points[:,:3])))
    return raw,dict(triangles=len(ids)//3,vertices=len(vertices),offset=low.tolist(),span=span.tolist(),
                    max_error=error,label=item['label'],group=item['collection'])


def groups(name):
    if name.startswith('E0 · '): return 'E0'
    if name.startswith('E10 · '): return 'E10'
    if name.startswith('E11 · '): return 'E11'
    if name.startswith('E13 · '): return 'E13'
    if name.startswith('G1 · '): return 'G1'
    return name


def pack(source,website):
    assets=website/'assets'
    glb=assets/'campus.glb'
    with glb.open('rb') as stream:
        stream.seek(12)
        length=struct.unpack('<I',stream.read(4))[0]
        stream.read(4)
        nodes=json.loads(stream.read(length))['nodes']
    table=load(source/'surfaces.json')
    src=source/'surfaces.bin'
    assert checksum(src)==table['data_sha256']
    file=np.memmap(src,dtype='<f4',mode='r')
    candidates=[o for o in table['objects'] if 2<=int(o['collection'][:2])<=15
                and not o['label'].startswith('Pavilion meadow')]
    entries=[]
    with tempfile.TemporaryFile() as buffer:
        for obj in candidates:
            group=groups(obj['label'])
            swap=[i for i,node in enumerate(nodes) if groups(node['name'])==group]
            if not swap and not group.startswith('Garden pavilion'):
                raise ValueError(f'No counterpart for {group}')
            for points in meshes(file,obj):
                raw,item=collect(points,obj)
                item.update(replaces=swap, start=buffer.tell(), length=len(raw))
                entries.append(item)
                buffer.write(raw)
        new_nodes=sorted({i for obj in entries for i in obj['replaces']})
        assert len(new_nodes)==134
        max_error=max(obj['max_error'] for obj in entries)
        assert max_error<.006
        doc=dict(model=checksum(glb), film=table['scene_sha256'], entries=entries,
                 vertices=sum(e['vertices'] for e in entries),triangles=sum(e['triangles'] for e in entries))
        prefix=json.dumps(doc,ensure_ascii=False,separators=(',',':')).encode('utf8')
        path=assets/'architecture.gz'
        with path.open('wb') as output:
            with gzip.GzipFile(fileobj=output,mode='wb',compresslevel=6,mtime=0,filename='') as dest:
                dest.write(MAGIC+struct.pack('<I',len(prefix))+prefix)
                buffer.seek(0)
                while data:=buffer.read(2**20):
                    dest.write(data)
    print('Facades',len(entries),'vertices',doc['vertices'],'triangles',doc['triangles'],
          'max position delta',max_error,'bytes',path.stat().st_size,flush=True)
    garden=load(source/'understory.json')
    assert checksum(source/'understory.png')==garden['image']
    with Image.open(source/'understory.png') as sheet:
        sheet.save(assets/'understory.webp',quality=89,alpha_quality=96,method=5)
    # Use camera-facing sprites only for the near ground layer. Distinct
    # species retain the original scatter centres and base scale.
    groups_out=[]
    for index,profile in enumerate(garden['species']):
        positions=np.asarray(garden['positions'][profile['name']],dtype='f4')
        if not len(positions):
            continue
        centers=positions[:,:3].copy()
        centers[:,1]+=positions[:,4]*profile['center']
        wh=positions[:,[3,4]]*profile['scale']
        groups_out.append(np.column_stack([centers,wh,np.full(len(centers),index)]))
    shrubs=np.vstack(groups_out).astype('<f4')
    (assets/'understory.bin').write_bytes(shrubs.tobytes())
    print('Understory',len(shrubs),flush=True)


if __name__=='__main__':
    cli=ArgumentParser()
    cli.add_argument('surfaces',type=Path)
    cli.add_argument('website',type=Path)
    args=cli.parse_args()
    pack(args.surfaces,args.website)
