"""Frame boundaries shared by lights, surfaces, traffic and the export tools."""
FPS=24
TAKE=5*FPS
DAY_END=6*TAKE
GOLD_END=9*TAKE
LAST=12*TAKE
PATH_FRAMES=DAY_END
NEAR=.25
FAR=1600.


def cues(day,late,evening,dawn=None):
    # Place holds on each side of the cut so no value drifts inside a shot.
    result=[(DAY_END,day),(DAY_END+1,late),(GOLD_END,late),
            (GOLD_END+1,evening),(LAST,evening)]
    if dawn is None:
        return [(1,day)]+result
    return [(1,dawn),(TAKE,dawn),(TAKE+1,day)]+result


def animate_socket(socket,day,late,evening,dawn=None):
    for frame,value in cues(day,late,evening,dawn):
        socket.default_value=value
        socket.keyframe_insert(data_path='default_value',frame=frame)
