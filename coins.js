// ===== Patchwork Company: clash coins =====
const CN={OUT:'#2a1408',G1:'#ffd860',G2:'#f0b030',G3:'#d88a1c',G4:'#a85a10',G5:'#7a3a08',
 F1:'#7a5236',F2:'#5e3c26',F3:'#4a2e1c',F4:'#32200f',FL:'#a07650',
 S1:'#e4e6ec',S2:'#b8bcc8',S3:'#8a8e9c',S4:'#5a5e6c',S5:'#33363f',RD:'#b0202e',RDL:'#e0505a',RDD:'#5a0c14'};
function oct(R){const p=new Path2D();for(let i=0;i<8;i++){const a=Math.PI/8+i*Math.PI/4;p.lineTo(Math.cos(a)*R,Math.sin(a)*R)}p.closePath();return p}
function octPts(R){const a=[];for(let i=0;i<8;i++){const t=Math.PI/8+i*Math.PI/4;a.push([Math.cos(t)*R,Math.sin(t)*R])}return a}
function fillO(R,col,lw=0,out=CN.OUT){const p=oct(R);c.fillStyle=col;c.fill(p);if(lw){c.lineWidth=lw;c.strokeStyle=out;c.lineJoin='round';c.stroke(p)}return p}
function dashed(p,col,lw,dash){c.save();c.setLineDash(dash);c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.stroke(p);c.restore()}
function shine(R,a=.35){c.save();c.clip(oct(R));const g=c.createLinearGradient(-R,-R,R,R);g.addColorStop(0,`rgba(255,255,255,${a})`);g.addColorStop(.35,'rgba(255,255,255,0)');g.addColorStop(.75,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${a*.6})`);c.fillStyle=g;c.fillRect(-R,-R,2*R,2*R);c.restore()}

// spool + needle emblem, drawn in two tones (fill / line)
function spoolEmblem(fill,line,hi,s=1){c.save();c.scale(s,s);c.lineJoin='round';c.lineCap='round';
 // wings of thread (like flames on a crest) — two curling loops left/right
 for(const d of[-1,1]){c.save();c.scale(d,1);const w=new Path2D();w.moveTo(46,40);w.bezierCurveTo(90,40,118,18,112,-8);w.bezierCurveTo(108,-28,86,-30,82,-14);w.bezierCurveTo(80,-2,94,2,98,-8);w.bezierCurveTo(100,14,78,26,52,22);w.closePath();
  c.fillStyle=fill;c.fill(w);c.lineWidth=5;c.strokeStyle=line;c.stroke(w);c.restore()}
 // spool flanges + core
 const top=new Path2D();top.roundRect(-62,-92,124,24,8);const bot=new Path2D();bot.roundRect(-62,66,124,24,8);
 const core=new Path2D();core.moveTo(-44,-68);core.lineTo(44,-68);core.quadraticCurveTo(34,0,44,66);core.lineTo(-44,66);core.quadraticCurveTo(-34,0,-44,-68);core.closePath();
 c.fillStyle=fill;c.fill(core);c.lineWidth=6;c.strokeStyle=line;c.stroke(core);
 // wound thread lines
 c.save();c.clip(core);c.strokeStyle=line;c.lineWidth=3.4;for(let y=-60;y<66;y+=11){c.beginPath();c.moveTo(-50,y);c.quadraticCurveTo(0,y+5,50,y-3);c.stroke()}c.restore();
 for(const p of[top,bot]){c.fillStyle=fill;c.fill(p);c.lineWidth=6;c.strokeStyle=line;c.stroke(p);c.strokeStyle=hi;c.lineWidth=3;c.beginPath();c.moveTo(-52,p===top?-86:72);c.lineTo(50,p===top?-86:72);c.stroke()}
 // centre medallion with needle eye (clock-like, nods to a sewing dial)
 c.beginPath();c.arc(0,0,30,0,7);c.fillStyle=fill;c.fill();c.lineWidth=6;c.strokeStyle=line;c.stroke();
 c.beginPath();c.arc(0,0,18,0,7);c.lineWidth=3;c.stroke();
 // needle through spool, diagonal
 c.save();c.rotate(-.62);const N=new Path2D();N.moveTo(-118,0);N.lineTo(96,-8);N.quadraticCurveTo(112,0,96,8);N.closePath();c.fillStyle=fill;c.fill(N);c.lineWidth=5;c.strokeStyle=line;c.stroke(N);
 c.beginPath();c.ellipse(80,0,11,3.4,0,0,7);c.fillStyle=line;c.fill();c.strokeStyle=hi;c.lineWidth=2;c.beginPath();c.moveTo(-100,-2);c.lineTo(60,-5);c.stroke();c.restore();
 // thread tail from the needle eye looping into a P
 c.save();c.rotate(-.62);c.translate(80,0);c.rotate(.62);c.lineWidth=8;c.strokeStyle=line;c.beginPath();c.moveTo(0,0);c.bezierCurveTo(26,-30,48,-6,30,14);c.bezierCurveTo(14,30,-4,22,4,10);c.stroke();c.lineWidth=3.5;c.strokeStyle=fill;c.stroke();c.restore();
 // base pedestal
 const base=new Path2D();base.moveTo(-74,92);base.lineTo(74,92);base.lineTo(88,122);base.lineTo(-88,122);base.closePath();c.fillStyle=fill;c.fill(base);c.lineWidth=6;c.strokeStyle=line;c.stroke(base);
 c.save();c.clip(base);c.strokeStyle=line;c.lineWidth=3.5;for(let x=-80;x<=80;x+=12){c.beginPath();c.moveTo(x,96);c.lineTo(x*1.12,122);c.stroke()}c.restore();
 c.restore()}

// ---------- REGULAR COIN: HEADS (gold) ----------
function coinHeads(){c.save();c.lineJoin='round';
 fillO(250,CN.G4,10);fillO(232,CN.G2,6,CN.G4);fillO(206,CN.G1,0);
 // stepped inner rings
 fillO(188,CN.G2,4,CN.G3);fillO(160,CN.G3,4,CN.G4);fillO(140,CN.G2,4,CN.G4);
 // stitched ring
 dashed(oct(220),CN.G4,4,[12,10]);
 c.save();c.translate(0,-10);spoolEmblem(CN.G1,CN.G4,'#fff4c0',1.08);c.restore();
 shine(250,.3);c.restore()}

// ---------- REGULAR COIN: TAILS (stitched felt) ----------
function coinTails(){c.save();c.lineJoin='round';
 fillO(250,CN.F4,10);fillO(234,CN.F2,0);
 // patchwork panels
 c.save();c.clip(oct(234));const cols=[CN.F1,CN.F2,CN.F3,'#6a4630'];const pan=[[-240,-240,260,250],[20,-240,240,180],[20,-60,240,320],[-240,10,260,240]];
 pan.forEach(([x,y,w,h],i)=>{c.fillStyle=cols[i];c.fillRect(x,y,w,h);c.globalAlpha=.08;c.strokeStyle='#000';c.lineWidth=2;for(let k=x;k<x+w;k+=9){c.beginPath();c.moveTo(k,y);c.lineTo(k+40,y+h);c.stroke()}c.globalAlpha=1});
 c.setLineDash([10,8]);c.strokeStyle='#d8b88a';c.lineWidth=3;c.beginPath();c.moveTo(20,-240);c.lineTo(20,260);c.moveTo(-240,10);c.lineTo(20,10);c.moveTo(20,-60);c.lineTo(260,-60);c.stroke();c.restore();
 // rim
 const rim=oct(234);c.lineWidth=18;c.strokeStyle=CN.F4;c.stroke(rim);dashed(oct(220),'#e8cc98',4,[12,9]);
 fillO(178,'rgba(0,0,0,0)',5,CN.F4);dashed(oct(166),'#c8a070',3,[8,8]);
 // tilted stitched label patch
 c.save();c.rotate(-.18);const lab=new Path2D();lab.roundRect(-150,-84,300,168,14);c.fillStyle='#8a5e3c';c.fill(lab);c.lineWidth=6;c.strokeStyle=CN.F4;c.stroke(lab);dashed(new Path2D((()=>{const q=new Path2D();q.roundRect(-138,-72,276,144,10);return q})()),'#f0d8a8',3,[9,7]);
 c.textAlign='center';c.font='bold 64px Georgia';c.lineWidth=10;c.strokeStyle=CN.F4;c.strokeText('PATCH',0,-8);c.fillStyle='#f2dcae';c.fillText('PATCH',0,-8);
 c.font='bold 52px Georgia';c.strokeText('WORK',0,52);c.fillText('WORK',0,52);
 // cross stitches at the corners of the label
 c.strokeStyle='#f0d8a8';c.lineWidth=4;c.lineCap='round';for(const[x,y]of[[-124,-58],[124,-58],[-124,58],[124,58]]){c.beginPath();c.moveTo(x-7,y-7);c.lineTo(x+7,y+7);c.moveTo(x+7,y-7);c.lineTo(x-7,y+7);c.stroke()}
 c.restore();
 shine(250,.22);c.restore()}

// ---------- UNBREAKABLE COIN (iron + crimson binding, thimble crest) ----------
function thimble(fill,line,hi){c.save();c.lineJoin='round';
 const T=new Path2D();T.moveTo(-58,70);T.lineTo(-52,-30);T.bezierCurveTo(-50,-92,50,-92,52,-30);T.lineTo(58,70);T.closePath();
 c.fillStyle=fill;c.fill(T);c.lineWidth=7;c.strokeStyle=line;c.stroke(T);
 c.save();c.clip(T);c.fillStyle=line;for(let y=-66;y<44;y+=14)for(let x=-60;x<60;x+=14){c.beginPath();c.arc(x+((y/14)%2?7:0),y,3.4,0,7);c.fill()}c.restore();
 const band=new Path2D();band.roundRect(-66,44,132,34,10);c.fillStyle=fill;c.fill(band);c.lineWidth=7;c.strokeStyle=line;c.stroke(band);
 c.strokeStyle=hi;c.lineWidth=4;c.beginPath();c.moveTo(-54,52);c.lineTo(54,52);c.stroke();
 c.beginPath();c.moveTo(-36,-54);c.quadraticCurveTo(-46,-20,-40,30);c.stroke();
 c.restore()}
function crossBind(R,col,dk){// crimson thread wrapped across each corner of the rim
 const P=octPts(R);c.save();c.lineCap='round';for(const[x,y]of P){const a=Math.atan2(y,x);c.save();c.translate(x*.93,y*.93);c.rotate(a);
  c.strokeStyle=dk;c.lineWidth=11;c.beginPath();c.moveTo(-22,-14);c.lineTo(22,14);c.moveTo(-22,14);c.lineTo(22,-14);c.stroke();
  c.strokeStyle=col;c.lineWidth=6;c.stroke();c.restore()}c.restore()}
function unbBase(){
 fillO(252,CN.S5,10);fillO(236,CN.S3,0);
 const g=c.createLinearGradient(0,-236,0,236);g.addColorStop(0,CN.S2);g.addColorStop(1,CN.S4);c.fillStyle=g;c.fill(oct(222));
 // rivets on the flats
 const P=octPts(236);for(let i=0;i<8;i++){const[a,b]=P[i],[d,e]=P[(i+1)%8];const x=(a+d)/2*.95,y=(b+e)/2*.95;c.beginPath();c.arc(x,y,9,0,7);c.fillStyle=CN.S1;c.fill();c.lineWidth=3;c.strokeStyle=CN.S5;c.stroke()}
 // crimson inner plate
 fillO(180,CN.RDD,6,CN.S5);
 const rg=c.createRadialGradient(-40,-60,10,0,0,180);rg.addColorStop(0,CN.RDL);rg.addColorStop(.55,CN.RD);rg.addColorStop(1,CN.RDD);c.fillStyle=rg;c.fill(oct(166));
 dashed(oct(152),'#ffb0a0',4,[12,9]);
 crossBind(212,CN.RD,CN.RDD)}
function unbHeads(){c.save();unbBase();c.save();c.translate(0,-4);c.scale(1.05,1.05);thimble(CN.S1,CN.S5,'#ffffff');c.restore();shine(252,.32);c.restore()}

// ---------- UNBREAKABLE COIN: CRACKED (lost a clash but held — sewn shut) ----------
const CRACKS=[[[-20,-250],[-8,-150],[-34,-90],[-6,-20],[-30,60],[4,140],[-12,250]],
 [[-6,-20],[60,-40],[110,-20],[180,-60],[250,-50]],
 [[-30,60],[-100,80],[-150,140],[-230,150]],
 [[-34,-90],[-110,-130],[-160,-200]]];
function crackPath(pts){const p=new Path2D();pts.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));return p}
function unbCracked(){c.save();
 c.save();c.clip(oct(252));
 // left and right halves slightly displaced along the main crack
 const main=CRACKS[0];const L=new Path2D();L.moveTo(-300,-300);main.forEach(([x,y])=>L.lineTo(x,y));L.lineTo(-12,300);L.lineTo(-300,300);L.closePath();
 const Rr=new Path2D();Rr.moveTo(300,-300);main.forEach(([x,y])=>Rr.lineTo(x,y));Rr.lineTo(-12,300);Rr.lineTo(300,300);Rr.closePath();
 c.save();c.clip(L);c.translate(-5,3);c.rotate(-.015);unbBase();c.save();c.translate(0,-4);c.scale(1.05,1.05);thimble(CN.S1,CN.S5,'#fff');c.restore();c.restore();
 c.save();c.clip(Rr);c.translate(5,-2);c.rotate(.012);unbBase();c.save();c.translate(0,-4);c.scale(1.05,1.05);thimble(CN.S1,CN.S5,'#fff');c.restore();c.restore();
 // darkened, dulled surface
 c.fillStyle='rgba(30,10,10,.28)';c.fillRect(-260,-260,520,520);
 // cracks: dark gap + bright edge
 c.lineJoin='round';c.lineCap='round';for(const cr of CRACKS){const p=crackPath(cr);c.strokeStyle='#120608';c.lineWidth=cr===main?12:7;c.stroke(p);c.strokeStyle='rgba(255,220,200,.55)';c.lineWidth=2;c.save();c.translate(2,-2);c.stroke(p);c.restore()}
 // hairline fractures
 c.strokeStyle='rgba(18,6,8,.8)';c.lineWidth=2.5;[[[60,-40],[80,-90],[70,-130]],[[110,-20],[130,40],[170,70]],[[-100,80],[-90,140]],[[-110,-130],[-60,-170]],[[4,140],[60,170],[90,220]]].forEach(h=>c.stroke(crackPath(h)));
 // crimson stitches pulling the main crack shut
 for(let i=0;i<main.length-1;i++){const[a,b]=main[i],[d,e]=main[i+1];const n=Math.max(1,Math.round(Math.hypot(d-a,e-b)/46));for(let k=0;k<n;k++){const t=(k+.5)/n,x=a+(d-a)*t,y=b+(e-b)*t;const ang=Math.atan2(e-b,d-a)+Math.PI/2;const ox=Math.cos(ang)*17,oy=Math.sin(ang)*17;
  c.strokeStyle=CN.RDD;c.lineWidth=8;c.beginPath();c.moveTo(x-ox,y-oy);c.lineTo(x+ox,y+oy);c.stroke();c.strokeStyle=CN.RDL;c.lineWidth=4;c.stroke();
  c.fillStyle='#120608';c.beginPath();c.arc(x-ox,y-oy,3.4,0,7);c.arc(x+ox,y+oy,3.4,0,7);c.fill()}}
 c.restore();
 c.lineWidth=10;c.strokeStyle=CN.S5;c.stroke(oct(252));
 c.restore()}

// ---------- small "lost" state for a regular coin (greyed, for UI) ----------
function coinLost(){c.save();c.globalAlpha=.9;fillO(250,'#3a3430',10,'#120a06');fillO(206,'#4a423c',0);dashed(oct(220),'#6a5e54',4,[12,10]);c.globalAlpha=.35;c.save();c.translate(0,-6);spoolEmblem('#5a524a','#2a221c','#7a7068',.92);c.restore();c.restore();
 c.save();c.strokeStyle='#120a06';c.lineWidth=12;c.lineCap='round';c.beginPath();c.moveTo(-120,-140);c.lineTo(-20,-30);c.lineTo(-60,40);c.lineTo(60,150);c.stroke();c.restore()}
