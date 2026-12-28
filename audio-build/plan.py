"""Frozen partition of complementary gender targets; no deployment/credentials."""
from pathlib import Path
import hashlib,json,re,sys
ROOT=Path(__file__).resolve().parent
SHARDS=4
BUILDER_FILES=('plan.py','run_job.py','pack.py','generate_de.py','number_equivalence.py','batch_ru.py','restore_runtime.py','runtime-lock.json','ru-benchmark-stats.json')
GROUPS=('de-male','de-female','ru-male','ru-female')
def sha(data):return hashlib.sha256(data).hexdigest()
def compact(value):return json.dumps(value,ensure_ascii=False,separators=(',',':'))+'\n'
def load_tasks(path,lang):
 value=json.loads(path.read_text());rows=value if lang=='de' else value['tasks'];key='key' if lang=='de' else 'task';assert len(rows)==len({r[key] for r in rows}) and all(isinstance(r['text'],str) and r['text'].strip() for r in rows);ids=[c['id'] if lang=='de' else c for r in rows for c in r['cards']];assert len(ids)==len(set(ids));return rows
def export(rows,lang,path):
 path.parent.mkdir(parents=True,exist_ok=True);path.write_text(compact(rows if lang=='de' else {'tasks':rows}));return {'path':str(path.relative_to(ROOT)),'count':len(rows),'sha256':sha(path.read_bytes())}
def prepare(source):
 assert not (ROOT/'task-manifest.json').exists(),'do not overwrite frozen run';m={'version':2,'shards':SHARDS,'full':[],'smoke':[],'source':{}}
 for group in GROUPS:
  lang,gender=group.split('-');src=source/(group+'.json');rows=load_tasks(src,lang);n=len(rows);canonical=compact(rows if lang=='de' else {'tasks':rows}).encode();m['source'][group]={'sha256':sha(canonical),'count':n}
  if not n:continue
  jobs=min(SHARDS,max(1,(n+2499)//2500))
  for i in range(jobs):
   name=f'{group}-{i+1:02d}';part=rows[i*n//jobs:(i+1)*n//jobs];m['full'].append(dict(name=name,lang=lang,gender=gender,**export(part,lang,ROOT/'tasks'/f'{name}.json')))
  count=min(10,n);idx=[0] if count==1 else [i*(n-1)//(count-1) for i in range(count)];name=group+'-smoke';m['smoke'].append(dict(name=name,lang=lang,gender=gender,**export([rows[i] for i in idx],lang,ROOT/'tasks'/f'{name}.json')))
 (ROOT/'task-manifest.json').write_text(compact(m));r={'build':'wt080-audio-v2','phase':'smoke','manifest_sha256':sha((ROOT/'task-manifest.json').read_bytes()),'builder_sha256':builder_digest()};(ROOT/'run-request.json').write_text(compact(r));print(compact(m))
def validate_manifest(m):
 assert m['version']==2 and m['shards']==SHARDS and set(m['source'])==set(GROUPS)
 jobs=m['full']+m['smoke'];assert jobs and len(jobs)==len({j['name'] for j in jobs})
 for j in jobs:
  assert re.fullmatch(r'(de|ru)-(male|female)-(0[1-4]|smoke)',j['name']) and j['name'].startswith(j['lang']+'-'+j['gender']+'-') and j['path']==f'tasks/{j["name"]}.json';p=ROOT/j['path'];assert sha(p.read_bytes())==j['sha256'] and len(load_tasks(p,j['lang']))==j['count'] and j['count']>0
 for group,source in m['source'].items():
  lang,gender=group.split('-');full=[r for j in m['full'] if j['lang']==lang and j['gender']==gender for r in load_tasks(ROOT/j['path'],lang)]
  content=compact(full if lang=='de' else {'tasks':full}).encode();assert sha(content)==source['sha256'] and len(full)==source['count'] and len(full)==len({r['key' if lang=='de' else 'task'] for r in full})
  ids=[c['id'] if lang=='de' else c for r in full for c in r['cards']];assert len(ids)==len(set(ids))
  smoke=[r for j in m['smoke'] if j['lang']==lang and j['gender']==gender for r in load_tasks(ROOT/j['path'],lang)]
  count=min(10,len(full));idx=[] if not count else [0] if count==1 else [i*(len(full)-1)//(count-1) for i in range(count)];assert smoke==[full[i] for i in idx]
 return True
def builder_digest():return sha(compact({name:sha((ROOT/name).read_bytes()) for name in BUILDER_FILES}).encode())
def request_matrix():
 r=json.loads((ROOT/'run-request.json').read_text());m=json.loads((ROOT/'task-manifest.json').read_text());validate_manifest(m);assert r['build']=='wt080-audio-v2' and r['phase'] in ('smoke','full') and r['manifest_sha256']==sha((ROOT/'task-manifest.json').read_bytes()) and r['builder_sha256']==builder_digest()
 if r['phase']=='full':
  p=json.loads((ROOT/'smoke-approval.json').read_text());assert all(p[k]==r[k] for k in ('build','manifest_sha256','builder_sha256'));jobs={j['name']:j for j in m['smoke']};assert len(p['reports'])==len(jobs) and {x['job'] for x in p['reports']}==set(jobs)
  for x in p['reports']:
   assert re.fullmatch(r'[a-f0-9]{40}',x['commit']) and re.fullmatch(r'[a-f0-9]{64}',x['report_sha256']) and x['generator_exit']==0 and x['technical_complete']==jobs[x['job']]['count'] and x['task_sha256']==jobs[x['job']]['sha256']
 return {'include':[dict(j,build=r['build'],phase=r['phase'],builder_sha256=r['builder_sha256'],manifest_sha256=r['manifest_sha256']) for j in m[r['phase']]]}
if __name__=='__main__':
 if len(sys.argv)==3 and sys.argv[1]=='prepare':prepare(Path(sys.argv[2]))
 elif sys.argv[1:]==['matrix']:print(compact(request_matrix()),end='')
 else:raise SystemExit('usage: plan.py prepare <gender-gap-json-directory> | matrix')
