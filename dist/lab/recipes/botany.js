function mountRecipe(host,settings){
 const key=settings.key,dark=['signal','transmission','rootsong','condensation'].includes(key);
 return canvasStage(host,(g,time,input)=>{const t=time*TAU,p=.5-.5*Math.cos(t),ink=dark?'#dae3b2':'#27362b';
 g.fillStyle=dark?'#1e3027':'#f2ebda';g.fillRect(0,0,800,440);
 if(key==='cyanotype'){g.fillStyle='#ded6be';g.fillRect(365,45,302,344);g.fillStyle=`hsl(217 63% ${70-42*p}%)`;g.fillRect(379,59,274,316);for(let n=0;n<4;n++)stem(g,421+n*51,352,160+n*15,63,n,'#e7e8cd')}
 else if(key==='condensation'){for(let n=0;n<15;n++)stem(g,n*58,430,150+(n*37)%155,70,n,'#91a276');
 g.fillStyle=`rgba(215,226,204,${.45-p*.23})`;g.fillRect(0,0,800,440);for(let n=0;n<190;n++){let x=(n*93)%800,y=(n*77+(n%5)*time*18)%440;if(Math.hypot(x-400-input.x*330,y-220-input.y*170)>65)circle(g,x,y,1.8+(n%4),'#eff0d166')}
 g.fillStyle='#373f32';for(let x=0;x<800;x+=201)g.fillRect(x,0,7,440);g.fillRect(0,151,800,7)}
 else if(key==='phototropism'){const sx=390+p*330+input.x*35,sy=94+input.y*35;const glow=g.createRadialGradient(sx,sy,2,sx,sy,210);glow.addColorStop(0,'#f6c762');glow.addColorStop(1,'#f2ebda00');g.fillStyle=glow;g.fillRect(0,0,800,440);
 for(let n=0;n<57;n++){const x=n*16,h=80+(n*47)%100;g.save();g.translate(x,445);g.rotate(Math.atan2(sx-x,400)*.48);stem(g,0,0,h,10,n,'#768162');g.restore()}}
 else if(key==='rootsong'){g.strokeStyle=ink;function root(x,y,len,a,level){if(level===0)return;const nx=x+len*Math.sin(a),ny=y+len*Math.cos(a);g.lineWidth=level*.8;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x-5,y+len*.5,nx,ny);g.stroke();root(nx,ny,len*.69,a-.48,level-1);root(nx,ny,len*.73,a+.51,level-1)}root(538,141,49+p*31,Math.sin(t)*.12,7);stem(g,538,141,86,50,.2,ink)}
 else if(key==='pigment'||key==='signal'){for(let n=0;n<3500;n++){let a=n*2.39996,r=Math.sqrt((n%701)/701),cx=key==='pigment'?190+((n%3)*216):560,cy=key==='pigment'?200+Math.sin(n%3)*100:218;
 let x=cx+Math.cos(a)*r*(key==='pigment'?68:126),y=cy+Math.sin(a)*r*(key==='pigment'?68:95);x+=Math.sin(t+n)*p*(key==='pigment'?40:16);y+=key==='signal'?Math.sin(x*.034+t)*42:0;g.fillStyle=key==='signal'?'#b3c790':settings.accent;g.globalAlpha=.12+.6*(1-r);g.fillRect(x,y,2,2)}g.globalAlpha=1}
 else if(key==='transmission'){g.textAlign='center';const glyphs='·:+*#';for(let y=0;y<36;y++)for(let x=0;x<52;x++){const dx=(x-26)/20,dy=(y-15)/16,angle=Math.atan2(dy,dx),r=Math.hypot(dx,dy),edge=.24+.31*Math.cos(angle*5+t*.23);if(Math.abs(r-edge)<.12||Math.abs(dx-.08*Math.sin(dy*4+t))<.027&&dy>.12)label(g,glyphs[(x+y+Math.floor(t))%5],390+x*6.3,45+y*9,9,ink,'monospace')}g.textAlign='left'}
 else if(key==='joiner'){const art=poster(0);for(let n=0;n<20;n++){let x=n%4,y=Math.floor(n/4);g.save();g.translate(391+x*68+(1-p)*Math.sin(n*3)*53,40+y*69+(1-p)*Math.cos(n*5)*38);g.rotate((1-p)*Math.sin(n)*.23);g.drawImage(art,x*82,y*86,82,86,0,0,65,67);g.restore()}}
 else if(key==='herbarium'){for(let n=0;n<9;n++){g.save();g.translate(400+(n%3)*85+Math.sin(n*12)*42*(1-p),69+Math.floor(n/3)*108);g.rotate(Math.sin(n*5)*.32*(1-p));g.fillStyle='white';g.fillRect(-4,-4,94,119);g.drawImage(poster(n),0,0,86,103);g.restore()}}
 else{for(let n=0;n<4;n++){const x=362+n*95-p*85;g.save();g.translate(x,120+Math.abs(1-n)*18);g.drawImage(poster(n),0,0,n===1?126:88,n===1?170:130);g.restore()}label(g,String(Math.round(p*23)).padStart(2,'0')+'  /  24',400,380,18,ink,'monospace')}
 g.textAlign='left';const title=settings.title.split(' ');title.forEach((v,i)=>label(g,v,30,80+i*46,46,ink));label(g,'BOTANICAL STUDIES',32,408,12,ink,'monospace');
 });
}
