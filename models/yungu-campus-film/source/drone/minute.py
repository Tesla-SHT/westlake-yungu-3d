"""An exterior-only 60 s edition of the FPV camera master.

The 11 picture extracts are cut on the original 25 fps clock. Camera records
retain the master frame as well as the independent zero-based release frame.
Use --ready for an incremental encode while the remaining plates are rendering.
"""
from argparse import ArgumentParser
from pathlib import Path
import csv

from encode import load,write_json
import editing as edit
from .cut import SIZE, timecode, reel

TITLE='一分钟穿越云谷 · 西湖大学云谷校区'
SCORE='Light-Circuit.wav'
RANGES=[
    ('plaza',0,144,'南门与礼仪广场'),
    ('water-ring',145,274,'水环'),
    ('hall-rise',715,864,'中心草坪'),
    ('colonnade',865,936,'会堂柱廊'),
    ('loop-balcony',937,1039,'学术环'),
    ('library',1041,1190,'图书中心退台'),
    ('research',1604,1703,'教学中心与图书中心'),
    ('loop-dive',3780,3929,'学术环屋顶'),
    ('spire',7072,7221,'标志塔'),
    ('glowing-hall',7225,7367,'学术会堂'),
    ('night-city',7368,7574,'云谷夜色'),
]
COUNT=1500
assert sum(b-a+1 for _,a,b,_ in RANGES)==COUNT


def plan(root):
    sources={r['shot']:r for r in load(root/'shots.json')['shots']}
    head=0
    edits=[]
    for i,(slug,a,b,name) in enumerate(RANGES,1):
        full=sources[slug]
        assert full['first']<=a<b<=full['last'],(full,slug)
        subset=dict(full,first=a,last=b,frames=b-a+1)
        edit_info=dict(first=head,seconds=head/25,title=name,master_start=a,
                       master_end=b,length=b-a+1,slug=slug,clip=f'{i:02d}-{slug}')
        edits.append((subset,edit_info))
        head+=b-a+1
    assert edits[8][1]['first']==1000
    return edits


def timing(root,edits):
    captions=[]
    with (root/'poses.csv').open(encoding='utf8',newline='') as source:
        csv_in=csv.reader(source)
        header=next(csv_in)
        poses=list(csv_in)
    rows=[]
    for index,(subset,cue) in enumerate(edits,1):
        first=cue['first']
        last=first+min(87,cue['length']-4)
        captions.append(f"{index}\n{timecode(first)} --> {timecode(last)}\n{cue['title']}\n\n")
        for master in range(subset['first'],subset['last']+1):
            record=poses[master]
            assert int(record[0])==master and record[1]==subset['shot']
            rows.append((len(rows),*record))
    assert len(rows)==COUNT
    (root/'Yungu-FPV.zh.srt').write_text(''.join(captions),encoding='utf8')
    with (root/'minute-poses.csv').open('w',newline='',encoding='utf8') as target:
        writer=csv.writer(target)
        writer.writerow(['release_frame','master_frame',*header[1:]])
        writer.writerows(rows)


def extract(production,delivery,threads,partial=False,*,preview=None):
    # The mixed edition uses the same cameras and master for all 11 shots.
    # Keep the existing all-Cycles workflow and its receipts unchanged.
    app=None
    if preview:
        import cv2
        from . import study, exterior_cut
        from .raster import Campus
        cv2.setNumThreads(2)
        assets=study.rgb_dependencies(preview.web,delivery/'FPV')
        master=study.exterior_inputs(preview.architecture,delivery/'FPV/Westlake-FPV.blend')
        assets['master_exterior']=master
    root=delivery/'FPV'
    folder=root/'minute'
    folder.mkdir(exist_ok=True)
    listing=plan(root)
    parts=[]
    for segment,cut in listing:
        use_egl=bool(preview and segment['shot']!='water-ring')
        if use_egl:
            baseline=dict(method='EGL',assets=assets,render_width=preview.width,
                          temporal_samples=preview.samples,shutter=study.EXPOSURE)
        else:
            source=production/segment['source']
            if not edit.check_plates(source,segment,SIZE):
                if partial:
                    continue
                raise FileNotFoundError('Missing '+segment['shot'])
            baseline=load(source/'settings.json')
            if preview and baseline['source_sha256']!=master['scene']:
                raise ValueError('Water-ring plates and EGL cache use different scenes')
        spec=dict(master=segment,settings=baseline,edition='Minute mixed' if preview else 'Minute 1.0')
        movie=folder/(cut['clip']+'.mp4')
        report=movie.with_suffix('.json')
        if not edit.saved(movie,report,SIZE,cut['length'],spec):
            print('Mastering',cut['clip'],flush=True)
            if use_egl:
                if app is None:
                    app=Campus(preview.web,delivery,preview.width,preview.device,preview.architecture)
                sequence=exterior_cut.frames(app,segment,preview.samples)
            else:
                sequence=reel(source,segment)
            info=edit.encode(movie,SIZE,cut['length'],cut['title'],sequence,
                             crf=15,threads=threads,preset='medium')
            edit.write_record(report,spec,info)
        if preview:
            cut['renderer']='EGL' if use_egl else 'Cycles'
        parts.append(movie)
    print('Verified extracts',len(parts),'/',len(listing),flush=True)
    if len(parts)<len(listing):
        return
    timing(root,listing)
    clean=root/'Yungu-FPV-clean.mp4'
    a=edit.concatenate(parts,clean,TITLE,SIZE,COUNT)
    b=edit.soundtrack(clean,delivery/'score'/SCORE,root/'Yungu-FPV.mp4',TITLE,SIZE,COUNT)
    write_json(root/'timeline.json',dict(title=TITLE,credits=edit.CREDIT,
        description='60 s exterior highlights, independent timeline. Studio does not appear.',
        tracks=[a,b],fps=SIZE.rate,frames=COUNT,origin=0,edits=[p[1] for p in listing],score=SCORE))


if __name__=='__main__':
    cli=ArgumentParser(description=__doc__)
    cli.add_argument('production',type=Path)
    cli.add_argument('delivery',type=Path)
    cli.add_argument('--ready',action='store_true')
    cli.add_argument('--threads',type=int,default=4)
    cli.add_argument('--web',type=Path,help='Use EGL for all shots except the Cycles water-ring pass')
    cli.add_argument('--architecture',type=Path,help='Matching FPV exterior, garden and cast cache')
    cli.add_argument('--width',type=int,default=2560)
    cli.add_argument('--samples',type=int,default=2)
    cli.add_argument('--device',type=int,default=0)
    args=cli.parse_args()
    if bool(args.web)!=bool(args.architecture):
        cli.error('Pass both --web and --architecture for the mixed edition.')
    if args.web and (args.width<SIZE.width or args.width%16 or args.samples<1):
        cli.error('Use a multiple of 16 at least 1920 pixels wide and a positive sample count.')
    extract(args.production,args.delivery,args.threads,args.ready,preview=args if args.web else None)
