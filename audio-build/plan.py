"""Deterministic, bounded partition of *published* card speech strings. No credentials."""
from pathlib import Path
import hashlib, json, re, sys
ROOT = Path(__file__).resolve().parent
SHARDS = 4
BUILDER_FILES=('plan.py','run_job.py','pack.py','generate_de.py','number_equivalence.py','batch_ru.py','restore_runtime.py','runtime-lock.json','ru-benchmark-stats.json')

def sha(data): return hashlib.sha256(data).hexdigest()
def compact(value): return json.dumps(value,ensure_ascii=False,separators=(',',':'))+'\n'
def load_tasks(path,lang):
    value=json.loads(path.read_text()); rows=value if lang=='de' else value['tasks']
    key='key' if lang=='de' else 'task'
    assert len(rows)==len({r[key] for r in rows}) and all(isinstance(r['text'],str) and r['text'].strip() for r in rows)
    ids=[c['id'] if lang=='de' else c for r in rows for c in r['cards']]
    assert len(ids)==len(set(ids)),f'duplicate card IDs in {lang}'
    return rows

def export(rows,lang,path):
    path.parent.mkdir(parents=True,exist_ok=True)
    path.write_text(compact(rows if lang=='de' else {'tasks':rows}))
    return {'path':str(path.relative_to(ROOT)), 'count':len(rows),'sha256':sha(path.read_bytes())}

def prepare():
    manifest={'version':1,'shards':SHARDS,'full':[],'smoke':[],'source':{}}
    for lang in ('de','ru'):
        src=ROOT/f'tasks-{lang}.json'; rows=load_tasks(src,lang)
        manifest['source'][lang]={'sha256':sha(src.read_bytes()),'count':len(rows)}
        n=len(rows)
        for i in range(SHARDS):
            name=f'{lang}-{i+1:02d}';part=rows[(i*n)//SHARDS:((i+1)*n)//SHARDS]
            manifest['full'].append(dict(name=name,lang=lang,**export(part,lang,ROOT/'tasks'/f'{name}.json')))
        # Ten spread across entire dataset, unique independent of sort/length distribution.
        indices=[i*(n-1)//9 for i in range(10)]; selected=[rows[i] for i in indices]
        manifest['smoke'].append(dict(name=f'{lang}-smoke',lang=lang,**export(selected,lang,ROOT/'tasks'/f'{lang}-smoke.json')))
    (ROOT/'task-manifest.json').write_text(compact(manifest))
    print('prepared',[(x['name'],x['count']) for x in manifest['full']+manifest['smoke']])

def validate_manifest(manifest):
    assert manifest['version']==1 and manifest['shards']==SHARDS
    jobs=manifest['full']+manifest['smoke']
    assert len(jobs)==10 and len({j['name'] for j in jobs})==10
    for j in jobs:
        assert re.fullmatch(r'(de|ru)-(0[1-4]|smoke)',j['name']) and j['lang'] in ('de','ru')
        assert j['lang']==j['name'][:2] and j['path']==f'tasks/{j["name"]}.json'
        p=ROOT/j['path']; assert p.is_file() and sha(p.read_bytes())==j['sha256']
        assert len(load_tasks(p,j['lang']))==j['count']
    for lang in ('de','ru'):
        full=[r for j in manifest['full'] if j['lang']==lang for r in load_tasks(ROOT/j['path'],lang)]
        formatted=compact(full if lang=='de' else {'tasks':full}).encode()
        assert sha(formatted)==manifest['source'][lang]['sha256'] and len(full)==manifest['source'][lang]['count']
        assert len({r['key' if lang=='de' else 'task'] for r in full})==len(full)
        smoke=[r for j in manifest['smoke'] if j['lang']==lang for r in load_tasks(ROOT/j['path'],lang)]
        assert smoke==[full[i*(len(full)-1)//9] for i in range(10)]
    return True

def builder_digest():
    return sha(compact({name:sha((ROOT/name).read_bytes()) for name in BUILDER_FILES}).encode())

def request_matrix():
    request=json.loads((ROOT/'run-request.json').read_text()); manifest=json.loads((ROOT/'task-manifest.json').read_text());validate_manifest(manifest)
    assert re.fullmatch(r'wt080-[a-z0-9-]{1,32}',request['build'])
    phase=request['phase']; assert phase in ('smoke','full')
    assert request['manifest_sha256']==sha((ROOT/'task-manifest.json').read_bytes())
    assert request['builder_sha256']==builder_digest()
    if phase=='full':
        proof=json.loads((ROOT/'smoke-approval.json').read_text())
        assert proof['manifest_sha256']==request['manifest_sha256']
        assert proof['build']==request['build'] and proof['builder_sha256']==request['builder_sha256']
        assert len(proof['reports'])==2 and {p['job'] for p in proof['reports']}=={'de-smoke','ru-smoke'}
        for p in proof['reports']:
            assert re.fullmatch(r'[0-9a-f]{40}',p['commit']) and re.fullmatch(r'[0-9a-f]{64}',p['report_sha256'])
            assert p['generator_exit']==0 and p['technical_complete']==10 and p['task_sha256']==next(j['sha256'] for j in manifest['smoke'] if j['name']==p['job'])
    return {'include':[dict(j,build=request['build'],phase=phase,builder_sha256=request['builder_sha256'],manifest_sha256=request['manifest_sha256']) for j in manifest[phase]]}

if __name__=='__main__':
    if sys.argv[1:] == ['prepare']: prepare()
    elif sys.argv[1:] == ['matrix']: print(compact(request_matrix()),end='')
    else: raise SystemExit('usage: plan.py prepare|matrix')
