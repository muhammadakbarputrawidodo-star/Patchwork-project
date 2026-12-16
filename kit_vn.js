const VN=(function(){
// ===== Visual-novel sprites: the Recruiter, Dimas (MC), Darto =====
function smooth(pts,closed=true,k=.5){const p=new Path2D(),n=pts.length;const P=i=>pts[(i+n)%n];p.moveTo(...pts[0]);
 for(let i=0;i<(closed?n:n-1);i++){const p0=P(i-1),p1=P(i),p2=P(i+1),p3=P(i+2);const a=closed||i>0?p0:p1,d=closed||i<n-2?p3:p2;
  p.bezierCurveTo(p1[0]+(p2[0]-a[0])*k/3,p1[1]+(p2[1]-a[1])*k/3,p2[0]-(d[0]-p1[0])*k/3,p2[1]-(d[1]-p1[1])*k/3,p2[0],p2[1])}if(closed)p.closePath();return p}
const mir=pts=>pts.concat(pts.slice().reverse().map(([x,y])=>[-x,y]));
const OL='#16100e';
function cel(path,base,shade,dir=[1,0],o={}){
 c.save();c.fillStyle=base;c.fill(path);c.clip(path);const b=o.b||[-300,-300,600,600];const cx=b[0]+b[2]/2,cy=b[1]+b[3]/2,hx=b[2]/2*dir[0],hy=b[3]/2*dir[1];
 const g=c.createLinearGradient(cx-hx,cy-hy,cx+hx,cy+hy);const e=o.edge??.55;g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(Math.max(0,e),'rgba(0,0,0,0)');g.addColorStop(Math.min(1,e+.05),shade);g.addColorStop(1,shade);c.fillStyle=g;c.fillRect(b[0],b[1],b[2],b[3]);
 if(o.hi){const h=c.createLinearGradient(b[0],b[1],b[0]+b[2]*.6,b[1]+b[3]*.6);h.addColorStop(0,o.hi);h.addColorStop(.45,'rgba(255,255,255,0)');c.fillStyle=h;c.fillRect(b[0],b[1],b[2],b[3])}
 if(o.fn)o.fn();c.restore();c.lineJoin='round';c.lineWidth=o.lw||3.2;c.strokeStyle=o.oc||OL;c.stroke(path)}
// ---------- faces ----------
const SKIN={r:['#f0cdb0','rgba(150,80,60,.28)'],a:['#f0cdb0','rgba(150,80,60,.28)'],d:['#e6c0a0','rgba(140,70,50,.3)'],t:['#f2d0b4','rgba(150,80,60,.26)']};
function facePath(jaw){const half=jaw==='square'?[[0,-104],[-52,-96],[-67,-50],[-67,6],[-62,42],[-44,72],[-18,88],[0,90]]:jaw==='round'?[[0,-104],[-56,-96],[-72,-50],[-74,10],[-66,50],[-44,80],[-18,94],[0,96]]:jaw==='fem'?[[0,-104],[-48,-96],[-61,-50],[-59,6],[-49,42],[-30,70],[-9,85],[0,87]]:[[0,-104],[-50,-96],[-64,-50],[-63,8],[-54,46],[-32,76],[-10,90],[0,92]];
 const full=half.concat(half.slice(1,-1).reverse().map(([x,y])=>[-x,y]));return smooth(full)}
function eyesDraw(o){const ey=-4,sp=29;
 [[-1],[1]].forEach(([k])=>{const x=k*sp;c.save();
  if(o.eyes==='closed'){c.strokeStyle=OL;c.lineWidth=o.lash?4:3;c.beginPath();c.moveTo(x-16,ey+2);c.quadraticCurveTo(x,ey+9,x+16,ey+2);c.stroke()}
  else{const h=o.eyes==='narrow'?6:o.eyes==='wide'?15:o.eyes==='tired'?8:11;const ew=17;
   const E=new Path2D();E.moveTo(x-ew,ey);E.quadraticCurveTo(x-ew*.3,ey-h*1.3,x+ew,ey-h*.4+(k<0?0:0));E.quadraticCurveTo(x+ew*.2,ey+h*.9,x-ew,ey);c.fillStyle='#fbf8f2';c.fill(E);c.save();c.clip(E);
   const ir=o.eyes==='wide'?6:o.lash?9.5:8.5;const ix=x+(o.look||0)*k*0+(o.lx||0);c.fillStyle=o.iris||'#3a2a24';c.beginPath();c.arc(ix,ey-1,ir,0,7);c.fill();c.fillStyle='#120c0a';c.beginPath();c.arc(ix,ey-1,ir*.5,0,7);c.fill();c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.arc(ix-3,ey-4,2.2,0,7);c.fill();
   c.fillStyle='rgba(60,30,20,.25)';c.fillRect(x-ew,ey-h*1.4,ew*2,h*.55);c.restore();
   c.strokeStyle=OL;c.lineWidth=o.lash?5.2:3.4;c.beginPath();c.moveTo(x-ew-2,ey+1);c.quadraticCurveTo(x-ew*.3,ey-h*1.3,x+ew+2,ey-h*.4);c.stroke();if(o.lash){const ox=k>0?x+ew+2:x-ew-2,oy=k>0?ey-h*.4:ey+1;c.lineWidth=3;c.beginPath();c.moveTo(ox,oy);c.lineTo(ox+k*7,oy-6);c.stroke()}c.lineWidth=1.4;c.beginPath();c.moveTo(x-ew*.6,ey+h*.55);c.quadraticCurveTo(x,ey+h*.9,x+ew*.7,ey+h*.3);c.stroke();
   if(o.eyes==='tired'){c.strokeStyle='rgba(110,60,70,.55)';c.lineWidth=2;c.beginPath();c.moveTo(x-ew*.8,ey+h+3);c.quadraticCurveTo(x,ey+h+8,x+ew*.8,ey+h+2);c.stroke();c.beginPath();c.moveTo(x-ew*.5,ey+h+8);c.quadraticCurveTo(x,ey+h+11,x+ew*.5,ey+h+7);c.stroke()}}
  // brows
  const by=-26+(o.brow==='up'?-6:0)+(o.brow==='one'&&k>0?-7:0),tilt=o.brow==='angry'?k*-6:o.brow==='sad'?k*6:0;c.strokeStyle=o.browc||'#1e1612';c.lineWidth=o.browW||5;c.lineCap='round';c.beginPath();c.moveTo(x-k*18,by+tilt*.0+(o.brow==='sad'?-4:0));c.quadraticCurveTo(x,by-4,x+k*18,by+tilt);c.stroke();c.restore()})}
function mouthDraw(o){const my=50;c.save();if(o.lip){c.fillStyle=o.lip;c.beginPath();c.ellipse(0,my+5,9,3.4,0,0,7);c.fill()}c.strokeStyle=o.lipc||'#5a2a24';c.lineWidth=2.6;c.lineCap='round';c.fillStyle='#5a1e1c';
 const m=o.mouth||'neutral';
 if(m==='neutral'){c.beginPath();c.moveTo(-12,my);c.quadraticCurveTo(0,my+1.5,12,my);c.stroke()}
 else if(m==='frown'){c.beginPath();c.moveTo(-13,my+3);c.quadraticCurveTo(0,my-3,13,my+3);c.stroke()}
 else if(m==='smile'){c.beginPath();c.moveTo(-15,my-2);c.quadraticCurveTo(0,my+8,15,my-2);c.stroke()}
 else if(m==='grin'){const p=new Path2D();p.moveTo(-20,my-3);p.quadraticCurveTo(0,my+20,20,my-3);p.quadraticCurveTo(0,my+2,-20,my-3);c.fill(p);c.fillStyle='#fff';c.fill(new Path2D(`M-17 ${my-1} Q0 ${my+6} 17 ${my-1} Q0 ${my+3} -17 ${my-1}Z`));c.stroke(p)}
 else if(m==='open'){c.beginPath();c.ellipse(0,my+2,8,6,0,0,7);c.fill();c.stroke()}
 else if(m==='sigh'){c.beginPath();c.ellipse(0,my+1,6,3.5,0,0,7);c.fill();c.stroke()}
 else if(m==='teeth'){c.fillStyle='#fff';c.beginPath();c.moveTo(-14,my-2);c.lineTo(14,my-2);c.lineTo(12,my+5);c.lineTo(-12,my+5);c.closePath();c.fill();c.stroke();c.lineWidth=1;for(let i=-8;i<=8;i+=6){c.beginPath();c.moveTo(i,my-2);c.lineTo(i,my+5);c.stroke()}}
 else if(m==='smirk'){c.beginPath();c.moveTo(-12,my+1);c.quadraticCurveTo(4,my+2,15,my-6);c.stroke()}
 else if(m==='wobble'){c.beginPath();c.moveTo(-14,my+1);c.quadraticCurveTo(-7,my-3,0,my+1);c.quadraticCurveTo(7,my+5,14,my);c.stroke()}
 c.restore()}
function head(o){// draws at (0,0) = face centre; o.who: 'r' recruiter, 'd' dimas, 't' darto
 const sk=SKIN[o.who],jaw=o.jaw||(o.who==='r'||o.who==='x'?'square':o.who==='t'?'round':'soft');
 if(o.backHair)o.backHair();
 // neck
 cel(smooth([[-26,60],[26,60],[30,140],[-30,140]]),sk[0],sk[1],[0,-1],{b:[-40,40,80,110],edge:.0});
 [[-1],[1]].forEach(([k])=>cel(new Path2D(`M${k*62} -18 C${k*82} -26 ${k*86} 14 ${k*64} 24 Z`),sk[0],sk[1],[k,0],{b:[-90,-30,180,60],lw:2.6}));
 const F=facePath(jaw);cel(F,sk[0],sk[1],[1,0],{b:[-80,-110,160,210],edge:.62,fn:()=>{
  // blush & under-chin shade
  c.fillStyle='rgba(120,60,50,.18)';c.beginPath();c.ellipse(0,98,60,16,0,0,7);c.fill();
  if(o.stubble){c.fillStyle='rgba(60,40,30,.28)';for(let i=0;i<240;i++){const a=Math.random()*PI,r=40+Math.random()*44;const x=Math.cos(a)*r*.75,y=30+Math.sin(a)*r*.75;if(y>34)c.fillRect(x,y,1.6,1.6)}}
  if(o.freckles){c.fillStyle='rgba(150,80,50,.45)';[[-38,16],[-30,20],[-44,22],[-24,14],[-36,26],[38,16],[30,20],[44,22],[24,14],[36,26]].forEach(([x,y])=>{c.beginPath();c.arc(x,y,1.5,0,7);c.fill()})}
  if(o.blush){c.fillStyle='rgba(240,110,110,.22)';[-1,1].forEach(k=>{c.beginPath();c.ellipse(k*36,22,14,7,0,0,7);c.fill()})}
  if(o.lines){c.strokeStyle='rgba(110,60,45,.45)';c.lineWidth=1.6;[-1,1].forEach(k=>{c.beginPath();c.moveTo(k*26,28);c.quadraticCurveTo(k*32,44,k*28,58);c.stroke()})}}});
 // nose
 c.strokeStyle='rgba(90,45,35,.75)';c.lineWidth=2.4;c.beginPath();c.moveTo(5,10);c.quadraticCurveTo(9,24,2,28);c.stroke();c.fillStyle='rgba(120,60,50,.25)';c.beginPath();c.ellipse(-2,27,7,3,0,0,7);c.fill();
 if(o.shadow==='full'){c.save();c.clip(F);c.fillStyle='#0c0a0c';c.fillRect(-90,-120,180,230);c.restore();
  // glowing white eyes (manga style)
  [[-1],[1]].forEach(([k])=>{const x=k*29,y=-4;const h=o.eyes==='narrow'?4:o.eyes==='wide'?13:9;c.fillStyle='#f4f2ea';c.beginPath();c.ellipse(x,y,17,h,k*.08,0,7);c.fill();
   if(o.eyes!=='narrow'){c.strokeStyle='#0c0a0c';c.lineWidth=2.4;c.beginPath();c.arc(x+(o.lx||0),y,o.eyes==='wide'?4.5:6.5,0,7);c.stroke();c.fillStyle='#0c0a0c';c.beginPath();c.arc(x+(o.lx||0),y,o.eyes==='wide'?1.6:2.6,0,7);c.fill()}else{c.fillStyle='#0c0a0c';c.fillRect(x-6,y-1.5,12,3)}});
  if(o.mouth==='grin'){c.fillStyle='#f4f2ea';const p=new Path2D();p.moveTo(-30,44);p.quadraticCurveTo(0,72,30,44);p.quadraticCurveTo(0,58,-30,44);c.fill(p);c.strokeStyle='#0c0a0c';c.lineWidth=1.6;for(let i=-20;i<=20;i+=8){c.beginPath();c.moveTo(i,48+Math.abs(i)*-.3);c.lineTo(i,60-Math.abs(i)*.35);c.stroke()}}
  c.lineWidth=3.2;c.strokeStyle=OL;c.stroke(F)}
 else{eyesDraw(o);mouthDraw(o);
  if(o.glasses){c.strokeStyle='#2a2420';c.lineWidth=2.6;[[-1],[1]].forEach(([k])=>{c.beginPath();c.ellipse(k*29,-3,22,17,0,0,7);c.stroke();c.fillStyle='rgba(200,220,255,.12)';c.fill()});c.beginPath();c.moveTo(-7,-6);c.quadraticCurveTo(0,-10,7,-6);c.stroke();[[-1],[1]].forEach(([k])=>{c.beginPath();c.moveTo(k*51,-6);c.lineTo(k*64,-10);c.stroke()})}
  if(o.scar){c.strokeStyle='rgba(140,70,60,.8)';c.lineWidth=2.4;c.beginPath();c.moveTo(-40,-40);c.lineTo(-22,-12);c.stroke();c.strokeStyle='rgba(255,230,210,.5)';c.lineWidth=1;c.beginPath();c.moveTo(-38,-40);c.lineTo(-20,-12);c.stroke()}
  if(o.half){c.strokeStyle='#4a2e22';c.lineWidth=4;[[-1],[1]].forEach(([k])=>{c.beginPath();c.moveTo(k*8,-12);c.lineTo(k*50,-12);c.stroke();c.lineWidth=1.4;c.strokeStyle='rgba(60,40,30,.6)';c.beginPath();c.moveTo(k*8,-12);c.quadraticCurveTo(k*10,8,k*28,10);c.quadraticCurveTo(k*48,8,k*50,-12);c.stroke();c.fillStyle='rgba(200,220,255,.1)';c.fill();c.lineWidth=4;c.strokeStyle='#4a2e22'});c.lineWidth=2.4;c.beginPath();c.moveTo(-8,-12);c.quadraticCurveTo(0,-16,8,-12);c.stroke();[[-1],[1]].forEach(([k])=>{c.beginPath();c.moveTo(k*50,-12);c.lineTo(k*64,-14);c.stroke()})}
  if(o.earring){[[-1],[1]].forEach(([k])=>S(pE(k*74,24,4.5,4.5),'#f4efe4',{lw:1.4}))}
  if(o.mustache){S(PS('M-30 40 C-22 28 -6 30 0 36 C6 30 22 28 30 40 C24 46 10 44 0 40 C-10 44 -24 46 -30 40 Z'),'#8a8280',{lw:2.4,sh:[0,28,0,46],hi:.3,dk:.4})}
  if(o.shadow==='upper'){c.save();c.clip(F);const g=c.createLinearGradient(0,-110,0,30);g.addColorStop(0,'rgba(10,8,12,.97)');g.addColorStop(.86,'rgba(10,8,12,.95)');g.addColorStop(1,'rgba(10,8,12,0)');c.fillStyle=g;c.fillRect(-90,-120,180,150);c.restore();c.lineWidth=3.2;c.strokeStyle=OL;c.stroke(F)}
  if(o.sweat){S(PS('M66 -30 C72 -18 74 -8 66 -4 C58 -8 60 -18 66 -30 Z'),'#bfe4ff',{lw:2})}
  if(o.tear){c.fillStyle='rgba(190,230,255,.85)';c.beginPath();c.ellipse(-30,12,3,6,0,0,7);c.fill()}}
 if(o.frontHair)o.frontHair()}
// ---------- hair ----------
const HAIR={
 r:{back:()=>{},front:()=>{cel(smooth([[-70,-30],[-74,-80],[-50,-118],[-6,-132],[44,-126],[74,-96],[72,-40],[62,-66],[40,-92],[0,-96],[-40,-88],[-62,-62]]),'#16151a','rgba(0,0,0,.4)',[1,1],{b:[-80,-140,160,120],hi:'rgba(140,150,190,.35)',lw:3});
   c.strokeStyle='rgba(150,160,200,.35)';c.lineWidth=2;for(let i=0;i<6;i++){c.beginPath();c.moveTo(-46+i*16,-112+Math.abs(i-2.5)*3);c.quadraticCurveTo(-30+i*16,-118,-6+i*16,-110);c.stroke()}
   [[-1],[1]].forEach(([k])=>{c.fillStyle='rgba(30,28,34,.85)';c.beginPath();c.moveTo(k*66,-30);c.lineTo(k*70,-62);c.lineTo(k*64,-4);c.fill()})}},
 d:{back:()=>{cel(smooth([[-74,-40],[-80,-96],[-40,-130],[20,-134],[70,-110],[84,-60],[80,10],[64,-20],[-64,-20],[-82,14]]),'#2a1e1a','rgba(0,0,0,.35)',[1,0],{b:[-90,-140,180,160],lw:3})},
  front:()=>{const strands=[[-70,-60,-62,20],[-50,-80,-34,24],[-26,-90,-6,32],[-2,-94,18,22],[20,-92,42,14],[42,-84,64,6],[60,-70,74,-10]];
   cel(smooth([[-76,-50],[-72,-104],[-30,-132],[24,-132],[66,-112],[80,-60],[72,-30],[60,-6],[46,-40],[30,-8],[12,-38],[-4,6],[-20,-34],[-40,4],[-50,-30],[-68,2]]),'#2a1e1a','rgba(0,0,0,.38)',[1,1],{b:[-90,-140,180,150],hi:'rgba(200,150,110,.25)',lw:3});
   c.strokeStyle='rgba(180,130,100,.35)';c.lineWidth=2;strands.forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(a,b);c.quadraticCurveTo((a+d)/2+6,(b+e)/2,d,e);c.stroke()})}},
 t:{back:()=>{[[-1],[1]].forEach(([k])=>cel(smooth([[k*58,-70],[k*80,-50],[k*84,0],[k*70,20],[k*60,-20]]),'#b0aaa4','rgba(0,0,0,.25)',[k,0],{b:[-90,-80,180,110],lw:2.6}))},
  front:()=>{c.strokeStyle='#8a8480';c.lineWidth=2.2;for(let i=0;i<5;i++){c.beginPath();c.moveTo(-58,-64-i*6);c.quadraticCurveTo(-10,-104-i*4,48,-80-i*3);c.stroke()}
   c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(-12,-88,26,10,-.2,0,7);c.fill()}}};
// ---------- bodies (face centre at 0,0; feet at y≈1320) ----------
function legs(xs,col,shade,shoes){[[-1],[1]].forEach(([k])=>{const P=smooth([[k*8,590],[k*(xs[0]+40),590],[k*(xs[0]+30),900],[k*(xs[1]+30),1248],[k*(xs[1]-38),1250],[k*(xs[1]-44),900],[k*12,640]]);
  cel(P,col,shade,[k,0],{b:[-220,580,440,700],edge:.55});c.strokeStyle='rgba(0,0,0,.28)';c.lineWidth=2;c.beginPath();c.moveTo(k*(xs[0]-10),620);c.quadraticCurveTo(k*(xs[0]-14),900,k*(xs[1]-4),1240);c.stroke();
  const x=k*xs[1],sh=smooth([[x-k*42,1236],[x+k*36,1236],[x+k*60,1262],[x+k*86,1286],[x+k*80,1308],[x-k*44,1310],[x-k*50,1276]]);cel(sh,shoes,'rgba(0,0,0,.45)',[0,1],{b:[x-90,1230,180,85],edge:.55,hi:'rgba(255,255,255,.35)'});
  c.fillStyle='rgba(0,0,0,.4)';c.fillRect(Math.min(x-k*44,x+k*80),1304,124,7)})}
function suitArm(pts,w,col,shade,k){celU(pts,w,col,shade,[k,0],{b:[-320,100,640,600],edge:.5})}
function celU(pts,w,base,shade,dir,o={}){const ps=[];for(let i=0;i<pts.length-1;i++)ps.push(pCap(pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],w[i],w[i+1]));c.save();c.lineJoin='round';c.strokeStyle=OL;c.lineWidth=6.4;ps.forEach(q=>c.stroke(q));c.restore();const P=new Path2D();ps.forEach(q=>P.addPath(q));cel(P,base,shade,dir,{...o,lw:0.01})}
function capsP(pts,w){const p=new Path2D();for(let i=0;i<pts.length-1;i++)p.addPath(pCap(pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],w[i],w[i+1]));return p}
function hand(x,y,a,s=1,skin='#f0cdb0',fist=false){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);const p=fist?smooth([[-20,-8],[20,-10],[26,12],[18,34],[-16,34],[-24,12]]):smooth([[-18,-6],[18,-6],[22,30],[14,56],[2,62],[-12,56],[-22,26]]);cel(p,skin,'rgba(140,70,50,.3)',[1,0],{b:[-30,-10,60,80],lw:2.6});
 c.strokeStyle='rgba(90,45,35,.6)';c.lineWidth=1.6;if(!fist)[-8,2,12].forEach(fx=>{c.beginPath();c.moveTo(fx,30);c.lineTo(fx*1.05,54);c.stroke()});else[-10,0,10].forEach(fx=>{c.beginPath();c.moveTo(fx,12);c.lineTo(fx,30);c.stroke()});c.restore()}
// The Recruiter
function bodyR(){const J='#18171c',JS='rgba(0,0,0,.45)';
 legs([100,90],'#1d1c22','rgba(0,0,0,.4)','#0e0d10');
 // arms behind torso: right arm (viewer left) into pocket
 suitArm([[-196,176],[-226,420],[-170,590]],[56,46,40],J,JS,-1);
 // torso jacket
 const T=smooth([[-40,100],[-120,128],[-214,160],[-222,240],[-190,420],[-160,500],[-176,650],[-40,672],[0,660],[40,672],[176,650],[160,500],[190,420],[222,240],[214,160],[120,128],[40,100]]);
 cel(T,J,JS,[1,0],{b:[-230,100,460,580],edge:.52,hi:'rgba(120,130,170,.18)'});
 // shirt V + tie
 cel(smooth([[-40,104],[0,140],[40,104],[44,140],[0,440],[-44,140]]),'#f2efe8','rgba(120,120,140,.3)',[1,0],{b:[-50,100,100,350],lw:2.4});
 cel(PS('M-16 132 L16 132 L10 162 L22 400 L0 432 L-22 400 L-10 162 Z'),'#a3141c','rgba(60,0,0,.45)',[1,0],{b:[-25,130,50,310],lw:2.4,hi:'rgba(255,160,160,.25)'});cel(PS('M-16 112 L16 112 L14 138 L-14 138 Z'),'#8e1018','rgba(0,0,0,.3)',[1,0],{b:[-20,110,40,30],lw:2.2});
 // lapels
 [[-1],[1]].forEach(([k])=>cel(smooth([[k*40,102],[k*92,130],[k*84,250],[k*56,300],[k*10,440],[k*30,300],[k*44,150]]),'#121116','rgba(0,0,0,.4)',[k,0],{b:[-100,100,200,350],lw:2.6}));
 [[0,470],[0,560]].forEach(([x,y])=>S(pE(x,y,7,7),'#2a2830',{lw:2}));c.fillStyle='rgba(255,255,255,.08)';c.fillRect(-176,640,352,6);
 // pocket square & lapel pin
 S(pR(110,330,40,10,2),'#a3141c',{lw:2});S(pE(-74,210,6,6),'#c8a040',{lw:1.5});
 // left arm (viewer right) holding a folder
 suitArm([[196,176],[236,420],[110,440]],[56,46,40],J,JS,1);
 c.save();c.translate(74,436);c.rotate(-.35);S(pR(-110,-80,120,170,6),'#2a1818',{lw:3,sh:[-110,-80,10,90],hi:.3,dk:.5});c.fillStyle='#c8a040';c.font='bold 14px Georgia';c.textAlign='center';c.fillText('CONTRACT',-50,6);c.restore();
 hand(100,430,1.5,1.15,SKIN.a[0],true);S(pR(84,396,34,18,3),'#f2efe8',{lw:2});}
// Dimas
function bodyD(){const SH='#e9e6e0',SHS='rgba(90,90,120,.35)';
 legs([86,78],'#3a3c44','rgba(0,0,0,.35)','#24201e');
 // belt
 // right arm (viewer left) hanging, holding a crumpled jacket
 celU([[-170,178],[-200,420]],[44,38],SH,SHS,[-1,0],{b:[-260,150,200,300]});
 celU([[-200,420],[-196,560]],[30,26],SKIN.d[0],SKIN.d[1],[-1,0],{b:[-240,400,100,180]});
 S(pR(-236,402,72,30,8),SH,{lw:2.6,sh:[-236,402,-164,432],dk:.4});// rolled sleeve
 {const bx=-196,by=600;c.strokeStyle=OL;c.lineWidth=7;c.beginPath();c.moveTo(bx-26,by);c.quadraticCurveTo(bx,by-34,bx+26,by);c.stroke();c.strokeStyle='#5a3a22';c.lineWidth=4;c.stroke();cel(smooth([[bx-110,by],[bx+110,by],[bx+112,by+170],[bx-112,by+172]],true,.15),'#6a4428','rgba(0,0,0,.35)',[1,0],{b:[bx-115,by,230,175],hi:'rgba(255,220,180,.2)'});S(pR(bx-12,by+8,24,16,3),'#c8a860',{lw:2});c.strokeStyle='rgba(0,0,0,.3)';c.lineWidth=2;c.beginPath();c.moveTo(bx-104,by+40);c.lineTo(bx+104,by+40);c.stroke()}
 hand(-196,556,.05,1.05,SKIN.d[0],true);
 // torso shirt
 const T=smooth([[-34,104],[-100,124],[-174,164],[-176,260],[-150,420],[-130,560],[-140,640],[0,656],[140,640],[130,560],[150,420],[176,260],[174,164],[100,124],[34,104]]);
 cel(T,SH,SHS,[1,0],{b:[-180,100,360,560],edge:.55,fn:()=>{c.strokeStyle='rgba(90,90,120,.35)';c.lineWidth=2;[[-120,300,-60,360],[90,240,30,300],[-100,480,-30,520],[110,470,50,540],[-40,200,0,260]].forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(a,b);c.quadraticCurveTo((a+d)/2+10,(b+e)/2,d,e);c.stroke()})}});
 // open collar + loose tie
 cel(PS('M-34 104 L0 150 L-14 108 Z M34 104 L0 150 L14 108 Z'),SH,SHS,[1,0],{b:[-40,100,80,60],lw:2.4});
 cel(PS('M-8 162 L14 160 L22 192 L28 420 L12 446 L-4 420 L4 196 Z'),'#2a3450','rgba(0,0,0,.35)',[1,0],{b:[-10,160,40,290],lw:2.4});cel(PS('M-12 146 L16 144 L18 166 L-8 168 Z'),'#222a42','rgba(0,0,0,.3)',[1,0],{b:[-12,144,30,24],lw:2.2});
 c.strokeStyle='rgba(80,80,100,.5)';c.lineWidth=1.6;for(let y=200;y<620;y+=70){S(pE(0,y,4,4),'#f8f6f0',{lw:1.4})}
 // belt
 cel(PS('M-140 600 L140 600 L142 632 L-142 632 Z'),'#2a221c','rgba(0,0,0,.3)',[1,0],{b:[-150,600,300,32],lw:2.4});S(pR(-14,600,28,32,4),'#8a8070',{lw:2});
 // lanyard + ID card from the old office job
 c.strokeStyle='#3a4a7a';c.lineWidth=5;c.beginPath();c.moveTo(-40,108);c.lineTo(-60,330);c.moveTo(40,108);c.lineTo(-40,330);c.stroke();
 c.save();c.translate(-50,330);c.rotate(.08);S(pR(-30,0,60,80,5),'#f4f2ea',{lw:2.4});S(pR(-22,10,24,28,2),'#9aa0b0',{lw:1.4});c.fillStyle='#333';c.fillRect(6,14,18,3);c.fillRect(6,22,14,3);c.fillStyle='#3a4a7a';c.fillRect(-30,62,60,18);c.restore();
 // left arm (viewer right) hand in pocket
 celU([[170,178],[204,410]],[44,38],SH,SHS,[1,0],{b:[120,150,140,300]});S(pR(166,392,74,30,8),SH,{lw:2.6,sh:[166,392,240,422],dk:.4});
 celU([[204,420],[150,600]],[30,26],SKIN.d[0],SKIN.d[1],[1,0],{b:[120,400,120,220]});c.fillStyle='#3a3c44';c.beginPath();c.ellipse(140,612,30,16,-.4,0,7);c.fill()}
// Darto
function bodyT(){const CD='#7a2a36',CDS='rgba(40,0,10,.45)',PO='#efe4cc';
 legs([92,80],'#b8a27a','rgba(60,40,10,.3)','#5a3a22');
 // belly + polo
 const T=smooth([[-36,104],[-110,126],[-176,170],[-186,300],[-196,450],[-180,600],[-150,650],[0,668],[150,650],[180,600],[196,450],[186,300],[176,170],[110,126],[36,104]]);
 cel(T,PO,'rgba(120,90,50,.35)',[1,0],{b:[-200,100,400,580],edge:.58});
 c.fillStyle='rgba(120,90,50,.2)';c.beginPath();c.ellipse(0,520,150,110,0,0,7);c.fill();
 cel(PS('M-30 104 L0 140 L30 104 L20 200 L-20 200 Z'),PO,'rgba(120,90,50,.3)',[1,0],{b:[-30,100,60,100],lw:2.4});[150,176].forEach(y=>S(pE(0,y,4,4),'#d8ccb0',{lw:1.4}));
 // logo patch (Patchwork Playhouse)
 S(pE(70,240,30,22),'#5a2a7a',{lw:2.4});c.fillStyle='#ffe9b0';c.font='bold 11px Georgia';c.textAlign='center';c.fillText('PP',70,244);
 // open cardigan panels
 [[-1],[1]].forEach(([k])=>cel(smooth([[k*36,104],[k*110,126],[k*180,170],[k*192,310],[k*200,460],[k*188,620],[k*150,666],[k*70,660],[k*56,400],[k*44,200]]),CD,CDS,[k,0],{b:[-210,100,420,580],edge:.5,fn:()=>{c.strokeStyle='rgba(0,0,0,.18)';c.lineWidth=1.5;for(let y=140;y<660;y+=10){c.beginPath();c.moveTo(k*60,y);c.lineTo(k*190,y);c.stroke()}}}));
 [[-1],[1]].forEach(([k])=>{c.fillStyle='#5a1e28';c.fillRect(k>0?56:-70,140,14,520)});
 // lanyard with keys
 c.strokeStyle='#c02822';c.lineWidth=5;c.beginPath();c.moveTo(-34,108);c.quadraticCurveTo(-20,300,0,420);c.moveTo(34,108);c.quadraticCurveTo(20,300,0,420);c.stroke();[[0,430],[10,450],[-8,452]].forEach(([x,y],i)=>S(pR(x-4,y,8,24,3),i?'#c8c0a8':'#d8b040',{lw:1.6}));
 // arms: right (viewer left) holds a mug at the belly, left (viewer right) scratching the back of the head
 celU([[-176,180],[-210,410],[-90,470]],[50,44,38],CD,CDS,[-1,0],{b:[-260,150,240,360]});
 hand(-90,452,-1.4,1.1,SKIN.t[0],true);
 S(pR(-100,410,70,82,8),'#f4f2ea',{lw:3,sh:[-100,410,-30,492],dk:.3});S(PS('M-30 428 C-6 428 -6 474 -30 474'),'rgba(0,0,0,0)',{lw:6});c.fillStyle='#c02822';c.font='bold 13px Georgia';c.textAlign='center';c.fillText('#1',-65,456);c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=2;c.beginPath();c.moveTo(-80,400);c.quadraticCurveTo(-74,380,-82,362);c.moveTo(-60,400);c.quadraticCurveTo(-54,378,-62,360);c.stroke();
 celU([[176,180],[250,130],[140,-80]],[50,44,38],CD,CDS,[1,0],{b:[100,-60,180,280]});}
function drawChar(who,ex={},x=350,y=210,s=1){c.save();c.translate(x,y);c.scale(s,s);const H=HAIR[who];
 (BODY[who]||{r:bodyR,d:bodyD,t:bodyT}[who])();
 if(who==='t'){/*arm over head drawn after head*/}
 const hs=HSCALE[who]||1.22;c.save();c.translate(0,-30);c.scale(hs,hs);head({who,backHair:H.back,frontHair:H.front,...ex});c.restore();
 if(who==='t')hand(128,-96,2.6,1.15,SKIN.t[0],false);
 c.restore()}

const BODY={},HSCALE={};

// ===== extra cast: cashier (k), stranger ??? (x), receptionist (e), psychiatrist (p) =====
Object.assign(SKIN,{k:['#f6d6bc','rgba(160,80,60,.24)'],x:['#d9b296','rgba(110,60,40,.32)'],e:['#d49f7a','rgba(110,55,35,.3)'],p:['#efc9ab','rgba(150,80,60,.26)']});
Object.assign(HSCALE,{k:1.16,e:1.16,p:1.17,x:1.2});
const FEM=(shade)=>({lash:1,browW:3.2,jaw:'fem'});
// ---------- hair ----------
Object.assign(HAIR,{
 k:{back:()=>cel(smooth([[-82,-60],[-86,-104],[-44,-136],[10,-140],[62,-122],[88,-82],[92,-20],[94,40],[86,78],[62,86],[54,44],[-54,44],[-64,86],[-88,78],[-96,40],[-92,-20]]),'#7a4428','rgba(30,10,0,.4)',[1,0],{b:[-100,-140,200,230],lw:3}),
  front:()=>{cel(smooth([[-86,-24],[-84,-102],[-40,-136],[22,-138],[68,-116],[88,-70],[86,-8],[72,-50],[56,-70],[40,-40],[26,-74],[4,-44],[-14,-78],[-32,-44],[-50,-76],[-68,-38]]),'#7a4428','rgba(30,10,0,.38)',[1,1],{b:[-90,-140,180,140],hi:'rgba(255,190,140,.3)',lw:3});
   [[-1],[1]].forEach(([k])=>cel(smooth([[k*84,-40],[k*92,20],[k*82,74],[k*70,30],[k*68,-26]]),'#7a4428','rgba(30,10,0,.4)',[k,0],{b:[-100,-50,200,130],lw:2.6}));
   c.strokeStyle='rgba(255,200,150,.35)';c.lineWidth=2;[[-60,-110,-40,-60],[-20,-128,0,-70],[24,-126,40,-64],[56,-108,62,-60]].forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(a+8,(b+e)/2,d,e);c.stroke()});
   [[-66,-70,-.5],[-56,-86,-.5]].forEach(([x,y,r])=>{c.save();c.translate(x,y);c.rotate(r);S(pR(-16,-4,32,8,3),'#f4c430',{lw:2});c.restore()})}},
 x:{back:()=>{},front:()=>{cel(smooth([[-68,-30],[-72,-90],[-44,-128],[8,-136],[56,-124],[76,-88],[72,-34],[64,-62],[40,-90],[0,-96],[-38,-92],[-62,-64]]),'#a9abb2','rgba(40,40,60,.38)',[1,1],{b:[-80,-140,160,120],hi:'rgba(255,255,255,.4)',lw:3});
   c.strokeStyle='rgba(60,62,72,.55)';c.lineWidth=2;for(let i=0;i<7;i++){const x=-50+i*16;c.beginPath();c.moveTo(x,-96);c.quadraticCurveTo(x+4,-120,x+10,-132);c.stroke()}
   [[-1],[1]].forEach(([k])=>{c.fillStyle='rgba(60,62,70,.9)';c.beginPath();c.moveTo(k*64,-62);c.lineTo(k*70,-30);c.lineTo(k*66,-6);c.lineTo(k*62,-40);c.fill()});
   c.strokeStyle='#a9abb2';c.lineWidth=3;c.beginPath();c.moveTo(14,-96);c.quadraticCurveTo(30,-70,22,-44);c.stroke();c.strokeStyle=OL;c.lineWidth=1.2;c.stroke()}},
 e:{back:()=>{cel(smooth([[-76,-20],[-80,-96],[-40,-132],[10,-136],[56,-122],[82,-86],[80,-10],[60,30],[-60,30]]),'#2e1e18','rgba(0,0,0,.35)',[1,0],{b:[-90,-140,180,180],lw:3});cel(new Path2D('M92 52 A30 28 0 1 1 91.9 51.9Z'),'#2e1e18','rgba(0,0,0,.4)',[1,1],{b:[40,-10,90,80],lw:3,fn:()=>{c.strokeStyle='rgba(200,150,120,.3)';c.lineWidth=2;c.beginPath();c.arc(62,52,18,3.5,5.5);c.stroke()}})},
  front:()=>{cel(smooth([[-76,-18],[-78,-92],[-44,-130],[-4,-138],[42,-128],[76,-94],[78,-18],[66,-60],[36,-94],[6,-102],[0,-104],[-6,-102],[-36,-94],[-66,-60]]),'#2e1e18','rgba(0,0,0,.35)',[1,1],{b:[-90,-140,180,130],hi:'rgba(210,150,120,.3)',lw:3});
   c.strokeStyle='#2e1e18';c.lineWidth=3;[[-66,-58,-74,30],[66,-58,72,24]].forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(a,b);c.bezierCurveTo(a-10,b+30,d+8,e-30,d,e);c.stroke()});
   c.strokeStyle='rgba(210,150,120,.35)';c.lineWidth=1.8;[[-40,-118,-60,-70],[40,-118,60,-70],[-14,-128,-30,-96],[14,-128,30,-96]].forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(a,b);c.quadraticCurveTo((a+d)/2,b+10,d,e);c.stroke()})}},
 p:{back:()=>cel(smooth([[-80,-50],[-84,-100],[-44,-134],[8,-138],[58,-122],[86,-84],[88,-20],[86,46],[66,58],[56,10],[-56,10],[-70,58],[-88,46],[-90,-20]]),'#4a4448','rgba(0,0,0,.35)',[1,0],{b:[-100,-140,200,200],lw:3}),
  front:()=>{cel(smooth([[-84,-10],[-82,-98],[-40,-134],[14,-138],[64,-118],[86,-76],[84,-20],[72,-56],[48,-82],[10,-92],[-20,-86],[-48,-66],[-66,-30]]),'#4a4448','rgba(0,0,0,.35)',[1,1],{b:[-90,-140,180,140],hi:'rgba(220,220,230,.35)',lw:3});
   c.strokeStyle='rgba(225,225,232,.75)';c.lineWidth=2.6;[[-60,-104,-74,-30],[-30,-124,-58,-56],[30,-126,62,-70],[58,-108,78,-40]].forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(a,b);c.quadraticCurveTo((a+d)/2-6,(b+e)/2,d,e);c.stroke()});
   cel(smooth([[-84,-20],[-90,30],[-78,56],[-68,20],[-66,-24]]),'#4a4448','rgba(0,0,0,.38)',[-1,0],{b:[-95,-30,40,90],lw:2.6})}}});

// ---------- bodies ----------
function femLegs(col,shade,shoe,xs=[58,46]){legs(xs,col,shade,shoe)}
function sleeve(pts,w,col,shade,k){celU(pts,w,col,shade,[k,0],{b:[-260,100,520,600],edge:.5})}
// Cashier — grey polo, black collar, black waist apron, hands clasped
BODY.k=function(){const PO='#bcbbbd',PS_='rgba(40,40,60,.32)',SK=SKIN.k[0];
 femLegs('#1c1c20','rgba(0,0,0,.35)','#f2f0ea');
 const T=smooth([[-34,100],[-96,118],[-150,150],[-160,250],[-128,410],[-122,470],[122,470],[128,410],[160,250],[150,150],[96,118],[34,100]]);
 cel(T,PO,PS_,[1,0],{b:[-170,100,340,380],edge:.56,hi:'rgba(255,255,255,.25)'});
 [[-1],[1]].forEach(([k])=>cel(PS(`M${k*4} 96 L${k*38} 96 L${k*70} 120 L${k*42} 150 L${k*6} 118 Z`),'#151518','rgba(0,0,0,.4)',[k,0],{b:[-75,90,150,65],lw:2.4}));
 cel(PS('M-12 112 L12 112 L12 236 L-12 236 Z'),PO,PS_,[1,0],{b:[-14,110,28,130],lw:2});[136,172,208].forEach(y=>S(pE(0,y,5,5),'#151518',{lw:1.2}));
 // shop logo + name tag
 c.save();c.translate(28,186);S(pE(-26,0,10,10),'#3a9a4a',{lw:1.6});c.fillStyle='#e8f8e0';c.beginPath();c.ellipse(-26,0,3,7,.6,0,7);c.fill();c.fillStyle='#151518';c.font='bold 12px Arial';c.textAlign='left';c.fillText('FRESHMART',-12,5);c.restore();
 S(pR(-120,214,74,24,3),'#f6f4ee',{lw:2});c.fillStyle='#2a2a30';c.font='bold 13px Arial';c.textAlign='center';c.fillText('SARI',-83,231);
 // apron
 cel(smooth([[-140,440],[140,440],[150,600],[160,800],[-160,800],[-150,600]],true,.15),'#16161a','rgba(0,0,0,.45)',[1,0],{b:[-165,440,330,360],hi:'rgba(255,255,255,.08)'});
 c.fillStyle='#0c0c0e';c.fillRect(-150,436,300,24);c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=2;c.strokeRect(-110,560,220,140);c.beginPath();c.moveTo(0,560);c.lineTo(0,700);c.stroke();
 // arms: short sleeves, forearms come in to clasped hands
 [[-1],[1]].forEach(([k])=>{celU([[k*136,170],[k*162,300],[k*120,430],[k*40,486]],[38,34,28,24],SK,SKIN.k[1],[k,0],{b:[-200,150,400,360]});
  sleeve([[k*132,162],[k*160,270]],[46,44],PO,PS_,k);c.strokeStyle='#9a999c';c.lineWidth=3;c.beginPath();c.moveTo(k*136,278);c.lineTo(k*184,266);c.stroke()});
 hand(-22,476,-1.1,1.05,SK,false);hand(26,470,1.05,1.05,SK,false)};
// ??? — the Stranger: long charcoal-olive coat, turtleneck, gloves, umbrella cane
BODY.x=function(){const CO='#565d50',CS='rgba(0,0,0,.42)',GL='#3a2a20';
 legs([100,86],'#1a1a1e','rgba(0,0,0,.4)','#100d0c');
 const T=smooth([[-40,96],[-130,124],[-226,162],[-232,260],[-206,500],[-200,760],[-216,1130],[-30,1150],[0,1140],[30,1150],[216,1130],[200,760],[206,500],[232,260],[226,162],[130,124],[40,96]]);
 cel(T,CO,CS,[1,0],{b:[-240,96,480,1060],edge:.53,hi:'rgba(180,200,170,.15)'});
 // turtleneck
 cel(smooth([[-42,70],[42,70],[52,140],[0,160],[-52,140]]),'#18181c','rgba(0,0,0,.4)',[1,0],{b:[-55,70,110,90],lw:2.4});c.strokeStyle='rgba(255,255,255,.1)';c.lineWidth=1.5;for(let y=80;y<140;y+=10){c.beginPath();c.moveTo(-44,y);c.lineTo(44,y);c.stroke()}
 // upturned collar + lapels
 [[-1],[1]].forEach(([k])=>{cel(smooth([[k*44,40],[k*104,64],[k*120,150],[k*92,170],[k*60,110]]),'#4a5046','rgba(0,0,0,.45)',[k,0],{b:[-125,40,250,135],lw:2.8});
  cel(smooth([[k*56,150],[k*120,170],[k*112,300],[k*40,560],[k*30,300]]),'#4c5248','rgba(0,0,0,.4)',[k,0],{b:[-125,150,250,420],lw:2.6})});
 // belt + buttons + hem split
 cel(PS('M-206 560 L206 560 L204 604 L-204 604 Z'),'#3a4036','rgba(0,0,0,.4)',[0,1],{b:[-210,560,420,44],lw:2.4});S(pR(-26,560,52,44,4),'rgba(0,0,0,0)',{lw:4});c.strokeStyle='#8a7a5a';c.lineWidth=4;c.strokeRect(-24,562,48,40);
 [[-1],[1]].forEach(([k])=>[300,400,500].forEach(y=>S(pE(k*58,y,8,8),'#1a1c18',{lw:2})));c.strokeStyle='rgba(0,0,0,.5)';c.lineWidth=3;c.beginPath();c.moveTo(0,604);c.lineTo(0,1146);c.stroke();
 // arms: viewer-left resting on umbrella handle, viewer-right in coat pocket
 celU([[-200,170],[-236,400],[-226,560]],[60,52,46],CO,CS,[-1,0],{b:[-280,150,200,440]});
 // umbrella (viewer left), behind the coat hem
 c.save();c.translate(-238,590);S(pR(-5,0,10,720,4),'#0e0e10',{lw:2});cel(smooth([[-22,60],[22,60],[14,620],[0,700],[-14,620]]),'#141416','rgba(0,0,0,.4)',[1,0],{b:[-25,60,50,640],lw:2.4});
 c.strokeStyle='#2a2420';c.lineWidth=12;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,-30);c.arc(-26,-30,26,0,-Math.PI,true);c.stroke();c.restore();
 hand(-238,566,0.1,1.2,GL,true);
 celU([[200,170],[236,400],[176,600]],[60,52,46],CO,CS,[1,0],{b:[120,150,160,470]});
 S(PS('M140 580 L214 600 L206 640 L134 622 Z'),'#3e443a',{lw:2.4})};
// Receptionist — beige wrap tunic with brown trim, clipboard
BODY.e=function(){const BE='#ddd4c0',BS='rgba(110,90,60,.32)',TR='#5a3a24',SK=SKIN.e[0];
 femLegs(BE,BS,'#5a3a24',[60,48]);
 const T=smooth([[-34,100],[-96,118],[-148,150],[-156,260],[-126,400],[-140,560],[-150,640],[150,640],[140,560],[126,400],[156,260],[148,150],[96,118],[34,100]]);
 cel(T,BE,BS,[1,0],{b:[-160,100,320,540],edge:.56,hi:'rgba(255,255,255,.25)'});
 c.strokeStyle='rgba(110,90,60,.35)';c.lineWidth=2;[-1,1].forEach(k=>{c.beginPath();c.moveTo(k*70,300);c.quadraticCurveTo(k*60,450,k*76,620);c.stroke()});
 // wrap neckline: trim runs from viewer-left shoulder down to the right side
 c.strokeStyle=TR;c.lineWidth=16;c.lineCap='butt';c.beginPath();c.moveTo(-40,98);c.quadraticCurveTo(10,170,86,250);c.stroke();c.beginPath();c.moveTo(38,98);c.quadraticCurveTo(20,120,6,140);c.stroke();
 c.strokeStyle=OL;c.lineWidth=2;c.beginPath();c.moveTo(-48,96);c.quadraticCurveTo(4,176,80,258);c.moveTo(-32,100);c.quadraticCurveTo(16,164,92,242);c.stroke();
 c.strokeStyle='rgba(110,90,60,.45)';c.lineWidth=2;c.beginPath();c.moveTo(86,250);c.quadraticCurveTo(80,450,96,640);c.stroke();S(pE(78,240,9,9),'#e8e0cc',{lw:2});
 S(pR(-128,214,70,22,3),'#f6f2e8',{lw:2});c.fillStyle='#3a2a20';c.font='bold 12px Arial';c.textAlign='center';c.fillText('MAYA',-93,230);
 // viewer-left arm: hand on hip
 celU([[-136,168],[-176,320],[-108,440]],[40,34,28],BE,BS,[-1,0],{b:[-200,150,120,300]});
 c.strokeStyle=TR;c.lineWidth=10;c.beginPath();c.moveTo(-182,330);c.lineTo(-154,304);c.stroke();celU([[-160,330],[-108,440]],[26,22],SK,SKIN.e[1],[-1,0],{b:[-180,320,90,130]});hand(-104,446,-2.3,1.0,SK,false);
 // viewer-right arm: holding a clipboard against the hip
 celU([[136,168],[166,320],[150,470]],[40,34,28],BE,BS,[1,0],{b:[100,150,100,330]});c.strokeStyle=TR;c.lineWidth=10;c.beginPath();c.moveTo(140,330);c.lineTo(190,322);c.stroke();
 c.save();c.translate(150,520);c.rotate(.12);S(pR(-60,-90,120,170,6),'#8a6a44',{lw:3});S(pR(-50,-76,100,150,2),'#f8f6f0',{lw:1.6});c.fillStyle='#b8b0a0';for(let y=-50;y<60;y+=16)c.fillRect(-38,y,76,3);S(pR(-20,-98,40,16,4),'#c0c0c4',{lw:2});c.restore();
 celU([[166,320],[160,470]],[26,22],SK,SKIN.e[1],[1,0],{b:[130,320,60,160]});hand(160,474,.1,1.0,SK,true)};
// Psychiatrist — white coat over dark patterned blouse, arms crossed
BODY.p=function(){const WC='#f4f4f0',WS='rgba(90,100,130,.3)',SK=SKIN.p[0];
 femLegs('#2a2c38','rgba(0,0,0,.35)','#151416',[62,50]);
 // blouse
 cel(smooth([[-44,100],[44,100],[70,300],[60,640],[-60,640],[-70,300]]),'#1e2840','rgba(0,0,0,.35)',[1,0],{b:[-70,100,140,540],lw:2.4,fn:()=>{c.fillStyle='rgba(200,210,240,.35)';for(let y=110;y<640;y+=22)for(let x=-70+((y/22)%2)*11;x<70;x+=22){c.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?2:5;c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}c.fill()}}});
 const T=smooth([[-40,98],[-108,118],[-168,152],[-176,270],[-150,420],[-160,620],[-170,800],[-40,812],[-44,120],[44,120],[40,812],[170,800],[160,620],[150,420],[176,270],[168,152],[108,118],[40,98]]);
 [[-1],[1]].forEach(([k])=>cel(smooth([[k*40,98],[k*108,118],[k*168,152],[k*176,270],[k*150,420],[k*160,620],[k*170,800],[k*44,812],[k*52,400],[k*60,200]]),WC,WS,[k,0],{b:[-180,96,360,720],edge:.55}));
 [[-1],[1]].forEach(([k])=>cel(smooth([[k*42,100],[k*104,122],[k*96,230],[k*70,300],[k*56,400],[k*58,220]]),'#e8e8e4','rgba(90,100,130,.32)',[k,0],{b:[-110,100,220,300],lw:2.4}));
 // clinic patch + id badge
 c.save();c.translate(-92,320);S(pE(0,0,20,20),'#2a8a8a',{lw:2});c.fillStyle='#e8fffa';c.beginPath();c.moveTo(0,-11);c.quadraticCurveTo(10,0,0,11);c.quadraticCurveTo(-10,0,0,-11);c.fill();c.restore();
 c.fillStyle='#2a6a6a';c.font='bold 10px Arial';c.textAlign='center';c.fillText('CLEARWATER',-92,354);
 c.strokeStyle='#2a6a6a';c.lineWidth=2;c.beginPath();c.moveTo(96,232);c.lineTo(96,262);c.stroke();S(pR(76,260,44,58,4),'#f8f8f4',{lw:2});S(pR(84,268,28,22,2),'#a0b4c8',{lw:1});c.fillStyle='#555';c.fillRect(82,298,32,3);c.fillRect(82,306,24,3);
 // crossed arms
 celU([[-160,170],[-178,330],[-110,440],[80,400]],[44,40,38,34],WC,WS,[1,0],{b:[-190,160,290,300]});
 celU([[160,170],[178,330],[110,440],[-80,404]],[44,40,38,34],'#eeeeea',WS,[1,1],{b:[-90,160,280,300]});
 hand(96,392,1.9,1.0,SK,true);hand(-98,396,-1.6,1.0,SK,true);
 c.strokeStyle='rgba(90,100,130,.35)';c.lineWidth=2;[[-60,430,60,412],[-40,446,70,430]].forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke()})};

// ===== anime art-style upgrade: V-jaw, pale peach skin, big detailed eyes, pointed-lock hair, thin warm lineart =====
const LINE='#3a2420';
Object.assign(SKIN,{d:['#fbe1cc','rgba(214,140,120,.42)'],r:['#f6d8c2','rgba(200,130,110,.4)'],a:['#f6d8c2','rgba(200,130,110,.4)'],t:['#f8dcc6','rgba(214,140,120,.4)'],
 k:['#fde6d4','rgba(232,150,128,.4)'],x:['#f2d2bc','rgba(190,120,100,.42)'],e:['#ecc0a0','rgba(190,110,80,.42)'],p:['#f8dcc8','rgba(214,140,120,.4)']});
// thinner, warmer lineart everywhere
cel=function(path,base,shade,dir=[1,0],o={}){c.save();c.fillStyle=base;c.fill(path);c.clip(path);const b=o.b||[-300,-300,600,600];const cx=b[0]+b[2]/2,cy=b[1]+b[3]/2,hx=b[2]/2*dir[0],hy=b[3]/2*dir[1];
 const g=c.createLinearGradient(cx-hx,cy-hy,cx+hx,cy+hy);const e=o.edge??.55;g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(Math.max(0,e),'rgba(0,0,0,0)');g.addColorStop(Math.min(1,e+.03),shade);g.addColorStop(1,shade);c.fillStyle=g;c.fillRect(b[0],b[1],b[2],b[3]);
 if(o.hi){const h=c.createLinearGradient(b[0],b[1],b[0]+b[2]*.6,b[1]+b[3]*.6);h.addColorStop(0,o.hi);h.addColorStop(.45,'rgba(255,255,255,0)');c.fillStyle=h;c.fillRect(b[0],b[1],b[2],b[3])}
 if(o.fn)o.fn();c.restore();c.lineJoin='round';c.lineWidth=o.lw?Math.min(o.lw,2.4):2.2;c.strokeStyle=o.oc||LINE;c.stroke(path)};
celU=function(pts,w,base,shade,dir,o={}){const ps=[];for(let i=0;i<pts.length-1;i++)ps.push(pCap(pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],w[i],w[i+1]));c.save();c.lineJoin='round';c.strokeStyle=LINE;c.lineWidth=4.4;ps.forEach(q=>c.stroke(q));c.restore();const P=new Path2D();ps.forEach(q=>P.addPath(q));cel(P,base,shade,dir,{...o,lw:0.01})};

// ---------- face ----------
function faceA(kind){if(kind==='fem2')return new Path2D('M0 -104 C-44 -104 -71 -86 -71 -44 L-71 4 C-70 30 -60 48 -42 62 L-12 79 Q0 84 12 79 L42 62 C60 48 70 30 71 4 L71 -44 C71 -86 44 -104 0 -104 Z');return new Path2D('M0 -104 C-40 -104 -66 -86 -66 -44 L-66 2 C-65 30 -54 50 -38 66 L-10 88 Q0 95 10 88 L38 66 C54 50 65 30 66 2 L66 -44 C66 -86 40 -104 0 -104 Z')}
// tapered pointed lock: root (x0,y0) -> tip (x1,y1), width w, bend b
function lock(x0,y0,x1,y1,w,b=0){const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,mx=x0+dx*.45+nx*b,my=y0+dy*.45+ny*b;
 const p=new Path2D();p.moveTo(x0+nx*w/2,y0+ny*w/2);p.quadraticCurveTo(mx+nx*w*.42,my+ny*w*.42,x1,y1);p.quadraticCurveTo(mx-nx*w*.42,my-ny*w*.42,x0-nx*w/2,y0-ny*w/2);p.closePath();return p}
function lockS(x0,y0,x1,y1,w,b=0){const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,nx=-uy,ny=ux,mx=x0+dx*.5+nx*b,my=y0+dy*.5+ny*b,tw=w*.22;
 const p=new Path2D();p.moveTo(x0+nx*w/2,y0+ny*w/2);p.quadraticCurveTo(mx+nx*w*.5,my+ny*w*.5,x1+nx*tw-ux*tw,y1+ny*tw-uy*tw);p.quadraticCurveTo(x1+ux*tw*.6,y1+uy*tw*.6,x1-nx*tw-ux*tw,y1-ny*tw-uy*tw);p.quadraticCurveTo(mx-nx*w*.5,my-ny*w*.5,x0-nx*w/2,y0-ny*w/2);p.closePath();return p}
function hairParts(H,front){return (front?H.front:H.back||[]).map(l=>l.length?(H.soft?lockS(...l):lock(...l)):l)}
function hairA(H,front){const P=new Path2D();hairParts(H,front).forEach(p=>P.addPath(p));return P}
let HOFF=null;
function paintHair(P,H,shine,parts){parts=parts||[P];const T=c.getTransform(),cv=c.canvas;
 if(!HOFF||HOFF.width!==cv.width||HOFF.height!==cv.height){HOFF=document.createElement('canvas');HOFF.width=cv.width;HOFF.height=cv.height}
 const o=HOFF.getContext('2d');o.setTransform(1,0,0,1,0,0);o.clearRect(0,0,HOFF.width,HOFF.height);o.setTransform(T);
 o.save();if(H.gap){const [gx,gy,grx,gry]=H.gap,cp=new Path2D();cp.rect(-400,-400,800,800);cp.ellipse(gx,gy,grx,gry,0,0,7);o.clip(cp,'evenodd')}o.strokeStyle=H.ln;o.lineWidth=3.6;o.lineJoin='round';parts.forEach(q=>o.stroke(q));o.restore();
 o.fillStyle=H.col;parts.forEach(q=>o.fill(q));
 o.globalCompositeOperation='source-atop';
 const g=o.createLinearGradient(0,-140,0,90);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.55,'rgba(0,0,0,0)');g.addColorStop(1,H.sh);o.fillStyle=g;o.fillRect(-130,-160,260,280);
 if(shine!==false&&H.shine==='streak'){o.fillStyle=H.hi;[[-62,-118,-70,-86],[-50,-126,-56,-92],[-30,-132,-34,-98],[-18,-134,-20,-104],[4,-136,4,-102],[22,-134,24,-104],[40,-128,46,-96],[56,-120,64,-90]].forEach(([a,b,d,e],i)=>{o.globalAlpha=i%2?.7:1;o.fill(lock(a,b,d,e,i%2?4:7,i%2?2:-2))});o.globalAlpha=1}
 else if(shine!==false){o.fillStyle=H.hi;const y0=H.ring??-92;o.beginPath();for(let i=-4;i<=4;i++){const x=i*16,yy=y0+i*i*1.3;o.moveTo(x-10,yy+2);o.quadraticCurveTo(x-2,yy-8,x+7,yy-2);o.quadraticCurveTo(x+1,yy+1,x-4,yy+7);o.closePath()}o.fill()}
 o.strokeStyle=H.ln;o.lineWidth=1.2;(H.strands||[]).forEach(([a,b,d,e,br])=>{const L=Math.hypot(d-a,e-b);if(br)o.setLineDash([L*.4,L*.22,L*2]);o.beginPath();o.moveTo(a,b);o.quadraticCurveTo((a+d)/2+4,(b+e)/2,d,e);o.stroke();o.setLineDash([])});
 // keep the outline only on the silhouette: re-stroke outer edge already drawn under the fill
 o.globalCompositeOperation='source-over';
 c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(HOFF,0,0);c.restore()}
function eyeA(k,o){const fem=!!o.lash,ew=fem?21:18,h=fem?17:12.5,ey=o._ey??8;const x=k*(o._sp??31);c.save();c.translate(x,ey);c.scale(k,1);
 const lid=o.eyes==='narrow'?.55:o.eyes==='tired'?.32:o.eyes==='half'?.4:0,ln='#2a1a1c';
 if(o.eyes==='closed'){c.strokeStyle=ln;c.lineWidth=fem?3.4:2.8;c.lineCap='round';c.beginPath();c.moveTo(-ew+2,0);c.quadraticCurveTo(0,o.mouth==='grin'||o.happy?-9:7,ew,-(o.mouth==='grin'?1:2));c.stroke();if(fem){c.lineWidth=2;c.beginPath();c.moveTo(ew,-2);c.lineTo(ew+5,-5);c.stroke()}c.restore();return}
 const top=-h*(1-lid*1.4)-(o.eyes==='wide'?3:0),bot=h*.62+(o.eyes==='wide'?2:0);
 const E=new Path2D();E.moveTo(-ew,1);E.bezierCurveTo(-ew*.6,top*1.05,ew*.5,top*1.1,ew+1,top*.35);E.bezierCurveTo(ew*.7,bot*.9,-ew*.4,bot,-ew,1);E.closePath();
 c.fillStyle='#fbf8f6';c.fill(E);c.save();c.clip(E);
 const ir=o.eyes==='wide'?8:fem?12.5:10.5,iry=fem?h*1.02:h*.95,ix=1+(o.lx||0)*k;const ic=o.iris||'#4a4a58';
 const g=c.createLinearGradient(0,-iry,0,iry);g.addColorStop(0,'#16121a');g.addColorStop(.45,ic);g.addColorStop(1,shadeHex(ic,1.55));c.fillStyle=g;c.beginPath();c.ellipse(ix,1,ir,iry,0,0,7);c.fill();
 c.strokeStyle='rgba(20,14,20,.75)';c.lineWidth=1.2;c.stroke();
 c.fillStyle='rgba(10,8,12,.9)';c.beginPath();c.ellipse(ix,1,ir*.42,iry*.5,0,0,7);c.fill();
 c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(ix,iry*.55,ir*.6,iry*.22,0,0,7);c.fill();
 c.fillStyle='rgba(120,80,100,.32)';c.fillRect(-ew,top*1.2,ew*2.2,(bot-top)*.32);// lid shadow on the eyeball
 c.fillStyle='#fff';c.beginPath();c.ellipse(ix-3.5,-iry*.38,3.6,4.4,0,0,7);c.fill();c.beginPath();c.arc(ix+4.5,iry*.42,1.6,0,7);c.fill();c.restore();
 // upper lash line (thick) + outer wing, lower lash (thin), crease
 c.strokeStyle=ln;c.lineCap='round';c.lineJoin='round';c.lineWidth=fem?4.2:3.2;c.beginPath();c.moveTo(-ew-1,2);c.bezierCurveTo(-ew*.6,top*1.08,ew*.5,top*1.13,ew+2,top*.35);c.stroke();
 if(fem){c.lineWidth=2.4;c.beginPath();c.moveTo(ew+1,top*.4);c.lineTo(ew+7,top*.55-3);c.moveTo(ew-3,top*.7);c.lineTo(ew+4,top*.95-2);c.stroke()}
 c.lineWidth=1.1;c.strokeStyle='rgba(60,30,30,.6)';c.beginPath();c.moveTo(-ew*.3,bot*.98);c.quadraticCurveTo(ew*.4,bot*.95,ew*.95,bot*.4);c.stroke();
 c.strokeStyle='rgba(120,60,50,.45)';c.lineWidth=1.2;c.beginPath();c.moveTo(-ew*.5,top*1.45-2);c.quadraticCurveTo(ew*.3,top*1.6-3,ew*.95,top*.9-2);c.stroke();
 c.restore()}
function shadeHex(hex,f){const n=parseInt(hex.slice(1),16),r=Math.min(255,(n>>16)*f|0),g=Math.min(255,((n>>8)&255)*f|0),b=Math.min(255,(n&255)*f|0);return `rgb(${r},${g},${b})`}
function browA(k,o){const fem=!!o.lash,x=k*(o._sp??31);const by=(o._by??-22)+(o.brow==='up'?-6:0)+(o.brow==='one'&&k>0?-7:0);const inner=o.brow==='sad'?-6:o.brow==='angry'?6:0;
 c.save();c.fillStyle=o.browc||'#2a1c1c';c.beginPath();c.moveTo(x-k*16,by+inner);c.quadraticCurveTo(x,by-5,x+k*17,by+2);c.quadraticCurveTo(x,by-(fem?2.4:1),x-k*16,by+inner+(fem?2.2:3.4));c.fill();c.restore()}
function mouthA(o){const my=o._my??56,m=o.mouth||'neutral';c.save();c.strokeStyle='#6a2e2a';c.lineWidth=1.9;c.lineCap='round';c.fillStyle='#8a3a3a';
 if(m==='neutral'){c.beginPath();c.moveTo(-8,my);c.quadraticCurveTo(0,my+1,8,my);c.stroke()}
 else if(m==='frown'){c.beginPath();c.moveTo(-9,my+2);c.quadraticCurveTo(0,my-3,9,my+2);c.stroke()}
 else if(m==='smile'){c.beginPath();c.moveTo(-11,my-2);c.quadraticCurveTo(0,my+6,11,my-2);c.stroke()}
 else if(m==='grin'){const p=new Path2D(`M-13 ${my-3} Q0 ${my-1} 13 ${my-3} Q8 ${my+12} 0 ${my+12} Q-8 ${my+12} -13 ${my-3}Z`);c.fill(p);c.fillStyle='#e88a8a';c.beginPath();c.ellipse(0,my+8,6,3,0,0,7);c.fill();c.fillStyle='#fff';c.fillRect(-9,my-2.4,18,3);c.stroke(p)}
 else if(m==='open'){c.beginPath();c.ellipse(0,my+2,5,6,0,0,7);c.fill();c.stroke()}
 else if(m==='sigh'){c.beginPath();c.ellipse(0,my+1,4.5,2.6,0,0,7);c.fill();c.stroke()}
 else if(m==='teeth'){c.fillStyle='#fff';c.beginPath();c.moveTo(-10,my-2);c.lineTo(10,my-2);c.lineTo(8,my+4);c.lineTo(-8,my+4);c.closePath();c.fill();c.stroke()}
 else if(m==='wobble'){c.beginPath();c.moveTo(-10,my+1);c.quadraticCurveTo(-5,my-2,0,my+1);c.quadraticCurveTo(5,my+4,10,my);c.stroke()}
 else if(m==='smirk'){c.beginPath();c.moveTo(-8,my+1);c.quadraticCurveTo(4,my+2,11,my-4);c.stroke()}
 c.restore()}

const HAIRA={};const MALE={d:1,r:1,t:1,x:1};
head=function(o){const w=o.who,sk=SKIN[w],H=MALE[w]?{}:(HAIRA[w]||{});const F=MALE[w]?facePath(w==='r'||w==='x'?'square':w==='t'?'round':'soft'):faceA(w==='k'||w==='e'||w==='p'?'fem2':0);
 // Maya (~25, warm & composed): slightly smaller, calmer eyes, gentle blush
 if(w==='e')o={_ey:4,_sp:41,_es:1.0,_iry:.94,_irx:.96,_my:53,_ms:1.12,_ny:36,_by:-27,_er:-8,_bx:2,_bdy:-5,_bs:1.1,_nose:'hatch',_bh:1,_bha:.6,...o};
 // Dr. Sekar (~50, calm & observant): narrower, heavier-lidded eyes, low brows, almost no blush
 if(w==='p')o={_ey:4,_sp:39,_es:.92,_iry:.84,_irx:.9,_lid:4,_my:52,_ms:1.0,_ny:34,_by:-26,_er:-4,_bx:0,_bdy:-4,_bs:.9,_nose:'hatch',_bh:1,_bha:.25,...o};
 if(w==='k')o={_ey:2,_sp:42.5,_es:1.09,_iry:1.02,_my:54.5,_ms:1.26,_ny:39,_by:-25.5,_er:-13,_bx:4,_bdy:-6.5,_bs:1.38,_nose:'hatch',_noears:1,_bh:1,...o};
 if(MALE[w])o={...o,_ey:-2,_sp:29,_by:-26,_my:50};
 if(MALE[w]&&o.backHair)o.backHair();
 if(H.back)paintHair(hairA(H,false),H,false,hairParts(H,false));if(H.backFn)H.backFn();
 // neck + ears
 cel(new Path2D('M-24 60 L24 60 L27 142 L-27 142 Z'),sk[0],sk[1],[0,-1],{b:[-30,50,60,100],edge:.0,lw:2});
 c.save();c.fillStyle=sk[1];c.beginPath();c.moveTo(-26,64);c.quadraticCurveTo(0,108,26,64);c.lineTo(26,92);c.lineTo(-26,92);c.fill();c.restore();
 if(!o._noears)[[-1],[1]].forEach(([k])=>cel(new Path2D(`M${k*62} -14 C${k*80} -22 ${k*84} 16 ${k*64} 28 Z`),sk[0],sk[1],[k,0],{b:[-90,-30,180,60]}));
 cel(F,sk[0],'rgba(0,0,0,0)',[1,0],{fn:()=>{
  // hair shadow on the forehead (the bangs, offset down)
  if(H.front&&!o.shadow){c.save();c.translate(2,10);c.fillStyle=sk[1];c.fill(hairA(H,true));c.restore()}
  c.fillStyle=sk[1];c.beginPath();c.moveTo(66,-20);c.quadraticCurveTo(52,40,10,92);c.lineTo(66,92);c.fill();
  if(o.stubble){c.fillStyle='rgba(90,100,130,.14)';c.beginPath();c.moveTo(-60,30);c.quadraticCurveTo(-40,70,0,94);c.quadraticCurveTo(40,70,60,30);c.quadraticCurveTo(30,62,0,66);c.quadraticCurveTo(-30,62,-60,30);c.fill()}
  if(!o._bh&&(o.blush||o.lash)){c.fillStyle=o.blush?'rgba(255,120,130,.3)':'rgba(255,140,140,.16)';[-1,1].forEach(k=>{c.beginPath();c.ellipse(k*38,32,15,7,0,0,7);c.fill()});if(o.blush){c.strokeStyle='rgba(230,90,100,.5)';c.lineWidth=1.2;[-1,1].forEach(k=>[-6,0,6].forEach(d=>{c.beginPath();c.moveTo(k*38+d-2,36);c.lineTo(k*38+d+3,28);c.stroke()}))}}
  if(o._bh){const bx=(o._sp??42)+(o._bx||0),bc=(o._ey??12)+29*(o._es||1)+(o._bdy||0),bs=o._bs||1;const ba=o._bha??1;c.fillStyle=o.blush?`rgba(255,110,120,${.36*Math.max(ba,.6)})`:`rgba(255,120,130,${.2*ba})`;[-1,1].forEach(k=>{c.beginPath();c.ellipse(k*bx,bc,17*bs,9*bs,0,0,7);c.fill()});c.strokeStyle=`rgba(225,80,95,${.55*ba})`;c.lineWidth=1.1;[-1,1].forEach(k=>[-9,-4,1,6].forEach(d=>{c.beginPath();c.moveTo(k*bx+(d-2)*bs,bc+5*bs);c.lineTo(k*bx+(d+3)*bs,bc-5*bs);c.stroke()}))}
  if(o.freckles){const fx=o._bh?(o._sp??42)+(o._bx||0):38,fy=o._bh?(o._ey??12)+29*(o._es||1)+(o._bdy||0)-3:27;c.fillStyle='rgba(180,100,70,.5)';[[-2,-3],[5,2],[-8,3],[10,-4],[-12,-2]].forEach(([dx,dy])=>[-1,1].forEach(k=>{c.beginPath();c.arc(k*(fx+dx),fy+dy,1.3,0,7);c.fill()}))}
  if(o.lines){c.strokeStyle='rgba(150,80,60,.4)';c.lineWidth=1.2;[-1,1].forEach(k=>{c.beginPath();c.moveTo(k*20,36);c.quadraticCurveTo(k*26,48,k*22,58);c.stroke();c.beginPath();c.moveTo(k*22,20);c.quadraticCurveTo(k*31,24,k*42,20);c.stroke()})}}});
 // nose: a small shadow wedge + tip line
 if(o._nose==='hatch'){const nyc=o._ny??25,ns=o._ns||1;c.save();c.translate(0,nyc);c.scale(ns,ns);c.translate(0,-25);c.strokeStyle='rgba(150,80,70,.75)';c.lineWidth=1.1;[-3,0,3].forEach(d=>{c.beginPath();c.moveTo(d,20);c.lineTo(d,25);c.stroke()});c.lineWidth=1.4;c.beginPath();c.moveTo(-1,31);c.lineTo(3,31);c.stroke();c.restore()}else{const ny=MALE[w]?-8:0;c.fillStyle=sk[1];c.beginPath();c.moveTo(4,16+ny);c.lineTo(8,36+ny);c.lineTo(2,37+ny);c.fill();c.strokeStyle='rgba(120,60,50,.7)';c.lineWidth=1.5;c.beginPath();c.moveTo(1,37+ny);c.lineTo(6,37+ny);c.stroke()}
 if(o.shadow==='full'){c.save();c.clip(F);c.fillStyle='#0c0a0c';c.fillRect(-90,-120,180,230);c.restore();
  [[-1],[1]].forEach(([k])=>{const x=k*(MALE[w]?29:31),y=MALE[w]?-4:6;const h=o.eyes==='narrow'?4:o.eyes==='wide'?13:9;c.fillStyle='#f4f2ea';c.beginPath();c.ellipse(x,y,17,h,k*.08,0,7);c.fill();
   if(o.eyes!=='narrow'){c.strokeStyle='#0c0a0c';c.lineWidth=2.4;c.beginPath();c.arc(x,y,o.eyes==='wide'?4.5:6.5,0,7);c.stroke();c.fillStyle='#0c0a0c';c.beginPath();c.arc(x,y,o.eyes==='wide'?1.6:2.6,0,7);c.fill()}else{c.fillStyle='#0c0a0c';c.fillRect(x-6,y-1.5,12,3)}});
  if(o.mouth==='grin'){c.fillStyle='#f4f2ea';const p=new Path2D();p.moveTo(-28,48);p.quadraticCurveTo(0,74,28,48);p.quadraticCurveTo(0,60,-28,48);c.fill(p);c.strokeStyle='#0c0a0c';c.lineWidth=1.6;for(let i=-18;i<=18;i+=8){c.beginPath();c.moveTo(i,52);c.lineTo(i,62-Math.abs(i)*.3);c.stroke()}}
  c.lineWidth=2.2;c.strokeStyle=LINE;c.stroke(F)}
 else{
  if(o.shadow!=='upper'){[-1,1].forEach(k=>eyeA(k,o));[-1,1].forEach(k=>browA(k,o))}
  mouthA(o);
  if(o.glasses){c.strokeStyle='#3a2a24';c.lineWidth=2.2;[[-1],[1]].forEach(([k])=>{c.beginPath();c.ellipse(k*31,6,21,17,0,0,7);c.stroke();c.fillStyle='rgba(200,220,255,.12)';c.fill()});c.beginPath();c.moveTo(-10,2);c.quadraticCurveTo(0,-3,10,2);c.stroke();[[-1],[1]].forEach(([k])=>{c.beginPath();c.moveTo(k*52,2);c.lineTo(k*64,-4);c.stroke()});c.fillStyle='rgba(255,255,255,.5)';[-1,1].forEach(k=>c.fillRect(k*31-12,-4,6,2))}
  if(o.half){c.strokeStyle='#5a3a2a';c.lineWidth=3;[[-1],[1]].forEach(([k])=>{c.beginPath();c.moveTo(k*10,-6);c.lineTo(k*50,-6);c.stroke();c.lineWidth=1;c.strokeStyle='rgba(90,60,40,.6)';c.beginPath();c.moveTo(k*10,-6);c.quadraticCurveTo(k*12,18,k*30,19);c.quadraticCurveTo(k*48,18,k*50,-6);c.stroke();c.lineWidth=3;c.strokeStyle='#5a3a2a'});c.lineWidth=1.8;c.beginPath();c.moveTo(-10,-6);c.quadraticCurveTo(0,-10,10,-6);c.stroke()}
  if(o.mustache){cel(new Path2D('M-24 46 C-18 36 -5 38 0 43 C5 38 18 36 24 46 C18 50 8 49 0 46 C-8 49 -18 50 -24 46 Z'),'#a8a29e','rgba(0,0,0,.2)',[0,1],{b:[-26,36,52,16]})}
  if(o.scar){c.strokeStyle='rgba(170,90,80,.85)';c.lineWidth=2;c.beginPath();c.moveTo(-44,-34);c.lineTo(-24,-4);c.stroke()}
  if(o.earring){[[-1],[1]].forEach(([k])=>S(pE(k*72,30,4,4),'#f8f2e8',{lw:1.2}))}
  if(o.shadow==='upper'){c.save();c.clip(F);const g=c.createLinearGradient(0,-110,0,32);g.addColorStop(0,'rgba(12,10,16,.97)');g.addColorStop(.84,'rgba(12,10,16,.94)');g.addColorStop(1,'rgba(12,10,16,0)');c.fillStyle=g;c.fillRect(-90,-120,180,152);c.restore();c.lineWidth=2.2;c.strokeStyle=LINE;c.stroke(F)}
  if(o.sweat){cel(new Path2D('M62 -20 C68 -8 70 2 62 6 C54 2 56 -8 62 -20 Z'),'#cdeaff','rgba(120,170,220,.4)',[1,0],{b:[52,-22,20,30]})}
  if(o.tear){c.fillStyle='rgba(190,230,255,.85)';c.beginPath();c.ellipse(-30,22,3,6,0,0,7);c.fill()}}
 if(MALE[w]&&o.frontHair)o.frontHair();
 if(H.front)paintHair(hairA(H,true),H,true,hairParts(H,true));if(H.frontFn)H.frontFn(o);
 if(o.eye2&&!o.shadow)[-1,1].forEach(k=>browB(k,o))};

// ---------- hair sets (pointed locks) ----------
const cap=(w=74,top=-136,low=-40)=>new Path2D(`M${-w} ${low} C${-w-4} -92 -46 ${top} 0 ${top} C46 ${top} ${w+4} -92 ${w} ${low} L${w-8} -46 Q0 -62 ${-w+8} -46 Z`);
HAIRA.d={col:'#262a36',hi:'rgba(140,150,190,.75)',sh:'rgba(0,0,10,.45)',ln:'#0e1018',ring:-100,
 back:[new Path2D('M-74 -30 C-80 -100 -40 -136 0 -136 C40 -136 80 -100 74 -30 L70 30 L-70 30 Z')],
 front:[cap(76,-138,-26),[-58,-96,-72,6,38,-4],[-40,-112,-50,-12,40,-6],[-20,-118,-30,-20,42,-4],[0,-120,4,-24,40,4],[12,-118,-10,-4,26,-10],[26,-116,34,-22,40,4],[44,-108,58,-14,40,6],[60,-92,76,8,32,4],[-66,-60,-76,40,20,-3],[66,-60,76,40,20,3]],
 strands:[[-40,-120,-46,-30],[0,-126,6,-40],[36,-120,44,-34]]};
HAIRA.k={soft:1,col:'#8a4a2c',hi:'rgba(240,170,120,.55)',sh:'rgba(60,20,0,.42)',ln:'#3a1a0e',shine:'streak',
 long:[new Path2D('M-98 -6 C-104 -108 -48 -146 4 -146 C56 -146 104 -110 98 -6 C104 40 112 140 114 220 C116 262 108 292 98 306 L-98 306 C-108 292 -116 262 -114 220 C-112 140 -104 40 -98 -6 Z'),
  [-108,230,-120,330,40,-12],[-78,250,-84,340,38,8],[-46,256,-44,330,36,-6],[46,256,44,330,36,6],[78,250,84,340,38,-8],[108,230,120,330,40,12]],
 front:[new Path2D('M-98 -6 C-104 -108 -48 -146 4 -146 C56 -146 104 -110 98 -6 Q94 -42 78 -60 Q0 -94 -78 -60 Q-94 -42 -98 -6 Z'),
  [-58,-104,-70,-14,24,-6],[-42,-112,-50,-20,22,-5],[-26,-118,-32,-18,22,-3],[-12,-120,-14,-10,18,-2],[2,-122,4,-6,16,1],[16,-120,18,-14,20,3],[30,-116,36,-18,22,4],[46,-110,54,-20,22,5],[62,-100,70,-16,22,7],
  [-68,-104,-104,110,34,-18],[-102,96,-90,250,30,14],[-90,236,-108,320,24,-10],[-70,-30,-84,150,22,10],[-84,140,-70,240,18,-8],
  [68,-104,104,110,34,18],[102,96,90,250,30,-14],[90,236,108,320,24,10],[70,-30,84,150,22,-10],[84,140,70,240,18,8]],
 gap:[0,-146,30,14],strands:[[-30,-134,-40,-60],[0,-138,2,-60],[30,-134,38,-60],[-90,0,-104,100],[90,0,104,100],[-98,120,-94,230],[98,120,94,230]],
 frontFn:()=>{[[-62,-76,-.5],[-52,-90,-.5]].forEach(([x,y,r])=>{c.save();c.translate(x,y);c.rotate(r);S(pR(-14,-3.5,28,7,3),'#f4c430',{lw:1.4});c.restore()})}};
HAIRA.e={soft:1,col:'#3a2620',hi:'rgba(230,170,140,.7)',sh:'rgba(10,0,0,.45)',ln:'#160a06',
 backFn:()=>{cel(new Path2D('M96 46 A30 28 0 1 1 95.9 45.9Z'),'#3a2620','rgba(0,0,0,.4)',[1,1],{b:[36,16,64,60],oc:'#160a06'})},
 back:[new Path2D('M-78 -30 C-82 -104 -40 -138 0 -138 C40 -138 82 -104 78 -30 L74 30 L-74 30 Z')],
 front:[new Path2D('M-84 -16 C-88 -106 -42 -140 0 -140 C42 -140 88 -106 84 -16 L70 -60 C52 -90 20 -104 0 -112 C-20 -104 -52 -90 -70 -60 Z'),[-4,-118,-60,-24,40,-16],[4,-118,60,-24,40,16],[-70,-70,-82,46,22,-5],[70,-70,82,46,22,5]],
 strands:[[-10,-128,-46,-50],[10,-128,46,-50]]};
HAIRA.p={soft:1,col:'#5e5862',hi:'rgba(235,232,240,.85)',sh:'rgba(0,0,10,.4)',ln:'#26222a',
 back:[new Path2D('M-84 -50 C-86 -108 -44 -140 8 -140 C60 -134 88 -104 88 -30 L88 50 C86 62 70 64 64 60 L56 14 L-56 14 L-68 60 C-84 64 -90 54 -90 40 Z')],
 front:[cap(84,-142,-24),[34,-116,-44,-36,56,-18],[6,-118,-66,-24,40,-12],[50,-106,62,-24,40,8],[66,-90,78,-6,32,6],[-72,-66,-86,54,28,-4],[74,-66,88,54,28,4]],
 strands:[[30,-124,-20,-60],[50,-116,58,-50]]};
HAIRA.x={col:'#a6aab6',hi:'rgba(255,255,255,.9)',sh:'rgba(30,30,50,.45)',ln:'#4a4e5a',ring:-110,
 front:[new Path2D('M-70 -40 C-74 -100 -40 -136 4 -138 C52 -136 76 -100 70 -40 L64 -68 C40 -96 -40 -96 -64 -68 Z'),[16,-100,30,-44,12,-8]],
 strands:[[-40,-90,-30,-128],[0,-94,10,-130],[36,-88,44,-122]]};
HAIRA.t={col:'#aaa6a2',hi:'rgba(255,255,255,.6)',sh:'rgba(40,40,40,.3)',ln:'#5a5652',
 front:[[-60,-70,-80,-6,22,-6],[-58,-84,-78,-30,18,-4],[60,-70,80,-6,22,6],[58,-84,78,-30,18,4]],
 frontFn:()=>{c.fillStyle='rgba(255,255,255,.4)';c.beginPath();c.ellipse(-10,-90,24,8,-.2,0,7);c.fill()}};
HAIRA.r={col:'#16151a',hi:'rgba(150,160,200,.3)',sh:'rgba(0,0,0,.4)',ln:'#050407',ring:-108,
 front:[new Path2D('M-70 -30 C-74 -98 -40 -134 2 -136 C46 -134 76 -100 70 -30 L62 -64 C40 -92 -40 -92 -62 -64 Z'),[-60,-72,-66,-20,16,-3],[60,-72,66,-20,16,3]]};

// ---------- eye style B (from the reference sheet): tall glossy irises, heavy tapered upper lash with outer flick ----------
function eyeB(k,o){const ey=o._ey??6,x=k*(o._sp??34),es=o._es||1;c.save();c.translate(x,ey);c.scale(k*es,es);c.rotate(-(o._er||0)*Math.PI/180);const ln='#1a1012';
 const closed=o.eyes==='closed'||(o.wink&&k>0);
 if(closed){const P=new Path2D();P.moveTo(-20,6);P.bezierCurveTo(-12,-10,10,-12,22,2);P.bezierCurveTo(10,-6,-10,-5,-20,6);c.fillStyle=ln;c.fill(P);c.strokeStyle=ln;c.lineWidth=3.2;c.lineCap='round';c.stroke(P);
  c.lineWidth=2;c.beginPath();c.moveTo(21,1);c.lineTo(27,-2);c.moveTo(17,-4);c.lineTo(23,-9);c.stroke();c.restore();return}
 const E=o.eyes||'neutral',happy=/smile|teeth2|happy|grin/.test(o.mouth||'');
 // expression controls: curv = arch of the main lid, pain = how far the inner lid segment slants inward/down, rot = whole-eye tilt (angry), drop = lid lowered over the iris
 const P0={neutral:{curv:happy?.62:.35,pain:.2,rot:0,drop:0},worried:{curv:.42,pain:.75,rot:0,drop:2},narrow:{curv:.12,pain:.55,rot:-.26,drop:6},wide:{curv:.95,pain:0,rot:0,drop:-4},tired:{curv:.2,pain:.3,rot:0,drop:6}}[E]||{curv:.35,pain:.2,rot:0,drop:0};const P={...P0,drop:P0.drop+(o._lid||0)};
 const W=21,iy0=-12+P.drop;
 const ix=-1+(o.lx||0),iy=3,rx=(E==='wide'?10.5:13)*(o._irx||1),ry=(E==='wide'?12.5:15.5)*(o._iry||1),ic=o.iris||'#c8404a';
 // inner corner (nose side) -> arched main lid -> junction J at the outer top -> outer segment slanting down & inward -> lower lid back
 const J=[W-3,iy0+1],IN=[-W+1,iy0+3+P.drop*.2],CT=[(IN[0]+J[0])/2,(IN[1]+J[1])/2-3*P.curv],O=[W-2-9*P.pain,J[1]+16+3*P.pain],bot=15;
 const OS=[J[0]+(O[0]-J[0])*.45,J[1]+(O[1]-J[1])*.45];
 const T=()=>{c.rotate(P.rot)};
 const open=new Path2D();open.moveTo(...IN);open.quadraticCurveTo(CT[0],CT[1],J[0],J[1]);open.lineTo(O[0],O[1]);open.bezierCurveTo(O[0]-3,bot,-4,bot+2,-10,bot);open.bezierCurveTo(-16,bot-2,-W-1,IN[1]+10,IN[0],IN[1]);open.closePath();
 c.save();T();c.fillStyle='#fbfafa';c.fill(open);c.clip(open);c.rotate(-P.rot);
 const g=c.createLinearGradient(0,iy-ry,0,iy+ry);g.addColorStop(0,shadeHex(ic,.35));g.addColorStop(.4,shadeHex(ic,.7));g.addColorStop(.72,ic);g.addColorStop(1,shadeHex(ic,1.45));
 c.fillStyle=g;c.beginPath();c.ellipse(ix,iy,rx,ry,0,0,7);c.fill();c.strokeStyle=shadeHex(ic,.3);c.lineWidth=1.3;c.stroke();
 c.fillStyle=shadeHex(ic,.26);c.beginPath();c.ellipse(ix,iy-1,rx*.45,ry*.5,0,0,7);c.fill();
 c.fillStyle='rgba(255,255,255,.28)';c.beginPath();c.ellipse(ix,iy+ry*.62,rx*.72,ry*.22,0,0,7);c.fill();
 c.fillStyle='#fff';c.beginPath();c.ellipse(ix+4.5,iy-5.5,4.2,5,.3,0,7);c.fill();c.beginPath();c.ellipse(ix-5.5,iy+7.5,2,2.3,0,0,7);c.fill();
 c.fillStyle='rgba(255,255,255,.85)';[[ix+6,iy+7,1],[ix-2,iy+10,.8]].forEach(([a,b,r])=>{c.beginPath();c.moveTo(a,b-2.6*r);c.lineTo(a+.8*r,b-.8*r);c.lineTo(a+2.6*r,b);c.lineTo(a+.8*r,b+.8*r);c.lineTo(a,b+2.6*r);c.lineTo(a-.8*r,b+.8*r);c.lineTo(a-2.6*r,b);c.lineTo(a-.8*r,b-.8*r);c.fill()});
 c.rotate(P.rot);c.fillStyle='rgba(60,30,40,.32)';c.beginPath();c.moveTo(IN[0]-2,IN[1]-30);c.lineTo(J[0]+4,J[1]-30);c.lineTo(J[0]+4,J[1]+4);c.quadraticCurveTo(CT[0],CT[1]+12,IN[0],IN[1]+4);c.fill();c.restore();
 c.save();T();c.fillStyle=ln;c.strokeStyle=ln;c.lineCap='round';c.lineJoin='round';
 // part 2: main lid — tapered arch from the inner corner, thickest near the outer end
 const M=new Path2D();M.moveTo(IN[0]+1,IN[1]-.6);M.quadraticCurveTo(CT[0],CT[1]-3,J[0]+1,J[1]-2.8);M.lineTo(J[0]+2,J[1]+2);M.quadraticCurveTo(CT[0],CT[1]+2,IN[0]+2,IN[1]+1.2);M.closePath();c.fill(M);c.lineWidth=1;c.stroke(M);
 // part 1: outer segment, slanting down and inward (more inward when the eye "hurts")
 const S1=new Path2D();S1.moveTo(J[0]-1,J[1]-2.6);S1.lineTo(J[0]+3.5,J[1]);S1.lineTo(OS[0]+1.2,OS[1]);S1.lineTo(OS[0]-1.4,OS[1]-1);S1.closePath();c.fill(S1);c.lineWidth=1.8;c.stroke(S1);
 // lashes flicking out from the outer top
 c.lineWidth=2;c.beginPath();c.moveTo(J[0]+1,J[1]-1);c.lineTo(J[0]+8,J[1]-7);c.moveTo(J[0]-5,J[1]-3);c.lineTo(J[0]-1,J[1]-11);c.moveTo(J[0]+2,J[1]+6);c.lineTo(J[0]+8,J[1]+4);c.stroke();
 // crease following the main lid arch
 c.strokeStyle='rgba(60,30,30,.72)';c.lineWidth=1.3;c.beginPath();c.moveTo(IN[0]+8,IN[1]-9);c.quadraticCurveTo(CT[0],CT[1]-10,J[0]-1,J[1]-9);c.stroke();
 // lower lash (short, outer half)
 c.strokeStyle=ln;c.lineWidth=1.5;c.beginPath();c.moveTo(-2,bot+1.6);c.quadraticCurveTo(O[0]-4,bot+1,O[0],O[1]+.5);c.stroke();c.lineWidth=1;c.beginPath();c.moveTo(-15,bot-1);c.lineTo(-10,bot+.4);c.stroke();
 c.restore();c.restore()}
function browB(k,o){const x=k*(o._sp??34)*.98;const by=(o._by??-30)+(o.brow==='up'?-5:0)+(o.brow==='one'&&k>0?-6:0);const inner=o.brow==='sad'?-7:o.brow==='angry'?9:0,outer=o.brow==='angry'?-2:o.brow==='sad'?3:0;
 c.save();c.strokeStyle='#2a1a16';c.lineCap='round';c.lineWidth=2.4;c.beginPath();c.moveTo(x-k*14,by+inner);c.quadraticCurveTo(x+k*2,by-4+(inner+outer)/2,x+k*20,by+outer);c.stroke();
 if(o.brow==='sad'){c.lineWidth=1.4;c.beginPath();c.moveTo(x-k*14,by+inner-4);c.lineTo(x-k*9,by+inner-6);c.stroke()}c.restore()}
const _mouthA=mouthA;mouthA=function(o){if(!o.eye2)return _mouthA(o);const my=o._my??56,m=o.mouth||'neutral';c.save();c.strokeStyle='#3a1a16';c.lineCap='round';c.lineJoin='round';c.lineWidth=1.05;
 // closed mouths: thin line with a small break in the middle
 const brk=(len,fn)=>{c.setLineDash([len*.43,len*.14,len*2]);c.beginPath();fn();c.stroke();c.setLineDash([])};
 const closedM={neutral:()=>brk(17,()=>{c.moveTo(-8,my);c.quadraticCurveTo(0,my+1,8,my)}),smile:()=>brk(25,()=>{c.moveTo(-11,my-2);c.quadraticCurveTo(0,my+6,11,my-2)}),frown:()=>brk(20,()=>{c.moveTo(-9,my+2);c.quadraticCurveTo(0,my-3,9,my+2)}),
  wobble:()=>brk(21,()=>{c.moveTo(-10,my+1);c.quadraticCurveTo(-5,my-2,0,my+1);c.quadraticCurveTo(5,my+4,10,my)}),smirk:()=>brk(21,()=>{c.moveTo(-8,my+1);c.quadraticCurveTo(4,my+2,11,my-4)}),
  squiggle:()=>brk(15,()=>{c.moveTo(-7,my+1);c.quadraticCurveTo(-3,my-2,0,my+1);c.quadraticCurveTo(3,my+3,7,my)}),tiny:()=>brk(12,()=>{c.moveTo(-6,my);c.quadraticCurveTo(0,my+1.6,6,my)}),pout:()=>brk(11,()=>{c.moveTo(-5,my+1);c.quadraticCurveTo(0,my-2,5,my+1)})};
 if(closedM[m]){closedM[m]();c.restore();return}
 c.lineWidth=1.3;
 if(m==='happy'||m==='grin'){const p=new Path2D(`M-11 ${my-4} L11 ${my-4} Q10 ${my+9} 0 ${my+10} Q-10 ${my+9} -11 ${my-4} Z`);c.fillStyle='#d8503a';c.fill(p);c.save();c.clip(p);c.fillStyle='#f29a86';c.beginPath();c.ellipse(0,my+9,8,5,0,0,7);c.fill();c.restore();c.stroke(p)}
 else if(m==='teeth2'){const top=new Path2D(),M=new Path2D();
  M.moveTo(-17,my-4);M.quadraticCurveTo(0,my-1,17,my-4);M.bezierCurveTo(15,my+7,8,my+13,0,my+13);M.bezierCurveTo(-8,my+13,-15,my+7,-17,my-4);M.closePath();
  c.fillStyle='#4a1c1e';c.fill(M);c.save();c.clip(M);
  c.fillStyle='#d97a78';c.beginPath();c.ellipse(0,my+13,12,7,0,0,7);c.fill();c.fillStyle='rgba(255,190,180,.55)';c.beginPath();c.ellipse(-1,my+8.5,7,2.2,0,0,7);c.fill();
  top.moveTo(-17,my-4);top.quadraticCurveTo(0,my-1,17,my-4);top.lineTo(15,my-.5);top.quadraticCurveTo(0,my+2.6,-15,my-.5);top.closePath();c.fillStyle='#fbfbf8';c.fill(top);c.fillStyle='rgba(150,150,170,.25)';c.fillRect(-17,my+.4,34,1.2);c.restore();
  c.strokeStyle='#3a1a16';c.lineWidth=1.1;c.stroke(M)}
 else if(m==='squiggle'){c.lineWidth=1.5;c.beginPath();c.moveTo(-7,my+1);c.quadraticCurveTo(-3,my-2,0,my+1);c.quadraticCurveTo(3,my+3,7,my);c.stroke()}
 else if(m==='tiny'){c.lineWidth=2.2;c.beginPath();c.moveTo(-6,my);c.quadraticCurveTo(0,my+1.6,6,my);c.stroke()}
 else if(m==='pout'){c.lineWidth=1.6;c.beginPath();c.moveTo(-5,my+1);c.quadraticCurveTo(0,my-2,5,my+1);c.stroke()}
 else {c.restore();return _mouthA(o)}
 c.restore()};
const _eyeA=eyeA,_browA=browA;eyeA=function(k,o){o.eye2?eyeB(k,o):_eyeA(k,o)};browA=function(k,o){if(!o.eye2)_browA(k,o)};

const _drawChar0=drawChar;drawChar=function(who,ex={},x=350,y=210,s=1){const H=HAIRA[who];
 if(H&&H.long&&!MALE[who]){const hs=HSCALE[who]||1.22;c.save();c.translate(x,y);c.scale(s,s);c.translate(0,-30);c.scale(hs,hs);const parts=H.long.map(l=>l.length?lockS(...l):l);const P=new Path2D();parts.forEach(p=>P.addPath(p));paintHair(P,H,false,parts);c.restore()}
 _drawChar0(who,ex,x,y,s)};

const _mouthB=mouthA;mouthA=function(o){const my=o._my??56,ms=o._ms||1;if(ms===1)return _mouthB(o);c.save();c.translate(0,my);c.scale(ms,ms);c.translate(0,-my);_mouthB(o);c.restore()};

// ---------- Sari body: proportion study (chest + pelvis as two tall trapezoids, slimmer limbs) ----------
const SARIB={sh:124,wa:86,hip:158,arm:1.43,wy:360,cbx:30,cby:221,pbx:19,pby:441};
// control point so a quadratic passes through apex A (offset bx outward from the straight side, at height by)
function sideCtl(x0,y0,x1,y1,bx,by,k){const t=(by-y0)/((y1-y0)||1),lx=x0+(x1-x0)*t,ax=k*(Math.abs(lx)+bx);return [2*ax-(x0+x1)/2,2*by-(y0+y1)/2]}
function sariTorso(B){const {sh,wa,wy,cbx,cby}=B,P=new Path2D();P.moveTo(-32,98);P.quadraticCurveTo(-sh*.86,100,-sh,138);
 const cl=sideCtl(-sh,138,-wa-2,wy-10,cbx,cby,-1),cr=sideCtl(sh,138,wa+2,wy-10,cbx,cby,1);
 P.quadraticCurveTo(cl[0],cl[1],-wa-2,wy-10);P.lineTo(-wa-8,wy+48);P.lineTo(wa+8,wy+48);P.lineTo(wa+2,wy-10);P.quadraticCurveTo(cr[0],cr[1],sh,138);P.quadraticCurveTo(sh*.86,100,32,98);P.closePath();return P}
function sariPelvis(B,top,bot,ex){const {wa,hip,wy,pbx,pby}=B,P=new Path2D(),y0=top,x0=wa+(ex||0),x1=hip+(ex||0);const cl=sideCtl(-x0,y0,-x1,bot,pbx,pby,-1),cr=sideCtl(x0,y0,x1,bot,pbx,pby,1);
 P.moveTo(-x0,y0);P.lineTo(x0,y0);P.quadraticCurveTo(cr[0],cr[1],x1,bot);P.lineTo(-x1,bot);P.quadraticCurveTo(cl[0],cl[1],-x0,y0);P.closePath();return P}
BODY.k=function(){const B={...SARIB,...(window.SARIB_OVR||{})},sh=B.sh,wa=B.wa,hip=B.hip,am=B.arm,wy=B.wy;const PO='#bcbbbd',PSd='rgba(40,40,60,.32)',SK=SKIN.k[0],SKs=SKIN.k[1];
 legs([hip*.45,hip*.345],'#1c1c20','rgba(0,0,0,.35)','#f2f0ea');
 // arms + sleeves sit BEHIND the torso; only the forearms come forward to the clasped hands
 const EL=k=>[k*(sh+10),380];// elbow hangs from the shoulder, independent of the waist
 [[-1],[1]].forEach(([k])=>{celU([[k*(sh+6),168],[k*(sh+20+Math.max(0,B.cbx)*.5),300],EL(k)],[24*am,20*am,16*am],SK,SKs,[k,0],{b:[-sh-80,150,2*sh+160,340]});
  sleeve([[k*(sh-2),146],[k*(sh+14),240]],[36*Math.max(.8,am),32*Math.max(.8,am)],PO,PSd,k);c.strokeStyle='#9a999c';c.lineWidth=2.4;c.beginPath();c.moveTo(k*(sh-2),250);c.lineTo(k*(sh+32),240);c.stroke()});
 cel(sariPelvis(B,wy+10,610,0),'#1c1c20','rgba(0,0,0,.35)',[1,0],{b:[-hip-50,wy,2*hip+100,620-wy]});
 cel(sariTorso(B),PO,PSd,[1,0],{b:[-sh-50,96,2*sh+100,wy-40],edge:.57,hi:'rgba(255,255,255,.25)'});
 c.strokeStyle='rgba(60,60,80,.25)';c.lineWidth=1.4;[-1,1].forEach(k=>{c.beginPath();c.moveTo(k*sh*.48,200);c.quadraticCurveTo(k*wa*.64,300,k*wa*.77,wy+10);c.stroke()});
 [[-1],[1]].forEach(([k])=>cel(PS(`M${k*4} 94 L${k*36} 94 L${k*64} 116 L${k*40} 146 L${k*6} 116 Z`),'#151518','rgba(0,0,0,.4)',[k,0],{b:[-70,90,140,60]}));
 cel(PS('M-10 110 L10 110 L10 226 L-10 226 Z'),PO,PSd,[1,0],{b:[-12,108,24,120]});[132,166,200].forEach(y=>S(pE(0,y,4.4,4.4),'#151518',{lw:1.1}));
 c.save();c.translate(36,176);S(pE(-22,0,9,9),'#3a9a4a',{lw:1.4});c.fillStyle='#e8f8e0';c.beginPath();c.ellipse(-22,0,2.6,6,.6,0,7);c.fill();c.fillStyle='#151518';c.font='bold 10px Arial';c.textAlign='left';c.fillText('FRESHMART',-10,4);c.restore();
 S(pR(-sh+24,206,58,20,3),'#f6f4ee',{lw:1.6});c.fillStyle='#2a2a30';c.font='bold 11px Arial';c.textAlign='center';c.fillText('SARI',-sh+53,220);
 // apron follows the pelvis curve
 const AP=new Path2D();{const x0=wa+6,y0=wy+30,x1=hip+4,y1=640,cr=sideCtl(x0,y0,x1,y1,B.pbx,B.pby,1),cl=sideCtl(-x0,y0,-x1,y1,B.pbx,B.pby,-1);AP.moveTo(-x0,y0);AP.lineTo(x0,y0);AP.quadraticCurveTo(cr[0],cr[1],x1,y1);AP.lineTo(hip+12,800);AP.lineTo(-hip-12,800);AP.lineTo(-x1,y1);AP.quadraticCurveTo(cl[0],cl[1],-x0,y0);AP.closePath()}
 cel(AP,'#16161a','rgba(0,0,0,.45)',[1,0],{b:[-hip-60,wy+30,2*hip+120,800-wy],hi:'rgba(255,255,255,.08)'});
 c.fillStyle='#0c0c0e';c.fillRect(-wa-12,wy+24,2*wa+24,22);c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=2;c.strokeRect(-80,560,160,130);c.beginPath();c.moveTo(0,560);c.lineTo(0,690);c.stroke();
 [[-1],[1]].forEach(([k])=>{const UA=[k*(sh+20+Math.max(0,B.cbx)*.5),300],e=EL(k);
  // hide the forearm's rounded end where it overlaps the upper arm, so the elbow reads as one continuous arm
  const cl=new Path2D();cl.rect(-1000,-1000,2000,2000);cl.addPath(pCap(UA[0],UA[1],e[0],e[1],20*am-3,16*am-3));
  c.save();c.clip(cl,'evenodd');celU([e,[k*30,468]],[16*am,14*am],SK,SKs,[k,0],{b:[-sh-80,300,2*sh+160,200]});c.restore()});
 hand(-16,462,-1.1,.82*Math.max(.85,Math.min(1.2,am)),SK,false);hand(20,456,1.05,.82*Math.max(.85,Math.min(1.2,am)),SK,false)};

// ---------- generic feminine torso: chest + pelvis as two tall trapezoids with curved sides ----------
function femTorso(B,hem){return sariTorso({...B,wy:B.wy})}
const MAYAB={sh:116,wa:82,hip:142,arm:1.3,wy:362,cbx:24,cby:228,pbx:16,pby:452};
BODY.e=function(){const B=MAYAB,{sh,wa,hip,wy}=B,am=B.arm,BE='#ddd4c0',BS='rgba(110,90,60,.32)',TR='#5a3a24',SK=SKIN.e[0],SKs=SKIN.e[1];
 legs([hip*.42,hip*.33],BE,BS,'#5a3a24');
 // arms behind the body: left hand on hip, right arm down holding a clipboard
 celU([[-(sh+6),168],[-(sh+30),300],[-(wa+40),wy+60]],[24*am,20*am,16*am],SK,SKs,[-1,0],{b:[-sh-80,150,200,320]});
 sleeve([[-(sh-2),146],[-(sh+18),262]],[36,32],BE,BS,-1);c.strokeStyle=TR;c.lineWidth=8;c.beginPath();c.moveTo(-(sh+2),272);c.lineTo(-(sh+38),258);c.stroke();
 celU([[sh+6,168],[sh+20,320],[sh+6,470]],[24*am,20*am,16*am],SK,SKs,[1,0],{b:[sh-60,150,160,340]});
 sleeve([[sh-2,146],[sh+14,262]],[36,32],BE,BS,1);c.strokeStyle=TR;c.lineWidth=8;c.beginPath();c.moveTo(sh-4,272);c.lineTo(sh+34,262);c.stroke();
 // tunic: chest trapezoid + upper pelvis to the hip
 cel(sariPelvis(B,wy+10,600,6),BE,BS,[1,0],{b:[-hip-60,wy,2*hip+120,600-wy],edge:.56});
 cel(sariTorso(B),BE,BS,[1,0],{b:[-sh-50,96,2*sh+100,wy-40],edge:.56,hi:'rgba(255,255,255,.25)'});
 c.strokeStyle='rgba(110,90,60,.35)';c.lineWidth=1.6;[-1,1].forEach(k=>{c.beginPath();c.moveTo(k*sh*.5,260);c.quadraticCurveTo(k*wa*.6,wy,k*hip*.55,596);c.stroke()});
 c.strokeStyle=TR;c.lineWidth=14;c.lineCap='butt';c.beginPath();c.moveTo(-36,98);c.quadraticCurveTo(10,170,wa*.85,250);c.stroke();c.beginPath();c.moveTo(34,98);c.quadraticCurveTo(20,120,6,140);c.stroke();
 c.strokeStyle='rgba(110,90,60,.45)';c.lineWidth=1.6;c.beginPath();c.moveTo(wa*.85,250);c.quadraticCurveTo(wa*.8,420,hip*.7,598);c.stroke();S(pE(wa*.78,240,8,8),'#e8e0cc',{lw:1.6});
 S(pR(-sh+26,206,60,20,3),'#f6f2e8',{lw:1.6});c.fillStyle='#3a2a20';c.font='bold 11px Arial';c.textAlign='center';c.fillText('MAYA',-sh+56,220);
 // forearms forward: hand on hip / clipboard
 celU([[-(wa+40),wy+60],[-(wa+8),wy+44]],[16*am,14*am],SK,SKs,[-1,0],{b:[-wa-60,wy,80,100]});hand(-(wa+4),wy+40,-2.2,.82,SK,false);
 c.save();c.translate(sh+8,520);c.rotate(.1);S(pR(-52,-80,104,150,6),'#8a6a44',{lw:2.4});S(pR(-44,-68,88,132,2),'#f8f6f0',{lw:1.4});c.fillStyle='#b8b0a0';for(let y=-44;y<50;y+=14)c.fillRect(-32,y,64,3);S(pR(-18,-88,36,14,4),'#c0c0c4',{lw:1.6});c.restore();
 hand(sh+6,474,.1,.82,SK,true)};
const SEKB={sh:118,wa:94,hip:136,arm:1.35,wy:372,cbx:12,cby:238,pbx:8,pby:466};
BODY.p=function(){const B=SEKB,{sh,wa,hip,wy}=B,am=B.arm,WC='#f4f4f0',WS='rgba(90,100,130,.3)',SK=SKIN.p[0],SKs=SKIN.p[1];
 legs([hip*.44,hip*.35],'#2a2c38','rgba(0,0,0,.35)','#151416');
 // upper arms behind the coat
 [[-1],[1]].forEach(([k])=>{celU([[k*(sh+6),168],[k*(sh+18),300]],[26*am,22*am],WC,WS,[k,0],{b:[-sh-60,150,2*sh+120,200]})});
 // blouse (chest + pelvis silhouette), then the open lab coat panels over it
 cel(sariPelvis(B,wy+10,640,0),'#1e2840','rgba(0,0,0,.35)',[1,0],{b:[-hip-40,wy,2*hip+80,640-wy]});
 cel(sariTorso(B),'#1e2840','rgba(0,0,0,.35)',[1,0],{b:[-sh-40,96,2*sh+80,wy],fn:()=>{c.fillStyle='rgba(200,210,240,.32)';for(let y=110;y<wy+60;y+=22)for(let x=-sh+((y/22)%2)*11;x<sh;x+=22){c.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?2:5;c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}c.fill()}}});
 [[-1],[1]].forEach(([k])=>{const P=new Path2D();P.moveTo(k*36,98);P.quadraticCurveTo(k*sh*.86,100,k*sh,138);const cr=sideCtl(k*sh,138,k*(wa+6),wy,B.cbx,B.cby,k);P.quadraticCurveTo(cr[0],cr[1],k*(wa+6),wy);const cp=sideCtl(k*(wa+6),wy,k*(hip+14),800,B.pbx,B.pby,k);P.quadraticCurveTo(cp[0],cp[1],k*(hip+14),800);P.lineTo(k*46,812);P.lineTo(k*52,420);P.lineTo(k*58,200);P.closePath();
  cel(P,WC,WS,[k,0],{b:[-sh-60,96,2*sh+120,720],edge:.55});cel(smooth([[k*40,100],[k*96,124],[k*88,230],[k*64,300],[k*54,400],[k*58,220]]),'#e8e8e4','rgba(90,100,130,.32)',[k,0],{b:[-110,100,220,300]})});
 c.save();c.translate(-sh*.62,330);S(pE(0,0,18,18),'#2a8a8a',{lw:1.8});c.fillStyle='#e8fffa';c.beginPath();c.moveTo(0,-10);c.quadraticCurveTo(9,0,0,10);c.quadraticCurveTo(-9,0,0,-10);c.fill();c.restore();
 c.strokeStyle='#2a6a6a';c.lineWidth=2;c.beginPath();c.moveTo(sh*.66,232);c.lineTo(sh*.66,262);c.stroke();S(pR(sh*.66-20,260,40,54,4),'#f8f8f4',{lw:1.8});S(pR(sh*.66-13,267,26,20,2),'#a0b4c8',{lw:1});
 // crossed forearms in front of the chest
 celU([[-(sh+18),300],[-(sh*.5),420],[sh*.62,392]],[22*am,20*am,18*am],WC,WS,[1,0],{b:[-sh-40,280,2*sh+80,160]});
 celU([[sh+18,300],[sh*.5,424],[-sh*.62,398]],[22*am,20*am,18*am],'#eeeeea',WS,[1,1],{b:[-sh-40,280,2*sh+80,160]});
 hand(sh*.66,388,1.9,.84,SK,true);hand(-sh*.66,394,-1.6,.84,SK,true)};

// ===== Medieval teen versions of the animatronics (post-night minigame cast) =====
// jp = Patch / Pipo (court jester), kb = Buzz / Bima (young knight), wm = Whisper / Mila (starlit marionette girl)
HAIR.jp={};HAIR.kb={};HAIR.wm={};
SKIN.jp=['#f6d8bf','rgba(170,90,60,.28)'];SKIN.kb=['#eccaa8','rgba(150,85,55,.3)'];SKIN.wm=['#f6eeea','rgba(150,110,150,.24)'];
HSCALE.jp=1.24;HSCALE.kb=1.22;HSCALE.wm=1.36;
const TL={
 jp:{_ey:6,_sp:38,_es:1.04,_iry:1,_my:52,_ms:1.15,_ny:36,_by:-24,_er:-6,_bx:2,_bdy:-4,_bs:1.2,_nose:'hatch',_bh:1,iris:'#2a8a86',eye2:1,freckles:1},
 kb:{_ey:4,_sp:38,_es:1.0,_iry:.96,_my:52,_ms:1.0,_ny:35,_by:-26,_er:-3,_bx:0,_bdy:-4,_bs:.9,_nose:'hatch',_bh:1,_bha:.3,iris:'#e8b020',eye2:1},
 wm:{_ey:8,_sp:44,_es:1.22,_iry:1.08,_irx:1.04,_my:60,_ms:.9,_ny:40,_by:-22,_er:-9,_bx:2,_bdy:-3,_bs:1.55,_nose:'hatch',_bh:1,_bha:1,iris:'#b8283c',eye2:1,lash:1,jaw:'fem'}};
// ---------- hair ----------
HAIRA.jp={soft:1,col:'#e0702a',hi:'rgba(255,210,150,.7)',sh:'rgba(110,30,0,.42)',ln:'#6a2a08',
 backFn:()=>{// purple puffs at the sides (his old clown-wig tufts, now dyed curls)
  [[-1],[1]].forEach(([k])=>[[78,-40,26],[92,-8,22],[84,22,18],[66,-68,20]].forEach(([x,y,r])=>cel(new Path2D(`M${k*x+r} ${y} A${r} ${r} 0 1 1 ${k*x+r-.1} ${y-.1}Z`),'#7a42a8','rgba(30,0,50,.4)',[k,1],{b:[k*x-r,y-r,2*r,2*r],oc:'#3a1458',lw:2.6})))},
 front:[new Path2D('M-92 -10 C-100 -110 -46 -146 4 -146 C58 -146 102 -108 92 -10 Q86 -46 70 -62 Q0 -90 -70 -62 Q-86 -46 -92 -10 Z'),
  // curly bangs: short locks with strong bends
  [-70,-96,-84,-30,26,-14],[-52,-110,-58,-34,24,12],[-34,-118,-30,-30,24,-12],[-14,-122,-6,-34,22,12],[6,-124,16,-30,22,-12],[26,-120,38,-34,24,12],[46,-112,62,-36,24,-12],[66,-100,82,-30,24,12],
  [-40,-138,-80,-120,26,14],[0,-146,-30,-160,24,-12],[30,-142,60,-152,24,12],[60,-128,92,-110,24,-12]],
 strands:[[-30,-130,-34,-80],[10,-134,14,-84],[44,-126,50,-80]],shine:'streak',
 frontFn:()=>{// tilted mini top hat with red polka dots, red nose dot, harlequin diamonds under the eyes
  c.save();c.translate(36,-150);c.rotate(.28);
  S(pE(0,10,42,10),'#f2efe6',{lw:2.4});S(pR(-26,-50,52,58,5),'#f2efe6',{lw:2.4,sh:[-26,-50,12,58],hi:.4,dk:.2});S(pR(-26,-8,52,10,2),'#c8243a',{lw:1.6});
  [[-14,-36],[8,-30],[-4,-20],[16,-42]].forEach(([x,y])=>S(pE(x,y,4.4,4.4),'#c8243a',{lw:1}));S(pE(0,-50,26,6),'#e6e2d8',{lw:2});c.restore();
  S(pE(0,38,8,7.5),'#d8283a',{lw:1.6});c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.arc(-2.5,35,2.2,0,7);c.fill();
  [[-38,'#2a8a86'],[38,'#7a42a8']].forEach(([x,col])=>{c.fillStyle=col;c.beginPath();c.moveTo(x,20);c.lineTo(x+5,28);c.lineTo(x,36);c.lineTo(x-5,28);c.closePath();c.fill()})}};
HAIRA.kb={soft:1,col:'#1e2a36',hi:'rgba(150,200,210,.55)',sh:'rgba(0,0,10,.45)',ln:'#0a0f16',
 front:[new Path2D('M-92 -16 C-98 -112 -46 -146 4 -146 C58 -146 100 -110 92 -16 Q88 -48 72 -64 Q0 -92 -72 -64 Q-88 -48 -92 -16 Z'),
  [-74,-96,-90,-24,26,-6],[-56,-108,-66,-30,24,-4],[-36,-116,-40,-40,22,-3],[-16,-120,-14,-44,20,2],[4,-122,12,-40,20,4],[24,-118,36,-36,22,5],[46,-110,60,-32,24,6],[66,-98,86,-24,24,8],
  // two upright cowlicks: his old antennas
  [-14,-142,-30,-200,16,-6],[16,-142,34,-196,14,6]],
 strands:[[-30,-134,-40,-70],[0,-138,2,-70],[30,-134,38,-70]],shine:'streak',
 frontFn:()=>{S(pE(-30,-202,5,5),'#e8862a',{lw:1.4});S(pE(34,-198,5,5),'#e8862a',{lw:1.4})}};
HAIRA.wm={soft:1,col:'#16141e',hi:'rgba(150,150,210,.45)',sh:'rgba(0,0,0,.5)',ln:'#05040a',shine:'ring',ring:-112,
 // long, flowing hair that waves outward at the ends, well past the waist
 long:[new Path2D('M-100 -6 C-108 -110 -48 -146 4 -146 C58 -146 108 -110 100 -6 C110 100 124 220 140 330 C150 400 128 450 152 500 L-152 500 C-128 450 -150 400 -140 330 C-124 220 -110 100 -100 -6 Z'),
  [-140,420,-176,540,40,-20],[-104,450,-120,560,36,14],[-60,470,-66,560,34,-10],[60,470,70,560,34,10],[104,450,124,560,36,-14],[140,420,182,540,40,20]],
 front:[new Path2D('M-100 -6 C-108 -110 -48 -146 4 -146 C58 -146 108 -110 100 -6 Q96 -44 80 -62 Q0 -96 -80 -62 Q-96 -44 -100 -6 Z'),
  // side-swept bangs from a part on her left (viewer right); one thin strand drops between the eyes
  [40,-124,-70,-30,30,-16],[30,-128,-50,-18,26,-14],[24,-128,-28,-14,24,-10],[22,-126,-8,-4,14,-6],[36,-124,8,-26,22,-6],[50,-116,30,-30,24,-4],[64,-104,56,-28,24,-2],[76,-90,74,-30,22,2],
  // long face-framing locks, waving down over the shoulders
  [-74,-92,-98,120,32,-14],[-98,110,-92,250,28,14],[-92,240,-112,350,24,-12],
  [76,-92,100,120,32,14],[100,110,94,250,28,-14],[94,240,114,350,24,12]],
 strands:[[-30,-134,-40,-60],[10,-138,0,-60],[40,-132,30,-60]],
 frontFn:()=>{// red hairband with ribbon loops standing out at both sides
  c.strokeStyle='#8a1022';c.lineWidth=15;c.lineCap='round';c.beginPath();c.moveTo(-92,-58);c.quadraticCurveTo(0,-178,92,-58);c.stroke();c.strokeStyle='#c41e3a';c.lineWidth=10;c.stroke();c.strokeStyle='rgba(255,200,210,.5)';c.lineWidth=2;c.beginPath();c.moveTo(-80,-74);c.quadraticCurveTo(0,-166,80,-74);c.stroke();
  [[-1],[1]].forEach(([k])=>{c.save();c.translate(k*90,-62);c.rotate(k*.5);
   [[-.45,1],[.35,1]].forEach(([a])=>{c.save();c.rotate(k*a);cel(new Path2D(`M0 0 C${k*4} -30 ${k*20} -58 ${k*34} -52 C${k*50} -44 ${k*36} -14 0 0 Z`),'#c41e3a','rgba(80,0,10,.4)',[k,0],{b:[-50,-60,100,64],lw:2});c.strokeStyle='rgba(80,0,10,.5)';c.lineWidth=1.4;c.beginPath();c.moveTo(k*6,-6);c.quadraticCurveTo(k*20,-30,k*30,-44);c.stroke();c.restore()});
   S(pE(0,0,8,8),'#8a1022',{lw:1.6});c.restore()});
  c.strokeStyle='rgba(110,60,150,.85)';c.lineWidth=2.4;c.lineCap='round';[[-46],[46]].forEach(([x])=>{c.beginPath();c.moveTo(x,24);c.lineTo(x-1,58);c.stroke();c.beginPath();c.moveTo(x+(x<0?6:-6),24);c.lineTo(x+(x<0?5:-5),46);c.stroke()})}};
// ---------- bodies ----------
function harle(P,col,line){c.save();c.clip(P);c.strokeStyle=line;c.lineWidth=1.6;for(let i=-20;i<20;i++){c.beginPath();c.moveTo(i*40,0);c.lineTo(i*40+900,900);c.stroke();c.beginPath();c.moveTo(i*40,0);c.lineTo(i*40-900,900);c.stroke()}c.restore()}
BODY.jp=function(){const TE='#2a8a86',TES='rgba(0,40,40,.4)',PU='#6a3a8e',PUS='rgba(30,0,50,.42)',SK=SKIN.jp[0],GL='#f4f2ee';
 // split tights + curled jester shoes with bells
 legs([62,52],TE,TES,'#c8243a');c.save();c.beginPath();c.rect(0,560,300,800);c.clip();legs([62,52],PU,PUS,'#c8243a');c.restore();
 [[-1],[1]].forEach(([k])=>{const P=new Path2D();P.moveTo(k*20,1250);P.quadraticCurveTo(k*90,1260,k*118,1222);P.quadraticCurveTo(k*128,1206,k*112,1208);P.quadraticCurveTo(k*104,1238,k*80,1236);P.lineTo(k*80,1300);P.lineTo(k*10,1300);P.closePath();cel(P,'#c8243a','rgba(70,0,10,.4)',[k,0],{b:[-130,1200,260,100],lw:2.4});S(pE(k*114,1206,7,7),'#e8c040',{lw:1.4})});
 // waving arm (viewer left) behind the ruff, balloon arm (viewer right)
 celU([[-92,150],[-150,250],[-140,90]],[40,34,30],TE,TES,[-1,0],{b:[-190,70,120,220]});
 // tunic: split teal | purple harlequin, pointed hem with bells
 const T=new Path2D();T.moveTo(-40,110);T.lineTo(-104,140);T.quadraticCurveTo(-118,300,-104,420);T.lineTo(-118,600);
 const pts=[[-118,600],[-90,660],[-60,600],[-30,660],[0,600],[30,660],[60,600],[90,660],[118,600]];pts.slice(1).forEach(p=>T.lineTo(...p));
 T.lineTo(104,420);T.quadraticCurveTo(118,300,104,140);T.lineTo(40,110);T.closePath();
 cel(T,TE,TES,[1,0],{b:[-120,100,240,560],edge:.95});
 c.save();c.beginPath();c.rect(0,0,300,800);c.clip();cel(T,PU,PUS,[1,0],{b:[-120,100,240,560],edge:.6});harle(T,PU,'rgba(210,170,240,.35)');c.restore();
 c.strokeStyle=OL;c.lineWidth=2.6;c.stroke(T);c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=2;c.beginPath();c.moveTo(0,110);c.lineTo(0,600);c.stroke();
 [[-90,660],[-30,660],[30,660],[90,660]].forEach(([x,y])=>S(pE(x,y+6,6,6),'#e8c040',{lw:1.4}));
 S(pR(-108,410,216,22,4),'#6a4a2a',{lw:2});S(pR(-14,406,28,30,4),'#e8c040',{lw:1.8});
 [220,290,360].forEach(y=>{S(pE(0,y,11,11),'#d8283a',{lw:1.8});c.fillStyle='rgba(255,255,255,.4)';c.beginPath();c.arc(-3,y-3,3.4,0,7);c.fill()});
 // waving hand + balloon arm
 hand(-138,74,-.15,1.15,GL,false);
 celU([[96,150],[134,320],[120,470]],[40,34,30],PU,PUS,[1,0],{b:[80,140,90,340]});S(pR(100,454,40,16,4),GL,{lw:1.6});hand(120,484,.1,1.1,GL,true);
 c.strokeStyle='#dcd6cc';c.lineWidth=1.6;c.beginPath();c.moveTo(124,470);c.bezierCurveTo(160,300,140,100,190,-60);c.stroke();
 cel(new Path2D('M190 -150 C240 -150 250 -80 214 -48 L196 -40 L184 -48 C150 -80 140 -150 190 -150 Z'),'#c8243a','rgba(70,0,10,.4)',[1,1],{b:[140,-150,110,110],lw:2.4});c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.ellipse(174,-118,8,16,.4,0,7);c.fill()};
BODY.kb=function(){const ST='#8e96a6',STS='rgba(20,25,40,.45)',TL2='#2a7a7a',OR='#e8862a',PU='#4a3a7a',PUS='rgba(15,5,40,.45)',BK='#1a1c22';
 legs([70,60],ST,STS,'#2a2c34');
 [[-1],[1]].forEach(([k])=>{S(pE(k*70,900,30,26),'#a8b0c0',{lw:2.2,sh:[k*70-30,874,10,52],hi:.4,dk:.3});c.strokeStyle=OR;c.lineWidth=3.4;c.beginPath();c.arc(k*70,900,22,0,7);c.stroke();
  c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=2;for(let y=960;y<1220;y+=60){c.beginPath();c.moveTo(k*44,y);c.lineTo(k*96,y+4);c.stroke()}});
 // chainmail skirt
 const CM=new Path2D('M-112 430 L112 430 L124 660 L-124 660 Z');cel(CM,'#6a7080','rgba(0,0,0,.35)',[1,0],{b:[-124,430,248,230],lw:2.4});c.save();c.clip(CM);c.strokeStyle='rgba(220,225,240,.25)';c.lineWidth=1;for(let y=436;y<660;y+=8)for(let x=-124;x<124;x+=10){c.beginPath();c.arc(x+(y%16?5:0),y,3.4,0,Math.PI);c.stroke()}c.restore();
 // arms: steel vambraces, orange cuff lines
 celU([[-110,150],[-138,320],[-112,470]],[42,36,32],ST,STS,[-1,0],{b:[-170,140,90,340]});celU([[110,150],[140,320],[96,440]],[42,36,32],ST,STS,[1,0],{b:[70,140,100,320]});
 // tabard: purple, orange trim, gauge crest + lightning bolt
 const TB=new Path2D('M-60 112 L60 112 L104 160 L100 430 L112 690 L18 700 L0 680 L-18 700 L-112 690 L-100 430 L-104 160 Z');
 cel(TB,PU,PUS,[1,0],{b:[-112,110,224,590],edge:.55,hi:'rgba(190,170,255,.14)'});c.save();c.clip(TB);c.strokeStyle=OR;c.lineWidth=12;c.stroke(TB);c.strokeStyle=PU;c.lineWidth=6;c.stroke(TB);c.restore();c.strokeStyle=OL;c.lineWidth=2.6;c.stroke(TB);
 S(pE(0,250,42,42),'#e8ecef',{lw:2.4,sh:[-42,208,8,84],hi:.2,dk:.25});c.strokeStyle=TL2;c.lineWidth=5;c.beginPath();c.arc(0,250,42,0,7);c.stroke();
 c.strokeStyle='#30343c';c.lineWidth=1.6;for(let i=0;i<9;i++){const a=Math.PI*(.85+i*.1625);c.beginPath();c.moveTo(Math.cos(a)*34,250+Math.sin(a)*34);c.lineTo(Math.cos(a)*28,250+Math.sin(a)*28);c.stroke()}
 c.strokeStyle='#c8243a';c.lineWidth=3;c.beginPath();c.moveTo(0,250);c.lineTo(22,232);c.stroke();S(pE(0,250,4,4),'#30343c',{lw:1});
 S(PS('M-6 312 L12 312 L2 340 L16 340 L-10 382 L-2 350 L-14 350 Z'),OR,{lw:1.8});
 // hazard-striped belt
 const BL=new Path2D('M-104 410 L104 410 L106 438 L-106 438 Z');c.save();c.clip(BL);c.fillStyle=BK;c.fillRect(-110,400,220,50);c.fillStyle='#f0c020';for(let x=-130;x<130;x+=24){c.beginPath();c.moveTo(x,410);c.lineTo(x+12,410);c.lineTo(x+40,438);c.lineTo(x+28,438);c.closePath();c.fill()}c.restore();c.strokeStyle=OL;c.lineWidth=2.2;c.stroke(BL);S(pR(-16,404,32,40,4),'#a8b0c0',{lw:2});
 // gorget + teal dome pauldrons with orange rims
 S(PS('M-44 96 L44 96 L58 130 L-58 130 Z'),'#a8b0c0',{lw:2.2});
 [[-1],[1]].forEach(([k])=>{const D=new Path2D(`M${k*54} 156 C${k*56} 74 ${k*176} 70 ${k*186} 166 Z`);cel(D,TL2,'rgba(0,30,30,.45)',[k,-1],{b:[-190,70,380,96],hi:'rgba(180,255,250,.3)',lw:2.6});c.strokeStyle=OR;c.lineWidth=4;c.beginPath();c.moveTo(k*54,156);c.lineTo(k*186,166);c.stroke()});
 // sword at his side, gauntlet on the pommel
 c.save();c.translate(-112,470);c.rotate(.04);S(pR(-6,10,12,420,3),'#3a2a1c',{lw:2});S(pR(-30,0,60,12,3),'#a8b0c0',{lw:2});S(pR(-5,-40,10,42,3),'#5a3a20',{lw:1.8});S(pE(0,-44,9,9),OR,{lw:1.6});c.restore();
 hand(-112,424,0,1.1,'#7a8292',true);
 // helmet under his left arm: teal, two round yellow lenses, antenna plumes
 c.save();c.translate(112,476);c.scale(1.2,1.2);S(pE(0,0,66,62),TL2,{lw:2.6,sh:[-66,-62,20,124],hi:.35,dk:.3});
 S(pR(-56,-14,112,34,12),'#20242c',{lw:2});[[-26],[26]].forEach(([x])=>{S(pE(x,2,17,17),'#f0c020',{lw:2.4});S(pE(x,2,7,7),'#8a5a10',{lw:1});c.fillStyle='rgba(255,255,255,.7)';c.beginPath();c.arc(x-6,-4,3.4,0,7);c.fill()});
 c.strokeStyle='#30343c';c.lineWidth=3;[[-22,-60,-34,-110],[22,-60,38,-104]].forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke();S(pE(d,e,7,7),OR,{lw:1.4})});c.restore();
 hand(96,436,1.6,1.1,'#7a8292',false)};
BODY.wm=function(){const NV='#232a5a',NVS='rgba(5,5,30,.45)',GD='#d8b048',RD='#c41e3a',SK=SKIN.wm[0];
 // striped stockings + black shoes with red straps
 legs([48,40],'#f2f0ec','rgba(0,0,0,.15)','#141218');c.save();c.beginPath();for(let y=600;y<1236;y+=28)c.rect(-200,y,400,14);c.clip();legs([48,40],'#141218','rgba(0,0,0,.2)','#141218');c.restore();
 [[-1],[1]].forEach(([k])=>{c.strokeStyle=RD;c.lineWidth=4;c.beginPath();c.moveTo(k*14,1262);c.lineTo(k*70,1262);c.stroke()});
 // striped forearms + navy upper sleeves (arms behind the skirt)
 const arm=(k,pts)=>{celU([pts[0],pts[1]],[30,26],NV,NVS,[k,0],{b:[-200,100,400,300]});c.save();const A=pCap(pts[1][0],pts[1][1],pts[2][0],pts[2][1],13,11);c.fillStyle='#f2f0ec';c.fill(A);c.clip(A);c.fillStyle='#141218';for(let y=pts[1][1]-20;y<pts[2][1]+20;y+=16)c.fillRect(-300,y,600,8);c.restore();c.strokeStyle=OL;c.lineWidth=2.4;c.stroke(A)};
 arm(-1,[[-84,150],[-110,320],[-102,470]]);
 // starry bell skirt to the knee, pointed hem, gold seams
 const SKT=new Path2D();SKT.moveTo(-70,360);SKT.lineTo(70,360);SKT.quadraticCurveTo(170,560,186,820);const hem=[[186,820],[150,860],[112,820],[74,866],[36,822],[0,870],[-36,822],[-74,866],[-112,820],[-150,860],[-186,820]];hem.slice(1).forEach(p=>SKT.lineTo(...p));SKT.quadraticCurveTo(-170,560,-70,360);SKT.closePath();
 cel(SKT,NV,NVS,[1,0],{b:[-190,360,380,510],edge:.55,hi:'rgba(140,150,255,.12)',fn:()=>{c.strokeStyle='rgba(216,176,72,.55)';c.lineWidth=1.6;[-.8,-.45,-.15,.15,.45,.8].forEach(f=>{c.beginPath();c.moveTo(f*60,366);c.quadraticCurveTo(f*130,600,f*180,840);c.stroke()});
  _starfield(-180,380,360,480)}});
 // bodice: navy, white buttons, red sash, red collar bow
 const B=new Path2D('M-36 100 L-84 124 C-96 200 -84 300 -66 364 L66 364 C84 300 96 200 84 124 L36 100 Z');cel(B,NV,NVS,[1,0],{b:[-96,100,192,264],edge:.55,hi:'rgba(140,150,255,.12)',fn:()=>_starfield(-90,120,180,230)});
 [190,240,290].forEach(y=>{S(pE(0,y,7,7),'#eeeae2',{lw:1.6});c.fillStyle='#8a8478';[[-2,-2],[2,-2],[-2,2],[2,2]].forEach(([a,b])=>{c.beginPath();c.arc(a,y+b,1,0,7);c.fill()})});
 S(pR(-72,350,144,20,6),RD,{lw:2});

 // joint "dolls' knots" at the shoulders, a nod to her ball joints
 [[-1],[1]].forEach(([k])=>S(pE(k*84,140,13,13),'#e4dcd0',{lw:1.8,sh:[k*84-13,127,6,26],hi:.3,dk:.25}));
 // right arm (viewer right) holds a wooden marionette control bar, strings dangling
 arm(1,[[84,150],[118,300],[150,410]]);hand(152,420,-.3,.85,SK,true);
 c.save();c.translate(160,400);c.rotate(-.2);S(pR(-60,-6,120,12,4),'#8a5a32',{lw:2});S(pR(-6,-50,12,100,4),'#8a5a32',{lw:2});c.restore();
 c.strokeStyle='rgba(230,230,240,.6)';c.lineWidth=1;[[100,412],[214,388],[150,350],[170,452]].forEach(([x,y],i)=>{c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+6,y+140,x+(i%2?14:-8),y+260+i*20);c.stroke()});
 hand(-102,482,.05,.85,SK,false)};
function _starfield(x,y,w,h){let s=5;const r=()=>((s=s*16807%2147483647)/2147483647);c.fillStyle='#d8b048';
 for(let i=0;i<Math.floor(w*h/2600);i++){const px=x+r()*w,py=y+r()*h,z=2+r()*3.2;if(r()<.35){c.beginPath();c.arc(px,py,z*1.4,0,7);c.arc(px+z*.8,py-z*.4,z*1.2,0,7,true);c.fill('evenodd')}else{c.beginPath();for(let j=0;j<10;j++){const a=j/10*6.283-1.571,rr=j%2?z*.45:z*1.2;c.lineTo(px+Math.cos(a)*rr,py+Math.sin(a)*rr)}c.closePath();c.fill()}}}

// pieces that sit over the neck: drawn after the head
const TPOST={jp:()=>{ // pleated white ruff
 const R=new Path2D();for(let i=0;i<=24;i++){const a=i/24*Math.PI*2,r=i%2?96:82;const x=Math.cos(a)*r,y=96+Math.sin(a)*30;i?R.lineTo(x,y):R.moveTo(x,y)}R.closePath();
 cel(R,'#f6f2e8','rgba(96,100,90,.32)',[0,1],{b:[-96,80,192,60],lw:2.2});c.strokeStyle='rgba(120,96,100,.5)';c.lineWidth=1;for(let i=0;i<12;i++){const a=i/12*Math.PI*2;c.beginPath();c.moveTo(Math.cos(a)*40,96+Math.sin(a)*12);c.lineTo(Math.cos(a)*88,96+Math.sin(a)*27);c.stroke()}
},wm:()=>{const RD='#c41e3a'; [[-1],[1]].forEach(([k])=>cel(new Path2D(`M0 104 Q${k*30} 82 ${k*44} 108 Q${k*34} 120 0 110 Z`),RD,'rgba(80,0,10,.4)',[k,0],{b:[-46,82,82,40],lw:1.8}));S(pE(0,106,7,7),'#a01428',{lw:1.6})}};
{const _dcT=drawChar;drawChar=function(who,ex={},x=350,y=210,s=1){_dcT(who,ex,x,y,s);if(TPOST[who]){c.save();c.translate(x,y);c.scale(s,s);TPOST[who]();c.restore()}}}

// ===== Male rework: the Stranger (???) — big, imposing, anime-seinen face, red cheongsam + coat worn as a cape =====
// Body follows a male croquis at ~7.5 heads: head top -134, chin 60 (head unit ≈194),
// shoulders ≈138-190, chest ≈293, waist/elbows ≈448, crotch ≈620, knees ≈970, ankles ≈1263, floor ≈1320.
const RM={hair:'#121116',hairS:'rgba(0,0,0,.5)',hairHi:'rgba(150,156,172,.6)',skin:'#e9c6a8',skinS:'rgba(130,70,55,.32)',line:'#1a1210',iris:'#6b4a26'};
let _rs=7;const rrnd=()=>((_rs=_rs*16807%2147483647)/2147483647);
function faceR(){const h=[[0,-106],[-50,-100],[-66,-76],[-70,-38],[-71,-4],[-67,28],[-59,54],[-40,80],[-20,97],[0,103]];
 return smooth(h.concat(h.slice(1,-1).reverse().map(([x,y])=>[-x,y])),true,.38)}
function sliver(x0,y0,cx,cy,x1,y1,w,fill){// tapered pointed strand, base width w at (x0,y0)
 const dx=cx-x0,dy=cy-y0,l=Math.hypot(dx,dy)||1,nx=-dy/l*w/2,ny=dx/l*w/2;const p=new Path2D();p.moveTo(x0+nx,y0+ny);p.quadraticCurveTo(cx+nx*.6,cy+ny*.6,x1,y1);p.quadraticCurveTo(cx-nx*.6,cy-ny*.6,x0-nx,y0-ny);p.closePath();if(fill){c.fillStyle=fill;c.fill(p)}return p}
function hairBackR(){// long swept-back hair, jagged pointed ends resting on the shoulders
 const pts=[[-56,-124],[-90,-92],[-104,-30],[-108,40],[-120,110],[-142,176],[-118,160],[-124,214],[-98,178],[-92,236],[-74,186],[-58,214],[-46,160],[0,150],[46,160],[58,214],[74,186],[92,236],[98,178],[124,214],[118,160],[142,176],[120,110],[108,40],[104,-30],[90,-92],[56,-124]];
 const P=new Path2D();P.moveTo(...pts[0]);for(let i=1;i<pts.length;i++){const [x,y]=pts[i],[px,py]=pts[i-1];if(y>150||py>150)P.lineTo(x,y);else P.quadraticCurveTo((px+x)/2+(x<0?-6:6),(py+y)/2,x,y)}P.closePath();
 cel(P,RM.hair,RM.hairS,[1,0],{b:[-150,-130,300,370],edge:.5,lw:3});
 c.save();c.clip(P);c.globalAlpha=.55;[[-96,-20,-112,90,-130,196,7],[-84,10,-94,120,-96,226,5],[-70,40,-70,140,-60,206,4],[96,-20,112,90,130,196,7],[84,10,94,120,96,226,5],[70,40,72,140,62,206,4]].forEach(([a,b,cx,cy,d,e,w])=>sliver(a,b,cx,cy,d,e,w,RM.hairHi));c.restore()}
function hairFrontR(o){// slicked-back top: big swept volume, sharp locks, grey sheen slivers
 const top=new Path2D();top.moveTo(-70,-44);top.bezierCurveTo(-90,-100,-72,-146,-30,-158);top.bezierCurveTo(12,-170,68,-156,88,-118);top.bezierCurveTo(100,-88,90,-60,72,-42);
 top.bezierCurveTo(66,-58,58,-70,46,-78);top.lineTo(36,-64);top.bezierCurveTo(26,-80,10,-88,-2,-86);top.lineTo(-12,-74);top.bezierCurveTo(-26,-86,-46,-80,-58,-68);top.bezierCurveTo(-64,-60,-68,-52,-70,-44);top.closePath();
 cel(top,RM.hair,RM.hairS,[1,1],{b:[-96,-172,192,134],edge:.5,lw:3.2});
 c.save();c.clip(top);
 [[-60,-66,-72,-112,-52,-150,6],[-42,-78,-46,-124,-20,-158,7],[-20,-82,-14,-130,12,-160,6],[0,-86,14,-128,44,-152,7],[22,-80,40,-116,70,-138,6],[42,-72,62,-100,86,-112,5],[-30,-80,-28,-110,-6,-150,3],[12,-84,26,-110,58,-146,3]].forEach(([a,b,cx,cy,d,e,w])=>sliver(a,b,cx,cy,d,e,w,RM.hairHi));
 c.restore();
 // spiky lock edges poking out of the silhouette
 [[-80,-80,-104,-96,-112,-70],[-72,-120,-96,-140,-100,-120],[80,-120,104,-132,106,-104],[86,-80,104,-84,108,-58]].forEach(([a,b,cx,cy,d,e])=>{const p=sliver(a,b,cx,cy,d,e,16);c.fillStyle=RM.hair;c.fill(p);c.strokeStyle=OL;c.lineWidth=2.4;c.stroke(p)});
 // thin side locks in front of the ears, tapering to points at the jaw
 [[-1],[1]].forEach(([k])=>{const p=sliver(k*68,-46,k*86,0,k*80,64,13);c.fillStyle=RM.hair;c.fill(p);c.strokeStyle=OL;c.lineWidth=2.2;c.stroke(p);sliver(k*70,-36,k*82,4,k*78,48,3,RM.hairHi)});
 // one loose strand falling across the forehead toward his left eye (viewer right)
 {const p=sliver(8,-88,34,-62,30,-18,10);c.fillStyle=RM.hair;c.fill(p);c.strokeStyle=OL;c.lineWidth=2.2;c.stroke(p);if(o.goldStrand){sliver(9,-86,31,-62,29,-22,4.2,'#e3a92c');sliver(10,-84,30,-62,28,-30,1.4,'rgba(255,236,170,.8)')}else sliver(10,-84,30,-60,28,-30,2.5,RM.hairHi)}
 if(o.streak)sliver(40,-148,72,-110,58,-56,8,o.streak)}
function eyeShapeR(k,o){// k=-1 viewer-left, 1 viewer-right ; returns lid geometry
 const ey=-6,xi=k*11,xo=k*49,xm=k*30;const top=o.eyes==='narrow'?3.5:o.eyes==='wide'?13:o.eyes==='closed'?0:7.5;const bot=o.eyes==='wide'?9:o.mouth==='grin'?3.5:6;
 return{ey,xi,xo,xm,top,bot}}
function eyesR(o){[[-1],[1]].forEach(([k])=>{const {ey,xi,xo,xm,top,bot}=eyeShapeR(k,o);const L=RM.line;c.save();
  // socket shade
  c.fillStyle='rgba(120,60,45,.16)';c.beginPath();c.ellipse(xm,ey-6,24,11,0,0,7);c.fill();
  if(o.eyes!=='closed'){const E=new Path2D();E.moveTo(xi,ey+1);E.quadraticCurveTo(xm-k*4,ey-top*1.25,xo,ey-top*.45);E.lineTo(xo+k*2,ey+1);E.quadraticCurveTo(xm,ey+bot*1.2,xi,ey+1);
   c.fillStyle='#f6f1e8';c.fill(E);c.save();c.clip(E);const ir=o.eyes==='wide'?6.2:8.6,ix=xm-k*2+(o.lx||0);
   c.fillStyle=o.iris||RM.iris;c.beginPath();c.arc(ix,ey+1,ir,0,7);c.fill();c.fillStyle='#120c08';c.beginPath();c.arc(ix,ey+1,ir*.48,0,7);c.fill();
   c.fillStyle='rgba(255,236,200,.9)';c.beginPath();c.arc(ix-2.4,ey-2,1.8,0,7);c.fill();
   c.fillStyle='rgba(40,20,10,.32)';c.fillRect(xi-30,ey-top*1.4,80,top*.9+3);c.restore();
   // heavy upper lid
   c.strokeStyle=L;c.lineCap='round';c.lineJoin='round';c.lineWidth=4.6;c.beginPath();c.moveTo(xi-k*1,ey+2);c.quadraticCurveTo(xm-k*4,ey-top*1.25,xo,ey-top*.45);c.lineTo(xo+k*4,ey+3);c.stroke();
   c.lineWidth=1.5;c.beginPath();c.moveTo(xi+k*4,ey+bot*.6+1);c.quadraticCurveTo(xm,ey+bot*1.25,xo-k*1,ey+2);c.stroke();
   // lid crease
   c.strokeStyle='rgba(90,45,35,.55)';c.lineWidth=1.4;c.beginPath();c.moveTo(xi+k*6,ey-top-3);c.quadraticCurveTo(xm,ey-top*1.5-5,xo-k*2,ey-top*.5-4);c.stroke()}
  else{c.strokeStyle=L;c.lineWidth=4;c.beginPath();c.moveTo(xi,ey+2);c.quadraticCurveTo(xm,ey+7,xo+k*3,ey);c.stroke()}
  // thick angled brows (inner end low = stern)
  const ang=o.brow==='angry'||o.eyes==='narrow'?5:o.brow==='up'||o.eyes==='wide'?-5:1.5,raise=o.eyes==='wide'?-7:o.brow==='one'&&k>0?-6:0;
  const B=new Path2D();B.moveTo(k*7,-23+ang+raise);B.lineTo(k*9,-31+ang+raise);B.quadraticCurveTo(k*30,-41+raise,k*60,-33+raise);B.lineTo(k*56,-28+raise);B.quadraticCurveTo(k*30,-33+raise,k*7,-23+ang+raise);B.closePath();c.fillStyle='#1a1312';c.fill(B);
  c.restore()});
 // brow furrow + forehead creases
 c.strokeStyle='rgba(100,50,40,.55)';c.lineWidth=1.6;c.lineCap='round';[[-4,-34,-2,-18],[4,-34,3,-20]].forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke()});
 c.strokeStyle='rgba(100,50,40,.3)';[[-30,-50,-8,-46],[8,-48,34,-54]].forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(a,b);c.quadraticCurveTo((a+d)/2,b-4,d,e);c.stroke()})}
function noseR(){c.fillStyle='rgba(130,70,55,.3)';c.beginPath();c.moveTo(-5,-20);c.lineTo(-13,26);c.lineTo(-3,32);c.lineTo(-2,-4);c.closePath();c.fill();
 c.strokeStyle='rgba(60,30,24,.85)';c.lineWidth=2.6;c.lineCap='round';c.beginPath();c.moveTo(-4,-18);c.quadraticCurveTo(-9,8,-12,26);c.stroke();
 c.lineWidth=2.2;c.beginPath();c.moveTo(-10,30);c.quadraticCurveTo(-2,37,8,33);c.stroke();c.fillStyle='rgba(60,30,24,.7)';c.beginPath();c.ellipse(5,31,2.4,1.4,0,0,7);c.fill()}
function mouthR(o){const m=o.mouth||'neutral',my=58;c.save();c.strokeStyle=RM.line;c.lineCap='round';c.lineJoin='round';
 if(m==='grin'){const P=new Path2D();P.moveTo(-26,56);P.quadraticCurveTo(0,58,30,46);P.quadraticCurveTo(16,70,-6,70);P.quadraticCurveTo(-20,68,-26,56);P.closePath();c.fillStyle='#3a1414';c.fill(P);
  c.save();c.clip(P);c.fillStyle='#f7f1e4';c.beginPath();c.moveTo(-26,55);c.quadraticCurveTo(0,57,31,45);c.lineTo(31,52);c.quadraticCurveTo(0,66,-26,61);c.closePath();c.fill();
  c.strokeStyle='rgba(120,100,90,.6)';c.lineWidth=1;for(let i=-16;i<=24;i+=8){c.beginPath();c.moveTo(i,56-i*.3);c.lineTo(i+.5,62-i*.3);c.stroke()}c.restore();c.lineWidth=2.6;c.stroke(P)}
 else if(m==='smirk'||m==='neutral'){c.lineWidth=2.6;c.beginPath();c.moveTo(-20,my);c.quadraticCurveTo(0,my+1,m==='smirk'?22:18,my-(m==='smirk'?7:2));c.stroke()}
 else if(m==='frown'){c.lineWidth=2.6;c.beginPath();c.moveTo(-20,my+3);c.quadraticCurveTo(0,my-3,20,my+3);c.stroke()}
 else if(m==='open'){c.fillStyle='#3a1414';c.beginPath();c.ellipse(0,my+3,10,7,0,0,7);c.fill();c.lineWidth=2.4;c.stroke()}
 if(m!=='grin'){c.strokeStyle='rgba(110,55,45,.45)';c.lineWidth=1.6;c.beginPath();c.moveTo(-7,my+9);c.quadraticCurveTo(0,my+11,7,my+9);c.stroke()}c.restore()}
function stubbleR(F,o){// hatched stubble along jaw, chin and upper lip
 c.save();c.clip(F);_rs=11;c.strokeStyle='rgba(55,35,28,.55)';c.lineWidth=1.3;c.lineCap='round';
 for(let i=0;i<190;i++){const t=rrnd(),side=rrnd()<.5?-1:1;let x,y;
  if(t<.62){const a=rrnd();x=side*(18+a*44);y=40+(1-a)*56+rrnd()*12-a*14}else if(t<.86){x=(rrnd()*2-1)*24;y=78+rrnd()*22}else{x=(rrnd()*2-1)*20;y=42+rrnd()*6}
  if(o.mouth==='grin'&&y>48&&y<72&&x>-28&&x<32)continue;if(o.mouth!=='grin'&&y>52&&y<64&&Math.abs(x)<20)continue;
  const ln=3+rrnd()*3.5,ax=x*.025;c.beginPath();c.moveTo(x,y);c.lineTo(x+ax*ln,y+ln);c.stroke()}c.restore()}
function headR(o){const sk=o.skin||RM.skin,ss=o.skinS||RM.skinS,dark=o.shadow==='full',B='#0c0a0c';
 hairBackR();
 // thick neck with trapezius
 cel(smooth([[-34,40],[34,40],[42,136],[-42,136]]),dark?'#121014':sk,dark?'rgba(0,0,0,.3)':ss,[0,-1],{b:[-60,30,120,120],edge:0});
 if(!dark){c.fillStyle='rgba(90,45,35,.35)';c.beginPath();c.moveTo(-32,74);c.quadraticCurveTo(0,98,32,74);c.lineTo(34,88);c.quadraticCurveTo(0,112,-34,88);c.fill()}
 // ears
 [[-1],[1]].forEach(([k])=>{cel(new Path2D(`M${k*66} -22 C${k*86} -30 ${k*90} 14 ${k*68} 26 Z`),dark?B:sk,ss,[k,0],{b:[-92,-34,184,64],lw:2.6});if(!dark){c.strokeStyle='rgba(110,55,45,.55)';c.lineWidth=1.6;c.beginPath();c.moveTo(k*72,-12);c.quadraticCurveTo(k*80,0,k*72,14);c.stroke()}});
 const F=faceR();
 cel(F,sk,ss,[1,0],{b:[-80,-110,160,215],edge:.64,fn:()=>{
  // cheekbone hollows + under-chin shade
  c.fillStyle='rgba(130,70,55,.2)';[[-1],[1]].forEach(([k])=>{c.beginPath();c.moveTo(k*68,8);c.quadraticCurveTo(k*46,26,k*44,48);c.lineTo(k*62,40);c.closePath();c.fill()});
  c.fillStyle='rgba(120,60,50,.22)';c.beginPath();c.ellipse(0,104,64,16,0,0,7);c.fill()}});
 if(!dark){stubbleR(F,o);
  c.strokeStyle='rgba(100,50,40,.5)';c.lineWidth=1.6;[[-1],[1]].forEach(([k])=>{c.beginPath();c.moveTo(k*48,14);c.quadraticCurveTo(k*44,32,k*42,46);c.stroke()});
  noseR();eyesR(o);mouthR(o);if(o.scar){c.strokeStyle='rgba(140,62,52,.85)';c.lineWidth=2.6;c.beginPath();c.moveTo(-44,-48);c.lineTo(-24,-14);c.stroke();c.strokeStyle='rgba(255,226,206,.55)';c.lineWidth=1;c.beginPath();c.moveTo(-42,-48);c.lineTo(-22,-14);c.stroke()}if(o.sweat)S(PS('M70 -34 C76 -22 78 -12 70 -8 C62 -12 64 -22 70 -34 Z'),'#bfe4ff',{lw:2})}
 else{// shadowed face: only the eyes (and the grin) catch the light
  c.save();c.clip(F);c.fillStyle=B;c.fillRect(-90,-120,180,240);c.restore();
  [[-1],[1]].forEach(([k])=>{const {ey,xi,xo,xm,top,bot}=eyeShapeR(k,o);if(o.eyes==='closed')return;const E=new Path2D();E.moveTo(xi,ey+1);E.quadraticCurveTo(xm-k*4,ey-top*1.3-1,xo,ey-top*.5);E.lineTo(xo+k*2,ey+1);E.quadraticCurveTo(xm,ey+bot*1.1,xi,ey+1);
   c.save();c.shadowColor='rgba(255,250,235,.55)';c.shadowBlur=8;c.fillStyle='#f4f2ea';c.fill(E);c.restore();
   if(o.eyes!=='narrow'){const r=o.eyes==='wide'?4.4:5.6,ix=xm-k*2+(o.lx||0);c.strokeStyle=B;c.lineWidth=2.2;c.beginPath();c.arc(ix,ey+1,r,0,7);c.stroke();c.fillStyle=B;c.beginPath();c.arc(ix,ey+1,r*.4,0,7);c.fill()}else{c.fillStyle=B;c.fillRect(xm-6,ey-.6,12,2.4)}});
  if(o.mouth==='grin'){const P=new Path2D();P.moveTo(-28,54);P.quadraticCurveTo(0,58,32,44);P.quadraticCurveTo(16,72,-6,72);P.quadraticCurveTo(-22,70,-28,54);P.closePath();c.save();c.shadowColor='rgba(255,250,235,.4)';c.shadowBlur=6;c.fillStyle='#f4f2ea';c.fill(P);c.restore();
   c.strokeStyle=B;c.lineWidth=1.6;for(let i=-18;i<=26;i+=8){c.beginPath();c.moveTo(i,56-i*.34);c.lineTo(i+.6,68-i*.2);c.stroke()}c.beginPath();c.moveTo(-26,60);c.quadraticCurveTo(4,66,31,50);c.stroke()}}
 c.lineWidth=3.2;c.strokeStyle=OL;c.stroke(F);
 hairFrontR(o);if(o.cigar&&!dark&&o.mouth!=='open')cigarR(o)}
function cigarR(o){// clenched in the left corner of the mouth, angled down, lit end glowing, thin smoke
 const g=o.mouth==='grin',x0=g?-12:-14,y0=g?60:59,x1=-74,y1=g?86:88;c.save();c.lineCap='butt';
 const ang=Math.atan2(y1-y0,x1-x0),len=Math.hypot(x1-x0,y1-y0);c.translate(x0,y0);c.rotate(ang);
 const P=new Path2D();P.moveTo(0,-4.6);P.lineTo(len,-5.4);P.lineTo(len,5.4);P.lineTo(0,4.6);P.closePath();
 cel(P,'#7a4a2a','rgba(30,10,0,.45)',[0,1],{b:[0,-6,len,12],edge:.5,lw:2.2,hi:'rgba(255,220,180,.25)'});
 c.strokeStyle='rgba(40,20,8,.5)';c.lineWidth=1.2;for(let i=10;i<len-8;i+=9){c.beginPath();c.moveTo(i,-5);c.lineTo(i+5,5);c.stroke()}
 S(pR(8,-5.6,8,11.2,1),'#c8a040',{lw:1.2});// band
 c.fillStyle='#9a948c';c.fillRect(len-4,-5.4,5,10.8);
 c.save();c.shadowColor='rgba(255,120,40,.95)';c.shadowBlur=12;c.fillStyle='#ff7a2a';c.beginPath();c.ellipse(len+1.5,0,3,5.6,0,0,7);c.fill();c.fillStyle='#ffd27a';c.beginPath();c.ellipse(len+1.8,0,1.4,3,0,0,7);c.fill();c.restore();
 c.restore();
 c.strokeStyle='rgba(220,220,225,.35)';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(x1-2,y1-6);c.bezierCurveTo(x1-20,y1-40,x1+8,y1-70,x1-14,y1-110);c.stroke();
 c.strokeStyle='rgba(220,220,225,.2)';c.lineWidth=5;c.beginPath();c.moveTo(x1-6,y1-30);c.bezierCurveTo(x1-34,y1-60,x1-6,y1-96,x1-30,y1-136);c.stroke()}
function bodyR2(){const J='#18171c',JS='rgba(0,0,0,.48)',HI='rgba(120,130,170,.18)';
 legs([122,104],'#1d1c22','rgba(0,0,0,.42)','#0e0d10');
 // his right arm (viewer left): hand sunk in the trouser pocket
 suitArm([[-214,186],[-250,450],[-196,612]],[64,54,46],J,JS,-1);
 const T=smooth([[-48,112],[-132,128],[-212,148],[-244,196],[-238,300],[-212,420],[-166,500],[-170,560],[-178,676],[-40,696],[0,682],[40,696],[178,676],[170,560],[166,500],[212,420],[238,300],[244,196],[212,148],[132,128],[48,112]],true,.45);
 cel(T,J,JS,[1,0],{b:[-250,110,500,590],edge:.53,hi:HI});
 // pecs / waist tailoring seams
 c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=2;[[-1],[1]].forEach(([k])=>{c.beginPath();c.moveTo(k*196,300);c.quadraticCurveTo(k*160,420,k*156,560);c.stroke();c.beginPath();c.moveTo(k*204,220);c.quadraticCurveTo(k*150,300,k*120,300);c.stroke()});
 cel(smooth([[-48,112],[0,150],[48,112],[54,150],[0,476],[-54,150]]),'#f2efe8','rgba(120,120,140,.3)',[1,0],{b:[-56,100,112,380],lw:2.4});
 // collar points
 [[-1],[1]].forEach(([k])=>cel(PS(`M${k*48} 110 L${k*14} 150 L${k*30} 172 L${k*56} 132 Z`),'#f7f4ee','rgba(120,120,140,.3)',[k,0],{b:[-60,100,120,80],lw:2.2}));
 cel(PS('M-18 142 L18 142 L12 176 L26 430 L0 466 L-26 430 L-12 176 Z'),'#a3141c','rgba(60,0,0,.45)',[1,0],{b:[-28,140,56,330],lw:2.4,hi:'rgba(255,160,160,.25)'});cel(PS('M-18 122 L18 122 L16 148 L-16 148 Z'),'#8e1018','rgba(0,0,0,.3)',[1,0],{b:[-20,120,40,30],lw:2.2});
 [[-1],[1]].forEach(([k])=>cel(smooth([[k*48,110],[k*112,140],[k*106,280],[k*72,330],[k*10,476],[k*36,320],[k*52,160]],true,.45),'#121116','rgba(0,0,0,.42)',[k,0],{b:[-120,100,240,380],lw:2.6}));
 [[0,510],[0,600]].forEach(([x,y])=>S(pE(x,y,8,8),'#2a2830',{lw:2}));c.fillStyle='rgba(255,255,255,.08)';c.fillRect(-178,668,356,6);
 S(pR(116,352,44,11,2),'#a3141c',{lw:2});S(pE(-80,224,6.5,6.5),'#c8a040',{lw:1.5});
 // pocket opening where the hand disappears
 c.strokeStyle='#08070a';c.lineWidth=4;c.beginPath();c.moveTo(-216,600);c.lineTo(-176,628);c.stroke();
 // his left arm (viewer right) carrying the contract folder against the hip
 suitArm([[214,186],[256,450],[150,500]],[64,54,46],J,JS,1);
 c.save();c.translate(96,500);c.rotate(-.32);S(pR(-120,-90,132,186,6),'#2a1818',{lw:3,sh:[-120,-90,10,96],hi:.3,dk:.5});c.fillStyle='#c8a040';c.font='bold 15px Georgia';c.textAlign='center';c.fillText('CONTRACT',-54,6);c.restore();
 hand(138,492,1.5,1.3,RM.skin,true);S(pR(118,452,40,20,3),'#f2efe8',{lw:2})}
// ---------- the Stranger's outfit ----------
const XC={chi:'#2a1c19',chiS:'rgba(0,0,0,.4)',tan:'#d2b48c',jk:'#8c2234',jkS:'rgba(40,0,10,.45)',coat:'#4a1018',coatS:'rgba(10,0,4,.5)',coatHi:'rgba(255,140,150,.1)',glove:'#1c1718',skin:'#d9b296',pant:'#7e1e2e'};
function frog(x,y,a,s=1,col=XC.tan){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);c.strokeStyle=col;c.lineWidth=3;c.lineCap='round';
 c.beginPath();c.ellipse(-11,0,9,5,0,0,7);c.stroke();c.beginPath();c.ellipse(11,0,9,5,0,0,7);c.stroke();c.fillStyle=col;c.beginPath();c.arc(0,0,4.2,0,7);c.fill();c.strokeStyle='rgba(40,20,0,.6)';c.lineWidth=1;c.stroke();c.restore()}
function edgeStripe(P,col,w1=13,w2=7,base){// light-brown piping just inside an outline
 c.save();c.clip(P);c.lineJoin='round';c.strokeStyle=col;c.lineWidth=w1*2;c.stroke(P);c.strokeStyle=base;c.lineWidth=w2*2;c.stroke(P);c.restore();c.lineWidth=3;c.strokeStyle=OL;c.stroke(P)}
function coatPanel(k){// outer coat: dark red, worn on the shoulders like a cape, light-brown stripe along its edges
 const P=smooth([[k*52,104],[k*120,128],[k*236,152],[k*290,210],[k*298,520],[k*306,880],[k*316,1146],[k*226,1156],[k*222,820],[k*214,520],[k*210,300],[k*160,170],[k*100,140]],true,.4);
 cel(P,XC.coat,XC.coatS,[k,0],{b:[-330,100,660,1070],edge:.5,hi:XC.coatHi,lw:3});edgeStripe(P,XC.tan,12,8,XC.coat);
 c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=2.4;[[246,560,262,1100],[272,420,288,1120]].forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(k*a,b);c.quadraticCurveTo(k*(a+d)/2+k*6,(b+e)/2,k*d,e);c.stroke()});
 const L=smooth([[k*60,108],[k*150,150],[k*212,300],[k*200,320],[k*140,190]],true,.4);cel(L,'#3a0b12','rgba(0,0,0,.45)',[k,0],{b:[-180,100,360,230],lw:2.4});
 // empty sleeve hanging along the outside, striped cuff
 const SL=smooth([[k*276,206],[k*306,236],[k*316,480],[k*322,700],[k*298,722],[k*280,700],[k*274,460]],true,.45);cel(SL,'#420e16',XC.coatS,[k,0],{b:[-330,190,660,540],edge:.45,lw:2.8});
 c.strokeStyle=XC.tan;c.lineWidth=4;c.beginPath();c.moveTo(k*278,676);c.quadraticCurveTo(k*300,690,k*320,676);c.stroke();c.beginPath();c.moveTo(k*279,662);c.quadraticCurveTo(k*300,676,k*320,662);c.stroke();
 c.strokeStyle='rgba(0,0,0,.4)';c.lineWidth=2;c.beginPath();c.moveTo(k*288,300);c.quadraticCurveTo(k*302,450,k*300,640);c.stroke();
 // shoulder cap + standing collar with light-brown bars
 const C=smooth([[k*44,96],[k*58,40],[k*112,58],[k*150,120],[k*230,150],[k*286,206],[k*230,190],[k*120,140]],true,.4);cel(C,'#521320',XC.coatS,[k,-1],{b:[-300,30,600,180],edge:.5,hi:XC.coatHi,lw:2.8});
 c.strokeStyle=XC.tan;c.lineWidth=4;for(let i=0;i<4;i++){const y=58+i*14;c.beginPath();c.moveTo(k*(74+i*6),y);c.lineTo(k*(104+i*8),y+6);c.stroke()}}
function bodyX2(){const JK=XC.jk,JS=XC.jkS;
 cel(smooth([[-250,170],[250,170],[300,1140],[-300,1140]],true,.3),'#360a11','rgba(0,0,0,.4)',[0,1],{b:[-300,170,600,980],edge:.6,lw:3});
 legs([122,104],XC.pant,'rgba(0,0,0,.42)','#100d0c');
 // 1) brown-black cheongsam (seen in the jacket's V)
 const CH=smooth([[-60,100],[60,100],[120,140],[110,520],[-110,520],[-120,140]],true,.4);
 cel(CH,XC.chi,XC.chiS,[1,0],{b:[-120,100,240,420],edge:.55,lw:2.4,fn:()=>{c.strokeStyle='rgba(210,180,140,.5)';c.lineWidth=1.4;
  [[-1],[1]].forEach(([k])=>{for(let i=0;i<3;i++){c.beginPath();c.moveTo(k*(14+i*10),150+i*6);c.bezierCurveTo(k*(40+i*8),200,k*(10+i*12),280,k*(36+i*10),380);c.stroke()}})}});
 // its closures: light-brown frog bars down the centre, slanted toggles beside them
 c.strokeStyle=XC.tan;c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(4,176);c.lineTo(6,300);c.stroke();c.strokeStyle=OL;c.lineWidth=1.4;c.beginPath();c.moveTo(10,178);c.lineTo(11,300);c.stroke();
 [[200,22],[250,15]].forEach(([y,w])=>{c.strokeStyle=XC.tan;c.lineWidth=5;c.beginPath();c.moveTo(-w,y);c.lineTo(w+6,y);c.stroke();S(pE(-w-2,y,6,6),XC.tan,{lw:1.6});S(pE(w+8,y,6,6),XC.tan,{lw:1.6})});
 // 2) red jacket, worn properly, buttoned at the waist
 const T=smooth([[-48,104],[-132,126],[-212,148],[-242,196],[-236,300],[-212,420],[-176,520],[-178,640],[-40,656],[0,650],[40,656],[178,640],[176,520],[212,420],[236,300],[242,196],[212,148],[132,126],[48,104],[62,150],[12,300],[-12,300],[-62,150]],true,.42);
 cel(T,JK,JS,[1,0],{b:[-250,100,500,560],edge:.52,hi:'rgba(255,170,180,.16)'});
 // notched lapels
 [[-1],[1]].forEach(([k])=>{const L=new Path2D();L.moveTo(k*46,104);L.lineTo(k*96,126);L.lineTo(k*90,160);L.lineTo(k*118,176);L.lineTo(k*96,220);L.lineTo(k*14,300);L.lineTo(k*60,150);L.closePath();cel(L,'#7a1c2c','rgba(30,0,8,.45)',[k,0],{b:[-120,100,240,380],lw:2.6})});
 S(pE(0,350,8,8),XC.tan,{lw:2});S(pE(0,450,8,8),XC.tan,{lw:2});c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=2.6;c.beginPath();c.moveTo(0,300);c.lineTo(0,650);c.stroke();
 [[-1],[1]].forEach(([k])=>{S(PS(`M${k*90} 540 L${k*166} 530 L${k*168} 556 L${k*94} 566 Z`),'#7a1c2c',{lw:2.4});c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=2;c.beginPath();c.moveTo(k*196,300);c.quadraticCurveTo(k*170,420,k*166,520);c.stroke()});
 // 3) belt with cartridge loops below the jacket hem
 cel(PS('M-182 640 L182 640 L180 678 L-180 678 Z'),'#121014','rgba(0,0,0,.4)',[0,1],{b:[-182,640,364,38],lw:2.4});
 for(let x=-166;x<=166;x+=24){if(Math.abs(x)<40)continue;S(pR(x-6,646,12,30,3),'#2a2426',{lw:1.4});c.fillStyle='#8c2234';c.beginPath();c.moveTo(x-5,674);c.lineTo(x+5,674);c.lineTo(x,686);c.closePath();c.fill()}
 S(pR(-28,638,56,42,4),'rgba(0,0,0,0)',{lw:1});c.strokeStyle=XC.tan;c.lineWidth=5;c.strokeRect(-26,640,52,38);c.fillStyle='#8a7a66';c.fillRect(-18,648,36,22);
 // forearms in red jacket sleeves (drawn before the coat so they come out from under it), cheongsam cuff peeking out
 celU([[-246,380],[-160,552]],[42,36],JK,JS,[-1,0],{b:[-260,370,120,200]});celU([[244,380],[184,594]],[42,36],JK,JS,[1,0],{b:[150,370,120,240]});
 [[-176,546,-140,560],[166,584,204,596]].forEach(([a,b,d,e])=>{c.strokeStyle=XC.chi;c.lineWidth=9;c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke();c.strokeStyle=XC.tan;c.lineWidth=2;c.beginPath();c.moveTo(a,b+5);c.lineTo(d,e+5);c.stroke()});
 // 4) outer coat over the shoulders
 coatPanel(-1);coatPanel(1);
 c.save();c.translate(-150,600);S(pR(-5,0,10,640,4),'#0e0e10',{lw:2});cel(smooth([[-22,60],[22,60],[14,560],[0,640],[-14,560]]),'#141416','rgba(0,0,0,.4)',[1,0],{b:[-25,60,50,580],lw:2.4});
 c.strokeStyle='#2a2420';c.lineWidth=12;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,-30);c.arc(26,-30,26,Math.PI,0,false);c.stroke();c.restore();
 hand(-150,574,0.1,1.2,XC.glove,true);
 c.strokeStyle='#08070a';c.lineWidth=4;c.beginPath();c.moveTo(150,612);c.lineTo(196,628);c.stroke()}
function collarX(){// open V-neck cheongsam: bare throat/chest, folded collar flaps edged light brown
 const V=new Path2D();V.moveTo(-42,98);V.lineTo(42,98);V.lineTo(4,180);V.closePath();cel(V,XC.skin,'rgba(110,60,40,.32)',[1,0],{b:[-42,98,84,82],edge:.6,lw:.01});
 c.save();c.clip(V);c.strokeStyle='rgba(110,60,40,.4)';c.lineWidth=1.8;c.beginPath();c.moveTo(-18,112);c.quadraticCurveTo(0,124,18,112);c.stroke();c.beginPath();c.moveTo(0,130);c.lineTo(2,170);c.stroke();c.restore();
 [[-1],[1]].forEach(([k])=>{const F=new Path2D();F.moveTo(k*36,94);F.lineTo(k*62,102);F.lineTo(k*44,150);F.lineTo(k*4,182);F.lineTo(k*30,120);F.closePath();
  cel(F,XC.chi,XC.chiS,[k,0],{b:[-62,94,124,90],lw:2.4});c.strokeStyle=XC.tan;c.lineWidth=3.2;c.beginPath();c.moveTo(k*36,98);c.lineTo(k*30,122);c.lineTo(k*6,178);c.stroke();c.beginPath();c.moveTo(k*60,104);c.lineTo(k*44,148);c.stroke()})}
{const _dcX=drawChar;drawChar=function(who,ex={},x=350,y=210,s=1){if(who!=='x')return _dcX(who,ex,x,y,s);
 c.save();c.translate(x,y);c.scale(s,s);bodyX2();c.save();c.translate(0,-30);headR({skin:XC.skin,skinS:'rgba(110,60,40,.32)',cigar:1,goldStrand:1,...ex});c.restore();collarX();c.restore()}}
// ===================== Halim (Dimas) rework: slim, long-legged, tired eyes, side-swept short black hair =====================
const DM={hair:'#141216',hairS:'rgba(0,0,0,.5)',hairHi:'rgba(120,124,140,.55)',skin:'#cdbfb2',skinS:'rgba(85,65,55,.3)',line:'#1a1412',iris:'#2a1e18',suit:'#151418',suitS:'rgba(0,0,0,.45)',suitHi:'rgba(150,155,175,.14)',shirt:'#f1efea',shirtS:'rgba(100,100,120,.3)'};
const HD=.86;// head scale on the long body
function faceD(){const h=[[0,-106],[-46,-100],[-60,-76],[-63,-40],[-63,-6],[-58,28],[-47,56],[-30,80],[-12,96],[0,100]];return smooth(h.concat(h.slice(1,-1).reverse().map(([x,y])=>[-x,y])),true,.4)}
function eyesD(o){const ex=o.eyes||'tired';[[-1],[1]].forEach(([k])=>{const ey=-4,xi=k*10,xo=k*45,xm=k*27;c.save();
  const top=ex==='closed'?0:ex==='narrow'?3:ex==='wide'?10:ex==='half'?2.6:5,droop=ex==='wide'?0:4;
  // tired shadows under the eyes
  c.strokeStyle='rgba(120,70,80,.4)';c.lineWidth=1.4;c.beginPath();c.moveTo(xi+k*4,ey+10);c.quadraticCurveTo(xm,ey+15,xo-k*4,ey+9);c.stroke();c.strokeStyle='rgba(120,70,80,.22)';c.beginPath();c.moveTo(xi+k*8,ey+15);c.quadraticCurveTo(xm,ey+19,xo-k*8,ey+14);c.stroke();
  if(ex!=='closed'){const E=new Path2D();E.moveTo(xi,ey);E.quadraticCurveTo(xm-k*6,ey-top*1.4,xo,ey+droop*.5);E.quadraticCurveTo(xm,ey+8,xi,ey);
   c.fillStyle='#f4efe6';c.fill(E);c.save();c.clip(E);const ix=xm-k*1+(o.lx||0),ir=ex==='wide'?5.6:7.4;c.fillStyle=o.iris||DM.iris;c.beginPath();c.arc(ix,ey+2,ir,0,7);c.fill();c.fillStyle='#0c0806';c.beginPath();c.arc(ix,ey+2,ir*.45,0,7);c.fill();
    c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.arc(ix-2,ey,1.4,0,7);c.fill();c.fillStyle='rgba(40,20,10,.3)';c.fillRect(xi-30,ey-top*1.6,80,top+2);c.restore();
   // heavy drooping upper lid + crease
   c.strokeStyle=DM.line;c.lineCap='round';c.lineJoin='round';c.lineWidth=3.6;c.beginPath();c.moveTo(xi-k*2,ey+1);c.quadraticCurveTo(xm-k*6,ey-top*1.4,xo+k*2,ey+droop*.5+1);c.stroke();
   c.lineWidth=1.3;c.beginPath();c.moveTo(xi+k*3,ey+4);c.quadraticCurveTo(xm,ey+8.5,xo-k*3,ey+droop*.5+2);c.stroke();
   c.strokeStyle='rgba(90,50,45,.5)';c.lineWidth=1.3;c.beginPath();c.moveTo(xi+k*3,ey-top-4);c.quadraticCurveTo(xm-k*4,ey-top*1.4-6,xo-k*1,ey-1);c.stroke()}
  else{c.strokeStyle=DM.line;c.lineWidth=3.4;c.beginPath();c.moveTo(xi,ey+2);c.quadraticCurveTo(xm,ey+6,xo+k*2,ey+3);c.stroke()}
  // thin brows: tired = inner end lifted; grim = pulled down
  const g=o.brow==='angry',up=o.brow==='up';const bi=g?-16:up?-30:-26,bo=g?-26:up?-30:-22;
  c.strokeStyle='#18110e';c.lineWidth=3.4;c.lineCap='round';c.beginPath();c.moveTo(k*9,bi);c.quadraticCurveTo(k*28,(bi+bo)/2-6,k*50,bo);c.stroke();c.restore()});
 if(o.brow==='angry'){c.strokeStyle='rgba(100,55,45,.5)';c.lineWidth=1.4;[[-3,-24,-2,-14],[3,-24,2,-14]].forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke()})}}
function mouthD(o){const m=o.mouth||'neutral',my=54;c.save();c.strokeStyle=DM.line;c.lineCap='round';c.lineJoin='round';c.lineWidth=2.2;
 if(m==='neutral'){c.beginPath();c.moveTo(-16,my);c.quadraticCurveTo(0,my+3,16,my-2);c.stroke()}
 else if(m==='smile'){c.beginPath();c.moveTo(-18,my-2);c.quadraticCurveTo(0,my+6,18,my-4);c.stroke()}
 else if(m==='sigh'){c.fillStyle='#4a1c1c';c.beginPath();c.ellipse(0,my+1,6,3.6,0,0,7);c.fill();c.stroke()}
 else if(m==='frown'){c.beginPath();c.moveTo(-16,my+2);c.quadraticCurveTo(0,my-3,16,my+2);c.stroke()}
 else if(m==='open'){c.fillStyle='#4a1c1c';c.beginPath();c.ellipse(0,my+2,8,6,0,0,7);c.fill();c.stroke()}
 else if(m==='teeth'){const P=new Path2D();P.moveTo(-17,my-2);P.quadraticCurveTo(0,my-4,17,my-2);P.lineTo(15,my+6);P.quadraticCurveTo(0,my+8,-15,my+6);P.closePath();c.fillStyle='#f4efe6';c.fill(P);c.lineWidth=1;c.strokeStyle='rgba(110,100,95,.7)';for(let i=-10;i<=10;i+=5){c.beginPath();c.moveTo(i,my-3);c.lineTo(i,my+7);c.stroke()}c.beginPath();c.moveTo(-16,my+2);c.lineTo(16,my+2);c.stroke();c.lineWidth=2.2;c.strokeStyle=DM.line;c.stroke(P)}
 c.restore()}
function hairD(){// side part on his right (viewer left); medium textured, voluminous clumps swept across, chunky pointed fringe
 const P=new Path2D();P.moveTo(-62,-30);P.quadraticCurveTo(-78,-66,-77,-93);P.quadraticCurveTo(-72,-110,-61,-114);P.quadraticCurveTo(-50,-117,-43,-112);P.quadraticCurveTo(-32,-122,-23,-130);
 P.quadraticCurveTo(-12,-142,-1,-146);P.quadraticCurveTo(12,-150,24,-149);P.quadraticCurveTo(42,-148,51,-140);P.quadraticCurveTo(61,-134,61,-123);P.quadraticCurveTo(66,-100,65,-78);P.quadraticCurveTo(64,-56,64,-40);
 P.quadraticCurveTo(68,-10,60,14);P.lineTo(54,-24);P.lineTo(46,-46);P.lineTo(32,-22);P.lineTo(24,-58);P.lineTo(8,-40);P.lineTo(0,-70);P.quadraticCurveTo(-12,-74,-22,-80);P.lineTo(-30,-88);
 P.quadraticCurveTo(-44,-76,-52,-60);P.lineTo(-58,-46);P.closePath();
 cel(P,DM.hair,DM.hairS,[1,1],{b:[-80,-152,148,166],edge:.52,lw:3});
 c.save();c.clip(P);c.strokeStyle='rgba(0,0,0,.6)';c.lineWidth=2.4;c.lineCap='round';
 [[-30,-90,10,-130,60,-118],[-26,-86,20,-112,70,-80],[-20,-80,24,-92,66,-40],[-14,-76,12,-80,40,-40],[-6,-74,8,-64,14,-44],[-34,-96,-60,-110,-72,-70],[-40,-110,-10,-150,40,-150]].forEach(([a,b,cx,cy,d,e])=>{c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(cx,cy,d,e);c.stroke()});
 [[-28,-100,6,-140,50,-138,7],[-24,-92,18,-120,64,-102,7],[-20,-86,24,-100,70,-62,6],[-12,-80,16,-86,44,-50,5],[-36,-104,-60,-118,-70,-76,5],[-46,-118,-20,-152,26,-154,4],[-6,-78,10,-70,20,-54,3]].forEach(([a,b,cx,cy,d,e,w])=>sliver(a,b,cx,cy,d,e,w,DM.hairHi));
 c.restore();
 // part: a short dark seam where the hair lifts off
 c.strokeStyle='rgba(0,0,0,.7)';c.lineWidth=2;c.beginPath();c.moveTo(-30,-90);c.quadraticCurveTo(-36,-102,-43,-112);c.stroke();
 const R=new Path2D();R.moveTo(-58,-60);R.quadraticCurveTo(-72,-40,-66,-4);R.lineTo(-60,-16);R.quadraticCurveTo(-58,-40,-52,-52);R.closePath();cel(R,DM.hair,DM.hairS,[-1,0],{b:[-74,-62,24,60],lw:2.2})}
function hairBackD(){// nape kept behind the head only (nothing hangs out on the swept side)
 const P=new Path2D();P.moveTo(-64,-80);P.quadraticCurveTo(-70,-20,-62,20);P.lineTo(56,20);P.quadraticCurveTo(64,-40,60,-110);P.closePath();
 cel(P,DM.hair,DM.hairS,[1,0],{b:[-70,-110,134,130],lw:2.6})}
function maskD(F,blood=true){// smooth full-face black mask: no eye holes, no mouth; dried blood on it
 c.save();c.clip(F);c.fillStyle='#0d0c0f';c.fillRect(-90,-120,180,240);
 const g=c.createLinearGradient(-60,-90,40,60);g.addColorStop(0,'rgba(140,145,165,.22)');g.addColorStop(.35,'rgba(140,145,165,0)');c.fillStyle=g;c.fillRect(-90,-120,180,240);
  if(!blood){c.restore();return}
 _rs=29;const B='rgba(78,18,16,',D='rgba(56,12,12,';
 const blot=(x,y,r,a)=>{c.fillStyle=B+a+')';c.beginPath();for(let i=0;i<=10;i++){const t=i/10*7,rr=r*(.7+rrnd()*.5);c.lineTo(x+Math.cos(t)*rr,y+Math.sin(t)*rr*.85)}c.fill()};
 blot(30,-30,15,.85);blot(40,-14,9,.8);blot(-36,40,11,.7);blot(-24,54,7,.65);blot(10,78,8,.6);
 for(let i=0;i<34;i++){const x=10+rrnd()*56,y=-60+rrnd()*70;c.fillStyle=D+(.5+rrnd()*.4)+')';c.beginPath();c.arc(x,y,.8+rrnd()*2.6,0,7);c.fill()}
 for(let i=0;i<14;i++){const x=-50+rrnd()*30,y=20+rrnd()*50;c.fillStyle=D+(.4+rrnd()*.4)+')';c.beginPath();c.arc(x,y,.8+rrnd()*2,0,7);c.fill()}
 // two dried drips running down
 c.strokeStyle=B+'.75)';c.lineCap='round';[[34,-18,36,30,3.4],[-30,48,-31,86,2.6]].forEach(([a,b,d,e,w])=>{c.lineWidth=w;c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(a+2,(b+e)/2,d,e);c.stroke();c.fillStyle=B+'.8)';c.beginPath();c.arc(d,e,w*.9,0,7);c.fill()});
 c.restore();
 // strap disappearing into the hair at the temples
 c.strokeStyle='#08070a';c.lineWidth=5;[[-1],[1]].forEach(([k])=>{c.beginPath();c.moveTo(k*58,-34);c.lineTo(k*74,-40);c.stroke()})}
function headD(o){const sk=DM.skin,ss=DM.skinS;
 hairBackD();
 cel(smooth([[-26,40],[26,40],[30,140],[-30,140]]),sk,ss,[0,-1],{b:[-34,30,68,120],edge:0});
 c.fillStyle='rgba(110,70,60,.3)';c.beginPath();c.moveTo(-26,72);c.quadraticCurveTo(0,96,26,72);c.lineTo(28,86);c.quadraticCurveTo(0,108,-28,86);c.fill();
 [[-1],[1]].forEach(([k])=>{cel(new Path2D(`M${k*58} -20 C${k*76} -26 ${k*80} 12 ${k*60} 22 Z`),sk,ss,[k,0],{b:[-82,-30,164,56],lw:2.4});c.strokeStyle='rgba(110,60,50,.5)';c.lineWidth=1.4;c.beginPath();c.moveTo(k*64,-10);c.quadraticCurveTo(k*70,0,k*64,12);c.stroke()});
 const F=faceD();cel(F,sk,ss,[1,0],{b:[-70,-110,140,215],edge:.66,fn:()=>{c.fillStyle='rgba(120,70,60,.16)';[[-1],[1]].forEach(([k])=>{c.beginPath();c.moveTo(k*62,6);c.quadraticCurveTo(k*44,30,k*40,50);c.lineTo(k*56,40);c.closePath();c.fill()});c.fillStyle='rgba(110,70,60,.2)';c.beginPath();c.ellipse(0,100,52,14,0,0,7);c.fill()}});
 const masked=o.mask||o.shadow==='upper';if(masked)maskD(F);else{eyesD(o);
  // simple nose: one side line + nostril
  c.strokeStyle='rgba(90,55,45,.7)';c.lineWidth=2;c.lineCap='round';c.beginPath();c.moveTo(-3,-10);c.quadraticCurveTo(-8,12,-9,24);c.stroke();c.beginPath();c.moveTo(-7,28);c.quadraticCurveTo(0,32,6,29);c.stroke();
  mouthD(o);if(o.sweat)S(PS('M60 -34 C66 -22 68 -12 60 -8 C52 -12 54 -22 60 -34 Z'),'#bfe4ff',{lw:2});if(o.tear){c.fillStyle='rgba(190,230,255,.85)';c.beginPath();c.ellipse(-28,12,3,6,0,0,7);c.fill()}}
 c.lineWidth=3;c.strokeStyle=OL;c.stroke(F);hairD()}
function bodyD2(opt={}){const J=DM.suit,JS=DM.suitS;
 legs([84,72],'#131216','rgba(0,0,0,.4)','#0b0a0c');
 [[-1],[1]].forEach(([k])=>{c.strokeStyle='rgba(255,255,255,.07)';c.lineWidth=2;c.beginPath();c.moveTo(k*58,660);c.lineTo(k*72,1240);c.stroke()});
 // arms behind the jacket: both hands in the trouser pockets
 [[-1],[1]].forEach(([k])=>{if(opt.raise&&k<0)return;celU([[k*146,190],[k*178,410],[k*128,592]],[44,40,36],J,JS,[k,0],{b:[-220,140,440,470],edge:.5});
  S(pR(k>0?118:-150,578,32,14,3),DM.shirt,{lw:1.6});c.strokeStyle='#060508';c.lineWidth=4;c.beginPath();c.moveTo(k*110,590);c.lineTo(k*150,606);c.stroke()});
 const T=smooth([[-34,100],[-96,116],[-150,128],[-170,168],[-164,300],[-126,420],[-128,540],[-134,646],[-30,656],[0,440],[30,656],[134,646],[128,540],[126,420],[164,300],[170,168],[150,128],[96,116],[34,100],[30,150],[0,430],[-30,150]],true,.42);
 // shirt + black tie under the jacket
 cel(smooth([[-36,100],[36,100],[44,160],[0,440],[-44,160]],true,.4),DM.shirt,DM.shirtS,[1,0],{b:[-44,100,88,340],lw:2.2});
 cel(PS('M-12 132 L12 132 L8 156 L18 400 L0 428 L-18 400 L-8 156 Z'),'#0e0d10','rgba(0,0,0,.4)',[1,0],{b:[-18,130,36,300],lw:2.2,hi:'rgba(160,160,190,.2)'});cel(PS('M-14 114 L14 114 L12 134 L-12 134 Z'),'#0c0b0e','rgba(0,0,0,.3)',[1,0],{b:[-14,112,28,24],lw:2});
 [[-1],[1]].forEach(([k])=>cel(PS(`M${k*36} 98 L${k*8} 132 L${k*22} 150 L${k*44} 116 Z`),'#f8f6f2',DM.shirtS,[k,0],{b:[-46,96,92,56],lw:2}));
 cel(T,J,JS,[1,0],{b:[-172,96,344,560],edge:.53,hi:DM.suitHi});
 // notched lapels, single button, flap pocket, chest pocket
 [[-1],[1]].forEach(([k])=>{const L=new Path2D();L.moveTo(k*34,100);L.lineTo(k*76,116);L.lineTo(k*70,146);L.lineTo(k*94,158);L.lineTo(k*70,230);L.lineTo(k*4,428);L.lineTo(k*30,150);L.closePath();cel(L,'#1c1b20','rgba(0,0,0,.4)',[k,0],{b:[-96,98,192,332],lw:2.4,hi:'rgba(170,175,200,.12)'})});
 S(pE(-4,450,7,7),'#26252a',{lw:1.8});S(PS('M54 520 L118 514 L118 534 L56 540 Z'),'#1c1b20',{lw:2});c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=2;c.beginPath();c.moveTo(60,236);c.lineTo(108,230);c.stroke();
 c.strokeStyle='rgba(0,0,0,.4)';c.lineWidth=2;[[-1],[1]].forEach(([k])=>{c.beginPath();c.moveTo(k*150,260);c.quadraticCurveTo(k*120,380,k*120,520);c.stroke()})}
{const _dcD=drawChar;drawChar=function(who,ex={},x=350,y=210,s=1){if(who!=='d')return _dcD(who,ex,x,y,s);
 c.save();c.translate(x,y);c.scale(s,s);bodyD2();c.save();c.translate(0,-30);c.scale(HD,HD);headD(ex);c.restore();c.restore()}}

// ===================== ??? (2) Inner Self: Halim's body, bandaged head + blank mask, black claw raised to his face, dark aura =====================
function headInner(){const BD='#2f2d32',BL='#3d3a40',BK='#232126';
 const F=faceD();const U=new Path2D();U.addPath(F);U.ellipse(0,-62,68,86,0,0,2*Math.PI,true);
 // bandaged neck
 cel(smooth([[-28,40],[28,40],[32,140],[-32,140]]),BD,'rgba(0,0,0,.35)',[0,-1],{b:[-34,30,68,120],edge:0,lw:2.4});
 c.save();c.clip(new Path2D('M-34 40 L34 40 L36 140 L-36 140 Z'));for(let y=46;y<140;y+=14){c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=1.6;c.beginPath();c.moveTo(-40,y);c.lineTo(40,y+6);c.stroke()}c.restore();
 // wrapped skull: overlapping strips at slightly varying angles
 c.save();c.fillStyle=BD;c.fill(U);c.clip(U);_rs=53;
 for(let y=-160;y<120;y+=13){const a=(rrnd()-.5)*.5,w=12+rrnd()*5;c.save();c.translate(0,y);c.rotate(a);c.fillStyle=rrnd()<.5?BL:BK;c.fillRect(-90,-w/2,180,w);c.strokeStyle='rgba(0,0,0,.55)';c.lineWidth=1.4;c.beginPath();c.moveTo(-90,w/2);c.lineTo(90,w/2);c.stroke();c.restore()}
 const g=c.createLinearGradient(-70,0,70,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.6,'rgba(0,0,0,0)');g.addColorStop(.66,'rgba(0,0,0,.35)');g.addColorStop(1,'rgba(0,0,0,.45)');c.fillStyle=g;c.fillRect(-90,-160,180,280);c.restore();
 c.lineWidth=3;c.strokeStyle=OL;c.stroke(U);
 // the same blank mask Halim wears (no blood), set into the wrappings
 // straps of bandage crossing over the mask's edges + a loose tail
 const strip=(x0,y0,x1,y1,w,col)=>{const a=Math.atan2(y1-y0,x1-x0),l=Math.hypot(x1-x0,y1-y0);c.save();c.translate(x0,y0);c.rotate(a);c.fillStyle=col;c.fillRect(0,-w/2,l,w);c.strokeStyle='rgba(0,0,0,.6)';c.lineWidth=1.6;c.strokeRect(0,-w/2,l,w);c.restore()};
 c.save();c.clip(U);strip(-80,-108,80,-120,16,BL);strip(-80,-90,80,-96,9,BK);c.restore();
 // the full blank mask sits on top of everything: nothing crosses it
 maskD(F,false);c.lineWidth=3;c.strokeStyle=OL;c.stroke(F);
 const T=new Path2D();T.moveTo(58,-104);T.bezierCurveTo(96,-112,110,-80,140,-86);T.bezierCurveTo(150,-70,132,-58,156,-40);T.lineTo(146,-38);T.bezierCurveTo(124,-56,138,-70,124,-74);T.bezierCurveTo(100,-70,90,-92,62,-88);T.closePath();
 cel(T,BL,'rgba(0,0,0,.4)',[1,0],{b:[56,-114,102,80],lw:2.2})}
function clawHand(x,y,a,s){// back of a black clawed hand, fingers curling up toward his own face
 c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);const K='#050407',RIM='rgba(205,200,225,.75)';
 const pal=smooth([[-26,0],[26,0],[32,-40],[24,-62],[-24,-64],[-34,-40]],true,.4);
 const fing=[[-20,-60,-30,-94,-22,-126,8],[-6,-64,-8,-104,2,-138,8],[9,-64,14,-100,24,-130,7.5],[22,-58,32,-86,42,-110,6.5],[-30,-30,-56,-50,-66,-80,7]];
 const P=new Path2D();P.addPath(pal);fing.forEach(([a0,b0,cx,cy,d,e,w])=>{const q=new Path2D();q.moveTo(a0-w,b0);q.quadraticCurveTo(cx-w*.5,cy,d+3,e+2);q.lineTo(d+8,e+8);q.quadraticCurveTo(cx+w*.6,cy+6,a0+w,b0);q.closePath();P.addPath(q)});
 c.fillStyle=K;c.fill(P);c.save();c.shadowColor='rgba(0,0,0,.6)';c.strokeStyle=RIM;c.lineWidth=2.6;c.lineJoin='round';c.stroke(P);c.restore();
 c.strokeStyle='rgba(120,118,140,.45)';c.lineWidth=1.4;[[-12,-14,-14,-56],[4,-14,0,-60],[18,-14,20,-56]].forEach(([a0,b0,d,e])=>{c.beginPath();c.moveTo(a0,b0);c.lineTo(d,e);c.stroke()});
 fing.forEach(([a0,b0,cx,cy,d,e])=>{c.strokeStyle='rgba(120,118,140,.4)';c.beginPath();c.moveTo((a0+cx)/2,(b0+cy)/2-6);c.lineTo((a0+cx)/2+4,(b0+cy)/2+2);c.stroke()});
 c.restore()}
function auraSmoke(front){// curling wisps of dark smoke rising off the body's outline
 _rs=front?91:73;const n=front?12:56;
 for(let i=0;i<n;i++){const side=rrnd()<.5?-1:1,y0=120+rrnd()*1120,edge=y0<640?150:90,x0=side*(edge*(.6+rrnd()*.6))+(rrnd()-.5)*40;
  const h=120+rrnd()*300,amp=14+rrnd()*30,f=1.5+rrnd()*2.5,ph=rrnd()*6,drift=side*(10+rrnd()*80);let w=front?6+rrnd()*8:16+rrnd()*30;
  const al=front?.16+rrnd()*.14:.14+rrnd()*.2;c.lineCap='round';c.lineJoin='round';
  let px=x0,py=y0;for(let j=1;j<=24;j++){const t=j/24,x=x0+drift*t+Math.sin(ph+t*f*6.28)*amp*t,y=y0-h*t;c.strokeStyle=`rgba(10,8,14,${al*(1-t*.8)})`;c.lineWidth=w*(1-t*.7);c.beginPath();c.moveTo(px,py);c.lineTo(x,y);c.stroke();px=x;py=y}}}
function drawInnerSprite(k,W,H){const s=W/700;return mkSpr(W,H,()=>{c.save();c.translate(W/2,250*s);c.scale(s,s);
  // aura behind (blurred)
  const A=mkSpr(W,H,()=>{c.save();c.translate(W/2,250*s);c.scale(s,s);auraSmoke(false);c.restore()});c.save();c.setTransform(1,0,0,1,0,0);c.filter='blur(9px)';c.drawImage(A,0,0);c.drawImage(A,0,0);c.globalAlpha=.6;c.filter='blur(3px)';c.drawImage(A,0,0);c.restore();
  bodyD2({raise:1});
  // head
  c.save();c.translate(0,-30);c.scale(HD,HD);headInner();c.restore();
  // raised arm: elbow out, forearm up, black claw held before the mask, palm toward his face
  const J=DM.suit,JS=DM.suitS;celU([[-146,190],[-176,340],[-176,84]],[44,40,34],J,JS,[-1,0],{b:[-230,60,120,300],edge:.5});
  clawHand(-176,66,0,.82);
  // a few darker wisps in front + dust drifting off the claw
  const B=mkSpr(W,H,()=>{c.save();c.translate(W/2,250*s);c.scale(s,s);auraSmoke(true);_rs=17;for(let i=0;i<60;i++){c.fillStyle=`rgba(10,8,14,${.3+rrnd()*.5})`;c.beginPath();c.arc(-120-rrnd()*120,40+rrnd()*200,1+rrnd()*3,0,7);c.fill()}c.restore()});
  c.save();c.setTransform(1,0,0,1,0,0);c.filter='blur(4px)';c.drawImage(B,0,0);c.restore();
  c.restore()})}
if(typeof drawInner!=='undefined'){drawInner=function(k,W=700,H=1600){return drawInnerSprite(k,W,H)}}
// ===================== Darto rework: grey-white side-swept hair, always-closed smiling eyes, glasses, mustache;
// dark-grey shirt + white tie, black suit jacket to mid-thigh, Tuscan-brown trench coat over the shoulders (left arm out) =====================
const TM={hair:'#c8ccd4',hairS:'rgba(70,76,92,.42)',hairHi:'rgba(255,255,255,.75)',ln:'#4a4e58',skin:'#ddd0c4',skinS:'rgba(100,80,70,.3)',line:'#2a201c',coat:'#7a5a40',coatS:'rgba(40,20,5,.42)',coatD:'#5e4430',jk:'#141317',shirt:'#3a3a40',tie:'#ecebe6'};
function faceT(){const h=[[0,-106],[-52,-100],[-66,-76],[-68,-40],[-68,-4],[-64,30],[-54,58],[-34,84],[-14,98],[0,101]];return smooth(h.concat(h.slice(1,-1).reverse().map(([x,y])=>[-x,y])),true,.38)}
function hairT(){const P=new Path2D();P.moveTo(-66,-10);P.quadraticCurveTo(-84,-60,-70,-116);P.quadraticCurveTo(-36,-152,16,-152);P.quadraticCurveTo(66,-140,84,-92);P.quadraticCurveTo(90,-40,76,12);
 P.lineTo(68,-18);P.quadraticCurveTo(58,-26,48,-28);P.quadraticCurveTo(30,-40,14,-56);P.quadraticCurveTo(-4,-70,-22,-92);P.quadraticCurveTo(-36,-74,-48,-54);P.quadraticCurveTo(-58,-34,-66,-10);P.closePath();
 cel(P,TM.hair,TM.hairS,[1,1],{b:[-86,-154,176,168],edge:.55,lw:2.8,oc:TM.ln});
 c.save();c.clip(P);c.strokeStyle='rgba(70,76,92,.6)';c.lineWidth=2;c.lineCap='round';
 [[-22,-94,10,-110,56,-60],[-16,-96,24,-118,70,-50],[-28,-100,-10,-136,40,-140],[-34,-96,-60,-100,-70,-40],[-10,-92,30,-96,50,-36]].forEach(([a,b,cx,cy,d,e])=>{c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(cx,cy,d,e);c.stroke()});
 [[-20,-100,16,-122,60,-90,8],[-14,-94,26,-104,62,-56,6],[-30,-108,-4,-140,36,-146,5]].forEach(([a,b,cx,cy,d,e,w])=>sliver(a,b,cx,cy,d,e,w,TM.hairHi));c.restore()}
function hairBackT(){const P=new Path2D();P.moveTo(-68,-60);P.quadraticCurveTo(-74,0,-64,30);P.lineTo(64,30);P.quadraticCurveTo(76,0,70,-70);P.closePath();cel(P,TM.hair,TM.hairS,[1,0],{b:[-74,-70,150,100],lw:2.4,oc:TM.ln})}
function headT(o){const sk=TM.skin,ss=TM.skinS,L=TM.line;hairBackT();
 cel(smooth([[-30,40],[30,40],[34,140],[-34,140]]),sk,ss,[0,-1],{b:[-36,30,72,120],edge:0});
 [[-1],[1]].forEach(([k])=>{cel(new Path2D(`M${k*64} -20 C${k*82} -26 ${k*86} 14 ${k*66} 24 Z`),sk,ss,[k,0],{b:[-88,-30,176,56],lw:2.4})});
 const F=faceT();cel(F,sk,ss,[1,0],{b:[-70,-110,140,215],edge:.64,fn:()=>{c.fillStyle='rgba(110,80,70,.2)';c.beginPath();c.ellipse(0,102,56,14,0,0,7);c.fill()}});
 // always-closed eyes: gentle downward-curving lids (curve up when he laughs)
 const happy=o.mouth==='grin'||o.mouth==='smile',sad=o.brow==='sad';
 [[-1],[1]].forEach(([k])=>{const xi=k*12,xo=k*46,ey=-2;c.strokeStyle=L;c.lineCap='round';c.lineWidth=3;c.beginPath();c.moveTo(xi,ey);c.quadraticCurveTo(k*29,ey+(happy?-6:sad?3:-2),xo,ey+(sad?-3:1));c.stroke();
  c.strokeStyle='rgba(90,60,50,.45)';c.lineWidth=1.3;c.beginPath();c.moveTo(xi+k*4,ey+7);c.quadraticCurveTo(k*29,ey+(happy?5:9),xo-k*4,ey+7);c.stroke();
  // straight thin grey brows (inner ends lift when sad / nervous)
  c.strokeStyle='#6a6a72';c.lineWidth=3.4;c.beginPath();c.moveTo(k*10,sad?-28:o.brow==='up'?-30:-22);c.lineTo(k*52,o.brow==='up'?-30:-24);c.stroke()});
 // nose + smile line
 c.strokeStyle='rgba(90,60,50,.7)';c.lineWidth=2.2;c.beginPath();c.moveTo(2,-6);c.quadraticCurveTo(6,16,4,28);c.stroke();c.beginPath();c.moveTo(-4,32);c.quadraticCurveTo(2,35,8,31);c.stroke();
 c.strokeStyle='rgba(100,70,60,.45)';c.lineWidth=1.6;c.beginPath();c.moveTo(40,20);c.quadraticCurveTo(46,34,42,48);c.stroke();
 // mouth under the mustache
 const m=o.mouth||'smile',my=58;c.strokeStyle=L;c.lineWidth=2.2;c.fillStyle='#4a1c1c';
 if(m==='smile'){c.beginPath();c.moveTo(-14,my);c.quadraticCurveTo(0,my+7,14,my-1);c.stroke()}
 else if(m==='grin'){const P=new Path2D();P.moveTo(-18,my-1);P.quadraticCurveTo(0,my+1,18,my-2);P.quadraticCurveTo(10,my+14,0,my+14);P.quadraticCurveTo(-10,my+14,-18,my-1);P.closePath();c.fill(P);c.fillStyle='#f4efe6';c.fillRect(-14,my-1,28,4);c.stroke(P)}
 else if(m==='frown'){c.beginPath();c.moveTo(-13,my+3);c.quadraticCurveTo(0,my-2,13,my+3);c.stroke()}
 else if(m==='wobble'){c.beginPath();c.moveTo(-14,my+1);c.quadraticCurveTo(-7,my-3,0,my+1);c.quadraticCurveTo(7,my+5,14,my);c.stroke()}
 else {c.beginPath();c.moveTo(-12,my);c.lineTo(12,my);c.stroke()}
 // grey mustache
 const M=new Path2D();M.moveTo(-30,52);M.quadraticCurveTo(-22,38,-6,40);M.quadraticCurveTo(0,36,6,40);M.quadraticCurveTo(22,38,30,52);M.quadraticCurveTo(18,50,6,48);M.quadraticCurveTo(0,52,-6,48);M.quadraticCurveTo(-18,50,-30,52);M.closePath();
 cel(M,'#9a9ca4','rgba(40,40,50,.35)',[0,1],{b:[-30,36,60,18],lw:1.8,oc:TM.ln});c.strokeStyle='rgba(60,60,70,.5)';c.lineWidth=1;for(let x=-24;x<=24;x+=5){if(Math.abs(x)<4)continue;c.beginPath();c.moveTo(x,42);c.lineTo(x*1.08,49);c.stroke()}
 if(o.sweat)S(PS('M66 -34 C72 -22 74 -12 66 -8 C58 -12 60 -22 66 -34 Z'),'#bfe4ff',{lw:2});
 c.lineWidth=3;c.strokeStyle=OL;c.stroke(F);hairT();
 // thin-rimmed glasses over the closed eyes
 c.strokeStyle='#2c2a2e';c.lineWidth=2.6;[[-1],[1]].forEach(([k])=>{const G=new Path2D();G.moveTo(k*8,-14);G.lineTo(k*52,-14);G.quadraticCurveTo(k*54,10,k*46,12);G.lineTo(k*14,12);G.quadraticCurveTo(k*6,10,k*8,-14);G.closePath();c.fillStyle='rgba(210,225,245,.1)';c.fill(G);c.stroke(G);
  c.beginPath();c.moveTo(k*52,-12);c.lineTo(k*66,-16);c.stroke();c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=1.4;c.beginPath();c.moveTo(k*18,-10);c.lineTo(k*26,-10);c.stroke();c.strokeStyle='#2c2a2e';c.lineWidth=2.6});
 c.beginPath();c.moveTo(-8,-8);c.quadraticCurveTo(0,-12,8,-8);c.stroke()}
function bodyT2(){const C=TM.coat,CS=TM.coatS,J=TM.jk,JS='rgba(0,0,0,.45)',JH='rgba(150,155,175,.14)';
 // back of the trench coat behind the legs
 cel(smooth([[-200,170],[200,170],[244,1010],[-244,1010]],true,.3),TM.coatD,'rgba(0,0,0,.35)',[0,1],{b:[-250,170,500,840],edge:.6,lw:2.8});
 legs([88,74],'#1c1c22','rgba(0,0,0,.4)','#0e0d10');
 // black suit jacket to mid-thigh over a dark-grey shirt + white tie
 cel(smooth([[-40,100],[40,100],[48,160],[0,330],[-48,160]],true,.4),TM.shirt,'rgba(0,0,0,.35)',[1,0],{b:[-48,100,96,230],lw:2.2});
 [[-1],[1]].forEach(([k])=>cel(PS(`M${k*38} 98 L${k*8} 134 L${k*24} 152 L${k*46} 116 Z`),'#46464e','rgba(0,0,0,.3)',[k,0],{b:[-48,96,96,56],lw:2}));
 cel(PS('M-12 134 L12 134 L8 158 L18 312 L0 334 L-18 312 L-8 158 Z'),TM.tie,'rgba(80,80,100,.3)',[1,0],{b:[-18,132,36,204],lw:2.2});cel(PS('M-14 116 L14 116 L12 136 L-12 136 Z'),'#dcdbd6','rgba(0,0,0,.2)',[1,0],{b:[-14,114,28,24],lw:2});
 const T=smooth([[-40,100],[-104,118],[-164,132],[-180,176],[-172,320],[-144,440],[-150,600],[-154,764],[0,774],[154,764],[150,600],[144,440],[172,320],[180,176],[164,132],[104,118],[40,100],[44,150],[0,330],[-44,150]],true,.42);
 cel(T,J,JS,[1,0],{b:[-182,96,364,680],edge:.53,hi:JH});
 [[-1],[1]].forEach(([k])=>{const L=new Path2D();L.moveTo(k*40,100);L.lineTo(k*84,118);L.lineTo(k*78,150);L.lineTo(k*100,160);L.lineTo(k*72,240);L.lineTo(k*4,330);L.lineTo(k*44,150);L.closePath();cel(L,'#1c1b20','rgba(0,0,0,.4)',[k,0],{b:[-100,98,200,234],lw:2.2,hi:'rgba(170,175,200,.1)'})});
 c.strokeStyle='rgba(0,0,0,.6)';c.lineWidth=2;c.beginPath();c.moveTo(0,330);c.lineTo(0,770);c.stroke();[380,460,540,620].forEach(y=>S(pR(-26,y-6,16,12,3),'#d8d8dc',{lw:1.4}));
 S(PS('M60 580 L130 574 L130 600 L62 606 Z'),'#1c1b20',{lw:2});
 // trench coat over the shoulders: viewer-left side hides the arm entirely
 const coatSide=k=>{const P=smooth([[k*44,100],[k*150,126],[k*214,160],[k*238,220],[k*238,600],[k*252,1004],[k*130,1014],[k*112,700],[k*106,330],[k*96,200],[k*70,150]],true,.38);
  cel(P,C,CS,[k,0],{b:[-260,96,520,920],edge:.55,hi:'rgba(255,230,200,.12)',lw:2.8});
  c.strokeStyle='rgba(40,20,5,.4)';c.lineWidth=2.2;[[180,400,196,980],[214,300,226,990]].forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(k*a,b);c.quadraticCurveTo(k*(a+d)/2+k*6,(b+e)/2,k*d,e);c.stroke()});
  c.strokeStyle='rgba(40,20,5,.55)';c.lineWidth=2.4;c.beginPath();c.moveTo(k*128,1000);c.lineTo(k*248,992);c.stroke();
  const L=new Path2D();L.moveTo(k*44,98);L.lineTo(k*128,124);L.lineTo(k*120,168);L.lineTo(k*156,186);L.lineTo(k*118,300);L.lineTo(k*104,330);L.lineTo(k*80,170);L.closePath();cel(L,'#86644a','rgba(40,20,5,.4)',[k,0],{b:[-160,96,320,236],lw:2.4});
  const SC=smooth([[k*60,96],[k*150,122],[k*218,158],[k*244,212],[k*200,196],[k*130,150]],true,.4);cel(SC,'#84624a',CS,[k,-1],{b:[-250,90,500,124],lw:2.4});
  S(PS(`M${k*150} 128 L${k*214} 150 L${k*210} 166 L${k*146} 144 Z`),'#6a4c36',{lw:1.8});S(pE(k*200,154,5,5),'#c8b89a',{lw:1});return P};
 coatSide(-1);
 // viewer-right: his left arm comes out through the coat's front opening (black sleeve, white cuff, black glove)
 const PR=coatSide(1);c.save();const cl=new Path2D();cl.rect(-400,-400,800,1800);cl.addPath(PR);c.clip(cl,'evenodd');
 celU([[170,300],[136,450],[100,580]],[44,40,36],J,JS,[1,0],{b:[60,290,130,310],edge:.5});
 c.strokeStyle='#ecebe6';c.lineWidth=6;c.beginPath();c.moveTo(82,572);c.lineTo(118,584);c.stroke();c.restore();
 hand(98,592,.12,1.02,'#18161a',false)}
{const _dcT=drawChar;drawChar=function(who,ex={},x=350,y=210,s=1){if(who!=='t')return _dcT(who,ex,x,y,s);
 c.save();c.translate(x,y);c.scale(s,s);bodyT2();c.save();c.translate(0,-30);c.scale(HD,HD);headT(ex);c.restore();c.restore()}}

// ===== RPG cast: Patcheson (Patch), Baldric (Buzz), Whisperwyn (Whisper) =====
// Male heads use a seinen-ish male eye model. Expression flags shared by all three:
//   o.dark  -> "serious": upper half of the face in shadow, eyes glint through
//   o.hp=50 -> hurt (bruise, small cut, sweat)      o.hp=25 -> critical (blood from the brow, bruises, split lip)
function faceY(h){return smooth(h.concat(h.slice(1,-1).reverse().map(([x,y])=>[-x,y])),true,.4)}
const FACE_PS=[[0,-106],[-50,-100],[-64,-76],[-66,-40],[-66,-6],[-61,26],[-50,54],[-32,80],[-13,96],[0,100]];
const FACE_BD=[[0,-106],[-56,-100],[-72,-76],[-74,-40],[-74,-4],[-72,30],[-64,60],[-42,86],[-18,100],[0,103]];
function eyesY(o,P){[[-1],[1]].forEach(([k])=>{const ey=-4,xi=k*12,xo=k*46,xm=k*29;c.save();
  const shut=o.eyes==='closed'||(o.wince&&k===1);const top=o.eyes==='narrow'?3.6:o.eyes==='wide'?11:o.eyes==='half'?4.5:7;
  if(!shut){const E=new Path2D();E.moveTo(xi,ey+1);E.quadraticCurveTo(xm-k*4,ey-top*1.35,xo,ey-top*.6);E.lineTo(xo+k*3,ey-top*.3);E.quadraticCurveTo(xm+k*2,ey+7.5,xi,ey+1);
   c.fillStyle='#f6f1e8';c.fill(E);c.save();c.clip(E);const ix=xm-k*1+(o.lx||0),ir=o.eyes==='wide'?5.4:7.6;
   c.fillStyle=P.iris;c.beginPath();c.arc(ix,ey+1,ir,0,7);c.fill();c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.arc(ix,ey-2,ir,Math.PI,0);c.fill();c.fillStyle='#0c0806';c.beginPath();c.arc(ix,ey+1,ir*.45,0,7);c.fill();
   c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.arc(ix-2.4,ey-1.6,1.8,0,7);c.fill();c.restore();
   c.strokeStyle=P.line;c.lineCap='round';c.lineJoin='round';c.lineWidth=3.8;c.beginPath();c.moveTo(xi-k*2,ey+2);c.quadraticCurveTo(xm-k*4,ey-top*1.35,xo,ey-top*.6);c.lineTo(xo+k*5,ey-top*.4-2);c.stroke();
   c.lineWidth=1.4;c.beginPath();c.moveTo(xi+k*8,ey+5.5);c.quadraticCurveTo(xm+k*2,ey+8,xo,ey+2);c.stroke();
   c.strokeStyle='rgba(90,50,45,.45)';c.lineWidth=1.3;c.beginPath();c.moveTo(xi+k*5,ey-top-4);c.quadraticCurveTo(xm-k*3,ey-top*1.35-6,xo-k*1,ey-top*.6-3);c.stroke()}
  else{c.strokeStyle=P.line;c.lineWidth=3.4;c.lineCap='round';c.beginPath();c.moveTo(xi,ey+1);c.quadraticCurveTo(xm,o.wince?ey-3:ey+5,xo+k*3,ey+1);c.stroke();if(o.wince){c.beginPath();c.moveTo(xi+k*2,ey+6);c.lineTo(xo,ey+4);c.lineWidth=1.6;c.stroke()}}
  // thick brows
  const ang=o.brow==='angry'?7:o.brow==='sad'?-7:o.brow==='up'?-3:2,raise=o.brow==='up'||o.eyes==='wide'?-6:0;
  const B=new Path2D();B.moveTo(k*8,-24+ang+raise);B.lineTo(k*10,-31+ang+raise);B.quadraticCurveTo(k*30,-38+raise,k*56,-32+raise);B.lineTo(k*54,-27+raise);B.quadraticCurveTo(k*30,-31+raise,k*8,-24+ang+raise);B.closePath();c.fillStyle=P.brow;c.fill(B);c.restore()});
 if(o.brow==='angry'){c.strokeStyle='rgba(100,50,40,.5)';c.lineWidth=1.5;[[-3,-30,-2,-18],[3,-30,2,-18]].forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke()})}}
function mouthY(o,P){const m=o.mouth||'neutral',my=56;c.save();c.strokeStyle=P.line;c.lineCap='round';c.lineJoin='round';c.lineWidth=2.6;
 const open=(w,h,teeth)=>{const Q=new Path2D();Q.moveTo(-w,my-2);Q.quadraticCurveTo(0,my-5,w,my-2);Q.quadraticCurveTo(w*.6,my+h,0,my+h);Q.quadraticCurveTo(-w*.6,my+h,-w,my-2);Q.closePath();c.fillStyle='#3a1414';c.fill(Q);if(teeth){c.save();c.clip(Q);c.fillStyle='#f4efe6';c.fillRect(-w,my-6,2*w,8);if(teeth>1)c.fillRect(-w,my+h-6,2*w,8);c.restore()}c.stroke(Q)};
 if(m==='neutral'){c.beginPath();c.moveTo(-15,my);c.quadraticCurveTo(0,my+2,15,my);c.stroke()}
 else if(m==='smile'){c.beginPath();c.moveTo(-17,my-2);c.quadraticCurveTo(0,my+6,17,my-3);c.stroke()}
 else if(m==='smirk'){c.beginPath();c.moveTo(-15,my+1);c.quadraticCurveTo(2,my+3,19,my-7);c.stroke()}
 else if(m==='frown'){c.beginPath();c.moveTo(-15,my+3);c.quadraticCurveTo(0,my-3,15,my+3);c.stroke()}
 else if(m==='grin')open(20,14,1);else if(m==='shout')open(17,20,2);else if(m==='pant')open(11,10,0);
 else if(m==='teeth'){const Q=new Path2D();Q.moveTo(-19,my-3);Q.quadraticCurveTo(0,my-6,19,my-3);Q.lineTo(16,my+6);Q.quadraticCurveTo(0,my+9,-16,my+6);Q.closePath();c.fillStyle='#f4efe6';c.fill(Q);c.lineWidth=1;c.strokeStyle='rgba(110,100,95,.7)';for(let i=-12;i<=12;i+=6){c.beginPath();c.moveTo(i,my-4);c.lineTo(i,my+8);c.stroke()}c.beginPath();c.moveTo(-17,my+2);c.lineTo(17,my+2);c.stroke();c.lineWidth=2.6;c.strokeStyle=P.line;c.stroke(Q)}
 c.restore()}
// ---- shared overlays (work on any face path, drawn in head coordinates) ----
function seriousShade(F,eyes){c.save();c.clip(F);const g=c.createLinearGradient(0,-110,0,30);g.addColorStop(0,'rgba(12,8,22,.9)');g.addColorStop(.72,'rgba(12,8,22,.8)');g.addColorStop(1,'rgba(12,8,22,0)');c.fillStyle=g;c.fillRect(-100,-120,200,150);c.restore();
 (eyes||[[-29,-3],[29,-3]]).forEach(([x,y])=>{c.save();c.shadowColor='rgba(255,250,235,.9)';c.shadowBlur=8;c.fillStyle='rgba(255,252,240,.95)';c.beginPath();c.ellipse(x,y,5,1.8,0,0,7);c.fill();c.restore()})}
function hurtMarks(F,hp,side=1){_rs=hp*7+3;c.save();c.clip(F);
 // bruise + scrape on the cheek
 c.fillStyle='rgba(110,60,120,.22)';c.beginPath();c.ellipse(side*40,30,18,12,-.3,0,7);c.fill();
 c.strokeStyle='rgba(170,30,30,.85)';c.lineWidth=1.8;c.lineCap='round';[[side*30,22,side*50,14],[side*32,28,side*48,22]].forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke()});
 for(let i=0;i<10;i++){c.fillStyle='rgba(70,50,40,.35)';c.beginPath();c.arc((rrnd()-.5)*90,20+rrnd()*70,1+rrnd()*1.6,0,7);c.fill()}
 if(hp<=25){// blood from under the hairline across the brow and down the face, second bruise, split lip
  c.fillStyle='rgba(110,60,120,.28)';c.beginPath();c.ellipse(-side*42,26,16,11,.3,0,7);c.fill();
  const B=new Path2D();B.moveTo(-side*10,-110);B.bezierCurveTo(-side*14,-70,-side*8,-50,-side*16,-20);B.bezierCurveTo(-side*22,10,-side*20,30,-side*26,58);B.lineTo(-side*22,60);B.bezierCurveTo(-side*16,30,-side*14,10,-side*10,-18);B.bezierCurveTo(-side*4,-50,-side*6,-70,-side*2,-110);B.closePath();
  c.fillStyle='rgba(150,14,18,.9)';c.fill(B);c.fillStyle='rgba(150,14,18,.9)';c.beginPath();c.arc(-side*24,62,3.4,0,7);c.fill();
  c.strokeStyle='rgba(150,14,18,.9)';c.lineWidth=2.2;c.beginPath();c.moveTo(side*10,58);c.quadraticCurveTo(side*12,70,side*9,82);c.stroke()}
 c.restore();
 // sweat drop
 S(PS(`M${side*-62} -40 C${side*-56} -28 ${side*-54} -18 ${side*-62} -14 C${side*-70} -18 ${side*-68} -28 ${side*-62} -40 Z`),'#bfe4ff',{lw:1.8});if(hp<=25)S(PS(`M${side*66} -10 C${side*72} 2 ${side*74} 12 ${side*66} 16 C${side*58} 12 ${side*60} 2 ${side*66} -10 Z`),'#bfe4ff',{lw:1.8})}
function headY(o,P){const sk=P.skin,ss=P.skinS;if(P.back)P.back(o);
 cel(smooth([[-P.neck,40],[P.neck,40],[P.neck+4,140],[-P.neck-4,140]]),sk,ss,[0,-1],{b:[-60,30,120,120],edge:0});
 c.fillStyle='rgba(110,70,60,.3)';c.beginPath();c.moveTo(-P.neck,72);c.quadraticCurveTo(0,96,P.neck,72);c.lineTo(P.neck+2,86);c.quadraticCurveTo(0,108,-P.neck-2,86);c.fill();
 [[-1],[1]].forEach(([k])=>{cel(new Path2D(`M${k*(P.ear)} -20 C${k*(P.ear+18)} -26 ${k*(P.ear+22)} 12 ${k*(P.ear+2)} 22 Z`),sk,ss,[k,0],{b:[-100,-30,200,56],lw:2.4})});
 const F=faceY(P.face);cel(F,sk,ss,[1,0],{b:[-76,-110,152,215],edge:.64,fn:()=>{c.fillStyle='rgba(110,70,60,.2)';c.beginPath();c.ellipse(0,102,56,14,0,0,7);c.fill()}});
 eyesY(o,P);c.strokeStyle='rgba(90,55,45,.7)';c.lineWidth=2.2;c.lineCap='round';c.beginPath();c.moveTo(-3,-8);c.quadraticCurveTo(-8,14,-8,26);c.stroke();c.beginPath();c.moveTo(-7,31);c.quadraticCurveTo(0,35,7,31);c.stroke();
 mouthY(o,P);if(P.face2)P.face2(o);if(o.blush){c.fillStyle='rgba(230,90,100,.3)';[[-1],[1]].forEach(([k])=>{c.beginPath();c.ellipse(k*40,22,14,7,0,0,7);c.fill()});c.strokeStyle='rgba(200,60,70,.5)';c.lineWidth=1.2;[[-1],[1]].forEach(([k])=>{for(let i=0;i<3;i++){c.beginPath();c.moveTo(k*(32+i*7),18);c.lineTo(k*(28+i*7),26);c.stroke()}})}
 if(o.sweat&&!o.hp)S(PS('M-64 -40 C-58 -28 -56 -18 -64 -14 C-72 -18 -70 -28 -64 -40 Z'),'#bfe4ff',{lw:1.8});
 if(o.hp)hurtMarks(F,o.hp,1);if(o.dark)seriousShade(F);
 c.lineWidth=3;c.strokeStyle=OL;c.stroke(F);if(P.front)P.front(o)}
// ===================== PATCHESON =====================
const PSP={skin:'#f2d4bc',skinS:'rgba(150,85,60,.3)',iris:'#2a9a90',line:'#2a1814',brow:'#5a2a6a',face:FACE_PS,neck:28,ear:62,
 back:()=>{const P=new Path2D('M-76 -60 Q-92 0 -70 40 L70 40 Q92 0 76 -60 Z');cel(P,'#5a2a7a','rgba(0,0,0,.4)',[1,0],{b:[-92,-60,184,100],lw:2.4})},
 face2:()=>{c.fillStyle='#c8243a';c.beginPath();c.moveTo(-38,18);c.lineTo(-33,26);c.lineTo(-38,34);c.lineTo(-43,26);c.closePath();c.fill()},
 front:o=>{// two-tone swoop (image-2 style): purple sweep flipping out on the left, orange section on the right
  const D=new Path2D();D.moveTo(22,-132);D.quadraticCurveTo(-40,-146,-78,-110);D.quadraticCurveTo(-98,-90,-104,-70);D.quadraticCurveTo(-118,-62,-128,-72);D.quadraticCurveTo(-120,-44,-96,-44);D.quadraticCurveTo(-82,-40,-70,-26);
  D.lineTo(-58,-40);D.lineTo(-46,-14);D.lineTo(-34,-46);D.lineTo(-18,-22);D.lineTo(-8,-56);D.lineTo(6,-34);D.lineTo(14,-74);D.closePath();
  cel(D,'#7a42a8','rgba(30,0,50,.45)',[1,1],{b:[-130,-150,160,140],edge:.55,lw:3,oc:'#2a0c40'});
  c.save();c.clip(D);[[10,-120,-40,-124,-90,-84,7],[6,-108,-30,-106,-60,-60,6],[0,-96,-20,-86,-36,-50,5],[14,-130,-50,-138,-110,-70,4]].forEach(([a,b,cx,cy,d,e,w])=>sliver(a,b,cx,cy,d,e,w,'rgba(200,160,255,.6)'));c.restore();
  const L=new Path2D();L.moveTo(18,-132);L.quadraticCurveTo(70,-130,86,-96);L.quadraticCurveTo(94,-60,84,-14);L.lineTo(74,-34);L.lineTo(66,-6);L.lineTo(58,-46);L.quadraticCurveTo(44,-64,28,-66);L.lineTo(14,-74);L.closePath();
  cel(L,'#e8782a','rgba(110,30,0,.42)',[1,1],{b:[10,-134,86,130],edge:.6,lw:3,oc:'#6a2a08'});c.save();c.clip(L);[[26,-124,60,-110,80,-60,6],[24,-112,50,-96,64,-50,4]].forEach(([a,b,cx,cy,d,e,w])=>sliver(a,b,cx,cy,d,e,w,'rgba(255,220,170,.7)'));c.restore();
  // spiked gold crown, red centre gem
  if(!window.NOCROWN){c.save();c.translate(-6,-150);c.rotate(-.06);const CR=new Path2D();CR.moveTo(-62,24);CR.lineTo(-70,-30);CR.lineTo(-44,0);CR.lineTo(-26,-44);CR.lineTo(-10,-4);CR.lineTo(0,-60);CR.lineTo(10,-4);CR.lineTo(26,-44);CR.lineTo(44,0);CR.lineTo(70,-30);CR.lineTo(62,24);CR.quadraticCurveTo(0,34,-62,24);CR.closePath();
  cel(CR,'#e0b040','rgba(110,60,0,.45)',[1,0],{b:[-70,-60,140,94],edge:.6,hi:'rgba(255,250,200,.5)',lw:2.4,oc:'#5a3a08'});c.strokeStyle='#8a5a10';c.lineWidth=2;c.beginPath();c.moveTo(-62,12);c.quadraticCurveTo(0,22,62,12);c.stroke();
  S(PS('M0 -2 L10 12 L0 26 L-10 12 Z'),'#c8243a',{lw:1.8});[[-36,14],[36,14]].forEach(([x,y])=>S(pE(x,y,5,5),'#c8243a',{lw:1.2}));[[-70,-30],[-26,-44],[0,-60],[26,-44],[70,-30]].forEach(([x,y])=>S(pE(x,y,4,4),'#f4e8b0',{lw:1}));c.restore()}}};
function ARMS_PS(){const NV='#1c2448',NVS='rgba(0,0,15,.45)';celU([[-140,150],[-160,350],[-150,506]],[46,40,34],NV,NVS,[-1,0],{b:[-200,140,80,380]});celU([[140,150],[170,340],[122,424]],[46,40,34],NV,NVS,[1,0],{b:[100,140,90,300]})}
function bodyPS(){const CR='#8c1a2c',CRS='rgba(40,0,10,.45)',NV='#1c2448',NVS='rgba(0,0,15,.45)',FUR='#e4ded2',FURS='rgba(90,80,70,.35)',GD='#e0b040';
 // cloak back
 cel(smooth([[-190,150],[190,150],[250,1230],[-250,1230]],true,.3),'#6c1222','rgba(0,0,0,.4)',[0,1],{b:[-250,150,500,1080],edge:.6,lw:2.8});
 // navy tights, black knee boots
 legs([70,58],'#1c2240','rgba(0,0,10,.4)','#121014');c.save();c.beginPath();c.rect(-300,850,600,500);c.clip();legs([70,58],'#16141a','rgba(255,255,255,.06)','#121014');c.restore();
 [[-1],[1]].forEach(([k])=>{S(PS(`M${k*36} 846 L${k*112} 846 L${k*114} 876 L${k*34} 876 Z`),'#24222a',{lw:2})});
 // arms in striped navy sleeves (behind the cloak front)
 // striped navy doublet, gold buttons
 const T=smooth([[-36,100],[-110,118],[-150,140],[-156,300],[-130,430],[-136,640],[0,650],[136,640],[130,430],[156,300],[150,140],[110,118],[36,100]],true,.4);
 cel(T,NV,NVS,[1,0],{b:[-156,100,312,550],edge:.55,hi:'rgba(140,160,255,.12)',fn:()=>{c.strokeStyle='rgba(170,180,230,.22)';c.lineWidth=2;for(let x=-150;x<=150;x+=16){c.beginPath();c.moveTo(x,100);c.lineTo(x,650);c.stroke()}}});
 [180,250,320,390,460,530].forEach(y=>{S(pE(0,y,7,7),GD,{lw:1.6})});S(pR(-134,560,268,22,4),'#121016',{lw:2});S(pR(-16,556,32,30,4),GD,{lw:1.8});
 // full arms first (upper arms end up under the cloak)
 ARMS_PS();
 // crimson cloak over the shoulders with thick fur trim (diamond pattern + dark vines)
 [[-1],[1]].forEach(([k])=>{const P=smooth([[k*44,100],[k*150,120],[k*214,160],[k*232,240],[k*246,700],[k*262,1226],[k*150,1236],[k*140,700],[k*130,300],[k*96,170],[k*70,130]],true,.38);
  cel(P,CR,CRS,[k,0],{b:[-270,96,540,1140],edge:.55,hi:'rgba(255,160,170,.14)',lw:2.8});
  c.strokeStyle='rgba(40,0,10,.35)';c.lineWidth=2.2;[[190,400,206,1200],[220,300,236,1210]].forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(k*a,b);c.quadraticCurveTo(k*(a+d)/2+k*6,(b+e)/2,k*d,e);c.stroke()});
  // fur band down the front edge and along the hem
  const FB=new Path2D();FB.moveTo(k*66,124);FB.quadraticCurveTo(k*108,170,k*124,300);FB.lineTo(k*136,700);FB.lineTo(k*146,1232);FB.lineTo(k*186,1232);FB.lineTo(k*176,700);FB.lineTo(k*166,300);FB.quadraticCurveTo(k*148,160,k*96,114);FB.closePath();
  const HB=new Path2D();HB.moveTo(k*146,1196);HB.lineTo(k*262,1188);HB.lineTo(k*264,1232);HB.lineTo(k*146,1240);HB.closePath();
  [FB,HB].forEach(Q=>{cel(Q,FUR,FURS,[k,0],{b:[-270,110,540,1130],lw:2.2});c.save();c.clip(Q);c.strokeStyle='rgba(120,110,100,.45)';c.lineWidth=1.2;for(let i=-60;i<60;i++){c.beginPath();c.moveTo(i*22,0);c.lineTo(i*22+1400,1400);c.stroke();c.beginPath();c.moveTo(i*22,0);c.lineTo(i*22-1400,1400);c.stroke()}
   c.strokeStyle='rgba(60,40,50,.6)';c.lineWidth=2;for(let y=150;y<1240;y+=70){c.beginPath();c.moveTo(k*150,y);c.bezierCurveTo(k*134,y+16,k*164,y+30,k*150,y+46);c.stroke();c.beginPath();c.arc(k*156,y+20,5,0,5);c.stroke()}c.restore()})});
 // big fur collar over the shoulders
 const FC=new Path2D();FC.moveTo(-170,150);FC.quadraticCurveTo(-120,90,-40,96);FC.quadraticCurveTo(0,120,40,96);FC.quadraticCurveTo(120,90,170,150);FC.quadraticCurveTo(110,170,60,150);FC.quadraticCurveTo(0,176,-60,150);FC.quadraticCurveTo(-110,170,-170,150);FC.closePath();
 cel(FC,FUR,FURS,[0,1],{b:[-170,90,340,86],lw:2.4});c.save();c.clip(FC);c.strokeStyle='rgba(120,110,100,.45)';c.lineWidth=1.2;for(let i=-40;i<40;i++){c.beginPath();c.moveTo(i*20,60);c.lineTo(i*20+200,260);c.stroke();c.beginPath();c.moveTo(i*20,60);c.lineTo(i*20-200,260);c.stroke()}c.restore();
 // forearms come forward from under the cloak, close to the body
 {const cut=new Path2D();cut.moveTo(-400,1000);cut.lineTo(-400,420);cut.lineTo(-200,420);cut.quadraticCurveTo(-150,300,-110,300);cut.lineTo(110,300);cut.quadraticCurveTo(150,300,200,420);cut.lineTo(400,420);cut.lineTo(400,1000);cut.closePath();
  c.save();c.clip(cut);ARMS_PS();c.restore();
  // the cloak's edge folding over the elbows
  [[-1],[1]].forEach(([k])=>{c.strokeStyle='#5a0e1c';c.lineWidth=5;c.beginPath();c.moveTo(k*120,300);c.quadraticCurveTo(k*156,308,k*196,412);c.stroke();c.strokeStyle='rgba(255,160,170,.25)';c.lineWidth=2;c.beginPath();c.moveTo(k*118,296);c.quadraticCurveTo(k*154,304,k*192,404);c.stroke()})}
 [[-160,496,-140,518],[120,410,112,436]].forEach(([a,b,d,e])=>{c.strokeStyle='#f6f2e8';c.lineWidth=7;c.beginPath();c.moveTo(a-14,b);c.lineTo(d+14,e);c.stroke()});
 // hand on the hip (viewer right)
 hand(118,420,2.2,1.05,'#f2d4bc',true);
 // golden scepter: winged blue-eye orb (viewer left)
 c.save();c.translate(-160,0);S(pR(-6,140,12,1100,4),GD,{lw:2,sh:[-6,140,4,1100],hi:.4,dk:.3});[300,700,1000].forEach(y=>S(pR(-10,y,20,12,3),'#b88a20',{lw:1.4}));
 [[-1],[1]].forEach(([k])=>{const W=new Path2D();W.moveTo(0,110);W.quadraticCurveTo(k*40,60,k*74,70);W.quadraticCurveTo(k*60,84,k*66,96);W.quadraticCurveTo(k*48,100,k*54,114);W.quadraticCurveTo(k*30,116,0,126);W.closePath();cel(W,GD,'rgba(110,60,0,.4)',[k,0],{b:[-74,60,148,66],lw:2,hi:'rgba(255,250,200,.4)'})});
 S(pE(0,110,24,24),GD,{lw:2.2});S(pE(0,110,17,17),'#3aa0e8',{lw:1.6,sh:[-17,93,6,34],hi:.4,dk:.3});S(pE(0,110,7,7),'#0c1a30',{lw:1});c.fillStyle='rgba(255,255,255,.8)';c.beginPath();c.arc(-5,104,3,0,7);c.fill();c.restore();
 hand(-150,516,.1,1.08,'#f2d4bc',true)}
function collarPS(){// white pleated standing collar with gold clasp
 const R=new Path2D();R.moveTo(-46,112);R.quadraticCurveTo(-50,90,-40,76);R.quadraticCurveTo(0,86,40,76);R.quadraticCurveTo(50,90,46,112);for(let x=46;x>-46;x-=8)R.lineTo(x-4,(x/8)%2?122:110);R.closePath();
 cel(R,'#f6f2e8','rgba(110,100,90,.3)',[1,0],{b:[-50,74,100,50],lw:2});c.strokeStyle='rgba(120,110,100,.5)';c.lineWidth=1;for(let x=-40;x<=40;x+=8){c.beginPath();c.moveTo(x,84);c.lineTo(x*1.06,114);c.stroke()}S(pE(0,112,6,6),'#e0b040',{lw:1.4})}
// ===================== BALDRIC =====================
const BDP={skin:'#e6c4a2',skinS:'rgba(140,80,50,.32)',iris:'#e8a020',line:'#1e140e',brow:'#17202a',face:FACE_BD,neck:40,ear:70,
 back:()=>{const P=new Path2D('M-80 -70 Q-90 0 -74 34 L74 34 Q90 0 80 -70 Z');cel(P,'#17222e','rgba(0,0,0,.4)',[1,0],{b:[-90,-70,180,104],lw:2.4})},
 face2:()=>{c.strokeStyle='rgba(140,62,52,.8)';c.lineWidth=2.4;c.beginPath();c.moveTo(48,-46);c.lineTo(36,-16);c.stroke()},
 front:()=>{// short swept-back crop, shaved sides, two upright "antenna" spikes
  const P=new Path2D();P.moveTo(-74,-46);P.quadraticCurveTo(-84,-110,-40,-140);P.quadraticCurveTo(10,-160,56,-138);P.quadraticCurveTo(88,-112,76,-46);P.lineTo(64,-70);P.lineTo(52,-58);P.lineTo(40,-80);P.lineTo(20,-70);P.lineTo(6,-86);P.lineTo(-12,-72);P.lineTo(-28,-86);P.lineTo(-44,-70);P.lineTo(-58,-78);P.closePath();
  cel(P,'#1e2c3a','rgba(0,0,0,.45)',[1,1],{b:[-84,-160,170,120],edge:.55,lw:3,oc:'#0a0f16'});c.save();c.clip(P);[[-40,-80,-30,-120,-10,-150,6],[0,-86,10,-124,30,-150,6],[30,-80,44,-112,60,-134,5]].forEach(([a,b,cx,cy,d,e,w])=>sliver(a,b,cx,cy,d,e,w,'rgba(150,200,220,.5)'));c.restore();
  [[-1],[1]].forEach(([k])=>{const p=sliver(k*14,-146,k*24,-190,k*36,-226,16);c.fillStyle='#1e2c3a';c.fill(p);c.strokeStyle='#0a0f16';c.lineWidth=2.4;c.stroke(p);S(pE(k*36,-226,6,6),'#e8862a',{lw:1.4})});
  [[-1],[1]].forEach(([k])=>{c.fillStyle='rgba(30,44,58,.55)';c.beginPath();c.moveTo(k*70,-46);c.quadraticCurveTo(k*76,-20,k*72,0);c.lineTo(k*66,-4);c.quadraticCurveTo(k*68,-24,k*62,-44);c.closePath();c.fill()})}};
function bodyBD(){const A='#3a9ab8',AS='rgba(0,30,50,.45)',AH='rgba(220,250,255,.35)',PD='#1f3d55',PDS='rgba(0,0,15,.45)',GD='#e8a030',MAIL='#4a5058',BR='#7a4a24';
 const mail=(Q)=>{c.save();c.clip(Q);c.strokeStyle='rgba(200,210,225,.35)';c.lineWidth=1.1;for(let y=-200;y<1400;y+=8)for(let x=-400;x<400;x+=10){c.beginPath();c.arc(x+(y%16?5:0),y,3.4,0,Math.PI);c.stroke()}c.restore()};
 const plate=(Q,bb,dir=[1,0])=>cel(Q,A,AS,dir,{b:bb,edge:.55,hi:AH,lw:2.8});
 const rivets=(pts)=>pts.forEach(([x,y])=>{S(pE(x,y,3.6,3.6),'#8ad0e4',{lw:1})});
 // thick padded legs
 [[-1],[1]].forEach(([k])=>{const L=smooth([[k*10,620],[k*150,620],[k*156,800],[k*128,1000],[k*120,1230],[k*40,1236],[k*30,1000],[k*24,800]],true,.4);cel(L,PD,PDS,[k,0],{b:[-160,620,320,620],edge:.55,lw:2.8})});
 // greaves, pointed knee cops, sabatons
 [[-1],[1]].forEach(([k])=>{plate(smooth([[k*40,960],[k*128,956],[k*122,1100],[k*110,1230],[k*50,1236],[k*44,1100]],true,.35),[-140,950,280,290],[k,0]);
  c.strokeStyle='rgba(0,40,60,.45)';c.lineWidth=1.6;for(let i=0;i<6;i++){c.beginPath();c.moveTo(k*(70+i*6),1020);c.quadraticCurveTo(k*(84+i*4),1110,k*(76+i*4),1200);c.stroke()}
  plate(PS(`M${k*36} 900 L${k*84} 852 L${k*136} 900 L${k*126} 972 L${k*84} 990 L${k*44} 972 Z`),[-140,850,280,140],[k,0]);c.strokeStyle='rgba(0,40,60,.5)';c.lineWidth=2;c.beginPath();c.moveTo(k*84,856);c.lineTo(k*84,986);c.stroke();
  plate(smooth([[k*36,1230],[k*124,1224],[k*150,1290],[k*140,1320],[k*30,1320],[k*26,1280]],true,.3),[-160,1220,320,100],[k,0])});
 // chainmail waist + skirt
 const MW=new Path2D('M-126 500 L126 500 L136 720 L-136 720 Z');cel(MW,MAIL,'rgba(0,0,0,.4)',[1,0],{b:[-136,500,272,220],lw:2.4});mail(MW);
 // brown belt
 S(pR(-140,560,280,30,6),BR,{lw:2.4,sh:[-140,560,280,8],hi:.3,dk:.3});S(pR(-18,554,36,42,4),'#c8ccd4',{lw:2});S(pR(-10,562,20,26,3),BR,{lw:1.4});c.fillStyle='#2a1a0c';for(let x=-120;x<=120;x+=30){if(Math.abs(x)<30)continue;c.beginPath();c.arc(x,575,2.4,0,7);c.fill()}
 // tassets: layered hip plates + centre plate
 [[-1],[1]].forEach(([k])=>[0,1,2].forEach(i=>{plate(PS(`M${k*(56+i*6)} ${600+i*44} L${k*(170+i*6)} ${596+i*44} L${k*(178+i*4)} ${650+i*44} L${k*(64+i*6)} ${660+i*44} Z`),[-190,590,380,170],[k,0]);rivets([[k*(80+i*6),616+i*44],[k*(160+i*5),612+i*44]])}));
 plate(PS('M-60 600 L60 600 L54 660 L0 700 L-54 660 Z'),[-60,600,120,100]);c.strokeStyle='rgba(0,40,60,.5)';c.lineWidth=2;c.beginPath();c.moveTo(0,604);c.lineTo(0,696);c.stroke();
 // chainmail upper arms (behind the plates)
 [[-1],[1]].forEach(([k])=>{const U=pCap(k*190,180,k*232,400,48,44);cel(U,MAIL,'rgba(0,0,0,.4)',[k,0],{b:[-290,130,580,320],lw:2.6});mail(U)});
 // massive rounded breastplate: riveted X straps + gauge at the crossing
 const BP=new Path2D();BP.moveTo(-90,104);BP.quadraticCurveTo(-176,130,-180,250);BP.quadraticCurveTo(-176,420,0,540);BP.quadraticCurveTo(176,420,180,250);BP.quadraticCurveTo(176,130,90,104);BP.quadraticCurveTo(0,124,-90,104);BP.closePath();
 plate(BP,[-180,100,360,440]);c.save();c.clip(BP);[[-170,140,170,500],[170,140,-170,500]].forEach(([a,b,d,e])=>{c.strokeStyle='#6ac0da';c.lineWidth=24;c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke();c.strokeStyle='rgba(0,40,60,.5)';c.lineWidth=2;c.beginPath();c.moveTo(a,b-12);c.lineTo(d,e-12);c.stroke();c.beginPath();c.moveTo(a,b+12);c.lineTo(d,e+12);c.stroke();
  for(let t=.08;t<.95;t+=.11)S(pE(a+(d-a)*t,b+(e-b)*t,3.8,3.8),'#a8e0f0',{lw:1})});
 c.strokeStyle='rgba(0,40,60,.4)';c.lineWidth=2;c.beginPath();c.moveTo(0,120);c.lineTo(0,530);c.stroke();c.restore();
 S(pE(0,320,30,30),'#e8ecef',{lw:2.4});c.strokeStyle=GD;c.lineWidth=4;c.beginPath();c.arc(0,320,30,0,7);c.stroke();c.strokeStyle='#c8243a';c.lineWidth=2.6;c.beginPath();c.moveTo(0,320);c.lineTo(16,306);c.stroke();c.strokeStyle='#30343c';c.lineWidth=1.4;for(let i=0;i<7;i++){const a=Math.PI*(.9+i*.2);c.beginPath();c.moveTo(Math.cos(a)*24,320+Math.sin(a)*24);c.lineTo(Math.cos(a)*19,320+Math.sin(a)*19);c.stroke()}
 S(PS('M-2 356 L12 356 L4 380 L14 380 L-8 414 L-2 388 L-12 388 Z'),GD,{lw:1.6});
 // gorget
 plate(PS('M-70 92 L70 92 L92 130 L-92 130 Z'),[-92,90,184,40]);
 // huge layered pauldrons with gold trim on the lowest lame
 [[-1],[1]].forEach(([k])=>{[[0,0],[1,40],[2,78]].forEach(([i,dy])=>{const Q=new Path2D(`M${k*(110+i*10)} ${120+dy} C${k*(130+i*10)} ${70+dy} ${k*(270+i*8)} ${76+dy} ${k*(290+i*4)} ${160+dy} L${k*(270+i*2)} ${178+dy} C${k*(240)} ${126+dy} ${k*(150)} ${130+dy} ${k*(120+i*10)} ${150+dy} Z`);plate(Q,[-300,60,600,220],[k,-1]);
   if(i===2){c.strokeStyle=GD;c.lineWidth=7;c.beginPath();c.moveTo(k*(276),236);c.quadraticCurveTo(k*240,204,k*150,212);c.stroke()}rivets([[k*(160+i*10),120+dy],[k*(240+i*6),116+dy]])})});
 // arms: vambraces + big gauntlets. viewer-left hangs gripping a poleaxe; viewer-right fist at the chest strap
 [[-1,[[-232,400],[-246,560]]],[1,[[232,400],[150,300]]]].forEach(([k,pts])=>{const Q=pCap(pts[0][0],pts[0][1],pts[1][0],pts[1][1],46,40);plate(Q,[-290,260,580,340],[k,0]);
  c.strokeStyle='rgba(0,40,60,.45)';c.lineWidth=2;c.beginPath();c.moveTo(pts[0][0]+k*-10,pts[0][1]+20);c.lineTo(pts[1][0]+k*-6,pts[1][1]+(k<0?-10:20));c.stroke();
  plate(PS(`M${pts[0][0]-k*44} ${pts[0][1]-6} L${pts[0][0]+k*40} ${pts[0][1]-30} L${pts[0][0]+k*52} ${pts[0][1]+20} L${pts[0][0]-k*30} ${pts[0][1]+30} Z`),[-300,360,600,80],[k,0])});
 // poleaxe (blade near the floor, like the reference's spade)
 c.save();c.translate(-246,580);c.rotate(.22);S(pR(-8,-60,16,640,5),'#6a4228',{lw:2.2});const AX=new Path2D('M-6 470 L-74 452 Q-100 520 -74 600 L-6 590 Z');cel(AX,'#9aa4b4','rgba(20,25,40,.45)',[-1,0],{b:[-100,450,96,150],hi:'rgba(255,255,255,.4)',lw:2.4});S(pR(-10,580,20,40,4),'#9aa4b4',{lw:2});c.restore();
 hand(-250,566,0,1.4,'#2a5a70',true);hand(146,292,1.2,1.4,'#2a5a70',true)}
function collarBD(){}
// ---------- hook into drawChar (keys: ps = Patcheson, bd = Baldric) ----------
{const _dcY=drawChar;drawChar=function(who,ex={},x=350,y=210,s=1){
 if(who==='ps'){c.save();c.translate(x,y);c.scale(s,s);bodyPS();c.save();c.translate(0,-30);c.scale(.9,.9);headY(ex,PSP);c.restore();collarPS();c.restore();return}
 if(who==='bd'){c.save();c.translate(x,y);c.scale(s,s);bodyBD();c.save();c.translate(0,-36);c.scale(.86,.86);headY(ex,BDP);c.restore();c.restore();return}
 return _dcY(who,ex,x,y,s)}}

// ===== Extra expressions for the RPG cast: new mouths + manga overlays (tears, vein, gloom, shock, steam, sparkle, glow) =====
const _mouthY0=mouthY;
mouthY=function(o,P){const m=o.mouth,my=56;
 if(!['wobble','pout','o','tiny','cat','squiggle','wail'].includes(m))return _mouthY0(o,P);
 c.save();c.strokeStyle=P.line;c.lineCap='round';c.lineJoin='round';c.lineWidth=2.6;
 if(m==='wobble'){c.beginPath();c.moveTo(-15,my+1);c.quadraticCurveTo(-8,my-4,-2,my+1);c.quadraticCurveTo(5,my+6,15,my);c.stroke()}
 else if(m==='pout'){c.beginPath();c.moveTo(-9,my+3);c.quadraticCurveTo(0,my-4,9,my+3);c.stroke();c.lineWidth=1.4;c.beginPath();c.moveTo(-4,my+6);c.quadraticCurveTo(0,my+8,4,my+6);c.stroke()}
 else if(m==='o'){c.fillStyle='#3a1414';c.beginPath();c.ellipse(0,my+2,6,7.5,0,0,7);c.fill();c.stroke()}
 else if(m==='tiny'){c.lineWidth=3.2;c.beginPath();c.moveTo(-10,my);c.quadraticCurveTo(0,my+2.5,10,my);c.stroke();c.lineWidth=1.4;c.globalAlpha=.45;c.beginPath();c.moveTo(-4,my+6);c.quadraticCurveTo(0,my+7.5,4,my+6);c.stroke();c.globalAlpha=1}
 else if(m==='cat'){c.beginPath();c.moveTo(-14,my-2);c.quadraticCurveTo(-7,my+6,0,my);c.quadraticCurveTo(7,my+6,14,my-2);c.stroke()}
 else if(m==='squiggle'){c.beginPath();c.moveTo(-14,my);for(let i=1;i<=6;i++)c.lineTo(-14+i*28/6,my+(i%2?-3:3));c.stroke()}
 else if(m==='wail'){const Q=new Path2D();Q.moveTo(-16,my+6);Q.quadraticCurveTo(0,my-8,16,my+6);Q.quadraticCurveTo(10,my+22,0,my+22);Q.quadraticCurveTo(-10,my+22,-16,my+6);Q.closePath();c.fillStyle='#3a1414';c.fill(Q);c.fillStyle='#e07a7a';c.beginPath();c.ellipse(0,my+16,7,4,0,0,7);c.fill();c.stroke(Q)}
 c.restore()};
// overlays in face space. G: eye x, eye y, mouth y, forehead y, half-width of the head
function EFX(o,G){const{ex,ey,my,fy,hw}=G;c.save();c.lineCap='round';c.lineJoin='round';
 if(o.gloom){c.save();const g=c.createLinearGradient(0,fy-40,0,ey+8);g.addColorStop(0,'rgba(60,40,120,0)');g.addColorStop(.45,'rgba(60,40,120,.32)');g.addColorStop(1,'rgba(60,40,120,0)');c.fillStyle=g;c.beginPath();c.ellipse(0,(fy+ey)/2,hw*.85,(ey-fy)*.75,0,0,7);c.fill();
  c.strokeStyle='rgba(70,50,140,.75)';c.lineWidth=2.2;for(let i=-4;i<=4;i++){const x=i*hw*.19;c.beginPath();c.moveTo(x,fy+14+Math.abs(i)*5);c.lineTo(x,ey-12+Math.abs(i)*2);c.stroke()}c.restore()}
 if(o.glow){[[-1],[1]].forEach(([k])=>{const g=c.createRadialGradient(k*ex,ey,1,k*ex,ey,22);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.4,'rgba(210,235,255,.8)');g.addColorStop(1,'rgba(180,220,255,0)');c.fillStyle=g;c.beginPath();c.arc(k*ex,ey,22,0,7);c.fill()})}
 if(o.tears||o.sob){const w=o.sob?7:3.2;c.fillStyle='rgba(170,220,255,.85)';c.strokeStyle='rgba(90,150,210,.85)';c.lineWidth=1.4;
  [[-1],[1]].forEach(([k])=>{const x=k*(ex-4),y=ey+7;const T=new Path2D();T.moveTo(x-w,y);T.quadraticCurveTo(x-w-1,y+30,x-w*.4,(o.sob?my+40:my-6));T.quadraticCurveTo(x+w*.4,(o.sob?my+44:my-2),x+w*.4,(o.sob?my+40:my-6));T.quadraticCurveTo(x+w+1,y+30,x+w,y);T.closePath();c.fill(T);c.stroke(T);
   if(!o.sob){c.beginPath();c.ellipse(x,my+2,2.6,4,0,0,7);c.fill()}});
  if(o.sob){c.fillStyle='rgba(170,220,255,.8)';[[-hw*.75,ey+10],[hw*.78,ey+4],[-hw*.9,ey-12],[hw*.92,ey-16]].forEach(([x,y])=>{c.beginPath();c.ellipse(x,y,3,5,0,0,7);c.fill()})}}
 if(o.vein){c.save();c.translate(hw*.62,fy+4);c.rotate(.2);c.strokeStyle='#d8243a';c.lineWidth=4;[[1,1],[-1,1],[1,-1],[-1,-1]].forEach(([a,b])=>{c.beginPath();c.moveTo(a*4,b*13);c.quadraticCurveTo(a*4,b*4,a*13,b*4);c.stroke()});c.restore()}
 if(o.sweat2){[[-hw*.9,fy+6,1],[hw*.95,fy+20,.8],[-hw*.98,ey+6,.7]].forEach(([x,y,s])=>{c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#cfeaff';c.strokeStyle='rgba(80,140,200,.8)';c.lineWidth=1.6;c.beginPath();c.moveTo(0,-12);c.quadraticCurveTo(8,2,0,8);c.quadraticCurveTo(-8,2,0,-12);c.fill();c.stroke();c.restore()})}
 if(o.shock){c.strokeStyle='rgba(40,30,30,.85)';c.lineWidth=3;[[-1.15,-.55],[-1.25,-.1],[-1.05,-.95],[1.15,-.55],[1.25,-.1],[1.05,-.95]].forEach(([a,b])=>{const x=a*hw,y=fy+40+b*hw*.6;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.sign(a)*16,y-10);c.stroke()})}
 if(o.steam){c.fillStyle='rgba(240,240,250,.85)';c.strokeStyle='rgba(120,120,140,.6)';c.lineWidth=1.4;[[-1],[1]].forEach(([k])=>{[[0,0,13],[k*12,-16,10],[k*22,-30,7]].forEach(([dx,dy,r])=>{c.beginPath();c.arc(k*hw*1.05+dx,fy-6+dy,r,0,7);c.fill();c.stroke()})})}
 if(o.sparkle){c.fillStyle='#fff6c0';c.strokeStyle='rgba(200,150,40,.9)';c.lineWidth=1.2;[[-hw*1.05,fy-6,9],[hw*1.1,fy+18,7],[hw*.85,fy-30,5]].forEach(([x,y,r])=>{c.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,rr=i%2?r*.32:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}c.closePath();c.fill();c.stroke()})}
 if(o.stareyes){[[-1],[1]].forEach(([k])=>{const x=k*ex+(k>0?1:-1),y=ey-1;c.save();
  const g=c.createRadialGradient(x,y,0,x,y,19);g.addColorStop(0,'rgba(255,250,210,.85)');g.addColorStop(.6,'rgba(255,215,90,.35)');g.addColorStop(1,'rgba(255,215,90,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,19,0,7);c.fill();
  const star=(cx,cy,r)=>{c.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4-Math.PI/2,rr=i%2?r*.3:r;c.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr)}c.closePath();c.fill();c.stroke()};
  c.fillStyle='#ffffff';c.strokeStyle='rgba(230,160,30,.95)';c.lineWidth=1.6;star(x-1,y-2,13);c.fillStyle='#fffbe0';star(x+8,y+6,5);c.restore()});
  c.fillStyle='#fff6c0';c.strokeStyle='rgba(220,160,40,.9)';c.lineWidth=1;[[-hw*.95,ey-30,9],[hw*1.0,ey-34,10],[hw*1.08,ey+10,7],[-hw*1.05,ey+14,6]].forEach(([x,y,r])=>{c.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,rr=i%2?r*.3:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}c.closePath();c.fill();c.stroke()})}
 if(o.dots){c.fillStyle='rgba(40,30,30,.85)';[0,1,2].forEach(i=>{c.beginPath();c.arc(hw*.55+i*12,fy-38,3.2,0,7);c.fill()})}
 if(o.lookaway){} // handled by lx
 c.restore()}
const _headY0=headY;
headY=function(o,P){_headY0(o,P);EFX(o,{ex:29,ey:-4,my:56,fy:-62,hw:72})};
const _headA0=head;
head=function(o){_headA0(o);EFX(o,{ex:44,ey:10,my:56,fy:-52,hw:80})};

// ===== Halim (VR world): plush head, long yellow coat =====
// Drawn at the lineup scale: 4.6 px per cm, origin = feet centre (x=0, y=0), up negative. ~178 cm to the top of the plush.
const HV={Y:'#e9c43c',YD:'#b88f22',YL:'#f6de74',TR:'#2a1c16',TRL:'#d8d2c4',SH:'#16161c',TIE:'#8a1a26',PL:'#e4e27c',PLD:'#c4c25a',PLL:'#f2f0a6',CR:'#efecd6',OUT:'#1c1814'};
function hvFill(p,col,lw=2.2,out=HV.OUT){c.fillStyle=col;c.fill(p);c.lineWidth=lw;c.strokeStyle=out;c.lineJoin='round';c.stroke(p)}
function hvShade(p,x0,x1,col,a){c.save();c.clip(p);const g=c.createLinearGradient(x0,0,x1,0);g.addColorStop(0,`rgba(${col},0)`);g.addColorStop(1,`rgba(${col},${a})`);c.fillStyle=g;c.fillRect(-400,-1000,800,1100);c.restore()}
function hvPoly(pts){const p=new Path2D();pts.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));p.closePath();return p}
// ---------- plush head ----------
// e: {eyes:'dot'|'happy'|'wide'|'closed'|'squint'|'x', mouth:'smile'|'open'|'flat'|'frown'|'grin'|'wobble', brow:null|'angry'|'sad', tear, sweat, blush, squeak, dark}
function plushHead(e={},cx=0,cy=-772){c.save();c.translate(cx,cy);
 // antennae (behind the head top)
 [[-1,-36,52],[1,36,58]].forEach(([k,bx,len])=>{c.save();c.translate(bx,-74);c.rotate(k*.16);
  const S=new Path2D();S.moveTo(-9,6);S.quadraticCurveTo(-11,-len*.6,-7,-len);S.lineTo(7,-len);S.quadraticCurveTo(11,-len*.6,9,6);S.closePath();hvFill(S,HV.PL,2);hvShade(S,-9,9,'120,118,40',.3);
  const B=new Path2D();B.ellipse(0,-len-12,15,16,0,0,7);hvFill(B,HV.PL,2);c.save();c.clip(B);c.fillStyle='rgba(255,255,220,.5)';c.beginPath();c.ellipse(-5,-len-17,6,5,0,0,7);c.fill();c.restore();
  c.strokeStyle='rgba(120,118,40,.5)';c.lineWidth=1.4;c.beginPath();c.moveTo(-8,-len+1);c.quadraticCurveTo(0,-len+5,8,-len+1);c.stroke();c.restore()});
 // body of the plush (egg: narrower top, wide soft bottom)
 const H=new Path2D();H.moveTo(0,-92);H.bezierCurveTo(62,-92,96,-46,98,8);H.bezierCurveTo(100,62,70,94,0,96);H.bezierCurveTo(-70,94,-100,62,-98,8);H.bezierCurveTo(-96,-46,-62,-92,0,-92);H.closePath();
 hvFill(H,HV.PL,2.4);
 c.save();c.clip(H);const rg=c.createRadialGradient(-30,-40,10,0,0,120);rg.addColorStop(0,'rgba(255,255,220,.55)');rg.addColorStop(.55,'rgba(255,255,220,0)');rg.addColorStop(1,'rgba(110,108,30,.35)');c.fillStyle=rg;c.fillRect(-120,-120,240,240);
 // fuzz speckle
 let s=11;const r=()=>((s=s*16807%2147483647)/2147483647);for(let i=0;i<260;i++){c.fillStyle=`rgba(${r()<.5?'255,255,230':'140,138,50'},.18)`;c.fillRect(-100+r()*200,-95+r()*190,1.4,1.4)}
 // cream lower patch (soft muzzle, like the plush belly)
 const P=new Path2D();P.moveTo(-60,74);P.bezierCurveTo(-56,46,-30,36,0,36);P.bezierCurveTo(30,36,56,46,60,74);P.bezierCurveTo(48,104,-48,104,-60,74);P.closePath();c.fillStyle=HV.CR;c.fill(P);c.strokeStyle='rgba(150,140,90,.55)';c.lineWidth=1.6;c.stroke(P);
 c.save();c.clip(P);c.fillStyle='rgba(120,110,60,.12)';c.fillRect(-80,60,160,50);c.restore();
 // side seam
 c.setLineDash([4,5]);c.strokeStyle='rgba(120,118,40,.45)';c.lineWidth=1.4;c.beginPath();c.moveTo(86,-40);c.quadraticCurveTo(100,10,84,64);c.stroke();c.beginPath();c.moveTo(-86,-40);c.quadraticCurveTo(-100,10,-84,64);c.stroke();c.setLineDash([]);
 if(e.dark){c.fillStyle='rgba(20,18,30,.45)';c.beginPath();c.rect(0,-100,110,200);c.fill()}
 c.restore();
 // ---- embroidered face ----
 const EY=-22,EX=48,emb='#1a1614';
 const stitchRing=(x,y,rx,ry)=>{c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=1;c.beginPath();c.ellipse(x-2,y-2,rx*.55,ry*.55,0,3.4,4.6);c.stroke()};
 [-1,1].forEach(k=>{const x=k*EX;c.fillStyle=emb;c.strokeStyle=emb;c.lineCap='round';
  const ey=e.eyes||'dot';
  if(ey==='dot'){c.beginPath();c.ellipse(x,EY,12,13,0,0,7);c.fill();stitchRing(x,EY,12,13)}
  else if(ey==='wide'){c.beginPath();c.ellipse(x,EY,15,17,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x-4,EY-5,3.4,0,7);c.fill()}
  else if(ey==='happy'){c.lineWidth=5;c.beginPath();c.arc(x,EY+5,11,Math.PI*1.1,Math.PI*1.9);c.stroke()}
  else if(ey==='closed'){c.lineWidth=5;c.beginPath();c.arc(x,EY-6,11,Math.PI*.15,Math.PI*.85);c.stroke()}
  else if(ey==='squint'){c.lineWidth=5;c.beginPath();c.moveTo(x-12,EY+(k<0?-4:4)*0);c.lineTo(x+12,EY);c.stroke()}
  else if(ey==='x'){c.lineWidth=5;c.beginPath();c.moveTo(x-10,EY-10);c.lineTo(x+10,EY+10);c.moveTo(x+10,EY-10);c.lineTo(x-10,EY+10);c.stroke()}
  if(e.brow){c.lineWidth=4.5;c.beginPath();const a=e.brow==='angry';c.moveTo(x-14*k*-1,EY-30+(a?-6:6));c.lineTo(x+14*k*-1,EY-30+(a?6:-6));
   // angry: inner end low; sad: inner end high
   c.stroke()}});
 const my=EY+24;c.strokeStyle=emb;c.fillStyle=emb;c.lineWidth=4.5;c.lineCap='round';c.beginPath();
 switch(e.mouth||'smile'){
  case 'smile':c.moveTo(-17,my-3);c.quadraticCurveTo(0,my+12,17,my-3);c.stroke();break;
  case 'grin':c.moveTo(-22,my-6);c.quadraticCurveTo(0,my+20,22,my-6);c.closePath();c.fill();c.fillStyle='#c84a5a';c.beginPath();c.ellipse(0,my+6,8,4,0,0,7);c.fill();break;
  case 'open':c.ellipse(0,my+3,9,11,0,0,7);c.fill();break;
  case 'flat':c.moveTo(-14,my+2);c.lineTo(14,my+2);c.stroke();break;
  case 'frown':c.moveTo(-16,my+7);c.quadraticCurveTo(0,my-5,16,my+7);c.stroke();break;
  case 'wobble':c.moveTo(-18,my+3);for(let i=1;i<=6;i++)c.lineTo(-18+i*6,my+3+(i%2?-4:4));c.stroke();break}
 if(e.blush){c.fillStyle='rgba(240,140,140,.45)';[-1,1].forEach(k=>{c.beginPath();c.ellipse(k*66,EY+22,13,7,0,0,7);c.fill()})}
 if(e.tear){c.fillStyle='rgba(120,190,240,.9)';c.strokeStyle='#3a6a9a';c.lineWidth=1.4;[-1,1].forEach(k=>{const x=k*EX+k*4;c.beginPath();c.moveTo(x,EY+12);c.quadraticCurveTo(x+7,EY+30,x,EY+36);c.quadraticCurveTo(x-7,EY+30,x,EY+12);c.fill();c.stroke()})}
 if(e.sweat){c.fillStyle='rgba(170,215,245,.95)';c.strokeStyle='#3a6a9a';c.lineWidth=1.6;c.beginPath();c.moveTo(86,-62);c.quadraticCurveTo(100,-38,88,-30);c.quadraticCurveTo(76,-38,86,-62);c.fill();c.stroke()}
 if(e.squeak){c.save();c.font='italic bold 26px Georgia';c.fillStyle='#fff8d8';c.strokeStyle=HV.OUT;c.lineWidth=4;c.textAlign='left';c.rotate(-.12);c.strokeText('squeak!',96,-70);c.fillText('squeak!',96,-70);c.restore();
  c.strokeStyle=HV.OUT;c.lineWidth=3;[[96,-30,116,-36],[98,-14,120,-12]].forEach(([a,b,d,f])=>{c.beginPath();c.moveTo(a,b);c.lineTo(d,f);c.stroke()})}
 c.restore()}
// ---------- body ----------
function halimVR(e={}){const X=0;c.save();c.scale(.84,.84);
 // coat lining behind the legs
 const BK=hvPoly([[-104,-470],[104,-470],[124,-104],[-124,-104]]);hvFill(BK,'#241e16');hvShade(BK,-110,110,'0,0,0',.4);
 // boots + trousers
 [-1,1].forEach(k=>{const L=hvPoly([[k*8,-420],[k*52,-420],[k*48,-60],[k*14,-60]]);hvFill(L,'#1c1c24');hvShade(L,k*8,k*52,'0,0,0',.35);
  const B=new Path2D();B.moveTo(k*12,-66);B.lineTo(k*50,-66);B.lineTo(k*52,-14);B.quadraticCurveTo(k*58,0,k*(k<0?62:64),0);B.lineTo(k*6,0);B.lineTo(k*10,-20);B.closePath();hvFill(B,'#121216');
  c.save();c.strokeStyle='#c8c4ba';c.lineWidth=2.2;const bx=k*31,by=-46;c.beginPath();c.ellipse(bx-9,by,9,5,.3,0,7);c.ellipse(bx+9,by,9,5,-.3,0,7);c.moveTo(bx,by);c.lineTo(bx-8,by+16);c.moveTo(bx,by);c.lineTo(bx+8,by+16);c.stroke();c.restore()});
 // shirt + vest area
 const SHT=hvPoly([[-58,-760],[58,-760],[62,-430],[-62,-430]]);hvFill(SHT,HV.SH);hvShade(SHT,-60,60,'0,0,0',.3);
 // belt
 const BL=hvPoly([[-62,-470],[62,-470],[62,-446],[-62,-446]]);hvFill(BL,'#0e0e12');[-36,-12,12,36].forEach(x=>{const Q=hvPoly([[x-9,-468],[x+9,-468],[x+9,-448],[x-9,-448]]);hvFill(Q,'#cfd2d8',1.4)});
 // collar + tie
 const T=hvPoly([[-9,-742],[9,-742],[16,-610],[0,-588],[-16,-610]]);hvFill(T,HV.TIE);hvShade(T,-16,16,'0,0,0',.3);hvFill(hvPoly([[-12,-760],[12,-760],[8,-738],[-8,-738]]),HV.TIE);
 [-1,1].forEach(k=>hvFill(hvPoly([[k*4,-768],[k*40,-776],[k*30,-736],[k*12,-742]]),'#1e1e26'));
 // coat sides (open front, long)
 const coat=(k)=>{const p=new Path2D();p.moveTo(k*30,-772);p.lineTo(k*108,-760);p.quadraticCurveTo(k*124,-600,k*114,-470);p.lineTo(k*134,-104);p.lineTo(k*52,-96);p.lineTo(k*44,-470);p.quadraticCurveTo(k*50,-620,k*30,-772);p.closePath();return p};
 [-1,1].forEach(k=>{const P=coat(k);hvFill(P,HV.Y,2.4);hvShade(P,k*30,k*134,'120,80,10',.35);
  c.save();c.clip(P);c.strokeStyle='rgba(255,240,170,.5)';c.lineWidth=2;c.beginPath();c.moveTo(k*70,-700);c.lineTo(k*82,-120);c.stroke();c.strokeStyle='rgba(120,80,10,.28)';c.lineWidth=1.6;[[k*96,-440,k*110,-110],[k*62,-420,k*72,-110]].forEach(([a,b,d,f])=>{c.beginPath();c.moveTo(a,b);c.lineTo(d,f);c.stroke()});c.restore();
  // front trim: dark band with a pale pinstripe
  c.save();c.lineCap='round';c.strokeStyle=HV.TR;c.lineWidth=9;c.beginPath();c.moveTo(k*36,-760);c.quadraticCurveTo(k*52,-620,k*48,-470);c.lineTo(k*56,-100);c.stroke();c.strokeStyle=HV.TRL;c.lineWidth=2;c.stroke();
  c.strokeStyle=HV.TR;c.lineWidth=8;c.beginPath();c.moveTo(k*56,-101);c.lineTo(k*132,-108);c.stroke();c.restore();
  // lapel
  const LP=hvPoly([[k*30,-772],[k*76,-766],[k*58,-690],[k*66,-676],[k*44,-610]]);hvFill(LP,HV.YL,2);c.strokeStyle=HV.TR;c.lineWidth=3;c.stroke(LP);
  // pocket flap + small stripe tab
  hvFill(hvPoly([[k*70,-480],[k*108,-484],[k*110,-470],[k*72,-466]]),HV.YD,1.8);
  hvFill(hvPoly([[k*86,-420],[k*94,-420],[k*94,-380],[k*86,-380]]),HV.TR,1.2)});
 // chest badge (original: a small stitched bee-yellow star patch)
 if(typeof nameTag==='function')nameTag(0,-640,'HALIM',62,0,'full',[-34,-770,34,-770]);
 // arms: viewer-left hangs straight (gloved), viewer-right bent into the pocket
 const sleeve=(pts)=>{const p=hvPoly(pts);hvFill(p,HV.Y,2.4);hvShade(p,pts[0][0],pts[1][0],'120,80,10',.32);return p};
 sleeve([[-108,-760],[-134,-720],[-142,-470],[-104,-464],[-98,-700]]);
 c.save();c.strokeStyle=HV.TR;c.lineWidth=7;c.beginPath();c.moveTo(-142,-494);c.lineTo(-104,-490);c.stroke();c.lineWidth=5;c.beginPath();c.moveTo(-141,-510);c.lineTo(-104,-506);c.stroke();c.restore();
 const G=new Path2D();G.moveTo(-140,-466);G.lineTo(-106,-462);G.quadraticCurveTo(-100,-420,-110,-392);G.quadraticCurveTo(-122,-378,-136,-394);G.quadraticCurveTo(-146,-430,-140,-466);G.closePath();hvFill(G,'#121216');c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=1.4;c.beginPath();c.moveTo(-130,-420);c.lineTo(-128,-396);c.moveTo(-120,-420);c.lineTo(-118,-392);c.stroke();
 const RA=sleeve([[108,-760],[136,-716],[138,-600],[118,-500],[92,-506],[104,-600],[100,-700]]);
 c.save();c.strokeStyle=HV.TR;c.lineWidth=7;c.beginPath();c.moveTo(118,-516);c.lineTo(94,-520);c.stroke();c.restore();
 c.restore();
 // head last (sits on the collar)
 c.save();c.translate(0,-728);c.scale(.92,.92);plushHead(e,0,0);c.restore()}

// ===== Chapter 1 dialogue cast (VN/RPG sheet style, same model as vn_rpg.js) =====
function torso(pts,col,sh,b,o={}){const P=smooth(pts,true,.4);cel(P,col,sh,[1,0],{b,edge:.55,...o});return P}
function arm2(k,pts,w,col,sh){celU(pts,w,col,sh,[k,0],{b:[-320,100,640,700]})}
function stitch(P,col='rgba(255,235,200,.55)',lw=2){c.save();c.setLineDash([8,6]);c.strokeStyle=col;c.lineWidth=lw;c.stroke(P);c.restore()}
function jarS(x,y,s,col){c.save();c.translate(x,y);c.scale(s,s);const g=c.createRadialGradient(0,-24,2,0,-24,60);g.addColorStop(0,`rgba(${col},.55)`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(-60,-84,120,120);
 const J=smooth([[-22,-56],[22,-56],[30,-40],[30,-6],[22,0],[-22,0],[-30,-6],[-30,-40]],true,.3);cel(J,`rgba(${col},.75)`,'rgba(0,0,30,.2)',[1,0],{b:[-30,-56,60,56],lw:2.4,hi:'rgba(255,255,255,.5)'});S(pR(-18,-70,36,14,3),'#5a3a20',{lw:2});c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.arc(-4,-30,5,0,7);c.fill();c.restore()}
function eyelash(){c.strokeStyle='#2a1814';c.lineWidth=2;[[-1],[1]].forEach(([k])=>{c.beginPath();c.moveTo(k*46,-8);c.lineTo(k*54,-14);c.stroke();c.beginPath();c.moveTo(k*42,-10);c.lineTo(k*48,-18);c.stroke()})}
function silkEyes(){[[-29,-3],[29,-3]].forEach(([x,y])=>{c.save();c.shadowColor='#e8f0ff';c.shadowBlur=14;c.fillStyle='#ffffff';c.beginPath();c.ellipse(x,y,13,6,0,0,7);c.fill();c.restore()})}
function hollowEyes(F){c.save();c.clip(F);c.fillStyle='rgba(10,10,20,.92)';c.beginPath();c.ellipse(0,-4,64,15,0,0,7);c.fill();c.restore();c.strokeStyle='rgba(90,170,230,.8)';c.lineWidth=2.4;[[-30],[30]].forEach(([x])=>{c.beginPath();c.moveTo(x,10);c.quadraticCurveTo(x-3,30,x,52);c.stroke()})}
const FACE_KID=[[0,-104],[-52,-98],[-66,-74],[-68,-38],[-68,-2],[-62,30],[-48,58],[-28,82],[-11,96],[0,99]];
const FACE_THIN=[[0,-112],[-46,-106],[-58,-80],[-60,-40],[-60,-4],[-56,32],[-46,64],[-30,92],[-12,108],[0,112]];
const FACE_OLD=[[0,-104],[-52,-98],[-66,-74],[-68,-38],[-70,-2],[-66,32],[-56,60],[-38,84],[-16,98],[0,101]];
// ===================== PIP =====================
const PIPP={skin:'#e8c098',skinS:'rgba(150,85,50,.32)',iris:'#4a9a5a',line:'#2a1814',brow:'#5a2e14',face:FACE_KID,neck:24,ear:64,
 back:()=>{cel(smooth([[-70,-70],[70,-70],[80,20],[-80,20]]),'#5a2e14','rgba(0,0,0,.4)',[1,0],{b:[-80,-70,160,90],lw:2.4})},
 face2:o=>{c.fillStyle='rgba(160,80,40,.55)';[[-34,20],[-26,26],[-40,28],[-30,32],[30,20],[38,26],[28,28]].forEach(([x,y])=>{c.beginPath();c.arc(x,y,2.2,0,7);c.fill()});S(pR(18,-64,26,10,3),'#f2efe4',{lw:1.6});c.strokeStyle='rgba(150,120,100,.7)';c.lineWidth=1.2;c.beginPath();c.moveTo(22,-59);c.lineTo(40,-59);c.stroke()},
 front:o=>{const H=new Path2D();H.moveTo(-74,-60);H.lineTo(-84,-30);H.lineTo(-64,-40);H.lineTo(-66,-14);H.lineTo(-48,-38);H.lineTo(-30,-26);H.lineTo(-20,-52);H.lineTo(0,-36);H.lineTo(14,-56);H.lineTo(34,-38);H.lineTo(46,-58);H.lineTo(66,-34);H.lineTo(78,-56);H.lineTo(76,-80);H.lineTo(-70,-84);H.closePath();cel(H,'#6a3818','rgba(0,0,0,.35)',[1,1],{b:[-84,-84,170,70],lw:2.6});
  c.save();c.translate(0,-96);c.rotate(-.1);const CP=new Path2D();CP.moveTo(-86,26);CP.quadraticCurveTo(-90,-60,0,-64);CP.quadraticCurveTo(86,-60,88,20);CP.closePath();cel(CP,'#8ab07a','rgba(20,50,20,.4)',[1,1],{b:[-90,-64,180,90],edge:.6,hi:'rgba(255,255,255,.25)',lw:2.8});
  S(pR(-50,-44,34,26,4),'#c8a060',{lw:1.8});stitch(pR(-46,-40,26,18,3),'rgba(90,60,30,.7)',1.4);c.fillStyle='#3a5a2a';c.beginPath();c.arc(0,-62,7,0,7);c.fill();
  const BR=new Path2D();BR.moveTo(-10,18);BR.quadraticCurveTo(60,6,128,30);BR.quadraticCurveTo(120,50,60,40);BR.quadraticCurveTo(20,36,-10,36);BR.closePath();cel(BR,'#6a8a5a','rgba(0,0,0,.35)',[0,1],{b:[-10,6,140,46],lw:2.6});c.restore()}};
function bodyPip(){const OL2='#5a6a3a',OS='rgba(20,30,0,.42)',SK='#e2b892';
 // legs: skin, bandaged knee, striped socks, scuffed boots
 legs([58,46],SK,'rgba(140,70,40,.3)','#3a2a22');
 [[-1],[1]].forEach(([k])=>{for(let y=1044;y<1230;y+=28){c.fillStyle='#5a8a5a';c.fillRect(k<0?-72:4,y,68,14)}});
 S(pR(-106,880,60,34,6),'#f2efe4',{lw:2});c.strokeStyle='rgba(160,140,120,.7)';c.lineWidth=1.6;c.beginPath();c.moveTo(-100,897);c.lineTo(-52,897);c.stroke();
 // shorts
 cel(smooth([[-120,600],[120,600],[134,820],[16,830],[0,700],[-16,830],[-134,820]],true,.3),'#5a4a36','rgba(0,0,0,.4)',[1,0],{b:[-134,600,268,230],lw:2.6});
 // arms (sleeves) then the hoodie over them
 const T=torso([[-30,110],[-100,120],[-140,150],[-150,320],[-140,520],[-150,640],[0,650],[150,640],[140,520],[150,320],[140,150],[100,120],[30,110]],'#6a7a4a',OS,[-150,110,300,540],{hi:'rgba(220,255,180,.12)'});
 [[-120,220,74,80,'#8a5a3a'],[36,300,84,64,'#4a6a8a'],[-110,460,60,54,'#a0703a'],[70,520,56,50,'#7a4a6a']].forEach(([x,y,w,h,col])=>{const p=pR(x,y,w,h,8);S(p,col,{lw:2});stitch(pR(x+6,y+6,w-12,h-12,6))});
 S(pR(-80,520,160,70,14),'#5a6a3a',{lw:2.2});arm2(-1,[[-138,170],[-168,370],[-140,520]],[52,46,42],OL2,OS);arm2(1,[[138,170],[170,370],[150,530]],[52,46,42],OL2,OS);c.strokeStyle='rgba(0,0,0,.3)';c.lineWidth=2;c.beginPath();c.moveTo(0,520);c.lineTo(0,590);c.stroke();
 // hood behind the neck
 const HD=new Path2D();HD.moveTo(-90,130);HD.quadraticCurveTo(0,60,90,130);HD.quadraticCurveTo(0,170,-90,130);HD.closePath();cel(HD,'#5a6a3a',OS,[0,1],{b:[-90,60,180,110],lw:2.4});
 c.strokeStyle='#e8e0c8';c.lineWidth=4;[[-24],[24]].forEach(([x])=>{c.beginPath();c.moveTo(x,150);c.quadraticCurveTo(x+4,220,x-2,270);c.stroke()});
 // hand in the pocket (viewer right) and slingshot (viewer left)
 hand(-130,520,.1,1.05,SK,true);
 c.save();c.translate(-136,560);c.rotate(.15);S(pR(-6,0,12,90,4),'#7a4a24',{lw:2});[[-1],[1]].forEach(([k])=>S(PS(`M0 4 L${k*30} -50 L${k*20} -54 L0 -12 Z`),'#7a4a24',{lw:2}));c.strokeStyle='#c8c0b0';c.lineWidth=3;c.beginPath();c.moveTo(-26,-50);c.quadraticCurveTo(0,-20,26,-50);c.stroke();c.restore();
 hand(150,530,.1,1,SK,true)}
// ===================== QUAY RAT ROWDY =====================
const RWP={skin:'#e2b48c',skinS:'rgba(150,85,50,.32)',iris:'#6a4a2a',line:'#2a1814',brow:'#3a2412',face:FACE_BD,neck:30,ear:72,
 front:o=>{const SC=smooth([[-78,22],[-40,12],[0,18],[40,12],[78,22],[84,70],[60,110],[0,124],[-60,110],[-84,70]],true,.4);cel(SC,'#3a3a48','rgba(0,0,20,.45)',[1,0],{b:[-84,12,168,112],lw:2.6,fn:()=>{c.strokeStyle='rgba(180,180,210,.22)';c.lineWidth=2;for(let x=-90;x<90;x+=10){c.beginPath();c.moveTo(x,10);c.lineTo(x+20,130);c.stroke()}}});
  if(o.mouth==='shout'||o.mouth==='grin'||o.mouth==='teeth'){c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=2;c.beginPath();c.moveTo(-20,64);c.quadraticCurveTo(0,74,20,64);c.stroke()}
  const BN=new Path2D();BN.moveTo(-84,-50);BN.quadraticCurveTo(-90,-150,0,-152);BN.quadraticCurveTo(90,-150,86,-50);BN.closePath();cel(BN,'#7a2a2a','rgba(40,0,0,.45)',[1,1],{b:[-90,-152,180,104],edge:.6,lw:2.8,fn:()=>{c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=3;for(let x=-90;x<90;x+=14){c.beginPath();c.moveTo(x,-160);c.lineTo(x,-40);c.stroke()}}});
  S(pR(-90,-66,180,32,10),'#6a2222',{lw:2.4});S(pE(0,-156,16,14),'#9a3a3a',{lw:2})}};
function bodyRowdy(){const J='#b0905a',JS='rgba(70,40,10,.42)';
 legs([72,60],'#2a2a32','rgba(0,0,10,.42)','#1a1410');
 arm2(-1,[[-150,160],[-176,360],[-110,250]],[52,46,42],J,JS);arm2(1,[[150,160],[176,370],[160,540]],[52,46,42],J,JS);
 const T=torso([[-40,104],[-120,120],[-166,150],[-176,330],[-164,560],[-176,720],[0,730],[176,720],[164,560],[176,330],[166,150],[120,120],[40,104]],J,JS,[-176,104,352,630],{hi:'rgba(255,240,200,.12)',fn:()=>{c.strokeStyle='rgba(90,60,20,.18)';c.lineWidth=1.4;for(let i=-40;i<40;i++){c.beginPath();c.moveTo(i*12,100);c.lineTo(i*12+300,740);c.stroke()}}});
 S(PS('M-8 110 L8 110 L4 730 L-4 730 Z'),'#8a6a3a',{lw:1.6});[200,290,380,470,560].forEach(y=>S(pE(22,y,6,6),'#3a2a1a',{lw:1.2}));
 [[-1],[1]].forEach(([k])=>S(PS(`M${k*40} 104 L${k*120} 120 L${k*96} 220 L${k*20} 180 Z`),'#9a7a4a',{lw:2.2}));
 S(pR(-176,600,352,30,6),'#3a2a1a',{lw:2.2});S(pR(-20,596,40,38,4),'#8a8e98',{lw:1.8});
 S(pE(-90,300,26,26),'#c8c4b8',{lw:2});c.fillStyle='#16100e';c.beginPath();c.ellipse(-90,304,14,8,0,0,7);c.fill();c.beginPath();c.arc(-78,296,5,0,7);c.fill();c.strokeStyle='#16100e';c.lineWidth=2.4;c.beginPath();c.moveTo(-104,304);c.quadraticCurveTo(-118,316,-110,330);c.stroke();
 // Loomtech pipe club resting on the shoulder (viewer left)
 c.save();c.translate(-112,252);c.rotate(-2.5);S(pR(-14,-20,28,420,8),'#6a6e78',{lw:2.4,sh:[-14,-20,6,420],hi:.3,dk:.3});[60,180,300].forEach(y=>S(pR(-20,y,40,22,5),'#3a3e48',{lw:2}));S(pE(0,400,26,18),'#9aa0a8',{lw:2.2});c.restore();
 hand(-112,250,2.6,1.1,'#e2b48c',true);hand(158,540,.1,1.1,'#e2b48c',true)}
// ===================== HOOK-HAND GARRICK =====================
const GKP={skin:'#e0b088',skinS:'rgba(150,85,50,.34)',iris:'#8a6a3a',line:'#2a1814',brow:'#3a2412',face:FACE_BD,neck:40,ear:74,
 face2:o=>{c.save();c.fillStyle='rgba(60,40,30,.3)';for(let i=0;i<160;i++){const a=Math.random()*2*Math.PI,r=Math.random();const x=Math.cos(a)*60*r,y=56+Math.abs(Math.sin(a))*44*r;c.fillRect(x,y,1.8,1.8)}c.restore();
  c.strokeStyle='#b85a5a';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(-44,-40);c.lineTo(-20,24);c.stroke();c.strokeStyle='rgba(255,220,220,.5)';c.lineWidth=1.4;c.beginPath();c.moveTo(-42,-38);c.lineTo(-19,22);c.stroke()},
 front:o=>{const HD=new Path2D();HD.moveTo(-74,-56);HD.quadraticCurveTo(-60,-108,0,-108);HD.quadraticCurveTo(62,-108,74,-56);c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=4;c.beginPath();c.arc(-24,-80,26,3.6,4.6);c.stroke();
  c.fillStyle='rgba(50,30,20,.25)';c.beginPath();c.ellipse(0,-70,70,30,0,Math.PI,0);c.fill()}};
function bodyGarrick(){const SH='#3a2a2a',SHS='rgba(0,0,0,.45)',LE='#7a4a22',LES='rgba(40,15,0,.45)',BR='#b8863a',BRS='rgba(80,40,0,.45)';
 legs([82,68],'#3a3036','rgba(0,0,10,.42)','#1a1210');
 // human arm (viewer right), rolled sleeve with burn scars
 celU([[176,170],[206,360],[184,540]],[66,58,50],'#e0b088','rgba(150,85,50,.34)',[1,0],{b:[120,160,140,400]});
 c.save();c.beginPath();c.rect(150,330,120,220);c.clip();c.fillStyle='rgba(200,90,90,.45)';[[196,400,20,30],[188,470,14,20],[206,440,10,16]].forEach(([x,y,a,b])=>{c.beginPath();c.ellipse(x,y,a,b,.3,0,7);c.fill()});c.restore();
 const T=torso([[-50,100],[-140,118],[-190,150],[-196,340],[-176,560],[-184,700],[0,710],[184,700],[176,560],[196,340],[190,150],[140,118],[50,100]],SH,SHS,[-196,100,392,610]);
 S(pR(150,180,70,60,16),SH,{lw:2.4});S(pR(144,236,82,30,10),'#4a3a3a',{lw:2.2});
 const AP=torso([[-110,190],[110,190],[130,560],[140,860],[-140,860],[-130,560]],LE,LES,[-140,190,280,670],{hi:'rgba(255,200,150,.12)',fn:()=>{c.strokeStyle='rgba(30,10,0,.22)';c.lineWidth=2;for(let y=200;y<860;y+=18){c.beginPath();c.moveTo(-140,y);c.lineTo(140,y+4);c.stroke()}}});stitch(smooth([[-100,200],[100,200],[120,560],[128,850],[-128,850],[-120,560]],true,.4),'rgba(255,220,170,.4)',1.6);
 [[-1],[1]].forEach(([k])=>{c.strokeStyle='#4a2a12';c.lineWidth=10;c.beginPath();c.moveTo(k*100,196);c.lineTo(k*60,104);c.stroke()});S(pR(-54,320,108,80,10),'#6a3a1a',{lw:2});S(pR(-196,600,392,34,6),'#2a1a10',{lw:2.2});S(pR(-26,596,52,42,5),BR,{lw:2});
 hand(184,540,.05,1.25,'#e0b088',true);
 // prosthetic arm (viewer left): brass plates, steel hook, sparks
 celU([[-176,170],[-222,380],[-214,560]],[70,62,54],BR,BRS,[-1,0],{b:[-260,160,140,420],hi:'rgba(255,240,180,.4)'});
 [[-200,270],[-220,380],[-216,480]].forEach(([x,y])=>{S(pE(x,y,30,14),'#7a5a2a',{lw:1.8});[[-14],[14]].forEach(([dx])=>{c.fillStyle='#f0d8a0';c.beginPath();c.arc(x+dx,y,3,0,7);c.fill()})});
 c.save();c.translate(-214,560);c.scale(1.3,1.3);S(pR(-30,0,60,40,8),'#4a4e58',{lw:2.4});c.lineCap='round';c.strokeStyle=OL;c.lineWidth=24;c.beginPath();c.moveTo(0,36);c.lineTo(0,90);c.arc(36,90,36,Math.PI,Math.PI*.15,true);c.stroke();c.strokeStyle='#c8ccd6';c.lineWidth=14;c.stroke();c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=4;c.beginPath();c.moveTo(-4,44);c.lineTo(-4,90);c.stroke();
 c.strokeStyle='#ffe640';c.shadowColor='#ffe640';c.shadowBlur=14;c.lineWidth=3;[[60,90,96,70,110,96],[64,110,100,120,90,150],[40,124,52,150,30,170]].forEach(([a,b,d,e,f,g])=>{c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.lineTo(f,g);c.stroke()});c.restore();
}
// ===================== OSSIAN PAWL =====================
const OSP={skin:'#e8d0c0',skinS:'rgba(140,90,90,.3)',iris:'#6a7a8a',line:'#2a1814',brow:'#3a3640',face:FACE_THIN,neck:24,ear:60,
 back:()=>{cel(smooth([[-64,-90],[64,-90],[70,10],[-70,10]]),'#3a3640','rgba(0,0,0,.4)',[1,0],{b:[-70,-90,140,100],lw:2.4})},
 face2:o=>{c.strokeStyle='rgba(120,80,80,.45)';c.lineWidth=1.6;[[-1],[1]].forEach(([k])=>{c.beginPath();c.moveTo(k*24,30);c.quadraticCurveTo(k*34,50,k*30,70);c.stroke()});
  if(o.silk)silkEyes();
  c.strokeStyle='#d8b048';c.lineWidth=5;c.beginPath();c.arc(29,-3,24,0,7);c.stroke();c.fillStyle='rgba(220,240,255,.18)';c.fill();c.lineWidth=2;c.beginPath();c.moveTo(52,6);c.quadraticCurveTo(70,70,56,140);c.stroke()},
 front:o=>{const H=new Path2D();H.moveTo(-66,-20);H.quadraticCurveTo(-84,-140,0,-144);H.quadraticCurveTo(80,-142,70,-40);H.quadraticCurveTo(40,-96,-10,-90);H.quadraticCurveTo(-50,-80,-60,-18);H.closePath();cel(H,'#3a3640','rgba(0,0,0,.4)',[1,1],{b:[-84,-144,160,130],edge:.6,lw:2.8,hi:'rgba(200,200,230,.2)'});
  c.strokeStyle='#d0d0dc';c.lineWidth=7;c.beginPath();c.moveTo(-50,-96);c.quadraticCurveTo(0,-136,56,-96);c.stroke();c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;c.beginPath();c.moveTo(-40,-110);c.quadraticCurveTo(0,-140,44,-112);c.stroke()}};
function bodyOssian(o){const CO='#2a2030',COS='rgba(0,0,0,.45)',GD='#d8b048';
 legs([58,48],'#2a2430','rgba(0,0,10,.42)','#120e12');
 // long coat with tails
 cel(smooth([[-150,140],[150,140],[200,1120],[90,1080],[40,760],[-40,760],[-90,1080],[-200,1120]],true,.3),CO,COS,[0,1],{b:[-200,140,400,980],edge:.6,lw:2.8,fn:()=>{c.strokeStyle='rgba(150,130,170,.15)';c.lineWidth=1.4;for(let x=-200;x<200;x+=12){c.beginPath();c.moveTo(x,140);c.lineTo(x+40,1120);c.stroke()}}});
 arm2(-1,[[-140,160],[-170,380],[-130,560]],[48,42,36],CO,COS);arm2(1,[[140,160],[190,280],[200,120]],[48,42,36],CO,COS);
 // striped vest
 const V=torso([[-24,110],[-110,130],[-120,330],[-110,640],[0,660],[110,640],[120,330],[110,130],[24,110]],'#6a1a2a','rgba(0,0,0,.4)',[-120,110,240,550]);
 c.save();c.clip(V);for(let x=-130;x<130;x+=28){c.fillStyle='#e8dcc0';c.fillRect(x,100,14,580)}c.fillStyle='rgba(0,0,0,.18)';c.fillRect(40,100,120,580);c.restore();c.lineWidth=2.8;c.strokeStyle=OL;c.stroke(V);
 [[-1],[1]].forEach(([k])=>{const L=smooth([[k*30,108],[k*120,130],[k*150,300],[k*60,420],[k*40,300]],true,.3);cel(L,CO,COS,[k,0],{b:[-150,108,300,312],lw:2.4})});
 [240,320,400,480,560].forEach(y=>S(pE(0,y,6,6),GD,{lw:1.4}));
 // cravat
 S(smooth([[-34,108],[34,108],[24,170],[0,220],[-24,170]],true,.4),'#f2ece0',{lw:2});S(pE(0,140,8,8),'#c84a5a',{lw:1.4});
 // chain of tiny memory jars
 c.strokeStyle=GD;c.lineWidth=3;c.beginPath();c.moveTo(-100,420);c.quadraticCurveTo(0,480,100,420);c.stroke();[['-60','255,200,120'],['0','200,140,255'],['60','150,240,200']].forEach(([x,col],i)=>jarS(+x,470+(i===1?14:0),.55,col));
 // the Silk
 const sx=-14,sy=300,fl=o&&o.silk;const g=c.createRadialGradient(sx,sy,0,sx,sy,fl?320:80);g.addColorStop(0,fl?'rgba(240,245,255,.85)':'rgba(240,245,255,.6)');g.addColorStop(1,'rgba(240,245,255,0)');c.fillStyle=g;c.fillRect(sx-320,sy-320,640,640);
 c.save();c.lineCap='round';c.shadowColor='#e8f0ff';c.shadowBlur=18;c.strokeStyle='#fff';c.lineWidth=4;for(let k=0;k<(fl?8:3);k++){const a=-1.6+k*(fl?.42:.9);c.beginPath();c.moveTo(sx,sy);c.bezierCurveTo(sx+Math.cos(a)*60,sy+Math.sin(a)*60-20,sx+Math.cos(a)*100,sy+Math.sin(a)*100+20,sx+Math.cos(a)*(fl?260:90),sy+Math.sin(a)*(fl?260:90));c.stroke()}c.restore();
 hand(-132,556,.1,1,'#e8d0c0',true);jarS(206,110,1.1,'140,190,255');hand(202,118,3.1,1,'#e8d0c0',false)}
// ===================== MISSUS KETTLE =====================
const KTP={skin:'#e8c4a8',skinS:'rgba(150,85,60,.3)',iris:'#7a6a5a',line:'#2a1814',brow:'#8a8480',face:FACE_OLD,neck:26,ear:64,
 back:()=>{cel(smooth([[-74,-80],[74,-80],[82,30],[-82,30]]),'#a8a4a0','rgba(0,0,0,.3)',[1,0],{b:[-82,-80,164,110],lw:2.4})},
 face2:o=>{eyelash();c.strokeStyle='rgba(140,90,70,.45)';c.lineWidth=1.6;[[-1],[1]].forEach(([k])=>{c.beginPath();c.moveTo(k*50,-2);c.lineTo(k*60,2);c.moveTo(k*52,6);c.lineTo(k*60,12);c.stroke();c.beginPath();c.moveTo(k*22,36);c.quadraticCurveTo(k*30,52,k*26,66);c.stroke()});
  if(o.hollowE)hollowEyes(faceY(FACE_OLD))},
 front:o=>{const H=new Path2D();H.moveTo(-74,-8);H.quadraticCurveTo(-86,-118,0,-120);H.quadraticCurveTo(86,-118,76,-8);H.quadraticCurveTo(60,-70,20,-76);H.quadraticCurveTo(0,-66,-20,-76);H.quadraticCurveTo(-60,-70,-74,-8);H.closePath();cel(H,'#b8b4b0','rgba(60,60,70,.35)',[1,1],{b:[-86,-120,172,112],lw:2.6,hi:'rgba(255,255,255,.3)'});
  c.strokeStyle='rgba(110,110,120,.5)';c.lineWidth=1.6;for(let i=0;i<8;i++){c.beginPath();c.moveTo(-60+i*16,-110);c.quadraticCurveTo(-50+i*16,-90,-56+i*15,-60);c.stroke()}
  S(pE(0,-138,40,32),'#a8a4a0',{lw:2.4});c.strokeStyle='rgba(110,110,120,.5)';c.beginPath();c.arc(0,-138,22,0,5);c.stroke();S(pR(-4,-176,8,30,3),'#6a4a2a',{lw:1.4})}};
function bodyKettle(){const DR='#4a5a7a',DS='rgba(0,0,20,.42)',SW='#8a5a6a';
 cel(smooth([[-120,560],[120,560],[190,1240],[-190,1240]],true,.3),DR,DS,[1,0],{b:[-190,560,380,680],lw:2.6,fn:()=>{c.strokeStyle='rgba(180,190,230,.12)';c.lineWidth=2;for(let x=-200;x<200;x+=22){c.beginPath();c.moveTo(x,560);c.lineTo(x*1.3,1240);c.stroke()}}});
 [[-1],[1]].forEach(([k])=>{const x=k*60;S(smooth([[x-40,1230],[x+44,1230],[x+60,1290],[x-50,1292]],true,.3),'#2a2026',{lw:2.4})});
 arm2(-1,[[-120,170],[-150,360],[-70,470]],[46,40,36],DR,DS);arm2(1,[[120,170],[150,360],[80,470]],[46,40,36],DR,DS);
 torso([[-30,110],[-100,124],[-130,160],[-134,340],[-120,560],[0,570],[120,560],[134,340],[130,160],[100,124],[30,110]],DR,DS,[-134,110,268,460]);
 const AP=smooth([[-90,300],[90,300],[120,1140],[-120,1140]],true,.25);cel(AP,'#ece4d0','rgba(120,100,70,.3)',[1,0],{b:[-120,300,240,840],lw:2.4});stitch(smooth([[-76,320],[76,320],[104,1120],[-104,1120]],true,.25),'rgba(140,120,90,.6)',1.6);
 const SH=new Path2D();SH.moveTo(-170,180);SH.quadraticCurveTo(0,90,170,180);SH.lineTo(140,380);SH.quadraticCurveTo(0,330,-140,380);SH.closePath();cel(SH,SW,'rgba(50,10,30,.42)',[1,0],{b:[-170,90,340,290],lw:2.6,fn:()=>{c.strokeStyle='rgba(255,220,230,.18)';c.lineWidth=2;for(let i=-30;i<30;i++){c.beginPath();c.moveTo(i*14,90);c.lineTo(i*14+120,400);c.stroke()}}});
 for(let x=-130;x<=130;x+=20){c.strokeStyle='#6a3a4a';c.lineWidth=4;c.beginPath();c.moveTo(x,380-Math.abs(x)*.25+(Math.abs(x)>100?-10:0));c.lineTo(x+2,410-Math.abs(x)*.25);c.stroke()}
 // teacup in both hands
 c.save();c.translate(0,470);S(pR(-40,-34,80,56,12),'#f2efe4',{lw:2.4});c.strokeStyle=OL;c.lineWidth=5;c.beginPath();c.arc(44,-8,14,-1.4,1.4);c.stroke();S(pE(0,24,60,10),'#f2efe4',{lw:2});c.strokeStyle='rgba(200,220,240,.75)';c.lineWidth=3;[[-14],[10]].forEach(([a])=>{c.beginPath();c.moveTo(a,-40);c.quadraticCurveTo(a+14,-70,a,-100);c.stroke()});c.restore();
 hand(-70,470,-1.2,.95,'#e8c4a8',true);hand(70,470,1.2,.95,'#e8c4a8',true)}
// ===================== OLD BRANN =====================
const BRP={skin:'#d8b090',skinS:'rgba(140,80,50,.34)',iris:'#5a6a7a',line:'#2a1814',brow:'#e8e4dc',face:FACE_OLD,neck:30,ear:66,
 face2:o=>{c.strokeStyle='rgba(120,70,50,.45)';c.lineWidth=1.8;[[-1],[1]].forEach(([k])=>{c.beginPath();c.moveTo(k*50,0);c.lineTo(k*62,4);c.moveTo(k*52,8);c.lineTo(k*62,14);c.stroke()});c.beginPath();c.moveTo(-30,-52);c.quadraticCurveTo(0,-58,30,-52);c.stroke();
  if(o.hollowE)hollowEyes(faceY(FACE_OLD))},
 front:o=>{const BD=new Path2D();BD.moveTo(-66,10);BD.quadraticCurveTo(-70,130,0,160);BD.quadraticCurveTo(70,130,66,10);BD.quadraticCurveTo(56,46,34,50);BD.quadraticCurveTo(26,70,0,70);BD.quadraticCurveTo(-26,70,-34,50);BD.quadraticCurveTo(-56,46,-66,10);BD.closePath();cel(BD,'#ece8e0','rgba(90,90,100,.3)',[1,0],{b:[-70,10,140,150],lw:2.4});
  c.strokeStyle='rgba(140,140,150,.55)';c.lineWidth=1.4;for(let i=0;i<9;i++){c.beginPath();c.moveTo(-48+i*12,60);c.quadraticCurveTo(-44+i*12,100,-36+i*9,146);c.stroke()}
  const MU=new Path2D();MU.moveTo(-40,46);MU.quadraticCurveTo(-20,34,0,42);MU.quadraticCurveTo(20,34,40,46);MU.quadraticCurveTo(30,56,0,50);MU.quadraticCurveTo(-30,56,-40,46);MU.closePath();cel(MU,'#f2eee6','rgba(90,90,100,.3)',[1,0],{b:[-40,34,80,22],lw:2});
  c.save();c.translate(36,70);c.rotate(.3);S(pR(0,-5,70,10,5),'#5a3a20',{lw:2});S(pR(60,-30,26,30,6),'#5a3a20',{lw:2});c.restore();
  const KC=new Path2D();KC.moveTo(-86,-44);KC.quadraticCurveTo(-90,-150,0,-152);KC.quadraticCurveTo(90,-150,88,-44);KC.closePath();cel(KC,'#3a4a6a','rgba(0,0,30,.45)',[1,1],{b:[-90,-152,178,108],edge:.6,lw:2.8,fn:()=>{c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=3;for(let x=-90;x<90;x+=12){c.beginPath();c.moveTo(x,-160);c.lineTo(x,-40);c.stroke()}}});S(pR(-92,-62,184,32,10),'#2a3a5a',{lw:2.4});
  c.fillStyle='#ece8e0';[[-80,-20],[82,-24]].forEach(([x,y])=>{c.beginPath();c.ellipse(x,y,10,18,0,0,7);c.fill()})}};
function bodyBrann(){const OK='#6a6a3a',OKS='rgba(20,20,0,.45)';
 legs([72,62],'#3a3a2e','rgba(0,0,10,.42)','#2a1e16');
 arm2(-1,[[-150,160],[-180,370],[-164,540]],[56,50,44],OK,OKS);arm2(1,[[150,160],[180,370],[150,500]],[56,50,44],OK,OKS);
 torso([[-40,104],[-120,120],[-170,150],[-180,340],[-170,560],[-190,860],[0,870],[190,860],[170,560],[180,340],[170,150],[120,120],[40,104]],OK,OKS,[-190,104,380,770],{hi:'rgba(255,255,200,.18)',fn:()=>{c.strokeStyle='rgba(255,255,220,.12)';c.lineWidth=3;for(let y=200;y<860;y+=60){c.beginPath();c.moveTo(-180,y);c.quadraticCurveTo(0,y+20,180,y);c.stroke()}}});
 [[-1],[1]].forEach(([k])=>S(PS(`M${k*40} 104 L${k*130} 124 L${k*100} 260 L${k*20} 200 Z`),'#5a5a30',{lw:2.2}));
 [260,360,460,560].forEach(y=>S(pR(-14,y,28,18,4),'#b8a060',{lw:1.6}));
 c.strokeStyle='#c8b890';c.lineWidth=5;c.beginPath();c.moveTo(-160,520);c.quadraticCurveTo(-100,600,-60,700);c.stroke();
 hand(-164,540,.05,1.1,'#d8b090',true);hand(150,500,.4,1.1,'#d8b090',true)}
// ===================== THE USHER (custom porcelain head) =====================
function headUsher(o){c.save();c.rotate(o.tilt?.5:0);
 cel(smooth([[-26,40],[26,40],[30,140],[-30,140]]),'#f4f0ea','rgba(120,110,110,.3)',[0,-1],{b:[-30,40,60,100],edge:0});
 const F=pE(0,-10,104,100);cel(F,'#f6f2ec','rgba(150,130,130,.3)',[1,1],{b:[-104,-110,208,200],edge:.62,hi:'rgba(255,255,255,.85)'});
 c.fillStyle='rgba(230,120,130,.4)';[[-56,30],[56,30]].forEach(([x,y])=>{c.beginPath();c.ellipse(x,y,22,12,0,0,7);c.fill()});
 c.strokeStyle='#16100e';c.lineCap='round';c.lineWidth=6;const ey=o.eyesOpen?-14:-10;
 [[-38],[38]].forEach(([x])=>{if(o.eyesOpen){c.fillStyle='#16100e';c.beginPath();c.arc(x,ey,10,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x-3,ey-3,3,0,7);c.fill()}else if(o.sad){c.beginPath();c.arc(x,ey+10,16,Math.PI*1.15,Math.PI*1.85,false);c.stroke()}else{c.beginPath();c.arc(x,ey+8,18,Math.PI*1.1,Math.PI*1.9);c.stroke()}});
 if(o.brow){c.lineWidth=4;[[-1],[1]].forEach(([k])=>{c.beginPath();c.moveTo(k*20,-44+(o.brow==='angry'?10:0));c.lineTo(k*56,-50-(o.brow==='angry'?6:-6));c.stroke()})}
 const m=o.mouth||'smile';c.fillStyle='#b01a2a';c.lineWidth=3;
 if(m==='smile'){c.beginPath();c.moveTo(-50,30);c.quadraticCurveTo(0,90,50,30);c.quadraticCurveTo(0,56,-50,30);c.fill();c.stroke()}
 else if(m==='beam'){c.beginPath();c.moveTo(-62,24);c.quadraticCurveTo(0,110,62,24);c.quadraticCurveTo(0,50,-62,24);c.fill();c.stroke();c.save();c.beginPath();c.moveTo(-62,24);c.quadraticCurveTo(0,110,62,24);c.quadraticCurveTo(0,50,-62,24);c.clip();c.fillStyle='#fff';c.fillRect(-70,26,140,16);c.restore()}
 else if(m==='o'){c.beginPath();c.ellipse(0,50,14,20,0,0,7);c.fill();c.stroke()}
 else if(m==='flat'){c.beginPath();c.moveTo(-36,50);c.lineTo(36,50);c.stroke()}
 else if(m==='tiny'){c.beginPath();c.moveTo(-20,48);c.quadraticCurveTo(0,62,20,48);c.stroke()}
 if(o.crack||o.shatter){c.save();c.clip(F);c.strokeStyle='#16100e';c.lineWidth=4;c.beginPath();c.moveTo(-20,-110);c.lineTo(-6,-50);c.lineTo(-30,-14);c.lineTo(-12,30);c.lineTo(-40,90);c.moveTo(-6,-50);c.lineTo(30,-40);c.stroke();
  if(o.shatter){const Hh=new Path2D();Hh.moveTo(-6,-50);Hh.lineTo(-30,-14);Hh.lineTo(-12,30);Hh.lineTo(30,10);Hh.lineTo(30,-40);Hh.closePath();c.fillStyle='#0c0810';c.fill(Hh);c.fillStyle='#ff4a4a';c.shadowColor='#ff4a4a';c.shadowBlur=12;c.beginPath();c.arc(6,-14,6,0,7);c.fill()}c.restore()}
 if(o.dark)seriousShade(F,[[-38,-6],[38,-6]]);
 c.lineWidth=3.4;c.strokeStyle=OL;c.stroke(F);
 // pillbox hat + chin strap
 c.save();c.translate(10,-108);c.rotate(.08);cel(pR(-60,-36,120,46,10),'#a01828','rgba(40,0,0,.45)',[1,0],{b:[-60,-36,120,46],lw:2.6,hi:'rgba(255,180,180,.25)'});S(pR(-60,-8,120,14,4),'#d8b048',{lw:2});c.restore();
 c.strokeStyle='#d8b048';c.lineWidth=3;c.beginPath();c.moveTo(-90,-80);c.quadraticCurveTo(-110,40,-40,94);c.stroke();c.restore()}
function bodyUsher(){const RD='#a01828',RDS='rgba(40,0,10,.45)',GD='#d8b048';
 legs([62,52],'#141216','rgba(255,255,255,.05)','#2a1a1a');[[-1],[1]].forEach(([k])=>{c.strokeStyle=GD;c.lineWidth=6;c.beginPath();c.moveTo(k*104,640);c.lineTo(k*92,1230);c.stroke()});
 // flashlight beam (viewer right)
 c.save();const g=c.createLinearGradient(220,300,520,240);g.addColorStop(0,'rgba(255,245,200,.5)');g.addColorStop(1,'rgba(255,245,200,0)');c.fillStyle=g;c.beginPath();c.moveTo(236,300);c.lineTo(560,180);c.lineTo(560,440);c.closePath();c.fill();c.restore();
 arm2(-1,[[-140,160],[-164,370],[-130,540]],[48,42,38],RD,RDS);arm2(1,[[140,160],[200,270],[226,300]],[48,42,38],RD,RDS);
 const T=torso([[-30,104],[-110,118],[-150,150],[-156,330],[-140,560],[-150,640],[0,650],[150,640],[140,560],[156,330],[150,150],[110,118],[30,104]],RD,RDS,[-156,104,312,546],{hi:'rgba(255,170,170,.15)'});
 [[-1],[1]].forEach(([k])=>{c.strokeStyle=GD;c.lineWidth=5;c.beginPath();c.moveTo(k*30,110);c.lineTo(k*44,640);c.stroke()});[200,280,360,440,520].forEach(y=>{[[-1],[1]].forEach(([k])=>S(pE(k*72,y,9,9),GD,{lw:1.6}))});
 S(PS('M-30 104 L30 104 L0 150 Z'),'#f6f4ee',{lw:2});S(PS('M-14 118 L14 118 L8 148 L-8 148 Z'),'#141216',{lw:1.6});S(pR(-156,600,312,26,6),'#141216',{lw:2});
 [[-1],[1]].forEach(([k])=>{S(pE(k*150,170,40,22),GD,{lw:2});c.strokeStyle='#b8903a';c.lineWidth=2;for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(k*150+i*9,186);c.lineTo(k*150+i*10,204);c.stroke()}});
 hand(-130,540,.05,1.05,'#f6f4ee',false);S(pR(212,280,50,34,8),'#3a3a44',{lw:2});S(pR(258,276,16,42,4),'#ffe8a0',{lw:2});hand(222,300,-1.6,1,'#f6f4ee',true)}
// ---------- hook into drawChar ----------
{const _dc1=drawChar;drawChar=function(who,ex={},x=350,y=210,s=1){
 const D={pip:[bodyPip,PIPP,-30,1.0,1],rw:[bodyRowdy,RWP,-36,.86],gk:[bodyGarrick,GKP,-40,.86],os:[bodyOssian,OSP,-30,.86],kt:[bodyKettle,KTP,-30,.9],br:[bodyBrann,BRP,-34,.88],us:[bodyUsher,null,-34,.92]}[who];
 if(!D)return _dc1(who,ex,x,y,s);c.save();c.translate(x,y);c.scale(s,s);if(D[4]){c.translate(0,250);c.scale(.81,.81)}D[0](ex);c.save();c.translate(0,D[2]);c.scale(D[3],D[3]);if(D[1])headY(ex,D[1]);else headUsher(ex);c.restore();c.restore()}}
const CH1HEAD={pip:PIPP,rw:RWP,gk:GKP,os:OSP,kt:KTP,br:BRP};


const idCard=(function(){
function P(pts){const p=new Path2D();pts.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));p.closePath();return p}
function SF(p,col,lw=3){c.fillStyle=col;c.fill(p);c.lineWidth=lw;c.strokeStyle='#18141a';c.lineJoin='round';c.stroke(p)}
function shade(p,a=.22){c.save();c.clip(p);const g=c.createLinearGradient(-200,0,200,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.55,'rgba(0,0,0,0)');g.addColorStop(.56,`rgba(0,0,0,${a})`);g.addColorStop(1,`rgba(0,0,0,${a})`);c.fillStyle=g;c.fillRect(-300,0,600,700);c.restore()}
function shoulders(W,col,top=128){const p=new Path2D();p.moveTo(-46,top);p.quadraticCurveTo(-W*.75,top+6,-W,top+60);p.lineTo(-W-14,640);p.lineTo(W+14,640);p.lineTo(W,top+60);p.quadraticCurveTo(W*.75,top+6,46,top);p.closePath();SF(p,col);shade(p);return p}
// ---- casual outfits (head-local coordinates: neck ~40..140, shoulders ~140+) ----
const OUT={
 bd(){// off-white tee under an open teal overshirt
  shoulders(196,'#2a7088');const tee=P([[-62,128],[62,128],[80,640],[-80,640]]);SF(tee,'#ece6d8');shade(tee,.12);
  c.strokeStyle='#18141a';c.lineWidth=3;c.beginPath();c.moveTo(-46,132);c.quadraticCurveTo(0,176,46,132);c.stroke();
  [[-1],[1]].forEach(([k])=>{const L=P([[k*52,126],[k*96,150],[k*92,260],[k*70,640],[k*64,640],[k*70,170]]);SF(L,'#225a6e',2.6);c.fillStyle='#e8a030';c.beginPath();c.arc(k*88,330,5,0,7);c.fill()});
  c.strokeStyle='rgba(0,0,0,.18)';c.lineWidth=2;for(let x=-190;x<200;x+=22){c.beginPath();c.moveTo(x,150);c.lineTo(x,640);c.stroke()}},
 ps(){// purple hoodie with orange drawstrings, hood bunched behind the neck
  const hood=new Path2D();hood.moveTo(-96,140);hood.quadraticCurveTo(-110,88,-70,84);hood.lineTo(70,84);hood.quadraticCurveTo(110,88,96,140);hood.closePath();SF(hood,'#4a2266');
  shoulders(170,'#5a2a7a');c.fillStyle='#2a1238';c.beginPath();c.ellipse(0,140,52,18,0,0,7);c.fill();
  [-14,14].forEach(x=>{c.strokeStyle='#18141a';c.lineWidth=7;c.beginPath();c.moveTo(x,148);c.quadraticCurveTo(x*1.4,220,x*.9,290);c.stroke();c.strokeStyle='#e8782a';c.lineWidth=4.5;c.stroke();c.fillStyle='#e0b040';c.beginPath();c.arc(x*.9,292,5,0,7);c.fill()});
  const pk=P([[-90,420],[90,420],[110,520],[-110,520]]);SF(pk,'#4e2470',2.4)},
 wm(){// long hair behind, black knit sweater with a white Peter Pan collar and a red ribbon
  const H=new Path2D();H.moveTo(-120,-40);H.quadraticCurveTo(-150,200,-170,640);H.lineTo(170,640);H.quadraticCurveTo(150,200,120,-40);H.closePath();SF(H,'#16141e');
  c.save();c.clip(H);c.strokeStyle='rgba(170,170,230,.18)';c.lineWidth=2;for(let x=-170;x<180;x+=14){c.beginPath();c.moveTo(x*.7,0);c.quadraticCurveTo(x,300,x*1.05,640);c.stroke()}c.restore();
  shoulders(132,'#1c1a24');c.strokeStyle='rgba(255,255,255,.07)';c.lineWidth=2;for(let x=-130;x<140;x+=10){c.beginPath();c.moveTo(x,170);c.lineTo(x,640);c.stroke()}
  [[-1],[1]].forEach(([k])=>{const C=new Path2D();C.moveTo(0,140);C.quadraticCurveTo(k*60,132,k*70,150);C.quadraticCurveTo(k*66,186,0,176);C.closePath();SF(C,'#f4f0e8',2.4)});
  SF(pE(-16,176,16,9),'#c41e3a',2.2);SF(pE(16,176,16,9),'#c41e3a',2.2);SF(pE(0,176,7,7),'#9a1428',2);
  // hair strands in front of the shoulders
  [[-1],[1]].forEach(([k])=>{const F=new Path2D();F.moveTo(k*96,40);F.quadraticCurveTo(k*126,200,k*112,420);F.lineTo(k*94,400);F.quadraticCurveTo(k*104,200,k*78,60);F.closePath();SF(F,'#16141e',2.4)})},
 hl(){// charcoal V-neck sweater over a white shirt, collar out
  shoulders(178,'#3a3a44');const V=P([[-40,128],[40,128],[0,250]]);SF(V,'#f2f0ea',2.6);
  [[-1],[1]].forEach(([k])=>SF(P([[0,140],[k*44,126],[k*52,160],[k*14,170]]),'#f8f6f0',2.2));
  SF(P([[-6,150],[6,150],[10,236],[0,250],[-10,236]]),'#8a1a26',2);
  c.strokeStyle='rgba(255,255,255,.06)';c.lineWidth=2;for(let y=280;y<640;y+=12){c.beginPath();c.moveTo(-200,y);c.lineTo(200,y);c.stroke()}}};
const CARDS=[
 {k:'hl',name:'HALIM',id:'ID: PWC-0000000000000004',bg:['#4a3a14','#1a1406'],line:'#7a6a3a'},
 {k:'bd',name:'BALDRIC',id:'ID: PWC-0000000000000001',bg:['#163848','#08141c'],line:'#3a6a7a'},
 {k:'ps',name:'PATCHESON',id:'ID: PWC-0000000000000002',bg:['#4a1424','#16060c'],line:'#7a3a4a'},
 {k:'wm',name:'WHISPERWYN',id:'ID: PWC-0000000000000003',bg:['#1c2050','#080a1c'],line:'#4a4e7a'}];

function idCard(k,CW,CHh){const C=CARDS.find(q=>q.k===k);
 c.save();c.beginPath();c.rect(0,0,CW,CHh);c.clip();
 const g=c.createLinearGradient(0,0,0,CHh);g.addColorStop(0,C.bg[0]);g.addColorStop(1,C.bg[1]);c.fillStyle=g;c.fillRect(0,0,CW,CHh);
 c.strokeStyle=C.line;c.globalAlpha=.55;for(let y=110;y<CHh;y+=34){c.lineWidth=(y-110)%68?1:2.4;c.beginPath();c.moveTo(0,y);c.lineTo(CW,y);c.stroke()}c.globalAlpha=1;
 const lg=c.createRadialGradient(CW/2,60,10,CW/2,120,260);lg.addColorStop(0,'rgba(255,250,230,.28)');lg.addColorStop(1,'rgba(255,250,230,0)');c.fillStyle=lg;c.fillRect(0,0,CW,CHh);
 c.save();c.translate(CW/2,250);c.scale(.62,.62);OUT[C.k]();
 if(C.k==='hl'){c.save();c.translate(0,-28);c.scale(1.18,1.18);plushHead({},0,0);c.restore()}
 else if(C.k==='bd')headY({mouth:'neutral'},BDP);
 else if(C.k==='ps'){window.NOCROWN=1;headY({mouth:'smirk'},PSP);window.NOCROWN=0}
 else{c.save();c.translate(0,-14);c.scale(1.14,1.14);head({who:'wm',backHair:null,frontHair:null,...TL.wm,mouth:'tiny'});faceA('fem2');c.restore()}
 c.restore();
 let s=CARDS.indexOf(C)*97+5;const r=()=>((s=s*16807%2147483647)/2147483647);for(let n=0;n<1400;n++){c.fillStyle=`rgba(${r()<.5?'255,255,255':'0,0,0'},.06)`;c.fillRect(r()*CW,r()*CHh,1.5,1.5)}
 const vg=c.createRadialGradient(CW/2,CHh/2,CHh*.3,CW/2,CHh/2,CHh*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.6)');c.fillStyle=vg;c.fillRect(0,0,CW,CHh);
 c.fillStyle='#c4141c';c.fillRect(18,26,CW-36,46);c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.font="bold 38px 'Oswald','Liberation Sans Narrow',Arial";c.fillText('PATCHWORK',CW/2,50);
 c.font="15px 'Oswald','Liberation Sans Narrow',Arial";c.fillStyle='rgba(255,255,255,.85)';c.fillText(C.id,CW/2,86);
 let fs=58;c.font=`bold ${fs}px 'Oswald','Liberation Sans Narrow',Arial`;while(c.measureText(C.name).width>CW-30){fs-=2;c.font=`bold ${fs}px 'Oswald','Liberation Sans Narrow',Arial`}
 c.lineWidth=8;c.strokeStyle='rgba(0,0,0,.75)';c.strokeText(C.name,CW/2,CHh-44);c.fillStyle='#f4f0e6';c.fillText(C.name,CW/2,CHh-44);c.textBaseline='alphabetic';
 c.restore();c.strokeStyle='#000';c.lineWidth=3;c.strokeRect(0,0,CW,CHh)}
return idCard;
})();
return {drawChar,halimVR,plushHead,idCard,headY,headUsher,TL};})();
