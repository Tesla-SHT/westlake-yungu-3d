"""Optional render-time optimization for the fast moving camera.

Hold an invariant lighting rig between cuts. Apply only constant interpolation
channels. Animated people, traffic, water and the flag keep their motion.
Does not modify the blend file on disk.
"""
import bpy

from activity import channels


def static_lighting(scene):
    from bisect import bisect_right
    targets=[scene.world.node_tree,scene.node_tree,*bpy.data.lights]
    targets+= [m.node_tree for m in bpy.data.materials if m.node_tree]
    records=[]
    stops=set()
    for target in targets:
        if not target or not target.animation_data or not target.animation_data.action:
            continue
        items=list(channels(target))
        if not items or any(pt.interpolation!='CONSTANT' for c in items for pt in c.keyframe_points):
            continue
        for c in items:
            owner,sep,attr=c.data_path.rpartition('.')
            ob=target.path_resolve(owner) if sep else target
            seq=getattr(ob,attr)
            idx=c.array_index if hasattr(seq,'__len__') else None
            keys=[(int(k.co.x),k.co.y) for k in c.keyframe_points]
            stops.update(f for f,_ in keys)
            records.append((ob,attr,idx,tuple(k[0] for k in keys),tuple(k[1] for k in keys)))
        target.animation_data_clear()
    # Crown motion is up to a few cm. Keep leaves stationary during fast
    # motion. The camera still integrates real subframes over the shutter.
    for obj in bpy.data.objects:
        if obj.type!='MESH':
            continue
        for mod in obj.modifiers:
            if mod.name.startswith('Breeze'):
                obj.modifiers.remove(mod)
        obj.cycles.use_deform_motion=False
    print('Constant channels held per cut',len(records),flush=True)
    boundaries=sorted(stops)
    previous=None
    def switch(frame):
        nonlocal previous
        time_slot=bisect_right(boundaries,frame)
        if previous==time_slot:
            return
        previous=time_slot
        for obj,attr,index,times,values in records:
            value=values[max(0,bisect_right(times,frame)-1)]
            if index is None:
                if abs(getattr(obj,attr)-value)>1e-10:
                    setattr(obj,attr,value)
            else:
                array=getattr(obj,attr)
                if abs(array[index]-value)>1e-10:
                    array[index]=value
    switch.boundaries=tuple(boundaries)
    return switch
