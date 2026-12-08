"""Generate an explicit cohort of update candidates into a new staging directory."""
import argparse,json,re
from pathlib import Path
from consumer import workflow, ROOT

def generate(profiles,sha,out,language):
    if len(set(profiles))!=len(profiles):raise ValueError('Duplicate profile')
    r=json.loads((ROOT/'registry/style-profiles.json').read_text())['applications']
    candidates={p:workflow(p,sha,language) for p in profiles}
    out=Path(out);out.mkdir(parents=True,exist_ok=False)
    rows=[]
    for p,content in candidates.items():
        dest=out/p/'publish-documentation.yml';dest.parent.mkdir();dest.write_text(content,encoding='utf-8');rows.append({'profile':p,'repository':r[p]['repository'],'designRef':sha,'candidate':dest.relative_to(out).as_posix(),'status':'review-required','gate':'Verify actual repository and existing Pages owner before applying; no remote changes.'})
    (out/'plan.json').write_text(json.dumps(rows,indent=2)+'\n');return rows
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--profiles',nargs='+',required=True);p.add_argument('--design-ref',required=True);p.add_argument('--output',required=True);p.add_argument('--language',default='en');a=p.parse_args();print(json.dumps(generate(a.profiles,a.design_ref,a.output,a.language),indent=2))
