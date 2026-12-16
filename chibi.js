// ===== Chibi overworld sprites (top-down 2D RPG): 4 directions x 4 walk frames =====
// origin = feet centre on the ground, up is negative. dir: 'down' | 'up' | 'right' | 'left' (left = mirrored right)
const OLc='#18171c';
function Fp(p,col,lw=3){c.fillStyle=col;c.fill(p);c.lineWidth=lw;c.strokeStyle=OLc;c.lineJoin='round';c.lineCap='round';c.stroke(p)}
function sh(p,box,side=1,a=.2){c.save();c.clip(p);c.fillStyle=`rgba(0,0,0,${a})`;const [x,y,w,h]=box;side>0?c.fillRect(x+w*.55,y,w,h):c.fillRect(x-w*.05,y,w*.5,h);c.restore()}
function E(x,y,rx,ry,r=0){const p=new Path2D();p.ellipse(x,y,rx,ry,r,0,7);return p}
function RR(x,y,w,h,r){const p=new Path2D();p.roundRect(x,y,w,h,r);return p}
function PL(pts,close=true){const p=new Path2D();p.moveTo(...pts[0]);pts.slice(1).forEach(q=>p.lineTo(...q));if(close)p.closePath();return p}
function CAP(x0,y0,x1,y1,w){return pCap(x0,y0,x1,y1,w/2,w/2)}
const CB={
 bd:{s:1.14,skin:'#e6c4a2',hair:'#1e2c3a',hairHi:'#3a5a74',iris:'#e8a020',body:'#3a9ab8',bodyD:'#1f3d55',trim:'#e8a030',leg:'#1f3d55',shoe:'#3a9ab8',hipW:20,legW:20,torsoW:42,torsoH:58,armW:17},
 ps:{s:1.04,skin:'#f2d4bc',hair:'#7a42a8',hair2:'#e8782a',iris:'#2a9a90',body:'#1c2448',trim:'#e0b040',leg:'#1c2240',shoe:'#121016',hipW:13,legW:14,torsoW:30,torsoH:54,armW:13},
 wm:{s:.92,skin:'#f6eeea',hair:'#16141e',hairHi:'#3a3650',iris:'#b8283c',body:'#232a5a',trim:'#d8b048',leg:'#f2f0ec',shoe:'#141218',hipW:11,legW:12,torsoW:26,torsoH:40,armW:11}};
const HY=-150;// head centre
// ---------- legs + arms ----------
function legsFront(C,ph,who){const top=-66;[[-1],[1]].forEach(([k])=>{const lift=ph===k?9:0,x=k*C.hipW;
  const L=CAP(x,top,x,-10-lift,C.legW);Fp(L,C.leg);if(who==='wm'){c.save();c.clip(L);c.fillStyle='#141218';for(let y=top;y<0;y+=9)c.fillRect(x-20,y,40,4.5);c.restore();c.strokeStyle=OLc;c.lineWidth=3;c.stroke(L)}
  if(who==='ps'){Fp(CAP(x,-38,x,-10-lift,C.legW+2),'#16141a')}
  if(who==='bd'){Fp(E(x,-40-lift*.5,C.legW*.62,9),'#5ab4d0',2.4)}
  Fp(E(x+k*1,-6-lift,C.legW*.7+2,8),C.shoe)})}
function legsSide(C,ph,who){const top=-66;[[-1],[1]].forEach(([k])=>{const fx=k*ph*16,lift=ph!==0&&k===-1?6:0;
  c.save();if(k===1)c.globalAlpha=1;const L=CAP(0,top,fx,-10-lift,C.legW);Fp(L,k===-1?shadeC(C.leg):C.leg);
  if(who==='wm'){c.save();c.clip(L);c.fillStyle='#141218';for(let y=top;y<0;y+=9)c.fillRect(-40,y,80,4.5);c.restore();c.strokeStyle=OLc;c.lineWidth=3;c.stroke(L)}
  if(who==='ps')Fp(CAP(fx*.5,-38,fx,-10-lift,C.legW+2),'#16141a');if(who==='bd')Fp(E(fx*.5+3,-40,C.legW*.6,9),'#5ab4d0',2.4);
  Fp(E(fx+5,-6-lift,C.legW*.7+5,8),C.shoe);c.restore()})}
function shadeC(hex){const n=parseInt(hex.slice(1),16),r=(n>>16)*.75,g=((n>>8)&255)*.75,b=(n&255)*.75;return `rgb(${r|0},${g|0},${b|0})`}
function armsFront(C,ph,who,front){const y0=-104;[[-1],[1]].forEach(([k])=>{const sw=ph*k*4,x0=k*(C.torsoW+C.armW*.3),x1=k*(C.torsoW+C.armW*.5)+sw*.4,y1=-58-Math.abs(sw);
  if(who==='ps'&&k===-1&&front){return}
  Fp(CAP(x0,y0,x1,y1,C.armW),who==='wm'?C.body:C.body);if(who==='wm'){const A=CAP(x0,y0+24,x1,y1,C.armW-1);c.save();c.clip(A);c.fillStyle='#f2f0ec';c.fillRect(-60,y0,120,80);c.fillStyle='#141218';for(let y=y0+20;y<y1+10;y+=7)c.fillRect(-60,y,120,3.5);c.restore();c.strokeStyle=OLc;c.lineWidth=3;c.stroke(A)}
  if(who==='bd')Fp(E(x1,y1-14,C.armW*.62,10),'#5ab4d0',2.4);
  Fp(E(x1,y1+4,C.armW*.55+1,C.armW*.55+1),who==='bd'?'#2a5a70':C.skin)})}
// ---------- torsos ----------
function torsoFront(C,who,back){const W=C.torsoW,top=-112,bot=-58;
 if(who==='bd'){const P=new Path2D();P.moveTo(-W,top+6);P.quadraticCurveTo(-W-6,top+40,0,bot+4);P.quadraticCurveTo(W+6,top+40,W,top+6);P.quadraticCurveTo(0,top-4,-W,top+6);P.closePath();Fp(P,C.body);sh(P,[-W,top,2*W,60]);
  if(!back){c.save();c.clip(P);c.strokeStyle='#7ccce4';c.lineWidth=6;[[-W,top+6,W,bot],[W,top+6,-W,bot]].forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke()});c.restore();Fp(E(0,top+30,6,6),'#e8ecef',2);c.fillStyle='#c8243a';c.fillRect(-.6,top+25,1.6,5)}
  Fp(RR(-W+6,bot-2,2*W-12,12,3),'#4a5058',2.4);Fp(RR(-W+4,bot-2,2*W-8,7,2),'#7a4a24',2.2);Fp(RR(-5,bot-3,10,9,2),'#c8ccd4',1.8);
  [[-1],[1]].forEach(([k])=>{Fp(E(k*(W+2),top+6,18,15),C.body);sh(E(k*(W+2),top+6,18,15),[k*(W+2)-18,top-9,36,30]);c.strokeStyle=C.trim;c.lineWidth=3;c.beginPath();c.moveTo(k*(W-14),top+16);c.quadraticCurveTo(k*(W+4),top+22,k*(W+18),top+12);c.stroke()});
  [[-1],[1]].forEach(([k])=>Fp(PL([[k*6,bot+8],[k*(W-2),bot+6],[k*(W-4),bot+22],[k*8,bot+22]]),C.body,2.4));return}
 if(who==='ps'){const P=RR(-W,top,2*W,bot-top+10,10);Fp(P,C.body);c.save();c.clip(P);c.strokeStyle='rgba(170,180,230,.25)';c.lineWidth=1.4;for(let x=-W;x<W;x+=6){c.beginPath();c.moveTo(x,top);c.lineTo(x,bot+10);c.stroke()}c.restore();sh(P,[-W,top,2*W,70]);
  if(!back){[top+16,top+28,top+40].forEach(y=>{c.fillStyle=C.trim;c.beginPath();c.arc(0,y,2.6,0,7);c.fill()});Fp(PL([[-16,top-2],[16,top-2],[10,top+8],[0,top+4],[-10,top+8]]),'#f6f2e8',2)}
  Fp(RR(-W,bot-4,2*W,7,2),'#121016',2);if(!back)Fp(RR(-4,bot-5,8,9,2),C.trim,1.6);return}
 // wm: bodice + bell skirt
 const B=RR(-W,top+8,2*W,bot-top-2,8);Fp(B,C.body);
 const S=new Path2D();S.moveTo(-W+2,bot+2);S.lineTo(W-2,bot+2);S.quadraticCurveTo(W+18,-40,W+26,-26);[[W+26,-26],[W+12,-18],[W,-26],[W/2,-18],[0,-26],[-W/2,-18],[-W,-26],[-W-12,-18],[-W-26,-26]].forEach(q=>S.lineTo(...q));S.quadraticCurveTo(-W-18,-40,-W+2,bot+2);S.closePath();
 Fp(S,C.body);sh(S,[-W-26,bot,2*W+52,40]);c.save();c.clip(S);c.fillStyle=C.trim;[[-16,-44],[10,-38],[-4,-30],[22,-32],[-24,-34],[4,-48]].forEach(([x,y])=>{c.beginPath();c.arc(x,y,1.8,0,7);c.fill()});c.restore();
 c.save();c.clip(B);c.fillStyle=C.trim;[[-10,top+20],[12,top+30]].forEach(([x,y])=>{c.beginPath();c.arc(x,y,1.6,0,7);c.fill()});c.restore();
 Fp(RR(-W,bot-4,2*W,6,2),'#c41e3a',2);if(!back){[top+20,top+30,top+40].forEach(y=>{c.fillStyle='#eeeae2';c.beginPath();c.arc(0,y,2.2,0,7);c.fill()});Fp(E(-6,top+9,6,4),'#c41e3a',1.6);Fp(E(6,top+9,6,4),'#c41e3a',1.6)}}
function torsoSide(C,who){const W=C.torsoW*.72,top=-112,bot=-58;
 if(who==='bd'){const P=new Path2D();P.moveTo(-W,top+4);P.quadraticCurveTo(W+14,top-4,W+12,top+30);P.quadraticCurveTo(W+6,bot,0,bot+4);P.lineTo(-W+2,bot+2);P.closePath();Fp(P,C.body);sh(P,[-W,top,2*W+12,60],-1);
  Fp(RR(-W,bot-2,2*W+8,10,3),'#7a4a24',2.2);Fp(PL([[-W+2,bot+6],[W+6,bot+6],[W+2,bot+22],[-W+4,bot+22]]),C.body,2.4);Fp(E(0,top+6,20,16),C.body);c.strokeStyle=C.trim;c.lineWidth=3;c.beginPath();c.moveTo(-16,top+16);c.quadraticCurveTo(0,top+22,16,top+16);c.stroke();return}
 if(who==='ps'){const P=RR(-W,top,2*W,bot-top+10,9);Fp(P,C.body);sh(P,[-W,top,2*W,70],-1);Fp(RR(-W,bot-4,2*W,7,2),'#121016',2);Fp(PL([[W-8,top-2],[W+4,top+2],[W-4,top+8]]),'#f6f2e8',2);return}
 const B=RR(-W,top+8,2*W,bot-top-2,8);Fp(B,C.body);const S=new Path2D();S.moveTo(-W,bot+2);S.lineTo(W,bot+2);S.quadraticCurveTo(W+20,-40,W+24,-26);[[W+24,-26],[W+8,-18],[0,-26],[-W-8,-18],[-W-28,-26]].forEach(q=>S.lineTo(...q));S.quadraticCurveTo(-W-22,-40,-W,bot+2);S.closePath();Fp(S,C.body);sh(S,[-W-28,bot,2*W+52,40],-1);Fp(RR(-W,bot-4,2*W,6,2),'#c41e3a',2)}
// ---------- heads ----------
function eyesFront(C,who,y){[[-1],[1]].forEach(([k])=>{const x=k*15;
  if(who==='wm'){Fp(E(x,y+1,7.5,8.5),'#fffaf6',1.8);c.fillStyle=C.iris;c.beginPath();c.ellipse(x,y+2,5,6.5,0,0,7);c.fill();c.fillStyle='#2a0a10';c.beginPath();c.arc(x,y+2,2.4,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x-1.6,y-.6,1.6,0,7);c.fill();
   c.strokeStyle=OLc;c.lineWidth=3;c.beginPath();c.moveTo(x-8,y-5);c.quadraticCurveTo(x,y-10,x+8,y-5);c.stroke();c.strokeStyle='rgba(110,60,150,.8)';c.lineWidth=1.6;c.beginPath();c.moveTo(x,y+10);c.lineTo(x,y+18);c.stroke();return}
  c.fillStyle='#f6f1e8';c.beginPath();c.moveTo(x-8,y+1);c.quadraticCurveTo(x,y-4,x+8,y+1);c.quadraticCurveTo(x,y+5,x-8,y+1);c.fill();c.fillStyle=C.iris;c.beginPath();c.arc(x,y+1,3.2,0,7);c.fill();c.fillStyle='#120c08';c.beginPath();c.arc(x,y+1,1.5,0,7);c.fill();
  c.strokeStyle=OLc;c.lineWidth=2.8;c.lineCap='round';c.beginPath();c.moveTo(x-9,y);c.quadraticCurveTo(x,y-4.5,x+9,y-1);c.stroke();
  c.lineWidth=2.6;c.beginPath();c.moveTo(x-k*1-8,y-9+(k>0?0:0));c.lineTo(x+8,y-8-(who==='bd'?0:1));c.stroke()});
 if(who==='ps'){c.fillStyle='#c8243a';c.beginPath();c.moveTo(-15,y+8);c.lineTo(-12.5,y+12);c.lineTo(-15,y+16);c.lineTo(-17.5,y+12);c.closePath();c.fill()}
 c.strokeStyle=OLc;c.lineWidth=2;c.beginPath();if(who==='wm'){c.moveTo(-4,y+19);c.quadraticCurveTo(0,y+22,4,y+19)}else if(who==='ps'){c.moveTo(-5,y+20);c.quadraticCurveTo(1,y+22,6,y+18)}else{c.moveTo(-5,y+20);c.quadraticCurveTo(0,y+23,5,y+20)}c.stroke();
 if(who==='wm'){c.fillStyle='rgba(240,120,140,.35)';c.beginPath();c.ellipse(-20,y+12,6,3.4,0,0,7);c.ellipse(20,y+12,6,3.4,0,0,7);c.fill()}}
function headFront(C,who){const y=HY;
 // back hair
 Fp(E(0,y,46,44),C.hair);
 const F=E(0,y+10,36,34);Fp(F,C.skin,2.6);sh(F,[-36,y-24,72,70],1,.12);
 eyesFront(C,who,y+12);
 // front hair per character
 if(who==='bd'){Fp(PL([[-44,y-2],[-40,y-32],[-10,y-46],[26,y-42],[44,y-16],[40,y+2],[30,y-14],[22,y-4],[12,y-18],[0,y-6],[-10,y-20],[-22,y-6],[-32,y-18]]),C.hair);
  [[-1],[1]].forEach(([k])=>{Fp(PL([[k*4,y-40],[k*14,y-44],[k*20,y-78]]),C.hair,2.6);c.fillStyle='#e8862a';c.beginPath();c.arc(k*20,y-78,3.4,0,7);c.fill()});return}
 if(who==='ps'){Fp(PL([[8,y-44],[-26,y-46],[-44,y-28],[-58,y-24],[-50,y-14],[-40,y-12],[-34,y],[-26,y-10],[-16,y+4],[-8,y-12],[2,y-2],[6,y-26]]),C.hair);
  Fp(PL([[6,y-44],[34,y-38],[46,y-16],[44,y+10],[36,y-2],[30,y+6],[24,y-14],[12,y-20],[6,y-26]]),C.hair2);
  const CR=PL([[-24,y-40],[-28,y-62],[-16,y-48],[-8,y-68],[0,y-50],[8,y-68],[16,y-48],[28,y-62],[24,y-40]]);Fp(CR,'#e0b040',2.4);c.fillStyle='#c8243a';c.beginPath();c.moveTo(0,y-56);c.lineTo(4,y-50);c.lineTo(0,y-44);c.lineTo(-4,y-50);c.closePath();c.fill();return}
 Fp(PL([[24,y-40],[-26,y-38],[-44,y-16],[-46,y+30],[-36,y+24],[-34,y-4],[-24,y+2],[-14,y-14],[-6,y+8],[0,y-12],[12,y-4],[22,y-16],[34,y-6],[36,y+24],[46,y+30],[44,y-16]]),C.hair);
 c.strokeStyle='#8a1022';c.lineWidth=7;c.beginPath();c.ellipse(0,y,44,40,0,Math.PI*1.08,Math.PI*1.92);c.stroke();c.strokeStyle='#c41e3a';c.lineWidth=4;c.stroke();
 [[-1],[1]].forEach(([k])=>{Fp(E(k*44,y-22,8,13,k*.6),'#c41e3a',2);Fp(E(k*50,y-12,7,11,k*1.1),'#c41e3a',2)})}
function headBack(C,who){const y=HY;
 if(who==='wm'){Fp(PL([[-46,y-10],[-52,y+70],[-40,y+104],[0,y+110],[40,y+104],[52,y+70],[46,y-10]]),C.hair)}
 Fp(E(0,y,46,44),C.hair);c.save();c.clip(E(0,y,46,44));c.strokeStyle=C.hairHi||'rgba(255,255,255,.2)';c.lineWidth=2;[-20,0,20].forEach(x=>{c.beginPath();c.moveTo(x,y-40);c.quadraticCurveTo(x+4,y,x,y+40);c.stroke()});c.restore();
 if(who==='ps'){c.save();const cl=new Path2D();cl.moveTo(-10,y-60);cl.quadraticCurveTo(-24,y-10,6,y+60);cl.lineTo(80,y+60);cl.lineTo(80,y-60);cl.closePath();c.clip(cl);Fp(E(0,y,46,44),C.hair2);c.strokeStyle='rgba(255,220,170,.6)';c.lineWidth=2;[[10,y-34,30,y+10],[22,y-38,40,y-4]].forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(a+12,(b+e)/2,d,e);c.stroke()});c.restore();c.save();c.clip(E(0,y,46,44));c.strokeStyle='rgba(200,160,255,.5)';c.lineWidth=2;[[-30,y-30,-36,y+14],[-16,y-38,-20,y+20]].forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(a-8,(b+e)/2,d,e);c.stroke()});c.restore();Fp(PL([[-46,y+20],[-36,y+44],[-24,y+30],[-12,y+46],[0,y+32],[12,y+46],[24,y+30],[36,y+44],[46,y+20]],false),'rgba(0,0,0,0)',2);c.strokeStyle=OLc;c.lineWidth=3;c.stroke(E(0,y,46,44));const CR=PL([[-24,y-40],[-28,y-62],[-16,y-48],[-8,y-68],[0,y-50],[8,y-68],[16,y-48],[28,y-62],[24,y-40]]);Fp(CR,'#e0b040',2.4)}
 if(who==='bd')[[-1],[1]].forEach(([k])=>{Fp(PL([[k*4,y-40],[k*14,y-44],[k*20,y-78]]),C.hair,2.6);c.fillStyle='#e8862a';c.beginPath();c.arc(k*20,y-78,3.4,0,7);c.fill()});
 if(who==='wm'){c.strokeStyle='#8a1022';c.lineWidth=7;c.beginPath();c.ellipse(0,y,44,40,0,Math.PI*1.08,Math.PI*1.92);c.stroke();c.strokeStyle='#c41e3a';c.lineWidth=4;c.stroke();[[-1],[1]].forEach(([k])=>{Fp(E(k*44,y-22,8,13,k*.6),'#c41e3a',2);Fp(E(k*50,y-12,7,11,k*1.1),'#c41e3a',2)})}}
function headSide(C,who){const y=HY;// facing right
 Fp(E(-2,y,46,44),C.hair);
 const F=new Path2D();F.moveTo(-6,y-24);F.quadraticCurveTo(38,y-30,40,y+6);F.quadraticCurveTo(42,y+24,30,y+38);F.quadraticCurveTo(10,y+48,-6,y+38);F.closePath();Fp(F,C.skin,2.6);
 Fp(E(-4,y+12,7,9),C.skin,2.2);
 const x=24,ey=y+12;
 if(who==='wm'){Fp(E(x,ey+1,5,8),'#fffaf6',1.8);c.fillStyle=C.iris;c.beginPath();c.ellipse(x+1,ey+2,3.4,6,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x,ey-.5,1.4,0,7);c.fill();c.strokeStyle=OLc;c.lineWidth=3;c.beginPath();c.moveTo(x-5,ey-5);c.quadraticCurveTo(x+2,ey-9,x+7,ey-4);c.stroke();c.strokeStyle='rgba(110,60,150,.8)';c.lineWidth=1.6;c.beginPath();c.moveTo(x,ey+10);c.lineTo(x,ey+18);c.stroke()}
 else{c.fillStyle='#f6f1e8';c.beginPath();c.moveTo(x-5,ey+1);c.quadraticCurveTo(x+1,ey-3,x+6,ey+1);c.quadraticCurveTo(x+1,ey+4,x-5,ey+1);c.fill();c.fillStyle=C.iris;c.beginPath();c.arc(x+2,ey+1,2.6,0,7);c.fill();c.strokeStyle=OLc;c.lineWidth=2.6;c.beginPath();c.moveTo(x-6,ey);c.quadraticCurveTo(x+1,ey-4,x+7,ey);c.stroke();c.beginPath();c.moveTo(x-6,ey-9);c.lineTo(x+7,ey-8);c.stroke()}
 c.strokeStyle=OLc;c.lineWidth=2;c.beginPath();c.moveTo(30,y+32);c.lineTo(36,y+31);c.stroke();
 if(who==='bd'){Fp(PL([[-48,y+8],[-46,y-30],[-14,y-46],[24,y-40],[40,y-20],[30,y-14],[18,y-22],[8,y-10],[-2,y-18],[-10,y],[-20,y+10]]),C.hair);[[0],[1]].forEach(([i])=>{Fp(PL([[-6+i*12,y-40],[4+i*12,y-44],[2+i*16,y-80]]),C.hair,2.6);c.fillStyle='#e8862a';c.beginPath();c.arc(2+i*16,y-80,3.4,0,7);c.fill()});return}
 if(who==='ps'){Fp(PL([[-48,y+10],[-46,y-30],[-10,y-46],[30,y-40],[44,y-22],[34,y-10],[24,y-22],[16,y-6],[6,y-18],[-4,y],[-14,y+8]]),C.hair2);Fp(PL([[-48,y+10],[-46,y-30],[-20,y-44],[-30,y-10],[-22,y+14]]),C.hair);
  const CR=PL([[-22,y-40],[-24,y-62],[-12,y-48],[0,y-68],[8,y-50],[18,y-64],[22,y-40]]);Fp(CR,'#e0b040',2.4);return}
 Fp(PL([[-48,y+10],[-46,y-30],[-10,y-46],[30,y-40],[44,y-18],[40,y+20],[34,y+4],[28,y-8],[18,y+2],[10,y-14],[-6,y-6],[-12,y+20]]),C.hair);
 c.strokeStyle='#c41e3a';c.lineWidth=5;c.beginPath();c.moveTo(-4,y-44);c.quadraticCurveTo(4,y-20,0,y+4);c.stroke();Fp(E(-2,y-34,8,13,-.3),'#c41e3a',2);Fp(E(-12,y-26,7,11,.6),'#c41e3a',2)}
// ---------- extras: Patcheson cloak + scepter, Baldric axe ----------
function cloakBack(who,dir,ph){if(who!=='ps')return;const sw=ph*3;
 if(dir==='down'){[[-1],[1]].forEach(([k])=>{const P=PL([[k*24,-116],[k*48,-104],[k*56+k*sw,-14],[k*38,-12],[k*32,-100]]);Fp(P,'#8c1a2c');Fp(PL([[k*56+k*sw,-14],[k*38,-12],[k*38,-20],[k*56+k*sw,-22]]),'#e4ded2',2)})}
 if(dir==='right'){const P=PL([[-10,-118],[-44-sw,-8],[-14,-6],[8,-110]]);Fp(P,'#8c1a2c');Fp(PL([[-44-sw,-8],[-14,-6],[-14,-15],[-42-sw,-17]]),'#e4ded2',2)}}
function cloakFront(who,dir,ph){if(who!=='ps')return;const sw=ph*3;
 if(dir==='up'){const P=PL([[-40,-118],[40,-118],[52+sw,-8],[-52-sw,-8]]);Fp(P,'#8c1a2c');sh(P,[-52,-118,104,110]);Fp(PL([[-52-sw,-8],[52+sw,-8],[50+sw,-18],[-50-sw,-18]]),'#e4ded2',2);Fp(PL([[-40,-122],[40,-122],[46,-108],[-46,-108]]),'#e4ded2',2)}
 if(dir==='down'||dir==='right')Fp(PL([[-34,-118],[34,-118],[38,-106],[-38,-106]]),'#e4ded2',2)}
function scepter(dir,ph){if(dir==='up')return;const x=dir==='down'?-40:50,y=-62;c.save();c.translate(x,y);c.rotate(dir==='down'?-.08:.12);Fp(RR(-2.5,-56,5,100,2),'#e0b040',2);Fp(E(0,-60,7,7),'#3aa0e8',2);[[-1],[1]].forEach(([k])=>Fp(PL([[k*5,-62],[k*18,-72],[k*14,-60]]),'#e0b040',1.8));c.restore();Fp(E(x,y+2,6,6),'#f2d4bc',2.2)}
function axeBack(dir){if(dir==='down')return;c.save();if(dir==='up'){c.rotate(0)}c.translate(dir==='up'?0:-18,-90);c.rotate(dir==='up'?.6:.5);Fp(RR(-3,-60,6,130,2),'#6a4228',2);Fp(PL([[-3,-58],[-28,-66],[-34,-44],[-28,-26],[-3,-32]]),'#9aa4b4',2.2);c.restore()}
// ---------- one frame ----------
function chibi(who,dir,f){const C=CB[who],ph=[1,0,-1,0][f],bob=ph===0?-2:0;c.save();c.scale(C.s,C.s);c.translate(0,bob);
 // ground shadow
 c.fillStyle='rgba(0,0,0,.22)';c.beginPath();c.ellipse(0,0,C.torsoW+12,8,0,0,7);c.fill();
 if(dir==='left'){c.scale(-1,1);dir='right'}
 if(dir==='down'){cloakBack(who,dir,ph);if(who==='wm')Fp(PL([[-46,HY],[-52,HY+70],[-40,HY+104],[40,HY+104],[52,HY+70],[46,HY]]),C.hair);legsFront(C,ph,who);armsFront(C,ph,who,true);torsoFront(C,who);cloakFront(who,dir,ph);headFront(C,who);if(who==='ps')scepter('down',ph)}
 else if(dir==='up'){legsFront(C,-ph,who);armsFront(C,-ph,who,false);torsoFront(C,who,true);if(who==='bd')axeBack('up');cloakFront(who,dir,ph);headBack(C,who)}
 else{const back=-ph;// far arm, far leg first
  cloakBack(who,dir,ph);const aw=C.armW;
  const arm=(s,dk)=>{const x1=s*12;Fp(CAP(0,-104,x1,-60,aw),dk?shadeC(C.body):C.body);if(who==='bd')Fp(E(x1*.8,-74,aw*.6,9),'#5ab4d0',2.4);Fp(E(x1,-56,aw*.55+1,aw*.55+1),who==='bd'?'#2a5a70':C.skin)};
  if(who==='wm')Fp(PL([[-44,HY-10],[-52,HY+70],[-40,HY+102],[0,HY+98],[4,HY+30],[-10,HY-10]]),C.hair);
  if(who==='bd')axeBack('right');arm(back,true);legsSide(C,ph,who);torsoSide(C,who);cloakFront(who,dir,ph);if(who!=='ps')arm(ph,false);headSide(C,who);if(who==='ps')scepter('right',ph)}
 c.restore()}
