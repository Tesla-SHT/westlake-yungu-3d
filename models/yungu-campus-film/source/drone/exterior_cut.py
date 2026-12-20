"""All 22 exterior takes on one 1920 x 1080 timeline. No studio footage."""
from argparse import ArgumentParser
from pathlib import Path
import csv
import time

import cv2

import editing as edit
from encode import checksum, load, write_json
from . import cut, study

SIZE = cut.SIZE
NAME = "环行云谷 · 日夜外景"
AUDIO = "Day-and-Blue.wav"
FRAMES = 4916
VERSION = "Exterior 1.0"


def outdoor_shots(root):
    shots = [shot for shot in load(root/'shots.json')['shots'] if shot['stage']=='campus']
    assert len(shots)==22 and sum(s['frames'] for s in shots)==FRAMES
    return shots


def frames(app, shot, samples):
    start = time.monotonic()
    for frame in range(shot['first'],shot['last']+1):
        raw = study.exposure(app,shot,frame,samples,SIZE)
        image = cut.finish(raw,shot['source'])
        if (frame-shot['first'])%30==0:
            print('FRAME',frame,shot['clip'],round(time.monotonic()-start,1),'s',flush=True)
        yield image


def timings(root, timeline):
    with (root/'poses.csv').open(newline='', encoding='utf8') as handle:
        header,*source = csv.reader(handle)
    rows, captions = [], []
    for number,cue in enumerate(timeline,1):
        first = cue['first']
        assert first==len(rows)
        end = first+min(87,cue['frames']-4)
        captions.append(f"{number}\n{cut.timecode(first)} --> {cut.timecode(end)}\n{cue['title']}\n\n")
        for frame in range(cue['master_start'],cue['master_end']+1):
            row = source[frame]
            assert int(row[0])==frame
            rows.append([len(rows),*row])
    assert len(rows)==FRAMES
    target = root/'exterior'
    (target/'Yungu-Exterior.zh.srt').write_text(''.join(captions),'utf8')
    with (target/'poses.csv').open('w',newline='',encoding='utf8') as handle:
        book=csv.writer(handle)
        book.writerow(['release_frame','master_frame',*header[1:]])
        book.writerows(rows)


def build(args):
    cv2.setNumThreads(2)
    root=args.delivery/'FPV'
    target=root/'exterior'
    folder=target/'clips'
    folder.mkdir(exist_ok=True,parents=True)
    deps=study.rgb_dependencies(args.web,root)
    deps['master_exterior']=study.exterior_inputs(args.architecture,root/'Westlake-FPV.blend')
    parts,timeline=[],[]
    head=0
    app=None
    for shot in outdoor_shots(root):
        source,_=study.render_source(shot)
        native=source=='egl'
        if args.group!='all' and (args.group=='gpu')!=native:
            continue
        if native:
            setup=dict(method='EGL',render_width=args.width,shutter=study.EXPOSURE,
                       temporal_samples=args.samples,assets=deps)
        else:
            plates=args.production/source
            if not edit.check_plates(plates,shot,SIZE):
                raise ValueError('Missing Cycles frames for '+shot['clip'])
            setup=load(plates/'settings.json')
            assert setup['source_sha256']==deps['master_exterior']['scene']
        spec=dict(shot=shot,source=source,settings=setup,version=VERSION)
        clip=folder/(shot['clip']+'.mp4')
        receipt=clip.with_suffix('.json')
        record=edit.saved(clip,receipt,SIZE,shot['frames'],spec)
        if not record:
            if native and app is None:
                from .raster import Campus
                app=Campus(args.web,args.delivery,args.width,args.device,args.architecture)
            print('Mastering',shot['clip'],source,flush=True)
            pictures=frames(app,shot,args.samples) if native else cut.reel(plates,shot)
            info=edit.encode(clip,SIZE,shot['frames'],shot['title'],pictures,
                             threads=args.threads,crf=15,preset='medium')
            record=edit.write_record(receipt,spec,info)
        parts.append(clip)
        timeline.append(dict(clip=shot['clip'],title=shot['title'],first=head,
                             frames=shot['frames'],source=source,sha256=record['video']['sha256'],
                             master_start=shot['first'],master_end=shot['last']))
        head+=shot['frames']
    print('Verified',len(parts),'exterior clips in',args.group,flush=True)
    if args.group!='all':
        return
    assert head==FRAMES and len(parts)==22
    timings(root,timeline)
    master=target/'Yungu-Exterior-clean.mp4'
    clean=edit.concatenate(parts,master,NAME,SIZE,FRAMES)
    scored=edit.soundtrack(master,args.delivery/'score'/AUDIO,target/'Yungu-Exterior.mp4',NAME,SIZE,FRAMES)
    write_json(target/'timeline.json',dict(title=NAME,edition=VERSION,edits=timeline,
               fps=25,frames=FRAMES,origin=0,score=AUDIO,tracks=[scored,clean],
               jump=dict(frame=3971,master=6639),camera='poses.csv',attribution=edit.CREDIT))


if __name__=='__main__':
    command=ArgumentParser(description=__doc__)
    for name in ('production','delivery','web','architecture'):
        command.add_argument(name,type=Path)
    command.add_argument('--width',type=int,default=3072)
    command.add_argument('--samples',type=int,default=2)
    command.add_argument('--group',choices=['gpu','cycles','all'],default='all')
    command.add_argument('--threads',type=int,default=5)
    command.add_argument('--device',type=int,default=0)
    opt=command.parse_args()
    if opt.samples<1 or opt.width%16 or opt.width<SIZE.width:
        command.error('Use at least one exposure and a multiple of 16 at least 1920 px wide.')
    build(opt)
