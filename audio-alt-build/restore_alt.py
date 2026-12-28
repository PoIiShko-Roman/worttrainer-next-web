"""One isolated standard runner; downloads only locked official source bytes."""
import json,hashlib,zipfile,urllib.request as rq,os,pathlib,concurrent.futures as cf,argparse
H=pathlib.Path(__file__).parent
P=argparse.ArgumentParser();P.add_argument('--lang',choices=['de','ru'],required=True);P.add_argument('--runtime',type=pathlib.Path,required=True);a=P.parse_args()
rows=json.loads((H/'remote-runtime-lock.json').read_text());a.runtime.mkdir(parents=True,exist_ok=True)
def get(r):
 rel=pathlib.Path(r['file']).relative_to('runtime');p=a.runtime/rel;assert p.is_relative_to(a.runtime) and '..' not in rel.parts
 if a.lang=='de' and rel.parts[0] in ('torch-wheels','silero'):return
 if a.lang=='ru' and (rel.parts[0]=='piper' or p.name.startswith(('piper_tts','pathvalidate'))):return
 p.parent.mkdir(parents=True,exist_ok=True)
 if not p.exists():
  t=p.with_suffix(p.suffix+'.tmp')
  with rq.urlopen(rq.Request(r['source'],headers={'User-Agent':'WortTrainer-AudioBuild/1.0'}),timeout=120) as s,t.open('wb') as f:
   total=0
   while b:=s.read(1024*1024):
    total+=len(b);assert total<=r['bytes'];f.write(b)
  assert t.stat().st_size==r['bytes'] and hashlib.sha256(t.read_bytes()).hexdigest()==r['sha256']
  os.replace(t,p)
 assert p.stat().st_size==r['bytes'] and hashlib.sha256(p.read_bytes()).hexdigest()==r['sha256']
 print('verified',rel,flush=True)
with cf.ThreadPoolExecutor(max_workers=3) as pool:list(pool.map(get,rows))
for name,dest in [('wheels','pyportable'),('torch-wheels','torchportable')]:
 for p in (a.runtime/name).glob('*.whl'):
  with zipfile.ZipFile(p) as z:
   assert all(not pathlib.Path(n).is_absolute() and '..' not in pathlib.Path(n).parts for n in z.namelist());z.extractall(a.runtime/dest)
print('READY',flush=True)
