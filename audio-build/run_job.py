"""Run one bounded shard and leave a self-checking durable result. No Git writes."""
from pathlib import Path
import json,os,subprocess,sys
from plan import ROOT,load_tasks,sha,request_matrix,compact

def main():
    job=json.loads(os.environ['JOB_JSON']); matching=[j for j in request_matrix()['include'] if j==job]
    assert len(matching)==1
    dest=Path(os.environ['JOB_DIR']).resolve(); dest.mkdir(parents=True,exist_ok=True)
    runtime=Path(os.environ['WORTTRAINER_AUDIO_RUNTIME']).resolve(); inputs=(ROOT/job['path']).resolve(); assert sha(inputs.read_bytes())==job['sha256']
    raw=dest/'raw'; result=dest/'result'; lang=job['lang']
    job['taskfile']=str(inputs); (dest/'job.json').write_text(json.dumps(job))
    if lang=='de':
        cmd=[sys.executable,str(ROOT/'generate_de.py'),'--tasks',str(inputs),'--voice','M1','--start','0','--limit',str(job['count']),'--batch','4','--threads','2','--codec','opus','--asr','--out',str(raw)]
    else:
        cmd=[sys.executable,str(ROOT/'batch_ru.py'),'bulk','--runtime',str(runtime),'--plan',str(inputs),'--output',str(raw),'--benchmark-stats',str(ROOT/'ru-benchmark-stats.json'),'--voices','F2','M4','--batch','4','--threads','2','--shards','1','--shard-index','0','--individual-screen','--retry','--repeat-screen']
    # Partial, decodable results survive ordinary generator failure. Timeout may still terminate job,
    # so a CI caller should set a time budget and check every shard receipt.
    code=subprocess.run(cmd).returncode
    exit_codes=[{'stage':'primary','code':code}]
    if lang=='de' and raw.exists():
        from pack import rows
        source=load_tasks(inputs,'de')
        for voice in ('M4','F2'):
            good={r['key'] for p in (raw,raw/'M4',raw/'F2') for r in rows(p/'assets.jsonl') if r.get('asr_status') in ('exact-screen','numeral-equivalent-screen')}
            pending=[r for r in source if r['key'] not in good]
            if not pending:break
            taskfile=dest/f'tasks-retry-{voice}.json';taskfile.write_text(compact(pending))
            retry=[sys.executable,str(ROOT/'generate_de.py'),'--tasks',str(taskfile),'--voice',voice,'--start','0','--limit',str(len(pending)),'--batch','1','--threads','2','--codec','opus','--asr','--out',str(raw/voice)]
            retry_code=subprocess.run(retry).returncode
            exit_codes.append({'stage':voice,'code':retry_code})
            code=code or retry_code
    if not raw.exists():raise RuntimeError('generator produced no raw directory')
    from pack import pack
    report=pack(job,raw,result); report['generator_exit']=code;report['generator_attempt_exit_codes']=exit_codes; (result/'report.json').write_text(compact(report)); (result/'generator-exit.txt').write_text(str(code)+'\n')
    print('validated',report['technical_complete'],'of',report['task_count'],'screened',report['machine_screened'],flush=True)

if __name__=='__main__':main()
