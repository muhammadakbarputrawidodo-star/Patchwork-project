// ---------------- 2D camera: stable planning view, focus toggle, zoom on targeting and actions ----------------
const CAM={x:682,y:300,z:1,tx:682,ty:300,tz:1,lock:0,mode:'all',prev:null};
const VIEWS={all:{x:682,y:300,z:1,n:'ALL'},enemy:{x:960,y:318,z:1.35,n:'ENEMIES'},ally:{x:385,y:318,z:1.35,n:'ALLIES'}};
const VBTN={x:1112,y:10,w:158,h:44};
function setView(m,temp){if(!temp)CAM.mode=m;if(CAM.lock)return;const v=VIEWS[m];CAM.tx=v.x;CAM.ty=v.y;CAM.tz=v.z}
function cycleView(){if(CAM.lock)return;const o=['all','enemy','ally'];setView(o[(o.indexOf(CAM.mode)+1)%3]);say('View: '+VIEWS[CAM.mode].n)}
function camEvent(x,y,z){if(CALC)return;CAM.lock=1;CAM.tx=x;CAM.ty=y;CAM.tz=z}
function camRelease(){if(CALC)return;CAM.lock=0;setView(CAM.mode)}
const SX=682,SY=300;
function w2s(x,y){return{x:(x-CAM.x)*CAM.z+SX,y:(y-CAM.y)*CAM.z+SY}}
function camStep(){const L=SPEEDK<1?1:.14;CAM.x+=(CAM.tx-CAM.x)*L;CAM.y+=(CAM.ty-CAM.y)*L;CAM.z+=(CAM.tz-CAM.z)*L;
 for(const u of U){const p=w2s(u.wx,u.wy);u.x=p.x;u.y=p.y;u.k=(u.side==='ally'?.72:(u.kb||.72))*CAM.z}}
function viewButton(){const b=VBTN;c.save();c.globalAlpha=CAM.lock?.45:1;c.fillStyle='rgba(20,10,8,.88)';c.strokeStyle='#c8963a';c.lineWidth=2.5;c.beginPath();c.roundRect(b.x,b.y,b.w,b.h,10);c.fill();c.stroke();
 c.strokeStyle='#e8d8c0';c.lineWidth=2;c.beginPath();c.ellipse(b.x+24,b.y+22,13,8,0,0,7);c.stroke();c.fillStyle='#e8642a';c.beginPath();c.arc(b.x+24,b.y+22,4,0,7);c.fill();
 c.fillStyle='#c8963a';c.font=`11px ${FONT}`;c.textAlign='left';c.fillText('FOCUS VIEW',b.x+46,b.y+17);c.fillStyle='#f4ead6';c.font=`bold 19px ${FONT}`;c.fillText(VIEWS[CAM.mode].n,b.x+46,b.y+37);c.restore()}
// background bigger than the screen so the camera can pan and zoom
const BGX=-320,BGY=-200,BGW=1920,BGH=960;
function drawBG2(){c.translate(-BGX,-BGY);const g=c.createLinearGradient(0,BGY,0,BGY+BGH);g.addColorStop(0,'#1a0d0c');g.addColorStop(.45,'#3a1a14');g.addColorStop(1,'#120808');c.fillStyle=g;c.fillRect(BGX,BGY,BGW,BGH);
 let sd=3;const r=()=>((sd=sd*16807%2147483647)/2147483647);
 c.fillStyle='rgba(255,120,40,.07)';for(let i=0;i<14;i++){const x=BGX+i*150;c.beginPath();c.moveTo(x,BGY);c.lineTo(x+60,BGY);c.lineTo(x+20,330);c.closePath();c.fill()}
 c.fillStyle='#2a1412';for(let x=BGX;x<BGX+BGW;x+=50+r()*40){const h=60+r()*80;c.fillRect(x,250-h,40,h)}
 c.fillStyle='#200f0d';for(let i=0;i<18;i++){const x=BGX+i*112,h=120+(i*53)%150;c.fillRect(x,290-h,58,h);c.beginPath();c.moveTo(x-10,290-h);c.lineTo(x+29,290-h-42);c.lineTo(x+68,290-h);c.fill();if(i%3===0){c.fillStyle='rgba(255,170,80,.6)';c.fillRect(x+24,300-h,8,10);c.fillStyle='#200f0d'}}
 const gr=c.createLinearGradient(0,280,0,620);gr.addColorStop(0,'#3a2018');gr.addColorStop(1,'#1a0e0a');c.fillStyle=gr;c.beginPath();c.moveTo(BGX,300);c.quadraticCurveTo(640,250,BGX+BGW,300);c.lineTo(BGX+BGW,BGY+BGH);c.lineTo(BGX,BGY+BGH);c.fill();
 c.strokeStyle='rgba(232,100,42,.16)';c.lineWidth=2;for(const rx of [240,420]){c.beginPath();c.ellipse(700,345,rx,rx*.22,0,0,7);c.stroke()}
 for(let i=0;i<90;i++){c.fillStyle=`rgba(255,${120+r()*80|0},40,${.2+r()*.4})`;c.beginPath();c.arc(BGX+r()*BGW,BGY+r()*560,1+r()*2.5,0,7);c.fill()}
 const lit=c.createRadialGradient(700,330,40,700,330,560);lit.addColorStop(0,'rgba(255,140,70,.16)');lit.addColorStop(1,'rgba(255,140,70,0)');c.fillStyle=lit;c.beginPath();c.ellipse(700,330,600,150,0,0,7);c.fill()}
function drawWorldBG(){const p=w2s(BGX,BGY);c.drawImage(IMG['bgB_'+BCUR.bg]||IMG.bg,p.x,p.y,BGW*CAM.z,BGH*CAM.z)}
// battle backdrop from a story background: scaled to cover the world, darkened, with a lit stage floor
function battleBG(key){const k='bgB_'+key;if(IMG[k])return;const src=bgCanvas(key);
 IMG[k]=offR(BGW,BGH,()=>{c.drawImage(src,0,-100,BGW,BGW*720/1280);const g=c.createLinearGradient(0,0,0,BGH);g.addColorStop(0,'rgba(8,4,4,.35)');g.addColorStop(.45,'rgba(8,4,4,.3)');g.addColorStop(.62,'rgba(8,4,4,.55)');g.addColorStop(1,'rgba(6,3,3,.85)');c.fillStyle=g;c.fillRect(0,0,BGW,BGH);
  c.translate(-BGX,-BGY);const fl=c.createRadialGradient(690,360,40,690,360,620);fl.addColorStop(0,'rgba(255,200,140,.14)');fl.addColorStop(1,'rgba(255,200,140,0)');c.fillStyle=fl;c.beginPath();c.ellipse(690,360,660,170,0,0,7);c.fill();
  c.strokeStyle='rgba(232,100,42,.18)';c.lineWidth=2;for(const rx of [240,420]){c.beginPath();c.ellipse(700,345,rx,rx*.22,0,0,7);c.stroke()}})}
