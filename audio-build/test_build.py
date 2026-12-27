import unittest, tempfile, pathlib, json,copy,subprocess,shutil
from unittest.mock import patch
import plan,pack
class BuildTest(unittest.TestCase):
 def test_exact_partition(self):
    m=json.loads((plan.ROOT/'task-manifest.json').read_text()); self.assertTrue(plan.validate_manifest(m)); matrix=plan.request_matrix()['include'];self.assertEqual(sum(j['count'] for j in matrix),20); self.assertEqual(len(matrix),2)
 def test_full_requires_clean_matching_smoke_receipts(self):
    with tempfile.TemporaryDirectory() as tmp:
      root=pathlib.Path(tmp); source=plan.ROOT
      for name in set(plan.BUILDER_FILES)|{'run-request.json','task-manifest.json'}:shutil.copyfile(source/name,root/name)
      shutil.copytree(source/'tasks',root/'tasks')
      with patch.object(plan,'ROOT',root):
        r=json.loads((root/'run-request.json').read_text());r['phase']='full';(root/'run-request.json').write_text(plan.compact(r))
        with self.assertRaises(FileNotFoundError):plan.request_matrix()
        m=json.loads((root/'task-manifest.json').read_text());proof={k:r[k] for k in ('build','manifest_sha256','builder_sha256')}
        proof['reports']=[dict(job=j['name'],commit='a'*40,report_sha256='b'*64,technical_complete=10,task_sha256=j['sha256'],generator_exit=0) for j in m['smoke']]
        (root/'smoke-approval.json').write_text(plan.compact(proof));self.assertEqual(len(plan.request_matrix()['include']),8)
        proof['reports'][0]['generator_exit']=-11;(root/'smoke-approval.json').write_text(plan.compact(proof))
        with self.assertRaises(AssertionError):plan.request_matrix()
 def test_bad_manifest_digest(self):
    m=json.loads((plan.ROOT/'task-manifest.json').read_text());m['smoke'][0]['sha256']='0'*64
    with self.assertRaises(AssertionError):plan.validate_manifest(m)
 def test_validator_pack_offsets_and_review(self):
    with tempfile.TemporaryDirectory() as tmp:
      root=pathlib.Path(tmp);task=root/'task.json'; records=[{'key':'ab','text':'ab','cards':[{'id':'x'}]},{'key':'zu','text':'zu','cards':[{'id':'y'}]}];task.write_text(plan.compact(records))
      raw=root/'raw';raw.mkdir();(raw/'audio').mkdir(); rows=[]
      for i,r in enumerate(records):
        path=raw/'audio'/f'{i}.opus'; subprocess.run(['ffmpeg','-v','error','-f','lavfi','-i','sine=frequency=440:duration=0.5','-c:a','libopus',str(path)],check=True)
        rows.append(dict(key=r['key'],spoken=r['text'],voice='supertonic3-M1',seed=1234,card_ids=[c['id'] for c in r['cards']],model_revision=pack.REV,file=path.name,bytes=path.stat().st_size,sha256=plan.sha(path.read_bytes()),duration_seconds=.5,asr_status='exact-screen' if i==0 else 'needs-review'))
      ledger=raw/'assets.jsonl';ledger.write_text(''.join(plan.compact(r) for r in rows));j=dict(lang='de',name='de-smoke',build='wt080-test',phase='smoke',taskfile=str(task),count=2,sha256=plan.sha(task.read_bytes()),builder_sha256='0'*64,manifest_sha256='1'*64)
      out=root/'out';r=pack.pack(j,raw,out);self.assertEqual(r['technical_complete'],2);self.assertEqual(r['machine_screened'],1);self.assertEqual(r['review_only'],1);blob=(out/'pack-000.bin').read_bytes()
      for row in pack.rows(out/'records.jsonl'):
        self.assertEqual(plan.sha(blob[row['offset']:row['offset']+row['bytes']]),row['sha256'])
      bad=copy.deepcopy(rows);bad[0]['sha256']='0'*64;ledger.write_text(''.join(plan.compact(r) for r in bad))
      with self.assertRaises(AssertionError):pack.pack(j,raw,root/'out2')
      final=copy.deepcopy(rows);final[0]['spoken']='falsch';ledger.write_text(''.join(plan.compact(r) for r in final))
      with self.assertRaises(AssertionError):pack.pack(j,raw,root/'out3')
 def test_missing_receipt_explicit(self):
    with tempfile.TemporaryDirectory() as tmp:
      root=pathlib.Path(tmp);task=root/'task.json';task.write_text(plan.compact({'tasks':[{'task':'x','text':'x','cards':['x']}]}))
      raw=root/'raw';raw.mkdir();j=dict(lang='ru',name='ru-smoke',build='wt080-test',phase='smoke',taskfile=str(task),count=1,sha256=plan.sha(task.read_bytes()),builder_sha256='0'*64,manifest_sha256='1'*64)
      r=pack.pack(j,raw,root/'out');self.assertEqual(r['technical_missing'],['x']);self.assertEqual(r['technical_complete'],0)
if __name__=='__main__':unittest.main()
