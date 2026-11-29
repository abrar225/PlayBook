function mountRecipe(host,settings){
 return canvasStage(host,(g,time,input)=>{const p=smooth((1-Math.cos(time*TAU))*.5),turn=Math.PI*p;g.fillStyle='#beb7a2';g.fillRect(0,0,800,440);
 g.shadowColor='#443c3180';g.shadowBlur=18;g.fillStyle='#4d4f3c';g.fillRect(165,48,470,351);g.shadowBlur=0;
 g.fillStyle='#eee6cc';g.fillRect(170,44,460,345);g.drawImage(poster(0),180,55,208,319);g.drawImage(poster(2),411,55,208,319);
 const page=p<.5?poster(1):poster(0),segments=90;
 for(let n=segments-1;n>=0;n--){const u=n/segments,v=(n+1)/segments;
 const edge=s=>400+225*s*Math.cos(turn)+Math.sin(Math.PI*s)*Math.sin(turn)*45;
 const height=s=>Math.sin(turn)*Math.sin(s*Math.PI*.85)*(settings.key==='curl'?51:29);
 const x=edge(u),next=edge(v),w=Math.abs(next-x)+.6, lift=height(u);
 g.drawImage(page,Math.floor((p>.5?1-v:u)*330),0,330/segments+1,430,Math.min(x,next),52-lift,w,330+lift*.75);
 g.fillStyle=`rgba(40,32,21,${Math.max(0,Math.sin(turn)*(.22+.18*Math.cos(u*Math.PI)))})`;g.fillRect(Math.min(x,next),52-lift,w,330+lift*.75);
 }
 g.fillStyle='#6e665b77';g.fillRect(398,49,4,338);
 });}
