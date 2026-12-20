"""Render, spatialise and master original stereo music for the picture edit.

Usage: python -m soundtrack.master <path-to-vsco> <output> [--only flight]
The 48 kHz / 24-bit PCM masters have exactly the length of the picture cuts.
No recording from the film reference enters this tool.
"""
import argparse
import json
from pathlib import Path
import re
from tempfile import TemporaryDirectory
import subprocess

import numpy as np
from scipy.io import wavfile
from scipy import signal

from .orchestra import SR, Sampler, times, butter, fade
from .music import winter, flight
from .samples import acquire

PROGRAMMES={
    'flight':('Above-Yungu','掠过云谷',310.4,-16.8),
    'snow':('First-Snow','雪落云谷',42.,-18.1),
    'spire':('Winter-Spire','白塔与雪',6.,-18.3),
    'portal':('Warm-Light','门灯',6.,-18.3)
}
CREDIT='Original instrumental score. CC0 samples from Versilian Studios VSCO 2 Community Edition.'


def room(duration,rng,side):
    """Stereo impulse response, with a short asymmetric early reflection field."""
    n=round(SR*duration)
    t=times(n)
    tail=rng.standard_normal(n,dtype='f4')
    tail*=np.exp(-t*7.41/duration)*(1.-np.exp(-t*19.))
    tail=butter(tail,6710.)
    tail[:round(.029*SR)]=0.
    tail/=np.linalg.norm(tail)
    tail*=.826
    for k,val in enumerate([.022,.037,.046,.061,.071,.078,.122,.137,.152]):
        index=round((val+rng.uniform(-.003,.004))*SR)
        tail[index]+=(.161-k*.011)*(-1)**(k+side)
    return tail


def diffuse(buf,winter):
    rng=np.random.default_rng(90433)
    count=len(buf)
    mix=.324 if winter else .234
    rt=3.51 if winter else 2.19
    for i in (0,1):
        impulse=room(rt,rng,i)
        wet=np.zeros(count,dtype='f4')
        # Blockwise linear convolution, without wraparound.
        for start in range(0,count,SR*10):
            x=buf[start:start+SR*10,i]
            reflection=signal.fftconvolve(x,impulse)
            end=min(count,start+len(reflection))
            wet[start:end]+=reflection[:end-start]
        buf[:,i]+=butter(wet,(143.,5640.),'bandpass')*mix
    return buf


def spatialize(session,kind):
    winter_scene=kind!='flight'
    programme=session.buffer
    diffuse(programme,winter_scene)
    # Gentle low shelving below 155 Hz keeps the bass clear on phones.
    for ch in (0,1):
        original=programme[:,ch]
        original-=butter(original,155.)*.121
        original[:]=butter(original,32.,'highpass')
    fade(programme,.089 if winter_scene else .336,
         1.78 if kind=='flight' else 1.41 if kind=='snow' else .917)
    return programme


def loudness(path):
    command=['ffmpeg','-hide_banner','-nostdin','-nostats','-i',str(path),
             '-af','ebur128=peak=true','-f','null','-']
    text=subprocess.run(command,check=True,capture_output=True,text=True).stderr
    info=text.split('Summary:')[-1]
    def extract(name):
        match=re.search(r'\b'+name+r':\s+([-\d.]+)',info)
        if not match:
            raise ValueError('Cannot read mix levels\n'+info)
        return float(match[1])
    values={'integrated_lufs':extract('I'),'lra_lu':extract('LRA'),'peak_dbtp':extract('Peak')}
    return values


def export(audio,kind,folder):
    name,title,duration,target=PROGRAMMES[kind]
    assert len(audio)==round(duration*SR)
    folder.mkdir(exist_ok=True,parents=True)
    dest=folder/(name+'.wav')
    with TemporaryDirectory(dir=folder) as d:
        unmastered=Path(d)/'original.wav'
        processed=Path(d)/'score.wav'
        wavfile.write(unmastered,SR,audio)
        levels=loudness(unmastered)
        gain=target-levels['integrated_lufs']
        # At 96 kHz the default 4 ms limiter has 383 samples of lookahead.
        chain=(f'volume={gain:.2f}dB,aresample=96000:resampler=soxr:precision=24,'
               'alimiter=limit=0.797:attack=4:release=113:level=0,atrim=start_sample=383,asetpts=PTS-STARTPTS,'
               'aresample=48000:resampler=soxr:precision=24,'
               f'apad=whole_len={round(48000*duration)},atrim=end_sample={round(48000*duration)}')
        command=['ffmpeg','-hide_banner','-nostdin','-loglevel','error','-i',str(unmastered),
                 '-af',chain,'-ar','48000','-c:a','pcm_s24le','-metadata','title='+title,
                 '-metadata','comment='+CREDIT,str(processed)]
        subprocess.run(command,check=True)
        result=loudness(processed)
        actual=json.loads(subprocess.check_output(['ffprobe','-v','error','-of','json',
                 '-show_entries','stream=duration_ts,sample_rate,channels,bits_per_sample',str(processed)]))
        stream=actual['streams'][0]
        assert stream['channels']==2 and stream['sample_rate']=='48000'
        assert stream['bits_per_sample']==24 and stream['duration_ts']==round(duration*48000)
        assert abs(result['integrated_lufs']-target)<.72 and result['peak_dbtp']<-.95
        processed.replace(dest)
    print('Mastered',title,dest.name,result,flush=True)
    return result


def programme(name,sampler):
    if name=='flight':
        return flight(sampler)
    return winter(sampler,{'snow':None,'spire':0,'portal':1}[name])


def run(name,sampler,out):
    session=programme(name,sampler)
    print('Scored',name,len(session.events),'notes',flush=True)
    music=spatialize(session,name)
    levels=export(music,name,out)
    report=dict(title=PROGRAMMES[name][1],description=CREDIT,
                seconds=PROGRAMMES[name][2],rate=48000,bits=24,channels=2,levels=levels,
                columns=['t_s','instrument','MIDI_key_or_percussion_index','duration_s','level','pan'],
                notes=sorted(session.events))
    (out/(PROGRAMMES[name][0]+'.json')).write_text(json.dumps(report,ensure_ascii=False)+'\n','utf8')


if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('samples',type=Path)
    p.add_argument('output',type=Path)
    p.add_argument('--only',choices=list(PROGRAMMES))
    a=p.parse_args()
    acquire(a.samples,verify=True)
    bank=Sampler(a.samples)
    for name in ([a.only] if a.only else PROGRAMMES):
        run(name,bank,a.output)
