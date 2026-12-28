"""Generate exact frozen task strings in two licensed model families. ASR consumes exact final Ogg bytes, no target prompt."""
import argparse,pathlib,json,hashlib,subprocess,re,unicodedata,wave,time,io
import numpy as np,sherpa_onnx
P=argparse.ArgumentParser();P.add_argument('--lang',choices=['de','ru'],required=True);P.add_argument('--gender',choices=['male','female'],required=True);P.add_argument('--tasks',type=pathlib.Path,required=True);P.add_argument('--sha',required=True);P.add_argument('--runtime',type=pathlib.Path,required=True);P.add_argument('--out',type=pathlib.Path,required=True);P.add_argument('--limit',type=int,default=0);a=P.parse_args()
H=pathlib.Path(__file__).parent;R=a.runtime;O=a.out;O.mkdir(parents=True,exist_ok=True);A=O/'audio';A.mkdir(exist_ok=True)
sha=lambda b:hashlib.sha256(b).hexdigest();src=a.tasks.read_bytes();assert sha(src)==a.sha;data=json.loads(src);tasks=data if a.lang=='de' else data['tasks'];tasks=tasks[:a.limit] if a.limit else tasks
def norm(x):
 x=unicodedata.normalize('NFC',x.casefold()).replace('\u0301','')
 if a.lang=='de':return ' '.join(re.sub(r'[^\w\s]','',x).split())
 x=' '.join(re.findall(r'[а-яё0-9]+',x)).replace('ё','е')
 for b,c in [('1 января','первое января'),('31 декабря','тридцать первое декабря'),('1 раз','один раз')]:x=re.sub(r'\b'+b+r'\b',c,x)
 return x
whisper='8f3c18b358db4d1f2fc1eae49d75cd20989e4309';rec=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=str(R/'whisper/small-encoder.int8.onnx'),decoder=str(R/'whisper/small-decoder.int8.onnx'),tokens=str(R/'whisper/small-tokens.txt'),language=a.lang,num_threads=2)
def decode(p):
 return np.frombuffer(subprocess.check_output(['ffmpeg','-nostdin','-v','error','-xerror','-i',str(p),'-f','f32le','-ac','1','-ar','16000','-']),dtype='<f4').copy()
def recognize(w):
 s=rec.create_stream();s.accept_waveform(16000,w);rec.decode_stream(s);return s.result.text.strip()
if a.lang=='de':
 from piper_tts import PiperVoice,SynthesisConfig
 voice='thorsten' if a.gender=='male' else 'kerstin';quality='medium';revision='6992629d6fdfcf57cbf19cae34e747a532a390f6'
 modelpath=R/f'piper/de/de_DE/{voice}/{quality}/de_DE-{voice}-{quality}.onnx'
 model=PiperVoice.load(modelpath); model_sha=sha(modelpath.read_bytes())
 voice_id=f'piper-{voice}-{quality}'
 def render(text):
  b=io.BytesIO()
  with wave.open(b,'wb') as w:model.synthesize_wav(text,w,syn_config=SynthesisConfig(volume=.85))
  return b.getvalue(),['-f','wav']
 carrier='Das Wort lautet';carrier_audio,fmt=render(carrier)
 carrier_pcm=np.frombuffer(subprocess.check_output(['ffmpeg','-nostdin','-v','error','-f','wav','-i','pipe:0','-f','f32le','-ar','16000','-ac','1','-'],input=carrier_audio),dtype='<f4').copy()
else:
 import torch
 torch.set_num_threads(2);torch.set_num_interop_threads(1)
 voice='aidar' if a.gender=='male' else 'baya';voice_id='silero-v5_5-ru-'+voice;revision='e382298387332f2bf461fe6eadfde99104611b0c';modelpath=R/'silero/v5_5_ru.pt';model_sha=sha(modelpath.read_bytes())
 model=torch.package.PackageImporter(str(modelpath)).load_pickle('tts_models','model');model.to(torch.device('cpu'))
 def render(text):
  with torch.inference_mode():w=model.apply_tts(text=text,speaker=voice,sample_rate=24000).detach().numpy()
  assert np.isfinite(w).all() and len(w)>1600 and np.abs(w).max()>.005
  w=np.concatenate([np.zeros(4800,np.float32),w.astype(np.float32),np.zeros(4800,np.float32)])
  return w.astype('<f4').tobytes(),['-f','f32le','-ar','24000','-ac','1']
ledger=O/'records.jsonl';done={}
if ledger.exists():
 for line in ledger.read_text().splitlines():
  r=json.loads(line);assert r['key'] not in done and r['task_sha256']==a.sha and r['voice']==voice_id and sha((A/r['file']).read_bytes())==r['sha256'];done[r['key']]=r
print('render',a.lang,a.gender,voice_id,len(tasks),flush=True);start=time.monotonic()
for t in tasks:
 key=t['key'] if a.lang=='de' else t['task'];text=t['text'];ids=[c['id'] for c in t['cards']] if a.lang=='de' else t['cards']
 assert key and text and ids and len(ids)==len(set(ids))
 if key in done:continue
 fn=sha((voice_id+'\0'+key).encode())[:32]+'.ogg';file=A/fn;audio,fmt=render(text)
 subprocess.run(['ffmpeg','-nostdin','-v','error','-xerror','-y',*fmt,'-i','pipe:0','-c:a','libopus','-b:a','32k','-ac','1',str(file)],input=audio,check=True)
 w=decode(file);assert np.isfinite(w).all() and 1600<len(w)<480000 and np.abs(w).max()>.005
 actual=recognize(w);expected=norm(text);repeat=context=None;status='exact' if expected==norm(actual) else 'review'
 if status=='review' and len(w)<=96000:
  repeat=recognize(np.concatenate([w,np.zeros(4000,np.float32),w]))
  if norm(repeat) in (expected,expected+' '+expected):status='repeat'
 if status=='review' and a.lang=='de' and len(w)<=96000:
  context=recognize(np.concatenate([carrier_pcm,np.zeros(4000,np.float32),w]))
  if norm(context)==norm(carrier)+' '+expected:status='fixed-carrier'
 row={'key':key,'text':text,'card_ids':ids,'lang':a.lang,'gender':a.gender,'voice':voice_id,'model_revision':revision,'model_sha256':model_sha,'task_sha256':a.sha,'asr_model_revision':whisper,'asr':actual,'repeat_asr':repeat,'carrier_asr':context,'status':status,'file':fn,'sha256':sha(file.read_bytes()),'bytes':file.stat().st_size,'duration_seconds':len(w)/16000,'spoken_overrides':t.get('spoken_overrides',{}),'stress_audit':t.get('stress_audit',[])}
 with ledger.open('a') as f:f.write(json.dumps(row,ensure_ascii=False,separators=(',',':'))+'\n');f.flush()
 done[key]=row
 if len(done)%25==0:print('checkpoint',len(done),'of',len(tasks),sum(r['status']!='review' for r in done.values()),round(time.monotonic()-start,1),flush=True)
print('COMPLETE',len(done),'of',len(tasks),'screened',sum(r['status']!='review' for r in done.values()),flush=True)
