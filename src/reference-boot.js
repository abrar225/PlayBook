const stage=document.querySelector('.st');
stage._vis=1;mount(stage);
document.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(a)A[a.dataset.a](stage,a,e)});
function advance(){const progress=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight);setP(stage,Math.max(0,Math.min(1,progress)))}
if(stage.dataset.f.includes('s')){document.body.classList.add('legacy-scroll');addEventListener('scroll',advance,{passive:true});advance()}
function animate(){ghost();const target=stage._t||{x:stage.clientWidth/2,y:stage.clientHeight/2};for(const e of stage.querySelectorAll('[data-l]')){e._x=(e._x||0)+(target.x-(e._x||0))*e.dataset.l;e._y=(e._y||0)+(target.y-(e._y||0))*e.dataset.l;e.style.transform='translate('+e._x+'px,'+e._y+'px)'}if(!reduced())requestAnimationFrame(animate)}animate();window.addEventListener('pagehide',()=>halt(stage),{once:true});
