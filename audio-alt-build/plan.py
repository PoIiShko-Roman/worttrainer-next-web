import json,hashlib,pathlib
H=pathlib.Path(__file__).parent
r=json.loads((H/'run-request.json').read_text());m=(H/'task-manifest.json').read_bytes();assert hashlib.sha256(m).hexdigest()==r['manifest_sha256'];jobs=json.loads(m)[r['phase']]
for j in jobs:
 p=pathlib.Path(j['taskfile']);assert hashlib.sha256(p.read_bytes()).hexdigest()==j['sha256']
print(json.dumps({'include':[{**j,'phase':r['phase'],'build':r['build']} for j in jobs]},separators=(',',':')))
