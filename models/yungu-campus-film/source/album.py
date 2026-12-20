"""Index the finished frames for the two principal edits.

Images on these sheets are entirely derived from the rendered files. Source
photography and reference film frames are never packaged.
"""
import argparse
from pathlib import Path
from math import ceil
from PIL import Image,ImageDraw,ImageFont

from boards import font,FONT,CREDITS
from encode import load
from winter.cameras import PROJECT

WHITE='#f6f5f1'
INK='#142f42'
TEAL='#4f686e'
RULE='#c3cbc9'


def title_face(size):
    face=FONT.with_name('NotoSerifCJK-Regular.ttc')
    return ImageFont.truetype(str(face),size,index=2) if face.exists() else font(size)


def print_cell(board,photo,x,y,w,h):
    with Image.open(photo) as frame:
        assert abs(frame.width/frame.height-w/h)<.006,(photo,w,h)
        board.paste(frame.convert('RGB').resize((w,h),Image.Resampling.LANCZOS),(x,y))


def legend(page,title,subtitle,footer,padding):
    w,h=page.size
    draw=ImageDraw.Draw(page)
    draw.text((padding,67),title,font=title_face(51),anchor='lm',fill=INK)
    draw.text((w-padding,76),subtitle,font=font(24),anchor='rm',fill=TEAL)
    draw.line((padding,131,w-padding,131),fill=RULE,width=2)
    draw.line((padding,h-72,w-padding,h-72),fill=RULE,width=2)
    draw.text((padding,h-42),CREDITS,font=font(17),fill=TEAL,anchor='lm')
    draw.text((w-padding,h-42),footer,font=font(18),fill=TEAL,anchor='rm')


def winter(directory):
    folder=directory/'winter'
    records=load(folder/'prints.json')['prints']
    assert len(records)==len(PROJECT)
    landscape=[record for record in records if record['orientation']=='landscape']
    portrait=[record for record in records if record['orientation']=='portrait']
    assert (len(landscape),len(portrait))==(15,5)
    padding,spacing=60,18
    width,height=688,387
    caption=62
    full=3*width+2*spacing
    pw=(full-4*spacing)//5
    ph=round(pw*16/9)
    start=162
    bottom=start+5*(height+caption)
    board=Image.new('RGB',(full+padding*2,bottom+ph+caption+78),WHITE)
    draw=ImageDraw.Draw(board)
    legend(board,'雪落云谷','西湖大学云谷校区    /    模拟雪景     ·     20 幅 4K 原图',
           'Blender · Cycles     /     3D 重建与分层飘雪',padding)
    labels=font(24)
    memo=font(19)
    for records,w,h,cols,begin in [(landscape,width,height,3,start),(portrait,pw,ph,5,bottom)]:
        for i,item in enumerate(records):
            x=padding+(w+spacing)*(i%cols)
            y=begin+(h+caption)*(i//cols)
            print_cell(board,folder/'stills'/item['name'],x,y,w,h)
            draw.text((x+1,y+h+24),item['title'],font=labels,anchor='lm',fill=INK)
            draw.text((x+w-1,y+h+24),'F'+str(item['frame']).zfill(4),font=memo,anchor='rm',fill=TEAL)
    board.save(folder/'Snowfall-prints.jpg',quality=94,optimize=True,subsampling=0)


def fpv(directory):
    folder=directory/'FPV'
    shots=load(folder/'shots.json')['shots']
    assert len(shots)==37
    clips=folder/'frames'
    padding,spacing=61,18
    w,h=544,306
    line=63
    start=157
    full=4*w+spacing*3
    rows=ceil(len(shots)/4)
    board=Image.new('RGB',(full+2*padding,start+rows*(h+line)+85),WHITE)
    draw=ImageDraw.Draw(board)
    legend(board,'掠过云谷','西湖大学云谷校区    /    37 个三维镜头     ·     25 fps',
           '室内为创作布景     /     片尾字卡另计',padding)
    for i,item in enumerate(shots):
        x=padding+(w+spacing)*(i%4)
        y=start+(h+line)*(i//4)
        print_cell(board,clips/(item['clip']+'.jpg'),x,y,w,h)
        caption=item['title']
        face=font(22 if len(caption)<16 else 20)
        stamp=item['first']/25.
        label=f'{int(stamp//60):02}:{stamp%60:05.2f}'
        draw.text((x,y+h+26),caption,font=face,fill=INK,anchor='lm')
        draw.text((x+w,y+h+26),label,font=font(19),fill=TEAL,anchor='rm')
    # End with two more positions on the flight, followed by the final card.
    for k,(name,caption,mark) in enumerate([('approach','南门起飞','00:00.00'),
             ('night','云谷全景','05:02.00'),('title','片尾','05:03.36')]):
        x=padding+(w+spacing)*(k+1)
        print_cell(board,clips/(name+'.jpg'),x,y,w,h)
        draw.text((x,y+h+26),caption,font=font(22),fill=INK,anchor='lm')
        draw.text((x+w,y+h+26),mark,font=font(19),fill=TEAL,anchor='rm')
    board.save(folder/'Yungu-FPV-shots.jpg',quality=94,optimize=True,subsampling=0)


if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('directory',type=Path)
    p.add_argument('project',choices=['fpv','winter'])
    args=p.parse_args()
    (fpv if args.project=='fpv' else winter)(args.directory)
