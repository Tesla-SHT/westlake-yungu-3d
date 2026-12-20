"""Pin only the CC0 assets needed for the film. Local rebuilds can stay offline.

The public downloads contain no Westlake images or original game data.
Use --check-prepared on the optional offline bundle. The --prepare flag
also performs the two local GLB conversions after the Node dependencies
in source/conversion are installed.
"""
import argparse
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory
import time

import requests

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
MANIFEST = json.loads((ROOT/'references/assets.json').read_text(encoding='utf-8'))
HEADERS = {'User-Agent': 'WestlakeYungu3D/1.0 (https://github.com/Tesla-SHT/westlake-yungu-3d)'}
DEFAULT = Path(os.environ.get('YUNGU_ASSETS',ROOT/'assets'))


def verify(path, entry):
    if path.stat().st_size != entry['bytes']:
        raise ValueError(f'Size mismatch at {path}. Original left unchanged.')
    h = hashlib.sha256()
    with path.open('rb') as source:
        for chunk in iter(lambda:source.read(1<<20),b''):
            h.update(chunk)
    if h.hexdigest() != entry['sha256']:
        raise ValueError(f'Unexpected SHA-256 at {path}. Original left unchanged.')


def fetch(job):
    entry, folder, offline = job
    target = folder / entry['name']
    if target.is_file() or offline:
        verify(target,entry)
        return
    folder.mkdir(parents=True,exist_ok=True)
    if not entry['url'].startswith(('https://dl.polyhaven.org/','https://tevy.dev/','https://grab3d.com/')):
        raise ValueError('Unexpected asset source for ' + target.name)
    with TemporaryDirectory(dir=folder) as scratch:
        temp = Path(scratch) / target.name
        for i in range(3):
            try:
                with requests.get(entry['url'],headers=HEADERS,timeout=(10,120),stream=True) as response:
                    response.raise_for_status()
                    with temp.open('wb') as stream:
                        for block in response.iter_content(1<<18):
                            stream.write(block)
                verify(temp,entry)
                break
            except requests.RequestException:
                if i == 2:
                    raise
                time.sleep(2**i)
        # Atomic install, including when another fetcher won a race.
        try:
            os.link(temp,target)
        except FileExistsError:
            verify(target,entry)
    print('Fetched', target.name,flush=True)


def prepare(folder):
    script = HERE/'conversion/normalize.mjs'
    originals = folder/'raw'
    library = folder/'life'
    library.mkdir(exist_ok=True,parents=True)
    missing = [asset['id'] for asset in MANIFEST['mobility']
               if not (library/asset['library']['name']).exists()]
    if not missing:
        return
    if not (script.parent/'node_modules').is_dir():
        raise RuntimeError('Install the pinned npm dependencies in source/conversion first.')
    subprocess.run(['node',str(script),str(originals),str(library),*missing],check=True)
    subprocess.run([sys.executable,str(HERE/'prepare_motion.py'),*missing],check=True,
                   env={**os.environ,'YUNGU_ASSETS':str(folder)})


def run(args):
    root = args.destination.resolve()
    jobs = [(m,root,args.offline or args.check_prepared) for m in MANIFEST['materials']]
    if args.check_prepared:
        jobs += [(m['library'],root/'life',True) for m in MANIFEST['mobility']]
    elif not args.materials_only:
        jobs += [(m,root/'raw',args.offline) for m in MANIFEST['mobility']]
    with ThreadPoolExecutor(max_workers=3) as workers:
        list(workers.map(fetch, jobs))
    print('Verified files',len(jobs),flush=True)
    if args.prepare:
        prepare(root)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('destination',nargs='?',default=DEFAULT,type=Path)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument('--check-prepared',action='store_true',
                      help='Check the prepared reference bundle, without network access. Newly baked Blender libraries can differ bytewise.')
    mode.add_argument('--prepare',action='store_true',help='Convert the mobility models after download')
    mode.add_argument('--materials-only',action='store_true')
    parser.add_argument('--offline',action='store_true',help='Read pinned sources from the local cache')
    run(parser.parse_args())
