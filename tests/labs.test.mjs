import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const json=p=>JSON.parse(read(p));
const catalog=json('labs/catalog.json');
const appearance=json('registry/appearance.json');
test('five requested labs with exactly one active pilot',()=>{
 assert.deepEqual(catalog.labs.map(x=>x.id),['initkoa','konnaxion','orgo','konstellation','konstellation-light']);
 assert.deepEqual(catalog.labs.filter(x=>x.status==='active').map(x=>x.id),['initkoa']);
});
test('lab scopes only use existing appearance entries',()=>{
 for(const l of catalog.labs)if(l.scope!==null)assert.ok(Object.hasOwn(appearance.systems,l.scope));
 assert.equal(catalog.labs.find(x=>x.id==='konnaxion').scope,null);
 assert.equal(catalog.labs.find(x=>x.id==='initkoa').scope,null);
 assert.ok(!Object.hasOwn(appearance.systems,'kor'));
});
test('all labs have isolated configs, briefs and review folders',()=>{
 for(const l of catalog.labs){const base='labs/'+l.id+'/';const ctx={};runInNewContext(read(base+'config.js'),ctx);const c=ctx.koaLabConfig;assert.equal(c.id,l.id);assert.equal(c.scope,l.scope);assert.equal(c.status,l.status);assert.ok(c.items.length>0);assert.equal(new Set(c.items.map(x=>x[0])).size,c.items.length);assert.match(read(base+'index.html'),/\.\.\/archive\/tokens-v0\.7\.css/);for(const p of ['README.md','experiments/README.md'])assert.ok(existsSync(new URL('../'+base+p,import.meta.url)));}
});
test('shared experiment uses central color tokens, not literal hex colors',()=>{
 assert.doesNotMatch(read('labs/shared/lab.css'),/#[0-9a-fA-F]{6}(?![0-9a-fA-F])/);assert.match(read('labs/shared/lab.css'),/var\(--koa-brand-primary\)/);
});
test('initkoa baseline evidence retained as actual captures',()=>{
 const r=json('labs/initkoa/baseline/summary.json');assert.equal(r.pages,32);assert.equal(r.screenshots,56);assert.equal(r.errors,0);
 assert.match(read('labs/initkoa/baseline/index.html'),/Actual v0.5 baseline/);
});
