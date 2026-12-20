"""Day and Blue: a through-composed 22-shot exterior cut for the Yungu flight."""
import argparse
import json
import math
from pathlib import Path

from .master import CREDIT, PROGRAMMES, export, spatialize
from .music import CHORDS, THEME, Passage, line, rhythm, strings
from .orchestra import Session, Sampler
from .samples import acquire

# One or more cuts may share a phrase. Endpoints follow the actual edit.
# Melodic cells are eighth notes, with a dot prolonging the preceding note.
PHRASES = [
    Passage(20.92,'D6 D/F G6 G/D Bm Bm/A Em7 A4','piano',.81,1,1,(
        '3..5..8.','..9.8.5.','6...4..2','3.....5.',
        '6..8..A.','..9...5.','6...4.2.','5.......')),
    Passage(28.60,'G/B D/F A4','harp',.78,2,0,(
        '6..54.2.','3.1.5.8.','9....7..')),
    Passage(47.88,'D G6 D/F Em7 G Bm A/C A4','flute',.91,2,2,(
        '8...5...','6..8.9..','A..9..8.','6....4..',
        '2.4...6.','8.6...5.','7..9.A..','9.......')),
    Passage(68.16,'Bm F#m G D/F Em7 Bm/A G A','keys',.93,3,4,(
        '3.5.6..8','..7.5.3.','4.6...8.','A..8..5.',
        '6...9...','8..6..3.','2.4.6..8','9...7...')),
    Passage(75.04,'D6 G/D A/D','piano',.81,1,3,(
        '5..6.8..','6.4..2..','5.......')),
    Passage(94.84,'D Bm G6 A4 D/F G Em7 A','violin',.89,2,1,(
        '3...5...','8...A...','B..A..8.','9.......',
        '8..A..5.','6...4...','2...6...','7.......')),
    Passage(119.32,'Bm Bm/A G D/F Em7 A/C D Bm G6 A4','piano',.84,1,0,(
        '6..8..A.','..9..85.','6.4...2.','3.......','2..4..6.',
        '5...7..9','A..98...','6...5.3.','2..4..6.','5.......')),
    Passage(131.24,'G/B A/C D/F Em7 A4','harp',.83,2,3,(
        '4..6..8.','7.9...5.','3..5..A.','8.6...4.','5.......')),
    Passage(149.28,'D6 G6 Bm A D/F Em7 G6 A4','keys',.984,3,4,(
        '3.5.8..9','..8.6.4.','6.8.A..8','7..5..2.',
        '3..5..8.','9..6..4.','6.8.9.A.','9...5...')),
    Passage(158.84,'Bm G Em7 A4','flute',.94,4,2,(
        'A..8..6.','B...A.8.','9..8..6.','5.......')),
    # A sustained open fifth replaces the motor rhythm at the cut to dusk.
    Passage(176.16,'D6 G/D D6 G/D Bm G6 Em7 A4','violin',.885,1,0,(
        '3...5...','8.......','A..9..8.','6.......',
        '8...6...','4..6..8.','9...8.6.','5.......')),
    Passage(188.0,'G/B A/C D6 Bm Em7 A4','harp',.886,2,1,(
        '6..8..9.','7...5...','8...A..9','8...6.5.','4...6..8','9.......')),
    Passage(196.64,'G6 A/C D6 D6','piano',.85,0,0,(
        '8...6.4.','7.5...2.','3..5..8.','1.......')),
]


def compose(sampler):
    s=Session(4916/25,sampler,506417)
    markers=[]
    t=.117
    for i,phrase in enumerate(PHRASES):
        chords=[CHORDS[key] for key in phrase.harmony.split()]
        assert len(chords)==len(phrase.melody)
        length=(phrase.end-t)/len(chords)
        beat=length*.25
        markers.append(dict(at=t,end=phrase.end,bpm=round(60/beat,3),lead=phrase.colour,
                            bars=len(chords),harmony=phrase.harmony))
        strings(s,chords,t,length,phrase.power*(.84 if i in (0,4,10) else 1),min(2,phrase.pace))
        line(s,phrase.colour,phrase.melody,t,beat,phrase.power,echo=i in (2,5,9,10))
        for j,chord in enumerate(chords):
            start=t+j*length
            power=phrase.power*(.9+.114*math.sin((j+.5)*math.pi/len(chords)))
            rhythm(s,chord,start,beat,j,phrase.pace,power,phrase.style,j==len(chords)-1)
            if (i,j) in {(0,2),(1,0),(6,6),(8,4),(10,0),(11,3),(12,2)}:
                s.play('glock',THEME[phrase.melody[j][0]]+12,start+.036,2.176,.0188)
        if i:
            s.swell(t,.115 if i in (8,10) else .055,2.35,(-1)**i*.31)
        t=phrase.end
    for i,at in enumerate([5.8,34.6,37.48,41.64,71.4,73.96,163.84,172.24,182.28]):
        s.swell(at,.038,1.371,.27*(-1)**i)
    s.play('drum',2,158.84,2.72,.234)
    s.play('harp','D5',158.87,2.8,.245)
    s.play('harp','A4',192.368,3.47,.208)
    s.play('felt','E5',193.51,2.93,.074)
    return s,markers


def render(source,folder):
    acquire(source,verify=True)
    session,markers=compose(Sampler(source))
    PROGRAMMES['exterior']=('Day-and-Blue','昼与蓝',4916/25,-16.4)
    level=export(spatialize(session,'flight'),'exterior',folder)
    book=dict(name='昼与蓝',seconds=4916/25,rate=48000,description=CREDIT,phrases=markers,
              levels=level,columns=['t_s','instrument','key','duration_s','level','pan'],
              notes=sorted(session.events))
    (folder/'Day-and-Blue.json').write_text(json.dumps(book,ensure_ascii=False)+'\n','utf8')


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('samples',type=Path)
    parser.add_argument('folder',type=Path)
    args=parser.parse_args()
    render(args.samples,args.folder)
