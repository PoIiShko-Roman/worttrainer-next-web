"""Resumable Russian synthesis of *safe* eligible spoken strings.
Each clip retains exact catalog reference, generated utterance, voice, ASR status, hash.
No per-card external API or paid inference. Supertonic3 pinned established runtime only.
"""
import argparse, json, os, sys, pathlib, hashlib, subprocess, re, unicodedata, time, collections, math
import numpy as np
SOURCE_ROOT=pathlib.Path(__file__).resolve().parent
ROOT=SOURCE_ROOT
RUNTIME=SOURCE_ROOT.parent/'audio-de/runtime'
PLAN=SOURCE_ROOT/'plan.json'
MODEL_REV='3cadd1ee6394adea1bd021217a0e650ede09a323'
CODEC='opus32'
def sha(b):return hashlib.sha256(b).hexdigest()
def norm(t,fold_yo=False):
    x=unicodedata.normalize('NFC',t.casefold()).replace('\u0301','')
    x=' '.join(re.findall(r'[а-яё0-9]+',x))
    if fold_yo:
        x=x.replace('ё','е')
        # Known ASR formatting of spoken ordinal date and one-time expression.
        x=re.sub(r'\b1 января\b','первое января',x)
        x=re.sub(r'\b31 декабря\b','тридцать первое декабря',x)
        x=re.sub(r'\b1 раз\b','один раз',x)
    return x
def setup(threads=3,need_asr=True):
    sys.path[:0]=[str(RUNTIME/'pyportable'),str(RUNTIME/'supertonic')]
    import helper,onnxruntime as ort
    onnx=str(RUNTIME/'supertonic/onnx')
    opts=ort.SessionOptions();opts.intra_op_num_threads=threads;opts.inter_op_num_threads=1
    model=helper.TextToSpeech(helper.load_cfgs(onnx),helper.load_text_processor(onnx),*helper.load_onnx_all(onnx,opts,['CPUExecutionProvider']))
    rec=None
    if need_asr:
        import sherpa_onnx
        rec=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=str(RUNTIME/'asr/base-encoder.int8.onnx'),decoder=str(RUNTIME/'asr/base-decoder.int8.onnx'),tokens=str(RUNTIME/'asr/base-tokens.txt'),language='ru',task='transcribe',num_threads=1,debug=False)
    return model,helper,rec
def decode_pcm(path,sr):
    return np.frombuffer(subprocess.check_output(['ffmpeg','-nostdin','-v','error','-i',str(path),'-f','f32le','-ac','1','-ar',str(sr),'-']),dtype='<f4').copy()
def asr(rec,pcm,text):
    if rec is None:return {'asr':None,'asr_exact':None,'asr_relaxed':None}
    stream=rec.create_stream();stream.accept_waveform(16000,pcm);rec.decode_stream(stream)
    txt=stream.result.text.strip()
    return {'asr':txt,'asr_exact':norm(txt)==norm(text),'asr_relaxed':norm(txt,True)==norm(text,True)}
def encode(a,sr,p):
    assert np.isfinite(a).all() and len(a)>sr*.15 and np.max(np.abs(a))>.01,(len(a),sr)
    peak=np.max(np.abs(a));a=a*min(1.0,0.79/peak)
    pad=np.zeros(round(sr*.2),np.float32);arr=np.concatenate((pad,a,pad))
    pcm=(np.clip(arr,-1,1)*32767).astype('<i2').tobytes()
    p.parent.mkdir(parents=True,exist_ok=True)
    t=p.with_suffix('.tmp.ogg')
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','s16le','-ar',str(sr),'-ac','1','-i','pipe:0','-c:a','libopus','-b:a','32k','-f','ogg',str(t)],input=pcm,check=True)
    decoded=decode_pcm(t,16000)
    assert np.isfinite(decoded).all() and len(decoded)>16000*.15 and np.max(np.abs(decoded))>.005
    assert abs(len(decoded)/16000-len(arr)/sr)<.08
    t.replace(p)
    return decoded,{'seconds':len(decoded)/16000,'bytes':p.stat().st_size,'sha256':sha(p.read_bytes()),'peak':float(peak),'tail_rms':float(np.sqrt(np.mean(a[-min(len(a),round(sr*.02)):]**2)))}
def render(model,helper,rec,texts,voice,paths,seed=1234,speed=1.05,repeat_screen=False):
    style=helper.load_voice_style([str(RUNTIME/f'supertonic/voice_styles/{voice}.json')]*len(texts))
    start=time.monotonic();np.random.seed(seed)
    # Match the previously auditioned settings. The helper adds terminal punctuation where absent.
    # Retain exactly one model vocoder frame beyond the predicted per-utterance duration.
    # This corresponds to the full length returned by the singleton call; not a hard phonetic trim.
    def punct(t):return t if t.endswith(('.', '!', '?')) else t+'.'
    if len(texts)==1:a,ds=model(punct(texts[0]),'ru',style,12,speed)
    else:a,ds=model.batch([punct(t) for t in texts],['ru']*len(texts),style,12,speed)
    infer=time.monotonic()-start
    sr=model.sample_rate;chunk=model.base_chunk_size*model.chunk_compress_factor
    out=[]
    for i,(t,p,d) in enumerate(zip(texts,paths,ds)):
        samples=int(math.ceil(float(d)*sr/chunk))*chunk
        wave=a[i,:samples] if len(texts)>1 else a[i]
        assert len(wave)<=a.shape[1] and abs(len(wave)/sr-float(d))<.2
        decode,meta=encode(wave,sr,p)
        item={'text':t,'voice':voice,'path':str(p.relative_to(ROOT)),'model_revision':MODEL_REV,'codec':CODEC,'seed':seed,'steps':12,'speed':speed,'raw_seconds':len(wave)/sr,'predicted_seconds':float(d),'synthesis_seconds':infer/len(texts),**meta,**asr(rec,decode,t)}
        if repeat_screen and not item['asr_relaxed'] and len(decode)<=6*16000:
            repeated=np.concatenate([decode,np.zeros(4000,dtype=np.float32),decode])
            extra=asr(rec,repeated,t); expected=norm(t,True); observed=norm(extra['asr'],True)
            match=observed==expected or observed==expected+' '+expected
            item['asr_repeated_text']=extra['asr'];item['asr_repeated_match']=match;item['asr_repeated_protocol']='same decoded PCM twice with 250ms silence, no expected text prompt'
        out.append(item)
    return out, time.monotonic()-start
def benchmark(a,model,helper,rec):
    # Benchmark source is independent of the full task plan.
    reference=json.loads(a.reference.read_text())
    texts=list(dict.fromkeys(c['spokenRu'] for c in reference['cards']))
    extras=['билет','вы поели','я плачу','я плачу́','я пла́чу','он стоит','он стои́т','он сто́ит денег','мука́','хло́пок','духи́','уже́','у́же','дома́','учителя́','резать','замо́к на двери, за́мок как здание','Новый год, первое января','канун Нового года, тридцать первое декабря']
    texts=list(dict.fromkeys(texts+extras))
    # All source/known risk cases are retained for report; only safe test results count toward gate.
    from prepare_ru import risk
    outpath=ROOT/'benchmark';outpath.mkdir(exist_ok=True)
    rows=[]
    for voice in a.voices:
        for i in range(0,len(texts),a.batch):
            group=texts[i:i+a.batch]; paths=[outpath/f'{voice}_{i+j:03d}.ogg' for j in range(len(group))]
            try:
                result,elapsed=render(model,helper,rec,group,voice,paths)
            except Exception as e:
                print('BENCH ERROR',voice,group,repr(e),flush=True)
                result=[]
                for j,t in enumerate(group):
                    try:r,_=render(model,helper,rec,[t],voice,[paths[j]]);result+=r
                    except Exception as e2:result.append({'text':t,'voice':voice,'error':str(e2),'asr_exact':False,'asr_relaxed':False})
            for r in result:
                r['risks']=risk(r['text'])
                rows.append(r);print('BENCH',json.dumps(r,ensure_ascii=False),flush=True)
            (outpath/'report.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2))
    stats={}
    for voice in a.voices:
        rs=[x for x in rows if x['voice']==voice]; safe=[x for x in rs if not x['risks']]
        stats[voice]={'all':len(rs),'exact':sum(x.get('asr_exact') is True for x in rs),'relaxed':sum(x.get('asr_relaxed') is True for x in rs),'safe':len(safe),'safe_exact':sum(x.get('asr_exact') is True for x in safe),'safe_relaxed':sum(x.get('asr_relaxed') is True for x in safe),'synthesis_seconds_mean':sum(x.get('synthesis_seconds',0) for x in rs)/max(1,len(rs)),'errors':sum('error' in x for x in rs)}
    (outpath/'stats.json').write_text(json.dumps(stats,ensure_ascii=False,indent=2)); print(stats,flush=True)
def valid_done(path,rows):
    # Reuse only exact hash-verified completed clips; never mistake interrupted output for completion.
    result=set()
    for r in rows:
        try:
            p=ROOT/r['path']; good=p.exists() and sha(p.read_bytes())==r['sha256']
            if good:result.add((r['task'],r.get('attempt','initial')))
        except (KeyError,ValueError,OSError):pass
    return result
def load_jsonl(p):
    rows=[]
    if p.exists():
        for l in p.read_text().splitlines():
            try:rows.append(json.loads(l))
            except json.JSONDecodeError:pass # partial last record after interrupted job
    return rows
def bulk(a,model,helper,rec):
    plan=json.loads(PLAN.read_text())
    stats=json.loads(a.benchmark_stats.read_text())
    voices=a.voices
    # A model-wide stricter gate is default; when the user has authorized this model,
    # use a less global criterion only if EACH retained clip independently passes lexical screen.
    for voice in voices:
        ss=stats[voice]
        if ss['errors'] or ss['safe_relaxed']<ss['safe']*(.60 if a.individual_screen else .90):
            raise RuntimeError(f'benchmark gate failed for {voice}: {ss}')
    if not 0<=a.shard_index<a.shards:raise ValueError('bad shard index')
    selected=[t for i,t in enumerate(plan['tasks']) if i%a.shards==a.shard_index]
    selected=selected[a.start:]
    if a.limit:selected=selected[:a.limit]
    results={v:valid_done(ROOT/f'{v}.jsonl',load_jsonl(ROOT/f'{v}.jsonl')) for v in voices}
    passed={r['task'] for v in voices for r in load_jsonl(ROOT/f'{v}.jsonl') if r.get('status')=='machine-screened' and (r.get('task'),r.get('attempt','initial')) in results[v]}
    tasks=[t for t in selected if t['task'] not in passed]
    ROOT.mkdir(parents=True,exist_ok=True)
    (ROOT/'run.json').write_text(json.dumps({'plan_sha256':sha(PLAN.read_bytes()),'model_revision':MODEL_REV,'voices':voices,'shards':a.shards,'shard_index':a.shard_index,'start':a.start,'limit':a.limit,'selected':len(selected),'batch':a.batch,'threads':a.threads,'individual_screen':a.individual_screen,'retry':a.retry,'repeat_screen':a.repeat_screen},indent=2))
    start=time.monotonic();processed=0;good=0
    # One main voice, alternate for rejects only. Never count the displayed target or transcript
    # as a successful match until the independently decoded clip is consistent.
    stages=[(v,'initial',1234,1.05,a.batch) for v in voices]
    if a.retry:
        stages.extend((v,'retry',4321,1.0,1) for v in voices)
    for voice,attempt,seed,speed,group_size in stages:
        logfile=ROOT/f'{voice}.jsonl'
        pending=[t for t in tasks if t['task'] not in passed and (t['task'],attempt) not in results[voice]]
        with logfile.open('a') as f:
            for i in range(0,len(pending),group_size):
                group=pending[i:i+group_size]
                paths=[ROOT/'clips'/voice/(t['task']+('' if attempt=='initial' else '-retry')+'.ogg') for t in group]
                try:
                    rows,elapsed=render(model,helper,rec,[t['text'] for t in group],voice,paths,seed=seed,speed=speed,repeat_screen=a.repeat_screen)
                except Exception as e:
                    print('BATCH ERROR',repr(e),flush=True)
                    rows=[]
                    for t,p in zip(group,paths):
                        try:r,_=render(model,helper,rec,[t['text']],voice,[p],seed=seed,speed=speed,repeat_screen=a.repeat_screen);rows+=r
                        except Exception as e2:rows.append({'text':t['text'],'voice':voice,'error':str(e2),'asr_relaxed':False})
                for t,r in zip(group,rows):
                    assert t['text']==r['text']
                    r['task']=t['task'];r['attempt']=attempt;r['cards']=t['cards'];r['stress_audit']=t.get('stress_audit',[]);r['status']='machine-screened' if r.get('asr_relaxed') or r.get('asr_repeated_match') else 'review'
                    f.write(json.dumps(r,ensure_ascii=False,separators=(',',':'))+'\n');f.flush();os.fsync(f.fileno())
                    processed+=1;good+=int(r['status']=='machine-screened')
                    if r['status']=='machine-screened':passed.add(t['task'])
                print(f'PROGRESS {voice} attempts={processed} accepted={len(passed&{t["task"] for t in selected})}/{len(selected)} seconds={time.monotonic()-start:.1f}',flush=True)
    summary={'selected':len(selected),'accepted':len(passed&{t['task'] for t in selected}),'attempts_this_run':processed,'seconds':time.monotonic()-start,'unaccepted':[t['task'] for t in selected if t['task'] not in passed]}
    (ROOT/'result.json').write_text(json.dumps(summary,ensure_ascii=False,indent=2)+'\n')
    print(summary,flush=True)
if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('mode',choices=['benchmark','bulk'])
    p.add_argument('--voices',nargs='+',choices=['F2','M4'],default=['F2','M4'])
    p.add_argument('--batch',type=int,default=4);p.add_argument('--threads',type=int,default=2)
    p.add_argument('--limit',type=int,default=0);p.add_argument('--start',type=int,default=0)
    p.add_argument('--shards',type=int,default=1);p.add_argument('--shard-index',type=int,default=0)
    p.add_argument('--runtime',type=pathlib.Path,default=RUNTIME)
    p.add_argument('--plan',type=pathlib.Path,default=PLAN)
    p.add_argument('--output',type=pathlib.Path,default=ROOT)
    p.add_argument('--reference',type=pathlib.Path,default=SOURCE_ROOT.parent/'audio-de/research/worttrainer-audio/benchmark-plan.json')
    p.add_argument('--benchmark-stats',type=pathlib.Path,default=SOURCE_ROOT/'benchmark/stats.json')
    p.add_argument('--individual-screen',action='store_true',help='Accept only per-clip ASR matches; permit model benchmark below 90 percent but >=60 percent. Quarantine the others.')
    p.add_argument('--retry',action='store_true',help='Retry unresolved clips individually with seed 4321 and speed 1.0 after both approved voices.')
    p.add_argument('--repeat-screen',action='store_true',help='On lexical ASR disagreement for clips <=6s, recheck two unmodified PCM copies separated by 250ms. Accept exact transcript of one or both copies only; playback bytes unchanged.')
    a=p.parse_args()
    ROOT=a.output.resolve();RUNTIME=a.runtime.resolve();PLAN=a.plan.resolve()
    if a.batch<1 or a.threads<1 or a.start<0 or a.limit<0:raise ValueError('invalid numeric argument')
    m,h,r=setup(a.threads,True)
    if a.mode=='benchmark': benchmark(a,m,h,r)
    else:bulk(a,m,h,r)
