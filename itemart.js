// EXP training materials · four tiers · drawn in a 240×240 box centred on (0,0)
const ITEMDEF={
 t1:{n:'Loose Thread',tier:'I',exp:150,frame:['#6a4a2e','#2a1a10'],rim:'#c08a50',glow:'255,220,160'},
 t2:{n:'Wound Spool',tier:'II',exp:600,frame:['#3a5a78','#141e2c'],rim:'#a8c8e8',glow:'170,215,255'},
 t3:{n:'Brass Bobbin',tier:'III',exp:3000,frame:['#7a1a26','#2a0a10'],rim:'#e8b848',glow:'255,170,120'},
 t4:{n:'Golden Skein',tier:'IV',exp:9000,frame:['#5a3a8a','#1a0e30'],rim:'#ffe070',glow:'255,230,140'}};
function _star(x,y,r,col='#fff8d0',oc='rgba(200,150,40,.9)'){c.fillStyle=col;c.strokeStyle=oc;c.lineWidth=1.4;c.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4-Math.PI/2,rr=i%2?r*.28:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}c.closePath();c.fill();c.stroke()}
function _glow(r,rgb,a=.55){const g=c.createRadialGradient(0,0,4,0,0,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,7);c.fill()}
function _shadow(){c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(0,92,78,14,0,0,7);c.fill()}
function drawItemArt(k){c.save();c.lineCap='round';c.lineJoin='round';const D=ITEMDEF[k];_glow(120,D.glow,k==='t4'?.7:.35);_shadow();
 if(k==='t1'){// a loose coil of tan thread, frayed end and a little needle
  c.strokeStyle='#5a3a1c';c.lineWidth=9;for(let i=0;i<5;i++){c.beginPath();c.ellipse(-6+i*3,8-i*2,70-i*9,44-i*6,-.25+i*.12,0,7);c.stroke()}
  c.strokeStyle='#d8b070';c.lineWidth=6;for(let i=0;i<5;i++){c.beginPath();c.ellipse(-6+i*3,8-i*2,70-i*9,44-i*6,-.25+i*.12,0,7);c.stroke()}
  c.strokeStyle='rgba(255,240,200,.7)';c.lineWidth=2;for(let i=0;i<5;i++){c.beginPath();c.ellipse(-6+i*3,8-i*2,70-i*9,44-i*6,-.25+i*.12,3.6,5.2);c.stroke()}
  c.strokeStyle='#5a3a1c';c.lineWidth=8;c.beginPath();c.moveTo(56,30);c.bezierCurveTo(90,50,70,86,100,96);c.stroke();c.strokeStyle='#d8b070';c.lineWidth=5;c.stroke();
  c.strokeStyle='#d8b070';c.lineWidth=2;[[-6,4],[0,8],[6,2]].forEach(([dx,dy])=>{c.beginPath();c.moveTo(100,96);c.lineTo(108+dx,100+dy);c.stroke()});
  c.save();c.translate(-40,-58);c.rotate(-.7);c.fillStyle='#d8dce4';c.strokeStyle='#4a4e58';c.lineWidth=2.5;c.beginPath();c.moveTo(-4,-46);c.lineTo(4,-46);c.lineTo(2,40);c.lineTo(0,52);c.lineTo(-2,40);c.closePath();c.fill();c.stroke();c.fillStyle='#2a1a10';c.beginPath();c.ellipse(0,-36,1.6,6,0,0,7);c.fill();c.restore()}
 else if(k==='t2'){// wooden spool with sky-blue thread
  const W='#c89a62',WS='#8a5e30',TH='#5aa8e0';
  c.fillStyle=WS;c.beginPath();c.ellipse(0,64,70,20,0,0,7);c.fill();c.strokeStyle='#3a2410';c.lineWidth=3;c.stroke();
  const g=c.createLinearGradient(-56,0,56,0);g.addColorStop(0,'#2a6aa8');g.addColorStop(.45,'#8ad0ff');g.addColorStop(1,'#1e4e80');c.fillStyle=g;c.fillRect(-54,-52,108,114);c.strokeStyle='#123050';c.strokeRect(-54,-52,108,114);
  c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1.5;for(let y=-48;y<60;y+=6){c.beginPath();c.moveTo(-54,y);c.lineTo(54,y+3);c.stroke()}
  c.fillStyle=W;c.beginPath();c.ellipse(0,-54,70,20,0,0,7);c.fill();c.strokeStyle='#3a2410';c.lineWidth=3;c.stroke();c.fillStyle=WS;c.beginPath();c.ellipse(0,-54,20,6,0,0,7);c.fill();c.stroke();
  c.strokeStyle='rgba(255,230,190,.6)';c.lineWidth=2;c.beginPath();c.ellipse(0,-54,56,14,0,3.4,5.6);c.stroke();
  c.strokeStyle='#123050';c.lineWidth=7;c.beginPath();c.moveTo(54,10);c.bezierCurveTo(90,20,76,70,104,84);c.stroke();c.strokeStyle=TH;c.lineWidth=4;c.stroke();
  c.fillStyle='#f4ead6';c.strokeStyle='#3a2410';c.lineWidth=2;c.beginPath();c.roundRect(-30,-6,60,28,4);c.fill();c.stroke();c.fillStyle='#8c1a2c';c.font='bold 16px Georgia';c.textAlign='center';c.fillText('600',0,14)}
 else if(k==='t3'){// brass bobbin, crimson thread, company patch tag
  const B='#e0b048',BS='#8a5a10';
  c.fillStyle=BS;c.beginPath();c.ellipse(0,62,66,22,0,0,7);c.fill();c.strokeStyle='#3a2408';c.lineWidth=3;c.stroke();
  const g=c.createLinearGradient(-48,0,48,0);g.addColorStop(0,'#7a0c1c');g.addColorStop(.45,'#ff5a6a');g.addColorStop(1,'#5a0812');c.fillStyle=g;c.beginPath();c.moveTo(-48,-46);c.quadraticCurveTo(-60,8,-48,60);c.lineTo(48,60);c.quadraticCurveTo(60,8,48,-46);c.closePath();c.fill();c.strokeStyle='#3a0408';c.stroke();
  c.strokeStyle='rgba(255,220,220,.4)';c.lineWidth=1.5;for(let y=-42;y<58;y+=5){c.beginPath();c.moveTo(-52,y);c.quadraticCurveTo(0,y+4,52,y);c.stroke()}
  const gb=c.createLinearGradient(-66,0,66,0);gb.addColorStop(0,'#a8781c');gb.addColorStop(.4,'#fff0a0');gb.addColorStop(1,'#8a5a10');c.fillStyle=gb;c.beginPath();c.ellipse(0,-50,66,22,0,0,7);c.fill();c.strokeStyle='#3a2408';c.lineWidth=3;c.stroke();
  c.fillStyle='#2a1804';c.beginPath();c.ellipse(0,-50,16,6,0,0,7);c.fill();[0,1,2,3,4,5].forEach(i=>{const a=i/6*Math.PI*2;c.fillStyle='#fff4c0';c.beginPath();c.arc(Math.cos(a)*44,-50+Math.sin(a)*14,3,0,7);c.fill()});
  c.save();c.translate(52,22);c.rotate(.25);c.fillStyle='#e8b830';c.strokeStyle='#5a3a08';c.lineWidth=2.4;c.beginPath();c.roundRect(-20,-20,40,40,5);c.fill();c.stroke();c.setLineDash([4,3]);c.strokeStyle='#8a5a10';c.strokeRect(-15,-15,30,30);c.setLineDash([]);c.fillStyle='#8c1a2c';c.font='bold 24px Georgia';c.textAlign='center';c.fillText('P',0,9);c.restore();
  _star(-70,-70,10);_star(78,-52,7)}
 else {// golden skein: a twisted hank of gold thread, wax seal band, radiant
  for(let r=0;r<12;r++){const a=r/12*Math.PI*2;c.strokeStyle=`rgba(255,230,140,${.25})`;c.lineWidth=6;c.beginPath();c.moveTo(Math.cos(a)*60,Math.sin(a)*60);c.lineTo(Math.cos(a)*118,Math.sin(a)*118);c.stroke()}
  const loop=(rot,col,w)=>{c.save();c.rotate(rot);c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.ellipse(0,0,86,34,0,0,7);c.stroke();c.restore()};
  for(let i=0;i<7;i++){loop(-.5+i*.04,'#7a5208',12)}for(let i=0;i<7;i++){loop(-.5+i*.04,i%2?'#ffd040':'#fff0a0',6)}
  for(let i=0;i<5;i++){loop(.55+i*.04,'#7a5208',11)}for(let i=0;i<5;i++){loop(.55+i*.04,i%2?'#ffc830':'#fff6c0',5)}
  c.save();c.rotate(-.1);c.fillStyle='#5a2a8a';c.strokeStyle='#1a0830';c.lineWidth=2.6;c.beginPath();c.roundRect(-14,-40,28,80,6);c.fill();c.stroke();c.restore();
  c.fillStyle='#b8182c';c.strokeStyle='#4a0610';c.lineWidth=2.4;c.beginPath();for(let i=0;i<14;i++){const a=i/14*Math.PI*2,rr=i%2?22:26;c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}c.closePath();c.fill();c.stroke();c.fillStyle='#f4d0a0';c.font='bold 24px Georgia';c.textAlign='center';c.fillText('P',0,9);
  _star(-92,-60,13);_star(96,-40,10);_star(70,70,8);_star(-70,64,7)}
 c.restore()}
function drawItemCard(k,W,H,opts={}){const D=ITEMDEF[k];c.save();const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,D.frame[0]);g.addColorStop(1,D.frame[1]);c.fillStyle=g;c.beginPath();c.roundRect(6,6,W-12,H-12,22);c.fill();
 c.strokeStyle=D.rim;c.lineWidth=5;c.stroke();c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=2;c.beginPath();c.roundRect(16,16,W-32,H-32,16);c.stroke();
 c.save();c.translate(W/2,H*.43);const s=(W-60)/260;c.scale(s,s);drawItemArt(k);c.restore();
 c.fillStyle=D.rim;c.beginPath();c.roundRect(W/2-34,18,68,34,10);c.fill();c.fillStyle='#1a0e08';c.font=`bold 24px Georgia`;c.textAlign='center';c.fillText(D.tier,W/2,44);
 c.fillStyle='#f4ead6';c.font=`bold ${Math.round(W*.085)}px Georgia`;c.fillText(D.n,W/2,H-76);c.fillStyle=D.rim;c.font=`bold ${Math.round(W*.075)}px Georgia`;c.fillText('+'+D.exp.toLocaleString('en-US')+' EXP',W/2,H-38);c.restore()}
// ---- Loom currency + character shards ----
Object.assign(ITEMDEF,{
 thimble:{n:'Silver Thimble',tier:'★',frame:['#5a1a22','#1a080c'],rim:'#e8e0f0',glow:'255,120,140'},
 sh_bd:{n:'Baldric Shard',tier:'B',frame:['#1f4a5e','#08141a'],rim:'#3a9ab8',glow:'120,210,240'},
 sh_ps:{n:'Patcheson Shard',tier:'P',frame:['#4a1428','#16060c'],rim:'#e8782a',glow:'240,140,200'},
 sh_wm:{n:'Whisperwyn Shard',tier:'W',frame:['#1e2450','#080a18'],rim:'#d8b048',glow:'200,180,255'}});
const _drawItemArt0=drawItemArt;
function _stitch(P,col){c.save();c.setLineDash([7,6]);c.strokeStyle=col;c.lineWidth=2.4;c.stroke(P);c.restore()}
function _shardPath(){const P=new Path2D();P.moveTo(-6,-92);P.lineTo(46,-60);P.lineTo(70,-6);P.lineTo(52,58);P.lineTo(8,92);P.lineTo(-44,70);P.lineTo(-72,18);P.lineTo(-58,-44);P.closePath();return P}
drawItemArt=function(k){if(!['thimble','sh_bd','sh_ps','sh_wm'].includes(k))return _drawItemArt0(k);const D=ITEMDEF[k];c.save();c.lineCap='round';c.lineJoin='round';_glow(118,D.glow,.5);_shadow();
 if(k==='thimble'){// silver thimble wrapped by a glowing crimson thread
  c.save();c.translate(0,8);const body=new Path2D();body.moveTo(-58,62);body.lineTo(-50,-34);body.quadraticCurveTo(-46,-76,0,-80);body.quadraticCurveTo(46,-76,50,-34);body.lineTo(58,62);body.closePath();
  const g=c.createLinearGradient(-60,0,60,0);g.addColorStop(0,'#6a6a7a');g.addColorStop(.35,'#f4f4fa');g.addColorStop(.6,'#b8b8c8');g.addColorStop(1,'#50505e');c.fillStyle=g;c.fill(body);c.strokeStyle='#22222c';c.lineWidth=3.5;c.stroke(body);
  c.save();c.clip(body);c.fillStyle='rgba(40,40,60,.45)';for(let y=-62;y<40;y+=12)for(let x=-52+((y/12)%2?6:0);x<54;x+=12){c.beginPath();c.arc(x,y,3,0,7);c.fill()}c.restore();
  const rim=c.createLinearGradient(-62,0,62,0);rim.addColorStop(0,'#8a8a9a');rim.addColorStop(.4,'#ffffff');rim.addColorStop(1,'#5a5a68');c.fillStyle=rim;c.beginPath();c.ellipse(0,62,60,14,0,0,7);c.fill();c.stroke();
  c.strokeStyle='rgba(255,60,90,.35)';c.lineWidth=14;c.beginPath();c.ellipse(0,0,86,26,-.3,0,7);c.stroke();c.strokeStyle='#ff3a5a';c.lineWidth=5;c.stroke();c.strokeStyle='#ffd0da';c.lineWidth=1.6;c.stroke();c.restore();
  _star(-78,-66,11,'#ffe8f0','rgba(220,60,100,.9)');_star(84,-40,8,'#ffe8f0','rgba(220,60,100,.9)')}
 else{const P=_shardPath();
  if(k==='sh_bd'){const g=c.createLinearGradient(-70,-90,70,90);g.addColorStop(0,'#8ad8f0');g.addColorStop(.5,'#3a9ab8');g.addColorStop(1,'#163a50');c.fillStyle=g;c.fill(P);c.strokeStyle='#081820';c.lineWidth=4;c.stroke(P);
   c.save();c.clip(P);c.fillStyle='#e8a030';c.fillRect(-90,40,180,14);c.fillStyle='rgba(255,255,255,.25)';c.beginPath();c.moveTo(-40,-90);c.lineTo(-10,-90);c.lineTo(-60,80);c.lineTo(-90,80);c.fill();c.restore();
   c.fillStyle='#ffd040';c.strokeStyle='#5a3a08';c.lineWidth=2.5;c.beginPath();c.moveTo(8,-50);c.lineTo(-18,6);c.lineTo(2,6);c.lineTo(-10,48);c.lineTo(22,-10);c.lineTo(2,-10);c.lineTo(16,-50);c.closePath();c.fill();c.stroke()}
  else if(k==='sh_ps'){c.save();c.clip(P);const s=28;for(let y=-120;y<120;y+=s)for(let x=-120;x<120;x+=s){const odd=((x+y)/s)%2===0;c.fillStyle=odd?'#8c1a2c':'#7a42a8';c.beginPath();c.moveTo(x,y-s/2);c.lineTo(x+s/2,y);c.lineTo(x,y+s/2);c.lineTo(x-s/2,y);c.closePath();c.fill()}
   c.fillStyle='rgba(232,120,42,.55)';c.fillRect(-120,-120,240,50);c.restore();c.strokeStyle='#200810';c.lineWidth=4;c.stroke(P);
   c.save();c.translate(0,-6);c.fillStyle='#e0b040';c.strokeStyle='#5a3a08';c.lineWidth=2.4;c.beginPath();c.moveTo(-34,16);c.lineTo(-40,-18);c.lineTo(-20,0);c.lineTo(0,-30);c.lineTo(20,0);c.lineTo(40,-18);c.lineTo(34,16);c.closePath();c.fill();c.stroke();c.fillStyle='#c8243a';c.beginPath();c.moveTo(0,-2);c.lineTo(6,6);c.lineTo(0,14);c.lineTo(-6,6);c.closePath();c.fill();c.restore()}
  else{const g=c.createLinearGradient(0,-90,0,90);g.addColorStop(0,'#2e3670');g.addColorStop(1,'#10142e');c.fillStyle=g;c.fill(P);c.save();c.clip(P);
   c.fillStyle='#d8b048';[[-30,-40,4],[20,-60,3],[40,10,4],[-46,30,3],[10,50,3]].forEach(([x,y,r])=>{c.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,rr=i%2?r*.45:r*2;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}c.fill()});
   c.beginPath();c.arc(-6,0,26,0,7);c.fill();c.fillStyle='#2a3268';c.beginPath();c.arc(6,-6,24,0,7);c.fill();c.fillStyle='#c41e3a';c.fillRect(-90,62,180,12);c.restore();c.strokeStyle='#050818';c.lineWidth=4;c.stroke(P);
   c.strokeStyle='#c41e3a';c.lineWidth=4;c.beginPath();c.moveTo(60,-30);c.bezierCurveTo(96,-10,70,40,98,64);c.stroke()}
  _stitch(P,'rgba(255,240,210,.75)');_star(-74,-70,9);_star(80,-56,7)}
 c.restore()};
// bag icon for the Storage menu button
function drawBag(){c.save();c.lineJoin='round';c.lineCap='round';
 c.strokeStyle='#3a200c';c.lineWidth=9;c.beginPath();c.moveTo(-50,-30);c.quadraticCurveTo(0,-110,50,-30);c.stroke();c.strokeStyle='#8a5a30';c.lineWidth=5;c.stroke();
 const B=new Path2D();B.moveTo(-74,-28);B.lineTo(74,-28);B.quadraticCurveTo(86,40,70,78);B.quadraticCurveTo(0,94,-70,78);B.quadraticCurveTo(-86,40,-74,-28);B.closePath();
 const g=c.createLinearGradient(0,-30,0,90);g.addColorStop(0,'#b07a44');g.addColorStop(1,'#6a4220');c.fillStyle=g;c.fill(B);c.strokeStyle='#2a1608';c.lineWidth=4;c.stroke(B);
 const F=new Path2D();F.moveTo(-76,-30);F.lineTo(76,-30);F.lineTo(66,20);F.quadraticCurveTo(0,34,-66,20);F.closePath();c.fillStyle='#8a5a2c';c.fill(F);c.stroke(F);
 c.save();c.setLineDash([6,5]);c.strokeStyle='rgba(255,230,190,.6)';c.lineWidth=2;c.beginPath();c.moveTo(-64,-20);c.lineTo(64,-20);c.lineTo(56,12);c.quadraticCurveTo(0,24,-56,12);c.closePath();c.stroke();c.restore();
 c.fillStyle='#e8b830';c.strokeStyle='#5a3a08';c.lineWidth=2.4;c.beginPath();c.roundRect(-16,8,32,30,5);c.fill();c.stroke();c.fillStyle='#8c1a2c';c.font='bold 22px Georgia';c.textAlign='center';c.fillText('P',0,31);
 c.fillStyle='#5aa8e0';c.fillRect(30,40,34,16);c.fillStyle='#c41e3a';c.fillRect(-60,44,30,14);c.restore()}
