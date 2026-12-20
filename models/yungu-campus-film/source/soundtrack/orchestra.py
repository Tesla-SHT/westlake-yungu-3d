"""Small offline sampler for our two scores. Input samples are unmodified WAVs.

Recordings are the CC0 VSCO 2 Community Edition. The sampler includes the two
dynamics of Upright Nr.1, a harp, string sections, flute and percussion. The
"keys" part uses the mf layer of the same upright as "piano".
"""
from dataclasses import dataclass
from fractions import Fraction
from functools import lru_cache
from math import cos, sin, pi
from pathlib import Path
import re
import warnings

import numpy as np
from scipy import signal
from scipy.io import wavfile

from .samples import CATALOGUE

SR=44100
PERCUSSION={'drum','hand','rim'}
BOWED={'violin','cello'}
SUSTAINED=BOWED|{'flute'}
LEAD={'cello':.235,'violin':.293,'flute':.051,'spic':.046,'pizz':.018}
PANS={'cello':.28,'pizz':.26,'violin':-.32,'spic':-.27,'flute':-.14,'harp':.34,
      'piano':-.025,'keys':-.025,'drum':0.,'hand':.19,'glock':-.34,'rim':-.27}
TUNE={'piano':-3.,'keys':-3.,'harp':-10.,'glock':13.}


def midi(key):
    if isinstance(key,int):
        return key
    name,modifier,octave=re.fullmatch(r'([CDEFGAB])([#b]?)(\d)',key).groups()
    base={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}[name]
    return 12*(1+int(octave))+base+(modifier=='#')-(modifier=='b')


def butter(samples,freq,kind='lowpass',order=2):
    filt=signal.butter(order,freq,kind,fs=SR,output='sos')
    return signal.sosfilt(filt,samples,axis=0).astype('f4')


def times(length):
    return np.arange(length,dtype='f4')/SR


def fade(buf,attack,release):
    n=min(len(buf),round(attack*SR))
    if n>0:
        buf[:n]*=np.sin(np.linspace(0.,pi*.5,n,dtype='f4'))[:,None]**2
    n=min(len(buf),round(release*SR))
    if n>0:
        buf[-n:]*=np.cos(np.linspace(0.,pi*.5,n,dtype='f4'))[:,None]**2
    return buf


def normalize(voice,level=.11):
    frame=1323
    size=len(voice)//frame
    rms=np.mean(voice[:size*frame].reshape(size,frame*2)**2,axis=1)**.5
    voice*=level/max(float(rms.max()),1.e-7)
    return rms


def transpose(samples,ratio):
    speed=Fraction(float(ratio)).limit_denominator(512)
    return signal.resample_poly(samples,speed.denominator,speed.numerator,axis=0).astype('f4')


@dataclass(frozen=True)
class Voice:
    file: Path
    root: int


class Sampler:
    def __init__(self,root):
        self.voices={}
        for label,entries in CATALOGUE['instruments'].items():
            instrument='keys' if label=='grand' else label
            voices={}
            for i,item in enumerate(entries):
                path=root/item['path']
                if instrument in PERCUSSION:
                    note=i
                else:
                    note=midi(re.search(r'_([A-G]#?\d)_?',path.name).group(1))
                    # VSCO uses a different octave numbering for the ensembles.
                    if instrument not in {'piano','keys','harp'}:
                        note+=12
                voices.setdefault(note,[]).append(Voice(path,note))
            self.voices[instrument]=voices

    @lru_cache(maxsize=12)
    def read(self,label,voice):
        with warnings.catch_warnings():
            warnings.simplefilter('ignore',wavfile.WavFileWarning)
            rate,wav=wavfile.read(voice.file)
        audio=wav.astype('f4')/float(np.iinfo(wav.dtype).max)
        if audio.ndim==1:
            audio=np.repeat(audio[:,None],2,axis=1)
        if rate!=SR:
            audio=transpose(audio,rate/SR)
        cut={'piano':44.,'keys':46.,'harp':60.,'violin':132.,'cello':51.,
             'flute':176.,'spic':118.,'glock':550.,'pizz':55.}.get(label,33.)
        cut=min(cut,440.*2.**((voice.root-69)/12.)*.78) if label not in PERCUSSION else cut
        audio=butter(audio[:SR*8],cut,'highpass')
        tone={'violin':5150.,'cello':4440.,'flute':5330.,'spic':4460.,'pizz':3820.,
              'glock':6500.,'keys':6240.,'piano':4620.,'drum':2900.,'rim':2150.,
              'hand':3250.,'harp':5630.}.get(label,8400.)
        audio=butter(audio,tone)
        # Align bow entries and trim unequal lead-ins on plucks and hammers.
        frame=110
        rms=np.mean(audio[:len(audio)//frame*frame].reshape(-1,frame*2)**2,axis=1)**.5
        relative=.30 if label in BOWED else .118
        onset=np.flatnonzero(rms>relative*rms.max())[0]*frame
        preroll=int(SR*LEAD.get(label,.0095))
        start=onset-preroll
        if start<0:
            audio=np.pad(audio,((-start,0),(0,0)))
        else:
            audio=audio[start:]
        normalize(audio)
        return audio

    @lru_cache(maxsize=60)
    def render(self,label,note,alternative):
        if label=='felt':
            return felt(note)
        if label=='pulse':
            return pulse(note)
        if label=='sub':
            return sub(note)
        bank=self.voices[label]
        root=min(bank,key=lambda n:abs(n-note))
        choices=bank[root]
        voice=choices[alternative%len(choices)]
        mono=self.read(label,voice)
        if label in PERCUSSION:
            return mono
        ratio=2.**((note-root-TUNE.get(label,0.)/100.)/12.)
        return transpose(mono,ratio) if abs(ratio-1.)>1.e-6 else mono

    def voice(self,label,note,alternative):
        rr=alternative%2 if label in ('pizz','spic') else 0
        return self.render(label,note,rr)


def filled(stereo,pan,spread):
    mid=(stereo[:,0]+stereo[:,1])*.5
    side=(stereo[:,0]-stereo[:,1])*.5*spread
    theta=pi*(pan+1.)/4.
    return np.column_stack(((mid+side)*(cos(theta)*1.41421),(mid-side)*(sin(theta)*1.41421)))


def felt(note):
    # Soft, slightly detuned felt tine halo to support the upper piano register.
    t=times(int(5.5*SR))
    f=440.*2.**((note-69)/12.)
    stereo=[]
    for delta in [-.00091,.00091]:
        p=2.*pi*f*(1.+delta)*t
        out=.74*np.sin(p)+.145*np.sin(2.001*p)*np.exp(-t)
        out+=.115*np.sin(3.004*p)*np.exp(-2.85*t)
        out*=np.exp(-t*1.475)*(1.-np.exp(-t*94.))
        stereo.append(out)
    return np.array(stereo,dtype='f4').T*.219


def pulse(note):
    # Plucked analogue ostinato. No sample-loop boundaries.
    t=times(int(1.9*SR))
    f=440.*2.**((note-69)/12.)
    p=2.*pi*f*t
    y=np.sin(p+.00112*np.sin(t*5.41))
    for i in range(2,10):
        y+=np.sin(p*i+.511*i)/i*np.exp(-t*(3.+i*2.16))
    y*=np.exp(-t*6.337)*(1.-np.exp(-t*174.))
    return np.column_stack((y,y))*.194


def sub(note):
    t=times(5*SR)
    p=2.*pi*440.*2.**((note-69)/12.)*t
    y=.874*np.sin(p)+.241*np.sin(2.*p+.23)+.078*np.sin(3.*p+.511)
    y*=(1.-np.exp(-t*27.))*(.68+.32*np.exp(-t*3.))
    return np.column_stack((y,y))*.194


class Session:
    def __init__(self,seconds,sampler,seed):
        self.buffer=np.zeros((round(SR*seconds),2),dtype='f4')
        self.rng=np.random.default_rng(seed)
        self.sampler=sampler
        self.n=0
        self.events=[]

    def place(self,time,stereo):
        start=round(SR*time)
        end=min(len(self.buffer),start+len(stereo))
        if start<0:
            stereo=stereo[-start:]
            start=0
        if end>start:
            self.buffer[start:end]+=stereo[:end-start]

    def play(self,part,key,at,duration,level,pan=None,*,tail=None,attack=None,loose=.009):
        if level<=0.:
            return
        self.n+=1
        note=midi(key)
        at+=self.rng.normal(0.,loose)
        level*=self.rng.uniform(.939,1.05)
        if pan is None:
            pan=PANS.get(part,0.)
            if part in {'piano','keys'}:
                pan+=.0058*(note-60)
        pan=float(np.clip(pan,-.89,.89))
        lead=LEAD.get(part,.0095 if part not in ('pulse','sub','felt') else 0.)
        if attack is None:
            attack={'violin':.406,'cello':.331,'flute':.087,'sub':.008,'spic':.009}.get(part,.003)
        if tail is None:
            tail={'violin':.437,'cello':.372,'flute':.108,'sub':.132,'pizz':.272,'spic':.156,
                  'piano':.526,'keys':.436,'pulse':.147,'felt':.682}.get(part,.47)
        sound=self.sampler.voice(part,note,self.n)
        length=min(len(sound),round((lead+duration+tail)*SR))
        value=filled(sound[:length],pan,.79 if part!='drum' else .35)
        fade(value,attack,tail)
        if part in SUSTAINED:
            phase=np.linspace(0.,pi,length,dtype='f4')
            value*=(.80+.256*np.sin(phase))[:,None]
        self.place(at-lead,value*level)
        self.events.append([round(at,5),part,note,round(duration,5),round(level,5),round(pan,3)])

    def swell(self,at,level=.09,duration=2.6,pan=.26):
        # A soft wind ramp around a change in camera velocity.
        y=self.rng.standard_normal((int(duration*SR),2),dtype='f4')
        y=butter(butter(y,84.,'highpass'),850.)
        t=np.linspace(0.,1.,len(y),dtype='f4')
        env=np.exp(-((t-.641)/.203)**2.)*(.812+.188*np.cos(t*22.3))
        value=y*env[:,None]
        fade(value,duration*.212,duration*.269)
        self.place(at-duration*.635,filled(value,pan,.93)*level)

    def soft_drum(self,at,level):
        t=times(int(SR*.66))
        phase=2.*pi*(53.42*t+2.8*(1.-np.exp(-t*36.)))
        y=np.sin(phase)*np.exp(-t*8.8)*(1.-np.exp(-t*324.))
        self.place(at,fade(np.column_stack((y,y))*.309*level,.002,.178))

    def grain(self,at,level,pan):
        g=self.rng.standard_normal((int(SR*.18),2),dtype='f4')
        env=np.exp(-times(len(g))*35.)[:,None]
        self.place(at,fade(filled(butter(g,(3100.,9300.),'bandpass'),pan,.6)*env*level,.008,.066))
