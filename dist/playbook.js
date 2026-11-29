import { C, T } from './reference.js';
import { studies } from './studies.js';
import { init } from './studios.js';

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const pad = n => String(n).padStart(2, '0');
const escape = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const R = [
  'Choose motion that explains the content or confirms an action.',
  'Let page scroll drive scroll studies in both directions.',
  'Cycle timed previews while visible. Give direct input priority.',
  'Respect reduced motion and provide keyboard and touch controls.',
  'Prefer transform and opacity. Measure paint cost for filters and canvas.',
  'Release timers, observers and graphics resources when a preview leaves.'
];
const variants = new Map();
const legacySelection = new Set();
try { for (const id of JSON.parse(localStorage.getItem('motion-playbook-02') || '[]')) legacySelection.add(id); } catch {}
const selected = new Set();
for (const study of studies) {
  const i = study.entry - 1;
  if (!variants.has(i)) variants.set(i, []);
  variants.get(i).push(study);
  if (!T[i]) T[i] = [study.category, study.name, study.desc, study.lib, '', null];
  if (legacySelection.has(study.sourceId)) selected.add(i);
}
try { const saved = JSON.parse(localStorage.getItem('playbook-selected')); if (Array.isArray(saved)) {selected.clear(); saved.forEach(i=>selected.add(i));} } catch {}
const app = document.getElementById('app');
const categories = Object.keys(C);
const views = new Map();
const toolNotes = new Map([[113,99],[115,112],[116, null],[114,null]]);
const artwork = new CSSStyleSheet();
const skin = await fetch(new URL('./studios.css', import.meta.url));
if (!skin.ok) throw new Error('Could not load specimen styles');
await artwork.replace(await skin.text());

function initialMode(i) {
  const list = variants.get(i) || [];
  if (i===42) return '92'; // Use the stable single-surface flip as the default.
  return T[i][5]!=null ? 'ref' : String(list[0]?.sourceId || 'note');
}
function getVariant(i, mode) {
  return variants.get(i)?.find(s => String(s.sourceId)===mode);
}
function instructions(i,mode) {
  const study=getVariant(i,mode);
  if(study)return ({Scroll:'Scroll the page to drive the preview.',Click:'Tap the control or watch its automatic cycle.',Drag:'Drag the control to explore the range.','Hover / touch':'Move your pointer or touch the preview.',Automatic:'Cycles while the preview is visible.'})[study.trigger];
  const t=T[i];
  if(mode==='note')return 'Implementation reference';
  if(t[4].includes('s'))return 'Scroll the page to drive this preview.';
  if(t[4].includes('p'))return 'Move your pointer or finger over the preview.';
  return 'Watch the preview or try its controls.';
}
function row(i,position) {
  const [c,title,desc,lib,,markup,snippet]=T[i],list=variants.get(i)||[],mode=initialMode(i);
  const opts=[...(markup!=null?[['ref','Original preview']]:[]),...list.map(s=>[String(s.sourceId),s.name])];
  const picker=opts.length>1?`<div class="options"><label for="v${i}">Variation</label><select id="v${i}" data-picker="${i}">${opts.map(([v,name])=>`<option value="${v}" ${mode===v?'selected':''}>${escape(name)}</option>`).join('')}</select></div>`:'';
  const stage=mode==='note'?`<div class="st cn"><code>${escape(snippet||'')}</code></div>${toolNotes.get(i)!=null?`<a href="#e${toolNotes.get(i)+1}">See working study →</a>`:''}`:`<div class="st" data-i="${i}" data-mode="${mode}" data-f="${T[i][4]}"></div>`;
  return `<article class="fx ${position%2?'alt':''}" id="e${i+1}" data-entry="${i}" data-category="${c}"><div class="tx2"><span class="idx">${pad(i+1)}</span><h3>${escape(title)}</h3><p class="description">${escape(getVariant(i,mode)?.desc||desc)}</p><span class="hint">${instructions(i,mode)}</span>${picker}</div><div class="vis">${stage}</div><div class="ft"><span class="tech">◇ ${escape(getVariant(i,mode)?.lib||lib)}</span><div class="row-actions"><button data-save="${i}" aria-label="Shortlist ${escape(title)}" aria-pressed="${selected.has(i)}">${selected.has(i)?'★':'☆'}</button><a class="detail-link" data-detail="${i+1}" href="library.html#study-${i+1}/${mode}">Playground ↗</a><button class="cb" data-n="${i+1}">Copy prompt →</button></div></div></article>`;
}
app.innerHTML=categories.map((c,k)=>{
 const ids=T.map((t,i)=>t[0]===c?i:-1).filter(i=>i>=0);
 const tags=[...new Set(ids.map(i=>T[i][3]))].slice(0,4);
 return `<section id="${c}" class="row"><span class="lb">${pad(k+1)} — ${C[c][0]}</span><h2>${C[c][1]}</h2><p>${C[c][2]}</p></section><div class="cells">${tags.map(t=>`<span>◇ ${escape(t)}</span>`).join('')}</div>${ids.map(row).join('')}`;
}).join('')+`<section id="rules" class="row"><span class="lb">16 — Rules</span><h2>Rules for your AI agent</h2><p>Copy these with the studies you shortlist.</p></section><div class="rules">${R.map((r,i)=>`<div><b>RULE ${pad(i+1)}</b>${r}</div>`).join('')}</div><section class="row cta"><h2>Pick five. Ship them well.</h2><div class="btns"><button class="bt k cb" data-n="0">Copy agent brief</button><a class="bt" href="#top">Back to top ↑</a></div></section><div class="foot"><span>MOTION PLAYBOOK</span><a href="assets/credits.txt">Image credits</a></div>`;
document.getElementById('cnt').textContent=T.length;
const search=document.getElementById('find');
function filter() {
 const q=search.value.toLowerCase().trim(),found=new Set();let count=0;
 for(const card of document.querySelectorAll('[data-entry]')){
  const i=+card.dataset.entry,all=[...T[i].slice(0,4),...(variants.get(i)||[]).flatMap(s=>[s.name,s.lib,s.use])].join(' ').toLowerCase();
  card.hidden=q.startsWith('#')?String(i+1)!==q.slice(1):!all.includes(q);
  if(!card.hidden){count++;found.add(card.dataset.category)}
 }
 for(const c of categories){const section=document.getElementById(c);section.hidden=section.nextElementSibling.hidden=!found.has(c)}
 document.getElementById('results').textContent=q?(count?count+' found':'No matches'):'';
}
search.addEventListener('input',filter);
document.querySelectorAll('nav a,.btns a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{if(search.value){search.value='';filter()}}));
function mountStudio(host){
 halt(host);host.innerHTML='';host.className='st studio';
 const holder=document.createElement('div');holder.style.cssText='width:100%;height:100%';host.append(holder);
 const study=getVariant(+host.dataset.i,host.dataset.mode);
 if(!study)return;
 if(study.category==='pp')holder.dataset.paper='';
 const shadow=holder.attachShadow({mode:'open'});shadow.adoptedStyleSheets=[artwork];shadow.innerHTML='<div class="stage" tabindex="0"><span class="hint"></span></div>';
 const stage=shadow.firstElementChild;stage.setAttribute('aria-label',study.name+' preview');
 const demo=init(stage,study);let timer=0,busy=0;
 function cycle(){if(!host._vis||document.hidden||reduced())return;if(Date.now()>=busy&&!shadow.activeElement)demo.play();timer=setTimeout(cycle,5300)}
 function engage(){busy=Date.now()+5000;demo.interrupt()}
 stage.addEventListener('pointerdown',engage,true);stage.addEventListener('keydown',engage,true);
 stage.addEventListener('pointermove',()=>{if(study.trigger==='Hover / touch')busy=Date.now()+4500});
 if(study.trigger!=='Scroll'){if(!reduced())timer=setTimeout(cycle,450);else if(study.trigger==='Automatic')demo.play()}
 host._cleanup=()=>{clearTimeout(timer);demo.dispose();holder.remove()};
}
app.addEventListener('change',e=>{
 const picker=e.target.closest('[data-picker]');if(!picker)return;
 const i=+picker.dataset.picker,card=picker.closest('article'),st=card.querySelector('.st');
 halt(st);st.dataset.mode=picker.value;views.set(i,picker.value);
 card.querySelector('[data-detail]').href='library.html#study-'+(i+1)+'/'+picker.value;
 const study=getVariant(i,picker.value);
 card.querySelector('.description').textContent=study?.desc||T[i][2];card.querySelector('.tx2 .hint').textContent=instructions(i,picker.value);
 card.querySelector('.tech').textContent='◇ '+(study?.lib||T[i][3]);if(st._vis)mount(st);
});
function spec(i){const s=getVariant(i,views.get(i)||initialMode(i));return `#${i+1} ${T[i][1]}${s&&s.name!==T[i][1]?' — '+s.name:''}\n${s?.desc||T[i][2]}\nSuggested implementation: ${s?.lib||T[i][3]}.${s?' Use: '+s.use+'. Trigger: '+s.trigger+'.':''}`;}
const root=document.documentElement;
{const tj=n=>Array.from({length:n+1},(_,i)=>i/n*100);root.style.setProperty('--torn','polygon('+tj(24).map(x=>`${x.toFixed(1)}% ${(Math.random()*3.2).toFixed(1)}%`).join(',')+','+tj(24).reverse().map(x=>`${x.toFixed(1)}% ${(96.5+Math.random()*3.5).toFixed(1)}%`).join(',')+')')}
function setP(st,p){st.style.setProperty('--p',p.toFixed(3));st.querySelectorAll('.w').forEach((w,i,a)=>w.style.opacity=i/a.length<p*1.05-.05?1:.2)}
function sdrive(){const H=innerHeight;document.querySelectorAll('.st[data-f*=s]').forEach(st=>{const r=st.getBoundingClientRect();if(r.bottom<0||r.top>H||!st.firstChild)return;setP(st,Math.min(1,Math.max(0,(H-r.top)/(H+r.height))))})}
function halt(st){st._cleanup?.();st._cleanup=null;cancelAnimationFrame(st._r);clearInterval(st._iv);clearInterval(st._at);clearTimeout(st._lp)}
function auto(st){if(st._u||st.contains(document.activeElement))return;st._k=(st._k||0)+1;const q=s=>st.querySelector(s),tb=q('.tb'),ac=st.querySelectorAll('.acc .tg'),b=q('[data-a=rip]')||q('[data-a=bub]')||q('[data-a=jelly]')||q('[data-a=pop]');
if(tb)A.tab(st,tb.children[st._k%3+1]);else if(ac.length)ac.forEach((x,i)=>x.classList.toggle('o',i==st._k%2));else if(q('.fl2'))A.flip(st);else if(b){const r=b.getBoundingClientRect();A[b.dataset.a](st,b,{clientX:r.left+r.width/2,clientY:r.top+r.height/2})}else st.classList.toggle('o')}
function ghost(){if(reduced())return;const t=performance.now()/1e3;document.querySelectorAll('.st[data-f]').forEach(st=>{if(st.dataset.mode!=='ref'||!st._vis||st._u||!/[pc]/.test(st.dataset.f)||!st.onpointermove)return;const r=st.getBoundingClientRect(),x=r.left+r.width/2+Math.cos(t*.9)*r.width*.34,y=r.top+r.height/2+Math.sin(t*1.3)*r.height*.3;st.onpointermove({g:1,clientX:x,clientY:y,target:document.elementFromPoint(x,y)||st})})}
document.addEventListener('pointerdown',e=>{const s=e.target.closest('.st');if(s){s._u=1;clearTimeout(s._ut);s._ut=setTimeout(()=>s._u=0,6000)}});
function cv(st){const c=st.querySelector('canvas');c.width=st.clientWidth;c.height=st.clientHeight;return[c.getContext('2d'),c.width,c.height,getComputedStyle(st).color]}
function loop(st,f){(function g(){f();if(!reduced())st._r=requestAnimationFrame(g)})()}
const K={parts,
wave(st){const[x,w,h,col]=cv(st);let t=0;loop(st,()=>{t+=.03;x.clearRect(0,0,w,h);x.fillStyle=col;const m=st._t||{x:-99,y:-99};for(let i=10;i<w;i+=16)for(let j=10;j<h;j+=16){const d=Math.hypot(i-m.x,j-m.y),r=2+Math.sin(i*.04+j*.03+t*3)*1.2+Math.max(0,1-d/90)*4;x.beginPath();x.arc(i,j,Math.max(.4,r),0,6.28);x.fill()}})},
warp(st){const[x,w,h,col]=cv(st),S=Array.from({length:90},()=>({a:Math.random()*6.28,z:Math.random()}));x.strokeStyle=col;loop(st,()=>{x.clearRect(0,0,w,h);S.forEach(s=>{const z0=s.z;s.z-=.012;if(s.z<=0){s.z=1;s.a=Math.random()*6.28;return}const r0=(1/s.z-1)*14,r1=(1/z0-1)*14;x.globalAlpha=1-s.z;x.beginPath();x.moveTo(w/2+Math.cos(s.a)*r1,h/2+Math.sin(s.a)*r1);x.lineTo(w/2+Math.cos(s.a)*r0,h/2+Math.sin(s.a)*r0);x.stroke()});x.globalAlpha=1})},
bub(st){const[x,w,h,col]=cv(st),B=Array.from({length:26},()=>({x:Math.random()*w,y:Math.random()*h,r:4+Math.random()*14,v:.3+Math.random()*.9,p:Math.random()*6}));let t=0;x.strokeStyle=col;x.fillStyle=col;x.lineWidth=1.2;loop(st,()=>{t+=.03;x.clearRect(0,0,w,h);B.forEach(b=>{b.y-=b.v;if(b.y<-20){b.y=h+20;b.x=Math.random()*w}const bx=b.x+Math.sin(t+b.p)*8;x.globalAlpha=.55;x.beginPath();x.arc(bx,b.y,b.r,0,6.28);x.stroke();x.globalAlpha=.4;x.beginPath();x.arc(bx-b.r*.35,b.y-b.r*.35,b.r*.2,0,6.28);x.fill()});x.globalAlpha=1})},
pxt(st){const[x,w,h,col]=cv(st),o=document.createElement('canvas');let t=0;loop(st,()=>{t+=.012;const s=Math.max(1,Math.round(1+11*Math.abs(Math.sin(t))**2)),sw=Math.ceil(w/s),sh=Math.ceil(h/s);o.width=sw;o.height=sh;const q=o.getContext('2d');q.fillStyle=col;q.font=`500 ${Math.round(Math.min(sh*.5,sw*.24))}px Geist,system-ui`;q.textAlign='center';q.textBaseline='middle';q.fillText('PIXEL',sw/2,sh/2);x.clearRect(0,0,w,h);x.imageSmoothingEnabled=false;x.drawImage(o,0,0,sw*s,sh*s)})},
boid(st){const[x,w,h,col]=cv(st),B=Array.from({length:34},()=>({x:Math.random()*w,y:Math.random()*h,a:Math.random()*6.28}));x.fillStyle=col;loop(st,()=>{x.clearRect(0,0,w,h);const m=st._t||{x:w/2,y:h/2};B.forEach(b=>{let d=Math.atan2(m.y-b.y,m.x-b.x)-b.a;d=Math.atan2(Math.sin(d),Math.cos(d));b.a+=d*.04+Math.sin(b.x*.05+b.y*.03)*.05;b.x=(b.x+Math.cos(b.a)*1.6+w)%w;b.y=(b.y+Math.sin(b.a)*1.6+h)%h;x.save();x.translate(b.x,b.y);x.rotate(b.a);x.beginPath();x.moveTo(7,0);x.lineTo(-5,3.5);x.lineTo(-5,-3.5);x.fill();x.restore()})})},
globe(st){const[x,w,h,col]=cv(st),P=[];for(let i=0;i<220;i++){const y=1-i/110,r=Math.sqrt(1-y*y),a=i*2.4;P.push([Math.cos(a)*r,y,Math.sin(a)*r])}let t=0;x.fillStyle=col;loop(st,()=>{const m=st._t;t+=.01+(m?(m.x/w-.5)*.04:0);x.clearRect(0,0,w,h);const R=Math.min(w,h)*.38,c=Math.cos(t),s=Math.sin(t);P.forEach(p=>{const X=p[0]*c-p[2]*s,Z=p[0]*s+p[2]*c;x.globalAlpha=.25+.75*(Z+1)/2;x.fillRect(w/2+X*R,h/2+p[1]*R,2.2,2.2)});x.globalAlpha=1})},
rib(st){const[x,w,h,col]=cv(st),Pt=[];x.strokeStyle=col;x.lineCap='round';loop(st,()=>{const m=st._t;if(m)Pt.push({x:m.x,y:m.y});if(Pt.length>34||(!m&&Pt.length))Pt.shift();x.clearRect(0,0,w,h);for(let i=1;i<Pt.length;i++){x.lineWidth=i/3.4;x.globalAlpha=i/Pt.length;x.beginPath();x.moveTo(Pt[i-1].x,Pt[i-1].y);x.lineTo(Pt[i].x,Pt[i].y);x.stroke()}x.globalAlpha=1})}};
function scr(e){const t=e.dataset.t;let f=0;clearInterval(e._i);e._i=setInterval(()=>{e.textContent=[...t].map((c,i)=>i<f/2?c:'#@$%&*+?'[Math.random()*8|0]).join('');if(++f>t.length*2)clearInterval(e._i)},35)}
const count=c=>{clearInterval(c._i);let k=0,to=+c.dataset.to;c._i=setInterval(()=>{k+=to/40;c.textContent=Math.round(Math.min(k,to));if(k>=to)clearInterval(c._i)},30)};
function parts(st){const c=st.querySelector('canvas'),x=c.getContext('2d'),w=c.width=st.clientWidth,hh=c.height=st.clientHeight,col=getComputedStyle(st).color;
const P=Array.from({length:70},()=>({x:Math.random()*w,y:Math.random()*hh,vx:Math.random()-.5,vy:Math.random()-.5}));
(function f(){const m=st._t||{x:-99,y:-99};x.clearRect(0,0,w,hh);x.fillStyle=col;P.forEach(p=>{const dx=p.x-m.x,dy=p.y-m.y,d=Math.hypot(dx,dy)||1;if(d<70){p.x+=dx/d*2.5;p.y+=dy/d*2.5}p.x=(p.x+p.vx+w)%w;p.y=(p.y+p.vy+hh)%hh;x.fillRect(p.x,p.y,3,3)});if(!reduced())st._r=requestAnimationFrame(f)})()}
function mount(st){if(st.dataset.mode!=='ref'){mountStudio(st);return}const t=T[+st.dataset.i],f=t[4]||'';
halt(st);st.className='st';st.removeAttribute('style');st._t=null;st._l=null;st._u=0;
st.innerHTML=t[5];
st.querySelectorAll('[data-sp]').forEach(e=>e.innerHTML=[...e.dataset.sp].map((c,i)=>`<span style="--i:${i}">${c==' '?'&nbsp;':c}</span>`).join(''));
st.querySelectorAll('.scr').forEach(e=>{e.onpointerenter=e.onclick=()=>scr(e);scr(e)});
st.querySelectorAll('.ct').forEach(count);
if(f.includes('s'))sdrive();
if(f.includes('c'))K[st.querySelector('canvas').dataset.k||'parts'](st);
if(f.includes('r'))A.pre(st);
if(f.includes('g'))A.grid(st);
if(/\b(sp|rvi|tq|ls|ct|scr|gd|pxd|bl3)\b|data-a=pre/.test(t[5]))if(!reduced())st._lp=setTimeout(()=>st._vis&&!st.contains(document.activeElement)&&mount(st),5600);
if(/data-a=(tg|toast|tab|rip|flip|bub|jelly|pop)|\b(rl|acc|bf|tt|hd|mmo)\b/.test(t[5]))if(!reduced())st._at=setInterval(()=>auto(st),2400);
requestAnimationFrame(()=>requestAnimationFrame(()=>st.classList.add('in')))}
const A={bub:(st,a,e)=>{const r=st.getBoundingClientRect();for(let i=0;i<10;i++){const s=document.createElement('i'),z=8+Math.random()*16;s.className='bw';s.style.cssText=`left:${e.clientX-r.left+(Math.random()-.5)*30}px;top:${e.clientY-r.top}px;width:${z}px;height:${z}px;--dx:${(Math.random()-.5)*50}px;animation-delay:${i*60}ms`;st.append(s);setTimeout(()=>s.remove(),1900)}},
jelly:(st,a)=>{a.classList.remove('jl');a.offsetWidth;a.classList.add('jl')},
pop:(st,a,e)=>{const r=st.getBoundingClientRect();for(let i=0;i<14;i++){const s=document.createElement('i'),k=i/14*6.28+Math.random()*.4,d=40+Math.random()*40;s.className='ps';s.style.cssText=`left:${e.clientX-r.left}px;top:${e.clientY-r.top}px;--dx:${Math.cos(k)*d}px;--dy:${Math.sin(k)*d}px;background:hsl(${i*26} ${i%2?30:70}% 55%);border-radius:${i%3?'50%':'2px'}`;st.append(s);setTimeout(()=>s.remove(),800)}},
tg:(st,a)=>(a.closest('.tg')||st).classList.toggle('o'),
toast:st=>{st.classList.add('o');setTimeout(()=>st.classList.remove('o'),1800)},
tab:(st,a)=>{st.style.setProperty('--t',a.dataset.i);st.querySelectorAll('.tb button').forEach(b=>b.classList.toggle('on2',b===a))},
rip:(st,a,e)=>{const r=a.getBoundingClientRect(),s=document.createElement('s');s.style.left=e.clientX-r.left+'px';s.style.top=e.clientY-r.top+'px';a.append(s);setTimeout(()=>s.remove(),600)},
pre:st=>{const c=st.querySelector('.cv'),n=c.querySelector('b');clearInterval(st._iv);c.style.transition='none';c.style.transform='none';c.offsetWidth;c.style.transition='';let k=0;st._iv=setInterval(()=>{k=Math.min(100,k+1+(Math.random()*9|0));n.textContent=k;if(k>99){clearInterval(st._iv);setTimeout(()=>c.style.transform='translateY(-100%)',250)}},50)},
grid:(st,a,e)=>{const d=[...st.querySelectorAll('.gd i')],o=(e&&e.target.closest('.gd i'))||d[13],r=o.getBoundingClientRect();d.forEach(i=>{const q=i.getBoundingClientRect(),k=Math.hypot(q.left-r.left,q.top-r.top);i.style.animation='none';i.offsetWidth;i.style.animation=`gp .6s ${k*4}ms`})},
flip:st=>{const l=st.querySelector('.fl2'),k=[...l.children],a=k.map(e=>e.getBoundingClientRect().top);l.append(k[0]);k.forEach((e,i)=>{e.style.transition='none';e.style.transform=`translateY(${a[i]-e.getBoundingClientRect().top}px)`});l.offsetWidth;k.forEach(e=>{e.style.transition='transform .6s cubic-bezier(.2,.8,.2,1)';e.style.transform=''})}};
async function copyText(text){
 try{await navigator.clipboard.writeText(text);return true}catch{
 const box=document.createElement('textarea');box.value=text;box.style.cssText='position:fixed;left:-9999px';document.body.append(box);box.select();const ok=document.execCommand('copy');box.remove();return ok}
}
document.addEventListener('click',async e=>{
 const save=e.target.closest('[data-save]');if(save){const i=+save.dataset.save;selected.has(i)?selected.delete(i):selected.add(i);save.setAttribute('aria-pressed',selected.has(i));save.textContent=selected.has(i)?'★':'☆';try{localStorage.setItem('playbook-selected',JSON.stringify([...selected]))}catch{}return}
 const b=e.target.closest('.cb');if(b){if(b.dataset.c)return;const n=+b.dataset.n,old=b.textContent;b.dataset.c=1;const entries=n?[spec(n-1)]:[...selected].sort((a,b)=>a-b).map(spec);const ok=await copyText([...entries,'Implementation rules',...R].join('\n\n'));b.textContent=ok?'Copied ✓':'Copy unavailable';setTimeout(()=>{b.textContent=old;delete b.dataset.c},1400);return}
const a=e.target.closest('[data-a]');if(a)A[a.dataset.a](a.closest('.st'),a,e)});
document.addEventListener('input',e=>{const t=e.target;if(t.type=='range')t.parentNode.style.setProperty('--r',t.value+'%')});
document.querySelectorAll('.st[data-f]').forEach(st=>{const f=st.dataset.f;if(!/[pc]/.test(f))return;
st.onpointermove=e=>{if(!e.g)st._u=1;const r=st.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,s=st.style;
st._t={x,y};s.setProperty('--x',x+'px');s.setProperty('--y',y+'px');s.setProperty('--u',x/r.width);s.setProperty('--w',y/r.height);
st.classList.toggle('on',!!e.target.closest('.hv'));
const li=e.target.closest('li');if(li)s.setProperty('--pc',li.style.getPropertyValue('--c'));st.classList.toggle('hl',!!li);st.querySelectorAll('.pl li').forEach(x=>x.classList.toggle('on3',x===li));
st.querySelectorAll('.lp span').forEach(q=>{const b=q.getBoundingClientRect(),dx=e.clientX-b.left-b.width/2,dy=e.clientY-b.top-b.height/2,k=Math.max(0,1-Math.hypot(dx,dy)/90);q.style.transform=`translate(${-dx*k*.6}px,${-dy*k*.6}px) scale(${1+k*.5})`});
const m=st.querySelector('.mg');if(m){const b=m.getBoundingClientRect(),dx=e.clientX-b.left-b.width/2,dy=e.clientY-b.top-b.height/2;m.style.transform=Math.hypot(dx,dy)<110?`translate(${dx*.4}px,${dy*.4}px)`:''}
if(f.includes('t')){const l=st._l||{x:-99,y:-99};if(Math.hypot(x-l.x,y-l.y)>24){const i=document.createElement('i');i.className='tr';i.style.cssText=`left:${x}px;top:${y}px;background:hsl(${95+x/3} 28% ${42+y/6}%)`;st.append(i);setTimeout(()=>i.remove(),800);st._l={x,y}}}};
st.onpointerleave=()=>{['u','w'].forEach(k=>st.style.setProperty('--'+k,.5));st._t=null;st._u=0;const m=st.querySelector('.mg');if(m)m.style.transform=''}});
const io=new IntersectionObserver(es=>es.forEach(e=>{const st=e.target;if(e.isIntersecting){st._vis=1;if(!document.hidden)mount(st)}else{st._vis=0;halt(st)}}),{threshold:.35});
document.querySelectorAll('.st[data-i]').forEach(s=>io.observe(s));
document.addEventListener('visibilitychange',()=>document.querySelectorAll('.st[data-i]').forEach(st=>{if(document.hidden)halt(st);else if(st._vis)mount(st)}));
const PB=document.getElementById('pb');
addEventListener('scroll',()=>{PB.style.transform=`scaleX(${scrollY/Math.max(1,root.scrollHeight-innerHeight)})`;sdrive()},{passive:true});
let lastY=scrollY,vel=0;
(function L(){ghost();vel+=((scrollY-lastY)-vel)*.15;lastY=scrollY;const v=Math.max(-25,Math.min(25,vel)).toFixed(2);document.querySelectorAll('.mq').forEach(m=>m.style.setProperty('--v',v));
document.querySelectorAll('[data-l]').forEach(e=>{const s=e.closest('.st'),t=s._t||{x:s.clientWidth/2,y:s.clientHeight/2};e._x=(e._x||0)+(t.x-(e._x||0))*e.dataset.l;e._y=(e._y||0)+(t.y-(e._y||0))*e.dataset.l;e.style.transform=`translate(${e._x}px,${e._y}px)`});
requestAnimationFrame(L)})();
(function(){const c=document.getElementById('hc'),x=c.getContext('2d'),g=9,RM=matchMedia('(prefers-reduced-motion:reduce)').matches;let W,H,t=0,m={x:-99,y:-99};
const rs=()=>{W=c.width=c.clientWidth;H=c.height=c.clientHeight};rs();addEventListener('resize',rs);
c.onpointermove=e=>{const r=c.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top};c.onpointerleave=()=>{m.x=-99};
(function f(){t+=.02;x.clearRect(0,0,W,H);for(let i=0;i<W/g;i++)for(let k=0;k<H/g;k++){const px=i*g,py=k*g,r=k/(H/g);let v=(Math.sin(i*.3+t)*Math.cos(k*.5-t*1.3)*.5+.5)*r*r*1.7;const d=Math.hypot(px-m.x,py-m.y);if(d<80)v+=1-d/80;if(v<.12)continue;x.fillStyle=`hsla(96,48%,40%,${Math.min(1,v)})`;x.fillRect(px,py,g-2,g-2)}if(!RM)requestAnimationFrame(f)})()})();
