const $ = id => document.getElementById(id);
const root=document.documentElement, body=document.body, systems=globalThis.koaAppearance.systems;
for(const [id,s] of Object.entries(systems)) { const o=document.createElement('option');o.value=id;o.textContent=s.label;$('system').append(o); }
$('mode').onchange=e=>root.dataset.koaTheme=e.target.value;
$('system').onchange=e=>{const id=e.target.value;if(id)body.dataset.koaSystem=id;else delete body.dataset.koaSystem;$('context').textContent=id?`${systems[id].label} · ${systems[id].companionName} (${systems[id].status})`:'Universal appearance · no independent companion';};
$('opaque').onchange=e=>body.dataset.koaOpaque=String(e.target.checked);
$('open').onclick=()=>$('dialog').showModal();
$('action').onclick=()=>$('action-result').textContent='Primary action selected';$('companion').onclick=()=>$('action-result').textContent='Context action selected';
const entries=[['Mineral surface','surface'],['Crystal context','surface'],['Primary action','control'],['Search input','control']];let filter='all';
function search(){const q=$('search').value.trim().toLowerCase();$('results').replaceChildren(...entries.filter(([n,t])=>(filter==='all'||t===filter)&&n.toLowerCase().includes(q)).map(([n])=>{const el=document.createElement('li');el.textContent=n;return el;}));if(!$('results').children.length){const li=document.createElement('li');li.textContent='No matching components';$('results').append(li);}}
$('search').oninput=search;document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));search();});search();
for(const [id,s] of [['', {label:'initkoa.org',expression:'Public gateway'}],...Object.entries(systems),['',{label:'Kor',expression:'Smartphone host'}]]){const el=document.createElement('article');el.className='koa-reference-card';if(id)el.dataset.koaSystem=id;const h=document.createElement('h3');h.textContent=s.label;const p=document.createElement('p');p.textContent=s.expression;const a=document.createElement('span');a.className='koa-eyebrow';a.textContent='Common component contract';el.append(h,p,a);$('profiles').append(el);}

// All profile cards retain their own scope when the sample is switched.
