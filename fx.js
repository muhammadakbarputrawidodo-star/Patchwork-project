// ===== Hit effects (8 elements × slash / blunt / projectile) + buff effects (1 per character) =====
// All functions draw into global c at (0,0) = impact point. t: 0..1 progress. s: scale. sd: seed.
const FXCOL={api:['#fff2a0','#ffb030','#e8401a'],air:['#e8f8ff','#4ab0ff','#1a5ad8'],angin:['#f0fff0','#9ae6a0','#3a9a5a'],tanah:['#f0d8a8','#b07a40','#5a3a1a'],
 petir:['#ffffff','#ffe640','#d8a010'],es:['#ffffff','#a8ecff','#4ab8e8'],cahaya:['#ffffff','#fff0a0','#f0c040'],bayangan:['#e8c8ff','#9a4ad8','#2a0a40']};
function fxRand(sd){let s=sd%2147483646+1;return()=>((s=s*16807%2147483647)/2147483647)}
const ease=t=>1-(1-t)**3;
function glow(col,b){c.shadowColor=col;c.shadowBlur=b}
// ---------- element particles ----------
function partEmbers(t,s,r,C){for(let i=0;i<14;i++){const a=r()*6.28,v=(40+r()*90)*s,d=ease(t)*v;const x=Math.cos(a)*d,y=Math.sin(a)*d-t*t*40*s;const z=(1-t)*(3+r()*4)*s;
 c.fillStyle=i%3?C[1]:C[0];glow(C[1],8);c.beginPath();c.ellipse(x,y,z,z*1.6,a,0,7);c.fill()}
 for(let i=0;i<5;i++){const x=(r()-.5)*60*s,y=-t*90*s-r()*20*s;c.globalAlpha*=1;c.fillStyle=C[2];c.beginPath();c.moveTo(x-8*s*(1-t),y);c.quadraticCurveTo(x,y-26*s*(1-t),x+8*s*(1-t),y);c.fill()}}
function partDrops(t,s,r,C){for(let i=0;i<16;i++){const a=-Math.PI*r()-.1,v=(50+r()*100)*s,d=ease(t)*v;const x=Math.cos(a)*d,y=Math.sin(a)*d+t*t*120*s;const z=(1-t*.6)*(3+r()*4)*s;
 c.fillStyle=i%2?C[1]:C[0];c.beginPath();c.moveTo(x,y-z*1.8);c.quadraticCurveTo(x+z,y,x,y+z);c.quadraticCurveTo(x-z,y,x,y-z*1.8);c.fill()}}
function partLeaves(t,s,r,C){for(let i=0;i<9;i++){const a=r()*6.28,d=ease(t)*(50+r()*90)*s;const x=Math.cos(a)*d+Math.sin(t*6+i)*10*s,y=Math.sin(a)*d;c.save();c.translate(x,y);c.rotate(t*8+i);
 c.fillStyle=i%2?C[1]:C[2];c.beginPath();c.ellipse(0,0,9*s,4*s,0,0,7);c.fill();c.strokeStyle=C[0];c.lineWidth=1.2*s;c.beginPath();c.moveTo(-9*s,0);c.lineTo(9*s,0);c.stroke();c.restore()}}
function partRocks(t,s,r,C){for(let i=0;i<11;i++){const a=-Math.PI*(.1+r()*.8),v=(50+r()*90)*s,d=ease(t)*v;const x=Math.cos(a)*d,y=Math.sin(a)*d+t*t*150*s;const z=(4+r()*7)*s;
 c.save();c.translate(x,y);c.rotate(t*5*(r()-.5)*4);c.fillStyle=i%3?C[1]:C[2];c.strokeStyle='#1a0e08';c.lineWidth=1.5*s;c.beginPath();c.moveTo(-z,z*.6);c.lineTo(-z*.6,-z*.7);c.lineTo(z*.5,-z);c.lineTo(z,z*.3);c.closePath();c.fill();c.stroke();c.restore()}}
function bolt2(x0,y0,x1,y1,w,r,C){const n=6,pts=[[x0,y0]];for(let i=1;i<n;i++){const k=i/n;pts.push([x0+(x1-x0)*k+(r()-.5)*28,y0+(y1-y0)*k+(r()-.5)*28])}pts.push([x1,y1]);
 c.lineJoin='miter';c.strokeStyle=C[2];c.lineWidth=w+3;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();glow(C[1],14);c.strokeStyle=C[1];c.lineWidth=w;c.stroke();c.strokeStyle=C[0];c.lineWidth=w*.4;c.stroke();c.shadowBlur=0}
function partSparks(t,s,r,C){if(t<.7)for(let i=0;i<4;i++){const a=r()*6.28,l=(40+r()*60)*s*(.5+t);bolt2(0,0,Math.cos(a)*l,Math.sin(a)*l,3*s,r,C)}
 for(let i=0;i<10;i++){const a=r()*6.28,d=ease(t)*(60+r()*70)*s;c.fillStyle=C[0];glow(C[1],8);c.fillRect(Math.cos(a)*d-2*s,Math.sin(a)*d-2*s,4*s,4*s)}}
function shardP(x,y,z,rot,C){c.save();c.translate(x,y);c.rotate(rot);c.fillStyle=C[1];c.strokeStyle=C[2];c.lineWidth=1.5;c.beginPath();c.moveTo(0,-z);c.lineTo(z*.3,0);c.lineTo(0,z*.45);c.lineTo(-z*.3,0);c.closePath();c.fill();c.stroke();c.fillStyle=C[0];c.beginPath();c.moveTo(0,-z);c.lineTo(z*.12,0);c.lineTo(-z*.1,0);c.fill();c.restore()}
function partShards(t,s,r,C){for(let i=0;i<12;i++){const a=r()*6.28,d=ease(t)*(50+r()*90)*s;shardP(Math.cos(a)*d,Math.sin(a)*d+t*t*60*s,(8+r()*10)*s*(1-t*.4),a+Math.PI/2+t*3,C)}
 c.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<8;i++){const a=r()*6.28,d=(20+r()*60)*s;c.fillRect(Math.cos(a)*d,Math.sin(a)*d,2*s,2*s)}}
function star4(x,y,z,C){c.fillStyle=C[0];glow(C[1],12);c.beginPath();c.moveTo(x,y-z);c.quadraticCurveTo(x,y,x+z,y);c.quadraticCurveTo(x,y,x,y+z);c.quadraticCurveTo(x,y,x-z,y);c.quadraticCurveTo(x,y,x,y-z);c.fill();c.shadowBlur=0}
function partGlints(t,s,r,C){for(let i=0;i<9;i++){const a=r()*6.28,d=ease(t)*(40+r()*80)*s;const z=(1-t)*(8+r()*10)*s*(.6+Math.sin(t*12+i)*.4);star4(Math.cos(a)*d,Math.sin(a)*d,Math.max(0,z),C)}}
function partWisps(t,s,r,C){for(let i=0;i<8;i++){const a=r()*6.28,d=ease(t)*(40+r()*70)*s;const x=Math.cos(a)*d,y=Math.sin(a)*d-t*40*s;c.strokeStyle=i%2?C[1]:C[2];c.lineWidth=(5-t*4)*s;c.lineCap='round';
 c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+12*s,y-14*s,x-10*s,y-26*s,x+6*s*Math.sin(t*8+i),y-40*s);c.stroke()}
 if(t<.6){c.fillStyle=C[0];[[-18,-30],[22,-24]].forEach(([x,y],i)=>{c.beginPath();c.ellipse(x*s,y*s,6*s,3*s*(1-t),0,0,7);c.fill()})}}
const PARTS={api:partEmbers,air:partDrops,angin:partLeaves,tanah:partRocks,petir:partSparks,es:partShards,cahaya:partGlints,bayangan:partWisps};
// ---------- attack type shapes ----------
function fxSlash(el,t,s,r,C){const sweep=ease(Math.min(1,t*1.8));const a0=-2.4,a1=a0+2.9*sweep;const R=78*s;c.save();c.rotate(-.35);
 for(let k=0;k<2;k++){const rr=R*(1-k*.18);c.globalAlpha=(1-t)*(k?.6:1);
  c.beginPath();c.arc(0,0,rr,a0,a1);c.arc(-8*s,6*s,rr*.78,a1,a0,true);c.closePath();const g=c.createLinearGradient(-R,-R,R,R);g.addColorStop(0,C[2]);g.addColorStop(.5,C[1]);g.addColorStop(1,C[0]);c.fillStyle=g;glow(C[1],18);c.fill();c.shadowBlur=0}
 c.globalAlpha=1-t;c.strokeStyle=C[0];c.lineWidth=3*s;c.beginPath();c.arc(0,0,R*.98,a0+.2,a1);c.stroke();c.restore();
 if(el==='petir'&&t<.6){c.globalAlpha=1-t;bolt2(-60*s,-50*s,60*s,40*s,3*s,r,C)}
 if(el==='es'){c.globalAlpha=1-t;for(let i=0;i<5;i++){const a=-2.6+i*.55;shardP(Math.cos(a)*R*.9,Math.sin(a)*R*.9,14*s,a+1.57,C)}}
 if(el==='bayangan'){c.globalAlpha=(1-t)*.8;c.fillStyle=C[2];c.beginPath();c.arc(0,0,R*.5*sweep,0,7);c.fill()}
 c.globalAlpha=1-t*.8;PARTS[el](t,s,r,C);
 // cross-cut flash
 if(t<.35){c.globalAlpha=1-t/.35;c.fillStyle='#fff';c.save();c.rotate(.6);c.fillRect(-70*s,-2*s,140*s,4*s);c.restore()}}
function fxBlunt(el,t,s,r,C){const e=ease(t);c.globalAlpha=1-t;
 // shockwave rings
 for(let k=0;k<2;k++){const rr=(20+e*(90-k*25))*s;c.strokeStyle=k?C[2]:C[1];c.lineWidth=(10-t*8)*s;glow(C[1],14);c.beginPath();c.ellipse(0,0,rr,rr*.75,0,0,7);c.stroke();c.shadowBlur=0}
 // starburst
 if(t<.5){const z=(1-t*2);c.globalAlpha=z;c.fillStyle=C[0];glow(C[1],20);c.beginPath();for(let i=0;i<20;i++){const a=i/20*6.28,rr=(i%2?18:54)*s*(.6+t);c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}c.closePath();c.fill();c.shadowBlur=0;
  c.fillStyle=C[1];c.beginPath();c.arc(0,0,22*s*(1-t),0,7);c.fill()}
 c.globalAlpha=1-t*.7;
 if(el==='tanah'){c.strokeStyle='#1a0e08';c.lineWidth=3*s;for(let i=0;i<6;i++){const a=i/6*6.28+.3;c.beginPath();c.moveTo(0,0);let x=0,y=0;for(let j=0;j<3;j++){x+=Math.cos(a+(r()-.5))*22*s*e;y+=Math.sin(a+(r()-.5))*14*s*e;c.lineTo(x,y)}c.stroke()}}
 if(el==='es'){for(let i=0;i<7;i++){const a=-Math.PI+i/6*Math.PI;const l=(24+r()*30)*s*Math.min(1,t*3);shardP(Math.cos(a)*l*.6,Math.sin(a)*l*.6,l*.7,a+Math.PI/2,C)}}
 if(el==='angin'){c.strokeStyle=C[1];c.lineWidth=4*s;for(let i=0;i<3;i++){c.beginPath();c.arc(0,0,(30+i*20)*s*e,t*8+i*2,t*8+i*2+3.4);c.stroke()}}
 if(el==='petir'&&t<.55){for(let i=0;i<6;i++){const a=i/6*6.28+r();bolt2(0,0,Math.cos(a)*80*s,Math.sin(a)*60*s,3*s,r,C)}}
 if(el==='bayangan'){c.fillStyle=C[2];c.globalAlpha=(1-t)*.9;c.beginPath();c.ellipse(0,0,60*s*(1-e*.7),45*s*(1-e*.7),0,0,7);c.fill()}
 PARTS[el](t,s,r,C)}
function fxProj(el,t,s,r,C){
 // incoming streak (first 30%), then impact
 if(t<.3){const k=t/.3;c.globalAlpha=1;const x=-160*s*(1-k);const g=c.createLinearGradient(x-90*s,0,x,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,C[1]);c.strokeStyle=g;c.lineWidth=9*s;c.lineCap='round';c.beginPath();c.moveTo(x-90*s,-24*s*(1-k));c.lineTo(x,-6*s*(1-k));c.stroke();
  c.fillStyle=C[0];glow(C[1],16);c.beginPath();c.arc(x,-6*s*(1-k),9*s,0,7);c.fill();c.shadowBlur=0;return}
 const k=(t-.3)/.7,e=ease(k);c.globalAlpha=1-k;
 const rr=(14+e*56)*s;const g=c.createRadialGradient(0,0,2,0,0,rr);g.addColorStop(0,C[0]);g.addColorStop(.45,C[1]);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,rr,0,7);c.fill();
 c.strokeStyle=C[1];c.lineWidth=(6-k*5)*s;c.beginPath();c.arc(0,0,rr*1.2,0,7);c.stroke();
 // directional splash (away from shooter)
 c.fillStyle=C[1];for(let i=0;i<7;i++){const a=(r()-.5)*1.6;const l=(30+r()*60)*s*e;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a-.08)*l,Math.sin(a-.08)*l);c.lineTo(Math.cos(a)*l*1.2,Math.sin(a)*l*1.2);c.lineTo(Math.cos(a+.08)*l,Math.sin(a+.08)*l);c.closePath();c.fill()}
 if(el==='cahaya'&&k<.6){c.globalAlpha=1-k/.6;star4(0,0,70*s*(.4+k),C)}
 if(el==='tanah'||el==='es'){c.globalAlpha=1-k;}
 PARTS[el](k,s,r,C)}
function drawHitFx(el,type,t,s=1,sd=1){if(!FXCOL[el])el='api';const C=FXCOL[el],r=fxRand(sd);c.save();c.globalCompositeOperation='lighter'==='x'?'source-over':'source-over';
 if(type==='slash')fxSlash(el,t,s,r,C);else if(type==='blunt')fxBlunt(el,t,s,r,C);else fxProj(el,t,s,r,C);c.restore()}
// ---------- buff effects (one per character), anchored at feet ----------
function drawBuffFx(ch,t,s=1,sd=1){const r=fxRand(sd);c.save();const e=ease(t),fade=t<.8?1:(1-t)/.2;c.globalAlpha=fade;
 if(ch==='bd'){// earthen bulwark: rising hexagonal ward + stone motes
  const C=FXCOL.tanah;for(let k=0;k<3;k++){const y=-e*(40+k*55)*s,w=(70-k*12)*s;c.strokeStyle=k===1?'#fff0c8':C[1];c.lineWidth=(5-k)*s;glow('#ffd890',12);c.beginPath();for(let i=0;i<6;i++){const a=i/6*6.28+Math.PI/6;c.lineTo(Math.cos(a)*w,y+Math.sin(a)*w*.32)}c.closePath();c.stroke()}
  c.shadowBlur=0;c.globalAlpha=fade*.35;c.fillStyle='#ffd890';c.beginPath();c.moveTo(-60*s,0);c.lineTo(-50*s,-170*s*e);c.lineTo(50*s,-170*s*e);c.lineTo(60*s,0);c.closePath();c.fill();c.globalAlpha=fade;
  for(let i=0;i<8;i++){const x=(r()-.5)*120*s,y=-((r()*.5+.5)*180*s)*e;const z=(3+r()*4)*s;c.fillStyle=i%2?C[1]:C[0];c.beginPath();c.moveTo(x-z,y);c.lineTo(x,y-z*1.3);c.lineTo(x+z,y);c.lineTo(x,y+z);c.fill()}
  const hy=-150*s*e-20*s;c.save();c.translate(0,hy);c.scale(.5*s,.5*s);c.globalAlpha=fade*Math.min(1,t*3);c.fillStyle=C[1];c.strokeStyle='#1a0e08';c.lineWidth=5;c.beginPath();c.moveTo(-34,-34);c.lineTo(34,-34);c.lineTo(34,6);c.quadraticCurveTo(30,40,0,54);c.quadraticCurveTo(-30,40,-34,6);c.closePath();c.fill();c.stroke();c.fillStyle='#1a0e08';c.fillRect(-34,-6,68,8);c.fillRect(-4,-34,8,86);c.restore()}
 else if(ch==='ps'){// royal confetti + rising crown of stars
  const C=FXCOL.cahaya;const cols=['#ff5a6a','#ffd040','#5ad0ff','#b070ff','#80f090'];
  for(let i=0;i<26;i++){const a=-Math.PI/2+(r()-.5)*2.2,v=(80+r()*130)*s;const x=Math.cos(a)*v*e,y=Math.sin(a)*v*e+t*t*90*s-60*s;c.save();c.translate(x,y);c.rotate(t*10*(r()-.5)*3);c.fillStyle=cols[i%5];c.fillRect(-4*s,-2.5*s,8*s,5*s);c.restore()}
  for(let i=0;i<5;i++){const a=t*4+i/5*6.28;const x=Math.cos(a)*46*s,y=-170*s*e+Math.sin(a)*12*s;star4(x,y,(9+3*Math.sin(t*14+i))*s,C)}
  c.save();c.translate(0,-170*s*e-6*s);c.globalAlpha=fade*Math.min(1,t*3);c.fillStyle='#ffd040';c.strokeStyle='#5a3a08';c.lineWidth=3*s;c.beginPath();c.moveTo(-26*s,8*s);c.lineTo(-30*s,-16*s);c.lineTo(-14*s,-4*s);c.lineTo(0,-24*s);c.lineTo(14*s,-4*s);c.lineTo(30*s,-16*s);c.lineTo(26*s,8*s);c.closePath();c.fill();c.stroke();c.restore();
  c.globalAlpha=fade*.5;const g=c.createRadialGradient(0,-80*s,10,0,-80*s,120*s);g.addColorStop(0,'rgba(255,240,160,.7)');g.addColorStop(1,'rgba(255,240,160,0)');c.fillStyle=g;c.fillRect(-130*s,-210*s,260*s,220*s)}
 else{// puppeteer threads spiralling up, spools and stitched hearts
  const C=FXCOL.air;for(let k=0;k<3;k++){c.strokeStyle=k===1?'#f4f4ff':k?'#cfe8ff':'#d02a3a';c.lineWidth=2.4*s;c.beginPath();for(let i=0;i<=40;i++){const q=i/40;if(q>e)break;const a=q*9+k*2.1+t*3;c.lineTo(Math.cos(a)*(56-q*24)*s,-q*190*s+Math.sin(a)*10*s)}c.stroke()}
  for(let i=0;i<6;i++){const q=(r()*.8+.2)*e,a=r()*6.28;const x=Math.cos(a)*50*s,y=-q*180*s;c.fillStyle=i%2?C[1]:'#e8f4ff';glow(C[1],10);c.beginPath();c.arc(x,y,(3+r()*3)*s,0,7);c.fill()}c.shadowBlur=0;
  c.save();c.translate(0,-188*s*e-10*s);c.globalAlpha=fade*Math.min(1,t*3);c.scale(s,s);c.fillStyle='#e8f4ff';c.strokeStyle='#1a1a2a';c.lineWidth=2.5;c.fillRect(-16,-14,32,6);c.fillRect(-16,8,32,6);c.strokeRect(-16,-14,32,6);c.strokeRect(-16,8,32,6);c.fillStyle=C[1];c.fillRect(-11,-8,22,16);c.strokeRect(-11,-8,22,16);
  c.strokeStyle='#d02a3a';c.lineWidth=2;for(let y=-6;y<8;y+=4){c.beginPath();c.moveTo(-11,y);c.lineTo(11,y+2);c.stroke()}c.restore()}
 c.restore()}
