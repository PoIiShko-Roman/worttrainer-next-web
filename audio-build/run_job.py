"""Second-pass bounded single-sex generation. Do not credit another sex as filling target."""
from pathlib import Path
import json,os,subprocess,sys
from plan import ROOT,load_tasks,sha,request_matrix,compact
from pack import rows,pack

def main():
 job=json.loads(os.environ['JOB_JSON']);assert sum(j==job for j in request_matrix()['include'])==1
 dest=Path(os.environ['JOB_DIR']).resolve();dest.mkdir(parents=True,exist_ok=True);runtime=Path(os.environ['WORTTRAINER_AUDIO_RUNTIME']).resolve();inputs=ROOT/job['path'];assert sha(inputs.read_bytes())==job['sha256'];job['taskfile']=str(inputs);(dest/'job.json').write_text(json.dumps(job));raw=dest/'raw';result=dest/'result';lang=job['lang'];gender=job['gender'];codes=[]
 if lang=='de':
  primary='M1' if gender=='male' else 'F2';stages=[(primary,1234,4,raw),(('M4' if gender=='male' else 'F2'),100000,1,raw/'M4'),(primary,200000,1,raw/'F2')];source=load_tasks(inputs,'de')
  for i,(voice,seed,batch,folder) in enumerate(stages):
   good={r['key'] for p in (raw,raw/'M4',raw/'F2') for r in rows(p/'assets.jsonl') if r.get('asr_status') in ('exact-screen','numeral-equivalent-screen')}
   pending=[r for r in source if r['key'] not in good]
   if not pending:break
   taskfile=dest/f'tasks-attempt-{i}.json';taskfile.write_text(compact(pending));cmd=[sys.executable,str(ROOT/'generate_de.py'),'--tasks',str(taskfile),'--voice',voice,'--start','0','--limit',str(len(pending)),'--batch',str(batch),'--threads','2','--codec','opus','--asr','--seed',str(seed),'--run-suffix',f'pass2-{i}','--out',str(folder)];codes.append({'stage':i,'code':subprocess.run(cmd).returncode})
 else:
  voice='M4' if gender=='male' else 'F2';cmd=[sys.executable,str(ROOT/'batch_ru.py'),'bulk','--runtime',str(runtime),'--plan',str(inputs),'--output',str(raw),'--benchmark-stats',str(ROOT/'ru-benchmark-stats.json'),'--voices',voice,'--batch','4','--threads','2','--shards','1','--shard-index','0','--individual-screen','--retry','--repeat-screen'];codes.append({'stage':'primary','code':subprocess.run(cmd).returncode})
 assert raw.exists();report=pack(job,raw,result);report['target_gender']=gender;report['generator_attempt_exit_codes']=codes;report['generator_exit']=next((x['code'] for x in codes if x['code']),0)
 for r in rows(result/'records.jsonl'):
  v=r['voice'].removeprefix('supertonic3-');assert ('female' if v.startswith('F') else 'male')==gender
 (result/'report.json').write_text(compact(report));(result/'generator-exit.txt').write_text(str(report['generator_exit'])+'\n');print('validated',report['technical_complete'],'of',report['task_count'],'screened',report['machine_screened'],'target',gender,flush=True)
if __name__=='__main__':main()
