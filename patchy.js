// patchy.js — Patchy, the tutorial mascot (owner's design: rubber-hose clown, teal/purple split body).
// drawPatchy(ctx,x,y,scale,expr,t,opts)
//   x,y   = feet centre (ground).  scale 1 ≈ 400 px tall (shoes to hat top) — use ~0.4–0.6 for UI.
//   expr  = idle | wave | point | point_left | point_right | cheer | shock | smug | think | laugh | sad | angry
//   t     = time in seconds (bounce, blink, hose wobble).  opts = {bw:true, flip:true, noShadow:true}
// drawPatchyFilm(ctx,x,y,w,h,t,mode) — old-cartoon film layer. mode 'over' (default: vignette, flicker,
//   scratches, grain; transparent) or 'back' (grey stage backdrop + wooden floor, then the overlay).
(function(){
const PI=Math.PI,INKC='#141216';
const COL={skin:'#efeadf',hair:'#d8661f',hairHi:'#f6a45e',hairDk:'#9c4210',curl:'#57288a',curlHi:'#8456bc',curlDk:'#34165a',
 hat:'#f1ece2',dot:'#c42828',band:'#5a2c8e',eye:'#141216',mark:'#6b3aaa',nose:'#cc2129',noseHi:'#ffb0b0',gold:'#e2b032',mouth:'#2e080c',teeth:'#f6f3ec',tongue:'#dc4c62',
 ruff:'#e8e2d6',ruffLn:'#a49c90',ruffRim:'#d8b048',bodyL:'#2b8c86',bodyR:'#5e3492',legL:'#2a9a90',legR:'#5c2e8c',legHiL:'#7ad6ca',legHiR:'#9a6ed0',
 glove:'#f0ece4',gloveLn:'#8c867c',shoe:'#c8242a',shoeHi:'#ffb4b4',cuff:'#f0eadc',pom:'#d0262c',pomDk:'#6a0e12',blush:'rgba(240,90,110,.32)',shadow:'rgba(40,30,20,.28)',
 tie:'#1b1a20',angry:'rgba(225,40,40,.2)',tear:'#86cff2',steam:'#f4f0ea',glass:'#121014'};
const BW={skin:'#e8e8e8',hair:'#727272',hairHi:'#a8a8a8',hairDk:'#404040',curl:'#262626',curlHi:'#555',curlDk:'#0e0e0e',
 hat:'#d8d8d8',dot:'#2a2a2a',band:'#141414',eye:'#111',mark:'#2a2a2a',nose:'#2c2c2c',noseHi:'#c8c8c8',gold:'#141216',mouth:'#0c0c0c',teeth:'#f2f2f2',tongue:'#606060',
 ruff:'#dcdcdc',ruffLn:'#8a8a8a',ruffRim:'#bdbdbd',bodyL:'#565656',bodyR:'#3e3e3e',legL:'#6a6a6a',legR:'#4a4a4a',legHiL:'#a0a0a0',legHiR:'#808080',
 glove:'#eeeeee',gloveLn:'#888',shoe:'#1e1e1e',shoeHi:'#9a9a9a',cuff:'#e2e2e2',pom:'#3a3a3a',pomDk:'#0c0c0c',blush:null,shadow:'rgba(0,0,0,.3)',
 tie:'#111',angry:'rgba(0,0,0,.12)',tear:'#d8d8d8',steam:'#f0f0f0',glass:'#0c0c0c'};
let g,P,FLIP=false;
const E=(x,y,rx,ry,r=0)=>{const p=new Path2D();p.ellipse(x,y,Math.max(rx,.1),Math.max(ry,.1),r,0,2*PI);return p};
const CAP=(x1,y1,x2,y2,r)=>{const a=Math.atan2(y2-y1,x2-x1),p=new Path2D();p.arc(x2,y2,r,a-PI/2,a+PI/2);p.arc(x1,y1,r,a+PI/2,a+PI*1.5);p.closePath();return p};
function F(p,fill,lw=3.6){g.fillStyle=fill;g.fill(p);if(lw){g.lineJoin='round';g.lineCap='round';g.lineWidth=lw;g.strokeStyle=INKC;g.stroke(p)}}
function ln(pts,col,w){g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);g.stroke()}
function hatch(p,x0,y0,x1,y1,a=.2,gap=6){g.save();g.clip(p);g.beginPath();g.rect(x0,y0,x1-x0,y1-y0);g.clip();g.strokeStyle=`rgba(20,18,22,${a})`;g.lineWidth=1.3;g.beginPath();const h=y1-y0;for(let k=x0-h;k<x1;k+=gap){g.moveTo(k,y1);g.lineTo(k+h,y0)}g.stroke();g.restore()}
let NZ=null;function noise(){if(NZ)return NZ;const k=document.createElement('canvas');k.width=k.height=128;const x=k.getContext('2d'),im=x.createImageData(128,128);let s=12345;
 for(let i=0;i<im.data.length;i+=4){s=(s*16807)%2147483647;const v=150+s/2147483647*105;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255}x.putImageData(im,0,0);return NZ=k}
function grain(p,a,ox=0,oy=0){g.save();g.clip(p);g.globalAlpha=a;g.globalCompositeOperation='multiply';g.translate(ox,oy);g.fillStyle=g.createPattern(noise(),'repeat');g.fillRect(-900,-900,1800,1800);g.restore()}
function shine(x,y,rx,ry,r,a=.75){g.save();g.globalAlpha=a;g.fillStyle='#fff';g.fill(E(x,y,rx,ry,r));g.restore()}
const hh=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};

// ---------- limbs ----------
function hose(x1,y1,cx,cy,x2,y2,col,hi,w){const p=new Path2D();p.moveTo(x1,y1);p.quadraticCurveTo(cx,cy,x2,y2);
 g.lineCap='round';g.strokeStyle=INKC;g.lineWidth=w+6.5;g.stroke(p);g.strokeStyle=col;g.lineWidth=w;g.stroke(p);
 g.save();g.translate(-w*.2,-w*.1);g.globalAlpha=.55;g.strokeStyle=hi;g.lineWidth=w*.26;g.stroke(p);g.restore()}
// glove: wrist at (x,y); fingers point along local -y, rotated by ang. mir mirrors thumb side.
function glove(x,y,ang,s,mode,mir){
 g.save();g.translate(x,y);g.rotate(ang);g.scale(mir?-s:s,s);
 if(mode==='fwd'){gloveFwd();g.restore();return}
 const parts=[],lines=[];
 if(mode==='open'){
  parts.push(E(0,-27,21,19));
  for(let i=0;i<4;i++){const a=-.32+i*.21,bx=-14+i*9.4,by=-36;parts.push(CAP(bx,by,bx+Math.sin(a)*23,by-Math.cos(a)*23,6.6))}
  parts.push(CAP(14,-20,31,-33,6.6));
  lines.push([-9,-18,-11,-28],[-1,-17,-2,-29],[7,-18,7,-28]);
 }else if(mode==='point'){
  parts.push(E(0,-27,19,18));parts.push(CAP(-8,-36,-8,-70,6.8));
  parts.push(E(3,-41,7,6.5),E(12,-38,6.5,6));parts.push(CAP(15,-20,24,-32,6.4));
  lines.push([-2,-18,-3,-27],[6,-18,6,-27]);
 }else{ // fist
  parts.push(E(0,-26,21,19));[-13,-4,5,14].forEach((k,i)=>parts.push(E(k,-41+Math.abs(i-1.5)*1.6,6.6,6.2)));parts.push(CAP(16,-20,20,-34,6.4));
  lines.push([-6,-20,-7,-29],[3,-20,3,-29]);
 }
 const cuff=new Path2D();cuff.roundRect(-16,-12,32,14,6);
 g.lineJoin='round';g.strokeStyle=INKC;g.lineWidth=7.4/1;parts.forEach(p=>g.stroke(p));
 g.fillStyle=P.glove;parts.forEach(p=>g.fill(p));
 const all=new Path2D();parts.forEach(p=>all.addPath(p));grain(all,.18);
 lines.forEach(l=>ln(l,P.gloveLn,1.6));
 F(cuff,P.glove,3.2);ln([-12,-5,12,-5],P.gloveLn,1.4);
 g.restore()}
function gloveFwd(){ // fist seen from the front, index finger pointing straight at the viewer
 const parts=[E(6,8,30,26),E(-16,22,9,8),E(0,28,9,8),E(16,26,9,8),E(30,14,8,9)];
 F(E(26,30,19,10,-.5),P.glove,3.2);
 g.lineJoin='round';g.strokeStyle=INKC;g.lineWidth=7.4;parts.forEach(p=>g.stroke(p));g.fillStyle=P.glove;parts.forEach(p=>g.fill(p));
 const all=new Path2D();parts.forEach(p=>all.addPath(p));grain(all,.18);
 ln([-8,20,-7,14],P.gloveLn,1.6);ln([8,22,8,16],P.gloveLn,1.6);ln([23,19,22,13],P.gloveLn,1.6);
 F(E(-4,-4,22,21),P.glove,3.8);g.save();g.clip(E(-4,-4,22,21));g.fillStyle='rgba(20,18,22,.12)';g.fill(E(4,4,22,21));g.restore();
 F(E(-5,-5,14,13.5),P.glove,2.8);g.save();g.globalAlpha=.3;g.fillStyle=P.gloveLn;g.fill(E(-3,-3,10,9.5));g.restore();shine(-11,-12,4,2.6,-.5,.9)}
function shoe(x,y,r,s=1.12){const p=E(x,y,36*s,18*s,r);F(p,P.shoe,3.6);hatch(p,x-40,y,x+40,y+20,.22);grain(p,.15);shine(x-10*Math.cos(r)*s,y-8*s,10*s,4.5*s,r-.15,.7)}
function frill(x,y,r){for(let i=0;i<5;i++){const a=(i-2)*7.2;F(E(x+Math.cos(r)*a,y+Math.sin(r)*a,5.2,6.6,r),P.cuff,2.2)}}
function star(cx,cy,r1,r2,n){const p=new Path2D();for(let i=0;i<n*2;i++){const a=i/(n*2)*2*PI,r=i%2?r1:r2;i?p.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r):p.moveTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r)}p.closePath();return p}
function pompom(x,y){F(star(x,y,7.2,8.4,16),P.pom,1.8);g.save();g.strokeStyle=P.pomDk;g.lineWidth=1.1;g.beginPath();for(let i=0;i<8;i++){const a=i/8*2*PI+.2;g.moveTo(x,y);g.lineTo(x+Math.cos(a)*5.5,y+Math.sin(a)*5.5)}g.stroke();g.restore();shine(x-2.5,y-2.8,2,1.4,0,.7)}
function scallop(cx,cy,rx,ry,n){const p=new Path2D();for(let i=0;i<=n;i++){const a=i/n*2*PI,x=cx+Math.cos(a)*rx,y=cy+Math.sin(a)*ry;
 if(!i)p.moveTo(x,y);else{const m=(i-.5)/n*2*PI;p.quadraticCurveTo(cx+Math.cos(m)*rx*1.12,cy+Math.sin(m)*ry*1.2,x,y)}}p.closePath();return p}
function ruff(cx,cy){[[70,22,2,26],[58,16,-3,22]].forEach(([rx,ry,dy,n])=>{const y=cy+dy,p=scallop(cx,y,rx,ry,n);
  g.fillStyle=P.ruff;g.fill(p);g.save();g.clip(p);g.strokeStyle=P.ruffLn;g.lineWidth=.9;g.beginPath();
  for(let i=0;i<n*2;i++){const a=i/(n*2)*2*PI;g.moveTo(cx,y);g.lineTo(cx+Math.cos(a)*rx*1.2,y+Math.sin(a)*ry*1.25)}g.stroke();
  g.fillStyle='rgba(20,18,22,.1)';g.fill(E(cx,y+ry*.55,rx,ry*.6));g.restore();
  g.lineJoin='round';g.strokeStyle=INKC;g.lineWidth=2.2;g.stroke(p);g.strokeStyle=P.ruffRim;g.lineWidth=1.1;g.stroke(scallop(cx,y,rx*.97,ry*.95,n))});
 F(E(cx,cy-3,4,3),P.ruffLn,1.2)}

// ---------- face ----------
const EX=29,EY=-23,ERX=16.5,ERY=27;
function pieEye(x,y,side,o){const p=E(x,y,ERX,ERY);g.fillStyle=P.eye;g.fill(p);
 g.save();g.clip(p);g.fillStyle=P.skin;g.beginPath();g.moveTo(x+side*ERX*.05,y-ERY*.32);g.lineTo(x+side*ERX*1.3,y-ERY*.95);g.lineTo(x+side*ERX*1.3,y-ERY*.05);g.closePath();g.fill();g.restore();
 g.strokeStyle=INKC;g.lineWidth=2.4;g.stroke(p);
 g.fillStyle='#fff';g.fill(E(x-side*ERX*.32,y-ERY*.42,ERX*.27,ERX*.27))}
function lidEye(x,y,side,kind){ // sad: outer end low; angry: inner end low
 const p=E(x,y,ERX,ERY*.95);g.fillStyle=P.eye;g.fill(p);
 const inY=kind==='angry'?y-ERY*.05:y-ERY*.62,outY=kind==='angry'?y-ERY*.7:y-ERY*.05;
 g.save();g.clip(p);g.fillStyle=P.skin;g.beginPath();g.moveTo(x-side*ERX*1.4,inY);g.lineTo(x+side*ERX*1.4,outY);g.lineTo(x+side*ERX*1.4,y-ERY*1.2);g.lineTo(x-side*ERX*1.4,y-ERY*1.2);g.closePath();g.fill();g.restore();
 g.save();g.clip(p);g.strokeStyle=INKC;g.lineWidth=2.4;g.stroke(p);g.restore();
 ln([x-side*ERX*1.25,inY+(outY-inY)*.05,x+side*ERX*1.25,outY-(outY-inY)*.05],INKC,4.2);
 g.fillStyle='#fff';g.fill(E(x-side*ERX*.3,y+ERY*.18,ERX*.22,ERX*.22))}
function eyes(sp,t){const k=sp.eyes,dx=sp.lx||0,dy=sp.ly||0;
 const blink=(k==='pie')&&(((t+.4)%3.6)<.13);
 [-1,1].forEach(s=>{const x=s*EX+dx,y=EY+dy;
  if(blink){ln([x-ERX,y+2,x,y+5,x+ERX,y+2],INKC,4.5);return}
  if(k==='pie')pieEye(x,y,s);
  else if(k==='wide'){F(E(x,y-3,ERX+4,ERY+5),'#fff',3);g.fillStyle=P.eye;g.fill(E(x+s*-1,y-1,5.5,7.5))}
  else if(k==='happy'){g.strokeStyle=INKC;g.lineWidth=6;g.lineCap='round';g.beginPath();g.arc(x,y+6,ERX*.95,PI*1.12,PI*1.88);g.stroke()}
  else if(k==='sad'||k==='angry')lidEye(x,y,s,k);
 });
 if(k==='sad'){const tx=-EX-ERX*.6+dx,ty=EY+ERY+4;const p=new Path2D();p.moveTo(tx,ty-7);p.quadraticCurveTo(tx+6,ty+3,tx,ty+6);p.quadraticCurveTo(tx-6,ty+3,tx,ty-7);F(p,P.tear,1.8)}
 if(k==='shades'){const lens=s=>{const p=new Path2D();p.roundRect(s<0?-54:6,-40,48,28,[5,5,14,14]);return p};
  ln([-54,-30,-80,-36],INKC,3.4);ln([54,-30,80,-36],INKC,3.4);
  [-1,1].forEach(s=>{const p=lens(s);F(p,P.glass,3.2);g.save();g.clip(p);g.globalAlpha=.75;ln([s*30-14,-18,s*30+4,-40],'#fff',4);ln([s*30-3,-14,s*30+10,-32],'#fff',2);g.restore()});
  ln([-7,-32,7,-32],INKC,4)}}
function marks(sp){const tl=sp.mt||0,lift=sp.eyes==='wide'?-8:0;g.lineCap='round';
 [-1,1].forEach(s=>{const x=s*EX+(sp.lx||0)*.5;
  g.save();g.translate(x,-58+lift);g.rotate(s*tl);ln([0,-6.5,0,6.5],INKC,4.6);ln([0,-6.5,0,6.5],P.mark,2.6);g.restore();
  if(sp.eyes!=='shades'){ln([x,8,x,14],INKC,4.6);ln([x,8,x,14],P.mark,2.6)}})}
function mOut(p){g.lineJoin='round';g.strokeStyle=INKC;g.lineWidth=8.5;g.stroke(p);g.save();g.clip(p);g.strokeStyle=P.gold;g.lineWidth=6;g.stroke(p);g.restore()}
function grinMouth(b,w=56){const y0=16,yc=30,p=new Path2D();p.moveTo(-w,y0);p.quadraticCurveTo(0,yc,w,y0);p.bezierCurveTo(w-2,b-14,w*.5,b,0,b);p.bezierCurveTo(-w*.5,b,-w+2,b-14,-w,y0);p.closePath();
 g.fillStyle=P.mouth;g.fill(p);g.save();g.clip(p);
 g.fillStyle=P.tongue;g.fill(E(0,b-3,w*.55,(b-y0)*.32));
 const tb=new Path2D();tb.moveTo(-w-6,y0-12);tb.lineTo(w+6,y0-12);tb.lineTo(w+6,y0+17);tb.quadraticCurveTo(0,yc+17,-w-6,y0+17);tb.closePath();g.fillStyle=P.teeth;g.fill(tb);
 g.strokeStyle=INKC;g.lineWidth=2.2;g.beginPath();g.moveTo(-w-6,y0+17);g.quadraticCurveTo(0,yc+17,w+6,y0+17);g.stroke();
 for(let x=-44;x<=44.1;x+=8.8){const yb=y0+17+(yc-y0)/2*(1-(x/(w+6))**2);ln([x,yb-7,x,yb],INKC,1.6)}
 g.restore();mOut(p)}
function mouth(sp){const m=sp.mouth;
 if(m==='grin')grinMouth(74);else if(m==='big')grinMouth(80);else if(m==='laugh')grinMouth(88,60);
 else if(m==='O'){const p=E(0,44,17,23);g.fillStyle=P.mouth;g.fill(p);g.save();g.clip(p);g.fillStyle=P.tongue;g.fill(E(0,64,14,11));g.restore();mOut(p)}
 else if(m==='smirk'){const p=new Path2D();p.moveTo(-34,30);p.quadraticCurveTo(10,42,54,10);p.quadraticCurveTo(48,52,8,54);p.quadraticCurveTo(-24,52,-34,30);p.closePath();
  g.fillStyle=P.teeth;g.fill(p);g.save();g.clip(p);g.strokeStyle=INKC;g.lineWidth=2;g.beginPath();g.moveTo(-36,33);g.quadraticCurveTo(14,52,54,18);g.stroke();
  for(let i=0;i<7;i++){const x=-22+i*11;ln([x,24,x+2,56],INKC,1.5)}g.restore();mOut(p)}
 else if(m==='hmm'){g.strokeStyle=INKC;g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(-22,40);g.bezierCurveTo(-10,32,0,46,10,38);g.quadraticCurveTo(16,34,22,38);g.stroke()}
 else if(m==='frown'){const p=new Path2D();p.moveTo(-34,56);p.quadraticCurveTo(0,20,34,56);p.quadraticCurveTo(0,40,-34,56);p.closePath();g.fillStyle=P.mouth;g.fill(p);mOut(p)}
 else if(m==='grit'){const p=new Path2D();p.roundRect(-50,20,100,40,16);g.fillStyle=P.teeth;g.fill(p);g.save();g.clip(p);ln([-52,40,52,40],INKC,2.2);
  for(let x=-40;x<=40;x+=10){ln([x,20,x,60],INKC,1.6)}g.restore();mOut(p)}}
// head-local: centre (0,0), radius 82; nose at centre
const HR=82;
function sideCurls(){[-1,1].forEach(s=>{for(let i=0;i<4;i++){const y=-42+i*27,x=s*(HR+2-Math.abs(i-1.5)*3),p=E(x,y,21,16,s*.15);F(p,P.curl,3.2);
  hatch(p,x-25,y,x+25,y+18,.22);g.save();g.globalAlpha=.6;g.strokeStyle=P.curlHi;g.lineWidth=2;g.beginPath();g.ellipse(x-s*3,y-3,11,6,s*.15,PI*1.1,PI*1.8);g.stroke();g.restore()}})}
function hairTop(){const n=8;for(let i=0;i<n;i++){const a=(-142+i*11)*PI/180,x=Math.cos(a)*HR*1.0,y=Math.sin(a)*HR*1.02,p=E(x,y,13,21,a+PI/2+.62);F(p,P.hair,3.2);
  hatch(p,x-4,y-25,x+25,y+25,.2);shine(x-3,y-8,5,2.6,a+.2,.45)}
 const a=-50*PI/180,x=Math.cos(a)*HR*.98,y=Math.sin(a)*HR*.98,p=E(x,y,22,20,.3);F(p,P.hair,3.4);hatch(p,x,y-22,x+26,y+24,.2);
 g.save();g.globalAlpha=.55;g.strokeStyle=P.hairDk;g.lineWidth=2;g.beginPath();g.arc(x+2,y+2,9,PI*.9,PI*2.1);g.stroke();g.restore();shine(x-6,y-9,6,3,.3,.5)}
function hat(sp){g.save();g.translate(38,-HR-1+(sp.hatDy||0));g.rotate(.3+(sp.hatR||0));
 const brim=E(0,0,27,7.5);F(brim,P.hat,3);[[-18,1,2.4],[17,-1,2.2],[8,3,2]].forEach(([a,b,r])=>{g.fillStyle=P.dot;g.fill(E(a,b,r,r*.7))});
 const cr=new Path2D();cr.moveTo(-13,-1);cr.lineTo(-17,-36);cr.lineTo(17,-36);cr.lineTo(13,-1);cr.quadraticCurveTo(0,3,-13,-1);cr.closePath();
 g.fillStyle=P.hat;g.fill(cr);g.save();g.clip(cr);g.fillStyle=P.band;g.fillRect(-20,-11,40,12);
 [[-8,-27,4.2],[6,-30,3.2],[10,-19,4],[-2,-17,2.6],[-12,-19,2.4],[1,-25,1.8],[13,-31,2]].forEach(([a,b,r])=>{g.fillStyle=P.dot;g.fill(E(a,b,r,r))});g.restore();
 grain(cr,.18);g.lineJoin='round';g.strokeStyle=INKC;g.lineWidth=3;g.stroke(cr);ln([-14,-11,14,-11],INKC,1.6);
 F(E(0,-36,17,5),P.hat,3);g.fillStyle=P.dot;g.fill(E(-5,-36,3,1.5));g.restore()}
function headDraw(sp,t){
 sideCurls();
 const hp=E(0,0,HR,HR*.99);F(hp,P.skin,3.8);grain(hp,.2);
 g.save();g.clip(hp);g.fillStyle='rgba(20,18,22,.08)';g.fill(E(18,22,HR,HR*.9));g.restore();
 hatch(hp,40,10,HR+4,HR,.16,6);
 if(sp.tint)g.save(),g.clip(hp),g.fillStyle=(()=>{const q=g.createLinearGradient(0,-HR*.6,0,HR);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,P.angry);return q})(),g.fillRect(-HR,-HR,HR*2,HR*2),g.restore();
 if(P.blush&&sp.blush!==false)[-1,1].forEach(s=>{const x=s*62,y=22,gr=g.createRadialGradient(x,y,0,x,y,20);gr.addColorStop(0,P.blush);gr.addColorStop(1,'rgba(240,90,110,0)');g.fillStyle=gr;g.fillRect(x-20,y-20,40,40)});
 marks(sp);mouth(sp);eyes(sp,t);
 const np=E(0,2,18,17.5);F(np,P.nose,3.4);hatch(np,0,6,20,22,.22,4);shine(-5,-5,6,3.6,-.4,.8);
 hairTop();hat(sp)}

// ---------- poses ----------
// arm: s shoulder, c control, w wrist, g glove mode, a glove angle, k glove scale, f draw in front, m mirror thumb
const A=(s,c,w,gm,a,o={})=>Object.assign({s,c,w,g:gm,a},o);
const mirA=a=>Object.assign({},a,{s:[-a.s[0],a.s[1]],c:[-a.c[0],a.c[1]],w:[-a.w[0],a.w[1]],a:-a.a,m:!a.m});
const hipL=A([-40,-128],[-86,-112],[-56,-90],'fist',PI*.62);
const PL_=t=>({arms:[A([-34,-128],[-96,-186],[-126,-206],'point',-PI/2+Math.sin(t*5)*.06,{k:1.05}),mirA(hipL)],legs:'apart',eyes:'pie',lx:-5,mouth:'grin',tilt:-.06,lean:-.04,bob:-Math.abs(Math.sin(t*2.6))*4});
const SPEC={
 idle:t=>({arms:[A([-34,-128],[-102,-150],[-112,-262],'open',-.38),A([34,-128],[102,-150],[112,-262],'open',.38,{m:true})],legs:'apart',eyes:'pie',mouth:'grin',bob:-Math.abs(Math.sin(t*2.6))*5}),
 wave:t=>({arms:[A([-34,-128],[-94,-196],[-110,-262],'open',-.55+Math.sin(t*7)*.38),A([34,-128],[88,-118],[96,-98],'open',PI*.78,{m:true,k:1.15,f:true})],legs:'straight',eyes:'pie',mouth:'grin',tilt:-.04,bob:-Math.abs(Math.sin(t*2.6))*4}),
 point:t=>({arms:[hipL,A([46,-128],[84,-126],[74,-140],'fwd',0,{k:1.45+Math.sin(t*4)*.04,f:true})],legs:'apart',eyes:'pie',mouth:'big',tilt:.05,lean:.03,bob:-Math.abs(Math.sin(t*2.6))*3,fx:['emph']}),
 point_left:PL_,
 point_right:t=>{const s=PL_(t);return Object.assign(s,{arms:[mirA(s.arms[1]),mirA(s.arms[0])],lx:5,tilt:.06,lean:.04})},
 cheer:t=>({arms:[A([-34,-128],[-72,-222],[-82,-300],'open',-.28+Math.sin(t*9)*.14),A([34,-128],[72,-222],[82,-300],'open',.28-Math.sin(t*9)*.14,{m:true})],legs:'kick',eyes:'pie',mouth:'big',bob:-Math.abs(Math.sin(t*5))*18,fx:['spark']}),
 shock:t=>({arms:[A([-34,-128],[-112,-150],[-120,-218],'open',-.75),A([34,-128],[112,-150],[120,-218],'open',.75,{m:true})],legs:'straight',eyes:'wide',mouth:'O',hatDy:-22-Math.abs(Math.sin(t*6))*5,hatR:-.25,dx:Math.sin(t*40)*1.3,blush:false,fx:['shock','sweat']}),
 smug:t=>({arms:[A([-46,-128],[-36,-90],[30,-104],'fist',PI*.5,{f:true,k:.9}),A([46,-128],[36,-86],[-30,-110],'fist',-PI*.5,{f:true,k:.9,m:true})],cross:true,legs:'straight',eyes:'shades',mouth:'smirk',tilt:-.09,lean:-.04,hatR:.18,tie:true,bob:-Math.abs(Math.sin(t*1.6))*2}),
 think:t=>({arms:[hipL,A([46,-128],[78,-118],[40,-152],'point',-.35,{f:true,m:true,k:.95})],legs:'straight',eyes:'pie',lx:5,ly:-4,mouth:'hmm',mt:.25,tilt:.09,bob:-Math.abs(Math.sin(t*1.8))*2,fx:['q']}),
 laugh:t=>({arms:[A([-46,-128],[-92,-110],[-74,-96],'open',PI*.62,{k:.85}),A([46,-128],[92,-110],[74,-96],'open',-PI*.62,{m:true,k:.85})].map(a=>Object.assign(a,{f:true})),legs:'apart',eyes:'happy',mouth:'laugh',tilt:-.16,hy:-8,lean:-.06,bob:-Math.abs(Math.sin(t*11))*4,fx:['tears']}),
 sad:t=>({arms:[A([-34,-128],[-64,-98],[-62,-52],'open',PI-.12,{k:.95}),A([34,-128],[64,-98],[62,-52],'open',-PI+.12,{k:.95,m:true})],legs:'straight',eyes:'sad',mouth:'frown',mt:-.35,tilt:.13,hy:14,lean:.05,hatR:.35,hatDy:3,blush:false,bob:Math.sin(t*1.4)*1.5}),
 angry:t=>{const sh=Math.sin(t*38)*.12;return{arms:[A([-34,-128],[-100,-150],[-104,-206],'fist',-.15+sh,{f:true}),A([34,-128],[100,-150],[104,-206],'fist',.15-sh,{f:true,m:true})],legs:'wide',eyes:'angry',mouth:'grit',mt:.55,tint:true,blush:false,dx:Math.sin(t*45)*2,bob:-Math.abs(Math.sin(t*9))*3,fx:['steam']}},
};
function legs(mode,t){const L={apart:[[-20,-68],[-36,-48],[-50,-26],[-62,-13],-.28, [20,-68],[32,-42],[40,-22],[54,-11],.16],
  straight:[[-20,-68],[-24,-44],[-26,-22],[-40,-12],-.06, [20,-68],[24,-44],[26,-22],[40,-12],.06],
  wide:[[-22,-68],[-40,-48],[-52,-22],[-66,-12],-.12, [22,-68],[40,-48],[52,-22],[66,-12],.12],
  kick:[[-20,-68],[-44,-56],[-56,-40],[-70,-30],-.5, [20,-68],[44,-56],[56,-40],[70,-30],.5]}[mode]||null;
 const q=L;hose(q[0][0],q[0][1],q[1][0],q[1][1],q[2][0],q[2][1],P.legL,P.legHiL,12);hose(q[5][0],q[5][1],q[6][0],q[6][1],q[7][0],q[7][1],P.legR,P.legHiR,12);
 shoe(q[3][0],q[3][1],q[4]);shoe(q[8][0],q[8][1],q[9]);
 frill(q[2][0],q[2][1]+1,q[4]*.5);frill(q[7][0],q[7][1]+1,q[9]*.5)}
function arm(a,i,t){const wob=Math.sin(t*3.1+i*2)*4,wob2=Math.cos(t*2.7+i)*3;
 hose(a.s[0],a.s[1],a.c[0]+wob,a.c[1]+wob2,a.w[0],a.w[1],i?P.legR:P.legL,i?P.legHiR:P.legHiL,9);
 glove(a.w[0],a.w[1],a.a,a.k||1,a.g,a.m)}
function body(sp){const p=E(0,-100,48,40);g.save();g.clip(p);g.fillStyle=P.bodyL;g.fillRect(-60,-150,60,100);g.fillStyle=P.bodyR;g.fillRect(0,-150,60,100);g.restore();
 grain(p,.22);hatch(p,8,-100,56,-56,.22);g.save();g.clip(p);g.globalAlpha=.25;g.fillStyle='#fff';g.fill(E(-24,-118,14,9,-.5));g.restore();
 g.lineJoin='round';g.strokeStyle=INKC;g.lineWidth=3.8;g.stroke(p);
 g.save();g.setLineDash([3,4]);ln([0,-138,0,-62],'rgba(240,236,228,.7)',1.4);g.restore();
 pompom(0,-122);pompom(0,-100);pompom(0,-78);
 if(sp.tie){const tp=new Path2D();tp.moveTo(-5,-134);tp.lineTo(5,-134);tp.lineTo(8,-104);tp.lineTo(0,-94);tp.lineTo(-8,-104);tp.closePath();F(tp,P.tie,2.4);F(E(0,-134,6,4.5),P.tie,2.2);shine(-2,-118,1.2,8,0,.35)}}
function fx(sp,t){(sp.fx||[]).forEach(k=>{
 if(k==='emph'){g.save();g.translate(70,-146);for(let i=0;i<9;i++){const a=i/9*2*PI+.3,r1=58+Math.sin(t*8+i)*3,r2=r1+16;ln([Math.cos(a)*r1,Math.sin(a)*r1,Math.cos(a)*r2,Math.sin(a)*r2],INKC,3)}g.restore()}
 if(k==='shock')[[-120,-300,-140,-322],[-104,-318,-114,-346],[120,-300,140,-322],[104,-318,114,-346],[0,-352,0,-378]].forEach(l=>ln(l,INKC,3.6));
 if(k==='sweat'){const x=-92,y=-280+((t*30)%10);const p=new Path2D();p.moveTo(x,y-10);p.quadraticCurveTo(x+7,y+3,x,y+7);p.quadraticCurveTo(x-7,y+3,x,y-10);F(p,P.tear,2)}
 if(k==='tears')[-1,1].forEach(s=>{const x=s*48,y=-262+((t*40)%14);const p=new Path2D();p.moveTo(x,y-8);p.quadraticCurveTo(x+s*7,y+2,x,y+6);p.quadraticCurveTo(x-s*5,y+2,x,y-8);F(p,P.tear,1.8)});
 if(k==='steam')[-1,1].forEach(s=>{const ph=(t*1.2+(s>0?.5:0))%1,x=s*(74+ph*16),y=-322-ph*34,r=9+ph*8;g.save();g.globalAlpha=1-ph*.8;F(E(x,y,r,r*.8),P.steam,2.6);F(E(x+s*r*.7,y-r*.5,r*.7,r*.6),P.steam,2.6);g.restore()});
 if(k==='spark')[[-128,-340],[126,-326],[-150,-250],[150,-240]].forEach(([x,y],i)=>{const s=7+Math.sin(t*9+i*2)*3;F(star(x,y,s*.35,s*1.4,4),P===BW?'#fff':'#f0c828',2)});
 if(k==='q'){g.save();g.translate(78,-350);g.rotate(.2*(FLIP?-1:1));if(FLIP)g.scale(-1,1);g.font='700 46px Oswald, Arial, sans-serif';g.textAlign='center';g.textBaseline='middle';
  g.lineWidth=7;g.strokeStyle=INKC;g.strokeText('?',0,Math.sin(t*3)*3);g.fillStyle=P===BW?'#fff':'#f0c828';g.fillText('?',0,Math.sin(t*3)*3);g.restore()}})}

function drawPatchy(ctx,x,y,scale,expr,t,opts){
 opts=opts||{};t=t||0;scale=scale||1;g=ctx;P=opts.bw?BW:COL;FLIP=!!opts.flip;
 const sp=(SPEC[expr]||SPEC.idle)(t);
 ctx.save();ctx.translate(x,y);ctx.scale(FLIP?-scale:scale,scale);
 const bob=sp.bob||0;
 if(!opts.noShadow){ctx.fillStyle=P.shadow;ctx.fill(E(0,-2,74*(1+bob/120),10*(1+bob/120)))}
 ctx.translate(sp.dx||0,bob);
 legs(sp.legs,t);
 ctx.save();ctx.translate(0,-68);ctx.rotate(sp.lean||0);ctx.translate(0,68);
 sp.arms.forEach((a,i)=>{if(!a.f)arm(a,i,t)});
 body(sp);
 ruff(0,-150);
 ctx.save();ctx.translate(sp.hx||0,-236+(sp.hy||0));ctx.rotate(sp.tilt||0);headDraw(sp,t);ctx.restore();
 sp.arms.forEach((a,i)=>{if(a.f)arm(a,i,t)});
 fx(sp,t);
 ctx.restore();ctx.restore()}

function drawPatchyFilm(ctx,x,y,w,h,t,mode){t=t||0;g=ctx;const fr=Math.floor(t*12);
 ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
 if(mode==='back'){const gr=ctx.createRadialGradient(x+w/2,y+h*.4,0,x+w/2,y+h*.4,Math.max(w,h)*.7);gr.addColorStop(0,'#e4e4e4');gr.addColorStop(1,'#5a5a5a');ctx.fillStyle=gr;ctx.fillRect(x,y,w,h);
  const fy=y+h*.74,fg=ctx.createLinearGradient(0,fy,0,y+h);fg.addColorStop(0,'#8a8a8a');fg.addColorStop(1,'#5a5a5a');ctx.fillStyle=fg;ctx.fillRect(x,fy,w,y+h-fy);
  ctx.strokeStyle='rgba(30,30,30,.45)';ctx.lineWidth=Math.max(1,w/500);ctx.beginPath();ctx.moveTo(x,fy);ctx.lineTo(x+w,fy);for(let i=1;i<9;i++){const px=x+w*i/9;ctx.moveTo(px,fy);ctx.lineTo(px,y+h)}ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.12)';ctx.beginPath();for(let i=1;i<9;i++){const px=x+w*i/9+2;ctx.moveTo(px,fy);ctx.lineTo(px,y+h)}ctx.stroke()}
 const fl=hh(fr)*.1-.03;ctx.fillStyle=fl>0?`rgba(255,255,255,${fl})`:`rgba(0,0,0,${-fl*2})`;ctx.fillRect(x,y,w,h);
 const vg=ctx.createRadialGradient(x+w/2,y+h/2,Math.min(w,h)*.3,x+w/2,y+h/2,Math.hypot(w,h)*.56);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.62)');ctx.fillStyle=vg;ctx.fillRect(x,y,w,h);
 ctx.save();ctx.globalAlpha=.1;ctx.globalCompositeOperation='multiply';ctx.translate(x+hh(fr+3)*128,y+hh(fr+7)*128);ctx.fillStyle=ctx.createPattern(noise(),'repeat');ctx.fillRect(-128,-128,w+256,h+256);ctx.restore();
 ctx.lineCap='round';
 for(let i=0;i<5;i++){const keep=i<2,seedN=keep?i*31+Math.floor(t*1.5):fr*7+i;if(!keep&&hh(seedN+.5)<.45)continue;
  const sx=x+w*hh(seedN)+(keep?Math.sin(t*2+i)*w*.01:0),y0=y+h*hh(seedN+1)*.5,y1=y0+h*(.3+hh(seedN+2)*.7);
  ctx.strokeStyle=`rgba(255,255,255,${.18+hh(seedN+3)*.3})`;ctx.lineWidth=Math.max(1,w/900)*(1+hh(seedN+4));ctx.beginPath();ctx.moveTo(sx,y0);ctx.lineTo(sx+(hh(seedN+5)-.5)*4,y1);ctx.stroke()}
 for(let i=0;i<6;i++){if(hh(fr*13+i)<.5)continue;const dx=x+w*hh(fr*5+i*3),dy=y+h*hh(fr*9+i*7),r=Math.max(1,w/600)*(1+hh(fr+i)*2);ctx.fillStyle=hh(i+fr)<.5?'rgba(0,0,0,.5)':'rgba(255,255,255,.5)';ctx.beginPath();ctx.arc(dx,dy,r,0,2*PI);ctx.fill()}
 ctx.restore()}

window.drawPatchy=drawPatchy;window.drawPatchyFilm=drawPatchyFilm;window.PATCHY_EXPR=Object.keys(SPEC);
})();
