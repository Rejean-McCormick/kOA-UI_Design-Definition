import sys, tempfile, unittest, json, re
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'engine'))
from build import build, ROOT
from consumer import workflow
from orchestrate import generate
class DocumentationTests(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory();self.addCleanup(self.tmp.cleanup);self.root=Path(self.tmp.name);self.source=self.root/'wiki';self.source.mkdir();self.out=self.root/'site'
    def write(self,n,s):
        p=self.source/n;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s,encoding='utf-8')
    def test_wiki_and_anchors(self):
        self.write('Home.md','# Welcome\n\n[[Details|Detail-Page]]\n\n`[[Literal]]`\n\n[section](Detail-Page.md#section)\n');self.write('Detail-Page.md','# Details\n\n## Section\n\n| A | B |\n| --- | --- |\n| 1 | 2 |');r=build(self.source,self.out,'design-definition',strict=True);self.assertEqual(r['pages'],2);s=(self.out/'index.html').read_text();self.assertRegex(s,r'href="page-[a-f0-9]+\.html#section"');self.assertIn('[[Literal]]',s);self.assertTrue(any('<table>' in p.read_text() for p in self.out.glob('*.html')))
    def test_scope_policy(self):
        self.write('Home.md','# Home');r=build(self.source,self.out,'orgo',strict=True);self.assertIsNone(r['appliedScope']);r=build(self.source,self.out,'orgo',draft=True);self.assertEqual(r['appliedScope'],'orgo');self.assertIn('Proposed companion',(self.out/'index.html').read_text());r=build(self.source,self.out,'kor',draft=True);self.assertIsNone(r['appliedScope'])
    def test_raw_html_escaped_and_code(self):
        self.write('Home.md','# Home\n\n<script>alert(1)</script>\n\n```mermaid\nA-->B\n```\n\n<img src=x onerror=alert(1)>');build(self.source,self.out,'design-definition',strict=True);s=(self.out/'index.html').read_text();self.assertIn('&lt;script&gt;',s);self.assertNotIn('<script>alert',s);self.assertIn('language-mermaid',s);self.assertNotIn('<img src=x',s)
    def test_missing_link_preserves_output(self):
        self.write('Home.md','# Home');build(self.source,self.out,'design-definition',strict=True);old=(self.out/'index.html').read_bytes();self.write('Home.md','# Changed\n\n[[Missing]]');with_error=lambda:build(self.source,self.out,'design-definition',strict=True)
        with self.assertRaisesRegex(ValueError,'Publication stopped'):with_error()
        self.assertEqual(old,(self.out/'index.html').read_bytes())
    def test_assets_and_remote(self):
        self.write('Home.md','# Home\n\n![pic](img/x.png)\n\n![remote](https://example.org/x.png)');p=self.source/'img/x.png';p.parent.mkdir();p.write_bytes(b'placeholder');r=build(self.source,self.out,'design-definition');self.assertEqual(r['assets'],1);self.assertEqual(len(r['warnings']),1);self.assertTrue((self.out/'assets/wiki/img/x.png').exists());self.assertNotIn('src="https://example.org',(self.out/'index.html').read_text())
    def test_output_guard(self):
        self.write('Home.md','# Home');self.out.mkdir();(self.out/'keep.txt').write_text('keep');
        with self.assertRaisesRegex(ValueError,'non-generated'):build(self.source,self.out,'design-definition')
    def test_unknown_profile(self):
        self.write('Home.md','# Home')
        with self.assertRaisesRegex(ValueError,'Unknown central profile'):build(self.source,self.out,'unknown')
    def test_consumer_pinned(self):
        s=workflow('orgo','a'*40);self.assertIn('@'+'a'*40,s);self.assertIn('profile: orgo',s);self.assertIn('KOA_FACET_DOCS_ENABLED',s)
        with self.assertRaises(ValueError):workflow('orgo','main')
    def test_cohort_generation(self):
        rows=generate(['homepage','konnaxion'],'b'*40,self.root/'staging','en')
        self.assertEqual(len(rows),2)
        self.assertTrue((self.root/'staging/plan.json').exists())
        self.assertTrue(all(r['status']=='review-required' for r in rows))
        self.assertIn('@'+'b'*40,(self.root/'staging/homepage/publish-documentation.yml').read_text())
if __name__=='__main__':unittest.main()
