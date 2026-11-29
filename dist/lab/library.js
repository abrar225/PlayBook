import {compose,defaults,makePrompt,htmlSafe} from './documents.js';
const $=id=>document.getElementById(id);
const catalog=await fetch(new URL('./catalog.json',import.meta.url)).then(r=>r.json());
const esc=htmlSafe, selectors=['source','category','tech','difficulty','interaction'];
const fields={category:'Category',tech:'Technology',difficulty:'Difficulty',interaction:'Interaction'};
const detail=$('panel'),frame=$('frame'),head=$('detail-head'), pageSize=12;
let entry,config={...defaults},mode,panel='playground',agent='Universal',fileKey,prepared,revision=0;
let page=0,matches=[],paused=false,composeTimer,readTimer,rendererObserver;
const status=message=>{$('feedback').textContent=message;clearTimeout(readTimer);readTimer=setTimeout(()=>{$('feedback').textContent=''},3600)};
for(const [key,label] of Object.entries(fields)){
 const l=document.createElement('label');l.htmlFor=key;l.textContent=label;const select=document.createElement('select');select.id=key;l.append(select);$('filters').append(l);
}
function options(id){const s=$(id);if(id!=='source')s.replaceChildren(new Option('All '+fields[id].toLowerCase(),''));
 for(const val of [...new Set(catalog.map(r=>r[id]))].sort())s.append(new Option(val,val));}
selectors.forEach(options);
const index=new Map(catalog.map(e=>[e.id,[e.title,e.source,e.category,e.tech,e.desc,e.id,e.reference,...e.aliases].filter(Boolean).join(' ').toLowerCase()]));
const identifier=()=>decodeURIComponent(location.hash.slice(1)).split('/')[0];
function updateResults(reset=false){
 if(reset)page=0;const q=$('query').value.trim().toLowerCase(),criteria=selectors.map(id=>[id,$(id).value]);
 matches=catalog.filter(r=>criteria.every(([k,v])=>!v||r[k]===v)&&(q.startsWith('#')?r.id==='study-'+q.slice(1):q.split(/\s+/).every(w=>index.get(r.id).includes(w))));
 page=Math.max(0,Math.min(page,Math.ceil(matches.length/pageSize)-1));const list=$('list');list.replaceChildren();
 for(const item of matches.slice(page*pageSize,(page+1)*pageSize)){const b=document.createElement('button');b.className='result';b.dataset.id=item.id;b.setAttribute('aria-current',String(item.id===entry?.id));
 b.innerHTML='<b>'+esc(item.title)+'</b><small>'+esc(item.category)+'</small>';b.onclick=()=>select(item,true);list.append(b)}
 if(!matches.length){const p=document.createElement('p');p.className='empty';p.textContent='No matching components.';list.append(p)}
 $('count').textContent=matches.length+' '+(matches.length===1?'component':'components');$('clear').hidden=!q&&!criteria.some(a=>a[1]);$('page').textContent=matches.length?(page+1)+' / '+Math.ceil(matches.length/pageSize):'0 / 0';$('previous').disabled=!page;$('next').disabled=(page+1)*pageSize>=matches.length;
}
function filterAndSelect(){updateResults(true);if(matches.length&&!matches.includes(entry))select(matches[0],true)}
selectors.forEach(id=>$(id).onchange=filterAndSelect);$('query').oninput=filterAndSelect;$('previous').onclick=()=>{page--;updateResults()};$('next').onclick=()=>{page++;updateResults()};
$('clear').onclick=()=>{$('query').value='';selectors.forEach(k=>$(k).value='');updateResults(true)};
function select(next,changeHash=false){
 entry=next;mode=entry.initial;const hashMode=decodeURIComponent(location.hash.slice(1)).split('/')[1];if(!changeHash&&entry.modes?.some(m=>m.value===hashMode))mode=hashMode;
 config={...defaults};fileKey=null;paused=false;
 $('source-name').textContent=entry.source+'  /  '+entry.category;$('title').textContent=entry.title;$('description').textContent=entry.desc;document.title=entry.title+' · Motion Playbook';frame.title=entry.title+' live preview';
 const trigger=entry.interaction;
 $('instruction').textContent=trigger==='Scroll'?'Scroll inside the preview.':trigger==='Drag / keys'?'Drag, or focus the preview and use ← →.':trigger==='Automatic'?'Plays in the preview.':entry.kind==='section'?'Try the controls inside the section.':'Interact inside the preview.';
 if(changeHash&&identifier()!==entry.id)history.pushState(null,'','#'+entry.id);
 updateResults();buildPreview();
}
const currentConfig=()=>Object.assign({},config);
async function buildPreview(){
 clearTimeout(composeTimer);rendererObserver?.disconnect();const serial=++revision;prepared=null;$('replay').disabled=true;frame.setAttribute('aria-busy','true');head.setAttribute('aria-busy','true');renderPanel();
 try{const result=await compose(entry,currentConfig(),mode);if(serial!==revision)return;
 prepared=result;fileKey=result.files[fileKey]?fileKey:result.first;
 frame.onload=()=>{if(serial!==revision)return;frame.setAttribute('aria-busy','false');applyPause();
 if(entry.kind==='dither'){
   let canvasReady=Boolean(frame.contentDocument.querySelector('canvas'));
   rendererObserver=new MutationObserver(()=>{const ready=Boolean(frame.contentDocument?.querySelector('canvas'));if(ready!==canvasReady){canvasReady=ready;if(panel==='code')renderPanel()}});
   rendererObserver.observe(frame.contentDocument.body,{childList:true,subtree:true});
 }
 if(panel==='code')renderPanel();};
 frame.srcdoc=result.html;head.setAttribute('aria-busy','false');$('replay').disabled=false;renderPanel();}
 catch(error){if(serial!==revision)return;frame.removeAttribute('srcdoc');frame.src='about:blank';$('feedback').textContent=error.message;$('replay').disabled=false;head.setAttribute('aria-busy','false');}
}
const visible=new IntersectionObserver(entries=>{frame.dataset.inview=String(entries[0].isIntersecting);applyPause()});visible.observe(frame);
function applyPause(){frame.contentWindow?.playbookPause?.(paused||document.hidden||frame.dataset.inview==='false');$('pause').textContent=paused?'Resume':'Pause';$('pause').setAttribute('aria-pressed',String(paused))}
document.addEventListener('visibilitychange',applyPause);
$('pause').onclick=()=>{paused=!paused;applyPause()};$('replay').onclick=()=>{paused=false;buildPreview()};
$('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await $('viewport').requestFullscreen()}catch{status('Fullscreen unavailable in this browser.')}};
document.addEventListener('fullscreenchange',()=>{$('fullscreen').textContent=document.fullscreenElement?'Exit fullscreen':'Fullscreen ↗'});
document.querySelectorAll('[data-width]').forEach(b=>b.onclick=()=>{frame.style.width=b.dataset.width;document.querySelectorAll('[data-width]').forEach(n=>n.setAttribute('aria-pressed',String(n===b)))});
document.querySelectorAll('[data-panel]').forEach(b=>b.onclick=()=>{panel=b.dataset.panel;renderPanel()});
function button(text,callback,primary=false){const b=document.createElement('button');b.textContent=text;if(primary)b.className='primary';b.onclick=callback;return b}
function selectMenu(options,value,action,label){const s=document.createElement('select');s.ariaLabel=label;options.forEach(([v,t])=>s.append(new Option(t,v)));s.value=value;s.onchange=()=>action(s.value);return s}
function controls(){
 const wrap=document.createElement('div');wrap.className='controls';
 function control(key,text,type,min,max,step){
  const label=document.createElement('label'),caption=document.createElement('span'),out=document.createElement('output'),input=document.createElement('input');caption.textContent=text+' ';caption.append(out);input.type=type;if(type==='range'){input.min=min;input.max=max;input.step=step}input.value=config[key];out.textContent=config[key];input.ariaLabel=text;
  input.oninput=()=>{config[key]=type==='range'?Number(input.value):input.value;out.textContent=input.value;clearTimeout(composeTimer);composeTimer=setTimeout(buildPreview,230)};
  label.append(caption,input);wrap.append(label);
 }
 if(entry.modes?.length>1)wrap.append(selectMenu(entry.modes.map(m=>[m.value,m.label]),mode,v=>{mode=v;history.replaceState(null,'','#'+entry.id+'/'+mode);buildPreview()},'Study variation'));
 if(entry.kind==='motion'||entry.kind==='section'||entry.kind==='dither')control('accent','Ink','color');
 if(entry.kind==='motion'||(entry.kind==='section'&&entry.group==='botany')||(entry.kind==='legacy'&&mode!=='ref'&&mode!=='note'))control('duration','Cycle (seconds)','range',2,18,.5);
 if(entry.kind==='motion')control('intensity','Intensity','range',.25,1.8,.05);
 if(entry.kind==='dither'){control('scale','Cell size (px)','range',1,8,1);if(entry.shaderControls){control('speed','Speed','range',.1,2,.1);wrap.append(selectMenu(['bayer2','bayer4','bayer8','blue-noise'].map(v=>[v,v]),config.matrix,v=>{config.matrix=v;buildPreview()},'Threshold matrix'))}}
 if(wrap.childElementCount)wrap.append(button('Reset defaults',()=>{config={...defaults};buildPreview()}));else wrap.textContent='Use the controls in the live preview.';
 detail.append(wrap);
}
async function copy(value){try{await navigator.clipboard.writeText(value)}catch{const a=document.createElement('textarea');a.value=value;document.body.append(a);a.select();const ok=document.execCommand('copy');a.remove();if(!ok){status('Clipboard unavailable. Select the text to copy.');return}}status('Copied to clipboard.')}
function download(filename,blob){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000)}
function commands(){const el=document.createElement('div');el.className='commands';detail.append(el);return el}
function promptPanel(){const bar=commands(),pre=document.createElement('pre');
 const refresh=()=>pre.textContent=makePrompt(entry,config,agent,mode);
 bar.append(selectMenu(['Universal','Codex','Claude Code','Antigravity'].map(v=>[v,v==='Universal'?'Universal agent':v]),agent,v=>{agent=v;refresh()},'Coding agent'),button('Copy prompt',()=>copy(pre.textContent),true));refresh();detail.append(pre)}
function highlight(text){const re=/(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|\b(?:const|let|function|export|import|return|class|interface|async|await|if|else|for|new|type)\b)/g;let result='',pos=0;for(const m of text.matchAll(re)){result+=esc(text.slice(pos,m.index));const cls=m[0].startsWith('/')?'comment':/^['"]/.test(m[0])?'string':'key';result+='<span class="syntax-'+cls+'">'+esc(m[0])+'</span>';pos=m.index+m[0].length}return result+esc(text.slice(pos))}
function codePanel(){
 if(!prepared){detail.textContent='Preparing source files…';return}
 const pack=prepared,bar=commands(),picker=document.createElement('div');picker.className='filebar';const pre=document.createElement('pre');pre.className='source';const note=document.createElement('p');note.className='more-code';
 const show=()=>{const source=pack.files[fileKey];const limit=18000;pre.innerHTML=highlight(source.slice(0,limit));note.textContent=source.length>limit?'Showing the first 18,000 characters. Copy and download include the entire file.':'Open component.html directly in a browser. The bundle includes the source and selected configuration.'};
 const copyAll=button('Copy all code',()=>copy(pack.html),true);
 bar.append(copyAll,button('Download ZIP',async()=>{try{const {zipSync,strToU8}=await import('./vendor/zip.js');const files={};for(const [n,s] of Object.entries(pack.files))files[n]=strToU8(s);files['README.md']=strToU8('# '+entry.title+'\n\nOpen component.html in a modern browser. It is self-contained. settings.js shows the values embedded before initialization.\n\n'+(entry.install?'For a React project initialized with shadcn, run '+entry.install+' and use the included example and theme.\n':'')+'\n'+entry.desc+'\n'+entry.license);const bytes=zipSync(files);download(entry.id+'.zip',new Blob([bytes],{type:'application/zip'}));status('Bundle downloaded.')}catch(err){status(err.message)}}),button('Download HTML',()=>download(entry.id+'.html',new Blob([pack.html],{type:'text/html'}))));
 const names=[...new Set([pack.first,'settings.js','component.html',...Object.keys(pack.files)])];picker.append(selectMenu(names.map(v=>[v,v]),fileKey,v=>{fileKey=v;show()},'Source file'),button('Copy file',()=>copy(pack.files[fileKey])));detail.append(document.createElement('p'),picker,pre,note);show();
 if(entry.kind==='dither'&&frame.contentDocument?.querySelector('canvas')){for(const format of ['png','svg','css'])bar.append(button('Export '+format.toUpperCase(),async()=>{try{const blob=await frame.contentWindow.exportFrame(format);download(entry.id+'.'+format,blob)}catch(e){status(e.message)}}))}
}
function docsPanel(){const dl=document.createElement('dl');dl.className='meta';
 function add(name,value){const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=name;if(value instanceof Node)dd.append(value);else dd.textContent=value;dl.append(dt,dd)}
 add('Technique',entry.desc);add('Renderer',entry.tech);add('Input',entry.interaction);add('Difficulty',entry.difficulty);
 if(entry.kind==='legacy')add('Production tool',entry.reference+(mode==='note'?' · The preview illustrates the underlying browser behavior.':' · The Playbook demo runs with browser APIs.'));
 if(entry.kind==='motion')add('Reference scene',entry.reference+' · Original reconstruction from the recorded scene.');
 if(entry.kind==='section')add('Design reference',entry.reference+' · Independent study of the section pattern.');
 if(entry.install)add('Install',entry.install);
 add('Usage',entry.kind==='section'?'Use as a self-contained responsive section. Local sample interactions run entirely in your browser.':'Open the standalone HTML or integrate the source files into your project.');
 add('Accessibility','Keyboard focus, responsive sizing and system reduced-motion support. The preview can be paused or replayed.');add('Performance','One active preview document. Switching studies disposes the previous document.');add('Attribution',entry.license);
 if(entry.url){const a=document.createElement('a');a.href=entry.url;a.target='_blank';a.rel='noopener';a.textContent='Open source reference ↗';add('Source',a)}detail.append(dl)}
function renderPanel(){detail.replaceChildren();document.querySelectorAll('[data-panel]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.panel===panel)));if(panel==='playground')controls();if(panel==='prompt')promptPanel();if(panel==='code')codePanel();if(panel==='docs')docsPanel()}
function route(){const params=new URLSearchParams(location.search);if(params.has('collection')&&selectors.includes('source'))$('source').value=params.get('collection');if(params.has('q'))$('query').value=params.get('q');updateResults();const target=catalog.find(e=>e.id===identifier())||matches[0]||catalog[0];page=Math.max(0,Math.floor(matches.indexOf(target)/pageSize));select(target)}
window.addEventListener('popstate',route);route();
