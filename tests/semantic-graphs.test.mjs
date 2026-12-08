import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const source=readFileSync(new URL('../labs/shared/semantic-graph.js',import.meta.url),'utf8');
const ctx={};runInNewContext(source,ctx);const {graph,models}=ctx.koaSemanticGraph;
const items=['kristal','initiative','ecosystem','connections','question','evidence','claim','source','relation','context','discussion','decision','signal','process','task'].map(id=>({id,label:id}));
for(const id of Object.keys(models))test('semantic graph: '+id+' draws only declared edges',()=>{const h=graph(id,[...items].reverse(),'question');assert.equal((h.match(/<line /g)||[]).length,models[id].edges.length);assert.equal((h.match(/data-relation=/g)||[]).length,models[id].edges.length);assert.doesNotMatch(h,/<(?:ellipse|circle|path)\b/);for(const [s,t,p] of models[id].edges){assert.ok(h.includes('data-relation="'+p+'"'));assert.ok(h.includes('data-target="'+t+'"'));}});

test('unknown endpoints are omitted, never invented',()=>assert.doesNotMatch(graph('konstellation',[{id:'question',label:'Question'}],'question'),/<line /));
