"""Generate HomePage's immutable Facet files in a NEW staging folder."""
import argparse, hashlib, json, shutil
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
FILES={"tokens.css":"dist/tokens.css","tokens.json":"dist/tokens.json","primitives.css":"adapters/primitives.css","reference.css":"components/reference.css","facet-shared.css":"components/facet-shared.css","Facet.tsx":"adapters/react/Facet.tsx"}
def stage(out):
    out=Path(out).resolve();out.mkdir(parents=True,exist_ok=False)
    files={}
    for target,source in FILES.items():
        shutil.copyfile(ROOT/source,out/target)
        files[target]={"source":source,"sha256":hashlib.sha256((out/target).read_bytes()).hexdigest()}
    receipt={"source":"kOA-UI_Design-Definition","version":json.loads((ROOT/'package.json').read_text())['version'],"visualVersion":"0.8.0","files":files}
    (out/'manifest.json').write_text(json.dumps(receipt,indent=2)+'\n',encoding='utf-8')
    return receipt
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--output',required=True);a=p.parse_args();print(json.dumps(stage(a.output),indent=2))
