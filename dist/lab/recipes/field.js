function mountRecipe(host,settings){
 const key=settings.key,under=document.createElement('canvas');under.width=400;under.height=220;const u=under.getContext('2d');
 u.fillStyle='#18463d';u.fillRect(0,0,400,220);for(let n=0;n<22;n++)stem(u,(n*67)%410,120+n*7,35+n%9*4,16,n,'#375e47');
 label(u,'Still water',64,138,58,'#ecf1cd');const base=u.getImageData(0,0,400,220).data;
 const buffer=document.createElement('canvas');buffer.width=400;buffer.height=220;const b=buffer.getContext('2d'),pix=b.createImageData(400,220);
 return canvasStage(host,(g,time,input)=>{const t=time*TAU, ix=200+input.x*110,iy=110+input.y*65,I=settings.intensity;
 if(['blur','displacement'].includes(key)){
  g.fillStyle=paper;g.fillRect(0,0,800,440);let p=poster(time%1<.5?1:2);const pulse=Math.pow(Math.sin(t),8)*I;
  if(key==='blur'){for(let n=8;n>=0;n--){let z=1+n*pulse*.09;g.globalAlpha=n===8?1:.2;g.drawImage(p,400-140*z,220-180*z,280*z,360*z)}g.globalAlpha=1}
  else{for(let y=0;y<430;y+=3){const off=Math.sin(y*.047+t*2)*Math.sin(t)*34*I;g.drawImage(p,0,y,330,3,245+off,22+y*.92,310,4)}}return;
 }
 for(let y=0;y<220;y++)for(let x=0;x<400;x++){const a=Math.sin(x*.052+y*.04+t),d=Math.cos(y*.095-t*1.4+2*a),wave=key==='ripple'?Math.sin(Math.hypot(x-ix,y-iy)*.105-t*4):d;
 const X=clamp(Math.round(x+I*wave*(key==='refraction'?8:3)),0,399),Y=clamp(Math.round(y+I*(a+d)*2.4),0,219);
 const src=4*(Y*400+X),i=4*(y*400+x),caustic=Math.max(0,1-4*Math.abs(a+d*.7))**2*(key==='caustic'?87:36);
 for(let c=0;c<3;c++)pix.data[i+c]=base[src+c]+caustic+(key==='organic'?a*d*22:0);
 pix.data[i+3]=255;}
 b.putImageData(pix,0,0);g.drawImage(buffer,0,0,800,440);
 if(key==='leaves')for(let n=0;n<13;n++){g.save();g.translate((n*123+time*90)%840-20,50+(n*63)%350+Math.sin(t+n)*14);g.rotate(n+Math.sin(t)*.32);g.fillStyle=n%2?'#f08d48':'#afc65e';g.beginPath();g.ellipse(0,0,12+n%5,4,0,0,TAU);g.fill();g.restore()}
 });
}
