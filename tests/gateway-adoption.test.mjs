import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const json=p=>JSON.parse(read(p));
test('HomePage adoption separates build, visual identity and shared artifact versions',()=>{
 const p=json('registry/style-profiles.json').applications.homepage, e=p.adoptionEvidence;
 assert.equal(p.appearanceScope,null); assert.equal(e.gatewayVersion,'0.9.3.1'); assert.equal(e.sharedArtifactVersion,'0.9.2'); assert.equal(e.selectedVisualVersion,json('design-selection.json').selectedVisualVersion);
 assert.equal(e.evidenceType,'owner-reported-local-build-log'); assert.equal(e.build,'passed'); assert.equal(e.runtimeVisualAudit,'pending'); assert.equal(e.deployment,'not-performed');
 assert.deepEqual(e,json('registry/source-cohorts.json').records.find(x=>x.profile==='homepage').adoptionEvidence);
});
test('peer capability cards and optional imagery are documented without replacing the selected reference',()=>{
 assert.match(read('docs/homepage-facet-adoption.md'),/same `FacetSurface` and `FacetTileIcon` pattern/);
 assert.match(read('docs/facet-design.md'),/Imagery is optional/);
 assert.equal(json('design-selection.json').selectedVisualVersion,'0.8.0');
});
