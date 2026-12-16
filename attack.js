// ===== Attack sprites: ink swoosh effects + per-character attack poses =====
// swoosh: thick tapered ink brush stroke along an ellipse. part: 'back' (top half, behind), 'front' (bottom half), 'all'
function swoosh(cx,cy,rx,ry,rot,a0,a1,W,{ink='14,12,16',tint=null,part='all',head=1}={}){
 const N=120,pts=[];
 for(let i=0;i<=N;i++){const u=i/N,a=a0+(a1-a0)*u;const x=Math.cos(a)*rx,y=Math.sin(a)*ry;
  const dx=-Math.sin(a)*rx,dy=Math.cos(a)*ry,l=Math.hypot(dx,dy);const nx=-dy/l,ny=dx/l;
  const w=W*Math.pow(Math.sin(Math.PI*Math.min(1,u*(head?1:1))),.55)*(.25+.75*u)*(u>.9&&head?1+(u-.9)*3:1);pts.push({x,y,nx,ny,w,u})}
 c.save();c.translate(cx,cy);c.rotate(rot);
 if(part!=='all'){c.beginPath();part==='back'?c.rect(-4000,-4000,8000,4000):c.rect(-4000,0,8000,4000);c.clip()}
 const poly=(k,off=0)=>{const p=new Path2D();pts.forEach((q,i)=>{const x=q.x+q.nx*(q.w*k+off),y=q.y+q.ny*(q.w*k+off);i?p.lineTo(x,y):p.moveTo(x,y)});
  for(let i=pts.length-1;i>=0;i--){const q=pts[i];p.lineTo(q.x-q.nx*(q.w*k-off),q.y-q.ny*(q.w*k-off))}p.closePath();return p};
 // soft motion blur halo
 c.filter='blur(6px)';c.fillStyle=`rgba(${ink},.35)`;c.fill(poly(.62));c.filter='none';
 c.fillStyle=`rgba(${ink},.96)`;c.fill(poly(.5));
 if(tint){c.save();c.clip(poly(.5));c.fillStyle=tint;c.globalAlpha=.55;c.fill(poly(.2,0));c.restore()}
 // striations
 c.save();c.clip(poly(.5));for(let s=-4;s<=4;s++){c.strokeStyle=`rgba(255,255,255,${.06+.05*((s+9)%3)})`;c.lineWidth=1.4;c.beginPath();pts.forEach((q,i)=>{const x=q.x+q.nx*q.w*.11*s,y=q.y+q.ny*q.w*.11*s;i?c.lineTo(x,y):c.moveTo(x,y)});c.stroke()}
 c.strokeStyle='rgba(255,255,255,.28)';c.lineWidth=2.4;c.beginPath();pts.forEach((q,i)=>{if(q.u<.35)return;const x=q.x+q.nx*q.w*.28,y=q.y+q.ny*q.w*.28;q.u<.36?c.moveTo(x,y):c.lineTo(x,y)});c.stroke();c.restore();
 // trailing streaks off the tail
 c.strokeStyle=`rgba(${ink},.55)`;for(let k=0;k<5;k++){c.lineWidth=1.6+k%2;c.beginPath();const off=(k-2)*9;pts.slice(0,30).forEach((q,i)=>{const x=q.x*(1+.06*k)+q.nx*off,y=q.y*(1+.06*k)+q.ny*off;i?c.lineTo(x,y):c.moveTo(x,y)});c.stroke()}
 c.restore()}
// jagged impact burst
function burst(x,y,r,col='#fff',core='#ffd860',spikes=12,rot=0){c.save();c.translate(x,y);c.rotate(rot);
 const P=new Path2D();for(let i=0;i<spikes*2;i++){const a=i/(spikes*2)*6.283,rr=i%2?r*.42:r*(.8+.2*((i*7)%3)/2);P.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}P.closePath();
 Fi(P,col,3.4);const Q=new Path2D();for(let i=0;i<spikes*2;i++){const a=i/(spikes*2)*6.283+.1,rr=i%2?r*.22:r*.5;Q.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}Q.closePath();c.fillStyle=core;c.fill(Q);
 c.strokeStyle=INK;c.lineWidth=2.4;for(let i=0;i<10;i++){const a=i/10*6.283+.3;c.beginPath();c.moveTo(Math.cos(a)*r*1.1,Math.sin(a)*r*1.1);c.lineTo(Math.cos(a)*r*1.45,Math.sin(a)*r*1.45);c.stroke()}c.restore()}
function speedLines(x0,x1,ys,a=.45){c.strokeStyle=`rgba(20,18,24,${a})`;ys.forEach((y,i)=>{c.lineWidth=1.4+(i%3);c.beginPath();c.moveTo(x0+(i*37)%60,y);c.lineTo(x1-(i*53)%90,y);c.stroke()})}
function shards(x,y,n,spread,col='#6a5a50'){let s=7;const r=()=>((s=s*16807%2147483647)/2147483647);for(let i=0;i<n;i++){const a=-Math.PI*r(),d=spread*(.3+r()*.7);const px=x+Math.cos(a)*d,py=y+Math.sin(a)*d*.7;c.save();c.translate(px,py);c.rotate(r()*6);Fi(PL([[-7,-4],[6,-6],[8,4],[-4,6]]),col,2);c.restore()}}

// ---------------- poses ----------------
const ATK={
 // BALDRIC — SLASH: full horizontal sweep of the poleaxe, follow-through forward
 bd_slash(){
  swoosh(40,-232,300,96,-.12,Math.PI*1.05,Math.PI*2.9,74,{part:'back',tint:'#3a9ab8'});
  battleBD({legs:[[-24,-150,-70,-90,-104,-14],[24,-150,74,-98,96,-14]],lean:.07,ne:[-48,-206],nh:[2,-206],fe:[76,-236],fh:[58,-222],farFront:1,brow:-3,shout:1});
  swoosh(40,-232,300,96,-.12,Math.PI*1.05,Math.PI*2.9,74,{part:'front',tint:'#3a9ab8'});
  speedLines(-280,-120,[-300,-262,-228,-190,-150]);
 },
 // BALDRIC — BLUNT: shoulder-in haft ram (Rampart Slam)
 bd_blunt(){
  speedLines(-300,-90,[-320,-280,-240,-200,-160,-120,-80],.5);
  battleBD({legs:[[-24,-150,-74,-84,-118,-14],[24,-150,82,-100,100,-14]],lean:.16,ne:[-34,-198],nh:[34,-176],fe:[96,-262],fh:[82,-232],farFront:1,brow:-4,shout:1});
  c.save();c.translate(0,-150);c.rotate(.16);c.translate(0,150);
  [0,1,2].forEach(i=>{c.strokeStyle=`rgba(20,18,24,${.8-i*.22})`;c.lineWidth=7-i*2;c.beginPath();c.ellipse(150+i*34,-206,26+i*16,74+i*30,0,-1.2,1.2);c.stroke()});
  burst(116,-206,54,'#fff','#ffd860',11);c.restore();
  shards(200,-60,10,90,'#5a6a7a');
 },
 // PATCHESON — SLASH: winged scepter swept across, other arm flung up with a flourish
 ps_slash(){
  swoosh(60,-250,290,100,-.18,Math.PI*1.0,Math.PI*2.85,68,{part:'back',tint:'#8c1a2c'});
  battlePS({legs:[[-14,-168,-46,-100,-72,-22],[14,-168,54,-110,76,-22]],lean:.05,flare:40,ne:[4,-228],nh:[54,-238],wa:-.12,fe:[78,-290],fh:[96,-330],brow:-2,grin:1});
  swoosh(60,-250,290,100,-.18,Math.PI*1.0,Math.PI*2.85,68,{part:'front',tint:'#8c1a2c'});
  c.fillStyle='#f0c040';[[-150,-330],[-120,-380],[230,-360],[260,-300]].forEach(([x,y])=>{c.beginPath();for(let j=0;j<10;j++){const a=j/10*6.283-1.571,r=j%2?4:10;c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}c.fill()});
 },
 // PATCHESON — BLUNT: two-handed downward bonk with the scepter head
 ps_blunt(){
  swoosh(70,-300,150,230,.35,Math.PI*1.1,Math.PI*2.25,64,{part:'all',tint:'#e0b040'});
  battlePS({legs:[[-14,-168,-40,-98,-66,-22],[14,-168,50,-106,70,-22]],lean:.12,flare:30,ne:[16,-240],nh:[68,-250],wa:.92,fe:[104,-246],fh:[96,-214],farFront:1,brow:-3,shout:1});
  burst(184,-96,58,'#fff','#ffd860',10,.3);shards(190,-40,12,110,'#4a3a30');
  c.strokeStyle=INK;c.lineWidth=4;[[150,-30,110,-6],[200,-24,250,-4],[176,-20,180,6]].forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke()});
 },
 // PATCHESON — PROJECTILE: aims the scepter like a rifle, winks, the eye charges a bolt
 ps_proj(){
  c.save();c.setLineDash([10,10]);c.strokeStyle='rgba(58,160,232,.7)';c.lineWidth=3;c.beginPath();c.moveTo(250,-230);c.lineTo(520,-232);c.stroke();c.restore();
  c.save();c.strokeStyle='rgba(58,160,232,.9)';c.lineWidth=3;c.beginPath();c.arc(500,-232,22,0,7);c.stroke();[[0,1],[1,0]].forEach(([a,b])=>{c.beginPath();c.moveTo(500-34*a,-232-34*b);c.lineTo(500-12*a,-232-12*b);c.moveTo(500+34*a,-232+34*b);c.lineTo(500+12*a,-232+12*b);c.stroke()});c.restore();
  battlePS({legs:[[-14,-168,-44,-96,-70,-22],[14,-168,40,-104,58,-22]],lean:.03,flare:14,ne:[-4,-214],nh:[42,-232],wa:-.02,fe:[96,-244],fh:[100,-230],farFront:1,wink:1,brow:-2,
   eyeGlow(){c.save();const g=c.createRadialGradient(190,0,4,190,0,70);g.addColorStop(0,'rgba(220,245,255,.95)');g.addColorStop(.35,'rgba(58,160,232,.6)');g.addColorStop(1,'rgba(58,160,232,0)');c.fillStyle=g;c.beginPath();c.arc(190,0,70,0,7);c.fill();
    c.strokeStyle='rgba(200,240,255,.9)';c.lineWidth=2;for(let i=0;i<8;i++){const a=i/8*6.283;c.beginPath();c.moveTo(190+Math.cos(a)*26,Math.sin(a)*26);c.lineTo(190+Math.cos(a)*44,Math.sin(a)*44);c.stroke()}c.restore()}});
 },
 // WHISPERWYN — SLASH: wire whipped back in a cutting arc; the puppet knight lunges forward on her strings
 wm_slash(){
  swoosh(20,-230,250,110,-.25,Math.PI*.95,Math.PI*2.8,50,{part:'back',tint:'#c41e3a'});
  battleWM({feet:[[-1,-40],[1,40]],lean:-.04,fh:[78,-318],brow:-2,
   farHand(fh){Fi(E(fh[0]+3,fh[1]-5,8,8),'#f6eeea',3);c.save();c.translate(fh[0]+4,fh[1]-14);c.rotate(-.25);Fi(RR(-30,-5,60,10,3),'#8a5a32',3);Fi(RR(-5,-22,10,42,3),'#8a5a32',3);c.restore()},
   near(arm){arm(-30,-250,-96,-222);Fi(E(-100,-220,8,8),'#f6eeea',3);
    c.strokeStyle='rgba(235,235,250,.95)';c.lineWidth=2.4;c.beginPath();c.moveTo(-100,-220);c.bezierCurveTo(-190,-200,-200,-300,-120,-330);c.stroke();c.strokeStyle='#c41e3a';c.lineWidth=1.2;c.stroke()}});
  swoosh(20,-230,250,110,-.25,Math.PI*.95,Math.PI*2.8,50,{part:'front',tint:'#c41e3a'});
  swoosh(250,-150,90,40,-.9,Math.PI*1.1,Math.PI*1.95,22,{tint:'#c41e3a'});
  // strings from the control bar (held up-right) down to the puppet in front
  const PX=170,PY=-150;c.strokeStyle='rgba(235,235,250,.8)';c.lineWidth=1.3;[[58,-346,PX-18,PY-62],[112,-360,PX+20,PY-56],[86,-352,PX,PY-92]].forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke()});
  c.save();c.translate(PX,PY);c.rotate(.12);c.scale(1.6,1.6);
  Fi(cap(-8,-4,-22,18,8),'#8a6a4a');Fi(cap(8,-4,18,20,8),'#8a6a4a');Fi(RR(-12,-34,24,30,6),'#5a6a8a',2.6);Fi(E(0,-48,14,14),'#c8a070',2.6);c.fillStyle=INK;c.fillRect(-2,-50,3,3);c.fillRect(6,-50,3,3);
  Fi(cap(10,-28,28,-30,7),'#8a6a4a');c.save();c.translate(30,-30);c.rotate(-.9);Fi(RR(-2,-50,5,52,2),'#c8ccd4',2);c.restore();c.restore();
 },
 // WHISPERWYN — PROJECTILE: draws a thread like a bowstring, needle nocked, one eye closed to aim
 wm_proj(){
  c.save();c.setLineDash([6,10]);c.strokeStyle='rgba(196,30,58,.7)';c.lineWidth=2.4;c.beginPath();c.moveTo(180,-252);c.lineTo(480,-250);c.stroke();c.restore();
  battleWM({feet:[[-1,-44],[1,40]],lean:-.03,fh:[104,-252],wink:1,brow:-2,
   farHand(fh){Fi(E(fh[0]+6,fh[1],9,8),'#f6eeea',3);[-10,0,10].forEach((d,i)=>{const x0=fh[0]-2,y0=fh[1]+d*.3,x1=fh[0]+64+i*4,y1=fh[1]+d*1.4;c.strokeStyle=INK;c.lineWidth=5;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();c.strokeStyle='#dfe4ec';c.lineWidth=2.6;c.stroke();c.fillStyle='#c41e3a';c.beginPath();c.arc(x0+3,y0,2.4,0,7);c.fill()})},
   near(arm){arm(-30,-252,-88,-272);arm(-88,-272,-50,-240);c.fillStyle='#f2f0ec';c.beginPath();c.arc(-88,-272,7,0,7);c.fill();Fi(E(-46,-238,8,8),'#f6eeea',3);
    c.strokeStyle='rgba(240,240,255,.95)';c.lineWidth=1.8;c.beginPath();c.moveTo(-46,-238);c.lineTo(110,-250);c.stroke();c.strokeStyle='#c41e3a';c.lineWidth=.8;c.stroke();
    c.save();c.translate(-60,-226);c.rotate(.3);Fi(E(0,0,11,8),'#e8e0d0',2.4);c.strokeStyle='#c41e3a';c.lineWidth=2;for(let i=-6;i<=6;i+=3){c.beginPath();c.moveTo(i,-7);c.lineTo(i,7);c.stroke()}c.restore()}});
  c.save();c.strokeStyle='rgba(196,30,58,.9)';c.lineWidth=3;c.beginPath();c.arc(460,-250,22,0,7);c.stroke();c.beginPath();c.moveTo(460,-282);c.lineTo(460,-264);c.moveTo(460,-236);c.lineTo(460,-218);c.moveTo(428,-250);c.lineTo(446,-250);c.moveTo(474,-250);c.lineTo(492,-250);c.stroke();c.restore();
 },
};
// ---------------- wind-up frames (frame 1: bersiap) ----------------
function glint(x,y,r=12){c.save();c.fillStyle='#fff';c.strokeStyle=INK;c.lineWidth=1.6;c.beginPath();for(let j=0;j<8;j++){const a=j/8*6.283,rr=j%2?r*.22:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}c.closePath();c.fill();c.stroke();c.restore()}
function tension(x,y,dir=1,n=4,len=30){c.strokeStyle='rgba(20,18,24,.7)';c.lineWidth=2.4;for(let i=0;i<n;i++){const a=-1.2+i*.8/(n-1)*dir+(dir<0?Math.PI:0);c.beginPath();c.moveTo(x+Math.cos(a)*18,y+Math.sin(a)*18);c.lineTo(x+Math.cos(a)*(18+len),y+Math.sin(a)*(18+len));c.stroke()}}
function dust(x,y,s=1){c.fillStyle='rgba(120,110,100,.35)';[[0,0,26],[-24,4,18],[22,6,16],[-40,8,10]].forEach(([dx,dy,r])=>{c.beginPath();c.ellipse(x+dx*s,y+dy,r*s,r*.45*s,0,0,7);c.fill()})}
Object.assign(ATK,{
 bd_slash_w(){dust(-60,-10);
  battleBD({legs:[[-24,-150,-62,-82,-86,-14],[24,-150,56,-88,72,-14]],lean:-.08,ne:[-44,-204],nh:[22,-212],fe:[44,-286],fh:[-26,-252],farFront:1,brow:-4});
  glint(-160,-330,16);tension(-120,-300,-1)},
 bd_blunt_w(){dust(-90,-10,1.2);
  battleBD({legs:[[-24,-150,-64,-78,-94,-14],[24,-150,48,-86,58,-14]],lean:-.05,ne:[-40,-200],nh:[10,-166],fe:[78,-246],fh:[46,-230],farFront:1,brow:-4});
  tension(-40,-120,-1,3,24)},
 ps_slash_w(){
  battlePS({legs:[[-14,-168,-36,-98,-56,-22],[14,-168,34,-104,46,-22]],lean:-.05,flare:-24,ne:[-58,-226],nh:[-72,-202],wa:3.35,grin:1,brow:-2});
  glint(-240,-170,14);tension(-200,-200,-1)},
 ps_blunt_w(){
  battlePS({legs:[[-14,-168,-30,-98,-44,-22],[14,-168,28,-104,40,-22]],lean:-.08,flare:-10,ne:[-74,-318],nh:[-66,-398],wa:-2.45,grin:1,brow:-3});
  glint(-230,-510,16);tension(-190,-470,-1)},
 ps_proj_w(){
  battlePS({legs:[[-14,-168,-36,-96,-58,-22],[14,-168,32,-104,46,-22]],lean:-.02,ne:[-8,-218],nh:[22,-232],wa:-.5,fe:[80,-280],fh:[62,-254],farFront:1,brow:-1,
   eyeGlow(){c.save();const g=c.createRadialGradient(190,0,2,190,0,34);g.addColorStop(0,'rgba(220,245,255,.9)');g.addColorStop(1,'rgba(58,160,232,0)');c.fillStyle=g;c.beginPath();c.arc(190,0,34,0,7);c.fill();
    c.fillStyle='rgba(140,210,255,.9)';[[150,-40],[230,-30],[160,40],[240,30],[200,-56]].forEach(([x,y])=>{c.beginPath();c.arc(x,y,3,0,7);c.fill()});c.restore()}})},
 wm_slash_w(){
  const PX=130,PY=-110;
  battleWM({feet:[[-1,-30],[1,30]],lean:-.06,fh:[74,-238],brow:-2,
   farHand(fh){Fi(E(fh[0]+5,fh[1],8,8),'#f6eeea',3);c.save();c.translate(fh[0]+8,fh[1]-8);c.rotate(.1);Fi(RR(-30,-5,60,10,3),'#8a5a32',3);Fi(RR(-5,-22,10,42,3),'#8a5a32',3);c.restore();
    c.strokeStyle='rgba(235,235,250,.8)';c.lineWidth=1.3;[[52,-240,PX-16,PY-60],[110,-246,PX+16,PY-56],[82,-266,PX,PY-90]].forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke()})},
   near(arm){arm(-30,-250,-96,-330);Fi(E(-100,-336,8,8),'#f6eeea',3);
    c.strokeStyle='rgba(235,235,250,.95)';c.lineWidth=2.2;c.beginPath();c.moveTo(-100,-336);c.bezierCurveTo(-170,-380,-200,-300,-150,-280);c.bezierCurveTo(-110,-262,-130,-340,-100,-336);c.stroke();c.strokeStyle='#c41e3a';c.lineWidth=1;c.stroke()}});
  // puppet crouched, sword drawn back
  c.save();c.translate(PX,PY+10);c.scale(1.6,1.6);
  Fi(cap(-8,-4,-18,14,8),'#8a6a4a');Fi(cap(8,-4,16,14,8),'#8a6a4a');Fi(RR(-12,-30,24,28,6),'#5a6a8a',2.6);Fi(E(0,-44,14,14),'#c8a070',2.6);c.fillStyle=INK;c.fillRect(-2,-46,3,3);c.fillRect(6,-46,3,3);
  Fi(cap(-10,-24,-22,-16,7),'#8a6a4a');c.save();c.translate(-24,-16);c.rotate(-2.3);Fi(RR(-2,-50,5,52,2),'#c8ccd4',2);c.restore();c.restore();
  tension(-120,-300,-1);glint(-160,-280,12)},
 wm_proj_w(){
  battleWM({feet:[[-1,-30],[1,30]],lean:-.02,fh:[66,-214],brow:-1,
   farHand(fh){c.save();c.translate(fh[0]+8,fh[1]);c.rotate(.3);Fi(RR(-10,-12,20,24,4),'#e8e0d0',2.4);c.strokeStyle='#c41e3a';c.lineWidth=2;for(let i=-8;i<=8;i+=4){c.beginPath();c.moveTo(-10,i);c.lineTo(10,i);c.stroke()}c.restore();Fi(E(fh[0]+4,fh[1]+4,8,8),'#f6eeea',3)},
   near(arm){arm(-30,-250,-86,-300);Fi(E(-90,-304,8,8),'#f6eeea',3);
    [-.5,-.2,.1].forEach((a,i)=>{const x0=-92,y0=-308,x1=x0+Math.cos(-1.57+a)*60,y1=y0+Math.sin(-1.57+a)*60;c.strokeStyle=INK;c.lineWidth=5;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();c.strokeStyle='#dfe4ec';c.lineWidth=2.6;c.stroke()});
    c.strokeStyle='rgba(240,240,255,.9)';c.lineWidth=1.6;c.beginPath();c.moveTo(-92,-306);c.quadraticCurveTo(-20,-190,74,-214);c.stroke();c.strokeStyle='#c41e3a';c.lineWidth=.8;c.stroke()}});
  [[-120,-380],[-70,-390]].forEach(([x,y])=>glint(x,y,10))},
});
// ---------------- defense + buff ----------------
function ward(x,y,r,col,ang=0){c.save();c.translate(x,y);c.rotate(ang);
 const g=c.createRadialGradient(-r*.6,0,4,0,0,r);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.7,col.replace('A','.18'));g.addColorStop(1,col.replace('A','.5'));
 c.fillStyle=g;c.beginPath();c.ellipse(0,0,r*.38,r,0,-Math.PI/2,Math.PI/2);c.fill();
 c.strokeStyle=col.replace('A','.95');c.lineWidth=4;c.beginPath();c.ellipse(0,0,r*.38,r,0,-Math.PI/2,Math.PI/2);c.stroke();
 c.strokeStyle=col.replace('A','.45');c.lineWidth=1.6;for(let i=-3;i<=3;i++){c.beginPath();c.ellipse(0,0,r*.38*Math.cos(i*.3)*.9,r*.92,0,-Math.PI/2,Math.PI/2);c.stroke()}
 c.restore()}
function aura(x,y,col,h=360){c.save();const g=c.createLinearGradient(0,y,0,y-h);g.addColorStop(0,col.replace('A','.45'));g.addColorStop(1,col.replace('A','0'));c.fillStyle=g;c.beginPath();c.ellipse(x,y-h/2,110,h/2,0,0,7);c.fill();
 c.strokeStyle=col.replace('A','.9');c.lineWidth=4;c.beginPath();c.ellipse(x,y-4,100,20,0,0,7);c.stroke();
 [[-80,-120],[70,-200],[-50,-300],[90,-90],[20,-360]].forEach(([dx,dy],i)=>{const ax=x+dx,ay=y+dy;c.fillStyle=col.replace('A','.9');c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.moveTo(ax,ay-16);c.lineTo(ax+11,ay);c.lineTo(ax+4,ay);c.lineTo(ax+4,ay+14);c.lineTo(ax-4,ay+14);c.lineTo(ax-4,ay);c.lineTo(ax-11,ay);c.closePath();c.fill();c.stroke()});
 c.restore()}
function sparkles(pts,col='#fff',r=10){pts.forEach(([x,y],i)=>glint(x,y,r*(.7+(i%3)*.2)))}
Object.assign(ATK,{
 bd_def(){
  battleBD({legs:[[-24,-150,-60,-86,-90,-14],[24,-150,52,-92,70,-14]],lean:-.04,ne:[-30,-206],nh:[34,-184],fe:[82,-258],fh:[60,-280],farFront:1,brow:-4});
  ward(150,-240,190,'rgba(90,200,240,A)');burst(160,-250,30,'#fff','#bfeaf6',9);speedLines(240,420,[-320,-280,-200,-150],.35)},
 bd_buff(){aura(0,-6,'rgba(240,170,60,A)',420);
  battleBD({legs:[[-24,-150,-50,-84,-62,-14],[24,-150,46,-86,58,-14]],ne:[-48,-206],nh:[76,-196],wa:-1.57,fe:[86,-300],fh:[74,-352],shout:1,brow:-3});
  Fi(E(74,-356,17,15),'#2a5a70',3);sparkles([[-130,-380],[130,-420],[150,-260]],'#fff',14)},
 ps_def(){
  battlePS({legs:[[-14,-168,-40,-98,-62,-22],[14,-168,30,-104,42,-22]],lean:-.04,flare:-16,ne:[8,-222],nh:[48,-214],wa:-1.45,fe:[96,-262],fh:[112,-250],farFront:1,brow:-2,
   eyeGlow(){c.save();const g=c.createRadialGradient(190,0,2,190,0,50);g.addColorStop(0,'rgba(255,240,180,.95)');g.addColorStop(1,'rgba(240,190,60,0)');c.fillStyle=g;c.beginPath();c.arc(190,0,50,0,7);c.fill();c.restore()}});
  ward(170,-250,200,'rgba(240,190,60,A)')},
 ps_buff(){aura(0,-10,'rgba(120,220,200,A)',440);
  battlePS({legs:[[-14,-168,-30,-98,-44,-22],[14,-168,28,-104,40,-22]],flare:-20,ne:[-56,-320],nh:[-40,-398],wa:-1.75,fe:[70,-300],fh:[104,-332],grin:1,brow:-2,
   eyeGlow(){c.save();c.strokeStyle='rgba(255,240,170,.9)';c.lineWidth=3;for(let i=0;i<12;i++){const a=i/12*6.283;c.beginPath();c.moveTo(190+Math.cos(a)*24,Math.sin(a)*24);c.lineTo(190+Math.cos(a)*70,Math.sin(a)*70);c.stroke()}const g=c.createRadialGradient(190,0,2,190,0,60);g.addColorStop(0,'rgba(255,255,220,.95)');g.addColorStop(1,'rgba(255,240,170,0)');c.fillStyle=g;c.beginPath();c.arc(190,0,60,0,7);c.fill();c.restore()}});
  c.fillStyle='#f0c040';[[-150,-420],[150,-450],[-170,-250],[170,-230],[0,-520]].forEach(([x,y])=>{c.beginPath();for(let j=0;j<10;j++){const a=j/10*6.283-1.571,r=j%2?5:13;c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}c.fill()})},
 wm_def(){
  battleWM({feet:[[-1,-30],[1,26]],lean:-.04,fh:[92,-262],brow:-2,
   farHand(fh){Fi(E(fh[0]+6,fh[1],9,9),'#f6eeea',3)},
   near(arm){arm(-30,-250,14,-226);Fi(E(18,-224,8,8),'#f6eeea',3)}});
  // woven thread web shield
  c.save();c.translate(150,-250);c.scale(1.25,1.15);c.shadowColor='rgba(60,60,120,.6)';c.shadowBlur=3;c.strokeStyle='rgba(250,250,255,1)';c.lineWidth=2.8;
  for(let i=0;i<10;i++){const a=-Math.PI/2+i/9*Math.PI;c.beginPath();c.moveTo(-50,0);c.lineTo(Math.cos(a)*60,Math.sin(a)*170);c.stroke()}
  [.35,.6,.85,1].forEach(f=>{c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i/9*Math.PI,x=-50+(Math.cos(a)*60+50)*f,y=Math.sin(a)*170*f;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()});
  c.strokeStyle='rgba(196,30,58,.9)';c.lineWidth=1.6;c.stroke();c.restore();
  c.strokeStyle='rgba(235,235,250,.7)';c.lineWidth=1.3;c.beginPath();c.moveTo(96,-262);c.lineTo(100,-250);c.stroke();burst(196,-290,24,'#fff','#f0c8d0',8)},
 wm_buff(){
  battleWM({feet:[[-1,-26],[1,26]],fh:[70,-220],blush:1,brow:0,
   near(arm){arm(-30,-250,-110,-300);Fi(E(-114,-304,8,8),'#f6eeea',3);
    c.save();c.translate(-118,-318);c.rotate(-.2);Fi(RR(-34,-5,68,10,3),'#8a5a32',3);Fi(RR(-5,-26,10,48,3),'#8a5a32',3);c.restore()}});
  // glowing strings stretching back toward the allies behind her
  c.save();c.shadowColor='#ffd860';c.shadowBlur=10;[[-150,-330,-420,-380],[-90,-338,-420,-250],[-118,-344,-420,-130],[-140,-306,-420,-310]].forEach(([a,b,d,e],i)=>{c.strokeStyle=i%2?'rgba(255,220,120,.95)':'rgba(240,240,255,.95)';c.lineWidth=2.4;c.beginPath();c.moveTo(a,b);c.quadraticCurveTo((a+d)/2,b-40,d,e);c.stroke()});c.restore();
  sparkles([[-300,-400],[-360,-220],[-250,-160],[-200,-420]],'#fff',12);
  c.fillStyle='rgba(255,140,160,.9)';[[-280,-330],[-340,-150]].forEach(([x,y])=>{c.beginPath();c.moveTo(x,y+8);c.bezierCurveTo(x-14,y-4,x-6,y-16,x,y-6);c.bezierCurveTo(x+6,y-16,x+14,y-4,x,y+8);c.fill()})},
});
