const host=document.getElementById('demo'), settings=window.playbookSettings;
host.style.setProperty('--accent',settings.accent);
const draw=mountRecipe(host,settings), input={x:0,y:0};
let phase=settings.start??.075, previous=null, raf=0, drag=null, scrubbing=false;
if(settings.kind==='motion')host.style.setProperty('--amplitude-scale', String(.90+.10*settings.intensity));
const scrollDriven=settings.interaction==='Scroll';
if(scrollDriven)host.parentElement.classList.add('scroll-space');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function paint(){draw(phase,input)}
function tick(now){if(previous!==null&&!scrollDriven&&!scrubbing)phase+=Math.min(70,now-previous)/(settings.duration*1000);previous=now;paint();raf=requestAnimationFrame(tick)}
function start(){cancelAnimationFrame(raf);previous=null;paint();if(!reduced.matches&&!document.hidden)raf=requestAnimationFrame(tick)}
host.addEventListener('pointermove',e=>{const r=host.getBoundingClientRect();input.x=clamp((e.clientX-r.left)/r.width*2-1,-1,1);input.y=clamp((e.clientY-r.top)/r.height*2-1,-1,1);if(drag){phase=Math.max(0,drag.phase+(e.clientX-drag.x)/Math.max(160,r.width));scrubbing=true}paint()});
host.addEventListener('pointerdown',e=>{if(settings.kind==='section'||e.target.closest('.stickers'))return;drag={x:e.clientX,phase};});
window.addEventListener('pointerup',()=>{drag=null;scrubbing=false;previous=null});
host.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.target.matches('input,select,textarea'))return;e.preventDefault();phase=Math.max(0,phase+(e.key==='ArrowRight'?.045:-.045));paint()});
window.addEventListener('scroll',()=>{if(scrollDriven){phase=clamp(scrollY/(document.documentElement.scrollHeight-innerHeight||1))*.5;paint()}},{passive:true});
document.addEventListener('visibilitychange',start);reduced.addEventListener('change',start);
new ResizeObserver(paint).observe(host);window.addEventListener('pagehide',()=>cancelAnimationFrame(raf),{once:true});
start();
