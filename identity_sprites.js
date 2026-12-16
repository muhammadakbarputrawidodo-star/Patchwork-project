// ===== IDENTITY battle sprites (generated from battle.js) =====
function battleBD_GK(P={}){const A='#6a4422',AD='#2e2830',G='#d8a840',M='#3a2a2a',BR='#b8863a',SH='#3a2a2a',SKN='#e6c4a2',hy=-344;
 const NS=[-62,-250],FS=[54,-252];
 Fi(RR(-58,-330,44,96,10),BR,3.4);Fi(RR(-52,-322,32,10,3),'#7a5a2a',2);[0,1,2].forEach(i=>{c.fillStyle=i<(P.charge??2)?'#ffe640':'#4a3a20';c.fillRect(-48,-300+i*20,24,12)});c.strokeStyle=INK;c.lineWidth=2;c.strokeRect(-48,-300,24,52);
 c.strokeStyle='#2a2a2e';c.lineWidth=6;c.beginPath();c.moveTo(-26,-246);c.quadraticCurveTo(40,-320,60,-250);c.stroke();c.strokeStyle='#ffe640';c.lineWidth=2;c.shadowColor='#ffe640';c.shadowBlur=10;[[-40,-338,-30,-356,-46,-372],[-20,-330,-4,-344,-12,-362]].forEach(([a,b,d,e,f,h])=>{c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.lineTo(f,h);c.stroke()});c.shadowBlur=0;// sloped shoulders (neck base at y -286)
 // legs: wide stance, thighs -> greaves -> sabatons
 (P.legs||[[-24,-150,-46,-84,-48,-14],[24,-150,40,-84,42,-14]]).forEach(([hx,hy2,kx,ky,fx,fy])=>{Fi(cap(hx,hy2,kx,ky,40,34),AD);Fi(cap(kx,ky,fx,fy,32,28),AD);c.fillStyle=AD;c.beginPath();c.arc(kx,ky,15,0,7);c.fill();
  const G2=PL([[kx-16,ky+24],[kx+16,ky+24],[fx+15,fy-4],[fx-15,fy-4]]);Fi(G2,'#3a2416',3.2);shadeB(G2,[kx-18,ky,36,90]);Fi(RR(kx-17,ky+22,34,8,3),'#2a1a10',2);
  Fi(RR(fx-22,fy-12,50,24,8),'#2a1a10',3)});
 c.save();if(P.lean){c.translate(0,-150);c.rotate(P.lean);c.translate(0,150)}
 // chainmail skirt + tassets + belt
 const MS=PL([[-52,-200],[52,-200],[62,-142],[-62,-142]]);Fi(MS,AD);
 Fi(PL([[-46,-206],[46,-206],[54,-118],[-54,-118]]),A,3.2);hatch(PL([[-46,-206],[46,-206],[54,-118],[-54,-118]]),[-54,-206,108,90],{a:.2,gap:9});Fi(RR(-56,-210,112,16,5),'#2a1a10',3);Fi(RR(-10,-214,20,24,3),BR,2.6);Fi(RR(-22,-186,44,28,4),'#5a3418',2.4);
 // far arm (behind the breastplate): upper arm angled inward, forearm down to the haft
 const fe=P.fe||[40,-198],fh=P.fh||[52,-142],ne=P.ne||[-52,-204],nh=P.nh||[-42,-168];const farA=()=>limbB(FS[0],FS[1],fe[0],fe[1],fh[0],fh[1],30,27,BR);if(!P.farFront)farA();
 // breastplate following the sloped shoulders
 const BP=new Path2D();BP.moveTo(-22,-288);BP.lineTo(NS[0]+4,NS[1]-4);BP.quadraticCurveTo(-74,-220,-2,-198);BP.quadraticCurveTo(66,-222,FS[0]-2,FS[1]-4);BP.lineTo(20,-288);BP.quadraticCurveTo(0,-292,-22,-288);BP.closePath();Fi(BP,SH,3.8);shadeB(BP,[-74,-292,140,100],.2,.55);{const AP=PL([[-34,-262],[34,-262],[44,-198],[-44,-198]]);Fi(AP,A,3);hatch(AP,[-44,-262,88,64],{a:.2,gap:9})}
 c.save();c.clip(BP);c.strokeStyle='#4a2a12';c.lineWidth=7;[[-70,-270,60,-200],[60,-270,-70,-200]].forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke()});c.fillStyle=G;for(let t=.12;t<.95;t+=.17){[[-70,-270,60,-200],[60,-270,-70,-200]].forEach(([a,b,d,e])=>{c.beginPath();c.arc(a+(d-a)*t,b+(e-b)*t,2.3,0,7);c.fill()})}c.restore();
 Fi(E(-4,-236,12,12),BR,2.6);c.strokeStyle='#3a2a12';c.lineWidth=2.4;c.beginPath();c.moveTo(-8,-236);c.lineTo(0,-236);c.lineTo(0,-242);c.stroke();c.strokeStyle=G;c.lineWidth=3;c.beginPath();c.arc(-4,-236,12,0,7);c.stroke();if(typeof nameTag==='function')nameTag(-2,-258,'BALDRIC',28,0,'small',[-18,-282,18,-282]);
 // neck + gorget
 Fi(RR(-16,-300,32,22,6),SKN,3);Fi(PL([[-26,-288],[26,-288],[32,-274],[-32,-274]]),SH,3);Fi(PL([[-14,-288],[14,-288],[0,-266]]),'#c8b090',2.4);
 // near upper arm sits BEHIND the shoulder armour
 {const U=cap(NS[0],NS[1],ne[0],ne[1],34,30.6);Fi(U,SH);c.save();c.clip(U);c.fillStyle='rgba(0,0,0,.18)';c.fillRect(-60,-290,80,200);c.restore()}
 // pauldrons tilted with the shoulder slope
 [[NS,-1,1.1,.32],[FS,1,.9,-.3]].forEach(([[x,y],k,s,rot])=>{c.save();c.translate(x,y);c.rotate(rot);[0,1].forEach(i=>{const P=new Path2D();const yy=i*14;P.moveTo(-32*s,yy+10);P.quadraticCurveTo(-28*s,yy-26,0,yy-26);P.quadraticCurveTo(30*s,yy-24,32*s,yy+12);P.quadraticCurveTo(0,yy+2,-32*s,yy+10);P.closePath();Fi(P,k<0?SH:BR,3.4);shadeB(P,[-34,yy-28,68,44],.18,.5)});
  c.strokeStyle=G;c.lineWidth=5;c.beginPath();c.moveTo(-30*s,24);c.quadraticCurveTo(0,14,30*s,26);c.stroke();c.restore()});
 // head (raised on the neck)
 Fi(E(4,hy,60,56),'#1e2c3a',3.6);faceB({hy,skin:'#e6c4a2',iris:'#e8a020',brow:P.brow,shout:P.shout,grin:P.grin,wink:P.wink,eyeShadow:P.eyeShadow});c.strokeStyle='#b85a5a';c.lineWidth=3;c.beginPath();c.moveTo(-24,hy-12);c.lineTo(-6,hy+30);c.stroke();
 const H=PL([[-58,hy+6],[-60,hy-30],[-30,hy-60],[20,hy-62],[56,hy-34],[60,hy-6],[48,hy-14],[42,hy-2],[32,hy-24],[20,hy-10],[10,hy-30],[-2,hy-14],[-14,hy-32],[-26,hy-16],[-36,hy-30],[-44,hy-8]]);Fi(H,'#1e2c3a',3.6);hatch(H,[-60,hy-62,120,68],{a:.25,col:'120,170,200',gap:8,ang:2.2});
 [[-4,0],[14,1]].forEach(([x,i])=>{Fi(PL([[x-6,hy-56],[x+6,hy-58],[x+12+i*6,hy-104]]),'#1e2c3a',3);c.fillStyle='#e8862a';c.beginPath();c.arc(x+12+i*6,hy-104,5,0,7);c.fill();c.strokeStyle=INK;c.lineWidth=2;c.stroke()});
 // poleaxe through both hands: (-42,-168) and (52,-142)
 if(P.farFront)farA();const ang=P.wa??Math.atan2(fh[1]-nh[1],fh[0]-nh[0]);c.save();c.translate(nh[0],nh[1]);c.rotate(ang);Fi(RR(-150,-5,330,10,4),'#3a2a20',3);
 Fi(RR(40,-11,40,22,5),BR,2.6);c.fillStyle='#ffe640';c.fillRect(48,-5,24,10);
 c.lineCap='round';c.lineWidth=20;c.strokeStyle=INK;c.beginPath();c.moveTo(176,0);c.lineTo(214,0);c.arc(214,-38,38,Math.PI*.5,-Math.PI*.6,true);c.stroke();c.lineWidth=12;c.strokeStyle='#c8ccd6';c.stroke();
 Fi(PL([[186,-62],[204,-84],[196,-54]]),'#c8ccd6',2.4);Fi(RR(170,-12,18,24,4),'#4a4e58',2.6);
 c.save();c.strokeStyle='#ffe640';c.lineWidth=2.6;c.shadowColor='#ffe640';c.shadowBlur=12;[[240,-30,268,-48],[246,-4,276,4],[222,6,236,30],[204,-80,220,-104]].forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(a,b);c.lineTo((a+d)/2+5,(b+e)/2-5);c.lineTo(d,e);c.stroke()});c.restore();
 Fi(PL([[-150,-5],[-176,0],[-150,5]]),'#9aa4b4',2.6);c.restore();
 Fi(E(fh[0],fh[1],15,13),'#8a8e98',3);c.strokeStyle='#ffe640';c.lineWidth=1.6;c.beginPath();c.moveTo(fh[0]+8,fh[1]-14);c.lineTo(fh[0]+18,fh[1]-22);c.stroke();
 // near arm: upper arm slanting in toward the body, forearm down to the grip
 Fi(cap(ne[0],ne[1],nh[0],nh[1]-2,30,25.8),SKN);c.fillStyle=SH;c.beginPath();c.arc(ne[0],ne[1],13,0,7);c.fill();Fi(E(nh[0],nh[1],17,15),SKN,3);c.restore()}
// ---------------- PATCHESON ----------------
function battlePS_OP(P={}){const fl=P.flare||0;const CR='#2a2030',NV='#3a2c44',FUR='#3a2c44',G='#d8b048',SK='#f2d4bc',VS='#6a1a2a',CM='#e8dcc0',hy=-344;
 const NS=[-40,-258],FS=[36,-260];
 // cloak behind, flaring
 const CL=new Path2D();CL.moveTo(-34,-286);CL.quadraticCurveTo(-92-fl*.5,-150,-92-fl,-30+fl*.2);CL.lineTo(-20-fl*.6,-40);CL.lineTo(40-fl*.3,-34);CL.lineTo(118,-46);CL.quadraticCurveTo(96,-170,40,-286);CL.closePath();Fi(CL,CR,3.6);hatch(CL,[-96,-290,220,260],{a:.22,col:'150,130,170',gap:9});
 Fi(PL([[-92-fl,-30+fl*.2],[-20-fl*.6,-40],[40-fl*.3,-34],[118,-46],[116,-58],[40-fl*.3,-46],[-20-fl*.6,-52],[-92-fl,-42+fl*.2]]),G,2.4);
 // legs: hip -> knee -> foot, boots to the knee
 (P.legs||[[-14,-168,-22,-96,-28,-22],[14,-168,20,-96,26,-22]]).forEach(([hx,hy2,kx,ky,fx,fy])=>{Fi(cap(hx,hy2,kx,ky,26,23),'#2a2430');Fi(cap(kx,ky,fx,fy,24,22),'#16141a');c.fillStyle='#2a2430';c.beginPath();c.arc(kx,ky-4,10,0,7);c.fill();Fi(RR(kx-14,ky-8,28,10,3),'#24222a',2.4);Fi(E(fx+8,fy+8,22,11),'#121016',3)});
 c.save();if(P.lean){c.translate(0,-160);c.rotate(P.lean);c.translate(0,160)}
 // far arm (behind the doublet): upper arm in, hand on the hip
 const fe=P.fe||[34,-212],fh=P.fh||[26,-186],ne=P.ne||[-36,-210],nh=P.nh||[-20,-198];const farA=()=>{limbB(FS[0],FS[1],fe[0],fe[1],fh[0],fh[1],22,20,NV);Fi(E(fh[0]-2,fh[1]+2,11,10),SK,3);if(P.ticket){c.save();c.translate(fh[0]+12,fh[1]-10);c.rotate(.3);Fi(PL([[-10,-16],[10,-16],[10,12],[0,18],[-10,12]]),'#efe6cf',2.2);c.fillStyle='#6a1a2a';c.fillRect(-6,-2,12,3);c.restore()}};if(!P.farFront)farA();
 // doublet with sloped shoulders
 const T=new Path2D();T.moveTo(-14,-288);T.lineTo(NS[0],NS[1]);T.quadraticCurveTo(-46,-230,-36,-196);T.lineTo(-38,-166);T.lineTo(38,-166);T.lineTo(36,-196);T.quadraticCurveTo(44,-230,FS[0],FS[1]);T.lineTo(14,-288);T.closePath();
 Fi(T,VS,3.6);c.save();c.clip(T);for(let x=-46;x<46;x+=12){c.fillStyle=CM;c.fillRect(x,-292,5,134)}c.restore();shadeB(T,[-46,-290,92,124],.25,.55);
 [-258,-240,-222,-204].forEach(y=>{c.fillStyle=G;c.beginPath();c.arc(0,y,3.4,0,7);c.fill();c.strokeStyle=INK;c.lineWidth=1.4;c.stroke()});if(typeof nameTag==='function')nameTag(0,-232,'PATCHESON',24,0,'small',[-12,-282,12,-282]);Fi(RR(-40,-182,80,12,3),'#121016',3);Fi(RR(-7,-184,14,16,3),G,2.4);c.strokeStyle=G;c.lineWidth=2.4;c.beginPath();c.moveTo(-34,-176);c.quadraticCurveTo(-46,-140,-24,-128);c.stroke();if(typeof jar==='function'){jar(-46,-146,.32,'255,200,120',1,1);jar(-26,-122,.3,'150,240,200',1,1)}
 // fur edges + collar following the shoulder slope
 [[-1],[1]].forEach(([k])=>Fi(PL([[k*24,-284],[k*44,-276],[k*(k<0?60:70),-60],[k*(k<0?48:58),-62],[k*36,-220]]),FUR,3));
 // neck + head
 Fi(RR(-12,-304,24,22,6),SK,3);
 const FC=PL([[-40,-262],[-30,-300],[-12,-288],[12,-288],[30,-300],[40,-262],[14,-270],[-14,-270]]);Fi(FC,NV,3);
 Fi(PL([[-16,-292],[16,-292],[10,-270],[0,-252],[-10,-270]]),CM,2.6);Fi(PL([[-6,-270],[6,-270],[9,-238],[0,-228],[-8,-240]]),CM,2.2);Fi(E(0,-270,5,5),'#c8243a',2);

 Fi(E(2,hy,56,54),'#7a42a8',3.6);faceB({hy,skin:SK,iris:'#2a9a90',diamond:1,brow:P.brow,shout:P.shout,grin:P.grin,wink:P.wink,eyeShadow:P.eyeShadow});
 const D=PL([[18,hy-56],[-30,hy-58],[-54,hy-34],[-76,hy-28],[-64,hy-16],[-52,hy-14],[-46,hy+6],[-34,hy-6],[-22,hy+10],[-10,hy-10],[2,hy+2],[8,hy-24]]);Fi(D,'#7a42a8',3.6);hatch(D,[-78,hy-58,100,70],{a:.25,col:'230,200,255',gap:8,ang:2.4});c.strokeStyle='#d8d8e4';c.lineWidth=5;c.beginPath();c.moveTo(-44,hy-38);c.quadraticCurveTo(-20,hy-56,10,hy-48);c.stroke();
 const O=PL([[16,hy-56],[44,hy-46],[58,hy-18],[56,hy+16],[46,hy],[38,hy+8],[32,hy-14],[20,hy-20],[8,hy-24]]);Fi(O,'#e8782a',3.6);hatch(O,[8,hy-56,52,74],{a:.25,col:'255,230,190',gap:8,ang:2.4});
 c.save();c.translate(-6,hy-56);c.rotate(-.12);const CRN=PL([[-34,8],[-40,-26],[-22,-8],[-12,-36],[0,-12],[12,-36],[22,-8],[40,-26],[34,8]]);Fi(CRN,G,3);hatch(CRN,[-40,-36,80,44],{a:.2,gap:6});c.fillStyle='#c8243a';c.beginPath();c.moveTo(0,-18);c.lineTo(6,-8);c.lineTo(0,2);c.lineTo(-6,-8);c.closePath();c.fill();c.strokeStyle=INK;c.lineWidth=2;c.stroke();c.restore();
 c.lineWidth=7;c.strokeStyle=INK;c.beginPath();c.arc(28,hy+7,13,0,7);c.stroke();c.lineWidth=4;c.strokeStyle=G;c.stroke();c.fillStyle='rgba(200,230,255,.3)';c.beginPath();c.arc(28,hy+7,11,0,7);c.fill();c.strokeStyle=G;c.lineWidth=2;c.beginPath();c.moveTo(40,hy+12);c.quadraticCurveTo(54,hy+60,30,hy+84);c.quadraticCurveTo(14,hy+100,8,hy+122);c.stroke();
 // scepter thrust forward from the near hand (-20,-196)
 c.save();c.translate(nh[0]+2,nh[1]+2);c.rotate(P.wa??-.42);Fi(RR(-40,-5,200,10,4),'#3a2418',3);Fi(RR(-46,-7,14,14,4),G,2.4);Fi(RR(150,-9,24,18,4),G,2.6);if(typeof jar==='function'){c.save();c.translate(196,0);c.rotate(Math.PI/2);jar(0,22,.8,P.jarCol||'200,140,255',1,1);c.restore()}else Fi(E(190,0,18,18),G,3);if(P.eyeGlow)P.eyeGlow();c.restore();
 // near arm: upper arm slanting in, forearm forward to the grip
 if(P.farFront)farA();limbB(NS[0],NS[1],ne[0],ne[1],nh[0],nh[1],24,21,NV,1);Fi(E(nh[0]+2,nh[1]+2,12,11),SK,3);c.restore()}
// ---------------- WHISPERWYN ----------------
