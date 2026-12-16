// ===== Chapter 1 new characters: battle-style sprites (origin = feet, facing right) =====
const SKN='#efcca8';
EYECOL.bayangan=['#9a4ad8','#e8c8ff'];
function hand(x,y,r=11,col=SKN){Fi(E(x,y,r,r*.92),col,3)}
function leg2(L,col,shoe,w0=30,w1=24){L.forEach(([hx,hy,kx,ky,fx,fy])=>{Fi(cap(hx,hy,kx,ky,w0,w1),col);Fi(cap(kx,ky,fx,fy,w1,w1*.9),col);c.fillStyle=col;c.beginPath();c.arc(kx,ky,w1/2-1.5,0,7);c.fill();if(shoe)Fi(RR(fx-14,fy-10,38,20,8),shoe,3)})}
function stitchLine(p,col='rgba(255,235,200,.6)'){c.save();c.setLineDash([5,4]);c.strokeStyle=col;c.lineWidth=1.6;c.stroke(p);c.restore()}
// ---------------- PIP (Slingshot Brat) ----------------
function npcPip(x={}){c.save();c.scale(.84,.84);const hy=-330;
 leg2([[-16,-160,-20,-86,-24,-14],[16,-160,26,-88,32,-14]],'#e2b892','#3a2a22',26,20);
 [[-22,-60],[28,-62]].forEach(([kx,y])=>{for(let i=0;i<3;i++){c.fillStyle=i%2?'#e8e0c8':'#5a8a5a';c.fillRect(kx-10,y+i*10,22,10)}});
 Fi(RR(-30,-104,26,16,4),'#f2efe4',2.4);c.strokeStyle='#c8b8a0';c.lineWidth=1.5;c.beginPath();c.moveTo(-26,-96);c.lineTo(-8,-96);c.stroke();
 const SH=PL([[-40,-178],[40,-178],[46,-118],[-46,-118]]);Fi(SH,'#5a4a36');
 // far arm with slingshot
 const PA=x.atk?[34,-262,70,-256,104,-258]:[34,-262,64,-232,92,-262];limbB(...PA,22,19,'#6a7a4a');hand(PA[4]+2,PA[5]-4,10,'#e2b892');
 c.save();c.translate(PA[4]+6,PA[5]-14);if(x.atk)c.rotate(1.2);Fi(PL([[-3,0],[3,0],[2,26],[-2,26]]),'#7a4a24',2.4);Fi(PL([[-2,2],[-16,-20],[-11,-22],[2,-4]]),'#7a4a24',2.4);Fi(PL([[2,2],[16,-20],[11,-22],[-2,-4]]),'#7a4a24',2.4);c.strokeStyle='#c8c0b0';c.lineWidth=2;c.beginPath();c.moveTo(-14,-20);c.quadraticCurveTo(-30,-6,-40,-12);c.lineTo(14,-20);c.stroke();c.restore();
 const T=PL([[-44,-274],[42,-274],[54,-166],[-54,-166]]);Fi(T,'#6a7a4a');hatch(T,[-54,-274,108,110],{a:.18,gap:8});
 [[-36,-250,26,30,'#8a5a3a'],[14,-206,30,24,'#4a6a8a'],[-30,-196,20,20,'#a0703a']].forEach(([px,py,w,h,col])=>{const p=RR(px,py,w,h,3);Fi(p,col,2.2);stitchLine(p)});
 Fi(RR(-26,-180,52,18,6),'#5a6a3a',2.4);
 limbB(-38,-262,-52,-212,-46,-170,22,19,'#6a7a4a');hand(-45,-166,10,'#e2b892');
 Fi(E(-6,-276,40,14),'#5a6a3a',3);// hood around neck
 faceB({hy,skin:'#e8c098',iris:'#4a9a5a',...x});
 c.fillStyle='rgba(150,80,40,.55)';[[-16,hy+20],[-10,hy+24],[-20,hy+26],[30,hy+18],[36,hy+22]].forEach(([a,b])=>{c.beginPath();c.arc(a,b,1.8,0,7);c.fill()});
 Fi(PL([[-34,hy-24],[-44,hy-6],[-30,hy-12],[-34,hy+4],[-20,hy-14],[30,hy-30],[40,hy-18]]),'#6a3a1a',3);
 const CP=new Path2D();CP.moveTo(-40,hy-14);CP.quadraticCurveTo(-36,hy-66,8,hy-66);CP.quadraticCurveTo(44,hy-64,44,hy-20);CP.closePath();Fi(CP,'#8ab07a');hatch(CP,[-40,hy-66,90,56],{a:.15});
 Fi(PL([[20,hy-24],[78,hy-22],[74,hy-12],[28,hy-14]]),'#6a8a5a',3);Fi(RR(-20,hy-56,18,14,3),'#c8a060',2);c.fillStyle='#2a3a22';c.beginPath();c.arc(2,hy-64,4,0,7);c.fill();
 if(x.bandage){Fi(RR(-24,hy-4,16,8,2),'#f2efe4',2)}
 c.restore()}
// ---------------- QUAY RAT ROWDY ----------------
function npcRowdy(x={}){const hy=-344;
 leg2([[-24,-160,-34,-86,-40,-14],[24,-160,34,-86,42,-14]],'#2a2a32','#1a1410',34,28);
 // far arm with Loomtech pipe club
 const FA=x.atk?[54,-262,92,-296,122,-312]:[54,-262,82,-214,100,-180];limbB(...FA,30,26,'#9a7a4a');
 c.save();c.translate(FA[4]+2,FA[5]+4);c.rotate(x.atk?.75:-.9);Fi(RR(-8,-150,16,170,5),'#6a6e78',3);[-130,-90,-50].forEach(y=>{Fi(RR(-12,y,24,12,3),'#3a3e48',2.4)});Fi(E(0,-150,14,10),'#9aa0a8',3);c.restore();hand(FA[4]+2,FA[5]+2,13);
 const T=PL([[-60,-286],[60,-286],[70,-150],[-70,-150]]);Fi(T,'#b0905a');hatch(T,[-70,-286,140,140],{a:.22,gap:7});shadeB(T,[-70,-286,140,140],.15,.5);
 Fi(PL([[-10,-286],[10,-286],[4,-150],[-4,-150]]),'#8a6a3a',2.4);[-260,-232,-204,-176].forEach(y=>{c.fillStyle='#3a2a1a';c.beginPath();c.arc(14,y,3,0,7);c.fill()});
 Fi(RR(-70,-164,140,16,4),'#3a2a1a',3);
 const B=E(-34,-246,14,14);Fi(B,'#c8c4b8',2.4);c.fillStyle=INK;c.beginPath();c.ellipse(-34,-244,7,4,0,0,7);c.fill();c.beginPath();c.arc(-28,-248,2.4,0,7);c.fill();c.strokeStyle=INK;c.lineWidth=1.6;c.beginPath();c.moveTo(-41,-244);c.quadraticCurveTo(-48,-238,-44,-232);c.stroke();
 limbB(-52,-270,-68,-212,-60,-168,30,26,'#9a7a4a');hand(-58,-164,13);
 faceB({hy,skin:'#e2b48c',iris:'#6a4a2a',...x});
 Fi(PL([[-40,hy+16],[46,hy+14],[50,hy+46],[20,hy+62],[-30,hy+58],[-42,hy+40]]),'#3a3a48',3.2);hatch(PL([[-40,hy+16],[46,hy+14],[50,hy+46],[20,hy+62],[-30,hy+58],[-42,hy+40]]),[-42,hy+14,94,48],{a:.25,col:'180,180,210'});
 Fi(PL([[30,hy+50],[60,hy+90],[44,hy+94],[20,hy+58]]),'#3a3a48',3);
 const BN=new Path2D();BN.moveTo(-42,hy-10);BN.quadraticCurveTo(-40,hy-70,4,hy-70);BN.quadraticCurveTo(46,hy-68,46,hy-12);BN.closePath();Fi(BN,'#7a2a2a');hatch(BN,[-42,hy-70,90,60],{a:.25,ang:1.57,gap:6});Fi(RR(-44,hy-18,92,16,6),'#6a2222',3);c.fillStyle='#9a3a3a';c.beginPath();c.arc(2,hy-72,7,0,7);c.fill()}
// ---------------- HOOK-HAND GARRICK ----------------
function npcGarrick(x={}){c.save();c.scale(1.08,1.08);const hy=-352;
 leg2([[-30,-158,-40,-86,-48,-14],[30,-158,42,-86,50,-14]],'#3a3036','#1a1210',40,32);
 // prosthetic far arm: brass segments + steel hook + sparks
 const GA=x.atk?[64,-268,112,-262,160,-262]:[64,-268,98,-214,118,-170];Fi(cap(GA[0],GA[1],GA[2],GA[3],34,28),'#b8863a');Fi(E(GA[2],GA[3],16,16),'#7a5a2a',3);
 Fi(cap(GA[2],GA[3],GA[4],GA[5],26,22),'#c89a4a');
 c.save();c.translate(GA[4]+2,GA[5]+4);if(x.atk)c.rotate(-1.4);Fi(RR(-12,-6,24,18,4),'#4a4e58',3);c.lineWidth=11;c.strokeStyle=INK;c.lineCap='round';c.beginPath();c.moveTo(0,10);c.lineTo(0,30);c.arc(16,30,16,Math.PI,Math.PI*.15,true);c.stroke();c.lineWidth=6;c.strokeStyle='#c8ccd6';c.stroke();
 c.strokeStyle='#ffe640';c.lineWidth=2.4;c.shadowColor='#ffe640';c.shadowBlur=10;[[30,30,48,18],[30,38,50,46],[26,44,34,62]].forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(a,b);c.lineTo((a+d)/2+4,(b+e)/2-4);c.lineTo(d,e);c.stroke()});c.restore();
 const T=PL([[-74,-292],[74,-292],[80,-150],[-80,-150]]);Fi(T,'#3a2a2a');
 const AP=PL([[-52,-262],[52,-262],[60,-120],[-60,-120]]);Fi(AP,'#7a4a22');hatch(AP,[-60,-262,120,140],{a:.2,gap:9});shadeB(AP,[-60,-262,120,140],.16,.5);
 c.strokeStyle='#4a2a12';c.lineWidth=5;c.beginPath();c.moveTo(-52,-262);c.lineTo(-30,-292);c.moveTo(52,-262);c.lineTo(30,-292);c.stroke();Fi(RR(-22,-218,44,30,4),'#6a3a1a',2.4);
 Fi(RR(-80,-166,160,16,4),'#2a1a10',3);Fi(RR(-10,-170,20,24,3),'#b8863a',2.4);
 // near human arm, rolled sleeve, burn scars
 limbB(-66,-276,-86,-212,-76,-160,36,30,'#e0b088');c.save();c.clip(cap(-86,-212,-76,-160,30,26));c.fillStyle='rgba(200,90,90,.45)';c.beginPath();c.ellipse(-84,-196,10,14,.3,0,7);c.ellipse(-78,-176,7,9,0,0,7);c.fill();c.restore();
 Fi(cap(-66,-276,-80,-236,40,36),'#3a2a2a');Fi(RR(-96,-246,34,14,5),'#4a3a3a',2.4);hand(-76,-154,15,'#e0b088');
 faceB({hy,skin:'#e0b088',iris:'#8a6a3a',...x});
 const HD=new Path2D();HD.moveTo(-36,hy-20);HD.quadraticCurveTo(-30,hy-50,6,hy-50);HD.quadraticCurveTo(40,hy-48,44,hy-14);c.lineWidth=3;c.strokeStyle=INK;c.stroke(HD);
 c.fillStyle='rgba(60,40,30,.25)';for(let i=0;i<70;i++){const a=rr2(-34,40),b=rr2(hy+24,hy+52);c.fillRect(a,b,1.6,1.6)}
 c.strokeStyle='#b85a5a';c.lineWidth=3;c.beginPath();c.moveTo(-18,hy-14);c.lineTo(-2,hy+26);c.stroke();c.restore()}
let RS2=3;const rr2=(a,b)=>a+((RS2=RS2*16807%2147483647)/2147483647)*(b-a);
// ---------------- OSSIAN PAWL (The Keepsake Broker) ----------------
function npcOssian(x={}){const hy=-380;const flare=x.silk2;
 leg2([[-18,-180,-24,-96,-28,-14],[18,-180,26,-96,32,-14]],'#2a2430','#120e12',26,22);
 // coat tails
 Fi(PL([[-56,-300],[56,-300],[70,-96],[24,-112],[0,-170],[-24,-112],[-70,-96]]),'#2a2030');hatch(PL([[-56,-300],[56,-300],[70,-96],[24,-112],[0,-170],[-24,-112],[-70,-96]]),[-70,-300,140,210],{a:.2,col:'150,130,170',gap:9});
 // far arm holding a jar up
 limbB(44,-300,70,-250,96,-286,22,18,'#2a2030');hand(98,-292,10,'#e8d0c0');jar(104,-300,.9,'140,190,255',1,1);
 // striped vest
 const V=PL([[-34,-304],[34,-304],[38,-176],[-38,-176]]);c.save();c.clip(V);for(let i=-40;i<40;i+=10){c.fillStyle=(i/10)%2?'#e8dcc0':'#6a1a2a';c.fillRect(i,-310,10,140)}c.restore();c.lineWidth=3.2;c.strokeStyle=INK;c.stroke(V);
 [[-34,-304,-6,-230],[34,-304,6,-230]].forEach(([a,b,d,e])=>Fi(PL([[a,b],[d,e],[a+(a<0?-20:20),b+20]]),'#2a2030',3));
 // cravat
 Fi(PL([[-14,-306],[14,-306],[8,-282],[0,-262],[-8,-282]]),'#f2ece0',2.4);
 // chain of tiny jars across the vest
 c.strokeStyle='#d8b048';c.lineWidth=2;c.beginPath();c.moveTo(-30,-226);c.quadraticCurveTo(0,-200,30,-226);c.stroke();[-18,0,18].forEach((jx,i)=>jar(jx,-206+(i===1?6:0),.32,['255,200,120','200,140,255','150,240,200'][i],0,1));
 // the Silk in his chest
 const sx=-6,sy=-252;glowAt2(sx,sy,flare?140:70,'235,240,255',flare?.75:.55);c.save();c.lineCap='round';c.shadowColor='#e8f0ff';c.shadowBlur=14;c.strokeStyle='#fff';c.lineWidth=3;
 const th=flare?7:2;for(let k=0;k<th;k++){const a=-1.4+k*(flare?.45:.9);c.beginPath();c.moveTo(sx,sy);c.bezierCurveTo(sx+Math.cos(a)*30,sy+Math.sin(a)*30-10,sx+Math.cos(a)*50,sy+Math.sin(a)*50+10,sx+Math.cos(a)*(flare?120:70),sy+Math.sin(a)*(flare?120:70));c.stroke()}c.restore();
 limbB(-44,-300,-54,-240,-40,-190,22,18,'#2a2030');hand(-38,-186,10,'#e8d0c0');
 Fi(RR(-12,-326,24,22,6),'#e8d0c0',3);
 faceB({hy,skin:'#e8d0c0',iris:flare?'#f0f8ff':'#6a7a8a',...x});
 if(flare){c.save();c.shadowColor='#e8f0ff';c.shadowBlur=16;c.fillStyle='#fff';[[-6,hy+7],[28,hy+6]].forEach(([a,b])=>{c.beginPath();c.ellipse(a,b,6,4,0,0,7);c.fill()});c.restore()}
 // monocle on the right eye
 c.strokeStyle='#d8b048';c.lineWidth=3.4;c.beginPath();c.arc(28,hy+7,13,0,7);c.stroke();c.fillStyle='rgba(220,240,255,.25)';c.fill();c.lineWidth=1.6;c.beginPath();c.moveTo(40,hy+14);c.quadraticCurveTo(52,hy+50,40,hy+80);c.stroke();
 // slicked hair with a silver streak
 const HR=new Path2D();HR.moveTo(-40,hy+8);HR.quadraticCurveTo(-48,hy-52,6,hy-54);HR.quadraticCurveTo(48,hy-50,44,hy-16);HR.quadraticCurveTo(20,hy-36,-10,hy-30);HR.quadraticCurveTo(-30,hy-24,-36,hy+6);HR.closePath();Fi(HR,'#3a3640');c.strokeStyle='#c8c8d4';c.lineWidth=4;c.beginPath();c.moveTo(-28,hy-30);c.quadraticCurveTo(0,hy-50,34,hy-34);c.stroke();
 c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.moveTo(-6,hy+44);c.lineTo(-2,hy+52);c.moveTo(20,hy+44);c.lineTo(22,hy+50);c.stroke()}
function glowAt2(x,y,r,col,a){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
function jar(x,y,s,col,label,lit){c.save();c.translate(x,y);c.scale(s,s);if(lit)glowAt2(0,-20,40,col,.45);c.fillStyle=`rgba(${col},.6)`;c.strokeStyle=INK;c.lineWidth=2.4;
 const p=new Path2D();p.moveTo(-14,-40);p.lineTo(14,-40);p.quadraticCurveTo(20,-36,20,-26);p.lineTo(20,-4);p.quadraticCurveTo(20,0,14,0);p.lineTo(-14,0);p.quadraticCurveTo(-20,0,-20,-4);p.lineTo(-20,-26);p.quadraticCurveTo(-20,-36,-14,-40);c.fill(p);c.stroke(p);
 Fi(RR(-12,-48,24,9,2),'#5a3a20',2);c.fillStyle='rgba(255,255,255,.6)';c.fillRect(-14,-34,3,22);if(label){c.fillStyle='#e8dcc0';c.fillRect(-12,-16,24,9)}c.restore()}
// ---------------- MISSUS KETTLE ----------------
function npcKettle(x={}){const hy=-320;c.save();c.translate(0,0);
 Fi(PL([[-46,-200],[46,-200],[62,-14],[-62,-14]]),'#4a5a7a');hatch(PL([[-46,-200],[46,-200],[62,-14],[-62,-14]]),[-62,-200,124,186],{a:.16,gap:9});
 Fi(PL([[-30,-196],[34,-196],[44,-40],[-40,-40]]),'#ece4d0',3);stitchLine(PL([[-24,-180],[28,-180],[36,-56],[-32,-56]]),'rgba(120,100,80,.5)');
 [[-20,-14],[24,-14]].forEach(([fx])=>Fi(RR(fx-14,-22,32,16,6),'#2a2026',3));
 limbB(40,-262,62,-214,48,-196,22,18,'#4a5a7a');hand(46,-192,10,'#e8c4a8');
 c.save();c.translate(54,-198);Fi(RR(-14,-16,26,20,5),'#f2efe4',2.6);c.strokeStyle=INK;c.lineWidth=3;c.beginPath();c.arc(14,-6,7,-1.4,1.4);c.stroke();c.strokeStyle='rgba(200,220,240,.7)';c.lineWidth=2;[[-6],[2]].forEach(([a])=>{c.beginPath();c.moveTo(a,-20);c.quadraticCurveTo(a+6,-30,a,-40);c.stroke()});c.restore();
 const T=PL([[-40,-276],[40,-276],[46,-196],[-46,-196]]);Fi(T,'#4a5a7a');
 const SW=new Path2D();SW.moveTo(-52,-280);SW.quadraticCurveTo(0,-296,52,-280);SW.lineTo(60,-226);SW.quadraticCurveTo(0,-200,-60,-226);SW.closePath();Fi(SW,'#8a5a6a');hatch(SW,[-60,-296,120,96],{a:.2,ang:.6,gap:6});
 [-48,-36,-24,24,36,48].forEach(fx=>{c.strokeStyle='#6a3a4a';c.lineWidth=3;c.beginPath();c.moveTo(fx,-226);c.lineTo(fx+2,-210);c.stroke()});
 limbB(-44,-262,-58,-212,-40,-196,22,18,'#4a5a7a');hand(-36,-192,10,'#e8c4a8');
 faceB({hy,skin:'#e8c4a8',iris:'#7a6a5a',...x});
 c.strokeStyle='rgba(120,80,60,.5)';c.lineWidth=1.6;c.beginPath();c.moveTo(-24,hy+12);c.lineTo(-18,hy+14);c.moveTo(36,hy+12);c.lineTo(40,hy+10);c.stroke();
 const HR=new Path2D();HR.moveTo(-40,hy+10);HR.quadraticCurveTo(-46,hy-48,6,hy-50);HR.quadraticCurveTo(48,hy-46,44,hy-4);HR.quadraticCurveTo(20,hy-30,-12,hy-26);HR.quadraticCurveTo(-30,hy-16,-36,hy+10);HR.closePath();Fi(HR,'#b8b4b0');Fi(E(-26,hy-46,20,18),'#a8a4a0',3);
 c.strokeStyle='rgba(90,90,100,.4)';c.lineWidth=1.4;for(let i=0;i<6;i++){c.beginPath();c.moveTo(-30+i*12,hy-40);c.quadraticCurveTo(-20+i*12,hy-30,-22+i*10,hy-20);c.stroke()}
 if(x.hollow){c.fillStyle='rgba(60,120,180,.35)';c.fillRect(-70,-300,140,300)}c.restore()}
// ---------------- OLD BRANN ----------------
function npcBrann(x={}){const hy=-336;
 leg2([[-22,-150,-30,-84,-36,-14],[22,-150,32,-84,38,-14]],'#3a3a2e','#2a1e16',32,26);
 limbB(48,-262,74,-212,70,-170,28,24,'#6a6a3a');hand(70,-166,12,'#d8b090');
 const T=PL([[-58,-282],[58,-282],[72,-120],[-72,-120]]);Fi(T,'#6a6a3a');hatch(T,[-72,-282,144,162],{a:.2,gap:9});shadeB(T,[-72,-282,144,162],.15,.5);
 [-250,-210,-170].forEach(y=>{Fi(RR(-8,y,16,10,3),'#b8a060',2)});Fi(PL([[-58,-282],[-20,-282],[-30,-230]]),'#5a5a30',3);Fi(PL([[58,-282],[20,-282],[30,-230]]),'#5a5a30',3);
 limbB(-54,-268,-70,-210,-58,-166,28,24,'#6a6a3a');hand(-56,-162,12,'#d8b090');
 faceB({hy,skin:'#d8b090',iris:'#5a6a7a',...x});
 const BD=new Path2D();BD.moveTo(-34,hy+14);BD.quadraticCurveTo(-30,hy+70,6,hy+84);BD.quadraticCurveTo(44,hy+70,44,hy+12);BD.quadraticCurveTo(34,hy+26,22,hy+24);BD.quadraticCurveTo(8,hy+40,-6,hy+26);BD.quadraticCurveTo(-20,hy+24,-34,hy+14);BD.closePath();Fi(BD,'#ece8e0');
 c.strokeStyle='rgba(140,140,150,.6)';c.lineWidth=1.4;for(let i=0;i<7;i++){c.beginPath();c.moveTo(-24+i*9,hy+30);c.quadraticCurveTo(-20+i*9,hy+50,-14+i*7,hy+74);c.stroke()}
 c.save();c.translate(30,hy+34);c.rotate(.2);Fi(RR(0,-3,34,6,3),'#5a3a20',2.4);Fi(RR(30,-14,14,16,4),'#5a3a20',2.4);c.restore();
 const KC=new Path2D();KC.moveTo(-42,hy-6);KC.quadraticCurveTo(-40,hy-62,4,hy-62);KC.quadraticCurveTo(46,hy-60,46,hy-8);KC.closePath();Fi(KC,'#3a4a6a');hatch(KC,[-42,hy-62,90,56],{a:.3,ang:1.57,gap:5});Fi(RR(-44,hy-16,92,16,5),'#2a3a5a',3);
 c.fillStyle='#ece8e0';[[-38,hy+2],[42,hy-2]].forEach(([a,b])=>{c.beginPath();c.ellipse(a,b,6,10,0,0,7);c.fill()})}
// ---------------- SHADE HUSK (Base Hollow, Bayangan, stage 1) ----------------
const SHD={body:'#2a1e3a',body2:'#3a2a52',wisp:'#9a4ad8',lt:'#c8a0ff'};
function shadeHusk(){HST=1;HEL='bayangan';shadowGround(80);
 for(let i=0;i<7;i++){const xx=-60+i*20;c.strokeStyle=HK;c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(xx,-40);c.quadraticCurveTo(xx+(i%2?14:-14),-18,xx+(i%2?6:-6),0);c.stroke();c.strokeStyle=SHD.body;c.lineWidth=5;c.stroke()}
 const R=P2('M-58 -250 C-84 -170 -80 -80 -66 -36 L70 -36 C84 -100 70 -200 30 -262 C4 -284 -40 -276 -58 -250 Z');hF(R,SHD.body);
 c.save();c.clip(R);c.strokeStyle='rgba(200,160,255,.18)';c.lineWidth=2;for(let i=0;i<9;i++){c.beginPath();c.moveTo(-70+i*16,-260);c.quadraticCurveTo(-60+i*16,-140,-74+i*17,-30);c.stroke()}
 c.fillStyle='rgba(0,0,0,.3)';c.fillRect(10,-300,90,300);c.restore();
 (HATK?[[-40,-224,-120,-232,-196,-214],[16,-232,-90,-262,-180,-276]]:[[-40,-224,-90,-150,-96,-70],[16,-232,-24,-160,-44,-90]]).forEach(([a,b,cx,cy,d,e],i)=>{const A=P2(`M${a} ${b-8} Q${cx-6} ${cy} ${d-6} ${e} L${d+6} ${e+2} Q${cx+12} ${cy} ${a+12} ${b+6} Z`);hF(A,i?SHD.body2:SHD.body);
  for(let f=-1;f<=1;f++){c.strokeStyle=HK;c.lineWidth=5;c.beginPath();c.moveTo(d,e);HATK?c.lineTo(d-34,e+f*12):c.lineTo(d+f*10-4,e+32);c.stroke();c.strokeStyle=SHD.lt;c.lineWidth=2;c.stroke()}});
 hF(P2('M-74 -266 C-84 -306 -36 -320 -18 -294 C-8 -274 -26 -250 -50 -248 C-66 -248 -72 -256 -74 -266 Z'),SHD.body2);
 hF(P2('M-82 -270 C-90 -320 -20 -340 4 -300 C-20 -312 -60 -310 -70 -262 Z'),'#1a1226');
 hMask(-56,-274,22,-.2,{tear:SHD.wisp});
 c.save();c.lineCap='round';for(let i=0;i<5;i++){const xx=-40+i*22,yy=-280-i%2*16;c.strokeStyle=SHD.wisp;c.globalAlpha=.6;c.lineWidth=4;c.beginPath();c.moveTo(xx,yy);c.bezierCurveTo(xx+12,yy-20,xx-10,yy-34,xx+6,yy-56);c.stroke()}c.restore()}
// ---------------- THE USHER (The Lining) ----------------
function npcUsher(x={}){const hy=-330;
 leg2([[-18,-150,-22,-84,-26,-14],[18,-150,24,-84,28,-14]],'#141216','#2a1a1a',28,24);
 c.strokeStyle='#d8b048';c.lineWidth=3;[[-22],[24]].forEach(([kx])=>{c.beginPath();c.moveTo(kx-2,-140);c.lineTo(kx+(kx<0?-4:0),-26);c.stroke()});
 // far arm with flashlight + light cone
 c.save();const g=c.createLinearGradient(110,-230,300,-180);g.addColorStop(0,'rgba(255,245,200,.55)');g.addColorStop(1,'rgba(255,245,200,0)');c.fillStyle=g;c.beginPath();c.moveTo(110,-232);c.lineTo(320,-290);c.lineTo(320,-150);c.closePath();c.fill();c.restore();
 limbB(42,-262,76,-232,100,-234,22,18,'#a01828');Fi(E(100,-234,12,11),'#f6f4ee',3);Fi(RR(104,-244,26,16,4),'#3a3a44',2.6);Fi(RR(126,-248,8,24,3),'#ffe8a0',2.4);
 const T=PL([[-44,-282],[44,-282],[50,-150],[-50,-150]]);Fi(T,'#a01828');shadeB(T,[-50,-282,100,132],.18,.5);
 c.strokeStyle='#d8b048';c.lineWidth=3;c.beginPath();c.moveTo(-44,-282);c.lineTo(-50,-150);c.moveTo(44,-282);c.lineTo(50,-150);c.stroke();
 [-260,-232,-204,-176].forEach(y=>{[-12,12].forEach(bx=>{c.fillStyle='#e8c050';c.beginPath();c.arc(bx,y,4.5,0,7);c.fill();c.strokeStyle=INK;c.lineWidth=1.4;c.stroke()})});
 Fi(RR(-50,-160,100,12,3),'#141216',2.4);Fi(PL([[-20,-284],[20,-284],[0,-266]]),'#f6f4ee',2.4);Fi(PL([[-10,-276],[10,-276],[6,-264],[-6,-264]]),'#141216',2);
 limbB(-40,-268,-54,-214,-42,-176,22,18,'#a01828');Fi(E(-40,-172,12,11),'#f6f4ee',3);
 c.save();const tilt=x.tilt?.7:0;c.translate(0,hy+30);c.rotate(tilt);c.translate(0,-(hy+30));
 const HD=E(4,hy,48,46);Fi(HD,'#f4f0ea',3.4);c.save();c.clip(HD);const gg=c.createRadialGradient(-14,hy-18,4,4,hy,52);gg.addColorStop(0,'rgba(255,255,255,.9)');gg.addColorStop(1,'rgba(180,170,170,.35)');c.fillStyle=gg;c.fillRect(-50,hy-50,110,100);c.restore();
 c.fillStyle='rgba(230,120,130,.45)';c.beginPath();c.ellipse(-20,hy+12,9,5,0,0,7);c.ellipse(30,hy+12,9,5,0,0,7);c.fill();
 c.strokeStyle=INK;c.lineWidth=3;[[-14],[22]].forEach(([ex])=>{c.beginPath();c.arc(ex,hy-6,8,Math.PI*1.1,Math.PI*1.9);c.stroke()});
 c.fillStyle='#b01a2a';c.beginPath();c.moveTo(-24,hy+18);c.quadraticCurveTo(4,hy+44,34,hy+18);c.quadraticCurveTo(4,hy+30,-24,hy+18);c.fill();c.lineWidth=2;c.stroke();
 if(x.crack){c.save();c.clip(HD);c.strokeStyle=INK;c.lineWidth=3;c.beginPath();c.moveTo(-10,hy-46);c.lineTo(-2,hy-20);c.lineTo(-16,hy-4);c.lineTo(-6,hy+20);c.lineTo(-20,hy+44);c.stroke();c.fillStyle='#0c0810';c.beginPath();c.moveTo(-2,hy-20);c.lineTo(-16,hy-4);c.lineTo(-8,hy+4);c.closePath();c.fill();c.fillStyle='#ff4a4a';c.beginPath();c.arc(-10,hy-6,2.4,0,7);c.fill();c.restore()}
 Fi(RR(-30,hy-64,64,24,6),'#a01828',3);Fi(RR(-30,hy-50,64,8,2),'#d8b048',2);c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.moveTo(-30,hy-42);c.quadraticCurveTo(-46,hy+10,-30,hy+40);c.stroke();
 c.restore()}
// ---------------- THE ECHO CROWD ----------------
function crowdOne(s,a,arm,lean){c.save();c.scale(s,s);c.rotate(lean||0);c.globalAlpha=a;
 Fi(PL([[-30,-230],[30,-230],[38,-20],[-38,-20]]),'#7a7884',3);Fi(RR(-34,-24,28,20,6),'#5a5864',2.4);Fi(RR(6,-24,28,20,6),'#5a5864',2.4);
 Fi(cap(26,-220,26+arm*40,-210+(arm?-60:80),18,16),'#6a6874');Fi(cap(-26,-220,-34,-130,18,16),'#6a6874');
 Fi(E(0,-268,30,36),'#9a98a4',3);c.fillStyle='rgba(255,255,255,.25)';c.beginPath();c.ellipse(-8,-280,10,14,0,0,7);c.fill();c.restore()}
function echoCrowd(x={}){const R=x.rush;[[-170,.85,.55,0],[-90,1,.7,1],[0,.92,.6,0],[90,1.05,.75,1],[170,.88,.5,0]].forEach(([dx,s,a,arm],i)=>{c.save();c.translate(dx+(R?i*10:0),0);crowdOne(s,a,R?1:arm,R?.15:0);c.restore()});
 if(R){c.strokeStyle='rgba(220,220,230,.5)';c.lineWidth=3;for(let i=0;i<8;i++){c.beginPath();c.moveTo(-260,-60-i*26);c.lineTo(-200+i*8,-60-i*26);c.stroke()}}}
// ---------------- MIRROR TWINS ----------------
function mirrorOf(fn,W=600,ox=300){const k=document.createElement('canvas');k.width=W;k.height=700;const prev=c;c=k.getContext('2d');c.translate(ox,640);c.scale(-1,1);fn({grin:1,brow:-3});
 c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-atop';c.fillStyle='rgba(210,220,240,.42)';c.fillRect(0,0,600,700);
 const q=ox-300;c.strokeStyle='rgba(20,20,30,.85)';c.lineWidth=2.4;c.translate(q,0);c.beginPath();c.moveTo(250,150);c.lineTo(290,260);c.lineTo(270,340);c.lineTo(320,470);c.moveTo(290,260);c.lineTo(340,300);c.stroke();c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=1;c.beginPath();c.moveTo(252,148);c.lineTo(292,258);c.lineTo(272,338);c.lineTo(322,468);c.stroke();
 c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c=prev;return k}
// ---------------- APPLICANTS (hidden) ----------------
function silhouette(kind){c.save();const ink='#06040a';const rim=kind==='lantern'?'#6a8aff':kind==='umbrella'?'#c84a6a':'#f0d070';c.shadowColor=rim;c.shadowBlur=18;c.fillStyle=ink;
 if(kind==='lantern'){c.beginPath();c.moveTo(-50,0);c.quadraticCurveTo(-60,-200,-30,-300);c.quadraticCurveTo(0,-360,30,-300);c.quadraticCurveTo(60,-200,50,0);c.closePath();c.fill();c.beginPath();c.moveTo(30,-200);c.lineTo(80,-170);c.lineTo(84,-150);c.fill();c.shadowBlur=0;c.fillRect(78,-150,6,30);
  c.fillStyle=ink;c.fillRect(70,-120,24,34);const g=c.createRadialGradient(82,-103,2,82,-103,40);g.addColorStop(0,'rgba(80,110,255,.9)');g.addColorStop(1,'rgba(10,10,40,0)');c.fillStyle=g;c.fillRect(40,-145,84,84);c.fillStyle='#0a0a20';c.beginPath();c.ellipse(82,-103,5,9,0,0,7);c.fill()}
 else if(kind==='umbrella'){c.beginPath();c.moveTo(-30,0);c.lineTo(-24,-240);c.lineTo(24,-240);c.lineTo(30,0);c.fill();c.beginPath();c.arc(0,-266,24,0,7);c.fill();c.fillRect(-34,-300,68,10);c.fillRect(-20,-340,40,42);
  c.beginPath();c.moveTo(-170,-330);c.quadraticCurveTo(0,-470,170,-330);c.quadraticCurveTo(110,-350,60,-330);c.quadraticCurveTo(0,-350,-60,-330);c.quadraticCurveTo(-110,-350,-170,-330);c.fill();c.fillRect(-3,-430,6,260);
  c.shadowBlur=0;c.fillStyle='#2a0a14';for(let i=0;i<8;i++){c.save();c.translate(-160+i*45,-200+Math.sin(i)*80);c.rotate(i);c.beginPath();c.ellipse(0,0,10,6,0,0,7);c.fill();c.restore()}}
 else{c.beginPath();c.moveTo(-70,0);c.quadraticCurveTo(-80,-60,-40,-90);c.lineTo(-50,-150);c.quadraticCurveTo(-20,-210,10,-200);c.quadraticCurveTo(50,-190,44,-130);c.lineTo(70,-80);c.quadraticCurveTo(90,-30,70,0);c.closePath();c.fill();c.beginPath();c.arc(0,-224,30,0,7);c.fill();
  c.beginPath();c.moveTo(-14,-250);c.lineTo(-30,-300);c.lineTo(0,-256);c.fill();c.shadowBlur=0;c.fillStyle='#f0d070';c.save();c.translate(60,-40);c.rotate(.6);c.beginPath();c.ellipse(0,0,6,20,0,0,7);c.fill();c.restore()}
 c.restore();c.fillStyle='rgba(255,255,255,.85)';c.font='bold 64px Georgia';c.textAlign='center';c.fillText('?',0,-140);c.textAlign='left'}

function velvetSeat(x,y,s,rot){c.save();c.translate(x,y);c.rotate(rot||0);c.scale(s,s);Fi(RR(-34,-70,68,60,14),'#7a1420');Fi(RR(-40,-20,80,26,8),'#9a1a2a');c.fillStyle='#d8b048';[-24,0,24].forEach(bx=>{c.beginPath();c.arc(bx,-46,3,0,7);c.fill()});Fi(RR(-36,6,8,24,2),'#3a1a10',2);Fi(RR(28,6,8,24,2),'#3a1a10',2);c.restore()}
