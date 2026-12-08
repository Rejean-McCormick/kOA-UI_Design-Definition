import importlib.util, json, tempfile, unittest, hashlib
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2]
spec=importlib.util.spec_from_file_location('stage_consumer',ROOT/'scripts/stage-consumer.py');mod=importlib.util.module_from_spec(spec);spec.loader.exec_module(mod)
class StageTests(unittest.TestCase):
    def test_shared_cohort(self):
        with tempfile.TemporaryDirectory() as tmp:
            a=mod.stage('konnaxion',Path(tmp)/'a'); b=mod.stage('koali-spaces',Path(tmp)/'b')
            self.assertEqual(a['files'],b['files']); self.assertIn('adapters/react/Facet.tsx',a['files']); self.assertIn('adapters/antd.mjs',a['files'])
            for path,digest in a['files'].items(): self.assertEqual(hashlib.sha256((Path(tmp)/'a'/path).read_bytes()).hexdigest(),digest)
    def test_proposed_fallback(self):
        with tempfile.TemporaryDirectory() as tmp:
            a=mod.stage('orgo',Path(tmp)/'a');self.assertEqual(a['requestedScope'],'orgo');self.assertIsNone(a['appliedScope']);self.assertIsNone(a['declaredDesignRef'])
    def test_guards(self):
        with tempfile.TemporaryDirectory() as tmp:
            for profile,out,ref in [('unknown',Path(tmp)/'new',None),('orgo',Path(tmp),'main'),('orgo',Path(tmp),None),('orgo',ROOT/'staging-test',None)]:
                with self.assertRaises(ValueError):mod.stage(profile,out,ref)
