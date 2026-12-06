import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
const root = fileURLToPath(new URL('../', import.meta.url));
export const technologyRegistry = () => JSON.parse(readFileSync(join(root, 'registry/technologies.json'), 'utf8'));
export function validateTechnology(r, appearance) {
  const errors=[]; const need=(ok,msg)=>{if(!ok)errors.push(msg)};
  const apps=r.applications??{}; const entries=r.technologies??[]; const ids=new Set();
  need(r.schemaVersion===1,'Unsupported technology schema');
  need(/^\d+\.\d+\.\d+$/.test(r.version),'Technology version required');
  for(const id of ['orgo','kor','ekole','uckk','konstellation','konstellation-light','koali-spaces'])need(Object.hasOwn(apps,id),`Missing application profile: ${id}`);
  need(apps.kor?.role==='smartphone-interface','Kor must remain an interface profile');
  need(!Object.hasOwn(appearance.systems,'kor'),'Kor cannot be a palette entry');
  for(const t of entries){
    need(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(t.id),`Invalid technology ID: ${t.id}`);
    need(!ids.has(t.id),`Duplicate technology: ${t.id}`);ids.add(t.id);
    need(['retain','core','recommended','optional','experimental'].includes(t.policy),`${t.id}: invalid policy`);
    for(const key of ['name','layer','purpose','fallback','adoptionGate'])need(typeof t[key]==='string'&&t[key].trim().length>0,`${t.id}: missing ${key}`);
    need(typeof t.reference==='string'&&t.reference.startsWith('https://'),`${t.id}: HTTPS reference required`);
    need(Array.isArray(t.targets)&&t.targets.length>0&&new Set(t.targets).size===t.targets.length,`${t.id}: invalid targets`);
    for(const a of t.targets??[])need(Object.hasOwn(apps,a),`${t.id}: unknown target ${a}`);
  }
  for(const [id,a] of Object.entries(apps)){
    for(const k of ['label','role','verification'])need(typeof a[k]==='string'&&a[k].trim().length>0,`${id}: missing ${k}`);
    need(a.source===null||(typeof a.source==='string'&&a.source.startsWith('https://')),`${id}: invalid source`);
    need(Array.isArray(a.observations),`${id}: observations required`);
    const seen=new Set();
    for(const o of a.observations??[]){need(ids.has(o.technology),`${id}: unknown observed technology ${o.technology}`);need(!seen.has(o.technology),`${id}: duplicate observation ${o.technology}`);seen.add(o.technology);need(['reported','inferred'].includes(o.evidence)||(o.evidence==='verified'&&typeof o.version==='string'&&o.version.trim()&&typeof o.source==='string'&&o.source.startsWith('https://')&&typeof o.revision==='string'&&o.revision.trim()),`${id}: unsupported evidence or missing verified version/source/revision`);}
    need(!Object.hasOwn(a,'companion')&&!Object.hasOwn(a,'palette'),`${id}: appearance must remain in appearance registry`);
  }
  return errors;
}
export function technologyArtifacts(r){
  const catalog=['# Technology catalog','','Generated from `registry/technologies.json`. Do not edit.','',r.evidencePolicy,'','| Technology | Policy | Targets | Purpose | Fallback | Adoption gate |','| --- | --- | --- | --- | --- | --- |'];
  const esc=x=>String(x).replaceAll('|','\\|').replaceAll('\n',' ');
  for(const t of r.technologies)catalog.push(`| [${esc(t.name)}](${t.reference}) | ${t.policy} | ${t.targets.join(', ')} | ${esc(t.purpose)} | ${esc(t.fallback)} | ${esc(t.adoptionGate)} |`);
  return {'technologies.json':JSON.stringify(r,null,2)+'\n','technology-catalog.md':catalog.join('\n')+'\n'};
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===process.argv[1]){
  try{
    const r=technologyRegistry(), appearance=JSON.parse(readFileSync(join(root,'registry/appearance.json'),'utf8'));
    const version=JSON.parse(readFileSync(join(root,'package.json'),'utf8')).version;
    const errors=validateTechnology(r,appearance); if(r.version!==version)errors.push('Technology registry version does not match package version');
    if(errors.length)throw Error(errors.join('\n'));
    for(const [name,value] of Object.entries(technologyArtifacts(r))){const path=join(root,'dist',name);if(process.argv.includes('--check')){if(!existsSync(path)||readFileSync(path,'utf8')!==value)throw Error(`Stale output: dist/${name}; run npm run build`);}else if(!process.argv.includes('--validate'))writeFileSync(path,value);}
    console.log(`Technology registry valid: ${r.technologies.length} technologies, ${Object.keys(r.applications).length} interface profiles.`);
  }catch(e){console.error(e.message);process.exitCode=1;}
}
