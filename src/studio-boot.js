const settings=window.playbookSettings,stage=document.querySelector('.stage');
if(settings.legacyStudy.trigger==='Scroll'){document.body.classList.add('legacy-scroll');}
const driver=init(stage,settings.legacyStudy);
if(settings.legacyStudy.trigger!=='Scroll'){
 driver.play();if(!matchMedia('(prefers-reduced-motion:reduce)').matches){let hold=0;stage.addEventListener('pointerdown',()=>{hold=performance.now()+5000});setInterval(()=>{if(performance.now()>hold)driver.play()},settings.duration*1000)}
}
window.addEventListener('pagehide',()=>driver.dispose(),{once:true});
