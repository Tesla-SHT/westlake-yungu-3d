"""Build a shot index and a selection of full-size frames for the two films."""
from pathlib import Path
import argparse
import json
import os
import shutil

from PIL import Image, ImageDraw, ImageFont

FONT = Path(os.environ.get('YUNGU_FONT', '/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc'))
CREDITS = '© OpenStreetMap contributors   ·   openstreetmap.org/copyright       Contains modified Copernicus Sentinel data 2026.'
SCOUTS = [(121,'南门广场'),(190,'行政楼'),(259,'水上阶庭'),(355,'南侧实验楼'),(430,'学术环'),
          (492,'中心草坪'),(548,'会堂上空'),(639,'图书中心'),(720,'标志塔')]


def font(size, bold=False):
    face = FONT.with_name(FONT.name.replace('Regular', 'Bold'))
    path = face if bold and face.exists() else FONT
    return ImageFont.truetype(str(path), size, index=2 if path.suffix.lower() == '.ttc' else 0)


def index(output, cards, title, byline, cols=3, footer='云谷校区室外重建  /  Blender · Cycles'):
    size = 624, 351
    border, gutter, caption, top = 51, 16, 64, 122
    rows = (len(cards) + cols - 1) // cols
    width = cols * size[0] + gutter * (cols - 1) + 2 * border
    height = top + rows * (size[1]+caption) + 72
    page = Image.new('RGB',(width,height),'#f4f4ef')
    draw = ImageDraw.Draw(page)
    dark, light = '#162e32', '#486266'
    draw.text((border,56),title,fill=dark,font=font(40,True),anchor='lm')
    draw.text((width-border,60),byline,fill=light,font=font(23),anchor='rm')
    draw.line((border,97,width-border,97),fill='#c1c9c6',width=2)
    for i,(path,name,start) in enumerate(cards):
        x = border + (i%cols) * (size[0]+gutter)
        y = top + (i//cols) * (size[1]+caption)
        with Image.open(path) as image:
            assert 16 * image.height == 9 * image.width
            page.paste(image.convert('RGB').resize(size, Image.Resampling.LANCZOS), (x,y))
        draw.text((x,y+size[1]+24),name,fill=dark,font=font(23,True),anchor='lm')
        draw.text((x+size[0],y+size[1]+24),start,fill=light,font=font(22),anchor='rm')
    draw.line((border,height-62,width-border,height-62),fill='#c1c9c6',width=2)
    draw.text((border,height-34),CREDITS,fill=light,font=font(17),anchor='lm')
    draw.text((width-border,height-34),footer,fill=light,font=font(18),anchor='rm')
    page.save(output, quality=94, subsampling=0, optimize=True)


def build(raw, delivery, key):
    metadata = json.loads((delivery/'ai'/key/'shots.json').read_text(encoding='utf-8'))
    fps = metadata['fps']
    cards = []
    folder = delivery / 'stills'
    if key == 'main':
        for i, take in enumerate(metadata['shots'], 1):
            frame = (take['first']+take['last'])//2
            title = take['camera'].split(' · ',1)[-1].split(' | ',1)[0]
            seconds = (take['first'] - 1) // fps
            dest = folder / f"{i:02d}-{take['slug']}.png"
            cards.append((frame, dest, title, f'00:{seconds:02d}'))
        title, byline = '西湖大学  ·  云谷校区', '分镜索引    /    60 秒     3840 × 2160     24 fps'
    else:
        for frame,name in SCOUTS:
            dest = folder / 'flight' / f'Yungu_{frame:04d}.png'
            cards.append((frame,dest,name,f'{(frame-121)/fps:.2f} s'))
        title, byline = '从南门到标志塔', '连续航拍    /    25 秒     3840 × 2160     24 fps'
    for frame, dest, _, _ in cards:
        source = raw/key/'rgb'/f'Yungu_{frame:04d}.png'
        dest.parent.mkdir(parents=True, exist_ok=True)
        if not dest.exists():
            shutil.copyfile(source,dest)
        elif source.read_bytes() != dest.read_bytes():
            raise FileExistsError(dest)
    index(delivery / f'{key}-shots.jpg',[c[1:] for c in cards],title,byline)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('production',type=Path)
    parser.add_argument('delivery',type=Path)
    parser.add_argument('key',choices=['main','flight'])
    args=parser.parse_args()
    build(args.production,args.delivery,args.key)
