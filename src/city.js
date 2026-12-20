// Procedurally illustrated skyline. Redraw only on a viewport change.
function paintCity(){
 const canvas=document.getElementById("city"),c=canvas.getContext('2d');
 let w=canvas.clientWidth,h=canvas.clientHeight;
 const d=Math.min(2,devicePixelRatio||1);
 canvas.width=Math.round(w*d); canvas.height=Math.round(h*d);
 c.scale(d,d);
 const portrait=w<=700 && w<h;
 const horizon=h*(portrait? .301:.705);
 let seed=18237;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const gradient=(s,e,list)=>{const g=c.createLinearGradient(0,s,0,e); for(let i=0;i<list.length;i++)g.addColorStop(i/(list.length-1),list[i]);return g};
 function rect(x,y,a,b,col){c.fillStyle=col;c.fillRect(x,y,a,b)}
 function line(x,y,u,v,col,t=1){c.strokeStyle=col;c.lineWidth=t;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()}
 function glow(x,y,r,tone,s=1){
   c.save();c.translate(x,y);c.scale(1,s);
   const g=c.createRadialGradient(0,0,0,0,0,r);
   g.addColorStop(0,tone);g.addColorStop(1,'transparent');
   c.globalCompositeOperation='lighter';rect(-r,-r,2*r,2*r,g);c.restore()
 }
 function star(x,y,r){
  glow(x,y,5*r,'#865fff81');c.beginPath();
  c.moveTo(x,y-r*1.5);c.quadraticCurveTo(x,y,x+r,y);c.quadraticCurveTo(x,y,x,y+r*1.5);c.quadraticCurveTo(x,y,x-r,y);c.quadraticCurveTo(x,y,x,y-r*1.5);c.fillStyle='#f6eeff';c.fill()
 }
 rect(0,0,w,h,gradient(0,horizon,['#080621','#130838','#220946','#50217e','#a42ca2','#ff7491']));
 glow(w*.6,h*.29,w*.33,'#470aaa53',h/w);
 for(let i=0;i<w*h/1460;i++){
   const x=rand()*w,y=rand()*horizon*.86,r=rand();
   c.globalAlpha=.34+rand()*.66;
   if(r>.966)star(x,y,1+rand()*3.5);
   else{c.fillStyle=r>.8?'#ffaafa':'#bfceff';c.beginPath();c.arc(x,y,r*r+.16,0,2*Math.PI);c.fill()}
 }
 c.globalAlpha=1;
 for(let i=0;i<3;i++){
   const x=w*[.23,.84,.72][i],y=h*[.17,.24,.10][i],a=w*(.03+rand()*.06);
   const beam=c.createLinearGradient(x,y,x+a,y-a*.52);beam.addColorStop(0,'#b38fffbb');beam.addColorStop(1,'transparent');
   line(x,y,x+a,y-a*.52,beam,1);glow(x,y,3,'#ddffed')
 }
 // Haze and thin clouds just above the rooftops.
 for(let i=0;i<27;i++){
  const x=rand()*w,y=horizon*(.54+rand()*.41);
  glow(x,y,w*(.05+rand()*.17),'#da388a28',.03+.05*rand())
 }
 const sunX=w*.81,sunY=horizon*.785,sunR=Math.min(h*.127,w*.086);
 glow(sunX,sunY,2.6*sunR,'#ff652f95');
 c.save();c.beginPath();c.arc(sunX,sunY,sunR,0,7);c.clip();
 rect(sunX-sunR,sunY-sunR,sunR*2,sunR*2,gradient(sunY-sunR,sunY+sunR,['#fff394','#ffac69','#ff477a','#f3299b']));
 for(let i=0;i<10;i++)rect(sunX-sunR,sunY+sunR*(-.39+i*.144),2*sunR,sunR*(.009+i*.009),'#a73994');
 c.restore();
 for(let j=0;j<2;j++){
  c.fillStyle=['#65227c','#411771'][j];c.beginPath();c.moveTo(0,horizon);
  for(let x=0;x<w+80;x+=15+rand()*45)c.lineTo(x,horizon-(.18-.045*j+rand()*.042+.029*Math.sin(x*.03)+.031*Math.cos(x*.017))*h);
  c.lineTo(w,horizon);c.fill()
 }
 const lights=['#7a46ff','#ff37bb','#a745dc','#6f8bff','#2be5ff','#f898d5'];
 for(let j=0;j<3;j++){
  let x=-10;
  const unit=Math.min(w/1350,h/830)*.6+.4;
  while(x<w){
   const width=(9+rand()*26)*(1+j*.42)*unit;
   const ht=(.035+rand()*.125+(j===1&&rand()<.25?.13:0))*(1-j*.08)*(portrait?horizon*1.02:h);
   const y=horizon-ht;
   const face=['#471970','#241054','#130a34'][j],shade=['#361668','#180c43','#0b0824'][j];
   const col=lights[Math.floor(rand()*lights.length)];
   rect(x,y,width,ht,face);
   rect(x+(width*.7),y,width*.3,ht,shade);
   if(rand()>.56){
    const mast=x+width*.55;
    rect(x+width*.21,y-ht*.11,width*.56,ht*.112,face);rect(mast,y-ht*.26,1.1,ht*.2,face);
    rect(mast-.6,y-ht*.26,2,2,'#ff58b4');glow(mast,y-ht*.26,6,'#ff2399')
   }
   if(j!==0){
    rect(x,y,width,1.4,col);rect(x+width-1,y,1,ht,col+'88');
    if(rand()>.7){rect(x+2,y+4,1.5,ht*.6,col);glow(x,y+ht*.3,5,col+'62',ht/7)}
   }
   const cols=3+Math.floor(rand()*5),step=width/(cols+1),inc=3.4+(j*1.5);
   const streak=rand()<.22;
   for(let a=y+5;a<horizon;a+=inc){
    c.globalAlpha=.25+rand()*.64;
    if(streak){if(rand()<.69)rect(x+2,a,width*.55,1.15,col)}
    else for(let i=1;i<=cols;i++)if(rand()<.34)rect(x+i*step-1,a,step*.47,1+rand()*1.7,rand()<.1?'#ffcdaf':col);
   }
   c.globalAlpha=1;x+=width+rand()*6
  }
 }
 // Perspective grid
 const floor=h-horizon;
 rect(0,horizon,w,floor,gradient(horizon,h,['#390d60','#210940','#100926','#09061d']));
 glow(w*.77,horizon,w*.34,'#fe188560',.2);glow(w*.14,horizon,w*.3,'#2823f380',.21);
 c.save();c.beginPath();c.rect(0,horizon,w,floor);c.clip();
 for(let i=-32;i<=32;i++){
  const dx=i*Math.max(w/7,95);
  line(w/2+.084*dx,horizon,w/2+dx,h,'#a23de65e',1.25);
 }
 for(let i=0;i<19;i++){
  const v=horizon+floor*(Math.exp(i*.19)-1)/29.5;
  line(0,v,w,v,'#ac3ee45c',1.25)
 }
 c.restore();
 line(0,horizon,w,horizon,'#f73ded',1.6);
 glow(w*.5,horizon,w*.63,'#e80ab9bb',.012);
 // Palm fronds are built along a curved spine with tapering leaflets.
 function palm(x,y,size,dir){
  c.save();c.translate(x,y);c.scale(dir*size,size);
  c.fillStyle='#0b0827';c.strokeStyle='#4e2066';c.lineWidth=1;
  c.beginPath();c.moveTo(-5,0);c.quadraticCurveTo(-44,118,-55,320);c.lineTo(-27,319);c.quadraticCurveTo(-34,168,6,0);c.fill();c.stroke();
  for(const [ex,ey,sag] of [[-150,48,58],[-142,-34,52],[-89,-72,26],[-22,-89,20],[74,-90,22],[142,-48,37],[172,48,83],[121,99,70],[63,139,77],[-64,136,73],[-121,103,64],[19,94,44]]){
    const pt=t=>[ex*t,ey*t-4*sag*t*(1-t)];
    c.fillStyle='#0b0724';c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(ex/2,ey/2-sag*2,ex,ey);c.quadraticCurveTo(ex/2,ey/2-sag*2+11,0,5);c.fill();
    for(let i=0;i<36;i++){
      const t=i/36,[a,b]=pt(t),[m,n]=pt(t+.054);
      const l=(24+rand()*25)*Math.sin(.18+2.93*t),sign=Math.sign(ex);
      const tipX=m+sign*l*(.06+rand()*.39-.67*t),tipY=n+l*(.86+rand()*.34);
      c.beginPath();c.moveTo(a,b);c.lineTo(m,n);
      c.quadraticCurveTo(m+sign*l*.25,n+l*.32,tipX,tipY);
      c.quadraticCurveTo(a+sign*l*.07,b+l*.26,a,b);c.fill();
      if(i%2===0){
        c.beginPath();c.moveTo(a,b);c.lineTo(m,n+3);c.lineTo(m+sign*l*.6,n-l*.25);c.fill();
      }
    }
  }
  c.restore()
 }
 const k=portrait?Math.min(w/1390,h/2630):Math.min(w/1440,h/845);
 if(!portrait)palm(w*.175,horizon-124*k,.42*k,1);
 if(!portrait)palm(w*.88,horizon-142*k,.48*k,-1);
 palm(w*(portrait? .03:.066),horizon-294*k,1.00*k,1);
 palm(w*(portrait? .975:.951),horizon-329*k,1.08*k,-1);
 if(portrait)rect(0,0,w,h,gradient(0,h,['#06021a3d','#17062868','#10062c7d','#09032205']));
 rect(0,horizon+12*k,w,h*.035,gradient(horizon+12*k,horizon+12*k+h*.035,['#0c042a99','transparent']));
 const fade=c.createRadialGradient(w/2,h*.46,w*.32,w/2,h*.46,Math.hypot(w/2,h*.56));
 fade.addColorStop(0,'transparent');fade.addColorStop(1,'#0403198f');rect(0,0,w,h,fade)
}
paintCity();
let painting;
window.addEventListener("resize",()=>{cancelAnimationFrame(painting);painting=requestAnimationFrame(paintCity)});
