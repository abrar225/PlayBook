const TAU = Math.PI * 2;
const clamp = (x, a=0, b=1) => Math.max(a, Math.min(b,x));
const mix = (a,b,t) => a+(b-a)*t;
const smooth = x => { const p=clamp(x); return p*p*(3-2*p); };
const paper = '#f4efd9';
const inks = ['#e8703c','#78924c','#9b8ce1','#86b9c9','#c3bf65','#efaebd'];
function polygon(ctx,points,color){
  ctx.fillStyle=color;ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();
}
function circle(ctx,x,y,r,color){
  ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,Math.max(0,r),0,TAU);ctx.fill();
}
function label(ctx,word,x,y,size,color='#20281f',family='Georgia'){
  ctx.fillStyle=color;ctx.font=`${size}px ${family}`;ctx.fillText(word,x,y);
}
function stem(ctx,x,y,height,width,phase=0,color='#375347'){
  ctx.save();ctx.translate(x,y);ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=1.3;
  ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(Math.sin(phase)*12,-height*.55,width*.18,-height);ctx.stroke();
  for(let i=1;i<11;i++){const p=i/12, side=i%2?1:-1, xx=width*.18*p+Math.sin(phase)*6*Math.sin(Math.PI*p),yy=-p*height;
    const dx=side*width*(.22+.67*Math.sin(p*Math.PI)),dy=-height*.12;
    ctx.beginPath();ctx.moveTo(xx,yy);ctx.quadraticCurveTo(xx+dx*.6,yy+dy*.1,xx+dx,yy+dy*1.8);ctx.quadraticCurveTo(xx+dx*.65,yy+dy*1.8,xx,yy);ctx.fill();
  }ctx.restore();
}
const prints=new Map();
function poster(i){
  i=(i%9+9)%9;if(prints.has(i))return prints.get(i);
  const c=document.createElement('canvas');c.width=330;c.height=430;const g=c.getContext('2d');const ink=i%3===0?window.playbookSettings.accent:inks[i%inks.length];
  g.fillStyle=i%3===1?'#22392d':i%3===2?ink:paper;g.fillRect(0,0,330,430);
  const fg=i%3===1?paper:'#202b23';
  if(i%3===0){for(let n=0;n<5;n++)stem(g,50+n*50,330,130+(n*37)%120,60,n,ink);label(g,'Herbarium',18,85,52,fg);}
  if(i%3===1){for(let n=10;n>0;n--){g.save();g.translate(166,201);g.rotate(n*.14+i);g.strokeStyle=n%2?ink:paper;g.lineWidth=6;g.strokeRect(-n*11,-n*11,n*22,n*22);g.restore()}label(g,'Orbitals',19,360,58,paper);}
  if(i%3===2){for(let n=0;n<6;n++)circle(g,45+n*49,165+Math.sin(n*1.3)*52,34-n*2,n%2?paper:fg);label(g,'Form',18,335,81,fg);}
  g.fillStyle=fg;g.fillRect(18,388,294,1.5);label(g,'FIELD EDITIONS     /     PLATE 0'+(i+1),19,411,12,fg,'monospace');prints.set(i,c);return c;
}
function canvasStage(host,draw){
 const c=document.createElement('canvas');c.setAttribute('aria-hidden','true');host.append(c);const g=c.getContext('2d');
 return (t,input)=>{const width=c.clientWidth||600,height=c.clientHeight||360,d=Math.min(devicePixelRatio||1,1.8);
 if(c.width!==Math.round(width*d)||c.height!==Math.round(height*d)){c.width=Math.round(width*d);c.height=Math.round(height*d)}
 g.setTransform(c.width/800,0,0,c.height/440,0,0);g.clearRect(0,0,800,440);g.save();draw(g,t,input);g.restore();};
}

