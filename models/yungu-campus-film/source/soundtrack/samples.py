"""Fetch the CC0 instrumental samples pinned in references/samples.json."""
import argparse
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha1
import json
from pathlib import Path
import time
from urllib.parse import quote

import requests

MANIFEST=Path(__file__).resolve().parents[2]/'references'/'samples.json'
CATALOGUE=json.loads(MANIFEST.read_text('utf8'))


def check(data,entry):
    record=f'blob {len(data)}\0'.encode('ascii')+data
    if len(data)!=entry['size'] or sha1(record).hexdigest()!=entry['git_blob']:
        raise ValueError('Incomplete or changed recording '+entry['path'])
    if data[:4]!=b'RIFF':
        raise ValueError('Unexpected recording format '+entry['path'])


def fetch(root,entry,verify):
    path=root/entry['path']
    if path.is_file() or verify:
        check(path.read_bytes(),entry)
        return
    path.parent.mkdir(parents=True,exist_ok=True)
    url='https://raw.githubusercontent.com/sgossner/VSCO-2-CE/'+CATALOGUE['revision']+'/'+quote(entry['path'])
    for attempt in range(5):
        try:
            response=requests.get(url,timeout=(12,45))
            response.raise_for_status()
            check(response.content,entry)
            path.write_bytes(response.content)
            return
        except (requests.RequestException,ValueError):
            if attempt==4:
                raise
            time.sleep(2.**attempt)


def acquire(root,verify=False):
    entries=sum(CATALOGUE['instruments'].values(),[])
    with ThreadPoolExecutor(max_workers=4) as pool:
        for i,_ in enumerate(pool.map(lambda e:fetch(root,e,verify),entries),1):
            if not i%10 or i==len(entries):
                print('Verified',i,'/',len(entries),flush=True)


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('root',type=Path)
    parser.add_argument('--verify',action='store_true')
    options=parser.parse_args()
    acquire(options.root,options.verify)
