"""Make the browser textures from verified Cycles equirectangular frames."""
from argparse import ArgumentParser
from pathlib import Path
from PIL import Image
from encode import checksum, load, write_json


def pack(source,destination):
    destination.mkdir(exist_ok=True,parents=True)
    index={}
    for record in sorted(source.glob('*/*.json')):
        key=record.stem
        state=record.parent.name
        original=record.with_suffix('.png')
        data=load(record)
        if data['image']!=checksum(original):
            raise ValueError(f'Modified frame {key}')
        final=destination/(key+'-'+state+'.webp')
        if not final.exists():
            with Image.open(original) as picture:
                assert picture.width==picture.height*2
                picture.save(final,quality=92,method=5)
        with Image.open(final) as picture:
            picture.verify()
            assert picture.width==data['settings']['width']
        index.setdefault(key,{})[state]=dict(filename=final.name,
            center=data['centre'],sha256=checksum(final),width=picture.width,height=picture.height)
    write_json(destination/'views.json',index)
    print('Packed',len(list(source.glob('*/*.json'))),'360 views.')


if __name__=='__main__':
    cli=ArgumentParser()
    cli.add_argument('source',type=Path)
    cli.add_argument('destination',type=Path)
    args=cli.parse_args()
    pack(args.source,args.destination)
