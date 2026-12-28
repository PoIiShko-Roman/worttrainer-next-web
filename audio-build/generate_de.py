"""Resume-safe German TTS batches for WortTrainer 0.8.0. No external inference.
Only full spoken strings from checked workbook, M1 approved original settings. Each output
contains card IDs, text, waveform checks, size, hash, and independent ASR where requested.
A failed ASR screen stays quarantined until reviewed/re-rendered, never labelled accepted.
"""
import argparse,pathlib,sys,time,json,subprocess,re,unicodedata,hashlib,math,os,concurrent.futures as cf
R=pathlib.Path(__file__).parent; rt=pathlib.Path(os.environ.get('WORTTRAINER_AUDIO_RUNTIME', R/'runtime')); sys.path[:0]=[str(rt/'pyportable'),str(rt/'supertonic')]; import numpy as np
import helper,onnxruntime as ort
P=argparse.ArgumentParser();P.add_argument('--tasks',default=str(R/'de_tasks.json'));P.add_argument('--voice',choices=['M1','F2','M4'],default='M1');P.add_argument('--start',type=int,default=0);P.add_argument('--limit',type=int,default=500);P.add_argument('--batch',type=int,default=4);P.add_argument('--threads',type=int,default=2);P.add_argument('--encode-workers',type=int,default=2);P.add_argument('--codec',choices=['opus','mp3'],default='opus');P.add_argument('--asr',action='store_true');P.add_argument('--out',required=True);P.add_argument('--seed',type=int,default=1234);P.add_argument('--run-suffix',default='');p=P.parse_args();O=pathlib.Path(p.out);O.mkdir(parents=True,exist_ok=True); A=O/'audio';A.mkdir(exist_ok=True)
M=O/'assets.jsonl';FAIL=O/'failed.jsonl'; status={r['key']:r for r in map(json.loads,M.read_text().splitlines())} if M.exists() else {}
# checkpoint status only after encoded file and complete decoded waveform are verified.
for row in status.values():
 f=A/row['file'];assert f.exists() and hashlib.sha256(f.read_bytes()).hexdigest()==row['sha256'],row['key']
opts=ort.SessionOptions();opts.intra_op_num_threads=p.threads;opts.inter_op_num_threads=1
onnx=str(rt/'supertonic/onnx');model=helper.TextToSpeech(helper.load_cfgs(onnx),helper.load_text_processor(onnx),*helper.load_onnx_all(onnx,opts,['CPUExecutionProvider']))
voice=str(rt/f'supertonic/voice_styles/{p.voice}.json');style={n:helper.load_voice_style([voice]*n) for n in range(1,p.batch+1)};sr=model.sample_rate;chunk=model.base_chunk_size*model.chunk_compress_factor
# Preserve exact text, only punctuation handling delegated to official model. No text rewrite.
def norm(text):
 return ' '.join(re.sub(r'[^\w\s]','',unicodedata.normalize('NFC',text.casefold())).split())
def fhash(b):return hashlib.sha256(b).hexdigest()
def asr_model():
 import sherpa_onnx
 return sherpa_onnx.OfflineRecognizer.from_whisper(encoder=str(rt/'asr/base-encoder.int8.onnx'),decoder=str(rt/'asr/base-decoder.int8.onnx'),tokens=str(rt/'asr/base-tokens.txt'),language='de',task='transcribe',num_threads=1,debug=False)
rec=asr_model() if p.asr else None

def encode(item,raw,dur,batch_seconds,seed):
 # A batched vocoder returns padded samples to the maximal latent length. Slice only
 # the duration-derived full latent chunks a standalone inference would produce.
 n=int((float(dur)*sr+chunk-1)/chunk)*chunk
 if n<=0 or n>len(raw): raise RuntimeError(f'invalid crop {n} of {len(raw)}')
 a=raw[:n]; assert .15 < len(a)/sr < 25 and np.max(np.abs(a))>.01 and np.isfinite(a).all();peak=float(np.max(np.abs(a)));a=a*min(1.0,0.79/peak);pad=np.zeros(round(sr*.2),np.float32);arr=np.concatenate((pad,a,pad)).astype('<f4');
 key=item['key']; fn=hashlib.sha256((p.voice+'\0'+key+'\0'+p.run_suffix).encode()).hexdigest()[:32]+'.'+p.codec; fp=A/fn; tmp=A/(fn+'.tmp.'+p.codec)
 enc,rate=('libopus','32k') if p.codec=='opus' else ('libmp3lame','64k');subprocess.run(['ffmpeg','-hide_banner','-v','error','-y','-threads','1','-f','f32le','-ar',str(sr),'-ac','1','-i','pipe:0','-fflags','+bitexact','-flags:a','+bitexact','-c:a',enc,'-b:a',rate]+(['-vbr','on','-application','voip'] if p.codec=='opus' else [])+[str(tmp)],input=arr.tobytes(),check=True)
 # Decode each encoded clip, not just container metadata. ASR consumes these exact bytes.
 dec=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-threads','1','-i',str(tmp),'-f','f32le','-ac','1','-ar','16000','-']),dtype='<f4').copy(); assert np.isfinite(dec).all() and len(dec)>16000*.4 and np.max(np.abs(dec))>.005
 assert abs(len(dec)/16000-len(arr)/sr)<.11,(item['text'],len(dec)/16000,len(arr)/sr)
 os.replace(tmp,fp)
 return dict(key=key,spoken=item['text'],voice='supertonic3-'+p.voice,speaker_gender='female' if p.voice.startswith('F') else 'male',model='Supertone/supertonic-3',model_revision='3cadd1ee6394adea1bd021217a0e650ede09a323',language='de',seed=seed,steps=12,speed=1.05,card_ids=[c['id'] for c in item['cards']],cards=item['cards'],file=fn,bytes=fp.stat().st_size,sha256=fhash(fp.read_bytes()),duration_seconds=len(dec)/16000,predicted_seconds=float(dur),peak_before_normalization=peak,render_seconds=batch_seconds,codec=p.codec,mime='audio/ogg' if p.codec=='opus' else 'audio/mpeg',license='BigScience OpenRAIL-M model terms; synthetic recording, no third-party cloned voice',license_url='https://huggingface.co/Supertone/supertonic-3/blob/3cadd1ee6394adea1bd021217a0e650ede09a323/LICENSE',asr_status='not-screened'),dec

from number_equivalence import numeral_equivalence

def emit(row,dec):
 if rec is not None:
  s=rec.create_stream();s.accept_waveform(16000,dec);rec.decode_stream(s);txt=s.result.text.strip();row['asr']=txt;row['asr_exact']=norm(row['spoken'])==norm(txt);row['asr_numeral_equivalence']=numeral_equivalence(row,txt) if not row['asr_exact'] else None;row['asr_status']='exact-screen' if row['asr_exact'] else 'numeral-equivalent-screen' if row['asr_numeral_equivalence'] else 'needs-review'
 # Preserve separate objective quality states; no claim about stress/native accent.
 with M.open('a') as f:f.write(json.dumps(row,ensure_ascii=False)+'\n');f.flush();os.fsync(f.fileno())

source=pathlib.Path(p.tasks).read_bytes();tasks=json.loads(source);tasks=tasks[p.start:p.start+p.limit];total=len(tasks); assert len({x['key'] for x in tasks})==total;remaining=[x for x in tasks if x['key'] not in status];
config=dict(generator_sha256=fhash(pathlib.Path(__file__).read_bytes()),numeral_policy_sha256=fhash((R/'number_equivalence.py').read_bytes()),source_sha256=fhash(source),start=p.start,limit=p.limit,batch=p.batch,voice=p.voice,codec=p.codec,seed=p.seed,run_suffix=p.run_suffix,asr=p.asr,model_revision='3cadd1ee6394adea1bd021217a0e650ede09a323',language='de');cfg=O/'config.json';
if cfg.exists():assert json.loads(cfg.read_text())==config,'Resume config changed; choose new output directory'
else:cfg.write_text(json.dumps(config,indent=2));
assert set(status)<=set(x['key'] for x in tasks);print('batch start',len(remaining),'of',total,'voice',p.voice,'codec',p.codec,'ASR',p.asr,flush=True)
# Run encoding and model inference in parallel; bounded queue avoids unbounded memory.
t0=time.monotonic();done=len(status); fail=0
with cf.ThreadPoolExecutor(max_workers=p.encode_workers) as pool:
 pending=[]
 for off in range(0,len(tasks),p.batch):
  b=tasks[off:off+p.batch];
  if all(item['key'] in status for item in b):continue
  texts=[x['text'] for x in b];seed=(p.seed+p.start+off)&0xffffffff; np.random.seed(seed);t=time.monotonic()
  try:
   aud,dur=model.batch(texts,['de']*len(b),style[len(b)],12,1.05);elapsed=time.monotonic()-t; assert len(aud)==len(b) and len(dur)==len(b)
   for i,item in enumerate(b):
    if item['key'] not in status:pending.append((item,pool.submit(encode,item,aud[i].copy(),dur[i],elapsed/len(b),seed)))
  except Exception as e:
   # Split failing batches to avoid losing other entries. Distinct seed but same model/settings.
   for i,item in enumerate(b):
    if item['key'] in status:continue
    try:
     ss=(seed+i)&0xffffffff;np.random.seed(ss);t=time.monotonic();a,d=model.batch([item['text']],['de'],style[1],12,1.05);pending.append((item,pool.submit(encode,item,a[0].copy(),d[0],time.monotonic()-t,ss)))
    except Exception as e2:
     with FAIL.open('a') as f:f.write(json.dumps({'key':item['key'],'text':item['text'],'error':repr(e2)},ensure_ascii=False)+'\n');fail+=1
  while len(pending)>p.batch*2 or (off+p.batch>=len(tasks) and pending):
   item,future=pending.pop(0)
   try:row,dec=future.result();emit(row,dec);done+=1
   except Exception as e:
    with FAIL.open('a') as f:f.write(json.dumps({'key':item['key'],'text':item['text'],'error':repr(e)},ensure_ascii=False)+'\n');fail+=1
   if done%25==0:print('checkpoint',done,'/',total,'fails',fail,'wall s',round(time.monotonic()-t0,1),flush=True)
 while pending:
  item,future=pending.pop(0)
  try:row,dec=future.result();emit(row,dec);done+=1
  except Exception as e:
   with FAIL.open('a') as f:f.write(json.dumps({'key':item['key'],'text':item['text'],'error':repr(e)},ensure_ascii=False)+'\n');fail+=1
print('DONE',done,'/',total,'fail',fail,'time',time.monotonic()-t0,flush=True)
