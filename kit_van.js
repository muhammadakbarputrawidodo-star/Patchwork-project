const VAN=(function(){
// ===== Patchwork Company: logo + Bobbin the sentient van =====
const PC={Y:'#e0a82e',YD:'#b07c18',YL:'#f2cf6a',BR:'#2a1c16',CR:'#f2e6c8',RD:'#9a2230',BS:'#c8963a',BSL:'#f0d48a',GL:'#a8d4e0',OUT:'#1a120e'};
function F(p,col,lw=3,out=PC.OUT){c.fillStyle=col;c.fill(p);if(lw){c.lineWidth=lw;c.strokeStyle=out;c.lineJoin='round';c.stroke(p)}}
function RRp(x,y,w,h,r){const p=new Path2D();p.roundRect(x,y,w,h,r);return p}
function stitches(p,col='rgba(42,28,22,.7)',lw=2,dash=[7,6],inset=0){c.save();c.setLineDash(dash);c.strokeStyle=col;c.lineWidth=lw;c.stroke(p);c.restore()}
// ---------- LOGO ----------
// a stitched square patch split into four patchwork quarters, a threaded needle whose thread loops into a "P"
function logo(s=1,{mono=false}={}){c.save();c.scale(s,s);
 const R=88;const P=RRp(-R,-R,2*R,2*R,22);
 F(P,mono?PC.BR:PC.BR,4);
 c.save();c.clip(P);
 const q=[[PC.Y,-R,-R],[PC.YL,0,-R],[PC.YD,-R,0],[PC.Y,0,0]];if(!mono)q.forEach(([col,x,y])=>{c.fillStyle=col;c.fillRect(x+(x<0?8:0),y+(y<0?8:0),R-8,R-8)});
 else{c.fillStyle=PC.CR;c.fillRect(-R+8,-R+8,2*R-16,2*R-16)}
 c.restore();
 const inner=RRp(-R+8,-R+8,2*R-16,2*R-16,16);stitches(inner,PC.BR,3,[9,7]);
 c.save();c.setLineDash([6,6]);c.strokeStyle=PC.BR;c.lineWidth=2.4;c.beginPath();c.moveTo(0,-R+12);c.lineTo(0,R-12);c.moveTo(-R+12,0);c.lineTo(R-12,0);c.stroke();c.restore();
 // thread: from needle eye loops into a P bowl, tail sweeps down
 c.save();c.lineCap='round';c.lineJoin='round';
 const thread=()=>{c.beginPath();c.moveTo(-18,62);c.lineTo(-18,-46);c.bezierCurveTo(-18,-64,46,-66,46,-24);c.bezierCurveTo(46,10,-4,12,-18,-6);c.moveTo(-18,62);c.quadraticCurveTo(-24,78,-48,70)};
 c.strokeStyle=PC.BR;c.lineWidth=16;thread();c.stroke();c.strokeStyle=mono?PC.BR:PC.RD;c.lineWidth=9;thread();c.stroke();c.restore();
 // needle diagonal through the patch
 c.save();c.rotate(-.78);const N=new Path2D();N.moveTo(-96,0);N.lineTo(70,-7);N.quadraticCurveTo(84,0,70,7);N.closePath();F(N,'#d8dce4',3);
 c.fillStyle=PC.BR;c.beginPath();c.ellipse(54,0,10,3.2,0,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=1.6;c.beginPath();c.moveTo(-80,-2);c.lineTo(40,-5);c.stroke();c.restore();
 c.restore()}
function logoLockup(s=1,col=PC.BR){c.save();c.scale(s,s);logo(1);c.fillStyle=col;c.textAlign='center';c.font='bold 46px Georgia';c.fillText('PATCHWORK',0,150);c.font='600 22px Georgia';c.save();c.letterSpacing='12px';c.fillText('COMPANY',6,182);c.restore();c.restore()}
// ---------- VAN (side view, facing right) ----------
function bobbinSide(rot=0){
 // shadow
 c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(0,8,430,22,0,0,7);c.fill();
 // roof rack + giant bobbin
 F(RRp(-300,-372,520,14,5),PC.BR,2.6);[-260,-110,40,180].forEach(x=>F(RRp(x,-360,10,22,2),PC.BR,2));
 c.save();c.translate(-40,-420);
 F(RRp(-170,-48,26,96,8),'#7a4a24',3);F(RRp(144,-48,26,96,8),'#7a4a24',3);
 const T=RRp(-146,-36,290,72,6);F(T,PC.RD,3);c.save();c.clip(T);c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=2;for(let x=-160;x<160;x+=9){c.beginPath();c.moveTo(x,-40);c.lineTo(x+20,40);c.stroke()}c.fillStyle='rgba(255,255,255,.18)';c.fillRect(-146,-30,290,10);c.restore();
 // loose thread tail fluttering back
 c.strokeStyle=PC.RD;c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(-146,20);c.bezierCurveTo(-200,30,-220,-20,-280,0);c.bezierCurveTo(-320,14,-330,-10,-360,-4);c.stroke();c.restore();
 // body
 const B=new Path2D();B.moveTo(-390,-70);B.lineTo(-392,-330);B.quadraticCurveTo(-390,-358,-360,-360);B.lineTo(200,-360);B.quadraticCurveTo(270,-356,300,-300);B.lineTo(352,-200);B.quadraticCurveTo(400,-190,404,-150);B.lineTo(406,-70);B.closePath();
 F(B,PC.Y,4);
 c.save();c.clip(B);
 // patchwork panels with stitched seams
 const patches=[[-392,-360,150,120,PC.YL],[-242,-360,190,90,PC.Y],[-52,-360,130,110,PC.YD],[-392,-240,120,90,PC.Y],[-140,-150,170,90,PC.YL],[30,-160,110,100,PC.YD],[200,-180,220,120,PC.Y]];
 patches.forEach(([x,y,w,h,col])=>{c.fillStyle=col;c.fillRect(x,y,w,h);const r=new Path2D();r.rect(x+6,y+6,w-12,h-12);stitches(r,'rgba(42,28,22,.55)',2,[7,6])});
 // fabric weave texture
 c.strokeStyle='rgba(120,80,20,.12)';c.lineWidth=1;for(let y=-360;y<-60;y+=6){c.beginPath();c.moveTo(-400,y);c.lineTo(410,y);c.stroke()}
 // lower wood skirt
 c.fillStyle='#7a4a24';c.fillRect(-400,-130,820,62);c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=2;for(let y=-120;y<-70;y+=14){c.beginPath();c.moveTo(-400,y);c.lineTo(420,y);c.stroke()}
 c.fillStyle='rgba(0,0,0,.18)';c.fillRect(-400,-360,820,18);
 c.restore();
 // brass trim lines
 c.strokeStyle=PC.BS;c.lineWidth=6;c.beginPath();c.moveTo(-392,-132);c.lineTo(406,-132);c.stroke();c.strokeStyle=PC.BSL;c.lineWidth=2;c.stroke();
 // windows: rear, middle, driver
 const W1=RRp(-370,-330,130,92,12),W2=RRp(-220,-330,150,92,12);
 const W3=new Path2D();W3.moveTo(150,-330);W3.lineTo(210,-330);W3.quadraticCurveTo(262,-326,284,-280);W3.lineTo(318,-206);W3.lineTo(150,-206);W3.closePath();
 [W1,W2,W3].forEach(w=>{F(w,PC.GL,4);c.save();c.clip(w);const g=c.createLinearGradient(0,-330,0,-200);g.addColorStop(0,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(40,80,100,.25)');c.fillStyle=g;c.fillRect(-400,-340,800,140);c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=6;c.beginPath();c.moveTo(-400,-200);c.lineTo(-200,-400);c.moveTo(-60,-200);c.lineTo(140,-400);c.moveTo(220,-200);c.lineTo(300,-300);c.stroke();c.restore();
  c.strokeStyle=PC.BS;c.lineWidth=3;c.stroke(w)});
 // curtain in the rear window
 c.save();c.clip(W1);c.fillStyle=PC.RD;c.beginPath();c.moveTo(-370,-330);c.quadraticCurveTo(-330,-290,-345,-238);c.lineTo(-370,-238);c.closePath();c.fill();c.restore();
 // sliding door outline + handle
 const D=RRp(-40,-340,170,270,10);c.save();c.lineWidth=3;c.strokeStyle='rgba(26,18,14,.85)';c.stroke(D);c.restore();F(RRp(100,-210,20,8,3),PC.BS,2);
 // front door line + mirror
 c.strokeStyle='rgba(26,18,14,.85)';c.lineWidth=3;c.beginPath();c.moveTo(140,-340);c.lineTo(140,-70);c.stroke();F(RRp(320,-250,28,18,5),PC.BS,2.4);c.strokeStyle=PC.OUT;c.lineWidth=3;c.beginPath();c.moveTo(318,-242);c.lineTo(300,-236);c.stroke();
 // company logo on the side door
 c.save();c.translate(-318,-186);logo(.46);c.restore();
 c.save();c.fillStyle=PC.BR;c.font='bold 30px Georgia';c.fillText('PATCHWORK',-262,-186);c.font='600 16px Georgia';c.letterSpacing='9px';c.fillText('COMPANY',-260,-160);c.restore();
 // headlight eye (side) + grille hint
 c.save();c.translate(396,-176);F(new Path2D('M-14,-26 Q14,-28 14,0 Q14,28 -14,26 Z'),PC.BS,3);c.fillStyle='#fff8d8';c.beginPath();c.ellipse(2,0,9,20,0,0,7);c.fill();c.fillStyle='#2a1c16';c.beginPath();c.ellipse(6,2,4,9,0,0,7);c.fill();c.restore();
 // bumpers
 F(RRp(370,-84,52,22,8),PC.BS,3);F(RRp(-410,-84,40,22,8),PC.BS,3);
 // exhaust puff of thread-smoke
 c.strokeStyle='rgba(200,190,170,.7)';c.lineWidth=4;c.lineCap='round';[0,1,2].forEach(i=>{c.beginPath();c.arc(-430-i*26,-60-i*12,10+i*5,0,Math.PI*1.6);c.stroke()});
 // wheels
 [-250,250].forEach(x=>{c.save();c.translate(x,-50);c.rotate(rot);F(new Path2D('M0,-74 A74,74 0 1 1 -0.1,-74Z'),'#1c1816',4);F(new Path2D('M0,-44 A44,44 0 1 1 -0.1,-44Z'),PC.BS,3);c.strokeStyle=PC.BR;c.lineWidth=4;for(let i=0;i<8;i++){const a=i/8*6.283;c.beginPath();c.moveTo(Math.cos(a)*12,Math.sin(a)*12);c.lineTo(Math.cos(a)*40,Math.sin(a)*40);c.stroke()}F(new Path2D('M0,-14 A14,14 0 1 1 -0.1,-14Z'),PC.BR,2.4);
  c.strokeStyle='rgba(255,255,255,.08)';c.lineWidth=3;c.beginPath();c.arc(0,0,60,0,7);c.stroke();c.restore();
  // wheel arch
  c.save();c.strokeStyle=PC.OUT;c.lineWidth=5;c.beginPath();c.arc(x,-50,84,Math.PI*1.05,Math.PI*1.95);c.stroke();c.restore()});
 // antenna with tassel
 c.strokeStyle=PC.OUT;c.lineWidth=3;c.beginPath();c.moveTo(250,-356);c.lineTo(276,-440);c.stroke();c.fillStyle=PC.RD;c.beginPath();c.moveTo(276,-440);c.lineTo(266,-408);c.lineTo(290,-412);c.closePath();c.fill();c.stroke()}
// ---------- VAN (front view, with a face) ----------
function bobbinFront(mood='calm'){
 c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(0,8,220,18,0,0,7);c.fill();
 // spool on the roof
 c.save();c.translate(0,-418);F(RRp(-150,-30,30,64,8),'#7a4a24',3);F(RRp(120,-30,30,64,8),'#7a4a24',3);F(RRp(-120,-22,240,48,5),PC.RD,3);c.restore();
 F(RRp(-170,-372,340,14,5),PC.BR,2.6);
 const B=new Path2D();B.moveTo(-200,-70);B.lineTo(-196,-300);B.quadraticCurveTo(-190,-360,-130,-362);B.lineTo(130,-362);B.quadraticCurveTo(190,-360,196,-300);B.lineTo(200,-70);B.closePath();F(B,PC.Y,4);
 c.save();c.clip(B);c.fillStyle=PC.YL;c.fillRect(-200,-362,140,110);c.fillStyle=PC.YD;c.fillRect(80,-200,130,80);[[-200,-362,140,110],[80,-200,130,80]].forEach(([x,y,w,h])=>{const r=new Path2D();r.rect(x+6,y+6,w-12,h-12);stitches(r,'rgba(42,28,22,.55)',2)});
 c.fillStyle='#7a4a24';c.fillRect(-210,-128,420,60);c.restore();
 c.strokeStyle=PC.BS;c.lineWidth=6;c.beginPath();c.moveTo(-200,-130);c.lineTo(200,-130);c.stroke();
 // windshield (brow)
 const WS=new Path2D();WS.moveTo(-160,-336);WS.lineTo(160,-336);WS.quadraticCurveTo(176,-336,172,-318);WS.lineTo(160,-250);WS.lineTo(-160,-250);WS.lineTo(-172,-318);WS.quadraticCurveTo(-176,-336,-160,-336);WS.closePath();F(WS,PC.GL,4);
 c.save();c.clip(WS);c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=8;c.beginPath();c.moveTo(-120,-250);c.lineTo(-40,-340);c.moveTo(40,-250);c.lineTo(110,-340);c.stroke();c.restore();
 c.strokeStyle=PC.BS;c.lineWidth=3;c.stroke(WS);
 // wipers
 c.strokeStyle=PC.OUT;c.lineWidth=3;c.beginPath();c.moveTo(-70,-254);c.lineTo(-130,-300);c.moveTo(70,-254);c.lineTo(10,-300);c.stroke();
 // headlight eyes
 [-1,1].forEach(k=>{c.save();c.translate(k*118,-190);F(new Path2D('M0,-40 A40,40 0 1 1 -0.1,-40Z'),PC.BS,4);F(new Path2D('M0,-30 A30,30 0 1 1 -0.1,-30Z'),'#fff6d0',3);
  const g=c.createRadialGradient(0,0,2,0,0,60);g.addColorStop(0,'rgba(255,240,170,.5)');g.addColorStop(1,'rgba(255,240,170,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,60,0,7);c.fill();
  // pupil looks slightly toward the viewer's right, lids set by mood
  c.fillStyle=PC.BR;c.beginPath();c.ellipse(k*2+6,4,10,15,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(k*2+2,-2,3.4,0,7);c.fill();
  c.fillStyle=PC.Y;c.strokeStyle=PC.OUT;c.lineWidth=3;c.beginPath();
  if(mood==='calm'){c.moveTo(-42,-44);c.lineTo(42,-44);c.lineTo(42,-12+(k>0?2:0));c.quadraticCurveTo(0,-22,-42,-12);c.closePath();c.fill();c.beginPath();c.moveTo(-34,-14);c.quadraticCurveTo(0,-24,34,-14);c.stroke()}
  c.restore()});
 // grille = stitched smile
 const G=new Path2D();G.moveTo(-90,-128);G.quadraticCurveTo(0,-84,90,-128);G.lineTo(80,-110);G.quadraticCurveTo(0,-66,-80,-110);G.closePath();F(G,PC.BR,3);
 c.save();c.strokeStyle=PC.CR;c.lineWidth=3;for(let i=-4;i<=4;i++){const x=i*18,y=-103+Math.abs(i)*-3.2+(i*i)*.2;c.beginPath();c.moveTo(x-5,y-8);c.lineTo(x+5,y+4);c.stroke()}c.restore();
 // logo badge on the nose
 c.save();c.translate(0,-160);logo(.26);c.restore();
 // bumper + plate
 F(RRp(-210,-84,420,26,10),PC.BS,3);F(RRp(-46,-80,92,22,4),PC.CR,2.4);c.fillStyle=PC.BR;c.font='bold 15px Georgia';c.textAlign='center';c.fillText('BOBBIN',0,-63);
 // wheels peeking
 [-1,1].forEach(k=>{F(RRp(k*150-30,-70,60,70,14),'#1c1816',3)});
 // mirrors
 [-1,1].forEach(k=>{c.strokeStyle=PC.OUT;c.lineWidth=3;c.beginPath();c.moveTo(k*196,-260);c.lineTo(k*222,-264);c.stroke();F(RRp(k*222-(k<0?20:0),-276,20,30,5),PC.BS,2.4)})}

return {logo,logoLockup,bobbinFront,bobbinSide,PC};})();
