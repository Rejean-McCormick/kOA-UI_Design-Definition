"""Generate a consumer workflow locally; never modifies a repository or GitHub."""
import argparse,json,re
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2]

def workflow(profile,sha,language='en'):
    r=json.loads((ROOT/'registry/style-profiles.json').read_text())
    if profile not in r['applications'] or not re.fullmatch(r'[0-9a-f]{40}',sha) or not re.fullmatch(r'[a-z]{2}(?:-[A-Z]{2})?',language): raise ValueError('Known profile, immutable 40-hex commit and locale required')
    return f'''name: Publish Facet documentation
on:
  gollum:
  push:
    branches: [main, master]
  workflow_dispatch:
  schedule:
    - cron: '23 * * * *'
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: facet-pages-${{{{ github.repository }}}}
  cancel-in-progress: false
jobs:
  publish:
    if: ${{{{ vars.KOA_FACET_DOCS_ENABLED == 'true' && github.ref_name == github.event.repository.default_branch }}}}
    uses: Rejean-McCormick/kOA-UI_Design-Definition/.github/workflows/facet-docs-reusable.yml@{sha}
    with:
      profile: {profile}
      design_ref: {sha}
      language: {language}
'''
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--profile',required=True);p.add_argument('--design-ref',required=True);p.add_argument('--language',default='en');p.add_argument('--output',required=True);a=p.parse_args();out=Path(a.output);out.parent.mkdir(parents=True,exist_ok=True)
    with out.open('x',encoding='utf-8') as f:f.write(workflow(a.profile,a.design_ref,a.language))
    print('Generated candidate workflow only. Review existing Pages setup and enable explicitly:',out)
