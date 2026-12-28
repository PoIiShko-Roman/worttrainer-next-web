"""Pack full immutable alternate render ledger; quarantine review-only rows."""
import pathlib,json,hashlib,sys
H=pathlib.Path(__file__).parent;raw=pathlib.Path(sys.argv[1]);out=pathlib.Path(sys.argv[2]);tasks=pathlib.Path(sys.argv[3]);job=sys.argv[4];out.mkdir(parents=True,exist_ok=True);assert not list(out.iterdir())
sha=lambda x:hashlib.sha256(x).hexdigest();src=tasks.read_bytes();rows=[json.loads(l) for l in (raw/'records.jsonl').read_text().splitlines()];v=json.loads(src);ts=v if isinstance(v,list) else v['tasks'];exp={t.get('key',t.get('task')):t for t in ts};assert len(exp)==len(ts)==len(rows)
assert {r['key'] for r in rows}==set(exp)
buf=bytearray();n=0;packed=[];packs=[]
def flush():
 global buf,n
 if not buf:return
 p=out/f'pack-{n:03}.bin';p.write_bytes(buf);packs.append({'file':p.name,'bytes':len(buf),'sha256':sha(buf)});buf=bytearray();n+=1
for r in rows:
 t=exp[r['key']];assert r['task_sha256']==sha(src) and r['text']==t['text'];assert r['card_ids']==[c['id'] if isinstance(c,dict) else c for c in t['cards']]
 p=raw/'audio'/r['file'];b=p.read_bytes();assert b.startswith(b'OggS') and len(b)==r['bytes'] and sha(b)==r['sha256'] and len(b)<=1_000_000
 if len(buf)+len(b)>8*1024*1024:flush()
 packed.append({**r,'pack':f'pack-{n:03}.bin','offset':len(buf)});buf.extend(b)
flush()
(out/'records.jsonl').write_text(''.join(json.dumps(r,ensure_ascii=False,separators=(',',':'))+'\n' for r in packed))
report={'schema':1,'job':job,'task_sha256':sha(src),'tasks':len(ts),'screened':sum(r['status']!='review' for r in rows),'review':sum(r['status']=='review' for r in rows),'records_sha256':sha((out/'records.jsonl').read_bytes()),'packs':packs}
(out/'report.json').write_text(json.dumps(report,indent=2));print(json.dumps(report,indent=2))
