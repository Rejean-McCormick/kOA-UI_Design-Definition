"""Generate an immutable local candidate bundle; never write into a consumer checkout."""
import argparse, hashlib, json, re, shutil, subprocess
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]

def stage(profile, output, design_ref=None):
    registry=json.loads((ROOT/'registry/style-profiles.json').read_text(encoding='utf-8'))
    appearance=json.loads((ROOT/'registry/appearance.json').read_text(encoding='utf-8'))
    if profile not in registry['applications']: raise ValueError('Unknown profile')
    if design_ref is not None and not re.fullmatch(r'[0-9a-f]{40}',design_ref): raise ValueError('Expected immutable 40-hex design commit')
    out=Path(output).resolve()
    if out.exists() or out==ROOT or ROOT in out.parents: raise ValueError('Use a new staging directory outside the design checkout')
    if any((p/'.git').exists() for p in out.parents): raise ValueError('Staging directory must be outside a Git checkout')
    app=registry['applications'][profile]
    files={'dist/tokens.css','dist/tokens.json','dist/appearance.mjs','dist/style-profiles.json'}
    families=registry['families']; chain=set()
    for start in [app['family'],*app['additionalFamilies']]:
        f=start
        while f and f not in chain:
            chain.add(f); files.add(families[f]['artifact']); f=families[f]['parent']
    if 'antd-web' in chain: files.update({'adapters/react/Facet.tsx','adapters/react/FacetAntd.ts','components/facet-workspace.css','dist/koali-presentation-accents.json','adapters/antd.mjs','adapters/react/facet-tailwind-compat.css'})
    if 'facet-web' in chain: files.add('components/facet-shared.css')
    for file in files:
        if not (ROOT/file).is_file(): raise ValueError('Missing central artifact: '+file)
    scope=app['appearanceScope']; approved=bool(scope and appearance['systems'][scope]['status']=='approved')
    out.mkdir(parents=True,exist_ok=False)
    try:
        hashes={}
        for file in sorted(files):
            target=out/file; target.parent.mkdir(parents=True,exist_ok=True); shutil.copyfile(ROOT/file,target)
            hashes[file]=hashlib.sha256(target.read_bytes()).hexdigest()
        receipt={'schemaVersion':1,'profile':profile,'repository':app['repository'],'families':sorted(chain),'designPackage':registry['version'],'visualVersion':'0.8.0','declaredDesignRef':design_ref,'requestedScope':scope,'appliedScope':scope if approved else None,'companionApproved':approved,'status':'staged-not-activated','files':hashes}
        (out/'receipt.json').write_text(json.dumps(receipt,indent=2)+'\n',encoding='utf-8');return receipt
    except BaseException:
        shutil.rmtree(out);raise

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--profile',required=True);p.add_argument('--output',required=True);p.add_argument('--design-ref');a=p.parse_args()
    print(json.dumps(stage(a.profile,a.output,a.design_ref),indent=2))
