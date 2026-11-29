const reduced=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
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
function mount(st){const t=window.playbookSettings.legacyEntry,f=t[4]||'';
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

const stage=document.querySelector('.st');
stage._vis=1;mount(stage);
document.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(a)A[a.dataset.a](stage,a,e)});
function advance(){const progress=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight);setP(stage,Math.max(0,Math.min(1,progress)))}
if(stage.dataset.f.includes('s')){document.body.classList.add('legacy-scroll');addEventListener('scroll',advance,{passive:true});advance()}
function animate(){ghost();const target=stage._t||{x:stage.clientWidth/2,y:stage.clientHeight/2};for(const e of stage.querySelectorAll('[data-l]')){e._x=(e._x||0)+(target.x-(e._x||0))*e.dataset.l;e._y=(e._y||0)+(target.y-(e._y||0))*e.dataset.l;e.style.transform='translate('+e._x+'px,'+e._y+'px)'}if(!reduced())requestAnimationFrame(animate)}animate();window.addEventListener('pagehide',()=>halt(stage),{once:true});
