import test from 'node:test';
import assert from 'node:assert/strict';
import { registry,validate,compile,contrast,artifacts } from '../scripts/build.mjs';
import { getSystem } from '../dist/appearance.mjs';
import { antDesignConfig } from '../adapters/antd.mjs';
test('draft registry is valid',()=>assert.deepEqual(validate(registry()),[]));
test('brand and fallback are consistent',()=>{const r=registry(),d=compile(r);assert.ok(contrast(r.brand.primary,r.brand.onPrimary)>=4.5);for(const s of Object.values(d.systems))if(s.companion===null)assert.equal(s.effectiveCompanion,r.brand.primary);});
test('release gate detects unresolved sector mappings',()=>{const r=registry();assert.equal(validate(r,{release:true}).length,Object.values(r.systems).filter(s=>['pending','proposed'].includes(s.status)).length);});
test('approved color flows into every output',()=>{const r=registry();r.systems.orgo={...r.systems.orgo,status:'approved',companion:'#B48A54',kinCitySector:'test fixture only'};assert.deepEqual(validate(r),[]);for(const value of Object.values(artifacts(r)))assert.match(value,/#B48A54/);});
test('unapproved color cannot masquerade as canonical',()=>{const r=registry();r.systems.orgo.status='pending';r.systems.orgo.companion='#B48A54';assert.ok(validate(r).some(e=>e.includes('unapproved')));});
test('contrast regressions are detected',()=>{const r=registry();r.themes.light.text=r.themes.light.surface;assert.ok(validate(r).some(e=>e.includes('contrast')));});
test('unknown systems fail closed',()=>assert.throws(()=>getSystem('unknown'),/Unknown/));
test('Ant Design adapter retains brand and supports compact dark mode',()=>{const r=registry();const config=antDesignConfig({systemId:'orgo',mode:'dark',compact:true,antdTheme:{darkAlgorithm:'dark',compactAlgorithm:'compact'}});assert.deepEqual(config.algorithm,['dark','compact']);assert.equal(config.token.colorPrimary,r.brand.primary);assert.equal(config.token.colorText,r.themes.dark.text);});

test("proposed palette is generated but cannot pass release gate",()=>{const r=registry(),d=compile(r);for(const s of Object.values(d.systems)){if(s.status==='proposed'){assert.equal(s.effectiveCompanion,s.companion);assert.ok(contrast(s.companion,s.onCompanion)>=4.5);}}assert.ok(validate(r,{release:true}).length>0);});

test('Mobile interface is not a palette entry or generated system scope',()=>{const r=registry();assert.ok(!Object.hasOwn(r.systems,'kor'));assert.throws(()=>getSystem('kor'),/Unknown/);for(const output of Object.values(artifacts(r)))assert.doesNotMatch(output,/"kor"/);});
test('Shared root fallback and system-specific scopes remain available',()=>{const css=artifacts(registry())['tokens.css'];assert.match(css,/--koa-companion: var\(--koa-brand-primary\);/);assert.match(css,/\[data-koa-system="orgo"\] \{\n  --koa-companion: #C49A55;/);});
test('Interface host cannot be reintroduced as a palette entry',()=>{const r=registry();r.systems.kor={...r.systems.orgo};assert.ok(validate(r).some(e=>e.includes('outside the system palette')));});
