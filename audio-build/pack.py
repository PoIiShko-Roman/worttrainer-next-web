"""Validate complete shard ledger and pack independent Ogg clips for durable Git storage.
Accept machine-screened status only. Retain all review clips separately from public site.
"""
from pathlib import Path
import hashlib, json, os, re, sys, subprocess
from collections import defaultdict
from plan import load_tasks, sha, compact
REV='3cadd1ee6394adea1bd021217a0e650ede09a323'
MAX_PACK=8*1024*1024

def contained(root,rel):
    raw=root/rel; p=raw.resolve(); assert p.is_relative_to(root.resolve()) and p.is_file() and not raw.is_symlink(); return p

def rows(path):
    if path.exists(): return [json.loads(l) for l in path.read_text().splitlines() if l.strip()]
    return []

def pack(job, raw, target, verify_decode=True):
    raw=Path(raw).resolve(); target=Path(target).resolve(); target.mkdir(parents=True,exist_ok=True)
    assert not list(target.iterdir()), 'refusing nonempty destination'
    lang=job['lang']; de=lang=='de'; key_name='key' if de else 'task'
    tasks=load_tasks(Path(job['taskfile']),lang); expected={r[key_name]:r for r in tasks}; assert len(expected)==job['count']
    assert sha(Path(job['taskfile']).read_bytes())==job['sha256']
    if de:
        raw_rows=[];errors=[]
        for folder in (raw,raw/'M4',raw/'F2'):
            for row in rows(folder/'assets.jsonl'):
                row['_path']=str((folder/'audio'/row['file']).relative_to(raw));raw_rows.append(row)
            errors.extend(rows(folder/'failed.jsonl'))
    else:
        raw_rows=[r for v in ('F2','M4') for r in rows(raw/f'{v}.jsonl')]; errors=[]
    for r in errors: assert r[key_name] in expected
    validated=[]; failures=[]; attempts=defaultdict(set); seen_files=set(); has_audio=set(); accepted=set()
    pack_num=0; buf=bytearray()
    def flush():
        nonlocal pack_num,buf
        if buf:
            (target/f'pack-{pack_num:03d}.bin').write_bytes(buf); pack_num+=1; buf=bytearray()
    for r in raw_rows:
        k=r[key_name]; assert k in expected; e=expected[k]
        text=r['spoken'] if de else r['text']; assert text==e['text']
        ids=r['card_ids'] if de else r['cards']; exp_ids=[c['id'] for c in e['cards']] if de else e['cards']; assert sorted(ids)==sorted(exp_ids)
        voice=r['voice']; attempt=str(r.get('attempt',r.get('seed','primary'))); assert (voice,attempt) not in attempts[k]; attempts[k].add((voice,attempt))
        if 'error' in r:
            failures.append({'key':k,'voice':voice,'attempt':attempt,'status':'technical-error','error':str(r['error'])[:300]}); continue
        assert r['model_revision']==REV
        assert voice in (('supertonic3-M1','supertonic3-F2','supertonic3-M4') if de else ('F2','M4'))
        relative=r['_path'] if de else r['path']; path=contained(raw,relative); assert path not in seen_files; seen_files.add(path)
        data=path.read_bytes(); actual=sha(data); assert actual==r['sha256'] and len(data)==r['bytes'] and data[:4]==b'OggS'
        assert 0<len(data)<=1_000_000
        duration=float(r['duration_seconds'] if de else r['seconds']); assert .1<duration<30
        if verify_decode: subprocess.run(['ffmpeg','-nostdin','-v','error','-xerror','-i',str(path),'-f','null','-'],check=True,capture_output=True)
        screening=r.get('asr_status') if de else r.get('status'); status='machine-screened' if screening in ('exact-screen','numeral-equivalent-screen','machine-screened') else 'review'
        if status=='machine-screened':accepted.add(k)
        has_audio.add(k)
        if len(buf)+len(data)>MAX_PACK:flush()
        validated.append({'key':k,'text':text,'card_ids':ids,'voice':voice,'attempt':attempt,'status':status,'asr':r.get('asr'), 'stress_audit':e.get('stress_audit',[]),'spoken_overrides':e.get('spoken_overrides',{}),'catalog_spoken':e.get('catalog_spoken',{}),'duration_seconds':duration,'bytes':len(data),'sha256':actual,'pack':f'pack-{pack_num:03d}.bin','offset':len(buf),'mime':'audio/ogg','model_revision':REV,'source':'https://huggingface.co/Supertone/supertonic-3/tree/'+REV,'license_url':'https://huggingface.co/Supertone/supertonic-3/blob/'+REV+'/LICENSE'})
        buf.extend(data)
    flush()
    technical_missing=sorted(set(expected)-has_audio)
    # Missing entries are explicit, even when generator exit status is zero.
    raw_errors={r[key_name] for r in errors}
    for k in technical_missing:
        if k not in raw_errors and not attempts[k]: failures.append({'key':k,'status':'missing-ledger'})
    report={'schema':1,'job':job['name'],'lang':lang,'build':job['build'],'phase':job['phase'],'task_sha256':job['sha256'],'builder_sha256':job['builder_sha256'],'manifest_sha256':job['manifest_sha256'],'task_count':len(tasks),'technical_complete':len(has_audio),'machine_screened':len(accepted),'review_only':len(has_audio-accepted),'technical_missing':technical_missing,'review_keys':sorted(has_audio-accepted),'clips':len(validated),'pack_files':[{'file':p.name,'bytes':p.stat().st_size,'sha256':sha(p.read_bytes())} for p in sorted(target.glob('pack-*.bin'))],'failures':failures,'generator_errors':errors,'disclaimer':'ASR consistency is not a pronunciation or stress audit. Review clips are never automatically released.'}
    (target/'records.jsonl').write_text(''.join(compact(r) for r in validated)); (target/'report.json').write_text(compact(report)); return report

if __name__=='__main__':
    if len(sys.argv)!=4:raise SystemExit('usage: pack.py job.json raw-dir result-dir')
    report=pack(json.loads(Path(sys.argv[1]).read_text()),sys.argv[2],sys.argv[3]); print(json.dumps({k:v for k,v in report.items() if k not in ['failures','generator_errors','review_keys','technical_missing','pack_files']},ensure_ascii=False))
