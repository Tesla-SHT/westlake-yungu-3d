"""Music cues for the short edits. All times are seconds on the editorial clock."""
import argparse
import json
from pathlib import Path

from .master import PROGRAMMES, CREDIT, spatialize, export
from .music import CHORDS, THEME, strings, rhythm, line
from .orchestra import Session, Sampler
from .samples import acquire


def waltz(bank):
    """Twelve measures in 3/4, 90 bpm. Each new measure is exactly 48 frames."""
    harmony = 'D6 G/D D/F Bm7 G6 D/F Em7 A4 G/B A/C D6 D6'.split()
    tune = ['5..68.', '9..8..', '65.3..', '2..1..', '3.56..', '8..9..',
            'A..9.8', '7..5..', '6.5.3.', '2..5..', '8..3..', '1.....']
    session = Session(24., bank, 51743)
    tick = 1./3.
    for bar, (key, pattern) in enumerate(zip(harmony, tune)):
        start = bar*2.
        root, bass, third, inner, fifth, alto, top = CHORDS[key]
        session.play('piano',root,start+.044,1.965,.263,-.092)
        session.play('felt',bass,start+.066,1.72,.122,.11)
        if bar < 11:
            session.play('piano',third,start+.667,1.081,.149,-.204)
            session.play('piano',inner,start+.703,1.067,.131,.112)
            session.play('harp',alto,start+1.354,1.156,.176,.321)
            if bar in (2,4,6,8,9):
                session.play('harp',fifth+12,start+1.667,.927,.113,-.376)
        if 2 <= bar <= 10:
            session.play('cello',root+12 if root<39 else root,start+.012,
                         1.968,.177,attack=.449,tail=.462)
            session.play('violin',alto,start+.051,1.923,.092 if bar<6 else .134,attack=.428,tail=.572)
        if bar in (1,4,7,10):
            session.play('glock',THEME[pattern[0]]+12,start+.017,2.317,.019)
        for i,note in enumerate(pattern):
            if note == '.':
                continue
            at=start+tick*i+.041
            volume=.423 if i==0 else .309
            pitch=THEME[note]
            session.play('piano',pitch,at,1.074 if i!=5 else .57,volume,.03)
            session.play('felt',pitch,at+.014,.785,volume*.19,-.19)
            if i==0 and bar in (4,5,7,9,10):
                session.play('flute',pitch,at+.033,1.02,.058,.22,attack=.294)
        if bar in (1,5,7,10):
            session.swell(start,.053 if bar==1 else .033,1.91,.28*(-1)**bar)
    return session


def circuit(bank):
    """Sixty seconds. Fast 4/4, 120 beats/minute. Each bar spans 50 frames."""
    passages=[
        ('D6 G/D Bm A4 G6 A', 'piano', .84, 2, 1,
            ('5..68..9','..8.6.5.','3...6.8.','9..7..5.','6...3..2','5.......')),
        ('Bm A/C D G6', 'flute', .872, 3, 2,
            ('3...6...','5.7...9.','8..5....','6.5.3.2.')),
        ('Em7 Bm A4 D/F G', 'keys', .975, 4, 4,
            ('4.6...8.','A..9..8.','7..5.2..','3.5.6..8','6.......')),
        ('G/B D/F Em7 Bm A4', 'harp', .9, 3, 1,
            ('6...5.3.','2.1...3.','4...6..8','A...8.6.','9.......')),
        ('Bm G6 D/F A/C Em7 A4', 'violin', 1.04, 3, 3,
            ('8...A...','A..9..8.','5.......','7..9....','8...6.4.','5.....7.')),
        ('G/B A/C D6 D6', 'piano', .906, 1, 1,
            ('6..5..3.','2..5..7.','8...3...','1.......')),
    ]
    session=Session(60.,bank,46901)
    bar=0
    for section,(keys,part,power,pace,style,tune) in enumerate(passages):
        chords=[CHORDS[name] for name in keys.split()]
        assert len(chords)==len(tune)
        at=bar*2.
        line(session,part,tune,at,.5,power,echo=part in ('flute','violin'))
        strings(session,chords,at,2.,power,1 if section<4 else 2)
        for j,chord in enumerate(chords):
            speed=0 if bar==29 else pace
            rhythm(session,chord,bar*2.,.5,bar,speed,power,style,bar==29)
            if bar in (0,3,8,12,17,20,23,26):
                session.play('glock',THEME[tune[j][0]]+12,bar*2.+.033,1.741,.018)
            if bar in (5,11,14,16,19,22,25):
                session.play('pizz',chord[2],bar*2.+1.72,.381,.143)
            bar+=1
    assert bar==30
    for j,t in enumerate([5.8,11.,17.,19.88,24.,30.,34.,40.,46.,51.72]):
        session.swell(t,.041 if t in (19.88,34.,40.,51.72) else .022,1.436,(-1)**j*.32)
    session.play('drum',0,40.,2.8,.21)
    session.play('harp','D5',56.008,3.09,.236)
    session.play('felt','A4',57.03,2.64,.091)
    return session


def windows(bank):
    """Ten bars of 4/4 at 96 BPM. Each bar is 60 video frames at 24 fps."""
    session = Session(25., bank, 112583)
    harmony = 'D6 G/D D/F G6 Bm7 A/C G6 A4 D6 D'.split()
    tune = ('5...3.2.', '1.....3.', '5..6..8.', '9...8.6.', 'A..9..8.', '7...5...',
            '6..5.3..', '2...5.7.', '8...5.3.', '1.......')
    beat = .625
    for b,(name,phrase) in enumerate(zip(harmony,tune)):
        t = b*2.5
        chord = CHORDS[name]
        root,bass,third,inside,fifth,alto,high = chord
        session.play('piano',root,t+.046,2.39,.245,-.135)
        session.play('felt',bass,t+.064,2.14,.125,.113)
        session.play('cello',root+12 if root<38 else root,t+.051,2.23,.143 if b!=9 else .087,
                     attack=.36,tail=.65)
        if b >= 1:
            session.play('violin',alto,t+.051,2.32,.081 if b < 6 else .104,attack=.48,tail=.69)
        if b not in (0,9):
            for step, index in enumerate((2,4,5,4,3,4,6,5)):
                level = .159 if step%4==0 else .081
                session.play('harp',chord[index],t+step*beat/2+.033,.813,level,.32)
                if step in (2,6) and b in (2,3,6,7):
                    session.play('pizz',third,t+step*beat/2+.024,.32,.118,-.32)
        if b in (2,4,6,8):
            session.swell(t,.023,1.62,.34*(-1)**(b//2))
            session.play('glock',THEME[phrase[0]]+12,t+.022,2.041,.014)
        if 2 <= b <= 7:
            session.soft_drum(t+.01,.117 if b!=6 else .164)
            session.grain(t+beat*2,.019,.263)
        for step,note in enumerate(phrase):
            if note=='.':
                continue
            onset = t+step*beat/2+.056
            pitch = THEME[note]
            length = 1.326 if step==0 else .74
            session.play('piano',pitch,onset,length,.372 if step==0 else .262,.04)
            session.play('felt',pitch,onset+.022,length,.095,-.164)
            if b in (4,5,6) and step==0:
                session.play('flute',pitch,onset+.015,1.397,.089,.14,attack=.283)
    session.play('harp','A4',22.886,1.83,.123)
    session.play('felt','D5',23.151,1.723,.055)
    return session


def master(samples, folder, label='waltz'):
    acquire(samples,verify=True)
    bank=Sampler(samples)
    if label == 'waltz':
        PROGRAMMES[label]=('Snow-At-The-Gate','门前初雪',24.,-15.7)
        composition=waltz(bank)
    elif label=='windows':
        PROGRAMMES[label]=('Three-Skies','云谷的三面',25.,-16.5)
        composition=windows(bank)
    elif label=='circuit':
        PROGRAMMES[label]=('Light-Circuit','环上的光',60.,-15.8)
        composition=circuit(bank)
    else:
        raise ValueError(label)
    audio=spatialize(composition,'flight' if label=='circuit' else label)
    levels=export(audio,label,folder)
    manifest=dict(name=PROGRAMMES[label][1],seconds=PROGRAMMES[label][2],description=CREDIT,
                  levels=levels,rate=48000,columns=['t_s','instrument','key','duration_s','level','pan'],
                  notes=sorted(composition.events))
    (folder/(PROGRAMMES[label][0]+'.json')).write_text(json.dumps(manifest,ensure_ascii=False)+'\n','utf8')


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('samples',type=Path)
    parser.add_argument('folder',type=Path)
    parser.add_argument('--cue',default='waltz')
    a=parser.parse_args()
    master(a.samples,a.folder,a.cue)
