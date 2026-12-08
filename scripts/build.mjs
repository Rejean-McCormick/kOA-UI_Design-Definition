import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
export const root = fileURLToPath(new URL('../', import.meta.url));
export const registry = () => JSON.parse(readFileSync(join(root,'registry/appearance.json'),'utf8'));
const hex = /^#[0-9a-f]{6}$/i;
const systems = ['orgo','ekole','uckk','konstellation','konstellation-light'];
const kebab = x => x.replace(/[A-Z]/g, c => '-'+c.toLowerCase());
export function luminance(c) {
  if (!hex.test(c)) throw Error(`Invalid color: ${c}`);
  const v = [1,3,5].map(i => parseInt(c.slice(i,i+2),16)/255).map(x => x<=.04045?x/12.92:((x+.055)/1.055)**2.4);
  return .2126*v[0]+.7152*v[1]+.0722*v[2];
}
export function contrast(a,b) { const x=luminance(a),y=luminance(b); return (Math.max(x,y)+.05)/(Math.min(x,y)+.05); }
export function onColor(c, candidates) { return [...candidates].sort((a,b)=>contrast(c,b)-contrast(c,a))[0]; }
export function resolve(r,v) {
  if (typeof v!=='string') throw Error('Expected color string');
  const m=v.match(/^\{brand\.(\w+)\}$/); return m?r.brand[m[1]]:v;
}
export function validate(r,{release=false}={}) {
  const errors=[]; const need=(ok,msg)=>{if(!ok) errors.push(msg)};
  const color=(c,name)=>need(typeof c==='string'&&hex.test(c),`${name}: expected #RRGGBB`);
  const ratio=(a,b,n,min=4.5)=>{if(hex.test(a)&&hex.test(b))need(contrast(a,b)>=min,`${n}: contrast ${contrast(a,b).toFixed(2)} < ${min}`)};
  need(r.schemaVersion===1,'Unsupported schemaVersion');
  for(const k of ['primary','onPrimary','focusOnDark','contrastInk','hover','pressed']) color(r.brand[k],`brand.${k}`);
  for(const k of ['primary','hover','pressed'])ratio(r.brand[k],r.brand.onPrimary,`Brand ${k} action text`);
  for(const id of systems)need(!!r.systems[id],`Missing required system: ${id}`);
  for(const [id,s] of Object.entries(r.systems)) {
    need(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id),`Invalid system ID: ${id}`);
    need(typeof s.label==='string'&&s.label.length>0,`${id}: label required`);
    need(typeof s.expression==='string'&&s.expression.length>0,`${id}: expression required`);
    need(['compact','comfortable'].includes(s.density),`${id}: invalid density`);
    need(id!=='kor', 'Interface hosts are outside the system palette registry');
    need(['pending','proposed','approved'].includes(s.status),`${id}: invalid status`);
    if(s.status==='approved') {color(s.companion,`${id}.companion`); need(typeof s.kinCitySector==='string'&&s.kinCitySector.trim().length>0,`${id}: Kin City sector reference required`);}
    else if(s.status==='proposed') {color(s.companion,`${id}.companion`);need(s.kinCitySector===null,`${id}: proposed mapping must not claim a sector`);if(release)errors.push(`${id}: companion assignment proposed, not approved`);}
    else {need(s.companion===null&&s.kinCitySector===null,`${id}: pending mapping must not contain unapproved values`); if(release)errors.push(`${id}: companion assignment pending`);}
  }
  for(const mode of ['light','dark']) {
    const t=r.themes[mode];
    if(!t){errors.push(`Missing theme: ${mode}`);continue;}
    for(const k of ['canvas','surface','raised','text','muted','line','controlLine','focus','selection','crystalTint','materialTop','materialRim','specimenBackground','specimenText','specimenMuted','specimenControl','specimenActionText'])color(resolve(r,t[k]),`${mode}.${k}`);
    for(const k of ['success','warning','danger','info'])color(t.status[k],`${mode}.status.${k}`);
    for(const fg of ['specimenText','specimenMuted','specimenActionText'])ratio(t[fg],t.specimenBackground,`${mode} ${fg}/specimenBackground`);
    ratio(t.specimenControl,t.specimenBackground,`${mode} specimenControl/specimenBackground`,3);
    for(const k of ['facetShadow','facetFloat'])need(typeof t[k]==='string'&&t[k].length>0,`${mode}.${k}: neutral shadow required`);
    for(const bg of ['canvas','surface','raised','selection','crystalTint']) {
      for(const fg of ['text','muted'])ratio(resolve(r,t[fg]),resolve(r,t[bg]),`${mode} ${fg}/${bg}`);
      ratio(resolve(r,t.focus),resolve(r,t[bg]),`${mode} focus/${bg}`,3);
      ratio(resolve(r,t.controlLine),resolve(r,t[bg]),`${mode} control border/${bg}`,3);
      for(const k of ['success','warning','danger','info'])ratio(t.status[k],resolve(r,t[bg]),`${mode} ${k}/${bg}`);
    }
  }
  return errors;
}
export function compile(r) {
  const themes=Object.fromEntries(Object.entries(r.themes).map(([mode,t])=>[mode,Object.fromEntries(Object.entries(t).map(([k,v])=>[k,k==='status'?v:resolve(r,v)]))]));
  const palette=[r.brand.onPrimary,r.brand.contrastInk,themes.light.text,themes.dark.canvas];
  const systems=Object.fromEntries(Object.entries(r.systems).map(([id,s])=>{
    const companion=s.companion??r.brand.primary;
    return [id,{...s,effectiveCompanion:companion,onCompanion:onColor(companion,palette)}];
  }));
  // Guarantee readable text for approved swatches.
  for(const [id,s] of Object.entries(systems))if(contrast(s.effectiveCompanion,s.onCompanion)<4.5)throw Error(`${id}: companion has no readable text in the shared foreground palette`);
  return {schemaVersion:r.schemaVersion,brand:r.brand,alignment:r.alignment,systems,themes,tokens:r.tokens};
}
const lines=(obj,prefix='')=>Object.entries(obj).flatMap(([k,v])=>typeof v==='object'&&v!==null?lines(v,prefix+kebab(k)+'-'):[`  --koa-${prefix}${kebab(k)}: ${v};`]).join('\n');
export function artifacts(r) {
  const d=compile(r), header='/* Generated from registry/appearance.json. DO NOT EDIT. */\n';
  const css=header+`:root {\n${lines(d.brand,'brand-')}\n${lines(d.tokens)}\n  --koa-companion: var(--koa-brand-primary);\n  --koa-on-companion: var(--koa-brand-on-primary);\n  --koa-density: var(--koa-density-comfortable);\n}\n`+
  `:root, [data-koa-theme="light"] {\n  color-scheme: light;\n${lines(d.themes.light)}\n}\n[data-koa-theme="dark"] {\n  color-scheme: dark;\n${lines(d.themes.dark)}\n}\n`+
  Object.entries(d.systems).map(([id,s])=>`[data-koa-system="${id}"] {\n  --koa-companion: ${s.companion!==null?s.effectiveCompanion:'var(--koa-brand-primary)'};\n  --koa-on-companion: ${s.companion!==null?s.onCompanion:'var(--koa-brand-on-primary)'};\n  --koa-density: var(--koa-density-${s.density});\n}\n`).join('');
  const scss=header+Object.entries(d.brand).map(([k,v])=>`$koa-brand-${kebab(k)}: ${v};`).join('\n')+'\n$koa-systems: (\n'+Object.entries(d.systems).map(([id,s])=>`  "${id}": ("companion": ${s.effectiveCompanion}, "on-companion": ${s.onCompanion}, "status": "${s.status}"),`).join('\n')+'\n);\n';
  return {'preview-data.js':'// Generated; do not edit.\nglobalThis.koaAppearance = '+JSON.stringify(d,null,2)+';\n','tokens.json':JSON.stringify(d,null,2)+'\n','tokens.css':css,'tokens.scss':scss,'appearance.mjs':'// Generated; do not edit.\nexport const appearance = '+JSON.stringify(d,null,2)+';\nexport function getSystem(id) { if (!Object.hasOwn(appearance.systems,id)) throw new Error(`Unknown kOA system: ${id}`); return appearance.systems[id]; }\nexport function getTheme(mode) { if (!Object.hasOwn(appearance.themes,mode)) throw new Error(`Unknown theme: ${mode}`); return appearance.themes[mode]; }\n'};
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===process.argv[1]) {
  try {
    const r=registry(), errors=validate(r,{release:process.argv.includes('--release')});
    if(errors.length)throw Error(errors.join('\n'));
    const output=artifacts(r);
    if(process.argv.includes('--check')) {
      for(const [name,value] of Object.entries(output))if(!existsSync(join(root,'dist',name))||readFileSync(join(root,'dist',name),'utf8')!==value)throw Error(`Stale output: dist/${name}; run npm run build`);
      console.log('Generated outputs are current.');
    } else if(!process.argv.includes('--validate')) {
      mkdirSync(join(root,'dist'),{recursive:true});for(const [name,value] of Object.entries(output))writeFileSync(join(root,'dist',name),value);
      console.log('Built '+Object.keys(output).length+' artifacts.');
    } else console.log('Registry validation passed.');
    const pending=Object.entries(r.systems).filter(([,s])=>['pending','proposed'].includes(s.status)).map(([id])=>id);
    if(pending.length)console.log('Unapproved Kin City assignments: '+pending.join(', '));
  } catch(e){console.error(e.message);process.exitCode=1;}
}
