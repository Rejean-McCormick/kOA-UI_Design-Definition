const root=document.documentElement,body=document.body;
const el=id=>document.getElementById(id);
const profiles={orgo:['Orgo','Operational clarity, persistent context and precise state.','Work items'],ekole:['Ékole','Guided discovery with calm learning surfaces.','Learning activities'],uckk:['UCKK','Institutional clarity and consistent campus navigation.','Campus spaces'],konstellation:['Konstellation','Semantic continuity across representations.','Knowledge objects'],'konstellation-light':['Konstellation Light','Lightweight, accessible semantic exploration.','Related objects']};
const registry=globalThis.koaAppearance;
function showMapping(id){const s=registry.systems[id];el('companion-status').textContent=s.status!=='pending'?s.effectiveCompanion+' · '+s.status:'Pending · brand fallback';}
showMapping(root.dataset.koaSystem);
let trigger=null;
function show(source,index){trigger=source;el('inspector').hidden=false;el('open').setAttribute('aria-expanded','true');document.querySelectorAll('.item').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.item===String(index))));el('inspector-title').textContent=index===undefined?'Context':'Context / '+String(Number(index)+1).padStart(2,'0');el('detail').textContent=index===undefined?'The inspector preserves the current workspace.':'Selected object '+String(Number(index)+1)+': context can appear without losing the original workspace.';el('feedback').textContent='';el('inspector').classList.remove('koa-enter');void el('inspector').offsetWidth;el('inspector').classList.add('koa-enter');el('inspector-title').focus();}
function close(){el('inspector').hidden=true;el('open').setAttribute('aria-expanded','false');if(trigger)trigger.focus();}
el('system').addEventListener('change',e=>{const id=e.target.value;root.dataset.koaSystem=id;showMapping(id);[el('title').textContent,el('desc').textContent,el('worktitle').textContent]=profiles[id];if(!el('inspector').hidden)close();});
el('theme').addEventListener('change',e=>root.dataset.koaTheme=e.target.value);
el('opaque').addEventListener('change',e=>body.dataset.koaOpaque=String(e.target.checked));
el('open').addEventListener('click',e=>el('inspector').hidden?show(e.currentTarget):close());
document.querySelectorAll('.item').forEach(b=>{b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>show(b,b.dataset.item));});
el('close').addEventListener('click',close);el('ack').addEventListener('click',()=>el('feedback').textContent='Acknowledged locally in the preview.');document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!el('inspector').hidden)close();});
