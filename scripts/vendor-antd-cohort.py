"""Stage exact shared workspace files; never mutate a consumer checkout."""
import argparse,hashlib,json,shutil
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
FILES=('dist/tokens.json','dist/tokens.css','adapters/react/FacetAntd.ts','components/facet-workspace.css','components/facet-shared.css','adapters/react/Facet.tsx')
def stage(output, profile=None):
    out=Path(output).resolve()
    if out.exists() or ROOT in out.parents or any((p/'.git').exists() for p in out.parents): raise ValueError('Choose a new staging directory outside Git checkouts')
    if profile not in (None,'konnaxion','koali-spaces'): raise ValueError('Unknown workspace profile')
    out.mkdir(parents=True,exist_ok=False)
    receipt={'designPackage':json.loads((ROOT/'package.json').read_text())['version'],'visualVersion':'0.8.0','files':{}}
    extras={'konnaxion':('adapters/react/facet-tailwind-compat.css',),'koali-spaces':('dist/koali-presentation-accents.json',),None:('dist/koali-presentation-accents.json','adapters/react/facet-tailwind-compat.css')}[profile]
    for name in (*FILES,*extras):
        dest=('interface/appearance/accent-palette.json' if name=='dist/koali-presentation-accents.json' else 'src/design/facet/'+name) if profile else name
        target=out/dest;target.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(ROOT/name,target)
        receipt['files'][dest]={'source':name,'sha256':hashlib.sha256(target.read_bytes()).hexdigest()}
    (out/('src/design/facet/manifest.json' if profile else 'manifest.json')).write_text(json.dumps(receipt,indent=2)+'\n',encoding='utf-8')
    return receipt
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--output',required=True);p.add_argument('--profile',choices=['konnaxion','koali-spaces']);a=p.parse_args();print(json.dumps(stage(a.output,a.profile),indent=2))
