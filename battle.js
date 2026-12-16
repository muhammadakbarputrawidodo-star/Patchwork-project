// ===== Battle sprites (side-scrolling turn-based battle): ~4-head chibi, thick ink, flat colour + hatching =====
// origin = feet centre, up negative; characters face RIGHT (toward the enemy line)
const INK='#141216';
function Fi(p,col,lw=3.6){c.fillStyle=col;c.fill(p);c.lineWidth=lw;c.strokeStyle=INK;c.lineJoin='round';c.lineCap='round';c.stroke(p)}
function hatch(p,box,{ang=.9,gap=7,a=.35,col='0,0,0',side=0}={}){c.save();c.clip(p);const [x,y,w,h]=box;if(side){c.beginPath();side>0?c.rect(x+w*.5,y,w,h):c.rect(x,y,w*.5,h);c.clip()}
 c.strokeStyle=`rgba(${col},${a})`;c.lineWidth=1.3;const L=w+h;for(let i=-L;i<L;i+=gap){c.beginPath();c.moveTo(x+i,y);c.lineTo(x+i+Math.cos(ang)*L,y+Math.sin(ang)*L);c.stroke()}c.restore()}
function shadeB(p,box,a=.28,dx=.45){c.save();c.clip(p);c.fillStyle=`rgba(0,0,0,${a})`;const [x,y,w,h]=box;c.fillRect(x+w*dx,y,w,h);c.restore()}
function cap(x0,y0,x1,y1,w0,w1){return pCap(x0,y0,x1,y1,w0/2,(w1??w0)/2)}
// face: 3/4 toward the right, half-lidded eyes
function faceB(o){const y=o.hy;const F=new Path2D();F.moveTo(-34,y-30);F.quadraticCurveTo(-40,y+16,-26,y+34);F.quadraticCurveTo(-2,y+56,18,y+50);F.quadraticCurveTo(44,y+34,44,y+2);F.quadraticCurveTo(44,y-30,30,y-40);F.closePath();
 Fi(F,o.skin,3);shadeB(F,[-40,y-40,90,100],.08,-.55);
 [[ -8,10],[26,8]].forEach(([x,r],i)=>{const ey=y+6;if(o.wink&&i===0){c.strokeStyle=INK;c.lineWidth=3.4;c.beginPath();c.moveTo(x-r,ey-1);c.quadraticCurveTo(x,ey+4,x+r,ey-2);c.stroke();c.lineWidth=2.6;c.beginPath();c.moveTo(x-r,ey-12);c.quadraticCurveTo(x,ey-10,x+r+2,ey-9);c.stroke();return}c.fillStyle='#f6f1e8';c.beginPath();c.moveTo(x-r,ey);c.quadraticCurveTo(x,ey-6,x+r,ey-1);c.quadraticCurveTo(x+1,ey+7,x-r,ey);c.fill();
  c.fillStyle=o.iris;c.beginPath();c.ellipse(x+2,ey+1.5,r*.48,5.4,0,0,7);c.fill();c.fillStyle='#0c0806';c.beginPath();c.arc(x+2.5,ey+1.6,2,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x,ey,1.2,0,7);c.fill();
  c.fillStyle='rgba(0,0,0,.35)';c.fillRect(x-r,ey-6,2*r,3.2);
  c.strokeStyle=INK;c.lineWidth=3.4;c.beginPath();c.moveTo(x-r-1,ey);c.quadraticCurveTo(x,ey-5.5,x+r+2,ey-2);c.stroke();
  if(o.lash){c.lineWidth=2;c.beginPath();c.moveTo(x+r,ey-2);c.lineTo(x+r+5,ey-5);c.stroke()}
  c.lineWidth=2.6;c.beginPath();c.moveTo(x-r,ey-13+(o.brow||0)*(i?1:-1));c.quadraticCurveTo(x,ey-15,x+r+2,ey-12);c.stroke()});
 if(o.eyeShadow){c.save();c.clip(F);const g=c.createLinearGradient(0,y-34,0,y+26);g.addColorStop(0,'rgba(12,10,14,0)');g.addColorStop(.25,'rgba(12,10,14,.97)');g.addColorStop(.8,'rgba(12,10,14,.97)');g.addColorStop(1,'rgba(12,10,14,0)');c.fillStyle=g;c.fillRect(-60,y-34,120,60);c.restore()}
 c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.moveTo(12,y+22);c.lineTo(15,y+24);c.stroke();c.beginPath();if(o.shout){c.fillStyle='#5a1a22';c.moveTo(2,y+31);c.quadraticCurveTo(10,y+44,20,y+30);c.closePath();c.fill();c.stroke()}else if(o.grin){c.moveTo(0,y+31);c.quadraticCurveTo(10,y+40,20,y+29);c.stroke()}else{c.moveTo(4,y+34);c.quadraticCurveTo(10,y+36,16,y+33);c.stroke()}
 if(o.blush){c.fillStyle='rgba(235,120,140,.35)';c.beginPath();c.ellipse(-12,y+22,7,3.5,0,0,7);c.ellipse(30,y+20,6,3,0,0,7);c.fill()}
 if(o.tear){c.strokeStyle='rgba(110,60,150,.85)';c.lineWidth=2;[-8,26].forEach(x=>{c.beginPath();c.moveTo(x,y+16);c.lineTo(x,y+30);c.stroke()})}
 if(o.diamond){c.fillStyle='#c8243a';c.beginPath();c.moveTo(-10,y+18);c.lineTo(-7,y+23);c.lineTo(-10,y+28);c.lineTo(-13,y+23);c.closePath();c.fill()}
 return F}
// continuous limb: shoulder -> elbow -> hand, seam hidden at the joint
function limbB(sx,sy,ex,ey,hx,hy,w1,w2,col,dk){Fi(cap(sx,sy,ex,ey,w1,w2*1.02),col);Fi(cap(ex,ey,hx,hy,w2,w2*.86),col);c.fillStyle=col;c.beginPath();c.arc(ex,ey,w2/2-1.9,0,7);c.fill();
 if(dk){const P=cap(sx,sy,ex,ey,w1,w2);c.save();c.clip(P);c.fillStyle='rgba(0,0,0,.18)';c.fillRect(Math.min(sx,ex),sy-40,80,200);c.restore()}}
// ---------------- BALDRIC ----------------
function battleBD(P={}){const A='#3a9ab8',AD='#1f3d55',G='#e8a030',M='#4a5058',hy=-344;
 const NS=[-62,-250],FS=[54,-252];// sloped shoulders (neck base at y -286)
 // legs: wide stance, thighs -> greaves -> sabatons
 (P.legs||[[-24,-150,-46,-84,-48,-14],[24,-150,40,-84,42,-14]]).forEach(([hx,hy2,kx,ky,fx,fy])=>{Fi(cap(hx,hy2,kx,ky,40,34),AD);Fi(cap(kx,ky,fx,fy,32,28),AD);c.fillStyle=AD;c.beginPath();c.arc(kx,ky,15,0,7);c.fill();
  const G2=PL([[kx-18,ky+6],[kx+18,ky+6],[fx+15,fy-4],[fx-15,fy-4]]);Fi(G2,A,3.2);shadeB(G2,[kx-18,ky,36,90]);
  Fi(PL([[kx-20,ky-10],[kx,ky-28],[kx+20,ky-10],[kx+14,ky+12],[kx-14,ky+12]]),A,3);Fi(RR(fx-22,fy-12,50,24,8),A,3)});
 c.save();if(P.lean){c.translate(0,-150);c.rotate(P.lean);c.translate(0,150)}
 // chainmail skirt + tassets + belt
 const MS=PL([[-52,-200],[52,-200],[62,-142],[-62,-142]]);Fi(MS,M);c.save();c.clip(MS);c.strokeStyle='rgba(220,225,240,.35)';c.lineWidth=1;for(let y=-200;y<-140;y+=6)for(let x=-64;x<64;x+=8){c.beginPath();c.arc(x+(y%12?4:0),y,2.6,0,Math.PI);c.stroke()}c.restore();
 [[-1],[1]].forEach(([k])=>Fi(PL([[k*12,-196],[k*62,-198],[k*70,-150],[k*18,-146]]),A,3.2));Fi(RR(-56,-210,112,16,5),'#7a4a24',3);Fi(RR(-9,-213,18,22,3),'#c8ccd4',2.6);
 // far arm (behind the breastplate): upper arm angled inward, forearm down to the haft
 const fe=P.fe||[40,-198],fh=P.fh||[52,-142],ne=P.ne||[-52,-204],nh=P.nh||[-42,-168];const farA=()=>limbB(FS[0],FS[1],fe[0],fe[1],fh[0],fh[1],30,27,'#2e7a94');if(!P.farFront)farA();
 // breastplate following the sloped shoulders
 const BP=new Path2D();BP.moveTo(-22,-288);BP.lineTo(NS[0]+4,NS[1]-4);BP.quadraticCurveTo(-74,-220,-2,-198);BP.quadraticCurveTo(66,-222,FS[0]-2,FS[1]-4);BP.lineTo(20,-288);BP.quadraticCurveTo(0,-292,-22,-288);BP.closePath();Fi(BP,A,3.8);shadeB(BP,[-74,-292,140,100],.2,.55);
 c.save();c.clip(BP);c.strokeStyle='#7ccce4';c.lineWidth=10;[[-70,-270,60,-200],[60,-270,-70,-200]].forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke()});c.fillStyle='#bfeaf6';for(let t=.12;t<.95;t+=.17){[[-70,-270,60,-200],[60,-270,-70,-200]].forEach(([a,b,d,e])=>{c.beginPath();c.arc(a+(d-a)*t,b+(e-b)*t,2.3,0,7);c.fill()})}c.restore();
 Fi(E(-4,-236,12,12),'#e8ecef',2.6);c.strokeStyle='#c8243a';c.lineWidth=2.4;c.beginPath();c.moveTo(-4,-236);c.lineTo(3,-243);c.stroke();c.strokeStyle=G;c.lineWidth=3;c.beginPath();c.arc(-4,-236,12,0,7);c.stroke();if(typeof nameTag==='function')nameTag(-2,-258,'BALDRIC',28,0,'small',[-18,-282,18,-282]);
 // neck + gorget
 Fi(RR(-16,-300,32,22,6),'#e6c4a2',3);Fi(PL([[-26,-288],[26,-288],[32,-274],[-32,-274]]),A,3);
 // near upper arm sits BEHIND the shoulder armour
 {const U=cap(NS[0],NS[1],ne[0],ne[1],34,30.6);Fi(U,A);c.save();c.clip(U);c.fillStyle='rgba(0,0,0,.18)';c.fillRect(-60,-290,80,200);c.restore()}
 // pauldrons tilted with the shoulder slope
 [[NS,-1,1.1,.32],[FS,1,.9,-.3]].forEach(([[x,y],k,s,rot])=>{c.save();c.translate(x,y);c.rotate(rot);[0,1].forEach(i=>{const P=new Path2D();const yy=i*14;P.moveTo(-32*s,yy+10);P.quadraticCurveTo(-28*s,yy-26,0,yy-26);P.quadraticCurveTo(30*s,yy-24,32*s,yy+12);P.quadraticCurveTo(0,yy+2,-32*s,yy+10);P.closePath();Fi(P,A,3.4);shadeB(P,[-34,yy-28,68,44],.18,.5)});
  c.strokeStyle=G;c.lineWidth=5;c.beginPath();c.moveTo(-30*s,24);c.quadraticCurveTo(0,14,30*s,26);c.stroke();c.restore()});
 // head (raised on the neck)
 Fi(E(4,hy,60,56),'#1e2c3a',3.6);faceB({hy,skin:'#e6c4a2',iris:'#e8a020',brow:P.brow,shout:P.shout,grin:P.grin,wink:P.wink,eyeShadow:P.eyeShadow});
 const H=PL([[-58,hy+6],[-60,hy-30],[-30,hy-60],[20,hy-62],[56,hy-34],[60,hy-6],[48,hy-14],[42,hy-2],[32,hy-24],[20,hy-10],[10,hy-30],[-2,hy-14],[-14,hy-32],[-26,hy-16],[-36,hy-30],[-44,hy-8]]);Fi(H,'#1e2c3a',3.6);hatch(H,[-60,hy-62,120,68],{a:.25,col:'120,170,200',gap:8,ang:2.2});
 [[-4,0],[14,1]].forEach(([x,i])=>{Fi(PL([[x-6,hy-56],[x+6,hy-58],[x+12+i*6,hy-104]]),'#1e2c3a',3);c.fillStyle='#e8862a';c.beginPath();c.arc(x+12+i*6,hy-104,5,0,7);c.fill();c.strokeStyle=INK;c.lineWidth=2;c.stroke()});
 // poleaxe through both hands: (-42,-168) and (52,-142)
 if(P.farFront)farA();const ang=P.wa??Math.atan2(fh[1]-nh[1],fh[0]-nh[0]);c.save();c.translate(nh[0],nh[1]);c.rotate(ang);Fi(RR(-150,-5,330,10,4),'#3a2a20',3);
 const AX=new Path2D();AX.moveTo(170,-6);AX.quadraticCurveTo(214,-30,226,-70);AX.quadraticCurveTo(246,10,200,70);AX.quadraticCurveTo(190,30,170,6);AX.closePath();Fi(AX,'#9aa4b4',3.4);hatch(AX,[170,-70,80,140],{a:.3,gap:6});c.strokeStyle='#e8f0f8';c.lineWidth=2.4;c.beginPath();c.moveTo(224,-56);c.quadraticCurveTo(236,4,204,56);c.stroke();
 Fi(PL([[190,-6],[218,-12],[190,-18]]),'#9aa4b4',2.6);Fi(PL([[-150,-5],[-176,0],[-150,5]]),'#9aa4b4',2.6);c.restore();
 Fi(E(fh[0],fh[1],15,13),'#2a5a70',3);
 // near arm: upper arm slanting in toward the body, forearm down to the grip
 Fi(cap(ne[0],ne[1],nh[0],nh[1]-2,30,25.8),A);c.fillStyle=A;c.beginPath();c.arc(ne[0],ne[1],13,0,7);c.fill();Fi(E(nh[0],nh[1],17,15),'#2a5a70',3);c.restore()}
// ---------------- PATCHESON ----------------
function battlePS(P={}){const fl=P.flare||0;const CR='#8c1a2c',NV='#1c2448',FUR='#e4ded2',G='#e0b040',SK='#f2d4bc',hy=-344;
 const NS=[-40,-258],FS=[36,-260];
 // cloak behind, flaring
 const CL=new Path2D();CL.moveTo(-34,-286);CL.quadraticCurveTo(-92-fl*.5,-150,-92-fl,-30+fl*.2);CL.lineTo(-20-fl*.6,-40);CL.lineTo(40-fl*.3,-34);CL.lineTo(118,-46);CL.quadraticCurveTo(96,-170,40,-286);CL.closePath();Fi(CL,CR,3.6);hatch(CL,[-96,-290,220,260],{a:.28,gap:8});
 Fi(PL([[-92-fl,-30+fl*.2],[-20-fl*.6,-40],[40-fl*.3,-34],[118,-46],[116,-62],[40-fl*.3,-50],[-20-fl*.6,-56],[-92-fl,-46+fl*.2]]),FUR,3);
 // legs: hip -> knee -> foot, boots to the knee
 (P.legs||[[-14,-168,-22,-96,-28,-22],[14,-168,20,-96,26,-22]]).forEach(([hx,hy2,kx,ky,fx,fy])=>{Fi(cap(hx,hy2,kx,ky,26,23),'#1c2240');Fi(cap(kx,ky,fx,fy,24,22),'#16141a');c.fillStyle='#1c2240';c.beginPath();c.arc(kx,ky-4,10,0,7);c.fill();Fi(RR(kx-14,ky-8,28,10,3),'#24222a',2.4);Fi(E(fx+8,fy+8,22,11),'#121016',3)});
 c.save();if(P.lean){c.translate(0,-160);c.rotate(P.lean);c.translate(0,160)}
 // far arm (behind the doublet): upper arm in, hand on the hip
 const fe=P.fe||[34,-212],fh=P.fh||[26,-186],ne=P.ne||[-36,-210],nh=P.nh||[-20,-198];const farA=()=>{limbB(FS[0],FS[1],fe[0],fe[1],fh[0],fh[1],22,20,NV);Fi(E(fh[0]-2,fh[1]+2,11,10),SK,3)};if(!P.farFront)farA();
 // doublet with sloped shoulders
 const T=new Path2D();T.moveTo(-14,-288);T.lineTo(NS[0],NS[1]);T.quadraticCurveTo(-46,-230,-36,-196);T.lineTo(-38,-166);T.lineTo(38,-166);T.lineTo(36,-196);T.quadraticCurveTo(44,-230,FS[0],FS[1]);T.lineTo(14,-288);T.closePath();
 Fi(T,NV,3.6);c.save();c.clip(T);c.strokeStyle='rgba(170,180,230,.3)';c.lineWidth=1.6;for(let x=-46;x<46;x+=7){c.beginPath();c.moveTo(x,-290);c.lineTo(x,-160);c.stroke()}c.restore();shadeB(T,[-46,-290,92,124],.25,.55);
 [-258,-240,-222,-204].forEach(y=>{c.fillStyle=G;c.beginPath();c.arc(0,y,3.4,0,7);c.fill();c.strokeStyle=INK;c.lineWidth=1.4;c.stroke()});if(typeof nameTag==='function')nameTag(0,-232,'PATCHESON',24,0,'small',[-12,-282,12,-282]);Fi(RR(-40,-182,80,12,3),'#121016',3);Fi(RR(-7,-184,14,16,3),G,2.4);
 // fur edges + collar following the shoulder slope
 [[-1],[1]].forEach(([k])=>Fi(PL([[k*28,-284],[k*44,-276],[k*(k<0?62:72),-60],[k*(k<0?46:56),-62]]),FUR,3));
 // neck + head
 Fi(RR(-12,-304,24,22,6),SK,3);
 const FC=new Path2D();FC.moveTo(-56,-262);FC.quadraticCurveTo(-30,-296,0,-286);FC.quadraticCurveTo(30,-296,56,-262);FC.quadraticCurveTo(28,-254,0,-264);FC.quadraticCurveTo(-28,-254,-56,-262);FC.closePath();Fi(FC,FUR,3);c.save();c.clip(FC);c.strokeStyle='rgba(120,110,100,.5)';c.lineWidth=1.2;for(let i=-10;i<10;i++){c.beginPath();c.moveTo(i*10,-300);c.lineTo(i*10+30,-250);c.stroke();c.beginPath();c.moveTo(i*10,-300);c.lineTo(i*10-30,-250);c.stroke()}c.restore();
 Fi(PL([[-14,-290],[14,-290],[9,-278],[0,-282],[-9,-278]]),'#f6f2e8',2.4);
 Fi(E(2,hy,56,54),'#7a42a8',3.6);faceB({hy,skin:SK,iris:'#2a9a90',diamond:1,brow:P.brow,shout:P.shout,grin:P.grin,wink:P.wink,eyeShadow:P.eyeShadow});
 const D=PL([[18,hy-56],[-30,hy-58],[-54,hy-34],[-76,hy-28],[-64,hy-16],[-52,hy-14],[-46,hy+6],[-34,hy-6],[-22,hy+10],[-10,hy-10],[2,hy+2],[8,hy-24]]);Fi(D,'#7a42a8',3.6);hatch(D,[-78,hy-58,100,70],{a:.25,col:'230,200,255',gap:8,ang:2.4});
 const O=PL([[16,hy-56],[44,hy-46],[58,hy-18],[56,hy+16],[46,hy],[38,hy+8],[32,hy-14],[20,hy-20],[8,hy-24]]);Fi(O,'#e8782a',3.6);hatch(O,[8,hy-56,52,74],{a:.25,col:'255,230,190',gap:8,ang:2.4});
 c.save();c.translate(-6,hy-56);c.rotate(-.12);const CRN=PL([[-34,8],[-40,-26],[-22,-8],[-12,-36],[0,-12],[12,-36],[22,-8],[40,-26],[34,8]]);Fi(CRN,G,3);hatch(CRN,[-40,-36,80,44],{a:.2,gap:6});c.fillStyle='#c8243a';c.beginPath();c.moveTo(0,-18);c.lineTo(6,-8);c.lineTo(0,2);c.lineTo(-6,-8);c.closePath();c.fill();c.strokeStyle=INK;c.lineWidth=2;c.stroke();c.restore();
 // scepter thrust forward from the near hand (-20,-196)
 c.save();c.translate(nh[0]+2,nh[1]+2);c.rotate(P.wa??-.42);Fi(RR(-40,-5,220,10,4),G,3);
 [[-1],[1]].forEach(([k])=>Fi(PL([[176,0],[150,k*30],[196,k*22],[186,0]]),G,2.8));Fi(E(190,0,18,18),G,3);Fi(E(190,0,12,12),'#3aa0e8',2.4);c.fillStyle='#0c1a30';c.beginPath();c.arc(192,0,5,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(186,-4,2.4,0,7);c.fill();if(P.eyeGlow)P.eyeGlow();c.restore();
 // near arm: upper arm slanting in, forearm forward to the grip
 if(P.farFront)farA();limbB(NS[0],NS[1],ne[0],ne[1],nh[0],nh[1],24,21,NV,1);Fi(E(nh[0]+2,nh[1]+2,12,11),SK,3);c.restore()}
// ---------------- WHISPERWYN ----------------
function battleWM(P={}){const NV='#232a5a',G='#d8b048',R='#c41e3a',hy=-296;
 // long hair behind
 const LH=new Path2D();LH.moveTo(-56,hy-10);LH.quadraticCurveTo(-84,hy+120,-74,-120);LH.quadraticCurveTo(-60,-100,-40,-124);LH.lineTo(40,-130);LH.quadraticCurveTo(70,-110,82,-136);LH.quadraticCurveTo(80,hy+100,56,hy-10);LH.closePath();Fi(LH,'#16141e',3.6);hatch(LH,[-84,hy-10,170,190],{a:.18,col:'170,170,230',gap:9,ang:1.8});
 // striped stockings
 (P.feet||[[-1,-18],[1,20]]).forEach(([k,fx])=>{const L=cap(k*10,-130,fx,-26,20,16);Fi(L,'#f2f0ec');c.save();c.clip(L);c.fillStyle='#141218';for(let y=-130;y<-20;y+=11)c.fillRect(-60,y,120,5.5);c.restore();c.strokeStyle=INK;c.lineWidth=3.4;c.stroke(L);Fi(E(fx+5,-14,15,9),'#141218',3)});
 c.save();if(P.lean){c.translate(0,-130);c.rotate(P.lean);c.translate(0,130)}
 // bell skirt
 const S=new Path2D();S.moveTo(-30,-200);S.lineTo(32,-200);S.quadraticCurveTo(64,-150,76,-112);[[76,-112],[58,-100],[40,-112],[20,-98],[0,-112],[-20,-98],[-40,-112],[-58,-100],[-72,-112]].forEach(q=>S.lineTo(...q));S.quadraticCurveTo(-62,-150,-30,-200);S.closePath();
 Fi(S,NV,3.6);hatch(S,[-76,-200,152,100],{side:1,a:.25,gap:7});c.save();c.clip(S);c.fillStyle=G;[[-40,-130],[-14,-150],[10,-124],[30,-160],[48,-128],[-28,-170],[4,-180]].forEach(([x,y])=>{c.beginPath();for(let j=0;j<10;j++){const a=j/10*6.283-1.571,r=j%2?1.6:4;c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}c.fill()});c.restore();
 // bodice
 const B=RR(-28,-262,56,66,12);Fi(B,NV,3.6);shadeB(B,[-28,-262,56,66],.25,.55);Fi(RR(-30,-206,60,10,3),R,2.8);[-248,-234,-220].forEach(y=>{c.fillStyle='#eeeae2';c.beginPath();c.arc(0,y,3,0,7);c.fill()});if(typeof nameTag==='function')nameTag(0,-230,'WHISPERWYN',20,0,'small',[-9,-262,9,-262]);
 Fi(E(-8,-262,8,5),R,2.4);Fi(E(8,-262,8,5),R,2.4);
 // far arm low, holding the strings taut
 const arm=(x0,y0,x1,y1)=>{const A=cap(x0,y0,x1,y1,17,15);Fi(A,'#f2f0ec');c.save();c.clip(A);c.fillStyle='#141218';for(let y=Math.min(y0,y1)-20;y<Math.max(y0,y1)+20;y+=9)c.fillRect(-200,y,400,4.5);c.restore();c.strokeStyle=INK;c.lineWidth=3.2;c.stroke(A)};
 const fh=P.fh||[58,-200];arm(26,-250,fh[0],fh[1]);if(P.farHand)P.farHand(fh);else{const d=Math.atan2(fh[1]+250,fh[0]-26);Fi(E(fh[0]+5*Math.cos(d),fh[1]+5*Math.sin(d),8,8),'#f6eeea',3)}
 // head
 Fi(E(2,hy,56,54),'#16141e',3.6);faceB({hy,skin:'#f6eeea',iris:'#b8283c',lash:1,blush:1,tear:1,brow:P.brow,shout:P.shout,grin:P.grin,wink:P.wink,eyeShadow:P.eyeShadow});
 const BG=PL([[34,hy-54],[-24,hy-54],[-52,hy-28],[-56,hy+40],[-44,hy+30],[-42,hy-6],[-30,hy+4],[-18,hy-16],[-8,hy+12],[0,hy-14],[14,hy-4],[26,hy-20],[40,hy-6],[44,hy+34],[56,hy+40],[54,hy-26]]);Fi(BG,'#16141e',3.6);hatch(BG,[-56,hy-54,112,96],{a:.2,col:'170,170,230',gap:8,ang:2.2});
 c.strokeStyle='#8a1022';c.lineWidth=9;c.beginPath();c.ellipse(2,hy,54,50,0,Math.PI*1.1,Math.PI*1.9);c.stroke();c.strokeStyle=R;c.lineWidth=5;c.stroke();
 [[-1],[1]].forEach(([k])=>{Fi(E(k*54+2,hy-30,10,16,k*.6),R,2.6);Fi(E(k*62+2,hy-16,9,14,k*1.1),R,2.6)});
 if(P.near)P.near(arm);else{
 // near arm raised high with the marionette control bar; strings drop to a little knight puppet
 arm(-30,-250,-104,-296);Fi(E(-108,-302,8,8),'#f6eeea',3);
 c.save();c.translate(-112,-316);c.rotate(.15);Fi(RR(-34,-5,68,10,3),'#8a5a32',3);Fi(RR(-5,-26,10,48,3),'#8a5a32',3);c.restore();
 const PX=-150,PY=-140;c.strokeStyle='rgba(235,235,250,.75)';c.lineWidth=1.3;[[-145,-321,PX-12,PY-40],[-79,-311,PX+12,PY-40],[-108,-342,PX,PY-62],[-114,-292,PX-16,PY-10],[-110,-292,PX+16,PY-10]].forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke()});
 // puppet: small wooden knight with a sword
 Fi(E(PX,PY-48,14,14),'#c8a070',2.6);c.fillStyle=INK;c.fillRect(PX-6,PY-50,3,3);c.fillRect(PX+4,PY-50,3,3);Fi(RR(PX-12,PY-34,24,30,6),'#5a6a8a',2.6);Fi(cap(PX-8,PY-4,PX-12,PY+18,8),'#8a6a4a');Fi(cap(PX+8,PY-4,PX+12,PY+18,8),'#8a6a4a');
 Fi(cap(PX-12,PY-28,PX-18,PY-10,7),'#8a6a4a');Fi(cap(PX+12,PY-28,PX+22,PY-14,7),'#8a6a4a');Fi(RR(PX+20,PY-44,5,34,2),'#c8ccd4',2)}
 c.restore()}
// ---------------- ENEMIES (face left) ----------------
function enemyWraith(){const CL='#1c1a22',R='#a01428';
 const C=new Path2D();C.moveTo(-46,-250);C.quadraticCurveTo(-70,-120,-82,-10);C.lineTo(-40,-26);C.lineTo(-10,-6);C.lineTo(20,-24);C.lineTo(64,-8);C.quadraticCurveTo(56,-140,40,-250);C.closePath();Fi(C,CL,3.6);hatch(C,[-82,-250,150,250],{a:.3,col:'120,110,140',gap:9});
 const Hd=new Path2D();Hd.moveTo(-50,-240);Hd.quadraticCurveTo(-56,-330,0,-336);Hd.quadraticCurveTo(52,-332,52,-250);Hd.quadraticCurveTo(0,-226,-50,-240);Hd.closePath();Fi(Hd,'#25222c',3.6);Fi(E(-4,-276,32,28),'#07060a',2);
 [[-16],[6]].forEach(([x])=>{c.save();c.shadowColor='#ff3040';c.shadowBlur=10;c.fillStyle='#ff4050';c.beginPath();c.ellipse(x,-278,5,2.4,0,0,7);c.fill();c.restore()});
 Fi(PL([[-56,-246],[52,-246],[46,-226],[-50,-226]]),R,3);Fi(PL([[30,-236],[60,-180],[44,-174]]),R,3);
 c.save();c.translate(-40,-170);c.rotate(-.9);Fi(RR(-6,-110,8,220,3),'#3a3036',3);const BL=new Path2D();BL.moveTo(-6,-110);BL.quadraticCurveTo(-60,-120,-96,-80);BL.quadraticCurveTo(-60,-96,-6,-92);BL.closePath();Fi(BL,'#b8c0cc',3);c.restore();
 Fi(E(-38,-176,10,9),'#d8d0c8',3)}
function enemyBrigand(){const CL='#2a2228',R='#8a1022';
 [[-1,-24],[1,22]].forEach(([k,fx])=>{Fi(cap(k*12,-150,fx,-28,24,20),'#1e1c22');Fi(E(fx-6,-14,20,10),'#141216',3)});
 const T=RR(-44,-262,88,120,14);Fi(T,CL,3.6);hatch(T,[-44,-262,88,120],{a:.3,col:'120,110,140',gap:8});Fi(RR(-46,-170,92,12,3),'#3a2a20',3);
 Fi(cap(-30,-250,-62,-200,22,20),CL);Fi(E(-64,-196,10,9),'#d8c0a8',3);
 c.save();c.translate(-66,-196);c.rotate(-2.4);Fi(RR(-4,0,8,26,2),'#3a2a20',2.4);Fi(PL([[-4,26],[4,26],[2,120],[-2,124],[-4,120]]),'#c8ccd4',2.6);c.restore();
 Fi(E(0,-300,46,44),'#2a2228',3.6);Fi(PL([[-46,-296],[-50,-332],[0,-350],[48,-330],[44,-296],[30,-310],[-30,-310]]),'#3a2e36',3.6);
 Fi(PL([[-40,-292],[40,-292],[36,-266],[-36,-266]]),R,3);Fi(E(-4,-302,30,12),'#d8c0a8',2.4);
 [[-16],[6]].forEach(([x])=>{c.fillStyle=INK;c.beginPath();c.ellipse(x,-302,4,2.4,0,0,7);c.fill()});Fi(PL([[30,-286],[56,-230],[40,-226]]),R,3)}
const BATTLE={bd:battleBD,ps:battlePS,wm:battleWM,wraith:enemyWraith,brigand:enemyBrigand};
