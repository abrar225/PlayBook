function mountRecipe(host,settings){
 const key=settings.key;
 function cover(g,n,x=0,y=0,w=800,h=440){g.fillStyle=n%2?'#293e32':paper;g.fillRect(x,y,w,h);g.drawImage(poster(n),x+w*.29,y-h*.08,w*.42,h*1.2)}
 return canvasStage(host,(g,time,input)=>{const t=time*TAU,p=smooth((1-Math.cos(t))*.5),accent=settings.accent;cover(g,0);
 if(['tiles','blocks','mosaic'].includes(key)){
  const cols=key==='blocks'?8:20,rows=key==='blocks'?5:12;
  if(key==='mosaic'){const c=document.createElement('canvas');c.width=8+Math.floor(p*100);c.height=Math.round(c.width*.55);const cx=c.getContext('2d');cx.scale(c.width/800,c.height/440);cover(cx,1);g.imageSmoothingEnabled=false;g.drawImage(c,0,0,800,440);return;}
  g.save();g.beginPath();for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const a=clamp(p*2.1-(x/cols+y/rows)*.52);g.rect(x*800/cols,y*440/rows,(800/cols+.5)*(key==='blocks'?a:1),(440/rows+.5)*a)}g.clip();cover(g,1);g.restore();
 }else if(['tunnel','zoom'].includes(key)){g.fillStyle='#28362a';g.fillRect(0,0,800,440);
 for(let n=0;n<9;n++){const scale=Math.pow(.64,n-time%1);const w=840*scale,h=470*scale;g.fillStyle=n%2?accent:'#e7ae83';g.fillRect(400-w/2,220-h/2,w,h);if(key==='zoom')g.drawImage(poster(n),400-w*.22,220-h*.48,w*.44,h*.96)}
 // Larger frames are outlines so the nested passage remains visible.
 for(let n=0;n<9;n++){const s=Math.pow(.65,n-time%1);g.strokeStyle=n%2?paper:'#47392b';g.lineWidth=8*s;g.strokeRect(400-420*s,220-235*s,840*s,470*s)}
 }else if(key==='eye'){g.fillStyle='#e9a6bb';g.fillRect(0,0,800,440);g.save();g.translate(400,220);let z=1+p*7;g.scale(z,z);g.fillStyle=paper;g.beginPath();g.ellipse(0,0,155,66,0,0,TAU);g.fill();circle(g,0,0,48,accent);circle(g,input.x*8,0,22,'#191d1c');g.save();g.beginPath();g.arc(0,0,20,0,TAU);g.clip();g.drawImage(poster(1),-20,-24,40,48);g.restore();g.restore();
 }else if(['fullcard','shared'].includes(key)){g.fillStyle='#d9dac7';g.fillRect(0,0,800,440);const q=key==='shared'?1-p:p,w=mix(800,225,q),h=mix(440,270,q),x=mix(0,key==='shared'?95:288,q),y=mix(0,75,q);g.beginPath();g.roundRect(x,y,w,h,q*15);g.clip();cover(g,2,x,y,w,h);
 }else if(key==='mask'){g.beginPath();g.moveTo(0,0);g.lineTo(p*950,0);g.lineTo(p*950-150,440);g.lineTo(0,440);g.clip();cover(g,1);}
 else if(key==='layers'){for(let i=0;i<7;i++){g.save();g.beginPath();g.rect(i*115,0,116,440);g.clip();cover(g,1,0,440*(1-smooth(p*1.8-i*.12)));g.restore()}}
 else if(key==='theme'){g.fillStyle=accent;g.globalAlpha=p;g.fillRect(0,0,800,440);g.globalAlpha=1;g.save();g.translate(400,220);g.rotate((p-.5)*.2);g.drawImage(poster(p>.5?1:2),-95,-126,190,252);g.restore();}
 else{g.translate(400,220);if(key==='sunburst'){for(let n=0;n<24;n++){const a=n*TAU/24+t*.4;polygon(g,[[0,0],[Math.cos(a)*560,Math.sin(a)*560],[Math.cos(a+.13)*560,Math.sin(a+.13)*560]],accent)}}const scale=key==='logo'?.2+p*4:.75;g.scale(scale,scale);circle(g,0,0,78,'#253828');g.textAlign='center';label(g,'F.',0,29,97,paper);}
 });
}
