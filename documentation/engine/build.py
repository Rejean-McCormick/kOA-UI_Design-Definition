"""Build a static Facet site from an explicitly approved Markdown wiki tree.
Raw HTML is escaped, remote images disabled, local assets restricted. No network.
"""
import argparse, html, json, os, re, shutil, unicodedata, hashlib
from pathlib import Path, PurePosixPath
from urllib.parse import urlsplit, unquote, quote
from markdown_it import MarkdownIt
ROOT = Path(__file__).resolve().parents[2]
ESC = lambda s: html.escape(str(s), quote=True)
MD = MarkdownIt('commonmark', {'html':False, 'linkify':False}).enable(['table','strikethrough'])
ASSETS={'.png','.jpg','.jpeg','.webp','.gif','.avif'}

def slug(s):
    return re.sub(r'[^\w-]', '', s.lower().replace(' ','-'), flags=re.UNICODE) or 'section'
def href_path(s): return quote(s, safe='/')
def load(path): return json.loads(path.read_text(encoding='utf-8'))
def digest(path): return hashlib.sha256(path.read_bytes()).hexdigest()

def build(source, output, profile, draft=False, strict=False, language='en', revision='local', design_revision='local', source_url=None):
    source,output=Path(source).resolve(),Path(output).resolve()
    if not source.is_dir() or output==source or source in output.parents or output in source.parents or output==ROOT or output in ROOT.parents: raise ValueError('Unsafe source/output relationship')
    if output.exists() and (not output.is_dir() or (any(output.iterdir()) and not (output/'.facet-generated').is_file())): raise ValueError('Refusing to replace a non-generated output directory')
    registry=load(ROOT/'registry/style-profiles.json'); appearance=load(ROOT/'registry/appearance.json')
    if profile not in registry['applications']: raise ValueError('Unknown central profile: '+profile)
    app=registry['applications'][profile]; scope=app['appearanceScope']; approved=bool(scope and appearance['systems'][scope]['status']=='approved')
    applied=scope if approved or draft else None
    source_url=source_url or 'https://github.com/Rejean-McCormick/'+app['repository']+'/wiki'
    if not re.fullmatch(r'https://github\.com/[\w.-]+/[\w.-]+/wiki',source_url):raise ValueError('Invalid Wiki URL')
    if not re.fullmatch(r'[a-z]{2}(?:-[A-Z]{2})?',language):raise ValueError('Invalid language')
    files=sorted(p for p in source.rglob('*') if p.is_file() and not p.is_symlink() and not any(x.startswith('.') for x in p.relative_to(source).parts) and p.resolve().is_relative_to(source))
    pages={p.relative_to(source).as_posix():p for p in files if p.suffix.lower()=='.md' and not p.name.startswith('_')}
    if not pages:raise ValueError('No Markdown pages')
    # Flat encoded file names make every project and subdirectory base URL safe.
    paths={k:('index.html' if k.lower()=='home.md' else 'page-'+hashlib.sha256(k.encode()).hexdigest()[:16]+'.html') for k in pages}
    home=next((k for k in pages if k.lower()=='home.md'),None)
    if not home:raise ValueError('Home.md required')
    aliases={}; ambiguous=set()
    for k in pages:
        for alias in {k.casefold(),str(PurePosixPath(k).with_suffix('')).casefold(),PurePosixPath(k).stem.casefold(),PurePosixPath(k).stem.replace('-',' ').casefold()}:
            if alias in aliases and aliases[alias]!=k:ambiguous.add(alias)
            else:aliases[alias]=k
    for alias in ambiguous:aliases.pop(alias,None)
    assets={p.relative_to(source).as_posix():p for p in files if p.suffix.lower() in ASSETS}; used=set(); warnings=[]
    def resolve_target(raw,current,image=False):
        try:u=urlsplit(raw)
        except ValueError: return None
        if u.scheme or u.netloc:
            if not image and u.scheme in ('https','http','mailto'):return raw
            warnings.append(f'{current}: blocked external or unsafe resource {raw}');return None
        if not u.path:return '#'+quote(unquote(u.fragment),safe='-_.~') if u.fragment else '#'
        path=unquote(u.path); rel=PurePosixPath(current).parent.joinpath(path)
        import posixpath
        rel=posixpath.normpath(str(rel))
        if rel.startswith('../') or rel.startswith('/') or '\\' in rel: warnings.append(f'{current}: blocked path {raw}');return None
        if image:
            if rel in assets:used.add(rel);return 'assets/wiki/'+href_path(rel)
            warnings.append(f'{current}: missing image {raw}');return None
        key=next((v for a in (rel,rel+'.md',path,path.replace(' ','-')) if (v:=aliases.get(a.casefold()))),None)
        if key:return paths[key]+('#'+quote(unquote(u.fragment),safe='-_.~') if u.fragment else '')
        warnings.append(f'{current}: unresolved link {raw}');return None
    def transform(text,current):
        tokens=MD.parse(text); headings=[]; seen={}
        for i,t in enumerate(tokens):
            if t.type=='heading_open':
                label=tokens[i+1].content; base=slug(label); n=seen.get(base,0);seen[base]=n+1; ident=base+(f'-{n}' if n else '');t.attrSet('id',ident);headings.append((int(t.tag[1]),label,ident))
            if t.type!='inline':continue
            # Wiki links only in text tokens, never inside fenced or inline code.
            children=[]; in_link=False
            from markdown_it.token import Token
            for c in t.children or []:
                if c.type=='link_open':in_link=True
                if c.type=='link_close':in_link=False
                if c.type=='text' and not in_link:
                    cursor=0
                    for m in re.finditer(r'\[\[([^\]\n]+)\]\]',c.content):
                        before=Token('text','',0);before.content=c.content[cursor:m.start()];children.append(before)
                        label,sep,target=m.group(1).partition('|');target=target if sep else label
                        op=Token('link_open','a',1);op.attrSet('href',target);txt=Token('text','',0);txt.content=label;children.extend([op,txt,Token('link_close','a',-1)]);cursor=m.end()
                    tail=Token('text','',0);tail.content=c.content[cursor:];children.append(tail)
                else:children.append(c)
            for c in children:
                if c.type=='link_open':
                    target=resolve_target(c.attrGet('href') or '',current);c.attrSet('href',target or '#');
                    if not target:c.attrSet('class','unresolved')
                elif c.type=='image':
                    target=resolve_target(c.attrGet('src') or '',current,True)
                    if target:c.attrSet('src',target);c.attrSet('loading','lazy')
                    else:c.type='text';c.tag='';c.content='[Image unavailable: '+c.content+']';c.children=None;c.attrs={}
            t.children=children
        return MD.renderer.render(tokens,MD.options,{}),headings
    rendered={}; titles={}; index=[]
    for k,p in pages.items():
        text=p.read_text(encoding='utf-8-sig');body,heads=transform(text,k);title=next((label for level,label,_ in heads if level==1),PurePosixPath(k).stem.replace('-',' '));titles[k]=title;rendered[k]=(body,heads)
        index.append({'title':title,'url':paths[k],'text':text[:100000]})
    side=source/'_Sidebar.md'; footer=source/'_Footer.md'
    custom=transform(side.read_text(encoding='utf-8-sig'),'_Sidebar.md')[0] if side.is_file() and not side.is_symlink() else ''
    foot=transform(footer.read_text(encoding='utf-8-sig'),'_Footer.md')[0] if footer.is_file() and not footer.is_symlink() else ''
    if strict and warnings:raise ValueError('Publication stopped: '+ '\n'.join(warnings[:30]))
    if output.exists():shutil.rmtree(output)
    output.mkdir(parents=True);(output/'.facet-generated').write_text('Generated; do not edit.\n');(output/'.nojekyll').touch();(output/'assets').mkdir()
    for path,name in [(ROOT/'dist/tokens.css','tokens.css'),(ROOT/'components/facet-shared.css','facet-shared.css'),(ROOT/'documentation/theme/facet-docs.css','facet-docs.css'),(ROOT/'documentation/theme/facet-docs.js','facet-docs.js')]:shutil.copyfile(path,output/'assets'/name)
    for k in used:
        target=output/'assets/wiki'/k;target.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(assets[k],target)
    # Search loaded as local JS, not fetch: works on file:// and project Pages.
    data=json.dumps(index,ensure_ascii=True).replace('<','\\u003c');(output/'assets/search-index.js').write_text('window.FACET_SEARCH='+data+';\n',encoding='utf-8')
    system=f' data-koa-system="{ESC(applied)}"' if applied else ''; label=app['repository']; status=('Proposed companion · preview only' if applied and not approved else 'Approved companion' if approved else 'Shared brand');
    for k,(body,heads) in rendered.items():
        nav=''.join(f'<a href="{paths[x]}"'+(' aria-current="page"' if x==k else '')+'>'+ESC(titles[x])+'</a>' for x in [home]+[x for x in pages if x!=home]); toc=''.join(f'<a class="level-{level}" href="#{ESC(ident)}">{ESC(title)}</a>' for level,title,ident in heads if level in (2,3));
        # All HTML from Markdown was rendered with raw HTML disabled.
        page=f'''<!doctype html><html lang="{ESC(language)}" data-koa-theme="light"{system}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'"><title>{ESC(titles[k])} · {ESC(label)}</title><link rel="stylesheet" href="assets/tokens.css"><link rel="stylesheet" href="assets/facet-shared.css"><link rel="stylesheet" href="assets/facet-docs.css"><script src="assets/facet-docs.js" defer></script><script src="assets/search-index.js" defer></script></head><body class="koa-facet"><a class="skip" href="#main">Skip to content</a><header class="mast"><a class="brand" href="index.html"><span class="mark" aria-hidden="true">k</span><span><strong>{ESC(label)}</strong><small>Facet Documentation</small></span></a><div class="tools"><a class="source" href="{ESC(source_url)}">GitHub Wiki ↗</a><button class="facet-action" id="theme" type="button">Dark mode</button></div></header><div class="layout"><aside class="sidebar" aria-label="Documentation navigation"><label for="search">Search documentation</label><input id="search" type="search" placeholder="Find a page or topic" autocomplete="off"><div id="results" aria-live="polite"></div><nav class="pages">{nav}</nav>{('<div class="wiki-sidebar">'+custom+'</div>') if custom else ''}</aside><main id="main" class="facet-surface article"><div class="context"><span class="accent" aria-hidden="true"></span><span>{ESC(label)} / Documentation</span></div><article>{body}</article><footer>{foot}<p>Facet · {ESC(status)} · <a href="{ESC(source_url+'/'+quote(PurePosixPath(k).stem))}">Source page ↗</a></p></footer></main><aside class="toc" aria-label="On this page"><strong>On this page</strong>{toc or '<span>No sections</span>'}</aside></div><footer class="end">kOA Digital Ecosystem · Material Intelligence · Semantic Purity · Architectural Calm</footer></body></html>'''
        (output/paths[k]).write_text(page,encoding='utf-8')
    receipt={'profile':profile,'requestedScope':scope,'appliedScope':applied,'companionApproved':approved,'draftColors':draft,'wikiRevision':revision,'designRevision':design_revision,'designPackage':registry['version'],'tokenSha256':digest(ROOT/'dist/tokens.css'),'pages':len(pages),'assets':len(used),'warnings':warnings,'sourceFiles':{k:digest(p) for k,p in pages.items()}}
    (output/'publication.json').write_text(json.dumps(receipt,indent=2,ensure_ascii=False)+'\n',encoding='utf-8');return receipt
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--source',required=True);p.add_argument('--output',required=True);p.add_argument('--profile',required=True);p.add_argument('--draft-colors',action='store_true');p.add_argument('--strict',action='store_true');p.add_argument('--language',default='en');p.add_argument('--wiki-revision',default='local');p.add_argument('--design-revision',default='local');p.add_argument('--source-url');a=p.parse_args();r=build(a.source,a.output,a.profile,a.draft_colors,a.strict,a.language,a.wiki_revision,a.design_revision,a.source_url);print(json.dumps({k:v for k,v in r.items() if k!='sourceFiles'},indent=2))
