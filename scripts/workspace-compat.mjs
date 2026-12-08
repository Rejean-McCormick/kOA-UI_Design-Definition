import {readFileSync,writeFileSync} from 'node:fs';
const root=new URL('../',import.meta.url);
const a=JSON.parse(readFileSync(new URL('dist/tokens.json',root),'utf8'));
const roles={background:'canvas',foreground:'text',card:'surface','card-foreground':'text',popover:'raised','popover-foreground':'text',secondary:'raised','secondary-foreground':'text',muted:'raised','muted-foreground':'muted',accent:'selection','accent-foreground':'text',border:'line',input:'controlLine',ring:'focus'};
function hsl(hex){const [r,g,b]=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255);const max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min,l=(max+min)/2;let h=0,s=0;if(d){s=d/(1-Math.abs(2*l-1));h=max===r?((g-b)/d+6)%6:max===g?(b-r)/d+2:(r-g)/d+4;}return `${(h*60).toFixed(3)} ${(s*100).toFixed(3)}% ${(l*100).toFixed(3)}%`;}
let css='/* Generated from canonical Facet tokens; legacy Tailwind HSL compatibility. */\n';
for(const mode of ['light','dark']){const t=a.themes[mode];const vals=Object.fromEntries(Object.entries(roles).map(([key,value])=>[key,t[value]]));Object.assign(vals,{primary:a.brand.primary,'primary-foreground':a.brand.onPrimary,destructive:t.status.danger,'destructive-foreground':t.canvas});css+=(mode==='light'?':root':':root[data-koa-theme="dark"]')+' {\n'+Object.entries(vals).map(([key,value])=>`  --${key}: ${hsl(value)};\n`).join('')+'  --radius: var(--koa-facet-control-radius);\n  --brand: var(--koa-brand-primary);\n  --brand-text: var(--koa-brand-on-primary);\n}\n';}
const target=new URL('adapters/react/facet-tailwind-compat.css',root);
if(process.argv.includes('--check')){if(readFileSync(target,'utf8')!==css)throw Error('Stale Facet workspace compatibility CSS');}else writeFileSync(target,css);

// Project the existing contextual preference catalog; the permanent brand is never copied into editable definitions.
const pref=JSON.parse(readFileSync(new URL('registry/koali-presentation-accents.json',root),'utf8'));
const accents=pref.accents.map(({id,label,color,colorRef})=>({id,label,color:colorRef==='brand.primary'?a.brand.primary.toLowerCase():color}));
if(!accents.every(x=>/^#[0-9a-f]{6}$/i.test(x.color))||new Set(accents.map(x=>x.id)).size!==accents.length||new Set(accents.map(x=>x.color.toLowerCase())).size!==accents.length||!accents.some(x=>x.id===pref.default_accent&&x.color.toLowerCase()===a.brand.primary.toLowerCase()))throw Error('Invalid contextual accent registry');
const projected=JSON.stringify({$schema:'../../contracts/koa/accent-palette.schema.json',schema_version:pref.schema_version,default_accent:pref.default_accent,accents},null,2)+'\n';
const accentTarget=new URL('dist/koali-presentation-accents.json',root);
if(process.argv.includes('--check')){if(readFileSync(accentTarget,'utf8')!==projected)throw Error('Stale contextual accent catalog');}else writeFileSync(accentTarget,projected);
