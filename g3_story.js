// ================= Title · menus · story stages · cutscenes =================
let MODE='boot';
const SAVEK='pwc.save.v1';
const SAVE=(()=>{let d=null;try{d=JSON.parse(localStorage.getItem(SAVEK)||'null')}catch(e){}const o=Object.assign({cleared:0,pipStay:0,txt:1,bs:0,auto:0,autoB:0},d||{});o.lv=Object.assign({bd:1,ps:1,wm:1},o.lv||{});o.exp=Object.assign({bd:0,ps:0,wm:0},o.exp||{});o.inv=Object.assign({t1:0,t2:0,t3:0,t4:0},o.inv||{});o.got=o.got||{};o.farmWon=o.farmWon||{};return o})();
function charLv(k){return SAVE.lv[k]||1}
// sound bridge for sfx.js (outside this block): settings + which battle track to play
window.__SAVE=SAVE;
window.__BGMCTX=()=>({setret:SETRET,result:!!result,boss:!!(BCUR&&!BCUR.farm&&((BCUR.foes||[]).includes('ossian')||U.some(u=>u&&u.kind==='ossian')))});
function saveGame(){try{localStorage.setItem(SAVEK,JSON.stringify(SAVE))}catch(e){}}
function applySpeed(){SPEEDK=SAVE.bs?0.55:1}
const STAGES=[
 {n:'Passenger From the Sky',loc:'Bobbin · the rail road outside Deuterna',tag:'dlg',d:'On the eve of their first contract, something yellow falls through Bobbin\'s roof. Meet the crew, the van, and The Voice.'},
 {n:'Orientation Drive',loc:'Bobbin · Undertow Bridge',tag:'dlg',d:'Crossing into Deuterna. Ask the trio about Velmora, Strings, The Lead and the Silk, in any order you like.'},
 {n:'Welcome to Low Quay',loc:'Low Quay · Pawn Street',tag:'btl',b:['Street Toll'],d:'Memories sold in jars in every window, and a street gang that wants a toll. Your first battle.'},
 {n:'The Kid in the Back Seat',loc:'Bobbin · a rainy side alley',tag:'dlg',d:'Pip talks: a memory broker, a glowing thread, and a laugh that never stops. Halim becomes the navigator.'},
 {n:'Canal of Drowned Lanterns',loc:'Low Quay · the canal',tag:'btl',b:['The Ones Who Sold'],d:'The people who sold too much are standing in the water, smiling. Your first Hollows.'},
 {n:'Silent Hour',loc:'Bobbin · parked at the dock',tag:'btl',b:['Something in the Canal'],d:'One hour without thread-light. Don\'t open the door. Don\'t answer the knock. Includes a choice about Pip.'},
 {n:'The Broker\'s Doormen',loc:'Keepsake & Co. · end of the quay',tag:'btl',b:['Doormen of Keepsake & Co.'],d:'Hook-Hand Garrick guards the shop. Learn to Clash, and to respect an Unbreakable coin.'},
 {n:'Through the Seam',loc:'Bobbin · The Lining, outer layer',tag:'btl',b:['Best Seats in the House'],d:'Everything reads backwards on the other side. Three rules. Never sit when you\'re offered a seat.'},
 {n:'Low Quay, Inside Out',loc:'The Lining · Pawn Street',tag:'btl2',b:['The Echo Crowd','Mirror Twins'],d:'A faceless crowd copies your every step, and your reflections want to go home in your place.'},
 {n:'The Keepsake Broker',loc:'The Lining · memory vault theatre',tag:'boss',b:['The Keepsake Broker'],d:'Ossian Pawl wears six hundred stolen happy days. Take back the Silk.'},
 {n:'Three Applications',loc:'Bobbin · Undertow Bridge at dawn',tag:'dlg',d:'Heading home with one strand of Silk, and three strangers who want to join the company.'}];
// Battle-only side stages: optional, max 2 after a main stage, 5 small fry each
const SIDE=[
 {id:'3.1',after:2,btl:'s3_1',loc:'Low Quay · behind Pawn Street',d:'The street gang wants its toll back, and this time they brought friends. Five Quay Rats in a dead-end alley.'},
 {id:'5.1',after:4,btl:'s5_1',loc:'Low Quay · the canal steps',d:'More of the ones who sold too much wade out of the water, lanterns still lit. Five Base Hollows.'},
 {id:'7.1',after:6,btl:'s7_1',loc:'Keepsake & Co. · the loading dock',d:'With Garrick down, the Quay Rats he hired come looking for their pay. Five of them.'},
 {id:'7.2',after:6,btl:'s7_2',loc:'Low Quay · under the quay',d:'The tide goes out and leaves a crowd behind. Five Base Hollows in the mud.'},
 {id:'9.1',after:8,btl:'s9_1',loc:'The Lining · back rows',d:'The Echo Crowd left a few faces behind, and the shades are still waiting for their seats. Five foes.'}];
function sideOpen(s){return SAVE.cleared>s.after}
function startSide(s){const b=BTL[s.btl];BCUR=Object.assign({},b,{id:s.btl,sideId:s.id,foes:b.foes.slice()});RES=null;FARMRUN=null;
 for(const k of new Set(b.foes))buildEnemy(k);battleBG(b.bg);applySpeed();MODE='battle';result=null;U=[];SLOTS=[];phase='loadout';
 Object.assign(CAM,{x:682,y:300,z:1,tx:682,ty:300,tz:1,lock:0,mode:'all'});openLoadout()}
let SIDESEL=null;
const TAGS={dlg:['DIALOGUE ONLY','#5aa0d8'],btl:['DIALOGUE & BATTLE','#e8862a'],btl2:['DIALOGUE & 2 BATTLES','#e8862a'],boss:['DIALOGUE & BOSS BATTLE','#e04040']};
// ---------- cached art ----------
const BGC={};
function bgCanvas(k){if(!BGC[k])BGC[k]=offR(1280,720,()=>BGK[k]());return BGC[k]}
const VNP={};
const VNTAGP={bd:[0,236,84,0,[-32,110,32,110]],ps:[0,252,78,0,[-26,114,26,114]],wm:[0,236,62,0,[-20,112,20,112]]},VNTAGN={bd:'BALDRIC',ps:'PATCHESON',wm:'WHISPERWYN'};
const EXPR={bd:{mouth:'smile'},ps:{mouth:'smirk'},wm:{},hl:{},pip:{mouth:'smirk',brow:'angry'},rw:{brow:'angry',eyes:'narrow'},gk:{mouth:'frown',brow:'angry',eyes:'half'},os:{mouth:'grin',eyes:'half',brow:'up'},kt:{},us:{mouth:'smile'}};
const EXPR_X={bd:{mouth:'grin',eyes:'half',brow:'up'},ps:{mouth:'grin',eyes:'half',brow:'up'},pip:{mouth:'teeth',brow:'angry',eyes:'narrow'},hl:{eyes:'happy',mouth:'wobble',blush:1,sweat:1},wm:{mouth:'frown',brow:'angry'},os:{mouth:'grin',eyes:'wide',brow:'up'},gk:{mouth:'teeth',brow:'angry',eyes:'narrow'}};
const EXPR_S={bd:{mouth:'frown',brow:'sad',eyes:'half'},ps:{mouth:'neutral',brow:'sad'},wm:{mouth:'frown',brow:'sad',eyes:'half'},pip:{mouth:'frown',brow:'sad',eyes:'half'},hl:{eyes:'closed',mouth:'frown',brow:'sad'},gk:{mouth:'frown',brow:'sad',eyes:'half'},os:{mouth:'frown',brow:'sad',eyes:'half'},kt:{mouth:'frown',brow:'sad',eyes:'half'}};
function moodOf(n){const x=n.x||'';if(/^\.\.\./.test(x)||/\.\.\.$/.test(x))return 's';if(/!/.test(x))return 'x';return ''}
function portraitKey(n){if(!n||n.t!=='say')return null;const w=n.w;if(['voice','all','out'].includes(w))return null;if(n.e&&TRIO_EX[w])return w+'|'+n.e;const m=moodOf(n);
 const e=m==='x'&&EXPR_X[w]?'x':m==='s'&&EXPR_S[w]?'s':'';return w+(e?'|'+e:'')}
function vnPortrait(key){if(VNP[key])return VNP[key];const [w,m]=key.split('|');
 const mirror=w.startsWith('m_');const who=mirror?w.slice(2):w;const mood=mirror?'':m;
 const tex=TRIO_EX[who]&&(trioEx(who,mood||TRIO_MAIN[who]));const ex=tex?Object.assign({},tex):Object.assign({},EXPR[who]||{},mood==='x'?EXPR_X[who]:mood==='s'?EXPR_S[who]:{});
 const cv0=offR(560,760,()=>{
  if(who==='hl'){c.save();c.translate(280,964);c.scale(1.1,1.1);VN.halimVR(ex);c.restore()}
  else if(who==='bob'){c.save();c.translate(280,700);c.scale(1.1,1.1);VAN.bobbinFront();c.restore()}
  else{if(mirror){c.translate(560,0);c.scale(-1,1)}const wm=who==='wm',yy=wm?212:150,ss=wm?.565:.62;let e2=mirror?{mouth:'grin',eyes:'half',brow:'up'}:ex;if(wm&&VN.TL)e2=Object.assign({},VN.TL.wm,e2);VN.drawChar(who,e2,280,yy,ss);
   const tg=VNTAGP[who];if(tg&&typeof nameTag==='function'){c.save();c.translate(280,yy);c.scale(ss,ss);nameTag(tg[0],tg[1],VNTAGN[who],tg[2],tg[3],'full',tg[4]);c.restore()}}
  if(mirror){c.setTransform(R,0,0,R,0,0);c.globalCompositeOperation='source-atop';c.fillStyle='rgba(200,225,255,.28)';c.fillRect(0,0,560,760);
   c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;for(let i=0;i<5;i++){c.beginPath();c.moveTo(120+i*80,0);c.lineTo(60+i*80+120,760);c.stroke()}c.globalCompositeOperation='source-over'}});
 VNP[key]=cv0;return cv0}
let LOGO=null,IDC={};
function idCardImg(k){if(!IDC[k])IDC[k]=offR(330,520,()=>VN.idCard(k,330,520));return IDC[k]}
function mysteryCard(kind){const k='mys_'+kind;if(IDC[k])return IDC[k];IDC[k]=offR(330,520,()=>{
  const g=c.createLinearGradient(0,0,0,520);g.addColorStop(0,'#1a1a22');g.addColorStop(1,'#050508');c.fillStyle=g;c.fillRect(0,0,330,520);
  c.strokeStyle='rgba(120,120,150,.35)';for(let y=110;y<520;y+=34){c.lineWidth=(y-110)%68?1:2.4;c.beginPath();c.moveTo(0,y);c.lineTo(330,y);c.stroke()}
  c.fillStyle='#c4141c';c.fillRect(18,26,294,46);c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.font=`bold 38px ${FONT}`;c.fillText('PATCHWORK',165,50);c.font=`15px ${FONT}`;c.fillStyle='rgba(255,255,255,.7)';c.fillText('ID: PWC-00000000000000??',165,86);
  c.fillStyle='#050507';c.save();c.translate(165,300);
  c.beginPath();c.ellipse(0,-90,58,64,0,0,7);c.fill();c.beginPath();c.moveTo(-110,200);c.quadraticCurveTo(-100,-20,0,-30);c.quadraticCurveTo(100,-20,110,200);c.fill();
  if(kind==='lantern'){c.fillStyle='#050507';c.fillRect(70,-10,6,60);c.beginPath();c.roundRect(52,48,42,56,8);c.fill();const gl=c.createRadialGradient(73,76,2,73,76,46);gl.addColorStop(0,'rgba(90,150,255,.9)');gl.addColorStop(1,'rgba(40,60,160,0)');c.fillStyle=gl;c.fillRect(20,20,110,110)}
  if(kind==='umbrella'){c.fillStyle='#050507';c.beginPath();c.moveTo(-150,-110);c.quadraticCurveTo(0,-260,150,-110);c.closePath();c.fill();c.fillRect(-3,-180,6,190);c.fillStyle='rgba(60,10,20,.8)';for(let i=0;i<6;i++){c.beginPath();c.ellipse(-120+i*48,-30+(i%2)*30,7,4,i,0,7);c.fill()}}
  if(kind==='spool'){c.fillStyle='#050507';c.fillRect(-140,110,280,24);c.fillRect(-140,190,280,24);c.fillStyle='#0a0a10';c.fillRect(-120,134,240,56);c.strokeStyle='rgba(240,200,80,.35)';c.lineWidth=2;for(let y=140;y<190;y+=7){c.beginPath();c.moveTo(-120,y);c.lineTo(120,y);c.stroke()}const gl=c.createRadialGradient(0,-210,10,0,-210,160);gl.addColorStop(0,'rgba(255,190,120,.35)');gl.addColorStop(1,'rgba(255,190,120,0)');c.fillStyle=gl;c.fillRect(-170,-370,340,320)}
  c.restore();c.font=`bold 64px ${FONT}`;c.lineWidth=8;c.strokeStyle='rgba(0,0,0,.8)';c.strokeText('???',165,476);c.fillStyle='#d8d4e0';c.fillText('???',165,476);c.textBaseline='alphabetic';c.strokeStyle='#000';c.lineWidth=3;c.strokeRect(0,0,330,520)});return IDC[k]}
// ---------- tiny UI kit ----------
let BTNS=[],T0=performance.now(),TNOW=0,TRANS=null;
function btn(x,y,w,h,label,fn,o={}){const hov=ptr&&ptr.x>x&&ptr.x<x+w&&ptr.y>y&&ptr.y<y+h&&o.dis!==1;c.save();
 c.fillStyle=o.dis?'rgba(30,22,20,.7)':o.fill||(hov?'#3a2014':'rgba(26,14,10,.9)');c.strokeStyle=o.dis?'#5a4a40':o.col||'#c8963a';c.lineWidth=o.lw||3;c.beginPath();c.roundRect(x,y,w,h,o.r??12);c.fill();c.stroke();
 c.fillStyle=o.dis?'#7a6a60':o.tc||'#f4ead6';c.font=`${o.wt||'bold'} ${o.fs||28}px ${FONT}`;c.textAlign=o.al||'center';c.textBaseline='middle';c.fillText(label,o.al==='left'?x+20:x+w/2,y+h/2+1);c.textBaseline='alphabetic';c.restore();
 if(fn&&!o.dis)BTNS.push({x,y,w,h,fn})}
function wrap(t,maxW){const out=[];for(const para of String(t).split('\n')){let line='';for(const w of para.split(' ')){const tt=line?line+' '+w:w;if(c.measureText(tt).width>maxW&&line){out.push(line);line=w}else line=tt}out.push(line)}return out}
function cover(im,a=1){c.save();c.globalAlpha=a;c.drawImage(im,0,0,1280,720);c.restore()}
function fadeTo(fn,ms=380){if(TRANS)return;TRANS={t0:performance.now(),ms,fn,done:0}}
function drawTrans(){if(!TRANS)return;const k=(performance.now()-TRANS.t0)/TRANS.ms;if(k>=1&&!TRANS.done){TRANS.done=1;TRANS.fn()}
 const a=k<1?k:Math.max(0,2-k);c.fillStyle=`rgba(6,3,2,${Math.min(1,a)})`;c.fillRect(0,0,1280,720);if(k>=2)TRANS=null}
// ---------- screens ----------
function goTitle(){MODE='title';ov.style.display='none'}
function goMenu(){MODE='menu';ov.style.display='none';ov.innerHTML=''}
function goStages(){MODE='stages';ov.style.display='none';ov.innerHTML='';SEL=Math.min(SAVE.cleared,10);SIDESEL=null;STXT=null}
function goSettings(){MODE='settings';CONFIRM=0}
let SEL=0,CONFIRM=0,THUMB={};
function thumb(i){if(THUMB[i])return THUMB[i];const key=firstBG(i);if(!BGC[key]&&THUMB._busy===performance.now())return null;THUMB._busy=performance.now();THUMB[i]=offR(256,144,()=>{c.drawImage(bgCanvas(key),0,0,256,144)});return THUMB[i]}
function firstBG(i){const n=STORY_NODES[i].find(n=>n.t==='bg'&&!(i===0&&n.k==='07_rail_border'));return n?n.k:'01_bobbin_dusk'}
// title screen: the owner's illustration (static, cover-fit), logo + prompt in the dark left column
function drawTitle(){const t=TNOW,im=ARTIMG.title;
 if(im&&im.complete&&im.naturalWidth){const s=Math.max(1280/im.naturalWidth,720/im.naturalHeight),w=im.naturalWidth*s,h=im.naturalHeight*s;c.drawImage(im,(1280-w)/2,(720-h)/2,w,h)}else{c.fillStyle='#0a0814';c.fillRect(0,0,1280,720)}
 const g=c.createLinearGradient(0,0,640,0);g.addColorStop(0,'rgba(6,4,14,.78)');g.addColorStop(.6,'rgba(6,4,14,.42)');g.addColorStop(1,'rgba(6,4,14,0)');c.fillStyle=g;c.fillRect(0,0,640,720);
 if(!LOGO)LOGO=offR(420,320,()=>{c.translate(210,100);c.shadowColor='rgba(0,0,0,.7)';c.shadowBlur=16;VAN.logoLockup(1.05,'#f6e6c4')});
 c.drawImage(LOGO,250-210,30,420,320);
 c.fillStyle='rgba(246,230,196,.9)';c.font=`italic 22px Georgia,serif`;c.textAlign='center';c.fillText('Chapter 1 · Strings at Dusk',250,362);
 const a=.35+.65*Math.abs(Math.sin(t*2.2));c.save();c.globalAlpha=a;c.font=`bold 34px ${FONT}`;c.lineWidth=6;c.strokeStyle='rgba(0,0,0,.7)';c.strokeText('TOUCH TO START',250,520);c.fillStyle='#ffe0a0';c.fillText('TOUCH TO START',250,520);c.restore();
 c.fillStyle='rgba(240,228,200,.6)';c.font=`14px ${FONT}`;c.fillText('Patchwork Company · prototype build',250,700);
 BTNS.push({x:0,y:0,w:1280,h:720,fn:()=>fadeTo(goMenu)})}
function drawMenuOld(){const t=TNOW;cover(bgCanvas('01_bobbin_dusk'));const g=c.createLinearGradient(0,0,1280,0);g.addColorStop(0,'rgba(8,4,3,.92)');g.addColorStop(.45,'rgba(8,4,3,.6)');g.addColorStop(1,'rgba(8,4,3,.25)');c.fillStyle=g;c.fillRect(0,0,1280,720);
 if(LOGO)c.drawImage(LOGO,95,14,300,229);
 btn(70,246,360,74,'STORY',()=>fadeTo(goStages),{fs:38});
 btn(70,330,360,60,'THE LOOM',()=>fadeTo(goLoom),{fs:26});
 const farmOpen=SAVE.cleared>=3;btn(70,400,360,60,farmOpen?'FARM':'FARM  🔒',()=>{if(farmOpen)fadeTo(goFarm);else say2m('Clear Story Stage 3 to open the Farm')},{fs:26,tc:farmOpen?undefined:'#9a8a80'});
 btn(70,470,360,60,'CHARACTER',()=>fadeTo(goChars),{fs:26});
 squareBtn(1010,508,118,128,'STORAGE',()=>bagImg(),()=>fadeTo(goStorage));squareBtn(1140,508,118,128,'SETTINGS',null,goSettings);
 c.fillStyle='#c8b48c';c.font=`16px ${FONT}`;c.textAlign='left';c.fillText('Chapter 1 · Strings at Dusk',74,560);
 const p=SAVE.cleared;c.fillStyle='#2a1a12';c.beginPath();c.roundRect(74,570,356,12,6);c.fill();c.fillStyle='#e8a030';c.beginPath();c.roundRect(74,570,Math.max(12,356*p/11),12,6);c.fill();
 c.fillStyle='#f4ead6';c.font=`14px ${FONT}`;c.fillText(p+' / 11 stages cleared  ·  Team Lv '+['bd','ps','wm'].map(charLv).join(' / '),74,602);
 if(NOTE&&TNOW-NOTE.t<2){c.fillStyle='#ffb080';c.font=`bold 16px ${FONT}`;c.textAlign='left';c.fillText(NOTE.x,74,632)}
 c.fillStyle='rgba(240,228,200,.5)';c.font=`italic 15px Georgia,serif`;c.fillText('"Retrieve one strand of Silk. Low Quay, Deuterna."',74,690);
 // the crew's employee ID photos
 const cards=[['hl',-9],['bd',-3],['ps',3],['wm',9]];cards.forEach(([k,r],i)=>{const im=idCardImg(k);const x=640+i*150,y=150+Math.sin(t*1.2+i)*4;c.save();c.translate(x+82,y+130);c.rotate(r*Math.PI/180);c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=18;c.drawImage(im,-82,-130,165,260);c.restore()});
 c.fillStyle='rgba(240,228,200,.75)';c.font=`italic 16px Georgia,serif`;c.textAlign='center';c.fillText('Patchwork Company · employee ID photos · off-duty',960,470)}
function squareBtn(x,y,w,h,label,img,fn){const hov=ptr&&ptr.x>x&&ptr.x<x+w&&ptr.y>y&&ptr.y<y+h;c.save();c.fillStyle=hov?'#3a2014':'rgba(26,14,10,.92)';c.strokeStyle='#c8963a';c.lineWidth=3;c.beginPath();c.roundRect(x,y,w,h,12);c.fill();c.stroke();
 if(img)c.drawImage(img(),x+w/2-44,y+6,88,88);else{c.translate(x+w/2,y+50);c.fillStyle='#c8b48c';c.beginPath();for(let i=0;i<16;i++){const a=i/16*Math.PI*2,r=i%2?28:36;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.fill();c.fillStyle='#1a0e0a';c.beginPath();c.arc(0,0,13,0,7);c.fill();c.setTransform(R,0,0,R,0,0)}
 c.fillStyle='#f4ead6';c.font=`bold 17px ${FONT}`;c.textAlign='center';c.fillText(label,x+w/2,y+h-12);c.restore();BTNS.push({x,y,w,h,fn})}
function drawStagesOld(){cover(bgCanvas('02_bobbin_bridge'));c.fillStyle='rgba(8,4,3,.78)';c.fillRect(0,0,1280,720);
 btn(20,18,120,46,'◀ BACK',()=>fadeTo(goMenu),{fs:20});
 c.fillStyle='#f4ead6';c.font=`bold 34px ${FONT}`;c.textAlign='left';c.fillText('STORY · CHAPTER 1',160,52);c.fillStyle='#c8b48c';c.font=`italic 18px Georgia,serif`;c.fillText('Strings at Dusk',c.measureText?470+40:470,52);
 // grid of stage cards (left) + detail (right)
 for(let i=0;i<11;i++){const col=i%3,row=Math.floor(i/3);const x=24+col*262,y=84+row*156,w=248,h=144;const open=i<=SAVE.cleared,done=i<SAVE.cleared,sel=i===SEL;
  c.save();c.beginPath();c.roundRect(x,y,w,h,12);c.clip();const th=open?thumb(i):null;if(th)c.drawImage(th,x,y,w,h*1.0);else{c.fillStyle='#1c1210';c.fillRect(x,y,w,h)}
  c.fillStyle=open?'rgba(0,0,0,.38)':'rgba(0,0,0,.72)';c.fillRect(x,y,w,h);const gg=c.createLinearGradient(0,y+h-62,0,y+h);gg.addColorStop(0,'rgba(0,0,0,0)');gg.addColorStop(1,'rgba(0,0,0,.85)');c.fillStyle=gg;c.fillRect(x,y,w,h);c.restore();
  c.strokeStyle=sel?'#ffd27a':open?'#8a5a30':'#3a2a22';c.lineWidth=sel?4:2;c.beginPath();c.roundRect(x,y,w,h,12);c.stroke();
  c.fillStyle=open?'#f0c070':'#6a5a50';c.font=`bold 30px ${FONT}`;c.textAlign='left';c.fillText(String(i+1).padStart(2,'0'),x+12,y+36);
  const tg=TAGS[STAGES[i].tag];c.font=`bold 11px ${FONT}`;const tw=c.measureText(tg[0]).width+14;c.fillStyle=open?tg[1]:'#4a3e38';c.beginPath();c.roundRect(x+w-tw-10,y+12,tw,20,6);c.fill();c.fillStyle='#120a08';c.textAlign='center';c.fillText(tg[0],x+w-tw/2-10,y+26);
  c.fillStyle=open?'#f4ead6':'#7a6a60';c.font=`bold 19px ${FONT}`;c.textAlign='left';c.fillText(STAGES[i].n,x+12,y+h-14);
  if(!open){lockIcon(x+w/2,y+h/2-6)}if(done){c.fillStyle='#8af0a0';c.font=`bold 14px ${FONT}`;c.textAlign='left';c.fillText('✓ CLEARED',x+12,y+56)}
  BTNS.push({x,y,w,h,fn:()=>{SEL=i;SIDESEL=null}});
  const sides=SIDE.filter(q=>q.after===i);sides.forEach((q,j)=>{const so=sideOpen(q),px=x+w-(sides.length-j)*62-6,py=y+44,on=SIDESEL===q.id,dn=SAVE.got[q.btl];c.fillStyle=on?'#ffd27a':so?'#7a2a8a':'#3a2e38';c.strokeStyle=on?'#fff':so?'#e0a0f0':'#5a4a58';c.lineWidth=2;c.beginPath();c.roundRect(px,py,56,30,8);c.fill();c.stroke();
   c.fillStyle=on?'#2a0e30':so?'#fff':'#8a7a88';c.font=`bold 15px ${FONT}`;c.textAlign='center';c.fillText((dn?'✓':'⚔')+' '+q.id,px+28,py+21);BTNS.push({x:px-2,y:py-4,w:60,h:38,fn:()=>{SEL=i;SIDESEL=q.id}})})}
 // detail panel
 if(SIDESEL){drawSideDetail(SIDE.find(q=>q.id===SIDESEL));return}
 const S=STAGES[SEL],open=SEL<=SAVE.cleared,X=822,Y=84,Wd=434,Hd=612;c.fillStyle='rgba(28,18,14,.95)';c.strokeStyle='#c8963a';c.lineWidth=3;c.beginPath();c.roundRect(X,Y,Wd,Hd,16);c.fill();c.stroke();
 const th=open?thumb(SEL):null;c.save();c.beginPath();c.roundRect(X+14,Y+14,Wd-28,226,10);c.clip();if(th)c.drawImage(th,X+14,Y+14,Wd-28,226);else{c.fillStyle='#120a08';c.fillRect(X+14,Y+14,Wd-28,226)}c.restore();if(!open)lockIcon(X+Wd/2,Y+124,1.6);
 c.fillStyle='#f0c070';c.font=`bold 18px ${FONT}`;c.textAlign='left';c.fillText('STAGE '+(SEL+1),X+20,Y+270);
 const tg=TAGS[S.tag];c.font=`bold 14px ${FONT}`;const tw=c.measureText(tg[0]).width+18;c.fillStyle=tg[1];c.beginPath();c.roundRect(X+Wd-tw-20,Y+254,tw,24,7);c.fill();c.fillStyle='#120a08';c.textAlign='center';c.fillText(tg[0],X+Wd-tw/2-20,Y+271);
 c.fillStyle='#f4ead6';c.font=`bold 30px ${FONT}`;c.textAlign='left';c.fillText(S.n,X+20,Y+306);
 c.fillStyle='#c8b48c';c.font=`italic 17px Georgia,serif`;c.fillText(S.loc,X+20,Y+334);
 c.fillStyle='#e8dcc6';c.font=`19px Georgia,serif`;wrap(S.d,Wd-40).forEach((l,i)=>c.fillText(l,X+20,Y+370+i*26));
 if(S.b){c.fillStyle='#e8862a';c.font=`bold 15px ${FONT}`;c.fillText('⚔ '+S.b.join('  ·  ⚔ '),X+20,Y+488);const rl=STAGE_LV[SEL];if(rl){const tl=Math.min(...['bd','ps','wm'].map(charLv));c.fillStyle=tl>=rl?'#8af0a0':'#ff9a7a';c.fillText('Recommended Lv '+rl+'  ·  your lowest Lv '+tl,X+20,Y+512)}}
 if(!SAVE.got['s'+SEL]){c.fillStyle='#c8b48c';c.font=`13px ${FONT}`;c.textAlign='left';c.fillText('First clear:',X+20,Y+Hd-104);itemRow(X+250,Y+Hd-108,Object.assign({thimble:120},STAGE_RW[SEL]||{}),.8)}
 if(open)btn(X+20,Y+Hd-86,Wd-40,66,SEL<SAVE.cleared?'REPLAY':'PLAY',()=>fadeTo(()=>startStage(SEL)),{fs:32,fill:'#a8401a',col:'#ffd27a'});
 else{c.fillStyle='#8a7a70';c.font=`16px ${FONT}`;c.textAlign='center';c.fillText('Clear stage '+SEL+' to unlock.',X+Wd/2,Y+Hd-46)}}
function drawSideDetail(q){const b=BTL[q.btl],open=sideOpen(q),X=822,Y=84,Wd=434,Hd=612;c.fillStyle='rgba(28,18,14,.95)';c.strokeStyle='#c070d8';c.lineWidth=3;c.beginPath();c.roundRect(X,Y,Wd,Hd,16);c.fill();c.stroke();
 const th=open?thumb(q.after):null;c.save();c.beginPath();c.roundRect(X+14,Y+14,Wd-28,180,10);c.clip();if(th)c.drawImage(th,X+14,Y+14,Wd-28,226);else{c.fillStyle='#120a08';c.fillRect(X+14,Y+14,Wd-28,180)}c.fillStyle='rgba(60,10,70,.35)';c.fillRect(X+14,Y+14,Wd-28,180);c.restore();if(!open)lockIcon(X+Wd/2,Y+104,1.6);
 c.fillStyle='#e0a0f0';c.font=`bold 18px ${FONT}`;c.textAlign='left';c.fillText('STAGE '+q.id,X+20,Y+222);
 const tg='BATTLE ONLY';c.font=`bold 14px ${FONT}`;const tw=c.measureText(tg).width+18;c.fillStyle='#c070d8';c.beginPath();c.roundRect(X+Wd-tw-20,Y+206,tw,24,7);c.fill();c.fillStyle='#120a08';c.textAlign='center';c.fillText(tg,X+Wd-tw/2-20,Y+223);
 c.fillStyle='#f4ead6';c.font=`bold 30px ${FONT}`;c.textAlign='left';c.fillText(b.n,X+20,Y+258);c.fillStyle='#c8b48c';c.font=`italic 17px Georgia,serif`;c.fillText(q.loc,X+20,Y+284);
 c.fillStyle='#e8dcc6';c.font=`18px Georgia,serif`;wrap(q.d,Wd-40).forEach((l,i)=>c.fillText(l,X+20,Y+316+i*24));
 c.fillStyle='#e8862a';c.font=`bold 14px ${FONT}`;c.fillText('ENEMIES · 5   ·   Optional, does not block the story',X+20,Y+398);
 b.foes.forEach((k,j)=>{const im=IMG['por_E_'+k];const px=X+20+j*78,py=Y+406;c.fillStyle='#120a08';c.fillRect(px,py,62,62);if(im)c.drawImage(im,px,py,62,62);else buildEnemy(k);c.strokeStyle='#5a3a2a';c.lineWidth=2;c.strokeRect(px,py,62,62)});
 const tl=Math.min(...['bd','ps','wm'].map(charLv));c.fillStyle=tl>=b.lv?'#8af0a0':'#ff9a7a';c.font=`bold 14px ${FONT}`;c.fillText('Enemy Lv '+b.lv+'  ·  your lowest Lv '+tl,X+20,Y+488);
 if(!SAVE.got[q.btl]){c.fillStyle='#c8b48c';c.font=`13px ${FONT}`;c.fillText('First clear:',X+20,Y+Hd-104);itemRow(X+250,Y+Hd-108,BATTLE_RW[q.btl],.8)}else{c.fillStyle='#8af0a0';c.font=`bold 14px ${FONT}`;c.fillText('✓ CLEARED · replay for battle EXP',X+20,Y+Hd-100)}
 if(open)btn(X+20,Y+Hd-86,Wd-40,66,SAVE.got[q.btl]?'REPLAY':'BATTLE',()=>fadeTo(()=>startSide(q)),{fs:32,fill:'#7a2a8a',col:'#f0c0ff'});
 else{c.fillStyle='#8a7a70';c.font=`16px ${FONT}`;c.textAlign='center';c.fillText('Clear stage '+(q.after+1)+' to unlock.',X+Wd/2,Y+Hd-46)}}
function lockIcon(x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle='#c8b48c';c.lineWidth=5;c.beginPath();c.arc(0,-10,13,Math.PI,0);c.stroke();c.fillStyle='#c8b48c';c.beginPath();c.roundRect(-19,-10,38,30,6);c.fill();c.fillStyle='#1a100c';c.beginPath();c.arc(0,2,4,0,7);c.fill();c.fillRect(-2,2,4,9);c.restore()}
function drawSettings(){cover(bgCanvas('04_bobbin_silent'));c.fillStyle='rgba(8,4,3,.7)';c.fillRect(0,0,1280,720);
 const X=240,Y=70,Wd=800;c.fillStyle='rgba(28,18,14,.96)';c.strokeStyle='#c8963a';c.lineWidth=3;c.beginPath();c.roundRect(X,Y,Wd,580,18);c.fill();c.stroke();
 c.fillStyle='#f4ead6';c.font=`bold 40px ${FONT}`;c.textAlign='left';c.fillText('SETTINGS',X+34,Y+62);
 const row=(y,lab,opts,cur,set)=>{c.fillStyle='#c8b48c';c.font=`22px ${FONT}`;c.textAlign='left';c.fillText(lab,X+34,y+34);opts.forEach((o,i)=>btn(X+290+i*124,y,114,50,o,()=>{set(i);saveGame()},{fs:20,fill:i===cur?'#a8401a':undefined,col:i===cur?'#ffd27a':'#8a5a30'}))};
 row(Y+80,'Text speed',['Slow','Normal','Fast','Instant'],SAVE.txt,i=>SAVE.txt=i);
 row(Y+136,'Battle speed',['1×','2×'],SAVE.bs,i=>{SAVE.bs=i;applySpeed()});
 row(Y+192,'Auto-advance dialogue',['Off','On'],SAVE.auto,i=>SAVE.auto=i);
 row(Y+248,'Music',['Off','Low','Mid','High'],SAVE.mus==null?2:SAVE.mus,i=>{SAVE.mus=i;bgmTick('settings',1)});
 row(Y+304,'Sound effects',['Off','On'],SAVE.snd===0?0:1,i=>{SAVE.snd=i;if(i){sfxInit();setTimeout(()=>sfxCoin(1),60)}});
 row(Y+360,'Text sound',['Off','On'],SAVE.tsnd===0?0:1,i=>{SAVE.tsnd=i;if(i)sfxType()});
 c.fillStyle='#4a2e1c';c.fillRect(X+34,Y+422,Wd-68,2);
 if(SETRET==='battle'){// opened from the battle HUD gear: no progress/test buttons here, only SURRENDER
  c.fillStyle='#c8b48c';c.font=`22px ${FONT}`;c.textAlign='left';c.fillText('This battle',X+34,Y+460);c.fillStyle='#e8dcc6';c.font=`18px ${FONT}`;c.fillText(BCUR.n,X+290,Y+460,Wd-324);
  const can=phase==='plan'&&!result;
  btn(X+290,Y+490,240,60,'SURRENDER',()=>{if(can)SURQ=1;else say2('Wait until the turn ends')},{fs:24,fill:can?'#8a1a14':'#3a1a14',col:can?'#ffb0a0':'#8a6a60'});
  c.fillStyle='rgba(240,228,200,.6)';c.font=`15px ${FONT}`;c.textAlign='left';wrap('Ends the battle as a DEFEAT. No rewards.',220).forEach((l,i)=>c.fillText(l,X+546,Y+514+i*20))}
 else{
 c.fillStyle='#c8b48c';c.font=`22px ${FONT}`;c.textAlign='left';c.fillText('Story progress',X+34,Y+460);c.fillStyle='#e8dcc6';c.font=`18px ${FONT}`;c.fillText(SAVE.cleared+' / 11 stages cleared',X+290,Y+460);
 btn(X+290,Y+478,240,50,CONFIRM?'TAP AGAIN TO RESET':'RESET ALL PROGRESS',()=>{if(CONFIRM){SAVE.cleared=0;SAVE.pipStay=0;SAVE.lv={bd:1,ps:1,wm:1};SAVE.exp={bd:0,ps:0,wm:0};SAVE.inv={t1:0,t2:0,t3:0,t4:0};SAVE.got={};saveGame();CONFIRM=0;say2('Progress reset')}else CONFIRM=1},{fs:17,col:'#e04040'});
 btn(X+544,Y+478,220,50,'UNLOCK ALL STAGES',()=>{SAVE.cleared=Math.max(SAVE.cleared,10);saveGame();say2('All stages unlocked')},{fs:18});
 btn(X+290,Y+536,240,44,'+10,000 THIMBLES',()=>{SAVE.inv.thimble=(SAVE.inv.thimble||0)+10000;saveGame();say2('+10,000 Silver Thimbles (test)')},{fs:16,col:'#8af0a0'});
 c.fillStyle='rgba(240,228,200,.55)';c.font=`15px ${FONT}`;c.textAlign='left';c.fillText('Test button: adds gacha currency.',X+544,Y+566);}
 btn(X+Wd-590,Y+18,180,50,'HOW TO PLAY',()=>tutOpen(0),{fs:18,col:'#ffd27a'});
 if(fsAvail())btn(X+Wd-400,Y+18,196,50,fsEl()?'FULLSCREEN: ON':'FULLSCREEN: OFF',fsToggle,{fs:18,fill:fsEl()?'#a8401a':undefined,col:fsEl()?'#ffd27a':'#8a5a30'});
 btn(X+Wd-190,Y+18,160,50,SETRET==='scene'?'◀ STORY':SETRET==='battle'?'◀ BATTLE':'◀ BACK',()=>{CONFIRM=0;if(SETRET==='scene'){MODE='scene';SETRET='menu'}else if(SETRET==='battle')backToBattle();else goMenu()},{fs:20});
 if(NOTE&&TNOW-NOTE.t<1.6){c.fillStyle='#8af0a0';c.font=`bold 20px ${FONT}`;c.textAlign='right';c.fillText(NOTE.x,X+Wd-34,Y+62)}
 if(SURQ)surrenderAsk()}
// ---------- settings during battle (gear in the battle HUD) + SURRENDER ----------
// MODE becomes 'settings' with SETRET='battle'; the battle state is untouched (and auto battle waits) until ◀ BATTLE.
let SURQ=0;const BGEAR={x:938,y:10,w:54,h:44};
function battleGear(){const b=BGEAR,on=phase==='plan';c.save();c.globalAlpha=on?1:.45;c.fillStyle='rgba(20,10,8,.88)';c.strokeStyle='#c8963a';c.lineWidth=2.5;c.beginPath();c.roundRect(b.x,b.y,b.w,b.h,10);c.fill();c.stroke();
 c.translate(b.x+b.w/2,b.y+b.h/2);c.fillStyle='#f4ead6';c.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8,r=i%2?10:14;c.lineTo(Math.cos(a-.2)*r,Math.sin(a-.2)*r);c.lineTo(Math.cos(a+.2)*r,Math.sin(a+.2)*r)}c.closePath();c.fill();
 c.fillStyle='#2a160e';c.beginPath();c.arc(0,0,5,0,7);c.fill();c.restore()}
function gearHit(p){const b=BGEAR;return p.x>b.x-4&&p.x<b.x+b.w+4&&p.y>b.y-4&&p.y<b.y+b.h+6}
function openBattleSettings(){if(MODE!=='battle'||result||phase!=='plan')return 0;info&&closeInfo();drag=null;hover=null;SETRET='battle';SURQ=0;goSettings();return 1}
function backToBattle(){SURQ=0;CONFIRM=0;SETRET='menu';MODE='battle';if(AUTOB&&phase==='plan'&&!result)scheduleAuto()}
function surrender(){SURQ=0;CONFIRM=0;SETRET='menu';MODE='battle';info&&closeInfo();result='DEFEAT';phase='end';endWhy='The team gave up the battle.'}
function surrenderAsk(){c.fillStyle='rgba(0,0,0,.66)';c.fillRect(0,0,1280,720);BTNS.push({x:0,y:0,w:1280,h:720,fn:()=>{}});
 const X=390,Y=230,Wd=500,Hd=250;c.fillStyle='rgba(28,14,12,.98)';c.strokeStyle='#e04a3a';c.lineWidth=3;c.beginPath();c.roundRect(X,Y,Wd,Hd,16);c.fill();c.stroke();
 c.fillStyle='#f4ead6';c.font=`bold 34px ${FONT}`;c.textAlign='center';c.fillText('Give up this battle?',640,Y+66);
 c.fillStyle='#c8b48c';c.font=`18px ${FONT}`;c.fillText('It counts as a defeat. No rewards.',640,Y+102);
 btn(X+40,Y+150,190,64,'YES',surrender,{fs:26,fill:'#8a1a14',col:'#ffb0a0'});btn(X+Wd-230,Y+150,190,64,'NO',()=>{SURQ=0},{fs:26})}
let NOTE=null;function say2(x){NOTE={x,t:TNOW}}
window.__PW.battleSettings=openBattleSettings;window.__PW.surrenderNow=surrender;window.__PW.surrenderAsk=()=>{SURQ=1};
// ---------- cutscene player ----------
let SC=null;
function startStage(i){SC={i,stack:[{l:STORY_NODES[i],p:0}],bg:firstBG(i),node:null,shown:0,t0:TNOW,L:null,Rr:null,last:null,title:TNOW,done:{},hist:[]};
 if(i===0)SC.bg='07_rail_border';MODE='scene';bgCanvas(SC.bg);advance()}
function flag(c_){if(c_==='pipStay')return !!SAVE.pipStay;if(c_==='pipCame')return !SAVE.pipStay;return false}
function advance(){if(!SC)return;SC.choice=null;
 for(;;){const top=SC.stack[SC.stack.length-1];if(!top){stageClear();return}
  if(top.p>=top.l.length){SC.stack.pop();if(top.after)top.after();continue}
  const n=top.l[top.p++];
  if(n.t==='bg'){SC.bg=n.k;bgCanvas(n.k);continue}
  if(n.t==='if'){if(flag(n.c))SC.stack.push({l:n.nodes,p:0});continue}
  if(n.t==='topics'){const left=n.opts.map((o,i)=>i).filter(i=>!SC.done[o_(n,i)]);if(!left.length)continue;top.p--;SC.choice={kind:'topics',n,left};SC.shown=1e9;return}
  if(n.t==='choice'){SC.choice={kind:'choice',n};SC.shown=1e9;return}
  if(n.t==='battle'){startBattle(n.id);return}
  SC.node=n;SC.shown=0;SC.t0=TNOW;SC.autoAt=null;
  if(n.t==='say'){const pk=portraitKey(n);if(pk){if(SC.L&&SC.L.k.split('|')[0]===pk.split('|')[0]){SC.L={k:pk,t:SC.L.t};SC.side='L'}else if(SC.Rr&&SC.Rr.k.split('|')[0]===pk.split('|')[0]){SC.Rr={k:pk,t:SC.Rr.t};SC.side='R'}
    else{if(SC.side==='L'){SC.Rr={k:pk,t:TNOW};SC.side='R'}else{SC.L={k:pk,t:TNOW};SC.side='L'}}vnPortrait(pk)}else SC.side=null}
  SC.hist.push(n);
  // prewarm the next portrait
  const nx=top.l[top.p];if(nx&&nx.t==='say'){const k2=portraitKey(nx);if(k2)setTimeout(()=>vnPortrait(k2),30)}
  return}}
function o_(n,i){return n.opts[i]}
function cps(){return [28,55,110,1e6][SAVE.txt]}
function fullText(n){return n.t==='say'?n.x:n.x||''}
function sceneTap(){if(!SC||SC.choice)return;const n=SC.node;if(!n){advance();return}
 if(n.t==='end'){fadeTo(stageClear);return}
 const len=fullText(n).length+(n.tr?n.tr.length:0);if(SC.shown<len){SC.shown=1e9;return}advance()}
function skipScene(){if(!SC)return;// fast-forward to the next choice, battle, or the end
 for(let g=0;g<999;g++){if(SC.choice||MODE!=='scene')return;const n=SC.node;if(n&&n.t==='end')return;advance();if(MODE!=='scene')return}}
function stageClear(){const i=SC?SC.i:0;if(i+1>SAVE.cleared){SAVE.cleared=Math.min(11,i+1);saveGame()}if(!SAVE.got['s'+i]){SAVE.got['s'+i]=1;const rw=Object.assign({thimble:120},STAGE_RW[i]||{});giveItems(rw);toastItems(rw,'Stage '+(i+1)+' first clear');saveGame()}SC=null;SEL=Math.min(i+1,10);goStages();MODE='stages'}
function drawScene(){if(!SC){goStages();return}const n=SC.node;cover(bgCanvas(SC.bg));
 const lining=SC.i>=7&&SC.i<=9;if(lining){c.fillStyle='rgba(120,140,170,.08)';c.fillRect(0,0,1280,720)}
 const voice=n&&n.t==='say'&&n.w==='voice';
 if(n&&(n.t==='sub'||n.t==='end')){c.fillStyle='rgba(0,0,0,.6)';c.fillRect(0,0,1280,720)}
 // portraits
 const sp=n&&n.t==='say'?portraitKey(n):null;
 for(const [slot,x] of [['L',300],['Rr',980]]){const P=SC[slot];if(!P||n&&(n.t==='sub'||n.t==='end'))continue;const im=VNP[P.k];if(!im)continue;const act=sp&&P.k===sp;const k=Math.min(1,(TNOW-P.t)*4);
  c.save();c.globalAlpha=k;const dy=act?0:14;if(!act)c.filter='brightness(42%) saturate(70%)';c.drawImage(im,x-252+(1-k)*(slot==='L'?-40:40),46+dy,504,684);c.restore()}
 if(voice){c.save();c.globalAlpha=.18+.08*Math.sin(TNOW*30);c.fillStyle='#600';c.fillRect(0,0,1280,720);c.globalAlpha=.25;c.fillStyle='#ff4040';for(let i=0;i<14;i++){const y=(i*53+TNOW*240)%720;c.fillRect(0,y,1280,1.5)}c.restore()}
 // stage title card at scene start
 const ta=TNOW-SC.title;if(ta<2.6){const a=Math.min(1,ta*3,(2.6-ta)*2);c.save();c.globalAlpha=a;c.fillStyle='rgba(8,4,3,.82)';c.fillRect(0,250,1280,150);c.fillStyle='#f0c070';c.font=`bold 20px ${FONT}`;c.textAlign='center';c.fillText('STAGE '+(SC.i+1)+' · '+TAGS[STAGES[SC.i].tag][0],640,292);
  c.fillStyle='#f4ead6';c.font=`bold 46px ${FONT}`;c.fillText(STAGES[SC.i].n,640,346);c.fillStyle='#c8b48c';c.font=`italic 19px Georgia,serif`;c.fillText(STAGES[SC.i].loc,640,380);c.restore()}
 // top buttons
 btn(1080,14,84,40,SAVE.auto?'AUTO ●':'AUTO',()=>{SAVE.auto=SAVE.auto?0:1;saveGame()},{fs:16,fill:SAVE.auto?'#5a2a10':undefined});
 btn(1172,14,94,40,'SKIP ▶▶',skipScene,{fs:16});
 btn(984,14,88,40,'⚙ SET',()=>{SETRET='scene';goSettings()},{fs:16});
 btn(14,14,96,40,'◀ MENU',()=>fadeTo(()=>{SC=null;goStages()}),{fs:16});
 if(!n)return;
 // typewriter
 const L=fullText(n).length+(n.tr?n.tr.length:0);if(SC.shown<L){const s0=Math.floor(SC.shown);SC.shown+=cps()*.016;if(Math.floor(SC.shown)>s0&&SC.shown<L){const ch=(fullText(n)[Math.floor(SC.shown)]||' ');if(ch!==' ')sfxType(n.w)}}
 if(n.t==='sub'){c.fillStyle='#f0c070';c.font=`bold 44px ${FONT}`;c.textAlign='center';c.fillText(n.x.toUpperCase(),640,370);c.fillStyle='rgba(240,228,200,.6)';c.font=`16px ${FONT}`;c.fillText('tap to continue',640,410)}
 else if(n.t==='end'){drawEnding()}
 else if(n.x!=null){// dialogue box
  const bx=50,by=516,bw=1180,bh=188;c.save();c.fillStyle=voice?'rgba(30,4,6,.93)':n.t==='nar'?'rgba(10,8,12,.88)':'rgba(22,12,9,.93)';c.strokeStyle=voice?'#a01818':n.t==='nar'?'#6a6070':'#c8963a';c.lineWidth=3;c.beginPath();c.roundRect(bx,by,bw,bh,16);c.fill();c.stroke();c.restore();
  let shown=SC.shown;
  if(n.t==='say'){const nm=n.w==='voice'?'THE VOICE':n.n.toUpperCase();c.font=`bold 24px ${FONT}`;const nw=c.measureText(nm).width+40;const nx=SC.side==='R'?bx+bw-nw-30:bx+30;
   c.fillStyle=voice?'#7a0c10':NAMECOL[n.w]||'#8a4a20';c.beginPath();c.roundRect(nx,by-22,nw,42,10);c.fill();c.strokeStyle='#120806';c.lineWidth=2;c.stroke();c.fillStyle='#fff6e6';c.textAlign='center';c.fillText(nm,nx+nw/2,by+7)}
  c.textAlign='left';const tx=bx+36,maxW=bw-72;
  if(n.t==='nar'){c.fillStyle='#d8d0e0';c.font=`italic 23px Georgia,serif`}else if(voice){c.fillStyle='#ff6a6a';c.font=`25px Georgia,serif`}else if(n.w==='bob'){c.fillStyle='#ffe08a';c.font=`bold 30px ${FONT}`}else{c.fillStyle='#f6ecd8';c.font=`25px Georgia,serif`}
  const main=n.x.slice(0,Math.max(0,Math.floor(shown)));let y=by+(n.t==='say'?56:48);
  for(const l of wrap(main,maxW).slice(0,4)){c.fillText(l,tx,y);y+=34}
  if(n.tr){const rest=Math.max(0,Math.floor(shown)-n.x.length);if(rest>0){c.fillStyle='#f0c070';c.font=`italic 22px Georgia,serif`;for(const l of wrap('('+n.tr.slice(0,rest)+(rest>=n.tr.length?')':''),maxW).slice(0,3)){c.fillText(l,tx,y+4);y+=30}}}
  if(SC.shown>=L){const b=Math.sin(TNOW*6)*3;c.fillStyle='#f0c070';c.beginPath();c.moveTo(bx+bw-40,by+bh-28+b);c.lineTo(bx+bw-24,by+bh-28+b);c.lineTo(bx+bw-32,by+bh-18+b);c.fill();
   if(SAVE.auto&&!SC.choice){if(SC.autoAt==null)SC.autoAt=TNOW+1.1+L*.025;if(TNOW>SC.autoAt){SC.autoAt=1e9;advance()}}}}
 // choices
 if(SC.choice){c.fillStyle='rgba(0,0,0,.45)';c.fillRect(0,0,1280,720);const ch=SC.choice;
  const items=ch.kind==='topics'?ch.left.map(i=>({l:ch.n.opts[i],fn:()=>{SC.done[ch.n.opts[i]]=1;SC.choice=null;SC.stack.push({l:[{t:'say',w:'hl',n:'Halim',x:'Squeak?',tr:ch.n.opts[i]}].concat(ch.n.br[i]),p:0});advance()}})):
   ch.n.opts.map(o=>({l:o.l,fn:()=>{SAVE.pipStay=o.v;saveGame();SC.choice=null;const top=SC.stack[SC.stack.length-1];top.l=top.l.slice();top.l.splice(top.p,0,{t:'say',w:'hl',n:'Halim',x:o.say.split(' (')[0],tr:o.say.split(' (')[1].replace(')','')});advance()}}));
  c.fillStyle='#f0c070';c.font=`bold 22px ${FONT}`;c.textAlign='center';c.fillText(ch.kind==='topics'?'ASK THE CREW  ·  '+(ch.n.opts.length-ch.left.length)+' / '+ch.n.opts.length:'HALIM DECIDES',640,170);
  items.forEach((it,i)=>btn(340,196+i*80,600,64,it.l,it.fn,{fs:26,col:'#ffd27a'}))}}
const NAMECOL={bd:'#2a6a8a',ps:'#8c1a2c',wm:'#2a2e6a',hl:'#9a7a18',bob:'#a8701a',pip:'#4a6a3a',rw:'#6a4a2a',gk:'#5a3a20',os:'#3a3a5a',kt:'#5a5a7a',us:'#8a1420',m_bd:'#6a8aa0',m_ps:'#8a6a80',m_wm:'#6a6a9a',all:'#5a4a40',out:'#3a2a3a'};
function drawEnding(){const t=TNOW-SC.t0;c.fillStyle=`rgba(250,246,236,${Math.min(.9,t*.6)})`;c.fillRect(0,0,1280,720);if(t<.8)return;const a=Math.min(1,(t-.8)*1.5);c.save();c.globalAlpha=a;
 c.fillStyle='#2a1a12';c.font=`bold 40px ${FONT}`;c.textAlign='center';c.fillText('CHAPTER 1: STRINGS AT DUSK',640,92);c.font=`bold 26px ${FONT}`;c.fillStyle='#a8401a';c.fillText('COMPLETE',640,128);
 ['lantern','umbrella','spool'].forEach((k,i)=>{const im=mysteryCard(k);c.save();c.translate(330+i*310,400);c.rotate((i-1)*.05);c.shadowColor='rgba(0,0,0,.4)';c.shadowBlur=20;c.drawImage(im,-110,-173,220,346);c.restore()});
 c.fillStyle='#5a4a3a';c.font=`italic 18px Georgia,serif`;c.fillText('Three applications received. The Director will review them.',640,620);c.font=`15px ${FONT}`;c.fillText('tap to return to the stage list',640,690);c.restore()}
// ---------- battle bridge ----------
function startBattle(id){BCUR=BTL[id];BCUR.id=id;BCUR.waves=null;FARMRUN=null;const st=STAGES[SC.i];BCUR.wave=st.tag==='btl2'?(id==='b6'?'1/2':'2/2'):'1/1';
 for(const k of new Set(BCUR.foes))buildEnemy(k);battleBG(BCUR.bg);applySpeed();MODE='battle';result=null;U=[];phase='loadout';
 Object.assign(CAM,{x:682,y:300,z:1,tx:682,ty:300,tz:1,lock:0,mode:'all'});openLoadout()}
// final-boss intro (bossintro.js): plays after BEGIN BATTLE, before turn 1, when the stage has BCUR.intro (key into BOSS_INTRO). Retry plays it again.
let INTROK=0;
function bossIntroGate(again){const k=BCUR&&BCUR.intro;if(INTROK||!k||FARMRUN||typeof playBossIntro!=='function'||typeof BOSS_INTRO==='undefined'||!BOSS_INTRO[k]||cutSkip()){INTROK=0;return false}
 phase='load';U=[];SLOTS=[];(window.__CUTLOG=window.__CUTLOG||[]).push('intro:'+k);playBossIntro(BOSS_INTRO[k],()=>{if(MODE!=='battle')return;INTROK=1;again()});return true}
window.__PW.skipCut=()=>{if(window.__BISEEK)window.__BISEEK(99);if(window.__CSSEEK)window.__CSSEEK(999)};
window.__PW.noCut=v=>{CUTSKIP=v?1:0};
// ---------- HOW TO PLAY: 3-screen tutorial (canvas overlay) ----------
// Opens once, the first time the player reaches the hub or stage select after Stage 1 (SAVE.tut).
// Replay: Settings > HOW TO PLAY. Never opens by itself under automation (navigator.webdriver) or __PW.noCut.
let TUT=null;
const TUTP=[
 {h:'Coins & Clash',q:['bd','Baldric','Whaaaat ho! Fear not the coin, friend. Heads or tails, JUSTICE lands upright!'],
  b:['Every skill has a Base Power, a Coin Power and one or more coins.','Each coin that lands Heads adds its Coin Power. Tails adds nothing.','Drag your skill onto an enemy skill to Clash. The higher total wins, the loser loses a coin, and both flip again until one side runs out.','The winner strikes with the coins it has left. Enemy skills you leave alone hit you unopposed.','Resolve raises the chance of Heads. Tap a portrait to use Defense instead.']},
 {h:'Statuses',q:['wm','Whisperwyn','Keep the Count up. Then let it tick.'],
  b:['Potency (left number) is how hard a status bites.','Count (right number) is how many more times it bites. Each bite uses 1 Count; at 0 it is gone.','Hitting a target that already has the status usually adds to both numbers.','Match the status to the foe: Fracture loves slow brutes, Bleed loves busy attackers.']},
 {h:'Identities, Extract & the Hub',q:['ps','Patcheson','Hm hm. At the palace the servants chose my costumes. Here I may choose my own.'],
  b:['An Identity is a Patch wearing a borrowed style: new skills and a new passive. Equip one under Patches.','Extract weaves new Identities with Silver Thimbles. Duplicates become Character Shards.','Dispense trades Character Shards for Identities you are still missing.','Drive holds the story, side stages and the Farm (EXP and Thimbles). Theater keeps a record of every foe.']}];
function tutOpen(p){TUT={p:Math.max(0,Math.min(2,p|0)),t:TNOW}}
function tutClose(){TUT=null;SAVE.tut=1;saveGame()}
function tutNext(){if(!TUT)return;if(TUT.p>=2)tutClose();else{TUT.p++;TUT.t=TNOW}}
function tutAuto(){if(TUT||SAVE.tut||TRANS||SAVE.cleared<1)return;
 if((typeof navigator!=='undefined'&&navigator.webdriver)||CUTSKIP)return;
 if((isHub()&&MODE!=='settings')||MODE==='stages')tutOpen(0)}
function tutBul(lines,x,y,w,fs){let yy=y;c.textAlign='left';
 for(const t of lines){c.font=`${fs}px ${FONT}`;const L=wrap(t,w-26);c.fillStyle='#e8a030';c.beginPath();c.arc(x+7,yy-fs*.35,4.5,0,7);c.fill();
  c.fillStyle='#f4ead6';L.forEach((l,i)=>c.fillText(l,x+24,yy+i*(fs+6)));yy+=L.length*(fs+6)+12}return yy}
function tutCoinRow(x,y,faces,sz){faces.forEach((f,i)=>{const im=f==='H'?IMG.cH:f==='T'?IMG.cT:IMG.cB;if(im)c.drawImage(im,x+i*(sz+6),y,sz,sz)})}
function tutArt0(X,Y){// a single clash, worked out
 const side=(y,lab,col,nm,B,C,faces)=>{c.fillStyle='rgba(12,6,4,.7)';c.strokeStyle=col;c.lineWidth=2.5;c.beginPath();c.roundRect(X,y,470,128,12);c.fill();c.stroke();
  c.fillStyle=col;c.font=`bold 15px ${FONT}`;c.textAlign='left';c.fillText(lab,X+16,y+26);c.fillStyle='#f4ead6';c.font=`bold 20px ${FONT}`;c.fillText(nm,X+16,y+52);
  c.fillStyle='#c8b48c';c.font=`15px ${FONT}`;c.fillText('Base '+B+'  ·  Coin +'+C+'  ·  '+faces.length+' coins',X+16,y+76);
  tutCoinRow(X+16,y+86,faces,34);const h=faces.filter(f=>f==='H').length,tot=B+C*h;
  c.fillStyle='#c8b48c';c.font=`16px ${FONT}`;c.textAlign='right';c.fillText(B+(h?' + '+C+' × '+h:'')+' =',X+392,y+112);
  c.fillStyle=col;c.font=`bold 46px ${FONT}`;c.fillText(tot,X+456,y+114);return tot};
 const a=side(Y,'YOUR SKILL','#ffd27a','Shoulder Check',3,3,['H','H']);
 c.fillStyle='#e04040';c.font=`bold 30px ${FONT}`;c.textAlign='center';c.fillText('VS',X+235,Y+164);
 const b=side(Y+184,'ENEMY SKILL','#ff8a6a','Quay Rat · Pipe Swing',4,2,['H','T']);
 c.fillStyle='#8af0a0';c.font=`bold 19px ${FONT}`;c.textAlign='left';c.fillText(a+' beats '+b+': the enemy loses a coin.',X,Y+352);
 c.fillStyle='#c8b48c';c.font=`16px ${FONT}`;c.fillText('Flip again until one side has no coins left.',X,Y+378);
 tutCoinRow(X+330,Y+330,['H','B'],32)}
function tutArt1(X,Y){// the four main statuses with Potency / Count
 const SR=[['Burn',6,2,'Burns at the end of every turn.'],['Bleed',4,3,'Bleeds each time the bearer attacks with a coin.'],['Fracture',8,2,'Cracks each time the bearer is hit by a coin.'],['Dread',5,2,'Drains Resolve when hit. At −45 Resolve it hurts instead.']];
 SR.forEach(([k,p,n,d],i)=>{const y=Y+i*94;c.fillStyle='rgba(12,6,4,.7)';c.strokeStyle=(ST[k]&&ST[k].col)||'#c8963a';c.lineWidth=2;c.beginPath();c.roundRect(X,y,470,84,12);c.fill();c.stroke();
  if(typeof drawStatusGrid==='function')drawStatusGrid(X+12,y+10,[[k,p,n]],{size:56,cols:1,gx:110});
  c.fillStyle=(ST[k]&&ST[k].col)||'#f4ead6';c.font=`bold 22px ${FONT}`;c.textAlign='left';c.fillText(k,X+130,y+32);
  c.fillStyle='#e8dcc6';c.font=`16px ${FONT}`;wrap(d,320).slice(0,2).forEach((l,j)=>c.fillText(l,X+130,y+56+j*20))})}
function tutArt2(X,Y){// identity cards + hub tabs
 ['bd','ps','wm'].forEach((k,i)=>{const im=idCardImg(k);c.save();c.translate(X+30+i*148,Y+(i===1?0:14));c.rotate((i-1)*.05);c.drawImage(im,0,0,124,195);c.restore()});
 c.fillStyle='#c8b48c';c.font=`italic 16px Georgia,serif`;c.textAlign='center';c.fillText('One Patch, many costumes. The person underneath stays the same.',X+235,Y+234);
 const T=[['window','Window'],['sinners','Patches'],['drive','Drive'],['theater','Theater'],['extract','Extract'],['dispense','Dispense']];
 T.forEach(([k,l],i)=>{const x=X+(i%3)*160,y=Y+256+Math.floor(i/3)*70;c.fillStyle='#3a2418';c.strokeStyle='#6a4a2a';c.lineWidth=1.5;c.beginPath();c.roundRect(x,y,150,60,6);c.fill();c.stroke();
  navIcon(k,x+34,y+30,'#ffe0a0');c.fillStyle='#f4ead6';c.font=`bold 18px ${FONT}`;c.textAlign='left';c.fillText(l,x+64,y+37)})}
function drawTut(){if(!TUT)return;c.setTransform(R,0,0,R,0,0);const P=TUTP[TUT.p],k=Math.min(1,(TNOW-TUT.t)*5);
 c.fillStyle='rgba(6,3,2,.84)';c.fillRect(0,0,1280,720);
 BTNS.push({x:0,y:0,w:1280,h:720,fn:tutNext});// tap anywhere: next
 c.save();c.globalAlpha=k;c.translate(0,(1-k)*16);
 const X=90,Y=34,Wd=1100,Hd=652;c.fillStyle='rgba(28,18,14,.97)';c.strokeStyle='#c8963a';c.lineWidth=3;c.beginPath();c.roundRect(X,Y,Wd,Hd,18);c.fill();c.stroke();
 c.fillStyle='#ffd27a';c.font=`bold 16px ${FONT}`;c.textAlign='left';c.fillText('HOW TO PLAY  ·  '+(TUT.p+1)+' / 3',X+34,Y+40);
 c.fillStyle='#f4ead6';c.font=`bold 38px ${FONT}`;c.fillText(P.h,X+34,Y+84);c.fillStyle='#4a2e1c';c.fillRect(X+34,Y+100,Wd-68,2);
 [tutArt0,tutArt1,tutArt2][TUT.p](X+34,Y+124);
 tutBul(P.b,X+550,Y+144,Wd-584,19);
 // speaker line
 const [sk,sn,sq]=P.q,qy=Y+470;c.fillStyle='rgba(12,6,4,.75)';c.strokeStyle='#6a4a2a';c.lineWidth=1.5;c.beginPath();c.roundRect(X+550,qy,Wd-584,86,12);c.fill();c.stroke();
 const im=vnPortrait(sk);c.save();c.beginPath();c.roundRect(X+558,qy+8,70,70,10);c.clip();c.fillStyle='#2a1a12';c.fillRect(X+558,qy+8,70,70);c.drawImage(im,X+558-62,qy+8-14,194,264);c.restore();
 c.fillStyle='#ffd27a';c.font=`bold 15px ${FONT}`;c.textAlign='left';c.fillText(sn,X+642,qy+26);c.fillStyle='#f4ead6';c.font=`italic 17px Georgia,serif`;wrap(sq,Wd-584-110).slice(0,3).forEach((l,i)=>c.fillText(l,X+642,qy+48+i*21));
 c.restore();
 // controls (all ≥ 44 px tall)
 for(let i=0;i<3;i++){c.fillStyle=i===TUT.p?'#ffd27a':'#5a4030';c.beginPath();c.arc(640+(i-1)*26,Y+Hd-36,i===TUT.p?7:5,0,7);c.fill()}
 btn(X+Wd-150,Y+14,126,48,'SKIP ×',tutClose,{fs:18});
 if(TUT.p>0)btn(X+34,Y+Hd-64,170,52,'◀ BACK',()=>{TUT.p--;TUT.t=TNOW},{fs:20});
 btn(X+Wd-244,Y+Hd-64,210,52,TUT.p<2?'NEXT ▶':'GOT IT ▶',tutNext,{fs:22,fill:'#a8401a',col:'#ffd27a'})}
window.__PW.tut=p=>{if(p==null||p<0)TUT=null;else tutOpen(p)};window.__PW.tutPage=()=>TUT?TUT.p:-1;
let RES=null;
function resultShow(){if(!RES){RES={t:TNOW,rw:null};const win=result==='VICTORY';
  if(win){RES.bexp=battleExp(BCUR.lv||1);for(const k of ['bd','ps','wm'])addExp(k,RES.bexp);saveGame()}
  if(win&&FARMRUN){const t=FARMRUN.tier;const rw=farmRoll(t);SAVE.farmWon[t.id]=1;giveItems(rw);FARMRUN.bexp+=RES.bexp;FARMRUN.done++;for(const k in rw)FARMRUN.gain[k]+=rw[k];RES.rw=rw;saveGame();
   if(AUTOB&&FARMRUN.done<FARMRUN.total)RES.autoNext=TNOW+2.2}
  else if(win&&!FARMRUN&&!SAVE.got[BCUR.id]){SAVE.got[BCUR.id]=1;RES.rw=BATTLE_RW[BCUR.id];RES.first=1;giveItems(RES.rw);saveGame()}}
 const t=TNOW-RES.t;c.fillStyle=`rgba(0,0,0,${Math.min(.72,t*1.4)})`;c.fillRect(0,0,W,H);
 const win=result==='VICTORY';c.save();c.globalAlpha=Math.min(1,t*2);c.fillStyle=win?'#f0d070':'#ff6060';c.font=`bold 88px ${FONT}`;c.textAlign='center';c.lineWidth=10;c.strokeStyle='#120806';c.strokeText(result,W/2,210);c.fillText(result,W/2,210);
 c.fillStyle='#f4ead6';c.font=`bold 26px ${FONT}`;c.fillText(BCUR.n+(FARMRUN?'  ·  Run '+Math.min(FARMRUN.done+(win?0:1),FARMRUN.total)+' / '+FARMRUN.total:''),W/2,256);if(endWhy){c.fillStyle='#e8d8c0';c.font=`italic 21px Georgia,serif`;c.fillText(endWhy,W/2,292)}
 c.fillStyle='#c8b48c';c.font=`18px ${FONT}`;c.fillText('Turns: '+turn+'   ·   Survivors: '+alive('ally').length+' / 3',W/2,324);
 if(RES.rw){c.fillStyle='#ffd27a';c.font=`bold 21px ${FONT}`;c.fillText(RES.first?'FIRST CLEAR REWARD':'REWARD',W/2,356);itemRow(W/2,392,RES.rw,1.1)}
 if(RES.bexp){c.fillStyle='#8af0a0';c.font=`bold 15px ${FONT}`;c.textAlign='center';c.font=`bold 18px ${FONT}`;c.fillText('+'+RES.bexp+' battle EXP for each contractor',W/2,RES.rw?432:362)}
 c.restore();
 if(t<.7)return;const Y=452;
 if(FARMRUN){const more=FARMRUN.done<FARMRUN.total;
  if(win&&more){btn(W/2-320,Y,300,66,'NEXT RUN ▶',farmNext,{fs:28,fill:'#a8401a',col:'#ffd27a'});btn(W/2+20,Y,300,66,'STOP HERE',farmFinish,{fs:26});
   if(RES.autoNext){const left=Math.max(0,RES.autoNext-TNOW);c.fillStyle='#c8b48c';c.font=`15px ${FONT}`;c.textAlign='center';c.fillText('Auto battle: next run in '+left.toFixed(1)+'s',W/2,Y+90);if(left<=0){RES.autoNext=null;farmNext()}}}
  else if(win)btn(W/2-150,Y,300,66,'FINISH ▶',farmFinish,{fs:28,fill:'#a8401a',col:'#ffd27a'});
  else{btn(W/2-320,Y,300,66,'RETRY',()=>{RES=null;result=null;restart()},{fs:28,fill:'#a8401a',col:'#ffd27a'});btn(W/2+20,Y,300,66,'END FARMING',farmFinish,{fs:26})}
  return}
 if(BCUR.sideId){if(win)btn(W/2-150,Y,300,66,'STAGE SELECT ▶',()=>{RES=null;result=null;fadeTo(goStages)},{fs:28,fill:'#a8401a',col:'#ffd27a'});else{btn(W/2-320,Y,300,66,'RETRY',()=>{RES=null;result=null;openLoadout()},{fs:28,fill:'#a8401a',col:'#ffd27a'});btn(W/2+20,Y,300,66,'STAGE SELECT',()=>{RES=null;result=null;fadeTo(goStages)},{fs:26})}return}
 if(win)btn(W/2-150,Y,300,66,'CONTINUE ▶',()=>{RES=null;result=null;MODE='scene';SC.node=null;advance();if(MODE==='scene')SC.title=-99},{fs:30,fill:'#a8401a',col:'#ffd27a'});
 else{btn(W/2-320,Y,300,66,'RETRY',()=>{RES=null;result=null;openLoadout()},{fs:28,fill:'#a8401a',col:'#ffd27a'});btn(W/2+20,Y,300,66,'STAGE SELECT',()=>{RES=null;result=null;fadeTo(goStages)},{fs:26})}}
// ---------- loop + input for screens ----------
function drawHubContent(){if(MODE==='menu')drawMenu();else if(MODE==='settings')drawSettings();else if(MODE==='chars')drawChars();else if(MODE==='char')drawChar();else if(MODE==='storage')drawStorage();else if(MODE==='loom')drawLoom();else if(MODE==='drive')drawDrive();else if(MODE==='idsel')drawIdSel();else if(MODE==='theater')drawTheater()}
function drawScreens(){c=MC;c.setTransform(R,0,0,R,0,0);BTNS=[];TNOW=(performance.now()-T0)/1000;
 if(MODE==='boot'){c.fillStyle='#0c0606';c.fillRect(0,0,1280,720);c.fillStyle='#f4ead6';c.font=`28px ${FONT}`;c.textAlign='center';c.fillText('Loading…',640,360)}
 else if(MODE==='title')drawTitle();else if(isHub())drawHub(drawHubContent);else if(MODE==='stages')drawStages();else if(MODE==='settings')drawSettings();else if(MODE==='scene')drawScene();else if(MODE==='farm')drawFarm();else if(MODE==='weave')drawWeave();else if(MODE==='char')drawChar();else if(MODE==='idsel')drawIdSel();
 bgmTick(CHRET&&(MODE==='char'||MODE==='idsel')?'battle':MODE)
 tutAuto();if(TUT)drawTut();
 drawToast();drawTrans()}
cv.addEventListener('pointerup',e=>{if(TRANS)return;const p=pt(e);
 if(MODE==='battle'){if(result||phase==='loadout'){for(let i=BTNS.length-1;i>=0;i--){const b=BTNS[i];if(p.x>b.x&&p.x<b.x+b.w&&p.y>b.y&&p.y<b.y+b.h){sfxClick();b.fn();return}}}return}
 if(STDRAG)return;for(let i=BTNS.length-1;i>=0;i--){const b=BTNS[i];const q=b.loc?{x:(p.x-HX)/HS,y:p.y/HS}:p;if(q.x>b.x&&q.x<b.x+b.w&&q.y>b.y&&q.y<b.y+b.h){if(b.w<1200)sfxClick();b.fn();return}}
 if(MODE==='scene')sceneTap()});
cv.addEventListener('pointermove',e=>{if(MODE!=='battle'){const p=pt(e);ptr.x=p.x;ptr.y=p.y}});

// ---------- phone viewport fit + fullscreen ----------
// Fit the 16:9 canvas to the area the browser really shows (mobile 100vh is taller than the visible
// viewport when a toolbar is on screen) and letterbox it in the middle. #ov and pointer mapping read
// cv.getBoundingClientRect(), so they follow automatically.
const SAFE=document.getElementById('safe'),FSB=document.getElementById('fsb');let FITK='';
function viewSize(){let w=window.innerWidth,h=window.innerHeight;const vv=window.visualViewport;
 if(vv&&vv.scale<1.05){w=Math.min(w,Math.round(vv.width));h=Math.min(h,Math.round(vv.height))}
 const cs=SAFE?getComputedStyle(SAFE):null,n=v=>parseFloat(v)||0;
 const pl=cs?n(cs.paddingLeft):0,pr=cs?n(cs.paddingRight):0,pt_=cs?n(cs.paddingTop):0,pb=cs?n(cs.paddingBottom):0;
 return {x:pl,y:pt_,w:Math.max(160,w-pl-pr),h:Math.max(90,h-pt_-pb)}}
function fitGame(force){const v=viewSize(),k=v.x+','+v.y+','+v.w+','+v.h;if(k===FITK&&!force)return;FITK=k;
 const s=Math.min(v.w/16,v.h/9),cw=Math.floor(s*16),ch=Math.floor(s*9);
 Object.assign(cv.style,{position:'fixed',width:cw+'px',height:ch+'px',left:Math.round(v.x+(v.w-cw)/2)+'px',top:Math.round(v.y+(v.h-ch)/2)+'px',maxWidth:'none',maxHeight:'none'});
 if(ov.style.display==='block')fitOv();placeFs()}
function fsEl(){return document.fullscreenElement||document.webkitFullscreenElement||null}
function fsAvail(){const d=document;if(!(d.fullscreenEnabled||d.webkitFullscreenEnabled))return false;
 try{if(matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches)return false}catch(e){}return true}
async function fsToggle(){const d=document,e=d.documentElement;
 try{if(fsEl()){await (d.exitFullscreen||d.webkitExitFullscreen).call(d)}
  else{if(e.requestFullscreen)await e.requestFullscreen({navigationUI:'hide'});else if(e.webkitRequestFullscreen)e.webkitRequestFullscreen();
   try{await screen.orientation.lock('landscape')}catch(_){}}}catch(_){}
 setTimeout(()=>fitGame(1),120);setTimeout(()=>fitGame(1),600)}
const FS_IN='<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#f0d48a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6"/></svg>';
const FS_OUT='<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#f0d48a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3v6H3M21 9h-6V3M15 21v-6h6M3 15h6v6"/></svg>';
function placeFs(){if(!FSB)return;const show=fsAvail()&&(MODE==='title'||isHub())&&ov.style.display!=='block';
 FSB.style.display=show?'flex':'none';if(!show)return;const on=!!fsEl(),ic=on?'out':'in';
 if(FSB.dataset.ic!==ic){FSB.dataset.ic=ic;FSB.innerHTML=on?FS_OUT:FS_IN;FSB.setAttribute('aria-label',on?'Exit fullscreen':'Fullscreen');FSB.title=on?'Exit fullscreen':'Fullscreen'}
 const r=cv.getBoundingClientRect();// in a side letterbox bar when there is room, else the canvas top-left corner (empty on title and hub)
 FSB.style.left=Math.round(r.left>=54?r.left-50:r.left+6)+'px';FSB.style.top=Math.round(r.top+6)+'px'}
if(FSB)FSB.addEventListener('click',e=>{e.stopPropagation();sfxClick();fsToggle()});
['resize','orientationchange','fullscreenchange','webkitfullscreenchange'].forEach(ev=>window.addEventListener(ev,()=>{fitGame(1);setTimeout(()=>fitGame(1),300)}));
['fullscreenchange','webkitfullscreenchange'].forEach(ev=>document.addEventListener(ev,()=>{fitGame(1);setTimeout(()=>fitGame(1),300)}));
if(window.visualViewport)window.visualViewport.addEventListener('resize',()=>fitGame());
setTimeout(()=>{fitGame(1);setInterval(()=>{fitGame();placeFs()},250)},0);
