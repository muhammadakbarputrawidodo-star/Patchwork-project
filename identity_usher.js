// ===== IDENTITY · Keepsake Usher Whisperwyn (costume and style of The Usher) =====
function usherMask(hy,o={}){// porcelain half-mask in the Usher's likeness, covering the front half of the face
 const M=new Path2D();M.moveTo(9,hy-44);M.quadraticCurveTo(34,hy-46,46,hy-22);M.quadraticCurveTo(52,hy+12,40,hy+38);M.quadraticCurveTo(26,hy+56,10,hy+54);M.quadraticCurveTo(14,hy+40,8,hy+30);M.quadraticCurveTo(14,hy+18,7,hy+6);M.quadraticCurveTo(13,hy-10,6,hy-22);M.quadraticCurveTo(12,hy-34,9,hy-44);M.closePath();
 Fi(M,'#f4f0ea',3.2);c.save();c.clip(M);const g=c.createRadialGradient(30,hy-16,3,26,hy+4,46);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(1,'rgba(170,160,160,.4)');c.fillStyle=g;c.fillRect(0,hy-50,60,110);
 c.fillStyle='rgba(230,120,130,.5)';c.beginPath();c.ellipse(34,hy+20,8,4.6,0,0,7);c.fill();
 c.strokeStyle=INK;c.lineWidth=3;c.beginPath();if(o.open){c.fillStyle='#0c0810';c.ellipse(27,hy+4,6,4,0,0,7);c.fill();c.fillStyle='#ff4a5a';c.beginPath();c.arc(27,hy+4,1.8,0,7);c.fill()}else{c.arc(27,hy+8,7,Math.PI*1.1,Math.PI*1.9);c.stroke()}
 c.fillStyle='#b01a2a';c.beginPath();c.moveTo(8,hy+30);c.quadraticCurveTo(24,hy+46,38,hy+26);c.quadraticCurveTo(22,hy+36,8,hy+30);c.fill();c.lineWidth=1.8;c.stroke();
 if(o.crack){c.strokeStyle=INK;c.lineWidth=2.2;c.beginPath();c.moveTo(40,hy-30);c.lineTo(32,hy-14);c.lineTo(40,hy-4);c.lineTo(34,hy+10);c.stroke()}
 c.restore();c.strokeStyle='#8a1022';c.lineWidth=2.4;c.beginPath();c.moveTo(8,hy-14);c.quadraticCurveTo(-30,hy-20,-52,hy-4);c.stroke();return M}
function pillHat(x,y,rot=-.18){c.save();c.translate(x,y);c.rotate(rot);Fi(RR(-30,-22,60,24,6),'#a01828',3);Fi(RR(-30,-10,60,8,2),'#d8b048',2);c.fillStyle='rgba(0,0,0,.18)';c.fillRect(8,-20,20,20);c.restore()}
function flashlight(x,y,a,beam=.55,len=230){c.save();c.translate(x,y);c.rotate(a);
 if(beam){const g=c.createLinearGradient(14,0,len,0);g.addColorStop(0,`rgba(255,245,200,${beam})`);g.addColorStop(1,'rgba(255,245,200,0)');c.fillStyle=g;c.beginPath();c.moveTo(18,-8);c.lineTo(len,-len*.28);c.lineTo(len,len*.28);c.lineTo(18,8);c.closePath();c.fill()}
 Fi(RR(-16,-7,28,14,4),'#3a3a44',2.6);Fi(RR(10,-10,9,20,3),'#ffe8a0',2.4);c.restore()}
function seatPuppet(x,y,s=1,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);Fi(RR(-16,-40,32,30,7),'#7a1420',2.4);Fi(RR(-19,-14,38,13,4),'#9a1a2a',2.4);c.fillStyle='#d8b048';[-9,0,9].forEach(b=>{c.beginPath();c.arc(b,-28,1.8,0,7);c.fill()});Fi(RR(-17,-2,5,16,1),'#4a2a18',1.6);Fi(RR(12,-2,5,16,1),'#4a2a18',1.6);c.restore()}
function battleWM_US(P={}){const NV='#16141c',RJ='#a01828',G='#d8b048',R='#c41e3a',GL='#f6f4ee',hy=-296;
 const LH=new Path2D();LH.moveTo(-56,hy-10);LH.quadraticCurveTo(-84,hy+120,-74,-120);LH.quadraticCurveTo(-60,-100,-40,-124);LH.lineTo(40,-130);LH.quadraticCurveTo(70,-110,82,-136);LH.quadraticCurveTo(80,hy+100,56,hy-10);LH.closePath();Fi(LH,'#16141e',3.6);hatch(LH,[-84,hy-10,170,190],{a:.18,col:'170,170,230',gap:9,ang:1.8});
 // striped stockings kept, gold garter like the Usher's trouser stripe
 (P.feet||[[-1,-18],[1,20]]).forEach(([k,fx])=>{const L=cap(k*10,-130,fx,-26,20,16);Fi(L,'#f2f0ec');c.save();c.clip(L);c.fillStyle='#141218';for(let y=-130;y<-20;y+=11)c.fillRect(-60,y,120,5.5);c.restore();c.strokeStyle=INK;c.lineWidth=3.4;c.stroke(L);c.strokeStyle=G;c.lineWidth=3;c.beginPath();c.moveTo(k*10-9,-112);c.lineTo(k*10+9,-110);c.stroke();Fi(E(fx+5,-14,15,9),'#141218',3)});
 c.save();if(P.lean){c.translate(0,-130);c.rotate(P.lean);c.translate(0,130)}
 // black bell skirt with a gold hem and red under-layer
 const S=new Path2D();S.moveTo(-30,-200);S.lineTo(32,-200);S.quadraticCurveTo(64,-150,76,-112);[[76,-112],[58,-100],[40,-112],[20,-98],[0,-112],[-20,-98],[-40,-112],[-58,-100],[-72,-112]].forEach(q=>S.lineTo(...q));S.quadraticCurveTo(-62,-150,-30,-200);S.closePath();
 Fi(S,NV,3.6);hatch(S,[-76,-200,152,100],{side:1,a:.25,gap:7});c.save();c.clip(S);c.strokeStyle=G;c.lineWidth=4;c.beginPath();c.moveTo(-80,-116);[[76,-116]].forEach(q=>c.lineTo(...q));c.stroke();c.fillStyle=RJ;c.fillRect(-80,-110,160,14);c.restore();c.strokeStyle=INK;c.lineWidth=3.6;c.stroke(S);
 // red usher jacket (tailcoat flaps) + gold piping + double buttons
 [[-1],[1]].forEach(([k])=>{const T=PL([[k*24,-206],[k*40,-206],[k*52,-150],[k*30,-160]]);Fi(T,RJ,3);c.strokeStyle=G;c.lineWidth=2.2;c.beginPath();c.moveTo(k*40,-204);c.lineTo(k*51,-152);c.stroke()});
 const B=RR(-30,-264,60,70,12);Fi(B,RJ,3.6);shadeB(B,[-30,-264,60,70],.2,.55);c.strokeStyle=G;c.lineWidth=2.6;c.beginPath();c.moveTo(-22,-260);c.lineTo(-26,-200);c.moveTo(22,-260);c.lineTo(26,-200);c.stroke();
 [-250,-234,-218].forEach(y=>[-11,11].forEach(bx=>{c.fillStyle='#e8c050';c.beginPath();c.arc(bx,y,3.4,0,7);c.fill();c.strokeStyle=INK;c.lineWidth=1.2;c.stroke()}));
 Fi(RR(-32,-206,64,10,3),'#141216',2.6);Fi(RR(-6,-208,12,14,2),G,2);
 {const AP=PL([[-28,-198],[28,-198],[32,-128],[-32,-128]]);Fi(AP,'#f4ecd8',3);c.save();c.clip(AP);c.strokeStyle='#d83a4a';c.lineWidth=2.4;c.beginPath();c.moveTo(-40,-180);c.lineTo(40,-180);c.moveTo(-40,-138);c.lineTo(40,-138);c.stroke();c.strokeStyle=G;c.lineWidth=1.6;c.beginPath();c.moveTo(-40,-175);c.lineTo(40,-175);c.stroke();c.restore()}
 Fi(PL([[-14,-266],[14,-266],[0,-250]]),GL,2.2);Fi(PL([[-9,-262],[9,-262],[5,-254],[-5,-254]]),'#141216',1.8);
 if(typeof nameTag==='function')nameTag(0,-236,'WHISPERWYN',20,0,'small',[-9,-266,9,-266]);
 // red sleeves, gold cuffs, white gloves
 const arm=(x0,y0,x1,y1)=>{const A=cap(x0,y0,x1,y1,18,15);Fi(A,RJ,3.2);const d=Math.atan2(y1-y0,x1-x0);c.save();c.strokeStyle=G;c.lineWidth=4;c.beginPath();c.moveTo(x1-Math.cos(d)*10-Math.sin(d)*8,y1-Math.sin(d)*10+Math.cos(d)*8);c.lineTo(x1-Math.cos(d)*10+Math.sin(d)*8,y1-Math.sin(d)*10-Math.cos(d)*8);c.stroke();c.restore()};
 const fh=P.fh||[64,-214];arm(26,-252,fh[0],fh[1]);Fi(E(fh[0]+4,fh[1],9,8),GL,3);if(P.farHand)P.farHand(fh);else flashlight(fh[0]+10,fh[1]-2,P.la??-.25,P.beam??.5);
 // head: hair, face, Usher half-mask, red ribbons, tilted pillbox hat
 Fi(E(2,hy,56,54),'#16141e',3.6);faceB({hy,skin:'#f6eeea',iris:'#b8283c',lash:1,blush:0,tear:1,brow:P.brow,shout:P.shout,grin:P.grin,wink:P.wink,eyeShadow:P.eyeShadow});
 usherMask(hy,{open:P.maskOpen,crack:P.crack});
 const BG=PL([[34,hy-54],[-24,hy-54],[-52,hy-28],[-56,hy+40],[-44,hy+30],[-42,hy-6],[-30,hy+4],[-20,hy-18],[-14,hy-4],[-4,hy-20],[10,hy-26],[24,hy-34],[40,hy-26],[48,hy-10],[56,hy+20],[54,hy-26]]);Fi(BG,'#16141e',3.6);hatch(BG,[-56,hy-54,112,96],{a:.2,col:'170,170,230',gap:8,ang:2.2});
 [[-1],[1]].forEach(([k])=>{Fi(E(k*54+2,hy-30,10,16,k*.6),R,2.6);Fi(E(k*62+2,hy-16,9,14,k*1.1),R,2.6)});
 pillHat(12,hy-44);c.strokeStyle=INK;c.lineWidth=1.6;c.beginPath();c.moveTo(-16,hy-46);c.quadraticCurveTo(-40,hy+4,-30,hy+36);c.stroke();
 if(P.near)P.near(arm);else{
  // near hand raises the control bar; the strings hold a little velvet seat
  arm(-30,-252,-100,-292);Fi(E(-104,-298,8,8),GL,3);
  c.save();c.translate(-108,-312);c.rotate(.15);Fi(RR(-34,-5,68,10,3),'#7a1420',3);Fi(RR(-5,-26,10,48,3),'#7a1420',3);c.fillStyle=G;c.fillRect(-34,-2,68,3);c.restore();
  const PX=-150,PY=-150;c.strokeStyle='rgba(235,235,250,.75)';c.lineWidth=1.3;[[-141,-317,PX-14,PY-38],[-75,-307,PX+14,PY-38],[-104,-338,PX,PY-40]].forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke()});
  seatPuppet(PX,PY,1.1,.06)}
 c.restore()}

// ---- attack poses ----
function ticketBit(x,y,a,s=1){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);Fi(RR(-14,-8,28,16,2),'#efe6cf',2);c.fillStyle='#a01828';c.fillRect(-14,-8,6,16);c.fillStyle='#141216';c.beginPath();c.arc(6,0,3,0,7);c.fill();c.restore()}
Object.assign(ATKX,{
 // T1 Ticket Stub: snaps the strings like a blade, the hat tips, torn ticket stubs scatter
 us_ticket(){swoosh(20,-240,260,104,-.22,Math.PI*.95,Math.PI*2.8,48,{part:'back',tint:'#a01828'});
  battleWM_US({feet:[[-1,-40],[1,40]],lean:-.05,fh:[96,-300],brow:-2,beam:0,
   farHand(fh){c.save();c.translate(fh[0]+6,fh[1]-8);c.rotate(-.3);Fi(RR(-30,-5,60,10,3),'#7a1420',3);Fi(RR(-5,-22,10,42,3),'#7a1420',3);c.restore()},
   near(arm){arm(-30,-252,-98,-224);Fi(E(-102,-222,8,8),'#f6f4ee',3);ticketBit(-118,-236,-.4,1.3)}});
  swoosh(20,-240,260,104,-.22,Math.PI*.95,Math.PI*2.8,48,{part:'front',tint:'#a01828'});
  c.strokeStyle='rgba(240,240,255,.95)';c.lineWidth=2.2;[[110,-320,300,-150],[120,-316,330,-200],[104,-312,280,-110]].forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(a,b);c.quadraticCurveTo((a+d)/2+30,(b+e)/2-40,d,e);c.stroke()});
  [[250,-250,.4],[300,-190,-.6],[220,-170,1.1],[330,-260,-.2],[270,-120,.8]].forEach(([x,y,a])=>ticketBit(x,y,a,1.2));speedLines(-260,-120,[-300,-262,-226,-188])},
 // T2 House Lights: flashlight thrust forward, a blinding spotlight beam pins the target
 us_light(){c.save();const g=c.createLinearGradient(120,-250,520,-250);g.addColorStop(0,'rgba(255,248,210,.95)');g.addColorStop(1,'rgba(255,248,210,.15)');c.fillStyle=g;c.beginPath();c.moveTo(130,-262);c.lineTo(540,-380);c.lineTo(540,-110);c.lineTo(130,-238);c.closePath();c.fill();c.restore();
  battleWM_US({feet:[[-1,-44],[1,40]],lean:-.03,fh:[112,-252],brow:-2,maskOpen:1,beam:0,
   farHand(fh){flashlight(fh[0]+8,fh[1],0,0)},
   near(arm){arm(-30,-252,-80,-206);Fi(E(-82,-202,8,8),'#f6f4ee',3)}});
  c.save();c.strokeStyle='rgba(255,230,120,.9)';c.lineWidth=4;c.beginPath();c.ellipse(470,-250,40,90,0,0,7);c.stroke();c.lineWidth=2;c.beginPath();c.ellipse(470,-250,58,118,0,0,7);c.stroke();c.restore();burst(136,-250,30,'#fff','#ffe8a0',10)},
 // T3 Best Seat in the House: both hands haul the strings; a giant velvet seat slams down on the foe
 us_seat(){c.save();const g=c.createRadialGradient(330,-200,10,330,-200,300);g.addColorStop(0,'rgba(255,245,200,.35)');g.addColorStop(1,'rgba(255,245,200,0)');c.fillStyle=g;c.fillRect(0,-560,700,580);c.restore();
  battleWM_US({feet:[[-1,-30],[1,34]],lean:.05,fh:[70,-348],brow:-3,grin:1,crack:1,beam:0,
   farHand(fh){c.save();c.translate(fh[0]+4,fh[1]-10);c.rotate(.2);Fi(RR(-30,-5,60,10,3),'#7a1420',3);Fi(RR(-5,-22,10,42,3),'#7a1420',3);c.restore()},
   near(arm){arm(-30,-252,-40,-340);Fi(E(-40,-346,8,8),'#f6f4ee',3)}});
  c.strokeStyle='rgba(240,240,255,.9)';c.lineWidth=1.8;[[60,-364,250,-300],[96,-366,340,-300],[-40,-350,300,-310]].forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke()});
  velvetSeat(300,-150,1.9,.12);speedLines(250,440,[-470,-440,-410],.5);burst(300,-40,50,'#fff','#d8b048',12);dust(300,-10,1.4)},
 // DEF Please Remain Seated: sidestep with a bow, flashlight sweeping the aisle
 us_def(){battleWM_US({feet:[[-1,-48],[1,10]],lean:-.14,fh:[86,-196],la:.35,beam:.6,brow:-1,
   near(arm){arm(-30,-252,-62,-180);Fi(E(-62,-174,8,8),'#f6f4ee',3)}});
  c.strokeStyle='rgba(20,18,24,.5)';c.lineWidth=3;[[-130,-260],[-150,-210],[-130,-160]].forEach(([x,y])=>{c.beginPath();c.moveTo(x,y);c.lineTo(x-60,y);c.stroke()})}
});
