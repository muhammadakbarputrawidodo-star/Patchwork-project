let HATK=0,HST=1,HEL='api';const EYECOL={api:['#ff6a1a','#ffd080'],air:['#2a9ad8','#bfeaff'],angin:['#5ac05a','#d8f4c8']};
// ===== Base Hollow designs: Api / Air / Angin, 3 evolution stages each =====
// origin = feet centre, up negative, creatures face LEFT. Hollow signature: blank cracked mask + red String tied in a knot.
const HK='#141216';
function hF(p,col,lw=4){c.fillStyle=col;c.fill(p);c.lineWidth=lw;c.strokeStyle=HK;c.lineJoin='round';c.lineCap='round';c.stroke(p)}
function P2(d){return new Path2D(d)}
function glowLine(pts,col,w=3,blur=12){c.save();c.lineCap='round';c.lineJoin='round';c.shadowColor=col;c.shadowBlur=blur;c.strokeStyle=col;c.lineWidth=w;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();c.restore()}
function cracks(clip,list,col,w=3){c.save();c.clip(clip);list.forEach(l=>glowLine(l,col,w));c.restore()}
let hs=9;const hr=()=>((hs=hs*16807%2147483647)/2147483647);
function embers(x,y,w,h,n,col){for(let i=0;i<n;i++){const ex=x+hr()*w,ey=y+hr()*h,r=1.5+hr()*4;c.save();c.shadowColor=col;c.shadowBlur=8;c.fillStyle=col;c.beginPath();c.ellipse(ex,ey,r,r*1.6,hr()*3,0,7);c.fill();c.restore()}}
// blank Hollow mask: one dark eye socket, a crack, a stitched seam
function hMask(x,y,s,rot=0,o={}){c.save();c.translate(x,y);c.rotate(rot);if(HST<3)s*=1.3;const [ic,ih]=EYECOL[HEL];const w=s*1.05,h=s*.62;
 const A=P2(`M${-w} 0 Q0 ${-h*1.6} ${w} 0 Q0 ${h*1.6} ${-w} 0 Z`);
 if(HST<3){// sewn shut: swollen lid, a seam, cross stitches
  hF(A,'#6a5a5c',Math.max(2.6,s*.1));c.save();c.clip(A);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(-w,0,2*w,h*2);c.fillStyle='rgba(255,255,255,.18)';c.beginPath();c.ellipse(-w*.2,-h*.5,w*.5,h*.25,0,0,7);c.fill();c.restore();
  c.strokeStyle=HK;c.lineWidth=Math.max(2,s*.07);c.beginPath();c.moveTo(-w*.9,0);c.quadraticCurveTo(0,h*.25,w*.9,0);c.stroke();
  c.lineCap='round';for(let k=-2;k<=2;k++){const xx=k*w*.32,yy=h*.12*(1-Math.abs(k)/3),L=h*(.95-Math.abs(k)*.18);c.strokeStyle='#e8dcc8';c.lineWidth=Math.max(3,s*.13);c.beginPath();c.moveTo(xx-s*.04,yy-L);c.lineTo(xx+s*.04,yy+L);c.stroke();c.strokeStyle='#1a1214';c.lineWidth=Math.max(1.6,s*.06);c.stroke();c.fillStyle='#1a1214';c.beginPath();c.arc(xx-s*.04,yy-L,s*.05,0,7);c.arc(xx+s*.04,yy+L,s*.05,0,7);c.fill()}
  c.save();c.globalAlpha=.85;c.fillStyle=ic;c.beginPath();c.ellipse(0,h*.2,w*.3,h*.08,0,0,7);c.fill();c.restore()}
 else{// open, with the torn stitches left around it
  hF(A,'#f2ece2',Math.max(2.6,s*.1));c.save();c.clip(A);c.strokeStyle='rgba(180,40,40,.5)';c.lineWidth=Math.max(1,s*.03);[[-1,-.3],[-1,.3],[1,-.2],[1,.35]].forEach(([k,d])=>{c.beginPath();c.moveTo(k*w,d*h);c.quadraticCurveTo(k*w*.6,d*h*1.6,k*w*.35,d*h*.6);c.stroke()});
  c.save();c.shadowColor=ic;c.shadowBlur=s*.6;const g=c.createRadialGradient(0,0,s*.05,0,0,s*.5);g.addColorStop(0,ih);g.addColorStop(.6,ic);g.addColorStop(1,'#1a0a08');c.fillStyle=g;c.beginPath();c.arc(0,0,s*.5,0,7);c.fill();c.restore();
  c.fillStyle=HK;c.beginPath();c.ellipse(0,0,s*.1,s*.36,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(-s*.18,-s*.18,s*.09,0,7);c.fill();c.restore();
  c.lineWidth=Math.max(2.6,s*.1);c.strokeStyle=HK;c.stroke(A);
  // stitch holes + broken thread stubs on both lids
  c.strokeStyle='#1a1214';c.lineWidth=Math.max(1.6,s*.06);c.lineCap='round';for(let k=-3;k<=3;k++){const xx=k*w*.24,yt=-h*(1-Math.abs(k)/4.2)*.8-s*.06,yb=h*(1-Math.abs(k)/4.2)*.8+s*.06;
   c.beginPath();c.moveTo(xx,yt);c.lineTo(xx+(k%2?s*.05:-s*.05),yt-s*.2);c.stroke();c.beginPath();c.moveTo(xx,yb);c.lineTo(xx+(k%2?-s*.06:s*.04),yb+s*.18);c.stroke();
   c.fillStyle='#3a1a1a';c.beginPath();c.arc(xx,yt,s*.035,0,7);c.arc(xx,yb,s*.035,0,7);c.fill()}}
 if(o.tear){c.strokeStyle=o.tear;c.lineWidth=Math.max(2,s*.08);c.beginPath();c.moveTo(0,h*.8);c.quadraticCurveTo(-s*.06,h*1.6,0,h*2.4);c.stroke()}
 c.restore()}
// the red String with its knot
function knotString(pts,w=3){return;c.save();c.lineCap='round';c.lineJoin='round';c.strokeStyle=HK;c.lineWidth=w+3;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();c.strokeStyle='#c41e3a';c.lineWidth=w;c.stroke();
 const [kx,ky]=pts[1];c.fillStyle='#c41e3a';c.strokeStyle=HK;c.lineWidth=2.4;c.beginPath();c.ellipse(kx,ky,w*2.4,w*1.8,.4,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(kx-w*2,ky);c.quadraticCurveTo(kx,ky-w*2.4,kx+w*2,ky);c.stroke();c.restore()}
function shadowGround(w){c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(0,4,w,w*.12,0,0,7);c.fill()}

// ===================== API =====================
const FI={ash:'#2a201c',ash2:'#3c2c26',lava:'#ff6a1a',lava2:'#ffb040',hot:'#ffe6a0'};
function emberHusk(){HST=1;HEL='api';shadowGround(80);
 // legs
 [[-6,-120,-30,-62,-40,0],[22,-118,40,-60,30,0]].forEach(([a,b,cx,cy,d,e])=>{const L=P2(`M${a-9} ${b} L${cx-8} ${cy} L${d-7} ${e} L${d+12} ${e} L${cx+8} ${cy} L${a+9} ${b} Z`);hF(L,FI.ash);cracks(L,[[[a,b],[cx,cy+4],[d,e-6]]],FI.lava,2.4)});
 // hunched torso
 const T=P2('M-56 -236 C-70 -200 -40 -140 -14 -116 L36 -116 C58 -160 40 -230 4 -262 C-22 -276 -48 -260 -56 -236 Z');hF(T,FI.ash);
 cracks(T,[[[-30,-250],[-20,-200],[-34,-160],[-10,-130]],[[20,-240],[6,-200],[24,-160]],[[-6,-210],[14,-190]]],FI.lava,3);
 // ribs glowing through
 c.save();c.clip(T);[-200,-182,-164].forEach(y=>glowLine([[-30,y],[0,y+6],[20,y]],FI.lava2,2.2));c.restore();
 // long arms dragging
 (HATK?[[-40,-232,-120,-250,-190,-236],[10,-240,-80,-270,-170,-290]]:[[-40,-232,-86,-160,-84,-60],[10,-240,-36,-170,-58,-80]]).forEach(([a,b,cx,cy,d,e],i)=>{const A=P2(`M${a} ${b-8} Q${cx-6} ${cy} ${d-6} ${e} L${d+6} ${e+2} Q${cx+12} ${cy} ${a+12} ${b+6} Z`);hF(A,i?FI.ash2:FI.ash);cracks(A,[[[a,b],[cx,cy],[d,e]]],FI.lava,2);
  for(let f=-1;f<=1;f++){c.strokeStyle=HK;c.lineWidth=4;c.beginPath();c.moveTo(d,e);HATK?c.lineTo(d-24,e+f*9):c.lineTo(d+f*8-4,e+22);c.stroke()}});
 // head + mask
 hF(P2('M-74 -270 C-80 -300 -40 -312 -24 -290 C-14 -272 -30 -250 -52 -248 C-66 -248 -72 -258 -74 -270 Z'),FI.ash);
 hMask(-62,-276,22,-.25,{eye:FI.lava2});
 knotString([[-30,-284],[-6,-300],[30,-312],[70,-300]]);
 embers(-90,-330,180,120,14,FI.lava2)}
function cinderWretch(){HST=2;HEL='api';shadowGround(150);
 // four spindly legs
 [[-70,-190,-130,-90,-150,0],[-40,-180,-70,-90,-90,0],[60,-170,110,-90,120,0],[90,-160,150,-80,170,0]].forEach(([a,b,cx,cy,d,e],i)=>{const L=P2(`M${a-7} ${b} L${cx-6} ${cy} L${d-5} ${e} L${d+9} ${e} L${cx+7} ${cy} L${a+8} ${b} Z`);hF(L,i%2?FI.ash2:FI.ash,3.6);cracks(L,[[[a,b],[cx,cy],[d,e]]],FI.lava,2);
  c.strokeStyle=HK;c.lineWidth=4;[-1,0,1].forEach(f=>{c.beginPath();c.moveTo(d,e-4);c.lineTo(d+f*14,e+2);c.stroke()})});
 // long body slab
 const B=P2('M-150 -250 C-120 -290 -40 -250 20 -230 C80 -214 150 -210 190 -170 C160 -150 100 -150 40 -160 C-20 -170 -100 -170 -140 -200 Z');hF(B,FI.ash);
 cracks(B,[[[-130,-240],[-80,-220],[-40,-232],[10,-210],[60,-200],[120,-186],[170,-176]],[[-90,-190],[-50,-210]],[[30,-170],[70,-196]]],FI.lava,3.4);
 // burning branches off the back
 [[-40,-240,-60,-330,-90,-360],[0,-232,10,-320,-10,-370],[60,-216,90,-300,130,-330],[120,-200,170,-260,200,-270]].forEach(([a,b,cx,cy,d,e])=>{c.strokeStyle=HK;c.lineWidth=10;c.lineCap='round';c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(cx,cy,d,e);c.stroke();c.strokeStyle=FI.ash2;c.lineWidth=5;c.stroke();
  c.save();c.translate(d,e);[[-14,-34,-1],[0,-46,0],[12,-30,1]].forEach(([x,h,k])=>{const p=P2(`M${x-9} 6 C${x-16} ${h*.4} ${x-4} ${h*.6} ${x+k*6} ${h} C${x+6} ${h*.5} ${x+16} ${h*.3} ${x+9} 6 Z`);hF(p,k?FI.lava:FI.lava2,2.4)});c.save();c.shadowColor=FI.lava;c.shadowBlur=16;c.fillStyle='rgba(255,200,120,.5)';c.beginPath();c.arc(0,-14,18,0,7);c.fill();c.restore();c.restore()});
 // tail ember drag
 glowLine([[180,-176],[230,-150],[260,-150]],FI.lava,4);
 // neck + head jutting forward with the mask, half melted
 hF(P2('M-140 -220 L-190 -250 L-210 -232 L-150 -196 Z'),FI.ash);
 hMask(-206,-250,30,-.5,{eye:FI.lava2});c.save();c.fillStyle=FI.lava;c.shadowColor=FI.lava;c.shadowBlur=10;c.beginPath();c.moveTo(-220,-222);c.quadraticCurveTo(-214,-200,-222,-186);c.quadraticCurveTo(-206,-198,-200,-226);c.fill();c.restore();
 knotString([[-150,-240],[-120,-280],[-90,-300],[-50,-296]]);
 embers(-220,-400,460,260,30,FI.lava2)}
function pyreColossus(){HST=3;HEL='api';shadowGround(200);
 // stumpy log legs
 [[-70,-170,-90,0],[70,-170,90,0]].forEach(([a,b,d,e])=>{const L=P2(`M${a-34} ${b} L${d-38} ${e} L${d+38} ${e} L${a+34} ${b} Z`);hF(L,FI.ash);cracks(L,[[[a-10,b],[d-6,e-20]],[[a+16,b+30],[d+20,e-10]]],FI.lava,3)});
 // pyre body: stacked charred logs forming a cage
 const body=P2('M-150 -420 C-190 -300 -160 -200 -110 -160 L110 -160 C170 -210 190 -320 150 -420 C80 -470 -80 -470 -150 -420 Z');hF(body,FI.ash,5);
 c.save();c.clip(body);
 // inner fire
 const g=c.createRadialGradient(0,-300,10,0,-300,160);g.addColorStop(0,FI.hot);g.addColorStop(.5,FI.lava);g.addColorStop(1,'rgba(120,20,0,.9)');c.fillStyle=g;c.fillRect(-120,-430,240,260);
 // log bars
 [-400,-350,-300,-250,-200].forEach((y,i)=>{c.fillStyle=i%2?FI.ash2:FI.ash;c.strokeStyle=HK;c.lineWidth=5;c.beginPath();c.roundRect(-200,y-10+(i%2?6:0),400,22,10);c.fill();c.stroke()});
 [-90,-30,30,90].forEach(x=>{c.fillStyle=FI.ash;c.strokeStyle=HK;c.lineWidth=5;c.beginPath();c.roundRect(x-11,-440,22,290,8);c.fill();c.stroke()});
 c.restore();c.lineWidth=5;c.strokeStyle=HK;c.stroke(body);
 // the mask burning in the chest cage
 hMask(-10,-300,44,.05,{eye:FI.hot});
 // massive log arms
 (HATK?[[-150,-400,-300,-360,-330,-60],[150,-400,40,-470,-190,-70]]:[[-150,-400,-250,-260,-230,-90],[150,-400,240,-300,260,-140]]).forEach(([a,b,cx,cy,d,e])=>{const A=P2(`M${a-30} ${b} Q${cx-30} ${cy} ${d-34} ${e} L${d+34} ${e} Q${cx+30} ${cy} ${a+30} ${b+20} Z`);hF(A,FI.ash,5);cracks(A,[[[a,b+10],[cx,cy],[d,e]],[[a+10,b+40],[cx+20,cy+40]]],FI.lava,4);
  c.save();c.translate(d,e+6);for(let k=-2;k<=2;k++){const p=P2(`M${k*12-8} 0 Q${k*12-12} 30 ${k*12} 44 Q${k*12+12} 30 ${k*12+8} 0 Z`);hF(p,FI.ash2,3)}c.restore()});
 // burning crown on top
 for(let k=-4;k<=4;k++){const h=60+(4-Math.abs(k))*22;const p=P2(`M${k*30-20} -430 Q${k*30-26} ${-430-h*.6} ${k*30} ${-430-h} Q${k*30+26} ${-430-h*.6} ${k*30+20} -430 Z`);hF(p,k%2?FI.lava2:FI.lava,3)}
 knotString([[60,-450],[110,-520],[170,-540],[230,-520]],4);
 embers(-260,-640,520,500,50,FI.lava2)}

// ===================== AIR =====================
const WA={skin:'#a8d0dc',skin2:'#7ab0c4',deep:'#1c4a66',water:'rgba(110,200,235,.55)',hi:'#e8faff',weed:'#2a5a4a'};
function drownedHusk(){HST=1;HEL='air';
 c.fillStyle=WA.water;c.beginPath();c.ellipse(0,2,90,12,0,0,7);c.fill();c.strokeStyle='rgba(20,60,90,.6)';c.lineWidth=2;c.stroke();
 [[-14,-112,-24,0],[20,-112,24,0]].forEach(([a,b,d,e])=>{const L=P2(`M${a-14} ${b} L${d-12} ${e} L${d+12} ${e} L${a+12} ${b} Z`);hF(L,WA.skin2)});
 // bloated translucent body
 const T=P2('M-60 -220 C-110 -180 -96 -110 -50 -100 L60 -100 C110 -130 96 -210 40 -246 C10 -264 -40 -250 -60 -220 Z');hF(T,WA.skin);
 c.save();c.clip(T);c.fillStyle='rgba(28,74,102,.45)';c.beginPath();c.ellipse(4,-160,46,40,0,0,7);c.fill();c.fillStyle='rgba(20,30,40,.7)';c.beginPath();c.ellipse(4,-160,22,26,0,0,7);c.fill();
 c.strokeStyle='rgba(232,250,255,.8)';c.lineWidth=3;c.beginPath();c.arc(-20,-200,40,3.6,4.6);c.stroke();c.restore();
 // limp arms
 (HATK?[[-50,-200,-110,-140],[40,-210,-80,-150]]:[[-50,-200,-80,-120],[40,-210,64,-120]]).forEach(([a,b,d,e])=>{hF(P2(`M${a-10} ${b} Q${(a+d)/2-14} ${(b+e)/2} ${d-8} ${e} L${d+8} ${e+4} Q${(a+d)/2+10} ${(b+e)/2} ${a+10} ${b+6} Z`),WA.skin2)});
 // head with seaweed hair and weeping mask
 hF(P2('M-60 -250 C-70 -290 -20 -310 0 -286 C10 -270 -6 -246 -30 -240 C-48 -238 -58 -244 -60 -250 Z'),WA.skin);
 [[-50,-286,-70,-220],[-30,-292,-40,-200],[-8,-290,10,-220],[-62,-272,-84,-200]].forEach(([a,b,d,e])=>{c.strokeStyle=HK;c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(a-16,(b+e)/2,d,e);c.stroke();c.strokeStyle=WA.weed;c.lineWidth=4;c.stroke()});
 hMask(-40,-266,20,-.15,{tear:'#5ab4e0'});
 knotString([[-6,-280],[20,-300],[50,-296],[70,-276]]);
 c.fillStyle='rgba(120,200,240,.9)';[[-80,-100],[-70,-60],[66,-110],[74,-70]].forEach(([x,y])=>{c.beginPath();c.moveTo(x,y-8);c.quadraticCurveTo(x+5,y,x,y+4);c.quadraticCurveTo(x-5,y,x,y-8);c.fill()})}
function tidecaller(){HST=2;HEL='air';
 // floating: hanging tentacles
 for(let i=0;i<9;i++){const x=-80+i*20,len=150+((i*37)%60);c.strokeStyle=HK;c.lineWidth=11;c.lineCap='round';c.beginPath();c.moveTo(x,-180);c.bezierCurveTo(x-20,-120,x+30,-90,x+((i%3)-1)*20,-180+len);c.stroke();c.strokeStyle=i%2?WA.skin2:WA.deep;c.lineWidth=6;c.stroke()}
 // two long feelers trailing back with curls
 [[60,-280,220,-300,240,-200],[40,-260,180,-200,170,-120]].forEach(([a,b,cx,cy,d,e])=>{c.strokeStyle=HK;c.lineWidth=5;c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(cx,cy,d,e);c.arc(d-12,e,12,0,Math.PI*1.6);c.stroke()});
 // translucent bell
 const B=P2('M-110 -200 C-130 -300 -60 -380 20 -370 C110 -360 140 -280 110 -200 C60 -170 -60 -170 -110 -200 Z');c.fillStyle='rgba(120,200,230,.55)';c.fill(B);c.lineWidth=5;c.strokeStyle=HK;c.stroke(B);
 c.save();c.clip(B);c.fillStyle='rgba(232,250,255,.5)';c.beginPath();c.ellipse(-30,-330,60,20,-.3,0,7);c.fill();
 // drowned silhouette curled inside
 c.fillStyle='rgba(20,40,60,.75)';c.beginPath();c.ellipse(20,-250,44,36,0,0,7);c.fill();c.beginPath();c.ellipse(-10,-290,20,20,0,0,7);c.fill();
 
 c.strokeStyle='rgba(28,74,102,.8)';c.lineWidth=3;for(let i=0;i<6;i++){c.beginPath();c.moveTo(-100+i*40,-200);c.quadraticCurveTo(-90+i*40,-230,-80+i*40,-200);c.stroke()}c.restore();
 // mask floating at the front of the bell
 hMask(-70,-290,30,-.2,{tear:'#5ab4e0'});
 // lantern orb held by a thin arm
 c.strokeStyle=HK;c.lineWidth=6;c.beginPath();c.moveTo(-100,-220);c.quadraticCurveTo(-160,-200,-170,-150);c.stroke();c.strokeStyle=WA.skin2;c.lineWidth=3;c.stroke();
 c.save();c.shadowColor='#8ae0ff';c.shadowBlur=20;c.fillStyle='rgba(200,245,255,.9)';c.beginPath();c.arc(-176,-130,22,0,7);c.fill();c.restore();c.strokeStyle=HK;c.lineWidth=4;c.beginPath();c.arc(-176,-130,22,0,7);c.stroke();
 knotString([[60,-360],[80,-400],[120,-410],[150,-390]]);
 c.fillStyle='rgba(0,0,0,.2)';c.beginPath();c.ellipse(0,4,100,12,0,0,7);c.fill()}
function abyssalMourner(){HST=3;HEL='air';
 c.fillStyle='rgba(0,0,0,.2)';c.beginPath();c.ellipse(0,4,260,22,0,0,7);c.fill();
 // long flowing water fins behind
 [[ -40,-300,200,-420,340,-360],[0,-240,220,-260,360,-200],[-20,-180,180,-120,320,-60]].forEach(([a,b,cx,cy,d,e],i)=>{const F=P2(`M${a} ${b} Q${cx} ${cy-40} ${d} ${e} Q${cx+20} ${cy+40} ${a+30} ${b+50} Z`);c.fillStyle=i===1?'rgba(110,200,235,.75)':'rgba(232,250,255,.75)';c.fill(F);c.strokeStyle=HK;c.lineWidth=4;c.stroke(F);
  c.save();c.clip(F);c.strokeStyle='rgba(28,74,102,.5)';c.lineWidth=2;for(let k=0;k<8;k++){c.beginPath();c.moveTo(a+k*30,b+10);c.quadraticCurveTo(cx-40+k*20,cy,d-40+k*10,e+10);c.stroke()}c.restore()});
 // eel-whale body
 const B=P2('M-280 -280 C-260 -360 -120 -380 -20 -330 C80 -290 160 -220 200 -160 C120 -120 0 -120 -120 -150 C-220 -180 -290 -220 -280 -280 Z');hF(B,'#5ab4d0',5);
 c.save();c.clip(B);const g=c.createLinearGradient(0,-380,0,-120);g.addColorStop(0,'#bfeaf6');g.addColorStop(1,'#1c4a66');c.fillStyle=g;c.globalAlpha=.6;c.fillRect(-300,-400,520,300);c.globalAlpha=1;
 // ribs + red heart mass inside
 c.strokeStyle='rgba(232,250,255,.8)';c.lineWidth=4;for(let k=0;k<7;k++){c.beginPath();c.moveTo(-180+k*45,-320+k*14);c.quadraticCurveTo(-160+k*45,-240+k*8,-190+k*45,-170+k*4);c.stroke()}
 c.fillStyle='rgba(200,70,60,.85)';c.beginPath();c.ellipse(-40,-240,70,40,-.2,0,7);c.fill();c.strokeStyle='rgba(120,20,20,.8)';c.lineWidth=3;c.beginPath();c.ellipse(-40,-240,40,20,-.2,0,7);c.stroke();c.restore();
 // mourning hands along the belly
 for(let k=0;k<6;k++){const x=-200+k*60,y=-170+k*6;c.save();c.translate(x,y);c.rotate(.1);hF(P2('M-8 0 L-10 40 L-18 70 M-10 40 L-2 74 M-10 40 L10 70'),WA.skin2,4);c.strokeStyle=WA.skin2;c.lineWidth=3;c.stroke(P2('M-8 0 L-10 40 L-18 70 M-10 40 L-2 74 M-10 40 L10 70'));c.restore()}
 // crested wave mane
 for(let k=0;k<7;k++){const x=-240+k*50,y=-350+k*10;const p=P2(`M${x} ${y} Q${x+10} ${y-60} ${x+50} ${y-70} Q${x+30} ${y-40} ${x+46} ${y-4} Z`);hF(p,'#e8faff',3)}
 // the weeping mask face with streams
 hMask(-260,-290,44,-.35,{tear:'#5ab4e0',eye:'#8ae0ff'});
 [[-270,-250,-300,-120],[-240,-250,-250,-100]].forEach(([a,b,d,e])=>{c.strokeStyle='rgba(110,200,235,.85)';c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(a-20,(b+e)/2,d,e);c.stroke()});
 // lantern on a long stalk
 c.strokeStyle=HK;c.lineWidth=5;c.beginPath();c.moveTo(-200,-360);c.quadraticCurveTo(-200,-460,-320,-440);c.stroke();c.save();c.shadowColor='#8ae0ff';c.shadowBlur=24;c.fillStyle='rgba(200,245,255,.95)';c.beginPath();c.arc(-330,-430,24,0,7);c.fill();c.restore();c.strokeStyle=HK;c.lineWidth=4;c.beginPath();c.arc(-330,-430,24,0,7);c.stroke();
 knotString([[-120,-370],[-80,-430],[-20,-450],[40,-430]],4)}

// ===================== ANGIN =====================
const WI={cloth:'#cfe8c8',cloth2:'#9cc89a',dark:'#2a4a32',gust:'rgba(200,240,200,.8)',leaf:'#8ccf8a',skin:'#c8c4b4'};
function gust(cx,cy,r,a0,a1,w=4,col=WI.gust){c.save();c.lineCap='round';c.strokeStyle=HK;c.lineWidth=w+3;c.beginPath();c.arc(cx,cy,r,a0,a1);c.stroke();c.strokeStyle=col;c.lineWidth=w;c.stroke();c.restore()}
function tornado(cx,top,bot,rT,rB,n,cols){for(let k=0;k<n;k++){const t=k/(n-1),y=top+(bot-top)*t,r=rT+(rB-rT)*t,x=cx+Math.sin(t*5)*r*.25;c.save();c.lineCap='round';
  c.strokeStyle='rgba(42,74,50,.35)';c.lineWidth=3;c.beginPath();c.ellipse(x,y,r,r*.26,0,Math.PI,2*Math.PI);c.stroke();
  c.strokeStyle=HK;c.lineWidth=9-6*t+3;c.beginPath();c.ellipse(x,y,r,r*.26,0,-.2,Math.PI+.2);c.stroke();c.strokeStyle=cols[k%cols.length];c.lineWidth=9-6*t;c.stroke();c.restore()}}
function leaf(x,y,s,rot){c.save();c.translate(x,y);c.rotate(rot);hF(P2(`M${-s} 0 Q0 ${-s*.6} ${s} 0 Q0 ${s*.6} ${-s} 0 Z`),WI.leaf,2.4);c.strokeStyle=WI.dark;c.lineWidth=1.4;c.beginPath();c.moveTo(-s,0);c.lineTo(s,0);c.stroke();c.restore()}
function hollowDrifter(){HST=1;HEL='angin';
 c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.ellipse(0,4,60,8,0,0,7);c.fill();
 // floats ~30 above the ground: thin legs ending in tatters
 [[-10,-140,-20,-40],[16,-140,24,-46]].forEach(([a,b,d,e])=>{hF(P2(`M${a-6} ${b} L${d-4} ${e} L${d+6} ${e} L${a+7} ${b} Z`),WI.skin,3)});
 // bandage-wrapped body with fluttering strips
 const T=P2('M-34 -270 C-50 -230 -40 -170 -26 -140 L34 -140 C44 -180 40 -240 20 -276 C0 -290 -26 -284 -34 -270 Z');hF(T,WI.cloth);
 c.save();c.clip(T);c.strokeStyle='rgba(42,74,50,.45)';c.lineWidth=2;for(let y=-280;y<-140;y+=12){c.beginPath();c.moveTo(-60,y);c.lineTo(60,y+8);c.stroke()}c.restore();
 [[30,-250,150,-280],[30,-210,160,-200],[24,-170,140,-140],[-30,-150,40,-90]].forEach(([a,b,d,e],i)=>{const S=P2(`M${a} ${b} Q${(a+d)/2} ${b-20} ${d} ${e} L${d-10} ${e+12} Q${(a+d)/2} ${b+6} ${a} ${b+14} Z`);hF(S,i%2?WI.cloth2:WI.cloth,3)});
 // arms trailing back in the wind
 (HATK?[[-20,-250,-80,-260,-130,-230],[10,-256,-60,-300,-120,-300]]:[[-20,-250,40,-220,80,-236],[10,-256,60,-260,100,-280]]).forEach(([a,b,cx,cy,d,e])=>{c.strokeStyle=HK;c.lineWidth=12;c.lineCap='round';c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(cx,cy,d,e);c.stroke();c.strokeStyle=WI.skin;c.lineWidth=7;c.stroke()});
 // head + mask
 hF(P2('M-46 -300 C-52 -330 -10 -340 6 -318 C14 -300 0 -280 -22 -276 C-36 -276 -44 -286 -46 -300 Z'),WI.cloth);
 hMask(-30,-304,19,-.1,{});
 knotString([[0,-312],[30,-330],[70,-330],[100,-310]]);
 gust(40,-200,60,3.6,5.2,4);gust(80,-260,40,3.9,5.4,3);leaf(-70,-230,12,.5);leaf(90,-150,10,-.6);leaf(120,-300,11,1.2)}
function galeWraith(){HST=2;HEL='angin';
 // whirlwind tail instead of legs
 tornado(20,-200,-20,74,12,7,[WI.gust,'rgba(140,207,138,.95)'])
 c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.ellipse(40,4,50,8,0,0,7);c.fill();
 // tattered cloth wings
 [[1,40,-300],[-1,0,-300]].forEach(([k,x,y])=>{const W=P2(`M${x} ${y} Q${x+160} ${y-120} ${x+260} ${y-60} L${x+230} ${y-30} L${x+250} ${y} L${x+200} ${y+10} L${x+220} ${y+50} L${x+150} ${y+40} L${x+160} ${y+90} L${x+60} ${y+60} Z`);c.save();if(k<0){c.translate(x*2+40,0);c.scale(-1,1)}hF(W,k>0?WI.cloth2:WI.cloth,4);c.restore()});
 // torso
 const T=P2('M-40 -340 C-70 -290 -50 -220 0 -190 C50 -200 70 -280 40 -340 C20 -370 -20 -370 -40 -340 Z');hF(T,WI.cloth);
 c.save();c.clip(T);c.strokeStyle='rgba(42,74,50,.5)';c.lineWidth=2.4;for(let y=-370;y<-190;y+=14){c.beginPath();c.moveTo(-70,y+10);c.lineTo(70,y);c.stroke()}c.restore();
 // long arms with leaf-blade fingers reaching forward
 (HATK?[[-30,-320,-140,-380,-230,-330],[-10,-300,-150,-260,-230,-150]]:[[-30,-320,-130,-300,-190,-250],[-10,-300,-100,-240,-160,-180]]).forEach(([a,b,cx,cy,d,e])=>{c.strokeStyle=HK;c.lineWidth=14;c.lineCap='round';c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(cx,cy,d,e);c.stroke();c.strokeStyle=WI.skin;c.lineWidth=8;c.stroke();
  [-.5,0,.5].forEach(o=>{c.save();c.translate(d,e);c.rotate(Math.PI*.85+o);hF(P2('M0 0 Q20 -10 60 0 Q20 10 0 0 Z'),WI.leaf,3);c.restore()})});
 // head bent forward + mask
 hF(P2('M-80 -360 C-90 -400 -30 -410 -14 -384 C-6 -364 -24 -342 -50 -340 C-66 -340 -76 -348 -80 -360 Z'),WI.cloth);
 hMask(-60,-368,24,-.3,{eye:'#d8f4c8'});
 knotString([[0,-370],[40,-400],[90,-410],[130,-390]]);
 [[-200,-140,.3],[180,-330,1],[220,-200,-.5],[-120,-420,2]].forEach(([x,y,r])=>leaf(x,y,14,r))}
function tempestShroud(){HST=3;HEL='angin';
 // cyclone body
 tornado(10,-420,-20,190,20,11,[WI.gust,'rgba(140,207,138,.95)','rgba(232,250,232,.9)'])
 // ragged shroud cloak around the top
 const S=P2('M-190 -460 C-140 -560 140 -560 190 -460 L210 -360 L170 -390 L160 -300 L110 -350 L90 -260 L40 -320 L0 -240 L-40 -320 L-90 -260 L-110 -350 L-160 -300 L-170 -390 L-210 -360 Z');hF(S,WI.cloth2,5);
 c.save();c.clip(S);c.strokeStyle='rgba(42,74,50,.45)';c.lineWidth=3;for(let x=-220;x<220;x+=24){c.beginPath();c.moveTo(x,-560);c.lineTo(x+20,-240);c.stroke()}c.restore();
 // hood + central large mask
 hF(P2('M-100 -480 C-110 -580 100 -580 100 -480 C80 -440 -80 -440 -100 -480 Z'),WI.dark,5);
 hMask(-10,-500,46,-.08,{eye:'#d8f4c8'});
 // giant ragged wings
 [-1,1].forEach(k=>{const W=P2(`M${k*170} -470 Q${k*320} -620 ${k*420} -540 L${k*380} -510 L${k*420} -470 L${k*350} -460 L${k*390} -400 L${k*300} -410 L${k*320} -340 L${k*210} -380 Z`);hF(W,WI.cloth,5);c.save();c.clip(W);c.strokeStyle='rgba(42,74,50,.4)';c.lineWidth=3;for(let i=0;i<6;i++){c.beginPath();c.moveTo(k*180,-460);c.lineTo(k*(260+i*30),-600+i*40);c.stroke()}c.restore()});
 // smaller masks orbiting in the storm
 [[-150,-250,18,.6],[150,-200,16,-.5],[-80,-120,14,.3],[110,-330,15,-.9],[30,-60,12,.2]].forEach(([x,y,s,r])=>hMask(x,y,s,r,{}));
 knotString([[60,-560],[110,-620],[180,-640],[240,-620]],4);
 // debris
 [[-260,-200,.4],[260,-260,1.1],[-220,-380,2],[240,-120,-.6],[-30,-640,.9],[200,-560,1.6]].forEach(([x,y,r])=>leaf(x,y,16,r));
 c.save();c.fillStyle='#6a5a48';c.strokeStyle=HK;c.lineWidth=3;[[-280,-300],[290,-380],[-190,-60]].forEach(([x,y])=>{c.beginPath();c.moveTo(x-10,y-8);c.lineTo(x+12,y-6);c.lineTo(x+8,y+10);c.lineTo(x-12,y+6);c.closePath();c.fill();c.stroke()});c.restore();
 c.fillStyle='rgba(0,0,0,.2)';c.beginPath();c.ellipse(10,4,120,14,0,0,7);c.fill()}
const HOLLOWS={
 api:[['Ember Husk',emberHusk,1],['Cinder Wretch',cinderWretch,.82],['Pyre Colossus',pyreColossus,.62]],
 air:[['Drowned Husk',drownedHusk,1],['Tidecaller',tidecaller,.82],['Abyssal Mourner',abyssalMourner,.6]],
 angin:[['Hollow Drifter',hollowDrifter,1],['Gale Wraith',galeWraith,.8],['Tempest Shroud',tempestShroud,.58]]};

// ===================== ATTACK SPRITES =====================
function clawMarks(x,y,col,n=3,len=150,rot=-.5){c.save();c.translate(x,y);c.rotate(rot);for(let i=0;i<n;i++){const p=P2(`M${-len/2} ${i*26-26} Q0 ${i*26-40} ${len/2} ${i*26-20} Q0 ${i*26-30} ${-len/2} ${i*26-26} Z`);c.save();c.shadowColor=col;c.shadowBlur=14;c.fillStyle=col;c.fill(p);c.restore();c.lineWidth=3;c.strokeStyle=HK;c.stroke(p);c.fillStyle='#fff';c.fill(P2(`M${-len*.3} ${i*26-27} Q0 ${i*26-34} ${len*.3} ${i*26-23} Q0 ${i*26-29} ${-len*.3} ${i*26-27} Z`))}c.restore()}
function cone(x,y,len,w,rot,c1,c2){c.save();c.translate(x,y);c.rotate(rot);const g=c.createLinearGradient(0,0,-len,0);g.addColorStop(0,c1);g.addColorStop(1,c2);const p=new Path2D();p.moveTo(0,-8);const N=10;for(let i=1;i<=N;i++){const t=i/N;p.lineTo(-len*t,-8-(w-8)*Math.pow(t,.8)+Math.sin(i*2.3)*w*.12)}for(let k=0;k<5;k++){const a=-Math.PI/2+k/4*Math.PI;p.quadraticCurveTo(-len-w*.5*Math.cos(a)-w*.35,w*Math.sin(a)*.8,-len-w*.15*Math.cos(a+.4),w*Math.sin(a+.4))}for(let i=N;i>=1;i--){const t=i/N;p.lineTo(-len*t,8+(w-8)*Math.pow(t,.8)+Math.sin(i*1.7)*w*.12)}p.lineTo(0,8);p.closePath();c.fillStyle=g;c.fill(p);c.lineWidth=4;c.strokeStyle=HK;c.stroke(p);c.restore()}
function shock(x,y,r,col){c.save();for(let i=0;i<3;i++){c.strokeStyle=i?col:HK;c.lineWidth=i?6:10;c.beginPath();c.ellipse(x,y,r*(1+i*.3),r*.22*(1+i*.3),0,Math.PI,2*Math.PI);c.stroke()}c.restore();
 for(let i=0;i<9;i++){const a=Math.PI+i/8*Math.PI,l=r*(1.2+(i%3)*.3);c.save();c.translate(x+Math.cos(a)*l,y+Math.sin(a)*l*.5);c.rotate(a);hF(P2('M-10 -7 L12 -5 L8 9 L-12 6 Z'),'#4a3a30',3);c.restore()}}
function drops(x,y,w,h,n,col){for(let i=0;i<n;i++){const dx=x+hr()*w,dy=y+hr()*h,r=4+hr()*8;c.fillStyle=col;c.strokeStyle=HK;c.lineWidth=2.4;c.beginPath();c.moveTo(dx+r,dy);c.quadraticCurveTo(dx,dy-r*1.2,dx-r*1.6,dy);c.quadraticCurveTo(dx,dy+r*1.2,dx+r,dy);c.fill();c.stroke()}}
function windSlash(x,y,r,a0,a1,col,w=26){c.save();c.lineCap='round';c.strokeStyle=HK;c.lineWidth=w+6;c.beginPath();c.arc(x,y,r,a0,a1);c.stroke();c.strokeStyle=col;c.lineWidth=w;c.stroke();c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=w*.25;c.stroke();c.restore()}
function lean(a,px,py,fn){c.save();c.translate(px,py);c.rotate(a);c.translate(-px,-py);fn();c.restore()}
const ATTACK={
 api:[
  ()=>{HATK=1;lean(-.32,0,0,()=>{c.translate(-30,0);emberHusk()});HATK=0;clawMarks(-250,-250,FI.lava,3,170,-.7);embers(-330,-340,200,160,16,FI.lava2)},
  ()=>{lean(.16,150,0,cinderWretch);cone(-175,-290,300,70,-.08,FI.hot,'rgba(255,90,20,.75)');embers(-520,-400,320,200,30,FI.lava2)},
  ()=>{HATK=1;lean(-.08,0,0,pyreColossus);HATK=0;shock(-260,0,160,FI.lava);[[-340,-90],[-220,-110],[-160,-60]].forEach(([x,y],i)=>{const p=P2(`M${x-20} ${y+60} Q${x-30} ${y-30} ${x} ${y-110-i*30} Q${x+30} ${y-30} ${x+20} ${y+60} Z`);hF(p,i%2?FI.lava2:FI.lava,3)});embers(-460,-420,400,400,40,FI.lava2)}],
 air:[
  ()=>{HATK=1;lean(-.22,0,0,drownedHusk);HATK=0;cone(-112,-244,240,44,-.12,'rgba(232,250,255,.95)','rgba(90,180,224,.8)');drops(-440,-300,200,120,10,'rgba(140,210,240,.95)')},
  ()=>{lean(-.25,0,-200,tidecaller);[[-80,-200,-360,-260],[-60,-180,-380,-180],[-70,-190,-340,-120]].forEach(([a,b,d,e])=>{c.strokeStyle=HK;c.lineWidth=16;c.lineCap='round';c.beginPath();c.moveTo(a,b);c.bezierCurveTo(a-100,b+60,d+80,e-60,d,e);c.stroke();c.strokeStyle=WA.deep;c.lineWidth=9;c.stroke()});
   [[-370,-250],[-390,-180],[-350,-120]].forEach(([x,y])=>{c.save();c.translate(x,y);hF(P2('M0 -26 L8 -6 L28 0 L8 6 L0 26 L-8 6 L-28 0 L-8 -6 Z'),'#e8faff',3);c.restore()})},
  ()=>{lean(-.12,0,0,abyssalMourner);const W=P2('M-560 0 C-560 -200 -460 -330 -330 -320 C-420 -280 -440 -200 -400 -160 C-380 -230 -300 -250 -260 -210 C-330 -200 -340 -120 -300 -60 L-300 0 Z');c.fillStyle='rgba(90,180,224,.85)';c.fill(W);c.lineWidth=6;c.strokeStyle=HK;c.stroke(W);c.save();c.clip(W);c.strokeStyle='rgba(232,250,255,.8)';c.lineWidth=5;for(let i=0;i<6;i++){c.beginPath();c.moveTo(-560+i*30,0);c.quadraticCurveTo(-520+i*30,-150,-400+i*10,-260+i*20);c.stroke()}c.restore();drops(-600,-400,320,200,16,'#e8faff')}],
 angin:[
  ()=>{HATK=1;lean(-.25,0,-60,hollowDrifter);HATK=0;clawMarks(-200,-270,'#d8f4c8',3,130,-.4);[[-260,-200,.4],[-180,-360,1]].forEach(([x,y,r])=>leaf(x,y,14,r))},
  ()=>{HATK=1;lean(-.18,0,-200,galeWraith);HATK=0;windSlash(-220,-240,150,Math.PI*.6,Math.PI*1.35,'#8ccf8a');windSlash(-200,-260,110,Math.PI*.7,Math.PI*1.3,'#d8f4c8',16);[[-380,-200,.3],[-330,-380,1.4],[-300,-100,-.5]].forEach(([x,y,r])=>leaf(x,y,16,r))},
  ()=>{lean(-.1,0,-300,tempestShroud);cone(-200,-480,380,180,.05,'rgba(232,250,232,.9)','rgba(140,207,138,.35)');[[-420,-520,22,.8],[-470,-420,18,-.4],[-380,-360,20,.3]].forEach(([x,y,s,r])=>hMask(x,y,s,r,{eye:'#d8f4c8'}));[[-500,-600,.4],[-540,-360,1.2],[-440,-640,2]].forEach(([x,y,r])=>leaf(x,y,18,r))}]};
