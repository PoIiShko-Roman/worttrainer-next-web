import concurrent.futures as cf,urllib.request as rq,json,pathlib,zipfile,hashlib,os,sys,sysconfig,time
R=pathlib.Path(os.environ.get('WORTTRAINER_AUDIO_RUNTIME',pathlib.Path(__file__).parent/'runtime')); R.mkdir(parents=True,exist_ok=True)
LOCK=json.loads((pathlib.Path(__file__).parent/'runtime-lock.json').read_text()); WHEEL_DIGESTS={}
rev='3cadd1ee6394adea1bd021217a0e650ede09a323'; base=f'https://huggingface.co/Supertone/supertonic-3/resolve/{rev}/'
asr='https://huggingface.co/csukuangfj/sherpa-onnx-whisper-base/resolve/bb53ee204431c90d314c1cc08d28d23e5b7927cc/'
def retrieve(url,p):
 p.parent.mkdir(parents=True,exist_ok=True)
 expected=LOCK.get(str(p.relative_to(R)),{}).get('sha256') or WHEEL_DIGESTS.get(p.name);assert expected,'Unpinned input '+str(p)
 if p.is_file():
  assert hashlib.sha256(p.read_bytes()).hexdigest()==expected,'Existing file checksum mismatch '+str(p)
  return
 print('GET',p.name,flush=True)
 t=p.with_suffix(p.suffix+'.tmp'); tmpname=str(t)
 with rq.urlopen(url,timeout=120) as a,open(t,'wb') as b:
  while True:
   data=a.read(1<<20)
   if not data:break
   b.write(data)
 actual=hashlib.sha256(t.read_bytes()).hexdigest();assert actual==expected,'Checksum mismatch '+str(p);os.replace(t,p); print('ready',p.name,p.stat().st_size,actual,flush=True)
files=['onnx/'+s for s in ['duration_predictor.onnx','text_encoder.onnx','tts.json','unicode_indexer.json','vector_estimator.onnx','vocoder.onnx']]+['voice_styles/'+s+'.json' for s in ['M1','M4','F2']]+['LICENSE','README.md']
# previously used official helper. Obtain current commit for reproducible adapter.
helper_commit='912c54b435276d68d41c7347c9aac5cf4f8aa4b7';print('helper_commit',helper_commit,flush=True)
(R/'helper_revision.txt').write_text(helper_commit+'\n')
jobs=[(base+x,R/'supertonic'/x) for x in files]+[(f'https://raw.githubusercontent.com/supertone-oss-archive/supertonic/{helper_commit}/py/helper.py',R/'supertonic/helper.py')]+[(asr+x,R/'asr'/x) for x in ['base-encoder.int8.onnx','base-decoder.int8.onnx','base-tokens.txt']]
for pkg,v in [('onnxruntime','1.32.0'),('sherpa-onnx','2.0.4'),('sherpa-onnx-core','2.0.4'),('flatbuffers','26.12.11'),('protobuf','7.37.1'),('numpy','2.3.5'),('packaging','26.4')]:
 data=json.load(rq.urlopen(f'https://pypi.org/pypi/{pkg}/{v}/json',timeout=30)); choices=[x for x in data['urls'] if x['filename'].endswith('.whl') and ('manylinux' in x['filename'] and 'x86_64' in x['filename'] and ('cp312' in x['filename'] or 'abi3' in x['filename'] or 'py3-none' in x['filename']) or 'none-any' in x['filename'])]; print('wheel options',pkg,[x['filename'] for x in choices],flush=True)
 if not choices:raise RuntimeError('No matching wheel '+pkg)
 c=next((x for x in choices if 'cp312' in x['filename']),choices[0]);WHEEL_DIGESTS[c['filename']]=c['digests']['sha256'];jobs.append((c['url'],R/'wheels'/c['filename']))
with cf.ThreadPoolExecutor(max_workers=8) as ex: list(ex.map(lambda t:retrieve(*t),jobs))
for p in (R/'wheels').glob('*.whl'):
 with zipfile.ZipFile(p) as z:
  assert all(not pathlib.PurePosixPath(n).is_absolute() and '..' not in pathlib.PurePosixPath(n).parts for n in z.namelist());z.extractall(R/'pyportable')
print('READY',flush=True)
