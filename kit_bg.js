const BGK=(function(){
// ===== Chapter 1 dialogue backgrounds (1280×720) =====
const BW=1280,BH=720;
let SEED=1;const rnd=()=>((SEED=SEED*16807%2147483647)/2147483647);const rr=(a,b)=>a+rnd()*(b-a);
function lg(y0,y1,stops){const g=c.createLinearGradient(0,y0,0,y1);stops.forEach(([o,col])=>g.addColorStop(o,col));return g}
function rg(x,y,r0,r1,stops){const g=c.createRadialGradient(x,y,r0,x,y,r1);stops.forEach(([o,col])=>g.addColorStop(o,col));return g}
function glowAt(x,y,r,col,a=.6){c.fillStyle=rg(x,y,0,r,[[0,`rgba(${col},${a})`],[1,`rgba(${col},0)`]]);c.fillRect(x-r,y-r,2*r,2*r)}
function vignette(a=.55){c.fillStyle=rg(BW/2,BH/2,BH*.35,BW*.75,[[0,'rgba(0,0,0,0)'],[1,`rgba(0,0,0,${a})`]]);c.fillRect(0,0,BW,BH)}
function grainBG(n=6000,a=.05){for(let i=0;i<n;i++){c.fillStyle=`rgba(${rnd()<.5?'255,255,255':'0,0,0'},${a})`;c.fillRect(rnd()*BW,rnd()*BH,1.5,1.5)}}
function stars(n,y1){for(let i=0;i<n;i++){c.fillStyle=`rgba(255,240,220,${rr(.2,.8)})`;c.fillRect(rnd()*BW,rnd()*y1,rr(1,2.2),rr(1,2.2))}}
function rain(n,col='rgba(200,220,255,.25)',len=28,ang=.18){c.strokeStyle=col;c.lineWidth=1.3;for(let i=0;i<n;i++){const x=rnd()*BW*1.2-100,y=rnd()*BH;c.beginPath();c.moveTo(x,y);c.lineTo(x+len*ang,y+len);c.stroke()}}
function fog(y,h,col,a){c.fillStyle=lg(y-h,y+h,[[0,`rgba(${col},0)`],[.5,`rgba(${col},${a})`],[1,`rgba(${col},0)`]]);c.fillRect(0,y-h,BW,2*h)}
function borderWall(x0,x1,y,h,col='210,230,255',a=.55){// pale wall of light on the horizon
 c.save();for(let i=0;i<5;i++){c.fillStyle=lg(y-h,y,[[0,`rgba(${col},0)`],[.7,`rgba(${col},${a*.25})`],[1,`rgba(${col},${a})`]]);c.fillRect(x0,y-h*(1-i*.12),x1-x0,h*(1-i*.12))}
 c.strokeStyle=`rgba(${col},.25)`;c.lineWidth=1;for(let x=x0;x<x1;x+=18){c.beginPath();c.moveTo(x,y);c.lineTo(x+rr(-4,4),y-h*rr(.4,1));c.stroke()}c.restore()}
function rowHouses(y,hmin,hmax,wmin,wmax,col,winCol,winP=.3,roof=1){let x=-20;while(x<BW+20){const w=rr(wmin,wmax),h=rr(hmin,hmax);c.fillStyle=col;c.fillRect(x,y-h,w,h);
  if(roof&&rnd()<.7){c.beginPath();c.moveTo(x-6,y-h);c.lineTo(x+w/2,y-h-rr(16,46));c.lineTo(x+w+6,y-h);c.fill()}
  if(rnd()<.25){c.fillRect(x+w*.7,y-h-rr(20,40),8,30)}
  if(winCol)for(let wy=y-h+14;wy<y-16;wy+=24)for(let wx=x+8;wx<x+w-12;wx+=18)if(rnd()<winP){c.fillStyle=winCol;c.fillRect(wx,wy,8,11);c.fillStyle=col}
  x+=w+rr(0,6)}}
function cables(n,y0,y1,col='rgba(20,12,10,.9)'){c.strokeStyle=col;for(let i=0;i<n;i++){const ya=rr(y0,y1),yb=rr(y0,y1);c.lineWidth=rr(1,3);c.beginPath();c.moveTo(-10,ya);c.quadraticCurveTo(BW/2+rr(-200,200),Math.max(ya,yb)+rr(30,90),BW+10,yb);c.stroke()}}
function stringLamp(x,y,h,col='255,190,110',on=1){c.fillStyle='#120908';c.fillRect(x-4,y-h,8,h);c.fillRect(x-4,y-h,26,6);c.fillRect(x+16,y-h,4,14);
 if(on){glowAt(x+18,y-h+26,90,col,.55);c.fillStyle=`rgb(${col})`}else c.fillStyle='#2a2420';c.beginPath();c.ellipse(x+18,y-h+24,9,12,0,0,7);c.fill();c.strokeStyle='#120908';c.lineWidth=3;c.stroke()}
function jar(x,y,s,col,label,lit=1){c.save();c.translate(x,y);c.scale(s,s);
 if(lit)glowAt(0,-22,46,col,.45);c.fillStyle=lit?`rgba(${col},.55)`:'rgba(120,130,140,.18)';c.strokeStyle='rgba(230,240,255,.7)';c.lineWidth=2;
 c.beginPath();c.moveTo(-14,-40);c.lineTo(14,-40);c.quadraticCurveTo(20,-36,20,-26);c.lineTo(20,-4);c.quadraticCurveTo(20,0,14,0);c.lineTo(-14,0);c.quadraticCurveTo(-20,0,-20,-4);c.lineTo(-20,-26);c.quadraticCurveTo(-20,-36,-14,-40);c.fill();c.stroke();
 c.fillStyle='#3a2418';c.fillRect(-12,-48,24,9);c.fillStyle='rgba(255,255,255,.5)';c.fillRect(-14,-34,3,22);
 if(lit){c.fillStyle=`rgba(255,255,255,.8)`;c.beginPath();c.arc(rr(-6,6),-20,4,0,7);c.fill()}
 if(label){c.fillStyle='#e8dcc0';c.fillRect(-12,-16,24,9)}c.restore()}
function water(y,col0,col1,refl){c.fillStyle=lg(y,BH,[[0,col0],[1,col1]]);c.fillRect(0,y,BW,BH-y);
 c.strokeStyle='rgba(255,255,255,.06)';c.lineWidth=2;for(let i=0;i<70;i++){const yy=rr(y+4,BH),x=rr(0,BW),w=rr(20,90);c.beginPath();c.moveTo(x,yy);c.lineTo(x+w,yy);c.stroke()}
 if(refl)refl.forEach(([x,col])=>{for(let k=0;k<14;k++){c.fillStyle=`rgba(${col},${.35-k*.02})`;c.fillRect(x-rr(6,22),y+6+k*12,rr(12,44),3)}})}
function plank(x,y,w,h,c1,c2){c.fillStyle=lg(y,y+h,[[0,c1],[1,c2]]);c.fillRect(x,y,w,h);c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=2;for(let px=x;px<x+w;px+=rr(36,60)){c.beginPath();c.moveTo(px,y);c.lineTo(px,y+h);c.stroke()}
 c.strokeStyle='rgba(255,220,170,.05)';for(let i=0;i<40;i++){const px=rr(x,x+w),py=rr(y,y+h);c.beginPath();c.moveTo(px,py);c.lineTo(px+rr(-4,4),py+rr(20,60));c.stroke()}}
function quilt(x,y,w,h,cols){const s=60;for(let py=y;py<y+h;py+=s)for(let px=x;px<x+w;px+=s){c.fillStyle=cols[Math.floor(rnd()*cols.length)];c.fillRect(px,py,s,s);c.save();c.setLineDash([6,5]);c.strokeStyle='rgba(30,18,10,.5)';c.lineWidth=1.5;c.strokeRect(px+4,py+4,s-8,s-8);c.restore()}}
// ---------- outside views (drawn inside the windshield region) ----------
const OUT={
 dusk(){c.fillStyle=lg(0,250,[[0,'#3a1c3a'],[.55,'#c8603a'],[1,'#f0a868']]);c.fillRect(0,0,BW,BH);borderWall(0,BW,240,120,'230,240,255',.35);glowAt(800,230,160,'255,200,140',.4);
  c.fillStyle='#3a1c12';c.fillRect(0,240,BW,BH);c.fillStyle='#1c0c06';c.beginPath();c.moveTo(600,240);c.lineTo(680,240);c.lineTo(900,BH);c.lineTo(380,BH);c.closePath();c.fill();c.strokeStyle='#c8963a';c.lineWidth=2;[[620,460],[660,820]].forEach(([a,b])=>{c.beginPath();c.moveTo(a,240);c.lineTo(b,BH);c.stroke()});
  for(let i=0;i<9;i++){const t=i/8,y=240+t*t*100;c.fillStyle='#4a2a18';c.fillRect(640-(40+t*t*220),y,2*(40+t*t*220),2+t*4)}
  for(let i=0;i<6;i++){const x=rr(300,1000);c.strokeStyle='#1a0c06';c.lineWidth=2;c.beginPath();c.moveTo(x,250+rr(0,40));c.lineTo(x+rr(-5,5),230+rr(0,30));c.stroke()}},
 bridge(){c.fillStyle=lg(0,330,[[0,'#160c24'],[.6,'#3a1c3a'],[1,'#6a3040']]);c.fillRect(0,0,BW,BH);stars(60,200);
  c.fillStyle='#1c1630';c.beginPath();c.moveTo(380,330);c.quadraticCurveTo(640,120,900,330);c.fill();
  for(let i=0;i<9;i++){const x=470+i*40,h=rr(60,150);c.fillStyle='#2a2a50';c.fillRect(x,250-h,22,h);c.fillStyle='rgba(120,170,255,.7)';for(let k=0;k<5;k++)c.fillRect(x+6,250-h+10+k*18,10,6)}
  glowAt(640,180,180,'120,160,255',.25);rowHouses(340,30,80,30,60,'#140c14','rgba(255,200,120,.8)',.35,1);
  c.fillStyle='#1a1420';c.fillRect(760,120,240,70);c.fillStyle='#8ab0ff';c.font='bold 20px Georgia';c.fillText('BAD DAY? SELL IT.',780,150);c.font='14px Georgia';c.fillText('Sable Archive buys sorrow',785,172)},
 alley(){c.fillStyle='#0c0a10';c.fillRect(0,0,BW,BH);rowHouses(420,180,330,60,110,'#18121a','rgba(255,170,90,.55)',.25,0);cables(8,60,260);stringLamp(700,420,190);rain(400,'rgba(190,210,255,.3)')},
 canal(){c.fillStyle=lg(0,300,[[0,'#06060e'],[1,'#141028']]);c.fillRect(0,0,BW,BH);c.fillStyle='rgba(230,235,255,.9)';c.beginPath();c.arc(820,110,34,0,7);c.fill();glowAt(820,110,140,'200,210,255',.25);
  rowHouses(300,60,140,50,90,'#0c0a12',null,0,1);water(300,'#0a0c18','#05060c',[[820,'200,210,255']])},
 lining(){c.fillStyle=lg(0,330,[[0,'#6a6050'],[1,'#a09478']]);c.fillRect(0,0,BW,BH);rowHouses(340,90,200,50,90,'#7a6e5a','rgba(240,230,200,.6)',.2,1);
  c.fillStyle='rgba(60,50,40,.6)';c.font='bold 22px Georgia';c.save();c.scale(-1,1);c.fillText('YAWNWAP ESAEPEEK',-760,230);c.restore();
  for(let i=0;i<3;i++){const x=480+i*160;c.strokeStyle='#4a4030';c.lineWidth=3;c.beginPath();c.arc(x,120,22,0,7);c.stroke();c.beginPath();c.moveTo(x,120);c.lineTo(x+Math.cos(i*2)*16,120+Math.sin(i*2)*16);c.moveTo(x,120);c.lineTo(x,104);c.stroke()}
  c.fillStyle='rgba(70,60,50,.35)';for(let i=0;i<6;i++){const x=rr(380,900);c.beginPath();c.ellipse(x,330,10,26,0,0,7);c.fill();c.beginPath();c.arc(x,296,9,0,7);c.fill()}},
 dawn(){c.fillStyle=lg(0,250,[[0,'#3a4a7a'],[.55,'#e890a0'],[1,'#ffd0a0']]);c.fillRect(0,0,BW,BH);borderWall(0,BW,240,130,'255,210,220',.4);glowAt(640,240,200,'255,230,180',.45);
  c.fillStyle='#3a2030';c.fillRect(0,240,BW,BH);c.fillStyle='#24141c';c.beginPath();c.moveTo(560,240);c.lineTo(720,240);c.lineTo(1000,BH);c.lineTo(280,BH);c.closePath();c.fill();for(let i=0;i<6;i++){const x=200+i*180;c.fillStyle='#1a0e16';c.fillRect(x,180-i%2*10,8,70)}c.strokeStyle='#2a1420';c.lineWidth=5;c.beginPath();c.moveTo(0,300);c.lineTo(560,240);c.moveTo(BW,300);c.lineTo(720,240);c.stroke();
  rain(120,'rgba(255,240,240,.25)')}};
// ---------- Bobbin interior ----------
function bobbin(o){SEED=o.seed||5;
 // windshield region
 const WS=new Path2D();WS.moveTo(330,70);WS.lineTo(950,70);WS.lineTo(1000,330);WS.lineTo(280,330);WS.closePath();
 c.save();c.clip(WS);OUT[o.out]();c.restore();
 // cabin walls around the windshield
 const wall=new Path2D();wall.rect(0,0,BW,BH);wall.addPath(WS);c.save();c.clip(wall,'evenodd');
 plank(0,0,BW,BH,'#5a3420','#2a160c');
 // ceiling quilt
 c.save();c.beginPath();c.moveTo(0,0);c.lineTo(BW,0);c.lineTo(950,70);c.lineTo(330,70);c.closePath();c.clip();quilt(0,0,BW,80,['#8a3a2a','#c08a3a','#4a5a3a','#6a4a6a','#a0703a']);c.restore();c.restore();
 // windshield frame
 c.lineWidth=16;c.strokeStyle='#2a160c';c.stroke(WS);c.lineWidth=5;c.strokeStyle='#c8963a';c.stroke(WS);c.fillStyle='#2a160c';c.fillRect(632,70,16,260);c.fillStyle='#c8963a';c.fillRect(637,70,6,260);
 c.fillStyle='rgba(255,255,255,.05)';c.beginPath();c.moveTo(360,80);c.lineTo(470,80);c.lineTo(380,320);c.lineTo(300,320);c.fill();
 // dashboard + self-turning wheel
 c.fillStyle=lg(330,420,[[0,'#3a2214'],[1,'#1a0e08']]);c.beginPath();c.moveTo(250,330);c.lineTo(1030,330);c.lineTo(1060,420);c.lineTo(220,420);c.closePath();c.fill();c.fillStyle='#c8963a';c.fillRect(250,330,780,5);
 [[420,372],[860,372]].forEach(([x,y],i)=>{c.fillStyle='#120a06';c.beginPath();c.arc(x,y,22,0,7);c.fill();c.strokeStyle='#c8963a';c.lineWidth=3;c.stroke();c.strokeStyle='#f0d8a0';c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(-2+i)*16,y+Math.sin(-2+i)*16);c.stroke()});
 c.save();c.translate(540,400);c.rotate(.25);c.strokeStyle='#1a0e08';c.lineWidth=16;c.beginPath();c.arc(0,0,62,Math.PI*1.05,Math.PI*1.95);c.stroke();c.strokeStyle='#8a5a30';c.lineWidth=9;c.stroke();c.restore();
 // front seats (backs)
 [[470,'#7a2a24'],[810,'#3a4a6a']].forEach(([x,col])=>{c.fillStyle='#1a0e08';c.beginPath();c.roundRect(x-110,400,220,230,40);c.fill();c.fillStyle=col;c.beginPath();c.roundRect(x-100,410,200,220,34);c.fill();
  c.save();c.setLineDash([8,6]);c.strokeStyle='rgba(255,230,180,.5)';c.lineWidth=2;c.beginPath();c.roundRect(x-86,424,172,190,26);c.stroke();c.restore();c.fillStyle='rgba(0,0,0,.25)';c.fillRect(x-100,520,200,10)});
 // loom on the left wall
 c.fillStyle='#3a2010';c.fillRect(40,150,30,420);c.fillRect(210,150,30,420);c.fillRect(30,140,220,24);c.fillRect(30,520,220,24);
 const tc=['#e05a4a','#f0c050','#5ab0e0','#a070d0','#80d090'];for(let i=0;i<14;i++){c.strokeStyle=tc[i%5];c.lineWidth=3;c.beginPath();c.moveTo(80+i*9,164);c.lineTo(80+i*9,520);c.stroke()}
 c.fillStyle='rgba(240,220,180,.85)';for(let y=300;y<500;y+=10){c.fillRect(78,y,128,4)}c.fillStyle='#c8963a';c.fillRect(70,280,140,14);
 // Silk vault on the right wall
 c.fillStyle='#2a1a10';c.beginPath();c.roundRect(1060,200,190,300,18);c.fill();c.fillStyle=lg(210,490,[[0,'#b8863a'],[1,'#6a4a1a']]);c.beginPath();c.roundRect(1072,212,166,276,14);c.fill();
 [[1084,224],[1226,224],[1084,476],[1226,476]].forEach(([x,y])=>{c.fillStyle='#f0d8a0';c.beginPath();c.arc(x,y,5,0,7);c.fill()});
 c.fillStyle='#120a08';c.beginPath();c.arc(1155,330,62,0,7);c.fill();c.strokeStyle='#f0d8a0';c.lineWidth=6;c.stroke();
 if(o.silk){glowAt(1155,330,120,'240,245,255',.55);c.strokeStyle='#fff';c.lineWidth=3;c.shadowColor='#e8f0ff';c.shadowBlur=16;c.beginPath();c.moveTo(1120,350);c.bezierCurveTo(1140,290,1170,370,1190,305);c.stroke();c.shadowBlur=0}
 else{c.fillStyle='rgba(120,140,160,.15)';c.beginPath();c.arc(1155,330,56,0,7);c.fill()}
 c.fillStyle='#2a1a10';c.font='bold 18px Georgia';c.textAlign='center';c.fillText(o.silk?'1 / ?':'0 / ?',1155,440);c.textAlign='left';
 // hanging brass lanterns
 [[300,o.dark?0:1],[990,1]].forEach(([x,on],i)=>{c.strokeStyle='#1a0e08';c.lineWidth=3;c.beginPath();c.moveTo(x,0);c.lineTo(x,120);c.stroke();if(on)glowAt(x,150,230,'255,190,110',o.dark?.45:.42);
  c.fillStyle='#3a2010';c.fillRect(x-20,118,40,10);c.fillStyle=on?'#ffd890':'#4a3a2a';c.fillRect(x-14,128,28,40);c.strokeStyle='#c8963a';c.lineWidth=3;c.strokeRect(x-14,128,28,40);c.fillStyle='#3a2010';c.fillRect(x-20,168,40,8)});
 // map table in the foreground
 c.fillStyle='#1a0e08';c.beginPath();c.moveTo(300,620);c.lineTo(980,620);c.lineTo(1080,BH);c.lineTo(200,BH);c.closePath();c.fill();
 c.fillStyle=lg(600,BH,[[0,'#7a4a24'],[1,'#3a2010']]);c.beginPath();c.moveTo(320,610);c.lineTo(960,610);c.lineTo(1050,BH);c.lineTo(230,BH);c.closePath();c.fill();
 c.save();c.translate(640,672);c.scale(1,.42);c.fillStyle='#e8d8b0';c.beginPath();c.roundRect(-230,-90,460,180,10);c.fill();c.strokeStyle='#8a5a30';c.lineWidth=4;c.beginPath();c.moveTo(-180,40);c.bezierCurveTo(-80,-60,60,80,170,-30);c.stroke();
 c.fillStyle='#c0392b';c.beginPath();c.arc(120,-10,10,0,7);c.fill();c.restore();
 if(!o.dark){glowAt(880,640,70,'255,200,120',.55);c.fillStyle='#f0e0c0';c.fillRect(872,618,14,26);c.fillStyle='#ffcf70';c.beginPath();c.ellipse(879,610,4,9,0,0,7);c.fill()}
 // roof hole
 if(o.hole){c.fillStyle='#0c0a14';c.beginPath();const hx=820,hy=10;c.moveTo(hx-70,hy);[[-40,40],[0,52],[30,30],[70,46],[96,8],[60,-4]].forEach(([dx,dy])=>c.lineTo(hx+dx,hy+dy));c.closePath();c.fill();
  c.save();c.clip();OUT[o.out]();c.restore();c.strokeStyle='#2a160c';c.lineWidth=4;c.stroke();c.strokeStyle='#e8d8b0';c.lineWidth=2;for(let i=0;i<8;i++){const a=rnd()*6.28;c.beginPath();c.moveTo(hx+Math.cos(a)*50,hy+20+Math.sin(a)*24);c.lineTo(hx+Math.cos(a)*70,hy+20+Math.sin(a)*34);c.stroke()}
  if(o.drip){c.strokeStyle='rgba(180,210,255,.55)';c.lineWidth=2;for(let i=0;i<9;i++){const x=hx+rr(-40,60),y=rr(60,600);c.beginPath();c.moveTo(x,y);c.lineTo(x,y+18);c.stroke()}c.fillStyle='rgba(140,180,230,.25)';c.beginPath();c.ellipse(840,700,70,10,0,0,7);c.fill()}}
 // lighting moods
 if(o.tint){c.fillStyle=o.tint;c.fillRect(0,0,BW,BH)}
 if(o.dark){c.fillStyle='rgba(4,4,12,.62)';c.fillRect(0,0,BW,BH);glowAt(990,160,260,'255,190,110',.35);glowAt(640,200,300,'160,180,255',.12)}
 if(o.lining){c.save();c.globalCompositeOperation='saturation';c.fillStyle='rgba(120,120,120,.85)';c.fillRect(0,0,BW,BH);c.restore();c.fillStyle='rgba(160,140,100,.18)';c.fillRect(0,0,BW,BH);
  c.save();c.translate(160,90);c.fillStyle='#f0e8d0';c.beginPath();c.arc(0,0,30,0,7);c.fill();c.strokeStyle='#2a1a10';c.lineWidth=3;c.stroke();c.beginPath();c.moveTo(0,0);c.lineTo(-16,-12);c.moveTo(0,0);c.lineTo(0,-22);c.stroke();c.fillStyle='#2a1a10';c.font='bold 11px Georgia';c.textAlign='center';c.fillText('IIX',0,22);c.restore()}
 vignette(.5);grainBG()}
// ---------- exteriors ----------
const EXT={
 rail_border(){SEED=21;c.fillStyle=lg(0,BH,[[0,'#2a1438'],[.4,'#a84a3a'],[.62,'#f0a868'],[1,'#3a1a10']]);c.fillRect(0,0,BW,BH);borderWall(0,BW,430,330,'225,240,255',.55);
  glowAt(900,380,260,'255,200,140',.4);c.fillStyle='#2a140c';c.beginPath();c.moveTo(0,430);for(let x=0;x<=BW;x+=40)c.lineTo(x,430-Math.sin(x*.01)*14-rr(0,8));c.lineTo(BW,BH);c.lineTo(0,BH);c.fill();
  c.fillStyle='#1a0c08';c.beginPath();c.moveTo(560,430);c.lineTo(720,430);c.lineTo(1100,BH);c.lineTo(180,BH);c.closePath();c.fill();
  c.strokeStyle='#c8963a';c.lineWidth=3;[[600,240],[680,1040]].forEach(([a,b])=>{c.beginPath();c.moveTo(a,430);c.lineTo(b,BH);c.stroke()});
  for(let i=0;i<12;i++){const t=i/11,y=430+t*t*290,w=120+t*t*900;c.fillStyle='#3a2014';c.fillRect(640-w/2,y,w,3+t*8)}
  for(let i=0;i<7;i++){const x=rr(40,1240),y=rr(450,600);c.strokeStyle='#160a06';c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.lineTo(x+rr(-8,8),y-rr(20,50));c.stroke()}
  c.strokeStyle='rgba(255,240,160,.85)';c.lineWidth=4;c.beginPath();c.moveTo(1010,40);c.lineTo(930,170);c.stroke();glowAt(930,170,60,'255,230,120',.7);c.strokeStyle='rgba(120,255,200,.6)';c.setLineDash([12,10]);c.lineWidth=2;c.beginPath();c.moveTo(1050,20);c.lineTo(1020,60);c.stroke();c.setLineDash([]);
  vignette(.45);grainBG()},
 pawn_street(){SEED=31;c.fillStyle=lg(0,BH,[[0,'#08070e'],[1,'#1a1018']]);c.fillRect(0,0,BW,BH);
  rowHouses(330,120,240,70,120,'#141018','rgba(255,170,90,.5)',.15,1);cables(10,40,240);
  const shop=(x,w,flip)=>{c.fillStyle='#22161a';c.fillRect(x,180,w,420);c.fillStyle='#120a0c';c.fillRect(x+20,300,w-40,200);c.fillStyle='rgba(60,100,160,.25)';c.fillRect(x+24,304,w-48,192);
   for(let r=0;r<3;r++)for(let k=0;k<Math.floor((w-60)/40);k++){const cols=['120,180,255','255,200,120','200,140,255','150,240,200'];jar(x+46+k*40,360+r*62,.62,cols[(r+k)%4],1,rnd()<.85)}
   c.fillStyle='#3a2418';c.fillRect(x+10,240,w-20,44);c.fillStyle='#e8c890';c.font='bold 20px Georgia';c.textAlign='center';c.fillText(flip?'MEMORIES BOUGHT':'PAWN & KEEP',x+w/2,270);c.textAlign='left'};
  shop(-20,380,0);shop(920,380,1);
  c.fillStyle=lg(560,BH,[[0,'#1c1416'],[1,'#0a0608']]);c.beginPath();c.moveTo(360,560);c.lineTo(920,560);c.lineTo(1180,BH);c.lineTo(100,BH);c.closePath();c.fill();
  for(let i=0;i<30;i++){c.fillStyle=`rgba(255,190,110,${rr(.05,.15)})`;c.beginPath();c.ellipse(rr(300,1000),rr(600,710),rr(20,60),rr(3,6),0,0,7);c.fill()}
  stringLamp(420,560,230);stringLamp(860,560,230,'180,210,255');
  c.fillStyle='#1a1214';c.fillRect(560,250,150,70);c.fillStyle='#e05a4a';c.font='bold 15px Georgia';c.fillText('CHEAP SORROW',575,280);c.fillStyle='#e8c890';c.fillText('buy 2 get 1',592,302);
  fog(560,60,'120,90,110',.25);rain(260,'rgba(200,210,255,.18)');vignette(.6);grainBG()},
 canal(){SEED=41;c.fillStyle=lg(0,360,[[0,'#05050c'],[1,'#181428']]);c.fillRect(0,0,BW,BH);stars(80,250);c.fillStyle='rgba(235,240,255,.95)';c.beginPath();c.arc(980,120,40,0,7);c.fill();glowAt(980,120,200,'200,210,255',.25);
  rowHouses(380,90,220,60,110,'#0e0c14','rgba(255,180,100,.35)',.08,1);
  c.fillStyle='#1a1210';c.fillRect(0,380,BW,26);for(let x=0;x<BW;x+=70){c.fillStyle='#120a08';c.fillRect(x,370,12,60)}
  water(406,'#0c1020','#04060c',[[980,'200,210,255'],[300,'255,190,110']]);
  for(let i=0;i<14;i++){const x=rr(40,1240),y=rr(440,700),s=rr(.6,1.3);c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#e8dcc0';c.globalAlpha=.75;c.beginPath();c.moveTo(-14,0);c.lineTo(14,0);c.lineTo(10,-22);c.lineTo(-10,-22);c.closePath();c.fill();c.strokeStyle='#5a4a3a';c.lineWidth=1.5;c.stroke();c.restore()}
  [[180,520,.2],[1080,600,-.3]].forEach(([x,y,r])=>{c.save();c.translate(x,y);c.rotate(r);c.fillStyle='#1a120c';c.beginPath();c.ellipse(0,0,90,24,0,Math.PI,0);c.fill();c.strokeStyle='#3a2a1c';c.lineWidth=3;c.stroke();c.restore()});
  c.fillStyle='#2a1a12';c.beginPath();c.moveTo(560,406);c.lineTo(720,406);c.lineTo(700,470);c.lineTo(580,470);c.fill();for(let i=0;i<5;i++){c.fillStyle='#3a2418';c.fillRect(570+i*2,410+i*12,140-i*4,8)}
  stringLamp(300,390,170);fog(430,50,'110,120,170',.3);vignette(.6);grainBG()},
 keepsake_front(){SEED=51;c.fillStyle=lg(0,BH,[[0,'#06050c'],[1,'#141018']]);c.fillRect(0,0,BW,BH);stars(40,200);
  rowHouses(420,80,170,60,110,'#0e0c12',null,0,1);
  c.fillStyle='#120c0e';c.fillRect(380,60,520,560);c.beginPath();c.moveTo(360,70);c.lineTo(640,-10);c.lineTo(920,70);c.fill();
  for(let f=0;f<3;f++)for(let k=0;k<4;k++){const x=420+k*120,y=110+f*150;c.fillStyle='#08060a';c.fillRect(x,y,88,110);c.fillStyle='rgba(80,140,255,.28)';c.fillRect(x+4,y+4,80,102);glowAt(x+44,y+55,90,'110,160,255',.25);for(let j=0;j<4;j++)jar(x+16+j*20,y+70+((j+f)%2)*20,.38,'130,180,255',0,1)}
  c.fillStyle='#2a1a12';c.fillRect(470,38,340,52);c.strokeStyle='#c8963a';c.lineWidth=3;c.strokeRect(470,38,340,52);c.fillStyle='#e8c890';c.font='bold 26px Georgia';c.textAlign='center';c.fillText('KEEPSAKE & CO.',640,72);
  c.textAlign='left';c.fillStyle='#2a1a12';c.fillRect(712,540,170,44);c.strokeStyle='#c8963a';c.lineWidth=2;c.strokeRect(712,540,170,44);c.fillStyle='#e8c890';c.font='italic 12px Georgia';c.fillText('We Buy What You\'d',740,558);c.fillText('Rather Forget',752,575);
  c.fillStyle='#08060a';c.fillRect(590,470,100,150);glowAt(640,540,120,'150,190,255',.3);c.fillStyle='rgba(150,190,255,.35)';c.fillRect(596,476,88,140);
  c.fillStyle=lg(620,BH,[[0,'#2a1c14'],[1,'#120a08']]);c.fillRect(0,620,BW,100);for(let x=0;x<BW;x+=80){c.fillStyle='rgba(0,0,0,.4)';c.fillRect(x,620,3,100)}
  stringLamp(300,620,260);stringLamp(980,620,260);fog(600,60,'90,110,170',.25);vignette(.6);grainBG()},
 keepsake_inside(){SEED=61;c.fillStyle='#0c0810';c.fillRect(0,0,BW,BH);
  for(let s=0;s<2;s++){const x0=s?820:0,w=460;c.fillStyle='#1c120c';c.fillRect(x0,0,w,560);for(let r=0;r<6;r++){const y=70+r*86;c.fillStyle='#3a2414';c.fillRect(x0,y,w,10);for(let k=0;k<10;k++){const cols=['120,180,255','255,200,120','200,140,255','150,240,200','255,140,140'];jar(x0+26+k*44,y-2,.55,cols[(r*3+k)%5],1,rnd()<.8)}}}
  c.fillStyle='#120c10';c.fillRect(460,0,360,560);glowAt(640,260,300,'220,230,255',.18);
  // the Fray: a tear in the air
  c.save();c.translate(640,280);const T=new Path2D();T.moveTo(0,-170);[[30,-110],[14,-60],[44,0],[18,60],[36,120],[0,180],[-30,120],[-14,60],[-46,0],[-16,-60],[-34,-110]].forEach(([x,y])=>T.lineTo(x,y));T.closePath();
  c.fillStyle=rg(0,0,10,180,[[0,'#ffffff'],[.3,'#c8d8ff'],[1,'#3a3a6a']]);c.fill(T);c.strokeStyle='#e8e8ff';c.lineWidth=3;c.stroke(T);
  c.strokeStyle='rgba(240,240,255,.8)';c.lineWidth=1.5;for(let i=0;i<40;i++){const y=rr(-160,170),side=rnd()<.5?-1:1,x=side*rr(14,46);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+side*rr(10,30),y+rr(-10,10),x+side*rr(20,60),y+rr(-20,20));c.stroke()}c.restore();
  glowAt(640,280,220,'200,210,255',.35);
  c.fillStyle=lg(470,560,[[0,'#4a2a16'],[1,'#2a160a']]);c.fillRect(300,470,680,120);c.fillStyle='#c8963a';c.fillRect(300,466,680,8);
  c.fillStyle='#1a1008';c.fillRect(380,420,90,50);c.fillStyle='#c8963a';c.fillRect(388,428,74,8);c.fillStyle='#e8d8b0';c.fillRect(760,440,120,30);c.fillStyle='#3a2414';c.font='12px Georgia';c.fillText('LEDGER',790,460);
  c.fillStyle=lg(560,BH,[[0,'#2a1a12'],[1,'#0c0806']]);c.fillRect(0,590,BW,130);for(let x=0;x<BW;x+=110){c.fillStyle='rgba(0,0,0,.35)';c.fillRect(x,590,3,130)}
  fog(560,50,'150,160,220',.18);vignette(.55);grainBG()},
 lining_street(){SEED=71;c.fillStyle=lg(0,BH,[[0,'#8a8270'],[.5,'#b0a48a'],[1,'#6a6252']]);c.fillRect(0,0,BW,BH);
  rowHouses(330,140,260,70,120,'#8a7e66','rgba(250,245,225,.55)',.18,1);cables(8,60,220,'rgba(60,50,40,.5)');
  c.save();c.translate(640,150);c.rotate(.03);c.fillStyle='#6a5e4a';c.fillRect(-170,-60,340,260);c.beginPath();c.moveTo(-190,-60);c.lineTo(0,-140);c.lineTo(190,-60);c.fill();c.fillStyle='rgba(250,245,230,.5)';for(let k=0;k<3;k++)c.fillRect(-140+k*100,0,70,90);
  c.fillStyle='#4a4030';c.font='bold 20px Georgia';c.textAlign='center';c.save();c.scale(-1,1);c.fillText('.OC & EKASPEEK',0,-30);c.restore();c.restore();c.fillStyle='rgba(60,50,40,.25)';c.beginPath();c.ellipse(640,380,200,14,0,0,7);c.fill();
  [[220,180],[1060,200],[520,60]].forEach(([x,y],i)=>{c.fillStyle='#e8e0c8';c.beginPath();c.arc(x,y,26,0,7);c.fill();c.strokeStyle='#3a2e20';c.lineWidth=3;c.stroke();c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(i*2.2)*16,y+Math.sin(i*2.2)*16);c.moveTo(x,y);c.lineTo(x+Math.cos(i*1.3+1)*10,y+Math.sin(i*1.3+1)*10);c.stroke()});
  c.fillStyle=lg(400,BH,[[0,'#7a7058'],[1,'#4a4434']]);c.beginPath();c.moveTo(360,420);c.lineTo(920,420);c.lineTo(1200,BH);c.lineTo(80,BH);c.closePath();c.fill();
  for(let i=0;i<9;i++){const x=rr(140,1140),y=rr(440,640),s=rr(.7,1.2);c.save();c.globalAlpha=.32;c.fillStyle='#3a3226';c.translate(x,y);c.scale(s,s);c.beginPath();c.ellipse(0,-40,16,40,0,0,7);c.fill();c.beginPath();c.arc(0,-92,13,0,7);c.fill();c.restore()}
  for(let i=0;i<6;i++){c.fillStyle='rgba(240,235,220,.4)';c.fillRect(rr(0,BW),rr(380,520),rr(30,60),2)}
  fog(430,80,'230,220,195',.35);c.save();c.globalCompositeOperation='multiply';c.fillStyle='rgba(200,185,150,.35)';c.fillRect(0,0,BW,BH);c.restore();vignette(.5);grainBG(8000,.06)},
 vault_theatre(){SEED=81;c.fillStyle='#0a0608';c.fillRect(0,0,BW,BH);
  c.fillStyle='#5a0c14';for(let k=0;k<2;k++){c.beginPath();const s=k?1:-1;c.moveTo(640+s*640,0);c.lineTo(640+s*300,0);c.quadraticCurveTo(640+s*340,180,640+s*400,420);c.lineTo(640+s*640,420);c.closePath();c.fill()}
  c.fillStyle='#7a1420';c.beginPath();c.moveTo(0,0);for(let x=0;x<=BW;x+=80)c.quadraticCurveTo(x+40,70,x+80,0);c.lineTo(BW,0);c.fill();
  c.fillStyle='rgba(0,0,0,.35)';for(let x=360;x<940;x+=40)c.fillRect(x,0,8,420);
  c.fillStyle=lg(300,430,[[0,'#3a2414'],[1,'#1a0e08']]);c.fillRect(260,330,760,100);c.fillStyle='#c8963a';c.fillRect(260,326,760,6);
  glowAt(640,330,220,'255,240,210',.35);c.fillStyle='#2a160e';c.fillRect(600,250,80,80);c.fillStyle='#7a1420';c.fillRect(606,256,68,60);c.fillStyle='#c8963a';c.fillRect(596,246,88,8);
  for(let r=0;r<6;r++){const y=470+r*44,n=8+r*2,w=600+r*130;for(let k=0;k<n;k++){const x=640-w/2+(k+.5)*w/n;c.fillStyle='#3a0a10';c.beginPath();c.roundRect(x-22-r*2,y-26,44+r*4,40,8);c.fill();c.fillStyle='#6a1420';c.beginPath();c.roundRect(x-18-r*2,y-22,36+r*4,26,6);c.fill();
    if(rnd()<.85){const cols=['120,180,255','255,200,120','200,140,255','150,240,200'];jar(x,y-20,.5+r*.06,cols[(r+k)%4],0,1)}}}
  c.fillStyle='#e8d8b0';c.font='bold 14px Georgia';c.fillText('ROW A',300,480);c.fillText('13',980,480);
  stars(0,0);fog(420,40,'255,220,200',.08);vignette(.65);grainBG()},
 bridge_dawn(){SEED=91;c.fillStyle=lg(0,BH,[[0,'#2a3460'],[.35,'#c87890'],[.55,'#ffc8a0'],[1,'#2a1a24']]);c.fillRect(0,0,BW,BH);borderWall(0,BW,400,330,'255,215,225',.55);glowAt(700,390,300,'255,230,190',.55);
  c.fillStyle='#4a3050';c.beginPath();c.moveTo(0,400);c.quadraticCurveTo(300,330,520,390);c.lineTo(520,420);c.lineTo(0,420);c.fill();for(let i=0;i<7;i++){c.fillStyle='#3a2440';c.fillRect(60+i*60,330-i*6,22,90)}
  c.fillStyle='#2a1a28';c.fillRect(0,420,BW,300);water(430,'#4a3050','#1a1020',[[700,'255,210,180']]);
  c.fillStyle='#1a1018';c.beginPath();c.moveTo(-50,520);c.lineTo(1330,470);c.lineTo(1330,560);c.lineTo(-50,640);c.closePath();c.fill();
  c.strokeStyle='#120a10';c.lineWidth=6;c.beginPath();c.moveTo(-50,470);c.lineTo(1330,420);c.stroke();for(let x=-40;x<1330;x+=70){const y=470-(x+50)/1380*50;c.beginPath();c.moveTo(x,y);c.lineTo(x,y+60);c.stroke()}
  for(let i=0;i<5;i++){const x=120+i*280,y=470-(x+50)/1380*50;c.fillStyle='#120a10';c.fillRect(x-5,y-160,10,160);glowAt(x+14,y-136,60,'255,200,140',.35);c.fillStyle='#ffd8a0';c.fillRect(x+6,y-146,14,18)}
  rain(260,'rgba(255,240,245,.22)');fog(470,70,'255,220,220',.2);vignette(.45);grainBG()}};
const BGLIST=[
 ['01_bobbin_dusk','Bobbin · senja (Scene 1)',()=>bobbin({out:'dusk',seed:3})],
 ['02_bobbin_bridge','Bobbin · Jembatan Undertow (Scene 2)',()=>bobbin({out:'bridge',hole:1,seed:4})],
 ['03_bobbin_rain','Bobbin · gang, hujan (Scene 4)',()=>bobbin({out:'alley',hole:1,drip:1,seed:6,tint:'rgba(20,30,60,.28)'})],
 ['04_bobbin_silent','Bobbin · Jam Senyap (Scene 6)',()=>bobbin({out:'canal',hole:1,dark:1,seed:7})],
 ['05_bobbin_lining','Bobbin · di The Lining (Scene 8)',()=>bobbin({out:'lining',hole:1,lining:1,seed:8})],
 ['06_bobbin_dawn','Bobbin · fajar, Silk di brankas (Scene 11)',()=>bobbin({out:'dawn',hole:1,silk:1,seed:9,tint:'rgba(255,170,150,.08)'})],
 ['07_rail_border','Jalan rel dan Border (Scene 1)',EXT.rail_border],
 ['08_pawn_street','Low Quay · Jalan Gadai (Scene 3)',EXT.pawn_street],
 ['09_canal','Kanal Low Quay (Scene 5)',EXT.canal],
 ['10_keepsake_front','Depan Keepsake & Co. (Scene 7)',EXT.keepsake_front],
 ['11_keepsake_inside','Dalam toko dan Fray (Scene 7)',EXT.keepsake_inside],
 ['12_lining_street','Low Quay di The Lining (Scene 9)',EXT.lining_street],
 ['13_vault_theatre','Brankas kenangan / teater (Scene 10)',EXT.vault_theatre],
 ['14_bridge_dawn','Jembatan Undertow saat fajar (Scene 11)',EXT.bridge_dawn]];

return Object.fromEntries(BGLIST.map(b=>[b[0],b[2]]));})();
