import fs from 'node:fs/promises';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {build,transform} from 'esbuild';
import {C,T} from '../dist/reference.js';
import {studies} from '../dist/studies.js';
const lab='dist/lab', vendor=lab+'/vendor', entries=lab+'/sources';
await Promise.all([fs.mkdir(vendor,{recursive:true}),fs.mkdir(entries,{recursive:true})]);
const read=p=>fs.readFile(p,'utf8');
const json=async p=>JSON.parse(await read(p));
const write=(p,v)=>fs.writeFile(p,v);
const stripExport=s=>s.replace(/export function init\b/,'function init');
const records=await Promise.all(['motion','dither','section'].map(k=>json('src/'+k+'-catalog.json')));
const adapt=await transform(await read('src/registry.ts'),{loader:'ts',format:'esm'});
const {validateRegistry}=await import('data:text/javascript;base64,'+Buffer.from(adapt.code).toString('base64'));
const legacy=Array.from({length:Math.max(T.length,...studies.map(s=>s.entry))},(_,i)=>{
 const available=studies.filter(s=>s.entry===i+1),s=available[0],t=T[i]??[s.category,s.name,s.desc,s.lib,'',null];
 const modes=[...(t[5]?[{value:'ref',label:'Original preview'}]:[]),...available.map(s=>({value:String(s.sourceId),label:s.name}))];
 if(!modes.length)modes.push({value:'note',label:'Browser technique study'});
 return {id:'study-'+(i+1),title:t[1],kind:'legacy',source:'Original playbook',category:C[t[0]][1],key:String(i+1),group:'legacy',tech:'Browser APIs',interaction:s?.trigger??(t[4]?.includes('s')?'Scroll':t[4]?.includes('p')?'Pointer':'Automatic'),difficulty:'Intermediate',desc:t[2],aliases:available.map(s=>s.name),license:'Supplied Playbook study · photo credits included where used',modes,initial:i===42?'92':modes[0].value,reference:t[3]};
});
const catalog=validateRegistry([...records[0],...records[1],...records[2],...legacy]);
await write(lab+'/catalog.json',JSON.stringify(catalog));
await write(lab+'/legacy.json',JSON.stringify({entries:T,studies}));
const old=await read('dist/playbook.js');
const between=(a,b)=>{const i=old.indexOf(a),j=old.indexOf(b,i);if(i<0||j<0)throw Error('Preview source changed: '+a);return old.slice(i,j)};
const reference=between('const root=document.documentElement;','async function copyText(').replace("if(st.dataset.mode!=='ref'){mountStudio(st);return}","").replace("const t=T[+st.dataset.i]","const t=window.playbookSettings.legacyEntry");
const interaction=between("document.addEventListener('input',e=>{const t=e.target","const io=new IntersectionObserver(");
await write(vendor+'/reference-runtime.js',"const reduced=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;\n"+reference+"\n"+interaction+"\n"+await read('src/reference-boot.js'));
let studio=stripExport(await read('dist/studios.js'));
for(const name of ['garden','flower']){const data=await fs.readFile('dist/assets/'+name+'.webp');studio=studio.replace('assets/'+name+'.webp','data:image/webp;base64,'+data.toString('base64'))}
await write(vendor+'/studio-runtime.js',studio+'\n'+await read('src/studio-boot.js'));
execFileSync(process.execPath,['node_modules/@tailwindcss/cli/dist/index.mjs','-i','src/theme.css','-o',vendor+'/dither.css','--minify'],{stdio:'inherit'});
await build({entryPoints:['src/entry.tsx'],bundle:true,minify:true,outfile:vendor+'/dither.js',jsx:'automatic',target:'es2022',define:{'process.env.NODE_ENV':'"production"'},legalComments:'eof'});
await build({stdin:{contents:'export {zipSync,strToU8} from "fflate";',resolveDir:process.cwd()},bundle:true,format:'esm',minify:true,outfile:vendor+'/zip.js',legalComments:'eof'});
const license=await read('src/LICENSE-dithercn.txt');
const credits=await read('dist/assets/credits.txt');

const notices=[];
for(const dep of Object.keys((await json('package-lock.json')).packages).filter(p=>p.startsWith('node_modules/')&&!p.slice(13).includes('node_modules/'))){
 const pkg=await json(dep+'/package.json').catch(()=>null);if(!pkg||pkg.dev||!(/^(react|scheduler|radix|@radix|clsx|tailwind-merge|@floating-ui|use-|aria-hidden|react-style|detect-node|tslib|get-nonce|fflate|tailwindcss)/.test(pkg.name)))continue;
 for(const file of ['LICENSE','LICENSE.txt','LICENSE.md','license','License']){
  try{notices.push(pkg.name+' '+pkg.version+'\n'+await read(dep+'/'+file));break}catch{}
 }
}
await write(vendor+'/notices.txt',[license,credits,...notices].join('\n\n'));
for(const r of records[1]){
 const paths=new Map();
 async function include(filename){
  if(paths.has(filename))return;
  const content=await read('src/'+filename);paths.set(filename,content);
  for(const m of content.matchAll(/(?:from|import)\s*["'](@\/[^"']+|\.\.?\/[^"']+)["']/g)){
    const p=m[1].startsWith('@/')?m[1].slice(2):path.posix.join(path.posix.dirname(filename),m[1]);if([...paths.keys()].includes(p))continue;
    for(const trial of [p+'.ts',p+'.tsx',p+'/index.ts',p]){if(await fs.stat('src/'+trial).then(s=>s.isFile(),()=>false)){await include(trial);break}}
  }
 }
 await include('examples/'+r.key+'.tsx');
 const files=Object.fromEntries(paths);files['LICENSE-dithercn.txt']=license;
 await write(entries+'/'+r.id+'.json',JSON.stringify(files));
}
const totals=Object.fromEntries(['motion','dither','section','legacy'].map(k=>[k,catalog.filter(e=>e.kind===k).length]));
if(JSON.stringify(Object.values(totals))!=='[77,63,41,165]')throw Error('Coverage changed '+JSON.stringify(totals));
console.log('Validated '+catalog.length+' entries:',totals);

