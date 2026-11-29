function mountRecipe(host,settings){
 const key=settings.key,box=document.createElement('div');box.className='letterpress '+key;host.append(box);
 const paragraph='A garden keeps a record of the hands that tend it. Each season writes another line in the soil.';
 const words=['Observe','Collect','Compose'];
 if(['fill','highlight'].includes(key))box.innerHTML='<p>'+paragraph.split(' ').map(w=>'<span>'+w+' </span>').join('')+'</p>';
 else if(['wave','distort','stretch'].includes(key))box.innerHTML='<strong>'+[...'Current'].map(w=>'<i>'+w+'</i>').join('')+'</strong>';
 else{for(const [j,w] of words.entries()){const clip=document.createElement('div'),line=document.createElement('b');line.textContent=w;line.dataset.index=j;clip.append(line);box.append(clip)}}
 const letters=[...box.querySelectorAll('span,i,b')];
 return(time,input)=>{const phase=time*TAU,progress=(1-Math.cos(phase))*.5,amp=settings.intensity;
 letters.forEach((e,i)=>{
  if(key==='fill')e.style.color=i/letters.length<progress?settings.accent:'#b6b8a4';
  else if(key==='highlight')e.style.background=i/letters.length<progress?'#ccdb6b':'transparent';
  else if(['wave','distort','stretch'].includes(key)){const w=Math.sin(phase+i*.68);e.style.transform=key==='stretch'?`scale(${.84+.2*w},${1+amp*.45*w})`:`translateY(${w*amp*(key==='wave'?24:14)}px) skewX(${key==='distort'?w*22:0}deg) rotate(${key==='wave'?w*8:0}deg)`;}
  else{const a=Math.sin(phase+i*.82)*amp;e.style.transform=key==='stacked'?`translateY(${(1-smooth((progress-i*.13)*2))*105}%)`:key==='story'?`translateX(${(1-smooth((progress-i*.23)*3))*84}%)`:`translateX(${a*(key==='oversized'?45:24)+input.x*12}%) skewX(${key==='kinetic'?a*8:0}deg)`;
  if(key==='layered'){e.style.color=i%2?settings.accent:'#292e25';e.style.opacity=.82;}}
 });};
}
