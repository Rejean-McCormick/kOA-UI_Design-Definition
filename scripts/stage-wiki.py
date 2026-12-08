"""Stage Wiki projections of canonical design specifications, without modifying the Wiki checkout."""
import argparse, re
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
MAPPING={'antd-workspace-adoption.md': 'Antd-Workspace-Adoption', 'facet-design.md': 'Facet-Design', 'shared-style-families.md': 'Shared-Style-Families', 'facet-documentation.md': 'Facet-Documentation', 'consumer-adoption.md': 'Consumer-Adoption', 'visual-noise-governance.md': 'Visual-Noise-Governance', 'chromatic-system.md': 'Chromatic-System', 'design-language.md': 'Design-Language', 'component-contracts.md': 'Component-Contracts', 'digital-materials.md': 'Digital-Materials', 'application-profiles.md': 'Application-Profiles', 'governance.md': 'Governance-and-Releases', 'homepage-integration.md': 'HomePage-Integration', 'homepage-facet-adoption.md': 'HomePage-Facet-Adoption', 'integration.md': 'Integration-Guide', 'motion-architecture.md': 'Motion-Architecture', 'progressive-enhancement.md': 'Progressive-Enhancement', 'quality.md': 'Quality-and-Conformance', 'rendering-architecture.md': 'Rendering-Architecture', 'spatial-ui-architecture.md': 'Spatial-UI-Architecture', 'technology-registry.md': 'Technology-Registry', 'technology-stack.md': 'Technology-Stack'}
def project(text):
    def link(m):
        label,path=m.groups(); base,sep,frag=path.partition('#'); key=base.removeprefix('./')
        if key in MAPPING: return f'[{label}]({MAPPING[key]}{sep+frag if sep else ""})'
        if path.startswith(('../','./')): return f'[{label}](https://github.com/Rejean-McCormick/kOA-UI_Design-Definition/blob/main/{path.removeprefix("../").removeprefix("./")})'
        return m.group(0)
    return re.sub(r'\[([^\]\n]+)\]\(([^)\n]+)\)',link,text)
def stage(output):
    out=Path(output).resolve()
    if out.exists() or ROOT in out.parents or any((p/'.git').exists() for p in out.parents): raise ValueError('Choose a new staging directory outside Git checkouts')
    pages={dst+'.md':project((ROOT/'docs'/src).read_text(encoding='utf-8-sig'))+'\n' for src,dst in MAPPING.items()}
    out.mkdir(parents=True,exist_ok=False)
    for name,text in pages.items(): (out/name).write_text(text,encoding='utf-8',newline='\n')
    return len(pages)
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--output',required=True);a=p.parse_args();print('Canonical Wiki pages staged:',stage(a.output))
