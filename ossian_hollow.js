// ===== OSSIAN · UNCONSCIOUS HOLLOW "The Unclaimed Lot" =====
// Faces +x (the battle code mirrors enemies). Origin at the feet, up is -y. Height about 600.
// Signature traits kept: monocle on a gold chain, slicked hair with the silver streak, cravat,
// red/cream striped vest, plum coat, memory jars, the Silk stabbed into the chest, pawn tickets.
const OH={coat:'#2a2030',coat2:'#3a2c44',vest:'#6a1a2a',cream:'#e8dcc0',gold:'#d8b048',gold2:'#8a6a20',skin:'#cfc6c2',silk:'#f6f9ff',hair:'#3a3640',ash:'#8a8690'};
function ohStroke(pts,w,col,ink=1){c.save();c.lineCap='round';c.lineJoin='round';const p=new Path2D();p.moveTo(...pts[0]);
 if(pts.length===3)p.quadraticCurveTo(...pts[1],...pts[2]);else if(pts.length===4)p.bezierCurveTo(...pts[1],...pts[2],...pts[3]);else pts.slice(1).forEach(q=>p.lineTo(...q));
 if(ink){c.strokeStyle=INK;c.lineWidth=w+6;c.stroke(p)}c.strokeStyle=col;c.lineWidth=w;c.stroke(p);c.restore();return p}
// long thin hollow hand with spread fingers, pointing along angle a
function ohHand(x,y,a,s=1,curl=0){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);
 for(let i=0;i<4;i++){const fa=(i-1.5)*.32,L=34-Math.abs(i-1.5)*5;const ex=Math.cos(fa)*L,ey=Math.sin(fa)*L;ohStroke([[6,0],[ex*.6,ey*.6+curl*4],[ex,ey+curl*10]],4.5,OH.skin)}
 ohStroke([[0,4],[10,16],[20,20]],5,OH.skin);Fi(E(0,0,13,10),OH.skin,3);c.restore()}
// sleeved arm: shoulder -> elbow -> wrist, plum sleeve with a cream cuff
function ohArm(sx,sy,ex,ey,wx,wy,w=16){w=Math.round(w*.75);ohStroke([[sx,sy],[ex,ey],[wx,wy]],w,OH.coat2);ohStroke([[sx,sy],[ex,ey]],1.4,'rgba(255,255,255,.18)',0);
 const a=Math.atan2(wy-ey,wx-ex);c.save();c.translate(wx,wy);c.rotate(a);Fi(RR(-10,-w*.62,14,w*1.24,3),OH.cream,2.6);c.restore();return a}
function ohTicket(x,y,a,txt,s=1){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);const p=new Path2D();p.moveTo(-14,-22);p.lineTo(14,-22);p.lineTo(14,18);p.lineTo(0,26);p.lineTo(-14,18);p.closePath();Fi(p,'#efe6cf',2.6);
 c.fillStyle=INK;c.beginPath();c.arc(0,-14,3.4,0,7);c.fill();c.fillStyle='#6a1a2a';c.font='bold 9px Georgia,serif';c.textAlign='center';{const m=c.getTransform();if(m.a*m.d-m.b*m.c<0){c.save();c.scale(-1,1);c.fillText(txt,0,4);c.restore()}else c.fillText(txt,0,4)}c.fillRect(-9,9,18,2);c.restore()}
function ohStranger(x,y,s,a=0,alpha=1){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);c.globalAlpha=alpha;const col='#9a96a0';
 ohStroke([[0,-60],[0,-100]],1.4,'rgba(246,249,255,.9)',0);
 Fi(E(0,-50,9,10),col,2.4);const B=PL([[-10,-40],[10,-40],[14,-6],[-14,-6]]);Fi(B,col,2.4);ohStroke([[-10,-36],[-20,-18],[-16,-2]],4,col);ohStroke([[10,-36],[20,-20],[24,-6]],4,col);
 ohStroke([[-6,-6],[-8,14],[-12,30]],5,col);ohStroke([[6,-6],[8,14],[6,30]],5,col);c.globalAlpha=1;c.restore()}
// the Silk web: white threads from the chest wound
function ohSilk(sx,sy,ends,bright=1){c.save();c.lineCap='round';c.shadowColor='#e8f0ff';c.shadowBlur=12*bright;
 ends.forEach(([x,y],i)=>{c.strokeStyle=`rgba(246,249,255,${.55+.4*bright})`;c.lineWidth=i%3?1.6:2.6;c.beginPath();c.moveTo(sx,sy);c.quadraticCurveTo((sx+x)/2+(i%2?20:-20),(sy+y)/2-30,x,y);c.stroke()});
 // cross threads (the net)
 c.lineWidth=1.1;c.strokeStyle=`rgba(246,249,255,${.35+.3*bright})`;for(let r=.35;r<1;r+=.18){c.beginPath();ends.forEach(([x,y],i)=>{const px=sx+(x-sx)*r,py=sy+(y-sy)*r-Math.sin(r*3.14)*20;i?c.lineTo(px,py):c.moveTo(px,py)});c.stroke()}
 c.restore()}
function ohSlash(x,y){c.save();c.translate(x,y);c.rotate(-.5);c.shadowColor='#e8f0ff';c.shadowBlur=24;
 const A=new Path2D();A.arc(0,0,190,-1.3,1.0);A.arc(-30,10,160,1.0,-1.3,true);A.closePath();c.fillStyle='rgba(246,249,255,.92)';c.fill(A);c.shadowBlur=0;
 c.strokeStyle='rgba(120,16,30,.9)';c.lineWidth=3;c.beginPath();c.arc(-12,4,176,-1.1,.85);c.stroke();
 c.strokeStyle='rgba(246,249,255,.7)';c.lineWidth=1.4;for(let i=0;i<9;i++){const a=-1.2+i*.27;c.beginPath();c.moveTo(Math.cos(a)*190,Math.sin(a)*190);c.lineTo(Math.cos(a)*260,Math.sin(a)*260+((i%2)?12:-12));c.stroke()}c.restore()}
function ohBurst(x,y,r,a=1){c.save();c.translate(x,y);glowAt2(0,0,r*.5,'246,249,255',.5*a);c.strokeStyle=`rgba(246,249,255,${.8*a})`;c.lineCap='round';
 for(let i=0;i<22;i++){const an=-1.3+i*.12,L=r*(.6+((i*37)%10)/25);c.lineWidth=i%3?1.5:3;c.beginPath();c.moveTo(Math.cos(an)*40,Math.sin(an)*40);c.lineTo(Math.cos(an)*L,Math.sin(an)*L);c.stroke()}c.restore()}
function ohEmblem(){// monocle on a gold chain + pawn ticket (used for the design sheet and portrait badge)
 c.save();c.strokeStyle=OH.gold;c.lineWidth=5;c.beginPath();c.moveTo(18,10);c.bezierCurveTo(60,40,10,80,50,110);c.stroke();
 ohTicket(52,124,-.2,'SOLD',1.4);c.lineWidth=10;c.strokeStyle=INK;c.beginPath();c.arc(0,0,30,0,7);c.stroke();c.lineWidth=6;c.strokeStyle=OH.gold;c.stroke();
 c.fillStyle='rgba(200,230,255,.35)';c.beginPath();c.arc(0,0,26,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.ellipse(-8,-9,7,4,-.6,0,7);c.fill();c.restore()}
function npcOssianHollow(o={}){const pose=o.pose||'idle',T=pose==='rend'?1:0,EN=pose==='encore'?1:0;
 c.save();c.scale(.9,.9);if(T){c.translate(40,0);c.rotate(.06)}
 // ground smoke + shadow
 c.fillStyle='rgba(0,0,0,.28)';c.beginPath();c.ellipse(-20,4,300,30,0,0,7);c.fill();
 c.fillStyle='rgba(120,116,128,.55)';[[-250,-6,60,22],[-170,0,80,26],[200,-4,70,20],[260,0,46,16]].forEach(([x,y,rx,ry])=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill()});
 // dragging chain of jars and tickets behind (-x)
 c.save();c.strokeStyle=OH.gold;c.lineWidth=4;c.setLineDash([9,5]);c.beginPath();c.moveTo(-60,-150);c.bezierCurveTo(-160,-60,-260,-30,-400,-8);c.stroke();c.setLineDash([]);c.restore();
 [[-170,-46,'255,200,120'],[-250,-24,'200,140,255'],[-330,-12,'150,240,200']].forEach(([x,y,col],i)=>{jar(x,y+10,.55,col,1,i!==1)});ohTicket(-120,-60,.4,'No.17',.9);ohTicket(-292,-10,-.5,'LOT',.8);
 // coat-skirt spreading on the floor with stripe ribbons
 const hem=[[250,-4],[214,-30],[196,2],[150,-22],[120,8],[84,-18],[52,10],[14,-16],[-24,8],[-64,-20],[-96,6],[-140,-26],[-176,0],[-214,-34],[-262,-2],[-236,-60]];
 const SK=new Path2D();SK.moveTo(-58,-300);SK.lineTo(58,-306);SK.bezierCurveTo(100,-210,160,-110,250,-4);hem.forEach(q=>SK.lineTo(...q));SK.bezierCurveTo(-150,-120,-96,-220,-58,-300);SK.closePath();
 Fi(SK,OH.coat);hatch(SK,[-270,-310,530,320],{a:.22,col:'150,130,170',gap:9});
 c.save();c.clip(SK);for(let i=0;i<5;i++){const x=-40+i*24;c.fillStyle=i%2?OH.cream:OH.vest;c.beginPath();c.moveTo(x,-300);c.lineTo(x+16,-300);c.lineTo(x+30+i*16-40,12);c.lineTo(x+10+i*14-40,12);c.fill()}
  // wine stains soaking up from the hem
  c.fillStyle='rgba(120,16,30,.75)';[[-180,-10,70,34],[60,-4,60,26],[170,-14,40,40],[-60,-30,30,50]].forEach(([x,y,rx,ry])=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill()});
  c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.moveTo(-60,-300);c.lineTo(-10,-300);c.lineTo(-120,10);c.lineTo(-270,10);c.fill();c.restore();c.lineWidth=3.6;c.strokeStyle=INK;c.stroke(SK);
 // torn strips hanging from the coat
 [[-70,-260,-110,-110,'#2a2030'],[-50,-280,-70,-150,OH.vest],[66,-250,120,-140,'#2a2030'],[40,-286,60,-200,OH.cream]].forEach(([x0,y0,x1,y1,col])=>{Fi(PL([[x0-8,y0],[x0+8,y0],[x1+6,y1],[x1-2,y1+16],[x1-8,y1+4]]),col,2.6)});
 // back arms (behind the body)
 const sh=[0,-470];
 ohArm(-40,-440,-170,-520,-250,-470,13);ohHand(-262,-462,2.6,.9);ohTicket(-300,-450,.3,'SOLD',1);
 ohArm(-30,-410,-190,-380,-280,-300,13);ohHand(-292,-292,2.2,.9,1);jar(-306,-262,.7,'255,200,120',1,1);
 ohArm(-20,-380,-120,-300,-200,-200,12);ohHand(-210,-190,1.9,.85);
 // torso: elongated cabinet of jars
 const TB=PL([[-78,-500],[-40,-536],[20,-530],[64,-506],[58,-470],[72,-430],[62,-380],[76,-330],[60,-296],[30,-310],[0,-292],[-34,-308],[-70,-296],[-62,-350],[-84,-400],[-70,-450]]);Fi(TB,OH.coat2);hatch(TB,[-90,-540,170,250],{a:.2,col:'0,0,0',gap:7});
 // ragged lapels
 Fi(PL([[-40,-532],[-10,-470],[-30,-430],[-66,-520]]),OH.coat,2.6);Fi(PL([[24,-528],[6,-470],[30,-424],[60,-506]]),OH.coat,2.6);
 const V=PL([[-40,-520],[40,-520],[46,-300],[-46,-300]]);c.save();c.clip(V);for(let i=-50;i<50;i+=10){c.fillStyle=(i/10)%2?OH.cream:OH.vest;c.fillRect(i,-530,10,240)}c.restore();c.lineWidth=3;c.strokeStyle=INK;c.stroke(V);
 // cabinet frame + shelves (gold) cut into the vest
 Fi(RR(-38,-500,76,180,6),'rgba(20,14,24,.92)',3.4);c.strokeStyle=OH.gold;c.lineWidth=4;c.strokeRect(-34,-496,68,172);[-440,-380].forEach(y=>{c.beginPath();c.moveTo(-34,y);c.lineTo(34,y);c.stroke()});
 const jc=['255,200,120','200,140,255','150,240,200','255,150,170','160,210,255','230,230,160'];
 [[-18,-446],[16,-446],[-18,-386],[16,-386],[-18,-328],[16,-328]].forEach(([x,y],i)=>{const cracked=EN?i%2===0:i===3;jar(x,y,.5,jc[i],0,!cracked);if(cracked){c.strokeStyle='#fff';c.lineWidth=1.4;c.beginPath();c.moveTo(x-6,y-18);c.lineTo(x,y-10);c.lineTo(x-4,y-4);c.stroke()}});
 // the Silk wound (center chest, over the cabinet)
 const sx=0,sy=-410;glowAt2(sx,sy,EN?220:T?160:120,'235,240,255',EN?.85:.65);
 c.fillStyle='#7a1020';[[-6,-396,4,40],[6,-392,3,26],[-12,-388,2.5,18]].forEach(([x,y,w,h])=>{c.beginPath();c.moveTo(x-w,y);c.lineTo(x+w,y);c.lineTo(x+w*.6,y+h);c.arc(x,y+h,w*.6,0,3.14);c.fill()});
 // stretched neck + cravat
 ohStroke([[-2,-520],[6,-560],[20,-586]],20,OH.skin);
 Fi(PL([[-18,-530],[18,-530],[12,-500],[0,-470],[-12,-500]]),OH.cream,2.6);Fi(PL([[-6,-500],[6,-500],[10,-456],[0,-440],[-8,-458]]),OH.cream,2.2);
 // head: the monocle swallowed the face
 c.save();c.translate(28,-610);c.rotate(T?.25:EN?-.35:.18);
 const HD=E(0,0,40,46);Fi(HD,OH.skin,3.4);
 // hair (slick + silver streak) dripping into strings
 const HR=new Path2D();HR.moveTo(-42,8);HR.quadraticCurveTo(-50,-56,6,-58);HR.quadraticCurveTo(50,-54,44,-14);HR.quadraticCurveTo(20,-36,-10,-30);HR.quadraticCurveTo(-30,-22,-38,14);HR.closePath();Fi(HR,OH.hair);
 c.strokeStyle='#c8c8d4';c.lineWidth=5;c.beginPath();c.moveTo(-30,-30);c.quadraticCurveTo(-6,-52,24,-44);c.stroke();
 c.strokeStyle=OH.hair;c.lineWidth=3;for(let i=0;i<5;i++){c.beginPath();c.moveTo(-40+i*3,0);c.quadraticCurveTo(-56-i*4,40+i*6,-50-i*6,80+i*14);c.stroke()}
 c.strokeStyle='#c8c8d4';c.lineWidth=2;c.beginPath();c.moveTo(-34,4);c.quadraticCurveTo(-64,50,-74,104);c.stroke();
 // monocle = the face
 c.lineWidth=12;c.strokeStyle=INK;c.beginPath();c.arc(6,6,30,0,7);c.stroke();c.lineWidth=7;c.strokeStyle=OH.gold;c.stroke();
 c.fillStyle='#eef4ff';c.beginPath();c.arc(6,6,25,0,7);c.fill();const ir=EN?'#ff4a6a':'#6a7a8a';c.fillStyle=ir;c.beginPath();c.arc(10,8,EN?13:11,0,7);c.fill();c.fillStyle=INK;c.beginPath();c.arc(11,8,EN?4:6,0,7);c.fill();
 c.fillStyle='rgba(255,255,255,.8)';c.beginPath();c.ellipse(-2,-4,6,3,-.6,0,7);c.fill();
 // mouth: a coin slot of a grin
 c.fillStyle=INK;c.beginPath();c.moveTo(-12,38);c.quadraticCurveTo(10,EN?52:46,30,34);c.quadraticCurveTo(10,EN?44:40,-12,38);c.fill();
 // monocle chain down to a price tag
 c.strokeStyle=OH.gold;c.lineWidth=3;c.beginPath();c.moveTo(30,22);c.quadraticCurveTo(48,70,30,110);c.stroke();ohTicket(30,128,.15,'SOLD',.9);
 c.restore();
 // Silk threads: web to the front, strangers hanging from it
 const reach=EN?1.25:1;const ends=[[260*reach,-640],[360*reach,-520],[420*reach,-380],[400*reach,-230],[300*reach,-120],[150,-660]];
 ohSilk(sx,sy,ends,EN?1.3:T?1:.8);
 if(!EN)[[250,-470,.9,.1],[330,-330,.8,-.15],[210,-250,.75,.2]].forEach(([x,y,s,a])=>ohStranger(x,y,s,a,.9));
 // front arms
 if(EN){ // arms flung wide, conducting the Encore
  ohArm(30,-490,120,-600,200,-650,15);ohHand(212,-656,-.9,1);ohArm(40,-460,170,-470,260,-540,15);ohHand(272,-548,-.6,1);ohArm(40,-430,150,-380,250,-420,15);ohHand(262,-424,-.3,1)}
 else{ohArm(30,-480,110,-560,170,-600,14);ohHand(180,-606,-.9,.95);ohTicket(214,-640,.2,'No.9',.9);
  ohArm(40,-450,130,-430,190,-480,14);ohHand(202,-486,-.4,.95,1);c.save();c.translate(212,-500);c.rotate(-.2);Fi(RR(-10,-26,34,40,4),'#5a1a24',2.6);c.strokeStyle=OH.gold;c.lineWidth=2;c.strokeRect(-6,-22,26,32);c.restore()}
 // main arm: the Silk blade
 let bx,by,ba;
 if(T){const a=ohArm(40,-420,170,-470,300,-520,17);ohHand(312,-526,-.5,1.05,1);bx=312;by=-526;ba=-.35}
 else if(EN){const a=ohArm(40,-400,130,-330,220,-300,17);ohHand(230,-296,.3,1.05,1);bx=230;by=-296;ba=.45}
 else{const a=ohArm(40,-400,110,-320,170,-250,17);ohHand(178,-242,.9,1.05,1);bx=178;by=-242;ba=1.05}
 c.save();c.translate(bx,by);c.rotate(ba);c.shadowColor='#e8f0ff';c.shadowBlur=18;const BL=new Path2D();BL.moveTo(0,-6);BL.lineTo(T?420:330,-2);BL.lineTo(T?440:350,4);BL.lineTo(0,8);BL.closePath();
 c.fillStyle=OH.silk;c.fill(BL);c.shadowBlur=0;c.lineWidth=2.4;c.strokeStyle=INK;c.stroke(BL);c.strokeStyle='rgba(160,180,220,.8)';c.lineWidth=1.2;for(let i=30;i<(T?420:330);i+=26){c.beginPath();c.moveTo(i,-3);c.lineTo(i+14,5);c.stroke()}
 Fi(RR(-16,-12,20,24,4),OH.gold,2.6);c.restore();
 // phase-2 white eyes leaking light at the jar wound
 c.save();c.shadowColor='#e8f0ff';c.shadowBlur=20;c.fillStyle='#fff';c.beginPath();c.ellipse(sx,sy,10,16,0,0,7);c.fill();c.restore();
 if(EN){[[360,-560,1.1,-.3],[440,-420,1,.2],[380,-280,.95,-.1],[470,-180,.9,.35],[300,-640,.85,.15]].forEach(([x,y,s,a])=>ohStranger(x,y,s,a,.95));
  ohBurst(0,-410,520,1)}
 if(T){ohSlash(330,-400)}
 c.restore()}
