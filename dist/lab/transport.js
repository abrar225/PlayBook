// Runs inside the individual, disposable preview document.
export function installTransport(){
 const nativeFrame=window.requestAnimationFrame.bind(window),nativeCancel=window.cancelAnimationFrame.bind(window);
 const nativeTimeout=window.setTimeout.bind(window),nativeClear=window.clearTimeout.bind(window);
 const originalNow=performance.now.bind(performance);
 const frames=new Map(),timers=new Map();let id=0,frameId=0,paused=false,elapsed=0,last=originalNow();
 function clock(){return paused?elapsed:elapsed+(originalNow()-last)}
 function pump(){frameId=0;if(paused)return;const callbacks=[...frames];frames.clear();for(const [,fn] of callbacks)fn(clock())}
 function schedule(){if(!paused&&frames.size&&!frameId)frameId=nativeFrame(pump)}
 window.requestAnimationFrame=fn=>{frames.set(++id,fn);schedule();return id};
 window.cancelAnimationFrame=k=>{frames.delete(k)};
 function arm(k,t){t.handle=nativeTimeout(()=>{if(paused||!timers.has(k))return;if(!t.repeat)timers.delete(k);else{t.due=clock()+t.delay;arm(k,t)}t.fn(...t.args)},Math.max(0,t.due-clock()))}
 function timer(repeat,fn,delay=0,...args){const k=++id,t={repeat,fn,args,delay:Math.max(repeat?4:0,Number(delay)||0),due:0,handle:0};t.due=clock()+t.delay;timers.set(k,t);if(!paused)arm(k,t);return k}
 window.setTimeout=timer.bind(null,false);window.setInterval=timer.bind(null,true);
 window.clearTimeout=window.clearInterval=k=>{nativeClear(timers.get(k)?.handle);timers.delete(k)};
 try{Object.defineProperty(performance,'now',{value:clock})}catch{}
 const suspended=new Set();
 window.playbookPause=value=>{if(paused===value)return;if(value){elapsed=clock();paused=true;nativeCancel(frameId);frameId=0;for(const t of timers.values())nativeClear(t.handle);for(const a of document.getAnimations()){if(a.playState==='running'){a.pause();suspended.add(a)}}}else{paused=false;last=originalNow();for(const [k,t] of timers)arm(k,t);for(const a of suspended)a.play();suspended.clear();schedule()}};
 window.addEventListener('pagehide',()=>{nativeCancel(frameId);for(const t of timers.values())nativeClear(t.handle);frames.clear();timers.clear()},{once:true});
}
