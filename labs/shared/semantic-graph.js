/* Experimental data only. A rendered edge must be a declared relation. */
(()=>{'use strict';
 const models={
  initkoa:{root:'initkoa.org',edges:[['gateway','kristal','links to'],['gateway','initiative','links to'],['gateway','ecosystem','links to'],['gateway','connections','links to']]},
  konstellation:{edges:[['question','evidence','examined with'],['question','claim','examines']]},
  'konstellation-light':{edges:[['question','source','explored via']]},
  konnaxion:{edges:[]},orgo:{edges:[]}
 };
 const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function graph(id,items,selected,attr='data-item'){
  const model=models[id]||{edges:[]};const byId=new Map(items.map(x=>[x.id,x]));if(model.root)byId.set('gateway',{id:'gateway',label:model.root});const edges=model.edges.filter(([s,t,p])=>byId.has(s)&&byId.has(t)&&p);
  const src=edges.length?edges[0][0]:null;
  const targets=items.map(x=>x.id).filter(i=>i!==src);
  const width=440, height=Math.max(180,targets.length*65+30), middle=height/2;
  const pos=new Map();if(src!==null)pos.set(src,[87,middle]);
  targets.forEach((i,k)=>pos.set(i,[src===null?220:337, (k+.5)*65+(height-targets.length*65)/2]));
  const name=i=>byId.get(i).label;
  const link=([s,t,p])=>{const [x,y]=pos.get(s),[a,b]=pos.get(t);return `<line class="semantic-edge" data-source="${esc(s)}" data-target="${esc(t)}" data-relation="${esc(p)}" x1="${x+71}" y1="${y}" x2="${a-83}" y2="${b}"><title>${esc(name(s)+' '+p+' '+name(t))}</title></line>`};
  const node=(i)=>{const [x,y]=pos.get(i);const w=i===src?142:166;const label=esc(name(i));return `<g class="semantic-node${i==='gateway'?' semantic-root':''}" transform="translate(${x} ${y})" ${i==='gateway'?'':`role="button" tabindex="0" aria-label="Select ${label}" aria-pressed="${String(byId.get(i).select??i)===String(selected)}" ${attr}="${esc(byId.get(i).select??i)}"`}><rect x="${-w/2}" y="-22" width="${w}" height="44" rx="5"/><text text-anchor="middle" y="5">${label}</text></g>`};
  return `<svg class="semantic-map" viewBox="0 0 ${width} ${height}" role="group" aria-label="Illustrative objects and declared relations">${edges.map(link).join('')}${[...pos.keys()].map(node).join('')}</svg><div class="relation-legend"><strong>${edges.length} declared relation${edges.length===1?'':'s'} · sample data</strong>${edges.length?`<ul>${edges.map(([s,t,p])=>`<li>${esc(name(s))} <span>${esc(p)}</span> ${esc(name(t))}</li>`).join('')}</ul>`:'<p>No relations declared. Objects are shown without connecting lines.</p>'}</div>`;
 }
 globalThis.koaSemanticGraph={graph,models};
})();
