function mountRecipe(host,settings){
 const samples=[],key=settings.key;
 for(let i=0;i<4200;i++){const v=(i+.5)/4200,a=i*2.399963,y=1-2*v,r=Math.sqrt(1-y*y),x=Math.cos(a)*r,z=Math.sin(a)*r,front=Math.max(0,z);
 const nose=.34*Math.exp(-38*x*x-21*(y+.02)**2), brow=.09*Math.exp(-34*(y-.19)**2),eyes=.16*Math.exp(-75*(Math.abs(x)-.34)**2-90*(y-.12)**2);
 const lips=.09*Math.exp(-36*x*x-94*(y+.32)**2);
 samples.push([x*(.7+.1*y),y,(z*.68+front*(nose+brow-eyes+lips)), Math.sin(i*17.37),Math.sin(i*3.71),Math.cos(i*5.43)]);}
 return canvasStage(host,(g,time,input)=>{g.fillStyle='#eae9e3';g.fillRect(0,0,800,440);const t=time*TAU,angle=Math.sin(t)*.55+input.x*1.1,ph=time%1;
 const spread=(key==='portrait'?.02:key==='disperse'?smooth(ph):key==='rebuild'?1-smooth(ph):(.5-.5*Math.cos(t)))*settings.intensity;
 const cos=Math.cos(angle),sin=Math.sin(angle);g.fillStyle=settings.accent;
 for(const [x,y,z,rx,ry,rz] of samples){const X=x*cos+z*sin,Z=z*cos-x*sin;if(Z<-.13)continue;const size=1+.7*(Z+1);g.globalAlpha=clamp(.22+.72*Z);
 g.fillRect(400+X*178+rx*spread*210,212-y*157+ry*spread*118,size+rz*.25,size)}
 g.globalAlpha=1;label(g,'FIGURE / 01',32,407,13,'#485147','monospace');
 });
}
