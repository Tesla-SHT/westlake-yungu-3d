"""Original score for the FPV edit and a pair of small winter nocturnes.

The edit points are a tempo map. Chords below are actual voicings, from the
lowest note upward. Numbers in the melody list are degrees in D major,
counting from D4. Each cell occupies half a beat. A dot is a rest.
"""
from dataclasses import dataclass

import numpy as np

from .orchestra import Session, SR, midi, fade, butter


def voicing(text):
    return tuple(midi(x) for x in text.split())


CHORDS={name:voicing(notes) for name,notes in {
    'D':'D2 A2 D3 F#3 A3 E4 F#4',
    'D6':'D2 A2 D3 E3 A3 B3 F#4',
    'D/F':'F#2 A2 D3 F#3 A3 D4 E4',
    'A':'A2 E3 A3 C#4 E4 F#4 A4',
    'A4':'A2 E3 A3 B3 D4 E4 A4',
    'A/C':'C#3 E3 A3 B3 C#4 E4 A4',
    'G':'G2 D3 G3 A3 B3 D4 F#4',
    'G6':'G2 D3 G3 B3 D4 E4 A4',
    'G/B':'B2 D3 G3 B3 D4 E4 G4',
    'Bm':'B2 F#3 A3 B3 D4 F#4 A4',
    'Bm/A':'A2 D3 F#3 B3 D4 E4 F#4',
    'Bm7':'B2 F#3 B3 D4 F#4 A4 D5',
    'Em':'E2 B2 E3 G3 B3 D4 F#4',
    'Em7':'E2 B2 E3 B3 D4 G4 A4',
    'F#m':'F#2 C#3 F#3 A3 C#4 E4 A4',
    'F#4':'F#2 C#3 F#3 B3 C#4 E4 F#4',
    'F#':'F#2 C#3 F#3 A#3 C#4 E4 F#4',
    'C':'C3 E3 G3 B3 D4 E4 G4',
    'C9':'C3 G3 B3 D4 E4 G4 B4',
    'Am':'A2 E3 G3 B3 C4 E4 G4',
    'G/D':'D2 A2 D3 G3 B3 D4 E4',
    'A/D':'D2 A2 E3 A3 B3 C#4 E4',
}.items()}


@dataclass(frozen=True)
class Passage:
    end: float
    harmony: str
    colour: str
    power: float
    pace: int
    style: int
    melody: tuple


# The opening rising fourth is answered by descending sixths. The rhythm is
# passed from piano to flute in the colonnade, vanishes during the dive and
# returns in the violins at the tower. Edits are timed at 25 fps.
PASSAGES=[
    Passage(20.92,'D6 D6 G/D G/D Bm A4 G A4','piano',.77,0,0,(
        '5..68...','..9.8.6.','5....3.2','..1.....',
        '3..56.8.','9...7...','6..5..32','2.......')),
    Passage(47.88,'D A/C Bm G Em D/F G A4 Bm A G6 G6','keys',.87,2,1,(
        '8..9A..5','..7.9.7.','6...5.32','1.....2.',
        '3..4..6.','5..3..2.','1.2.3..5','9.......',
        'A..9..8.','7..5..2.','6...5..3','2.......')),
    Passage(75.04,'Bm D/F G D Em Bm A4 A G Bm Em A4','flute',.94,3,2,(
        '3...6...','8..5....','6.5.3...','2.......',
        '4...6.8.','A...8...','9.....8.','7.......',
        '6..5..32','3.......','2.1...2.','........')),
    Passage(94.84,'G D/F Em D6 G D/F Em A4','harp',.72,1,3,(
        '6.....5.','3..2..1.','2.4...6.','5.......',
        '1...2.3.','5..3..2.','1..2.4..','5.......')),
    Passage(119.32,'D D/F G A4 Bm D/F G6 A G/B A/C D D6','keys',.91,2,0,(
        '5..68..9','A.9...8.','6...5.3.','2.......',
        '3.5.6..8','A..9....','8...6..5','7.5.2...',
        '8...6.8.','9.7.5..2','3..5..6.','5.......')),
    Passage(149.28,'Em Em7 Bm A G D/F G A4 Bm A/C D G6 Em7 A4','piano',.92,3,2,(
        '2..4.6..','9.8.....','A...8..6','5...2...',
        '1..2..3.','5.3...2.','6.5.3.21','2.......',
        '6..8.A..','9.7...5.','8..9..A.','B..A..9.','8...6.4.','5.......')),
    Passage(158.84,'Bm7 Bm/A G6 Em F#4','violin',.98,4,1,(
        'A.......','9.......','8.....6.','4...2...','3.......')),
    Passage(190.72,'Bm D/F Em G Bm D/F Em F#4 Bm A D G Em7 D/F G A4','harp',.82,2,4,(
        '6.3...2.','1..3....','2..4.6..','8.......',
        '6.3...5.','3...2.1.','4...6.8.','7.......',
        '3..56.8.','9..7..5.','8...5.3.','2.......',
        '4..6..8.','A.9.8...','6..5..3.','2.......')),
    Passage(213.20,'G/D D6 G/B F#m Em Bm G6 A4','piano',.66,0,3,(
        '6...5.3.','2...1...','2..3..5.','3.......',
        '4.....6.','8....6.5','3.2...1.','2.......')),
    Passage(226.44,'D6 D/F G Bm Em7 A4','flute',.79,1,1,(
        '5...6.8.','A...9...','8..6....','5...3...','2..4.6..','5.......')),
    Passage(251.68,'Bm G D A/C Bm G Em F#4 G A4 D/F G6','keys',.94,3,4,(
        '6..68.A.','8.6...5.','3.5.8..9','7.5...2.',
        '3..5..6.','8.6.5.3.','4..6..8.','7.3.....',
        '6..5..3.','2..1..2.','3.5.8..9','8.......')),
    Passage(265.56,'Em Bm G D/F Em7 A4','piano',.75,1,3,(
        '4..6..5.','3....2.1','2..3..6.','5.......','4...2...','........')),
    Passage(282.88,'D6 G/D Bm A D/F G Em7 A4','violin',.89,2,0,(
        '5...6.8.','9...8...','A....9.8','7.......',
        '5...3...','6..5....','4..2..1.','2.......')),
    Passage(303.36,'G/B A/C D6 Bm Em D/F G6 A4','keys',.88,1,1,(
        '8..9A...','9..7.5..','8...5.3.','6.......',
        '4.6.8...','5..3....','2.....1.','2.......'))
]
THEME={'1':62,'2':64,'3':66,'4':67,'5':69,'6':71,'7':73,'8':74,'9':76,'A':78,'B':79}
OSTINATI=[
    (0,2,4,3,5,4,2,4),(0,3,4,2,5,3,4,2),(1,3,5,4,1,2,4,3),
    (0,2,3,4,5,6,4,2),(1,4,2,4,3,5,2,4),
]


def line(s,part,melody,start,beat,intensity,echo=False):
    gains={'violin':.251,'flute':.208,'piano':.421,'keys':.433,'harp':.372}
    for row,text in enumerate(melody):
        assert len(text)==8,text
        onsets=[i for i,c in enumerate(text) if c!='.']
        for j,k in enumerate(onsets):
            key=THEME[text[k]]
            end=onsets[j+1] if j+1<len(onsets) else 8
            length=beat*(end-k)*.5
            at=start+beat*(4*row+k*.5)
            gain=gains[part]*intensity*(1.04 if k==0 else .817 if k%2 else .919)
            if part in ('violin','flute'):
                s.play(part,key,at,length*.961,gain,tail=min(.238,length*.34),
                       attack=min(length*.55,.298 if part=='violin' else .081))
            else:
                s.play(part,key,at,length*1.08+.287,gain)
                if row%4==0 or part=='piano':
                    s.play('felt',key,at+.016,length+.26,gain*.19,.163)
            if echo and (k==0 or length>beat*1.5):
                s.play('piano',key,at+.031,length+.327,gain*.72)
                if k==0 and row%4==0:
                    s.play('glock',key+12,at+.027,length+.753,.0186*intensity)


def strings(s,bars,start,bar_length,intensity,density):
    # Group identical pitches into one bow where the harmony permits it.
    sections=[]
    for i,chord in enumerate(bars):
        low=chord[0]+(12 if chord[0]<39 else 0)
        first=chord[3] if chord[3]>=55 else chord[3]+12
        second=chord[5] if chord[5]!=first else chord[6]
        if abs(second-first)<3:
            first=chord[2]+12
        notes={('cello',low):.229,('violin',second):.127}
        if density>0:
            notes['violin',first]=.109
        if density>=2:
            notes['cello',chord[2]]=.127
        sections.append(notes)
    pending={}
    for i,voices in enumerate([*sections,{}]):
        for item,beg in list(pending.items()):
            if item in voices and (i-beg+1)*bar_length<5.9:
                continue
            part,key=item
            db=sections[beg][item]*intensity
            if i==len(sections):
                db*=.923
            s.play(part,key,start+beg*bar_length,(i-beg)*bar_length-.057,db,
                   attack=.47 if density==0 else .381,loose=.019)
            del pending[item]
        for item in voices:
            if item not in pending:
                pending[item]=i


def rhythm(s,chord,start,beat,bar,pace,power,style,is_last):
    root=chord[0]
    bass=root-12 if root>40 else root
    s.play('sub',bass,start,beat*(3.21 if pace>1 else 3.714),power*(.219 if pace else .119))
    s.play('piano',root,start+.013,beat*3.883,power*.287)
    if pace==0:
        s.play('piano',chord[1],start+.061,beat*3.971,power*.158)
        if not is_last:
            for time,index in (((1.5,3),(2.,4),(3.5,5)) if bar%2==0 else ((1.,2),(2.5,3))):
                s.play('harp',chord[index],start+time*beat,beat*1.68,power*.158)
        return
    figure=OSTINATI[(style+bar//4)%len(OSTINATI)]
    for j,index in enumerate(figure):
        if is_last and j>=5 or pace==1 and j in (1,5):
            continue
        part='piano' if pace<=2 else 'harp'
        if style==4:
            part='pulse'
        time=start+beat*.5*j
        level=power*(.214,.111,.143,.117,.169,.112,.142,.111)[j]
        s.play(part,chord[index],time,beat*1.48,level,-.287 if bar%4<2 else .278)
        if pace>=3 and j in (0,3,6):
            s.play('spic',chord[3],time,beat*.713,power*.114)
            s.play('pizz',root,time,beat*.811,power*.175)
        if pace>=3 and j%2==1:
            s.grain(time,.011*power,.253 if j in (1,5) else -.225)
    if pace>1:
        for b in ([0.] if is_last else [0.,2.] if pace==2 else [0.,1.52,2.75]):
            s.soft_drum(start+b*beat,(.452 if b==0 else .276)*power)
        if not is_last:
            for b in (1.,3.):
                s.play('hand',1,start+b*beat,beat*.523,.144*power,.17)
                if pace>2:
                    s.play('rim',bar%2,start+b*beat+.021,.276,.042*power,-.17)
        if not bar%4:
            s.play('drum',0,start,2.3,power*.267)
        if pace>2 and bar%4==3 and not is_last:
            for n,b in enumerate((3.25,3.5,3.75)):
                s.play('hand',n%2,start+b*beat,.21,power*(.053+n*.027))
    if pace==4 and not is_last:
        for j in range(7):
            time=start+(j+.5)*beat*.5
            s.play('pulse',chord[figure[j]]+12,time,beat*.372,power*(.104+j*.003),.414)


def flight(sampler):
    s=Session(310.4,sampler,5655811)
    start=.117
    for i,chapter in enumerate(PASSAGES):
        chords=[CHORDS[name] for name in chapter.harmony.split()]
        assert len(chords)==len(chapter.melody)
        bar_length=(chapter.end-start)/len(chords)
        beat=bar_length/4.
        for j,chord in enumerate(chords):
            at=start+j*bar_length
            power=chapter.power*(.943+.086*np.sin((j+.5)*np.pi/len(chords)))
            rhythm(s,chord,at,beat,j,chapter.pace,power,chapter.style,j==len(chords)-1)
        strings(s,chords,start,bar_length,chapter.power*(.834 if i in (0,8) else 1.),chapter.pace)
        line(s,chapter.colour,chapter.melody,start,beat,chapter.power,i in (2,6,12))
        if i:
            s.swell(start,level=.078 if i not in (6,7,12) else .144,duration=3.117,pan=.279*(-1)**i)
        if i in (4,6,10,12,13):
            s.play('drum',2,start,2.81,.291)
        start=chapter.end
    # Long, unresolved add-nine under the white end card.
    for j,key in enumerate(voicing('D2 A2 F#3 A3 E4 D5')):
        s.play('piano',key,start+j*.033,4.95,[.266,.21,.18,.171,.18,.286][j])
    s.play('cello','D3',start,3.46,.146)
    s.play('violin','F#4',start,3.01,.092)
    s.play('felt','E5',start+1.33,3.,.053)
    s.play('harp','A4',start+.977,3.,.138)
    s.play('glock','D6',start+.173,3.,.014)
    for i,x in enumerate([5.8,28.6,34.6,41.64,68.16,73.96,131.24,154.44,
                          166.24,179.,184.72,220.04,242.88,259.,270.56,289.,294.72]):
        s.swell(x,.041 if x<149. or x>265. else .028,1.742,.31*(-1)**i)
    return s



# Each pair of bars is seven seconds. The two six-second portrait shots
# have independent endings, so they can be used outside the longer edit.
SNOW=['D6','G/D','Bm','F#m','G6','A4','Em','Bm','G6','A/C','D6','D6']
PIANO=[
    '5..6..8.','...6..5.',
    '3...2..1','..5.....',
    '6..5..32','2.......',
    '4..6..8.','A......9',
    '8...6..5','..7.9...',
    '8...5.3.','1.......']
VERTICAL=[
    (['G/D','D6'],['6.5...3.','2.1.....']),
    (['A4','D6'],['5..2..5.','8.......'])]


def winter(sampler,portrait=None):
    wide=portrait is None
    chords,melody=(SNOW,PIANO) if wide else VERTICAL[portrait]
    total=42. if wide else 6.
    s=Session(total,sampler,37784+round(total)+(portrait or 0))
    bar=total/len(chords)
    beat=bar/4.
    start=.125
    for j,name in enumerate(chords):
        at=start+bar*j
        low,second,third,inner,fifth,alto,top=CHORDS[name]
        last=j==len(chords)-1
        blue=j>=6 if wide else bool(portrait)
        # Piano part, sympathetic overtones and unmetered left-hand rolls.
        s.play('piano',low,at,bar*.807,.321)
        s.play('piano',second,at+.093,bar*.77,.211)
        s.play('piano',inner,at+.176,bar*.696,.124)
        s.play('felt',third,at+.108,bar*.72,.109)
        if not last:
            if not j%2:
                s.play('harp',fifth,at+beat*1.514,bar*.622,.172,.371)
                s.play('harp',alto,at+beat*2.015,bar*.466,.114,.188)
                s.play('felt',top+12,at+beat*3.483,bar*.415,.055,.267)
            else:
                s.play('piano',inner,at+beat*.941,bar*.599,.148)
                s.play('harp',third,at+beat*2.446,bar*.46,.127)
        if blue or j>2:
            low_voice=low+12 if low<40 else low
            s.play('cello',low_voice,at,bar*(.646 if last else .968),.164,attack=.669)
            s.play('violin',alto,at,bar*(.591 if last else .957),.087,attack=.782)
            if j in (6,7,8,9):
                s.play('violin',third+12,at+.142,bar*.843,.075,attack=.775)
        if j in (0,4,6,10):
            s.play('glock',THEME[melody[j][0]]+12,at+.011,2.414,.0146)
        if j in (2,4,6,9):
            s.swell(at,.043,4.04,.197*(-1)**j)
    line(s,'piano',melody,start,beat,.971)
    if wide:
        for j,k in [(2,'B4'),(3,'A4'),(6,'G4'),(7,'F#4'),(8,'E4'),(9,'A4'),(10,'F#4')]:
            s.play('flute',k,start+bar*j+.377,2.36,.056,attack=.87,tail=.743)
    return s
