function mountRecipe(host,settings){
 const key=settings.key,deck=document.createElement('div');deck.className='gallery';host.append(deck);
 const single=['flip','tilt'].includes(key),count=single?1:key==='wall'||key==='grid'?28:key==='editorial'?12:key==='stack'||key==='stagger'||key==='cards'?5:9;
 const offsets=new Map();let picked=0,moved=false,drag=null;
 const cards=Array.from({length:count},(_,i)=>{
  const b=document.createElement('button');b.className='print '+key;b.ariaLabel='Select plate '+(i+1);const pic=document.createElement('img');pic.src=poster(i).toDataURL();pic.alt='';b.append(pic);
  const back=document.createElement('span');back.className='verso';back.textContent='Field note '+(i+1);b.append(back);deck.append(b);
  b.onclick=()=>{if(!moved)picked=picked===i?-1:i;};
  if(key==='stickers'){b.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,i,base:offsets.get(i)||[0,0]};moved=false;b.setPointerCapture(e.pointerId)};
  b.onpointermove=e=>{if(drag?.i===i){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>4)moved=true;offsets.set(i,[drag.base[0]+dx,drag.base[1]+dy])}};b.onpointerup=()=>{drag=null};b.onkeydown=e=>{if(e.key.startsWith('Arrow')){const p=offsets.get(i)||[0,0];p[0]+=e.key==='ArrowRight'?8:e.key==='ArrowLeft'?-8:0;p[1]+=e.key==='ArrowDown'?8:e.key==='ArrowUp'?-8:0;offsets.set(i,p);e.preventDefault();e.stopPropagation()}}}
  return b;
 });
 if(['orbit','cylinder'].includes(key)){const core=document.createElement('i');core.className='sculpture';core.innerHTML='<span class="figure-cap"></span><span class="figure-head"></span><span class="figure-body"></span><span class="figure-leg left"></span><span class="figure-leg right"></span>';deck.append(core)}
 return(time,input)=>{
 const w=host.clientWidth,h=host.clientHeight,t=time*TAU,fit=Math.min(w/800,h/440),s=settings.intensity;
 cards.forEach((b,i)=>{let x=0,y=0,z=0,ry=0,rz=0,rx=0,size=1;const phase=i/count*TAU+t,chosen=picked===i, wave=Math.sin(phase);
 if(['orbit','cylinder','infinity','ribbon','curved'].includes(key)){
  x=Math.sin(phase)*241;y=key==='infinity'||key==='ribbon'?Math.sin(phase*2)*74:key==='curved'?(1-Math.cos(phase))*32:Math.cos(phase)*58;
  z=Math.cos(phase)*120;ry=key==='ribbon'?phase*90:Math.sin(phase)*(key==='cylinder'?88:46);rz=key==='ribbon'?Math.sin(phase)*48:0;size=.78+(.5+.5*Math.cos(phase))*.37;
 }else if(['grid','wall','editorial'].includes(key)){
  const cols=key==='editorial'?4:7;x=((i%cols)-(cols-1)/2)*102;y=(Math.floor(i/cols)-(count/cols-1)/2)*102;
  if(key!=='editorial'){x+=Math.sin(t)*65;ry=-26;rx=12;z=x*.3;size=.85}else if(chosen){x*=.35;y*=.4;z=160;size=1.85}else size=.76;
 }else if(key==='depth'){const p=(i/count+time)%1;x=Math.sin(i*2.4)*180*p;y=Math.cos(i*2.4)*85*p;size=.2+1.45*p;z=p*100;}
 else if(key==='books'){x=(i-4)*52+Math.sin(t)*40;ry=chosen?-10:-62;z=chosen?100:0;y=chosen?-16:10;size=chosen?1.35:1}
 else if(single){ry=key==='flip'?180*(.5-.5*Math.cos(t))+(picked<0?180:0):input.x*34+Math.sin(t)*18;rx=key==='tilt'?-input.y*22+Math.cos(t)*8:0;size=1.8}
 else if(['stack','stagger','cards'].includes(key)){
  const p=(i+time*count)%count;x=(p-2)*25;y=(p-2)*12+(key==='stagger'?28*Math.sin(t-i*.6):0);rz=(p-2)*5;z=(count-p)*8;ry=key==='cards'?18*Math.sin(t-i*.4):0;size=1.45-p*.08;
 }else{
  x=((i*131)%410)-205;y=((i*83)%192)-96;rz=(i*23)%47-23;size=chosen?1.15:.8;
  if(key==='collage'){x+=Math.sin(t+i)*32;rz+=Math.sin(t+i)*8}
  if(key==='polaroid'&&chosen){ry=180*(.5-.5*Math.cos(t));z=60}
  const offset=offsets.get(i)||[0,0];x+=offset[0]/fit;y+=offset[1]/fit;
 }
 b.style.zIndex=String(Math.round(z+500));b.ariaPressed=String(chosen);b.style.transform=`translate(-50%,-50%) translate(${x*fit}px,${y*fit}px) perspective(700px) rotateY(${ry*s}deg) rotateX(${rx*s}deg) rotateZ(${rz}deg) scale(${fit*size})`; 
 });
 };
}
