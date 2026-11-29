function mountRecipe(host,settings){
 const kind=settings.key, product=['tumble','axes','texture','float'].includes(kind);
 const building=['architecture','orbit','duotone'].includes(kind), interior=['diorama','push'].includes(kind);
 const road=['vehicle','follow'].includes(kind), accent=settings.accent;
 return canvasStage(host,(g,time,input)=>{
  const t=time*TAU, intensity=settings.intensity;
  g.fillStyle=building?'#e0badc':product?'#eee5cf':interior?'#d9d4ca':'#dee8c4';g.fillRect(0,0,800,440);
  const faces=[];
  const carX=Math.sin(t)*2,carZ=Math.cos(t)*1.45;
  let yaw=product?.2:building?t:road?-.72:-.55+Math.sin(t)*.13, pitch=product?.1:.42;
  yaw+=input.x*.42*intensity;pitch+=input.y*.17;
  const travel=(kind==='fly'||kind==='world'||kind==='parallax')?Math.sin(t)*1.7:0;
  const zoom=interior?1+smooth((1-Math.cos(t))*.5)*1.9:kind==='fly'?1.15:1;
  function project([x,y,z]){
   x-=kind==='follow'?carX*.74:0;z-=kind==='follow'?carZ*.74:travel;
   let X=x*Math.cos(yaw)-z*Math.sin(yaw),Z=x*Math.sin(yaw)+z*Math.cos(yaw);
   const Y=y*Math.cos(pitch)-Z*Math.sin(pitch);Z=y*Math.sin(pitch)+Z*Math.cos(pitch);
   const scale=zoom*740/(11+Z);
   return [400+X*scale,(product?218:interior?260:248)-Y*scale,Z];
  }
  function face(points,color,texture=false){const pts=points.map(project);faces.push({pts,color,texture,z:pts.reduce((a,p)=>a+p[2],0)/pts.length})}
  function cuboid(x,y,z,w,h,d,colors,tx=false,rot=0,tip=0){
   const vertices=[];for(const Y of [0,h])for(const Z of [-d/2,d/2])for(const X of [-w/2,w/2]){
    const mx=X*Math.cos(rot)-Z*Math.sin(rot),mz=X*Math.sin(rot)+Z*Math.cos(rot),my=Y-h/2;
    vertices.push([x+mx*Math.cos(tip)-my*Math.sin(tip),y+h/2+my*Math.cos(tip)+mx*Math.sin(tip),z+mz]);}
   [[0,1,5,4],[3,2,6,7],[2,0,4,6],[1,3,7,5],[4,5,7,6],[2,3,1,0]].forEach((idx,i)=>face(idx.map(j=>vertices[j]),colors[i%colors.length],tx&&i<4));
  }
  const stone=[accent,'#34385f','#8d609b','#7968a0','#e9a8cd'];
  if(product){
    const lift=kind==='float'?.5+.4*Math.cos(t):0;
    circle(g,400,340,60,'#d3ccb9');cuboid(0,-1.5+lift,0,1.8,3,1.2,[accent,'#ef9c50','#383b36','#c7b56d',paper],true,t,kind==='float'?.12:Math.sin(t)*1.2+(kind==='tumble'?t:0));
  }else if(building){
    for(let n=0;n<8;n++)cuboid(-2+n*.39,0,-.2,.43,(n+1)*.25,1.55,stone);
    cuboid(1.3,0,.55,.45,2.9,.5,stone);cuboid(-1.4,0,.55,.45,2.9,.5,stone);cuboid(-.05,2.8,.55,3.15,.36,.58,stone);
  }else if(interior){
    cuboid(0,-.4,0,6,.35,4,['#aea899','#918678','#d4c7ad']);cuboid(0,0,1.65,6,3.2,.14,['#e4ddd0','#b9b2a5']);
    cuboid(0,0,.2,2.6,1.12,1.15,['#c17e56','#925a39','#dba276']);cuboid(0,1.12,.2,1.45,1.21,.82,['#eee8cb','#afab94','#ddd7c0']);cuboid(0,1.38,-.25,1.08,.71,.06,['#374945','#90b4a1'],true);
  }else{
   const elev=(x,z)=>road?-.25:(Math.sin(x*.75+z*.53)*.37+Math.cos(z*.92-x*.4)*.22-.2);
   for(let x=-5;x<5;x++)for(let z=-4;z<5;z++){const a=[x,elev(x,z),z],b=[x+1,elev(x+1,z),z],c=[x,elev(x,z+1),z+1],d=[x+1,elev(x+1,z+1),z+1];face([a,b,c],['#86a76e','#8ca66c','#9eb57a'][Math.abs(x+2*z)%3]);face([c,b,d],['#a6bb73','#b1c482','#99b57b'][Math.abs(x-z)%3])}
   if(road){for(let i=0;i<50;i++){const a=i*TAU/50,b=(i+1)*TAU/50;face([[2.22*Math.sin(a),-.22,1.65*Math.cos(a)],[2.22*Math.sin(b),-.22,1.65*Math.cos(b)],[1.8*Math.sin(b),-.22,1.25*Math.cos(b)],[1.8*Math.sin(a),-.22,1.25*Math.cos(a)]],'#675b4b')}
    cuboid(carX,-.17,carZ,.62,.23,.34,['#e66b37','#f7ac47','#553e2c'],false,-t);cuboid(carX,.06,carZ,.34,.17,.28,['#aac1b9','#473e37'],false,-t);
   }else if(kind==='iso'){for(let i=-1;i<2;i++){cuboid(i*1.7,0,.2,1,1,.8,['#f5d093','#c38152','#a56540']);face([[i*1.7-.62,.95,-.35],[i*1.7,1.6,-.35],[i*1.7,1.6,.73],[i*1.7-.62,.95,.73]],'#ab5d41');face([[i*1.7+.62,.95,-.35],[i*1.7,1.6,-.35],[i*1.7,1.6,.73],[i*1.7+.62,.95,.73]],'#885344')}}
   else{for(const [x,z] of [[-2,1],[1.4,.4],[.2,3]]){const y=elev(x,z);cuboid(x,y,z,.08,2.15,.08,['#e4e7d6']);for(let i=0;i<3;i++){const a=t+i*TAU/3;face([[x,y+2.15,z-.08],[x+.13*Math.cos(a+1.6),y+2.15+.13*Math.sin(a+1.6),z-.08],[x+Math.cos(a)*.92,y+2.15+Math.sin(a)*.92,z-.08]],'#fbf8dd')}}}
  }
  faces.sort((a,b)=>b.z-a.z);for(const f of faces){polygon(g,f.pts,f.color);if(f.texture){const p=f.pts;g.save();g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.clip();const a=p[0],b=p[1],d=p[3];g.transform((b[0]-a[0])/330,(b[1]-a[1])/330,(a[0]-d[0])/430,(a[1]-d[1])/430,d[0],d[1]);g.drawImage(poster(kind==='texture'?Math.floor(time*4)%4:1),0,0);g.restore()}}
 });
}
