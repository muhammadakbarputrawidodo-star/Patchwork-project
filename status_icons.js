// ===== Status effect icons: free-standing ink glyphs (Patchwork style), read at ~40px =====
// statusIcon(key,size) -> cached canvas.  drawStatusGrid(x,y,list,opts) -> grid under an HP bar.
// Design space: -50..50, origin centre. Ink outline INK, flat colour + hatching, stitch seams, brush grain.
// Boss-only mechanics (not reworked yet) use the white template box.
const STATUS_ICON_KIND={Dread:'main',Burn:'main',Bleed:'main',Fracture:'main',
 Fragile:'basic',Weakness:'basic',Bind:'basic',Stun:'basic',Seated:'basic',Strung:'basic',Haste:'basic',Strength:'basic',Protection:'basic',
 Shield:'basic',Regen:'basic',Poise:'basic',Taunt:'basic',Ward:'basic',Inspired:'basic',Charge:'basic',Resolve:'basic',Panic:'basic',
 Keepsake:'ident',Spotlight:'ident',Electroplate:'ident',Pledge:'ident',
 Tendril:'boss',Jar:'boss',Encore:'boss',Soaked:'boss'};
const _SI={};
(function(){
const LW=5,LM=4,LS=3;               // outline weights in icon units: body / medium / small
const sp=s=>new Path2D(s);
const ring=(p,col,lw=LW)=>{c.fillStyle=col;c.fill(p,'evenodd');c.lineWidth=lw;c.strokeStyle=INK;c.lineJoin='round';c.stroke(p)};
const hx=(p,box,a=.28,side=1,gap=6)=>hatch(p,box,{a,side,gap});
const stitch=(pts,col='#f6efe0',w=2.4,dash=[5,5])=>{c.save();c.setLineDash(dash);c.lineCap='round';c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.stroke();c.restore()};
const ink=(pts,w=LS,col=INK)=>{c.lineCap='round';c.lineJoin='round';c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.stroke()};
const shine=(x,y,rx,ry,r=-.5,a=.55)=>{c.save();c.globalAlpha=a;c.fillStyle='#fff';c.fill(E(x,y,rx,ry,r));c.restore()};
const star4=(x,y,r,col='#fff8d8',lw=2)=>{const p=PL([[x,y-r],[x+r*.25,y-r*.25],[x+r,y],[x+r*.25,y+r*.25],[x,y+r],[x-r*.25,y+r*.25],[x-r,y],[x-r*.25,y-r*.25]]);Fi(p,col,lw)};
const starN=(n,ro,ri,rot=0,jit=null)=>{const a=[];for(let i=0;i<n*2;i++){const r=(i%2?ri:ro)*(jit?jit[i%jit.length]:1),t=rot+i*Math.PI/n;a.push([Math.cos(t)*r,Math.sin(t)*r])}return PL(a)};
const HEART=(s=1,dx=0,dy=0)=>{const p=new Path2D(),X=v=>dx+v*s,Y=v=>dy+v*s;p.moveTo(X(0),Y(40));p.bezierCurveTo(X(-30),Y(18),X(-44),Y(2),X(-44),Y(-16));p.bezierCurveTo(X(-44),Y(-32),X(-30),Y(-40),X(-18),Y(-40));
 p.bezierCurveTo(X(-8),Y(-40),X(-2),Y(-32),X(0),Y(-26));p.bezierCurveTo(X(2),Y(-32),X(8),Y(-40),X(18),Y(-40));p.bezierCurveTo(X(30),Y(-40),X(44),Y(-32),X(44),Y(-16));p.bezierCurveTo(X(44),Y(2),X(30),Y(18),X(0),Y(40));p.closePath();return p};
const DROP=(s=1,dx=0,dy=0)=>{const p=new Path2D(),X=v=>dx+v*s,Y=v=>dy+v*s;p.moveTo(X(0),Y(-44));p.bezierCurveTo(X(10),Y(-24),X(30),Y(-6),X(30),Y(14));p.bezierCurveTo(X(30),Y(32),X(16),Y(44),X(0),Y(44));
 p.bezierCurveTo(X(-16),Y(44),X(-30),Y(32),X(-30),Y(14));p.bezierCurveTo(X(-30),Y(-6),X(-10),Y(-24),X(0),Y(-44));p.closePath();return p};

// ---------------- MAIN DEBUFFS ----------------
_SI.Dread=()=>{ // a pale-eyed shade sinking into dark water, drips falling, bubbles rising
 const body=sp('M0,-46 C16,-30 34,-14 34,8 C34,30 18,40 0,40 C-18,40 -34,30 -34,8 C-34,-14 -16,-30 0,-46 Z');
 Fi(body,'#1f5c6c',LW);hx(body,[-34,-46,68,86],.35,1,5);shadeB(body,[-34,-46,68,86],.18,.55);
 c.save();c.clip(body);c.globalAlpha=.35;c.fillStyle='#5fd0d0';c.fill(E(-12,-18,10,16,-.4));c.restore();
 [[-12,-2],[12,-2]].forEach(([x,y])=>{Fi(E(x,y,7.5,10,x<0?.2:-.2),'#081218',LS);c.fillStyle='#bff6f2';c.fill(E(x+1.5,y-2,2.6,3.2))});
 // tears that run downward
 [[-13,8,-15,30],[12,8,13,24]].forEach(([a,b,d,e])=>{Fi(cap(a,b,d,e,5,3.2),'#8fe6e4',2.2)});
 Fi(E(-15,34,3.4,4.4),'#8fe6e4',2);
 // dark water
 const w1=sp('M-46,20 Q-36,10 -25,20 T-2,20 T21,20 T44,20 L46,24 L46,48 L-46,48 Z');Fi(w1,'#16404e',LM);hx(w1,[-46,10,92,40],.3,0,5);
 const w2=sp('M-40,32 Q-30,24 -20,32 T0,32 T20,32 T40,32');c.lineCap='round';c.strokeStyle=INK;c.lineWidth=5.6;c.stroke(w2);c.strokeStyle='#4fb6be';c.lineWidth=2.6;c.stroke(w2);
 const w3=sp('M-36,20 Q-30,15 -25,20 M-2,20 Q4,15 10,19 M21,20 Q27,15 32,19');c.strokeStyle='#7fe0de';c.lineWidth=2.4;c.stroke(w3);
 // bubbles
 [[24,-26,4.2],[31,-36,2.8],[19,-40,2.2]].forEach(([x,y,r])=>{c.lineWidth=2;c.strokeStyle=INK;c.fillStyle='rgba(160,240,236,.85)';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.stroke()})};

_SI.Burn=()=>{ // three-tongue flame, ember core, flying sparks
 const o=sp('M2,-47 C8,-31 22,-27 20,-11 C28,-17 30,-27 27,-34 C41,-19 41,4 35,18 C29,36 15,45 0,45 C-19,45 -35,33 -35,12 C-35,-6 -23,-15 -19,-29 C-13,-19 -11,-13 -9,-7 C-11,-25 -6,-39 2,-47 Z');
 Fi(o,'#e2381a',LW);hx(o,[-35,-47,76,92],.3,1,5);
 const m=sp('M1,-20 C7,-7 21,-1 19,16 C17,32 7,38 0,38 C-12,38 -23,30 -23,16 C-23,4 -13,-2 -11,-11 C-7,-4 -5,0 -3,4 C-5,-7 -4,-13 1,-20 Z');Fi(m,'#ff9426',LM);
 const k=sp('M0,8 C5,15 10,20 9,28 C8,34 4,36 0,36 C-6,36 -10,32 -10,27 C-10,21 -5,17 -4,12 C-2,16 -1,18 0,20 Z');Fi(k,'#ffe680',LS);
 shine(-24,0,3.5,9,.3,.5);
 [[30,-40,3],[-30,-38,2.4],[38,-28,2]].forEach(([x,y,r])=>Fi(PL([[x,y-r*1.6],[x+r,y],[x,y+r*1.6],[x-r,y]]),'#ffd04a',1.8))};

_SI.Bleed=()=>{ // a sewing needle piercing a blood drop, red thread trailing
 Fi(cap(-36,34,40,-40,5,3),'#d8dde2',LS);c.fillStyle=INK;c.fill(E(35,-35,1.6,4,-.78));
 const th=sp('M35,-35 C44,-24 46,-6 38,2');c.lineCap='round';c.strokeStyle=INK;c.lineWidth=4.4;c.stroke(th);c.strokeStyle='#e0304a';c.lineWidth=2;c.stroke(th);
 const d=DROP(.92,-6,0);Fi(d,'#c41e3a',LW);hx(d,[-34,-42,56,86],.32,1,5);shadeB(d,[-34,-42,56,86],.16,.6);
 shine(-17,6,4,10,.25,.6);shine(-13,-10,2.2,3.4,.3,.6);
 Fi(DROP(.32,32,18),'#d82a44',LS);Fi(DROP(.22,40,36),'#d82a44',2.4);
 // pooled drip under the drop
 Fi(E(-6,44,22,4.5),'#8a1024',LS)};

_SI.Fracture=()=>{ // a teal-green crystal bursting into shards
 Fi(starN(7,47,22,-.3,[1,.9,.86,1,.95,.8,1.04]),'#22a184',LW);
 const core=starN(7,34,14,-.3,[1,.9,.86,1,.95,.8,1.04]);Fi(core,'#4fdcb4',LM);hx(core,[-34,-34,68,68],.26,1,5);
 const mid=PL([[-12,-6],[2,-18],[14,-4],[6,12],[-8,10]]);Fi(mid,'#d2fff0',LS);shine(-2,-8,4,3,-.4,.6);
 ink([2,-18,4,-30,0,-38],2.6);ink([14,-4,26,-6,34,-12],2.6);ink([-8,10,-14,22,-12,30],2.6);ink([-12,-6,-24,-8],2.6);ink([6,12,16,24],2.6);
 [[39,31,.5],[-41,-31,2.2],[33,-41,1.1],[-39,35,3.6]].forEach(([x,y,r])=>{c.save();c.translate(x,y);c.rotate(r);Fi(PL([[0,-8],[7,2],[-1,8],[-6,1]]),'#7aeccb',2.6);c.restore()})};

// ---------------- BASIC ----------------
_SI.Fragile=()=>{ // cracked porcelain heart with a chipped piece
 const h=HEART(.95,0,0);Fi(h,'#efb0ae',LW);hx(h,[-42,-38,84,78],.25,1,6);shine(-24,-22,7,4,-.6,.6);
 ink([0,-25,-6,-12,5,-3,-5,10,1,22],3.4);ink([-6,-12,-18,-8],2.4);ink([5,-3,16,2],2.4);
 c.save();c.translate(36,-32);c.rotate(.4);Fi(PL([[-6,-5],[7,-6],[2,7]]),'#efb0ae',2.6);c.restore();
 Fi(PL([[30,-34],[38,-20],[26,-24]]),'#2a1a20',2)};

_SI.Weakness=()=>{ // a down-arrow split by a crack, strength draining away
 const L=PL([[-36,6],[-15,6],[-15,-44],[2,-44],[-4,-26],[4,-12],[-3,4],[6,20],[0,46]]),R=PL([[36,6],[15,6],[15,-44],[6,-44],[12,-26],[4,-12],[11,4],[2,20],[6,46]]);
 c.save();c.translate(-3,0);Fi(L,'#9a78b0',LW);hx(L,[-36,-44,42,90],.25,0,5);c.restore();
 c.save();c.translate(3,2);Fi(R,'#6e4e8a',LW);hx(R,[0,-44,36,90],.32,1,5);c.restore();
 stitch([-10,-38,-10,-2],'#efe0ff',2.2,[4,4]);stitch([12,-38,12,-2],'#e0cff0',2.2,[4,4]);
 [[-30,30],[34,24]].forEach(([x,y])=>Fi(DROP(.14,x,y),'#b090d0',2.2))};

_SI.Bind=()=>{ // three heavy chain links
 const link=(x,y,r,flat)=>{c.save();c.translate(x,y);c.rotate(r);
  if(flat){const p=new Path2D();p.roundRect(-25,-16,50,32,16);p.roundRect(-14,-6,28,12,6);ring(p,'#9ad0e0',LW);c.save();c.clip(p,'evenodd');c.fillStyle='rgba(0,0,0,.28)';c.fillRect(-26,4,52,14);c.restore();shine(-8,-11,7,2,0,.7)}
  else{const p=RR(-24,-7.5,48,15,7.5);Fi(p,'#6aa8bc',LW);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(-20,1,40,3)}
  c.restore()};
 link(-24,24,-.78,1);link(0,0,-.78,0);link(24,-24,-.78,1)};

_SI.Stun=()=>{ // jagged star with dizzy spiral and orbiting sparks
 const s=starN(9,46,26,-Math.PI/2,[1,.95,1.06,.9]);Fi(s,'#f0c828',LW);hx(s,[-46,-46,92,92],.22,1,6);
 Fi(E(0,0,22,22),'#ffe37a',LM);
 const sp2=new Path2D();for(let i=0;i<=60;i++){const t=i/60*Math.PI*4.2,r=2+i*.27;i?sp2.lineTo(Math.cos(t)*r,Math.sin(t)*r):sp2.moveTo(Math.cos(t)*r,Math.sin(t)*r)}
 c.strokeStyle=INK;c.lineWidth=3.6;c.lineCap='round';c.stroke(sp2)};

_SI.Seated=()=>{ // red velvet theatre seat
 [[-26,28,-28,46],[26,28,28,46]].forEach(([a,b,d,e])=>Fi(cap(a,b,d,e,6),'#2a1a1a',LS));
 const back=RR(-26,-42,52,52,14);Fi(back,'#c83a4a',LW);hx(back,[-26,-42,52,52],.3,1,5);
 stitch([-13,-34,-13,4],'#f0b8a8');stitch([13,-34,13,4],'#f0b8a8');shine(-18,-30,3,7,0,.45);
 const seat=RR(-34,4,68,22,9);Fi(seat,'#a82838',LW);hx(seat,[-34,4,68,22],.3,1,5);
 Fi(RR(-42,-6,12,24,5),'#d8b048',LM);Fi(RR(30,-6,12,24,5),'#d8b048',LM);
 Fi(RR(-20,30,40,9,4),'#e8d090',LS);c.fillStyle=INK;c.font='bold 8px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('A-1',0,35)};

_SI.Strung=()=>{ // puppet control bar with three taut strings
 [[-30,-26,-24,30],[0,-12,0,38],[30,-26,24,30]].forEach(([a,b,d,e])=>{ink([a,b,d,e],6.4);ink([a,b,d,e],3,'#eeeef8')});
 [[-24,32],[0,40],[24,32]].forEach(([x,y])=>{c.lineWidth=3;c.strokeStyle=INK;c.fillStyle='#c41e3a';c.beginPath();c.arc(x,y,5.5,0,7);c.fill();c.stroke()});
 const h=cap(-40,-28,40,-28,14),v=cap(0,-47,0,-8,14);Fi(h,'#8a6a4a',LW);Fi(v,'#9a7a56',LW);hx(h,[-40,-35,80,14],.3,0,4);
 [[-35,-28],[35,-28],[0,-42],[0,-13]].forEach(([x,y])=>Fi(E(x,y,3.4,3.4),'#d8b048',2));
 Fi(PL([[0,-28],[-13,-37],[-13,-19]]),'#c41e3a',2.6);Fi(PL([[0,-28],[13,-37],[13,-19]]),'#c41e3a',2.6);Fi(E(0,-28,4,4),'#e04050',2.2)};

_SI.Haste=()=>{ // double chevron dashing right
 ink([-46,-20,-24,-20],3.2,'#4a8a4a');ink([-48,0,-30,0],3.2,'#4a8a4a');ink([-46,20,-24,20],3.2,'#4a8a4a');
 const ch=x=>PL([[x-16,-38],[x+6,-38],[x+34,0],[x+6,38],[x-16,38],[x+10,0]]);
 const a=ch(-14),b=ch(10);Fi(a,'#5fae5c',LW);hx(a,[-30,-38,50,76],.3,1,5);Fi(b,'#9ae296',LW);hx(b,[-6,-38,50,76],.25,1,5);shine(2,-26,2.2,8,-.6,.5)};

_SI.Strength=()=>{ // bold up-arrow with stitched seam
 const a=PL([[0,-47],[36,-8],[15,-8],[15,44],[-15,44],[-15,-8],[-36,-8]]);Fi(a,'#f0602e',LW);hx(a,[-36,-47,72,91],.3,1,5);
 stitch([0,-34,0,38],'#ffe6c8',2.6);ink([-8,-30,-22,-14],2.4,'rgba(255,240,220,.7)');
 [[-32,24],[32,24],[-30,38],[30,38]].forEach(([x,y],i)=>ink([x,y,x+(x<0?-6:6),y-8],3,INK))};

_SI.Protection=()=>{ // heater shield with stitched leather cross patch
 const s=sp('M-36,-38 L36,-38 C36,0 26,28 0,46 C-26,28 -36,0 -36,-38 Z');Fi(s,'#e0b880',LW);hx(s,[-36,-38,72,84],.3,1,5);
 const cr=PL([[-7,-38],[7,-38],[7,-14],[30,-14],[28,0],[7,0],[7,36],[0,42],[-7,36],[-7,0],[-28,0],[-30,-14],[-7,-14]]);Fi(cr,'#a8743c',LM);
 stitch([-3,-32,-3,32],'#f6e6c8',1.8,[3,3]);stitch([-24,-7,24,-7],'#f6e6c8',1.8,[3,3]);shine(-24,-28,3,8,0,.45)};

_SI.Shield=()=>{ // hexagonal barrier bubble
 const hxp=(r)=>{const a=[];for(let i=0;i<6;i++){const t=Math.PI/6+i*Math.PI/3;a.push([Math.cos(t)*r,Math.sin(t)*r])}return PL(a)};
 const o=hxp(46);Fi(o,'#7ccce4',LW);hx(o,[-46,-46,92,92],.22,1,6);const i=hxp(30);Fi(i,'#bfeaf6',LM);Fi(hxp(14),'#e8f8fc',LS);
 for(let k=0;k<6;k++){const t=Math.PI/6+k*Math.PI/3;ink([Math.cos(t)*14,Math.sin(t)*14,Math.cos(t)*30,Math.sin(t)*30],2.4)}
 shine(-18,-26,10,3.5,-.5,.75)};

_SI.Regen=()=>{ // mended blue heart with a white plus
 const h=HEART(.95,0,2);Fi(h,'#5aaef0',LW);hx(h,[-42,-36,84,78],.25,1,6);
 stitch([0,-22,0,36],'#e8f6ff',2.2,[4,4]);
 Fi(PL([[-8,-14],[8,-14],[8,-4],[18,-4],[18,12],[8,12],[8,22],[-8,22],[-8,12],[-18,12],[-18,-4],[-8,-4]]),'#ffffff',LS);
 shine(-24,-20,7,4,-.6,.55);[[36,-36,5],[42,-20,3.4]].forEach(([x,y,r])=>star4(x,y,r,'#dff6ff',1.6))};

_SI.Poise=()=>{ // tilted gold coin with crosshair engraving and a crit glint
 Fi(E(4,2,30,40,.2),'#b88a20',LW);const f=E(0,0,30,40,.2);Fi(f,'#f2cc48',LW);hx(f,[-30,-40,60,80],.25,1,5);
 Fi(E(0,0,20,28,.2),'#ffe27a',LS);c.save();c.translate(0,0);c.rotate(.2);ink([0,-20,0,20],2.6);ink([-14,0,14,0],2.6);c.restore();Fi(E(0,0,5,5),'#f0602e',2);
 star4(28,-32,15,'#ffffff',2.4)};

_SI.Taunt=()=>{ // brass shouting horn
 const h=sp('M-44,-9 L-18,-9 L16,-32 C22,-20 22,20 16,32 L-18,9 L-44,9 Z');Fi(h,'#c8964a',LW);hx(h,[-44,-32,66,64],.3,1,5);
 Fi(E(16,0,8,32),'#a8743c',LM);Fi(E(17,0,4,20),'#3a2414',LS);Fi(RR(-30,6,10,18,3),'#7a4a24',LS);
 [[28,-14,42,-26],[31,0,47,0],[28,14,42,26]].forEach(l=>{ink(l,6.2);ink(l,3,'#ffd27a')})};

_SI.Ward=()=>{ // golden charm with a four-point star, hung on thread
 ink([0,-46,0,-30],3.4,INK);const lp=E(0,-40,6,6);c.lineWidth=3.2;c.strokeStyle=INK;c.stroke(lp);
 const o=E(0,6,38,38);Fi(o,'#e8b840',LW);hx(o,[-38,-32,76,76],.25,1,6);
 const p=new Path2D();p.arc(0,6,30,0,7);p.arc(0,6,24,0,7);ring(p,'#fff0a8',LS);
 star4(0,6,22,'#ffffff',LS);
 for(let k=0;k<8;k++){const t=k*Math.PI/4+Math.PI/8;Fi(E(Math.cos(t)*34,6+Math.sin(t)*34,2.6,2.6),'#a8743c',1.6)}};

_SI.Inspired=()=>{ // sunburst with a warm heart at its core
 const s=starN(12,46,30,0,[1,.82]);Fi(s,'#f8c850',LW);hx(s,[-46,-46,92,92],.18,1,6);
 Fi(E(0,0,26,26),'#fff0b0',LM);const h=HEART(.44,0,2);Fi(h,'#f0607a',LS);shine(-7,-6,3,2,-.6,.7);
 [[-28,-34,5],[32,-30,4]].forEach(([x,y,r])=>star4(x,y,r,'#ffffff',1.6))};

_SI.Charge=()=>{ // Loomtech bobbin wound with yellow thread, lightning across
 Fi(RR(-30,-42,60,12,5),'#8a6a4a',LM);Fi(RR(-30,30,60,12,5),'#8a6a4a',LM);
 const sp1=RR(-22,-32,44,64,6);Fi(sp1,'#ffe640',LM);c.save();c.clip(sp1);c.strokeStyle='rgba(120,90,0,.55)';c.lineWidth=1.6;for(let y=-30;y<34;y+=5){c.beginPath();c.moveTo(-24,y);c.lineTo(24,y+3);c.stroke()}c.restore();c.lineWidth=LM;c.strokeStyle=INK;c.stroke(sp1);
 const b=PL([[6,-46],[-18,4],[-2,4],[-10,46],[20,-8],[4,-8],[14,-46]]);Fi(b,'#fffbe0',LM);
 ink([-36,-20,-44,-26],3);ink([38,14,46,20],3)};

_SI.Resolve=()=>{ // calm porcelain mask
 const m=sp('M0,-44 C26,-44 38,-26 38,-2 C38,26 20,44 0,44 C-20,44 -38,26 -38,-2 C-38,-26 -26,-44 0,-44 Z');Fi(m,'#eae6f2',LW);hx(m,[-38,-44,76,88],.22,1,6);
 [[-14,-6],[14,-6]].forEach(([x,y])=>{const e=sp(`M${x-10},${y} Q${x},${y-8} ${x+10},${y}`);c.strokeStyle=INK;c.lineWidth=3.6;c.lineCap='round';c.stroke(e)});
 const mo=sp('M-10,20 Q0,26 10,20');c.stroke(mo);Fi(E(-24,8,5,3),'#f0b0c0',1.4);Fi(E(24,8,5,3),'#f0b0c0',1.4);
 stitch([-30,-24,-18,-36],'#7a8ab8',2,[3,3])};

_SI.Panic=()=>{ // cracked mask with spiral eyes
 const m=sp('M0,-44 C26,-44 38,-26 38,-2 C38,26 20,44 0,44 C-20,44 -38,26 -38,-2 C-38,-26 -26,-44 0,-44 Z');Fi(m,'#c8b4d8',LW);hx(m,[-38,-44,76,88],.3,1,5);
 [[-14,-6],[14,-6]].forEach(([x,y])=>{const p=new Path2D();for(let i=0;i<=30;i++){const t=i/30*Math.PI*3.4,r=1+i*.3;i?p.lineTo(x+Math.cos(t)*r,y+Math.sin(t)*r):p.moveTo(x,y)}c.strokeStyle=INK;c.lineWidth=2.6;c.stroke(p)});
 Fi(sp('M-14,18 L-8,24 L-2,18 L4,24 L10,18 L14,22 L10,30 L-10,30 Z'),'#3a1424',LS);
 ink([4,-44,0,-30,8,-22,2,-12],3.2);shine(-24,-24,4,7,.4,.45)};

// ---------------- IDENTITY SPECIALS ----------------
_SI.Keepsake=()=>{ // heart locket with violet enamel on a chain, pawn tag
 const ch=sp('M-26,-30 Q0,-58 26,-30');c.setLineDash([5,3]);c.strokeStyle=INK;c.lineWidth=4.6;c.stroke(ch);c.strokeStyle='#d8b048';c.lineWidth=2.4;c.stroke(ch);c.setLineDash([]);
 Fi(E(0,-38,5,5),'#d8b048',LS);
 const h=HEART(.86,0,6);Fi(h,'#d8b048',LW);hx(h,[-38,-30,76,72],.2,1,6);const e=HEART(.6,0,6);Fi(e,'#9a6ad8',LS);
 shine(-12,-6,5,3,-.6,.7);Fi(E(0,4,4,4),'#f0e0ff',1.6);
 c.save();c.translate(30,30);c.rotate(-.35);Fi(RR(-8,-6,18,13,2),'#f2e6c8',2.4);c.fillStyle=INK;c.fillRect(-4,-2,10,1.8);c.fillRect(-4,2,7,1.8);c.restore();ink([20,22,26,24],2)};

_SI.Spotlight=()=>{ // stage lamp throwing a warm cone
 const beam=PL([[-12,-16],[-2,-26],[44,26],[16,44]]);c.save();c.globalAlpha=.92;Fi(beam,'#fff0a8',LS);c.restore();
 c.save();c.clip(beam);c.fillStyle='rgba(255,255,255,.6)';c.fill(PL([[-8,-22],[-4,-24],[36,36],[28,40]]));c.restore();
 Fi(E(30,36,17,7,-.6),'#ffe27a',LS);
 c.save();c.translate(-20,-26);c.rotate(.75);Fi(RR(-16,-13,30,26,6),'#8c1a2c',LW);hx(RR(-16,-13,30,26,6),[-16,-13,30,26],.3,1,4);Fi(RR(11,-16,8,32,3),'#d8b048',LM);Fi(RR(-23,-5,9,10,2),'#2a1a1a',LS);c.restore();
 star4(16,10,10,'#ffffff',2)};

_SI.Electroplate=()=>{ // riveted metal plate, gold-plated, crackling
 c.save();c.rotate(-.18);const p=RR(-34,-34,68,68,8);Fi(p,'#a8b0b8',LW);hx(p,[-34,-34,68,68],.28,1,5);
 const g=RR(-26,-26,52,52,5);Fi(g,'#e8c850',LM);shine(-12,-16,12,4,-.5,.55);
 [[-28,-28],[28,-28],[-28,28],[28,28]].forEach(([x,y])=>Fi(E(x,y,3.6,3.6),'#d8dde2',2));c.restore();
 const b=PL([[-4,-46],[-18,-2],[-4,-2],[-14,46],[16,-10],[2,-10],[12,-46]]);Fi(b,'#fff6a0',LM);
 [[-42,-12,-34,-6,-44,2],[42,8,34,14,44,22]].forEach(l=>{ink(l,5.4);ink(l,2.4,'#ffe640')})};

_SI.Pledge=()=>{ // lilac wax seal with ribbon tails and a hand-on-heart mark
 Fi(PL([[-14,18],[-26,48],[-16,42],[-8,48],[-2,20]]),'#7a4ab0',LM);Fi(PL([[2,20],[10,48],[18,42],[28,48],[14,18]]),'#9a6ad8',LM);
 const w=starN(14,38,33,0,[1,.97,1.02,.95]);Fi(w,'#b878e8',LW);hx(w,[-38,-38,76,76],.25,1,5);
 Fi(E(0,0,24,24),'#9a5ad0',LM);const h=HEART(.36,0,1);Fi(h,'#f0d8ff',LS);shine(-16,-20,6,3,-.6,.5)};

// ---------------- template (boss-only / unknown) ----------------
_SI._tpl=()=>{const p=RR(-40,-40,80,80,14);c.fillStyle='#fbfaf6';c.fill(p);c.lineWidth=3;c.strokeStyle='#3a3438';c.stroke(p);
 c.fillStyle='rgba(60,52,56,.22)';c.font='bold 52px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('?',0,4)};
})();

let _SIgrain=null;
function _siGrain(){if(_SIgrain)return _SIgrain;const k=document.createElement('canvas');k.width=k.height=96;const x=k.getContext('2d');let s=11;const r=()=>{s=(s*16807)%2147483647;return s/2147483647};
 for(let i=0;i<70;i++){x.strokeStyle=`rgba(255,255,255,${.05+r()*.12})`;x.lineWidth=1+r()*2;x.beginPath();const a=r()*96,b=r()*96;x.moveTo(a,b);x.lineTo(a+8+r()*14,b-4-r()*8);x.stroke()}
 for(let i=0;i<140;i++){x.fillStyle=`rgba(0,0,0,${.06+r()*.14})`;x.fillRect(r()*96,r()*96,1+r()*1.6,1+r()*1.6)}
 return _SIgrain=k}
const _SIcache={};
function statusIcon(key,size=40){const id=key+'|'+size;if(_SIcache[id])return _SIcache[id];
 const kind=STATUS_ICON_KIND[key],fn=(kind&&kind!=='boss'&&_SI[key])||_SI._tpl,tpl=fn===_SI._tpl;
 const S=Math.ceil(size),inner=document.createElement('canvas');inner.width=inner.height=S;const x=inner.getContext('2d');
 const oc=c;c=x;try{x.translate(S/2,S/2);x.scale(S/104,S/104);fn()}catch(e){console.warn('statusIcon',key,e)}finally{c=oc}
 if(!tpl){x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-atop';x.fillStyle=x.createPattern(_siGrain(),'repeat');x.save();x.scale(S/96*1.2,S/96*1.2);x.fillRect(0,0,96,96);x.restore();x.globalCompositeOperation='source-over'}
 const out=document.createElement('canvas');out.width=out.height=S;const o=out.getContext('2d');
 o.shadowColor='rgba(0,0,0,.75)';o.shadowBlur=Math.max(2,S*.06);o.shadowOffsetY=S*.02;o.drawImage(inner,0,0);o.shadowColor='transparent';o.drawImage(inner,0,0);
 return _SIcache[id]=out}

// list: [{k,p,c}] or [[k,p,c]].  opts: {size=40, cols=4, gx, gy, ctx, align:'left'|'center'}
// Potency is drawn left of the icon, Count right (Limbus-style); mech statuses show only Potency.
function _siNum(x,str,X,Y,sz,al){x.font=`bold ${sz}px ${typeof FONT!=='undefined'?FONT:"'Oswald','Arial Narrow',sans-serif"}`;x.textAlign=al;x.textBaseline='alphabetic';x.lineJoin='round';
 x.strokeStyle='#100c0e';x.lineWidth=Math.max(2.5,sz*.24);x.strokeText(str,X,Y);x.fillStyle='#f6f0e2';x.fillText(str,X,Y)}
function drawStatusGrid(X,Y,list,opts={}){const x=opts.ctx||c,size=opts.size||40,cols=opts.cols||4,cw=opts.gx||size*2,rh=opts.gy||size*1.12;
 const items=(list||[]).map(e=>Array.isArray(e)?{k:e[0],p:e[1],c:e[2]}:e).filter(e=>e&&e.k);
 const n=Math.min(cols,items.length),w=n*cw,ox=opts.align==='center'?X-w/2:X,ns=Math.round(size*(opts.ns||.62)),inn=opts.inner;
 items.forEach((e,i)=>{const cx=ox+(i%cols)*cw+cw/2,cy=Y+Math.floor(i/cols)*rh;
  x.drawImage(statusIcon(e.k,size),Math.round(cx-size/2),Math.round(cy));
  const mech=typeof ST!=='undefined'&&ST[e.k]&&ST[e.k].mech,by=cy+size*.94;
  // inner: numbers sit on the icon's bottom corners (compact grid); otherwise they hang outside the icon
  if(e.p!=null&&e.p!==0)_siNum(x,String(e.p),inn?cx-size*.5:cx-size*.34,by,ns,inn?'left':'right');
  if(!mech&&e.c!=null&&e.c!==0)_siNum(x,String(e.c),inn?cx+size*.5:cx+size*.34,by,ns,inn?'right':'left')});
 return {w,h:Math.ceil(items.length/cols)*rh}}
