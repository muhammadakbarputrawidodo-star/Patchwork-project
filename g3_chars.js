// ---------- CHARACTER: roster grid + detail page ----------
const ROSTER=['bd','ps','wm'];
const CHCOL={bd:'#3a8ab8',ps:'#c83a4c',wm:'#5a62c8'};
const CHEL={bd:'petir',ps:'cahaya',wm:'es'};
const BIO={bd:['Signed the Patchwork Company contract as if it were an oath of fealty, and has introduced himself as a knight to every door, dog and debt collector in Low Quay since.','Charges first. Narrates his own deeds out loud. Apologises to the walls he breaks.','Favourite thing: a fair duel. Least favourite thing: being told there is no such thing.'],
 ps:['The self-crowned Jester King. Speaks softly, laughs at the wrong moments, and treats every disaster as a show worth a good seat.','Nobody at the company knows where the crown came from, and every answer given so far has been different.','Favourite thing: an audience. Least favourite thing: an empty room.'],
 wm:['The Puppeteer. Blunt, tired, and usually the only one who has read the fine print of the contract.','Those strings notice things long before anyone else does, which is useful, and exhausting.','Favourite thing: quiet. Least favourite thing: being proven right about the bad thing.']};
let CTAB='sum',CDET=0,CLV=null,CSK=0,CHRET=null;// CHRET='loadout': character screens were opened from the pre-battle team screen
function goChars(){MODE='chars';CLV=null;ov.style.display='none';ov.innerHTML=''}
function openChar(k){CSEL=k;CTAB='sum';CLV=null;MODE='char'}
// portrait crops
const CCROP={};
const ARTCROP={bd_gk:[330,40,520,812],ps_op:[300,90,600,937],wm_us:[315,40,420,656]};
function idCardArt(id){const ck='id_'+id;if(CCROP[ck])return CCROP[ck];const I=IDENT[id],A=artImg(id);if(!A)return cardArtBase(I.ch);CCROP[ck]=offR(256,400,()=>{const q=ARTCROP[id];c.drawImage(A,q[0],q[1],q[2],q[3],0,0,256,400)});return CCROP[ck]}
function cardArt(k){const id=eqId(k);if(IDENT[id].art&&artImg(id))return idCardArt(id);return cardArtBase(k)}
function cardArtBase(k){if(CCROP['b_'+k])return CCROP['b_'+k];const im=vnPortrait(k),s=im.width/560;CCROP['b_'+k]=offR(256,400,()=>{const g=c.createLinearGradient(0,0,0,400);g.addColorStop(0,CHCOL[k]);g.addColorStop(1,'#120c0a');c.fillStyle=g;c.fillRect(0,0,256,400);
 c.globalAlpha=.18;c.strokeStyle='#fff';c.lineWidth=10;for(let i=-4;i<8;i++){c.beginPath();c.moveTo(i*60,400);c.lineTo(i*60+260,0);c.stroke()}c.globalAlpha=1;
 c.drawImage(im,110*s,40*s,340*s,532*s,0,0,256,400)});return CCROP['b_'+k]}
function lockedArt(i){const k='lk'+(i%3);if(CCROP[k])return CCROP[k];CCROP[k]=offR(256,400,()=>{c.fillStyle='#1a1614';c.fillRect(0,0,256,400);c.fillStyle='#2a2420';c.beginPath();c.arc(128,140,62,0,7);c.fill();c.beginPath();c.moveTo(20,400);c.quadraticCurveTo(30,230,128,222);c.quadraticCurveTo(226,230,236,400);c.fill();
 c.fillStyle='#4a4038';c.font=`bold 90px ${FONT}`;c.textAlign='center';c.fillText('?',128,172)});return CCROP[k]}
function elemDot(el,x,y,r){c.save();c.translate(x,y);c.fillStyle=ELEM[el].dk;c.beginPath();c.arc(0,0,r+3,0,7);c.fill();c.strokeStyle=ELEM[el].col;c.lineWidth=2.5;c.stroke();c.drawImage(plateFor(el),-r*1.5,-r*1.5,r*3,r*3);c.restore()}
function navBar(active){const items=[['STORY',()=>fadeTo(goStages),'story'],['CHARACTER',()=>fadeTo(goChars),'chars'],['FARM',()=>{if(SAVE.cleared>=3)fadeTo(goFarm);else say2m('Clear Story Stage 3 to open the Farm')},'farm'],['THE LOOM',()=>fadeTo(goLoom),'loom'],['STORAGE',()=>fadeTo(goStorage),'storage']];
 items.forEach(([lab,fn,key],i)=>{const x=650+i*122,y=604,w=114,h=100,on=key===active,hov=ptr&&ptr.x>x&&ptr.x<x+w&&ptr.y>y&&ptr.y<y+h;c.save();
  const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,on?'#a8401a':hov?'#4a2a16':'#3a2416');g.addColorStop(1,on?'#5a1a08':'#1e120c');c.fillStyle=g;c.strokeStyle=on?'#ffd27a':'#8a6a40';c.lineWidth=on?3.5:2;c.beginPath();c.roundRect(x,y,w,h,10);c.fill();c.stroke();
  const cx=x+w/2,cy=y+40;
  if(key==='story'){c.fillStyle='#e8d8b8';c.beginPath();c.moveTo(cx-30,cy-18);c.quadraticCurveTo(cx-12,cy-24,cx,cy-16);c.lineTo(cx,cy+20);c.quadraticCurveTo(cx-12,cy+12,cx-30,cy+18);c.closePath();c.fill();c.beginPath();c.moveTo(cx+30,cy-18);c.quadraticCurveTo(cx+12,cy-24,cx,cy-16);c.lineTo(cx,cy+20);c.quadraticCurveTo(cx+12,cy+12,cx+30,cy+18);c.closePath();c.fillStyle='#c8b48c';c.fill()}
  else if(key==='chars')c.drawImage(idCardImg('bd'),cx-20,cy-30,40,63);
  else if(key==='farm')c.drawImage(itemIcon('t2',64),cx-28,cy-28,56,56);
  else if(key==='loom')c.drawImage(itemIcon('thimble',64),cx-28,cy-28,56,56);
  else c.drawImage(bagImg(),cx-30,cy-30,60,60);
  c.fillStyle=on?'#ffd27a':'#f4ead6';c.font=`bold 15px ${FONT}`;c.textAlign='center';c.fillText(lab,cx,y+h-12);c.restore();if(!on)BTNS.push({x,y,w,h,fn})})}
function companyPanel(){const x=24,y=604,w=610,h=100;c.fillStyle='rgba(20,12,8,.96)';c.strokeStyle='#8a6a40';c.lineWidth=2;c.beginPath();c.roundRect(x,y,w,h,10);c.fill();c.stroke();
 c.fillStyle='#c8963a';c.beginPath();c.roundRect(x+12,y+12,92,76,8);c.fill();c.fillStyle='#1a0e08';c.font=`bold 13px ${FONT}`;c.textAlign='center';c.fillText('CHAPTER',x+58,y+36);c.font=`bold 40px ${FONT}`;c.fillText('1',x+58,y+78);
 c.textAlign='left';c.fillStyle='#f4ead6';c.font=`bold 18px ${FONT}`;c.fillText('Patchwork Company · Low Quay',x+120,y+32);
 const p=SAVE.cleared;c.fillStyle='#2a1a12';c.beginPath();c.roundRect(x+120,y+44,250,12,6);c.fill();c.fillStyle='#e8a030';c.beginPath();c.roundRect(x+120,y+44,Math.max(12,250*p/11),12,6);c.fill();
 c.fillStyle='#c8b48c';c.font=`13px ${FONT}`;c.fillText(p+' / 11 stages',x+120,y+78);
 c.drawImage(itemIcon('thimble',64),x+390,y+20,40,40);c.fillStyle='#f4ead6';c.font=`bold 20px ${FONT}`;c.fillText((SAVE.inv.thimble||0).toLocaleString('en-US'),x+434,y+48);c.fillStyle='#c8b48c';c.font=`12px ${FONT}`;c.fillText('Silver Thimble',x+434,y+66)}
// ---------- roster ----------
function rosterCard(k,x,y,w,h,hov,o){const nf=o.nf||17,tf=o.tf||11;c.drawImage(cardArt(k),x,y,w,h);const g=c.createLinearGradient(0,y+h-70,0,y+h);g.addColorStop(0,'rgba(10,6,4,0)');g.addColorStop(1,'rgba(10,6,4,.95)');c.fillStyle=g;c.fillRect(x,y+h-70,w,70);
 c.strokeStyle=hov?'#ffe8a0':'#c8963a';c.lineWidth=hov?3.5:2.5;c.strokeRect(x,y,w,h);
 c.fillStyle='rgba(12,8,6,.85)';c.beginPath();c.roundRect(x+6,y+6,58,24,5);c.fill();c.fillStyle='#ffd27a';c.font=`bold 15px ${FONT}`;c.textAlign='left';c.fillText('Lv.'+String(charLv(k)).padStart(2,'0'),x+11,y+24);
 elemDot(CHEL[k],x+w-20,y+20,13);
 c.fillStyle='#f4ead6';c.font=`bold ${nf}px ${FONT}`;c.textAlign='center';c.fillText(CH[k].n,x+w/2,y+h-tf-15);c.fillStyle='#c8b48c';c.font=`${tf}px ${FONT}`;{const I=curId(k);c.fillText('★'.repeat(I.star)+' '+I.title,x+w/2,y+h-10,w-8)}
 const nd=SAVE.inv.t1||SAVE.inv.t2||SAVE.inv.t3||SAVE.inv.t4;if(nd&&charLv(k)<LVMAX){c.fillStyle='#e8442a';c.beginPath();c.arc(x+w-4,y+h-4,7,0,7);c.fill()}}
function drawChars(){cover(bgCanvas('06_bobbin_dawn'));c.fillStyle='rgba(10,6,4,.84)';c.fillRect(0,0,1280,720);
 btn(20,18,120,46,'◀ BACK',()=>fadeTo(goMenu),{fs:20});c.fillStyle='#f4ead6';c.font=`bold 34px ${FONT}`;c.textAlign='left';c.fillText('CHARACTER',160,52);c.fillStyle='#c8b48c';c.font=`italic 17px Georgia,serif`;c.fillText('Tap a contractor to level up, read skills, and set the deck.',395,52);
 // sidebar
 c.fillStyle='rgba(28,16,10,.96)';c.strokeStyle='#8a6a40';c.lineWidth=2;c.beginPath();c.roundRect(24,84,180,128,10);c.fill();c.stroke();c.fillStyle='#c8b48c';c.font=`bold 12px ${FONT}`;c.textAlign='center';c.fillText('COMPANY',114,102);
 if(LOGO)c.drawImage(LOGO,49,106,130,99);
 ['CHAPTER 1','CHAPTER 2','CHAPTER 3'].forEach((t,i)=>{const y=226+i*56,on=i===0;c.fillStyle=on?'#5a2a10':'rgba(26,16,10,.9)';c.strokeStyle=on?'#ffd27a':'#4a3a2a';c.lineWidth=on?3:1.5;c.beginPath();c.roundRect(24,y,180,46,8);c.fill();c.stroke();
  c.fillStyle=on?'#ffd27a':'#7a6a5a';c.font=`bold 17px ${FONT}`;c.textAlign='left';c.fillText(t,40,y+29);if(!on)lockIcon(182,y+26,.5)});
 c.fillStyle='#8a7a6a';c.font=`12px ${FONT}`;c.textAlign='left';wrap('More contractors join in later chapters.',170).forEach((l,i)=>c.fillText(l,28,410+i*16));
 // main panel
 const PX=218,PY=84,PW=866,PH=504;frameBox(PX,PY,PW,PH);c.fillStyle='rgba(22,14,10,.98)';c.fillRect(PX,PY,PW,PH);
 c.fillStyle='#3a2416';c.fillRect(PX,PY,PW,40);c.fillStyle='#ffd27a';c.font=`bold 18px ${FONT}`;c.textAlign='left';c.fillText('CONTRACTORS',PX+16,PY+27);c.fillStyle='#c8b48c';c.font=`14px ${FONT}`;c.fillText('3 / 12 hired',PX+160,PY+27);
 btn(PX+PW-140,PY+5,130,30,CDET?'« Details':'Details »',()=>{CDET=CDET?0:1},{fs:14,fill:CDET?'#5a2a10':undefined});
 for(let i=0;i<12;i++){const col=i%6,row=Math.floor(i/6),x=PX+14+col*142,y=PY+52+row*226,w=130,h=214,k=ROSTER[i];const hov=k&&ptr&&ptr.x>x&&ptr.x<x+w&&ptr.y>y&&ptr.y<y+h;
  c.save();if(hov)c.translate(0,-4);c.fillStyle='#0e0806';c.fillRect(x-3,y-3,w+6,h+6);
  if(k){rosterCard(k,x,y,w,h,hov,{});
   if(CDET){c.fillStyle='rgba(10,6,4,.82)';c.fillRect(x,y+36,w,92);c.fillStyle='#f4ead6';c.font=`bold 13px ${FONT}`;c.textAlign='left';const lv=charLv(k);[['HP',hpAt(k,lv)],['Speed',CH[k].spd.join('–')],['Def Lv',lv+CH[k].defM],['Skills',(CH[k].t1.concat(CH[k].t2).filter(owned).length)+' / 6']].forEach(([a,b],j)=>{c.fillStyle='#c8b48c';c.fillText(a,x+10,y+56+j*20);c.fillStyle='#f4ead6';c.textAlign='right';c.fillText(b,x+w-10,y+56+j*20);c.textAlign='left'})}
   BTNS.push({x,y,w,h,fn:()=>fadeTo(()=>openChar(k),260)})}
  else{c.globalAlpha=.75;c.drawImage(lockedArt(i),x,y,w,h);c.globalAlpha=1;c.strokeStyle='#3a3028';c.lineWidth=2;c.strokeRect(x,y,w,h);lockIcon(x+w/2,y+h-52,.6);c.fillStyle='#6a5a4a';c.font=`bold 13px ${FONT}`;c.textAlign='center';c.fillText('NOT HIRED',x+w/2,y+h-14)}
  c.restore()}
 // right column: deck elements of the whole team
 const RX=1098,RW=158;c.fillStyle='rgba(28,16,10,.96)';c.strokeStyle='#8a6a40';c.lineWidth=2;c.beginPath();c.roundRect(RX,84,RW,394,10);c.fill();c.stroke();
 c.fillStyle='#ffd27a';c.font=`bold 13px ${FONT}`;c.textAlign='center';c.fillText('TEAM DECK',RX+RW/2,106);c.fillStyle='#c8b48c';c.font=`11px ${FONT}`;c.fillText('cards per element',RX+RW/2,122);
 const cnt={};for(const k of ROSTER){const L=LOAD[k];[[L.t1,3],[L.t2,2],[CH[k].t3,1]].forEach(([s,n])=>{const e=SK[s].el;cnt[e]=(cnt[e]||0)+n})}
 Object.keys(ELEM).filter(e=>e!=='netral').forEach((e,i)=>{const y=148+i*40;elemDot(e,RX+28,y,13);c.fillStyle=cnt[e]?'#f4ead6':'#5a4a3a';c.font=`bold 15px ${FONT}`;c.textAlign='left';c.fillText(ELEM[e].name,RX+50,y+5);c.font=`bold 18px ${FONT}`;c.textAlign='right';c.fillText(cnt[e]||0,RX+RW-14,y+6)});
 btn(RX,490,RW,98,'IDENTITY',()=>fadeTo(()=>goIdSel()),{fs:22,fill:'#7a2a8a',col:'#f0c0ff'});
  if(NOTE&&TNOW-NOTE.t<2){c.fillStyle='#ffb080';c.font=`bold 16px ${FONT}`;c.textAlign='left';c.fillText(NOTE.x,232,598)}}
// ---------- scrollable text box (wheel + drag) ----------
let CSCR=0,CSCRK='',SCRB=null,SCRD=null;
function scrollBox(key,x,y,w,h,items,o){const fs=o.fs,lh=o.lh,tw=w-18;if(key!==CSCRK){CSCRK=key;CSCR=0}
 c.save();c.font=`${fs}px ${FONT}`;const L=[];let tot=0;for(const it of items){tot+=it.gap||0;for(const l of wrap(it.t,tw)){L.push({l,col:it.col,y:tot});tot+=lh}}
 const max=Math.max(0,Math.ceil(tot-h+lh*.35));CSCR=Math.max(0,Math.min(max,CSCR));
 c.beginPath();c.rect(x,y,w,h);c.clip();c.textAlign='left';for(const q of L){const yy=y+q.y-CSCR+fs;if(yy>y-lh&&yy<y+h+lh){c.fillStyle=q.col;c.fillText(q.l,x,yy)}}c.restore();
 if(max>0){c.save();if(CSCR<max){const g=c.createLinearGradient(0,y+h-22,0,y+h);g.addColorStop(0,'rgba(30,20,14,0)');g.addColorStop(1,'rgba(30,20,14,.9)');c.fillStyle=g;c.fillRect(x,y+h-22,w-12,22)}
  c.fillStyle='rgba(255,255,255,.12)';c.beginPath();c.roundRect(x+w-7,y,6,h,3);c.fill();const th=Math.max(24,h*h/(h+max)),ty=y+(h-th)*CSCR/max;c.fillStyle='#c8963a';c.beginPath();c.roundRect(x+w-8,ty,8,th,4);c.fill();c.restore()}
 SCRB={x,y,w,h,max}}
function scrP(e){const p=pt(e);return isHub()?{x:(p.x-HX)/HS,y:p.y/HS}:p}
function inScr(p){return SCRB&&SCRB.max>0&&p.x>SCRB.x-10&&p.x<SCRB.x+SCRB.w+10&&p.y>SCRB.y&&p.y<SCRB.y+SCRB.h}
cv.addEventListener('pointerdown',e=>{if(MODE!=='char'&&MODE!=='idsel')return;const p=scrP(e);SCRD=inScr(p)?{y:p.y,s:CSCR}:null});
cv.addEventListener('pointermove',e=>{if(!SCRD||(MODE!=='char'&&MODE!=='idsel'))return;const dy=scrP(e).y-SCRD.y;if(Math.abs(dy)>8)STDRAG=1;if(SCRB)CSCR=Math.max(0,Math.min(SCRB.max,SCRD.s-dy))});
cv.addEventListener('pointerup',()=>{SCRD=null});cv.addEventListener('pointercancel',()=>{SCRD=null});
cv.addEventListener('wheel',e=>{if((MODE!=='char'&&MODE!=='idsel')||!inScr(scrP(e)))return;e.preventDefault();CSCR=Math.max(0,Math.min(SCRB.max,CSCR+e.deltaY*.5))},{passive:false});
// ---------- detail ----------
const ROMAN=['','I','II','III'];
function iconHeart(x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#e8584a';c.beginPath();c.moveTo(0,8);c.bezierCurveTo(-14,-2,-10,-14,0,-6);c.bezierCurveTo(10,-14,14,-2,0,8);c.fill();c.restore()}
function iconBoot(x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#e0a050';c.beginPath();c.moveTo(-6,-12);c.lineTo(4,-12);c.lineTo(4,2);c.lineTo(12,6);c.lineTo(12,11);c.lineTo(-8,11);c.closePath();c.fill();c.strokeStyle='#e0a050';c.lineWidth=2;for(let i=0;i<3;i++){c.beginPath();c.moveTo(-18,-6+i*6);c.lineTo(-10,-6+i*6);c.stroke()}c.restore()}
function iconShield(x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#8ab0d8';c.beginPath();c.moveTo(0,-12);c.lineTo(11,-8);c.lineTo(9,4);c.quadraticCurveTo(5,10,0,13);c.quadraticCurveTo(-5,10,-9,4);c.lineTo(-11,-8);c.closePath();c.fill();c.restore()}
function sideIcon(x,y,kind,fn){const hov=ptr&&ptr.x>x&&ptr.x<x+56&&ptr.y>y&&ptr.y<y+56;c.save();c.fillStyle=hov?'#4a3a2a':'#2a221c';c.strokeStyle='#c8b48c';c.lineWidth=2.5;c.beginPath();c.roundRect(x,y,56,56,8);c.fill();c.stroke();
 c.translate(x+28,y+28);c.strokeStyle='#e8dcc4';c.fillStyle='#e8dcc4';c.lineWidth=4;c.lineCap='round';c.lineJoin='round';
 if(kind==='back'){c.beginPath();c.moveTo(14,0);c.lineTo(-12,0);c.moveTo(-2,-10);c.lineTo(-12,0);c.lineTo(-2,10);c.stroke()}
 else if(kind==='info'){c.font=`bold 30px Georgia,serif`;c.textAlign='center';c.fillText('i',0,11)}
 else if(kind==='prev'||kind==='next'){const d=kind==='prev'?-1:1;c.beginPath();c.moveTo(-6*d,-12);c.lineTo(6*d,0);c.lineTo(-6*d,12);c.stroke()}
 else if(kind==='book'){c.lineWidth=2.5;c.strokeRect(-12,-14,24,28);c.beginPath();c.moveTo(-6,-6);c.lineTo(6,-6);c.moveTo(-6,0);c.lineTo(6,0);c.moveTo(-6,6);c.lineTo(2,6);c.stroke()}
 c.restore();BTNS.push({x,y,w:56,h:56,fn})}
function skillDisc(sk,cx,cy,r,cnt,o={}){const S=SK[sk];c.save();
 const E=ELEM[S.el];c.fillStyle='#0e0a08';c.beginPath();c.arc(cx,cy,r+5,0,7);c.fill();if(!o.lock){c.fillStyle=E.dk;c.globalAlpha=.55;c.beginPath();c.arc(cx,cy,r+2,0,7);c.fill();c.globalAlpha=1}c.strokeStyle=o.lock?'#4a4038':E.col;c.lineWidth=3;c.beginPath();c.arc(cx,cy,r+5,0,7);c.stroke();
 c.save();c.beginPath();c.arc(cx,cy,r,0,7);c.clip();if(o.lock)c.globalAlpha=.35;c.drawImage(ICONSALL[sk],cx-r*1.1,cy-r*1.1,r*2.2,r*2.2);c.restore();
 if(!S.sup&&!o.lock){c.fillStyle='#f4ead6';c.font=`bold ${Math.round(r*.62)}px ${FONT}`;c.textAlign='right';c.lineWidth=5;c.strokeStyle='#0e0a08';c.strokeText(S.B,cx-r-8,cy+r*.22);c.fillText(S.B,cx-r-8,cy+r*.22);
  c.fillStyle=ELEM[S.el].dk;c.strokeStyle=ELEM[S.el].col;c.lineWidth=2;c.beginPath();c.roundRect(cx-18,cy-r-14,36,20,4);c.fill();c.stroke();c.fillStyle='#fff';c.font=`bold 13px ${FONT}`;c.textAlign='center';c.fillText('+'+S.C,cx,cy-r+1)}
 if(cnt!=null){c.fillStyle='#f4ead6';c.font=`bold 16px ${FONT}`;c.textAlign='left';c.fillText(cnt,cx+r+8,cy+r*.5)}
 if(!S.sup&&!o.lock){const n=S.nc;for(let i=0;i<n;i++){const x=cx-(n-1)*9+i*18,y=cy+r+16;c.fillStyle='#c8963a';c.beginPath();c.arc(x,y,7,0,7);c.fill();c.strokeStyle='#5a3a10';c.lineWidth=1.5;c.stroke();c.fillStyle='#f0d080';c.beginPath();c.arc(x,y,3,0,7);c.fill()}}
 if(o.lock)lockIcon(cx,cy+4,.7);c.restore()}
function lvSim(k,sel){let lv=SAVE.lv[k],ex=SAVE.exp[k];let add=0;for(const it in sel)add+=sel[it]*ITEMS[it].exp;ex+=add;while(lv<LVMAX&&ex>=expNeed(lv)){ex-=expNeed(lv);lv++}if(lv>=LVMAX)ex=0;return{lv,ex,add}}
function drawChar(){SCRB=null;const k=CSEL,d=CH[k],lv=charLv(k),L=LOAD[k];
 // art side
 const g=c.createLinearGradient(0,0,640,720);g.addColorStop(0,'#3c3632');g.addColorStop(1,'#12100e');c.fillStyle=g;c.fillRect(0,0,640,720);
 c.save();c.globalAlpha=.25;const rg=c.createRadialGradient(340,300,40,340,300,380);rg.addColorStop(0,CHCOL[k]);rg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=rg;c.fillRect(0,0,640,720);c.globalAlpha=.07;c.strokeStyle='#fff';c.lineWidth=26;for(let i=-3;i<10;i++){c.beginPath();c.moveTo(i*90,720);c.lineTo(i*90+420,0);c.stroke()}c.restore();
 c.fillStyle='rgba(255,255,255,.05)';c.font=`bold 150px ${FONT}`;c.textAlign='center';c.fillText(d.n.toUpperCase(),340,700);
 const lf=LVFX&&TNOW-LVFX.t<1.4?TNOW-LVFX.t:null;const I=curId(k),AR=artImg(eqId(k));c.save();if(lf!=null){c.shadowColor='#ffd27a';c.shadowBlur=50*(1.4-lf)}if(AR){c.save();c.beginPath();c.rect(0,0,640,720);c.clip();const sc=Math.max(640/AR.width,720/AR.height);const FC={bd_gk:[600,430],ps_op:[600,560],wm_us:[525,300]}[eqId(k)];c.drawImage(AR,Math.min(0,Math.max(640-AR.width*sc,320-FC[0]*sc)),Math.min(0,Math.max(720-AR.height*sc,330-FC[1]*sc)),AR.width*sc,AR.height*sc);c.restore()}else c.drawImage(vnPortrait(k),60,6,560,760);c.restore();
 if(lf!=null){c.save();c.globalAlpha=Math.min(1,1.4-lf);c.fillStyle='#ffd27a';c.font=`bold 60px ${FONT}`;c.textAlign='center';c.lineWidth=9;c.strokeStyle='#2a1208';c.strokeText('LEVEL UP!',340,300-lf*40);c.fillText('LEVEL UP!',340,300-lf*40);c.restore()}
 const ix=ROSTER.indexOf(k);sideIcon(14,14,'back',()=>fadeTo(CHRET?teamBack:goChars,260));sideIcon(84,14,'info',()=>openCharSkills(k));
 sideIcon(14,84,'prev',()=>{CSEL=ROSTER[(ix+2)%3];CLV=null});sideIcon(14,154,'next',()=>{CSEL=ROSTER[(ix+1)%3];CLV=null});sideIcon(14,224,'book',()=>{CTAB='pro'});
 // status plate
 c.fillStyle='rgba(14,10,8,.9)';c.beginPath();c.roundRect(14,598,612,108,10);c.fill();c.strokeStyle='#5a4030';c.lineWidth=2;c.stroke();
 const tag=(x,y,t)=>{c.fillStyle='#5a3a1a';c.strokeStyle='#c8963a';c.lineWidth=1.5;c.beginPath();c.roundRect(x,y,110,26,5);c.fill();c.stroke();c.fillStyle='#ffd27a';c.font=`bold 14px ${FONT}`;c.textAlign='center';c.fillText(t,x+55,y+18)};
 tag(24,586,'Status');tag(370,586,'Passive');
 iconHeart(40,648,1.4);c.fillStyle='#f4ead6';c.font=`bold 26px ${FONT}`;c.textAlign='left';c.fillText(hpAt(k,lv),58,658);
 iconBoot(150,648,1.2);c.fillText(d.spd[0]+' – '+d.spd[1],172,658);
 iconShield(268,648,1.4);c.fillText(lv+d.defM,290,658);
 c.fillStyle='#8a7a6a';c.font=`12px ${FONT}`;c.fillText('HP',58,684);c.fillText('Speed',172,684);c.fillText('Defense Lv',290,684);
 const P=PASS[k];if(ICONSALL[P.icon])c.drawImage(ICONSALL[P.icon],378,620,64,64);c.fillStyle='#f4ead6';c.font=`bold 17px ${FONT}`;c.textAlign='left';c.fillText(P.n,452,646,168);c.fillStyle='#c8b48c';c.font=`12px ${FONT}`;c.fillText('Tap the Passive tab',452,668);
 BTNS.push({x:370,y:600,w:256,h:100,fn:()=>{CTAB='pas'}});
 // info side
 const X=640;c.fillStyle='#1c120c';c.fillRect(X,0,640,720);c.strokeStyle='#5a3a1c';c.lineWidth=6;c.strokeRect(X+3,3,634,714);c.strokeStyle='#c8963a';c.lineWidth=1.5;c.strokeRect(X+10,10,620,700);
 // name banner
 const bg2=c.createLinearGradient(X+60,0,X+620,0);bg2.addColorStop(0,'#e8b048');bg2.addColorStop(1,'#a8701a');c.fillStyle=bg2;c.beginPath();c.moveTo(X+70,30);c.lineTo(X+610,30);c.lineTo(X+596,88);c.lineTo(X+70,88);c.closePath();c.fill();c.strokeStyle='#3a2008';c.lineWidth=3;c.stroke();
 c.fillStyle='#1a0e06';c.font=`bold 34px ${FONT}`;c.textAlign='left';{const I=curId(k);c.font=`bold ${I.n.length>16?24:34}px ${FONT}`;c.fillText(I.n,X+120,68,440);c.font=`bold 14px ${FONT}`;c.fillStyle='#3a2008';c.fillText('★'.repeat(I.star)+'  '+I.title,X+122,84)}
 c.fillStyle='#120c0a';c.beginPath();c.arc(X+64,58,42,0,7);c.fill();c.strokeStyle='#e8b048';c.lineWidth=4;c.stroke();c.save();c.beginPath();c.arc(X+64,58,38,0,7);c.clip();c.drawImage(cardArt(k),X+24,18,80,125);c.restore();
 c.fillStyle='#c8b48c';c.font=`13px ${FONT}`;c.textAlign='left';c.fillText('Elements · '+curId(k).el,X+120,108);
 // level row
 c.fillStyle='#c8b48c';c.font=`bold 18px ${FONT}`;c.fillText('LV',X+30,160);c.fillStyle='#f4ead6';c.font=`bold 50px ${FONT}`;c.fillText(lv,X+60,168);
 const need=expNeed(lv),ex=SAVE.exp[k];c.fillStyle='#c8b48c';c.font=`13px ${FONT}`;c.textAlign='right';c.fillText(lv>=LVMAX?'MAX':ex+' / '+need,X+290,148);
 c.fillStyle='#2a1a12';c.fillRect(X+140,156,150,10);c.fillStyle='#e8442a';c.fillRect(X+140,156,150*(lv>=LVMAX?1:Math.min(1,ex/need)),10);
 const lvh=ptr&&ptr.x>X+304&&ptr.x<X+474&&ptr.y>124&&ptr.y<176;c.save();const lg=c.createLinearGradient(0,124,0,176);lg.addColorStop(0,lv>=LVMAX?'#5a5048':'#ffd050');lg.addColorStop(1,lv>=LVMAX?'#3a3028':'#d88a10');c.fillStyle=lg;c.beginPath();c.roundRect(X+304,124,170,52,6);c.fill();c.strokeStyle=lvh?'#fff':'#5a3008';c.lineWidth=3;c.stroke();
 c.fillStyle='#2a1204';c.font=`bold 21px ${FONT}`;c.textAlign='center';c.fillText(lv>=LVMAX?'Max Level':'Level Up ⇑',X+389,157);c.restore();if(lv<LVMAX)BTNS.push({x:X+304,y:124,w:170,h:52,fn:()=>{CLV={t1:0,t2:0,t3:0,t4:0}}});
 const sk='sh_'+k;c.fillStyle='rgba(40,26,16,.95)';c.strokeStyle='#8a6a40';c.lineWidth=2;c.beginPath();c.roundRect(X+486,124,128,52,6);c.fill();c.stroke();c.drawImage(itemIcon(sk,64),X+490,128,44,44);c.fillStyle='#f4ead6';c.font=`bold 20px ${FONT}`;c.textAlign='left';c.fillText(SAVE.inv[sk]||0,X+540,152);c.fillStyle='#c8b48c';c.font=`11px ${FONT}`;c.fillText('Shards ▸',X+540,168);
 BTNS.push({x:X+486,y:124,w:128,h:52,fn:()=>{if(CHRET)say2m('Shards are traded at Dispense, after the battle');else fadeTo(()=>{goLoom();LTAB='ex'})}});
 // tabs
 [['sum','Summary','#e8862a'],['skl','Skill','#e8dcc4'],['pas','Passive','#c83a3a'],['pro','Profile','#4a9ad8']].forEach(([id,t,col],i)=>{const x=X+30+i*148,y=196,on=CTAB===id;c.fillStyle=on?'#2a1a10':'#140c08';c.strokeStyle=col;c.lineWidth=on?4:2;c.beginPath();c.roundRect(x,y,136,44,4);c.fill();c.stroke();
  c.fillStyle=on?'#fff':'#c8b8a0';c.font=`bold 19px ${FONT}`;c.textAlign='center';c.fillText(t,x+68,y+29);if(on){c.fillStyle=col;c.beginPath();c.moveTo(x+60,y+50);c.lineTo(x+76,y+50);c.lineTo(x+68,y+58);c.fill()}BTNS.push({x,y,w:136,h:44,fn:()=>{CTAB=id}})});
 c.strokeStyle='#5a3a1c';c.lineWidth=2;c.beginPath();c.moveTo(X+24,266);c.lineTo(X+616,266);c.stroke();
 const fake={lv,st:{}};
 if(CTAB==='sum'){c.fillStyle='#ffd27a';c.font=`bold 15px ${FONT}`;c.textAlign='left';c.fillText('BATTLE DECK',X+30,292);c.fillStyle='#8a7a6a';c.font=`12px ${FONT}`;c.fillText('6 cards · change in the Skill tab',X+150,292);
  [[L.t1,'×3',1],[L.t2,'×2',2],[d.t3,'×1',3],[d.def,'DEF','D']].forEach(([s,n,t],i)=>{const cx=X+102+i*144,cy=360;skillDisc(s,cx,cy,40,n);c.fillStyle='#c8b48c';c.font=`bold 14px Georgia,serif`;c.textAlign='center';c.fillText(t==='D'?'Defense':ROMAN[t],cx,cy+80);c.fillStyle='#f4ead6';c.font=`bold 13px ${FONT}`;c.fillText(SK[s].n,cx,cy+98,136)});
  c.strokeStyle='#3a2a1c';c.beginPath();c.moveTo(X+24,478);c.lineTo(X+616,478);c.stroke();
  c.fillStyle='#ffd27a';c.font=`bold 15px ${FONT}`;c.textAlign='left';c.fillText(lv<LVMAX?'NEXT LEVEL':'STATS',X+30,504);const nx=Math.min(LVMAX,lv+1);
  const rows=[['HP',hpAt(k,lv),hpAt(k,nx)],['Defense Level',lv+d.defM,nx+d.defM],['Offense Lv · Tier I',offLv(fake,SK[L.t1]),offLv({lv:nx,st:{}},SK[L.t1])],['Offense Lv · Tier II',offLv(fake,SK[L.t2]),offLv({lv:nx,st:{}},SK[L.t2])],['Offense Lv · Tier III',offLv(fake,SK[d.t3]),offLv({lv:nx,st:{}},SK[d.t3])]];
  rows.forEach(([a,v,v2],i)=>{const y=534+i*30;c.fillStyle=i%2?'rgba(255,255,255,.02)':'rgba(255,255,255,.05)';c.fillRect(X+24,y-20,592,28);c.fillStyle='#c8b48c';c.font=`16px ${FONT}`;c.textAlign='left';c.fillText(a,X+36,y);c.fillStyle='#f4ead6';c.font=`bold 17px ${FONT}`;c.textAlign='right';c.fillText(v,X+430,y);if(lv<LVMAX&&v2!==v){c.fillStyle='#8af0a0';c.fillText('→ '+v2,X+520,y)}});
  c.fillStyle='#8a7a6a';c.font=`12px ${FONT}`;c.textAlign='left';c.fillText('Big number = Base Power · tag = Coin Power · dots = coins',X+30,698)}
 else if(CTAB==='skl'){const I=curId(k),list=[[I.t1,'Skill 1 · ×3 in deck'],[I.t2,'Skill 2 · ×2 in deck'],[I.t3,'Skill 3 · ×1 in deck'],[I.def,'Defense']];CSK=Math.min(CSK,3);
  c.fillStyle='#ffd27a';c.font=`bold 15px ${FONT}`;c.textAlign='left';c.fillText(I.n.toUpperCase(),X+30,292,420);btn(X+470,272,146,30,'IDENTITY ▸',()=>fadeTo(()=>goIdSel(k)),{fs:14,fill:'#7a2a8a',col:'#f0c0ff'});
  list.forEach(([s2,lab],i)=>{const cx=X+96+i*148,cy=352,on=CSK===i;if(on){c.fillStyle='rgba(255,210,122,.12)';c.beginPath();c.roundRect(cx-70,cy-58,140,150,10);c.fill();c.strokeStyle='#ffd27a';c.lineWidth=2;c.stroke()}skillDisc(s2,cx,cy,36);c.fillStyle=on?'#ffd27a':'#c8b48c';c.font=`bold 12px ${FONT}`;c.textAlign='center';c.fillText(lab,cx,cy+68,136);BTNS.push({x:cx-70,y:cy-58,w:140,h:150,fn:()=>{CSK=i}})});
  const S=SK[list[CSK][0]],y0=452;c.fillStyle='rgba(30,20,14,.92)';c.beginPath();c.roundRect(X+24,y0,592,252,10);c.fill();c.strokeStyle='#6a4a2a';c.lineWidth=1.5;c.stroke();
  c.fillStyle='#f4ead6';c.font=`bold 26px ${FONT}`;c.textAlign='left';c.fillText(S.n,X+40,y0+31,560);
  c.fillStyle='#c8b48c';c.font=`17px ${FONT}`;c.fillText((S.def?DEFN[S.def]:S.sup?'Support':TYPEN[S.type])+' · '+ELEM[S.el].name+(S.sup?'':' · Base '+S.B+' · Coin +'+S.C+' · '+S.nc+' coin'+(S.nc>1?'s':''))+(S.wt>1?' · Atk Weight '+S.wt:'')+(S.def||S.sup?'':' · Offense Lv '+offLv(fake,S)),X+40,y0+56,560);
  const items=[];(S.d||[]).forEach((p,i)=>items.push({t:p.replace(/^× /,''),col:p.startsWith('×')?'#d8cbb0':'#f4ead6',gap:i?8:0}));
  scrollBox('skl|'+k+'|'+eqId(k)+'|'+CSK,X+34,y0+66,576,180,items,{fs:23,lh:30})}
 else if(CTAB==='pas'){const P=PASS[k];if(ICONSALL[P.icon])c.drawImage(ICONSALL[P.icon],X+30,288,96,96);c.fillStyle='#f4ead6';c.font=`bold 26px ${FONT}`;c.textAlign='left';c.fillText(P.n,X+142,326);c.fillStyle='#c83a3a';c.font=`bold 13px ${FONT}`;c.fillText('PASSIVE · always active',X+142,350);
  scrollBox('pas|'+k+'|'+eqId(k),X+30,396,580,300,P.d.map((p,i)=>({t:p,col:i?'#d8cbb0':'#f4ead6',gap:i?14:0})),{fs:24,lh:32})}
 else{c.drawImage(idCardImg(k),X+30,284,170,268);c.fillStyle='#4a9ad8';c.font=`bold 13px ${FONT}`;c.textAlign='left';c.fillText('PERSONNEL FILE',X+220,298);c.fillStyle='#f4ead6';c.font=`bold 22px ${FONT}`;c.fillText(d.n+' · '+d.sub.split(' · ')[0],X+220,326,390);
  let y=362;BIO[k].forEach(p=>{c.fillStyle='#d8cbb0';c.font=`15px ${FONT}`;wrap(p,390).forEach(l=>{c.fillText(l,X+220,y);y+=22});y+=10});
  c.fillStyle='#8a7a6a';c.font=`13px ${FONT}`;c.fillText('Contract: Patchwork Company · Chapter 1',X+30,590);c.fillText('Elements: '+d.sub.split(' · ')[1],X+30,612)}
 if(CLV)drawLvPop(k);
 if(NOTE&&TNOW-NOTE.t<2){c.fillStyle='#ffb080';c.font=`bold 16px ${FONT}`;c.textAlign='center';c.fillText(NOTE.x,960,256)}}
function drawLvPop(k){BTNS=[];SCRB=null;c.fillStyle='rgba(0,0,0,.62)';c.fillRect(0,0,1280,720);BTNS.push({x:0,y:0,w:1280,h:720,fn:()=>{}});
 const X=330,Y=110,W=620,H=500;frameBox(X,Y,W,H);c.fillStyle='#1c120c';c.fillRect(X,Y,W,H);c.fillStyle='#3a2416';c.fillRect(X,Y,W,48);c.fillStyle='#ffd27a';c.font=`bold 22px ${FONT}`;c.textAlign='left';c.fillText('LEVEL UP · '+CH[k].n,X+18,Y+32);
 btn(X+W-54,Y+6,44,36,'✕',()=>{CLV=null},{fs:20});
 const sim=lvSim(k,CLV),lv=charLv(k);
 c.fillStyle='#c8b48c';c.font=`14px ${FONT}`;c.textAlign='left';c.fillText('Tap a material to add it. Tap − to take one back.',X+20,Y+76);
 ITK.forEach((it,i)=>{const x=X+20+i*146,y=Y+92,w=136,h=168,have=SAVE.inv[it]||0,n=CLV[it];const can=n<have&&lvSim(k,CLV).lv<LVMAX;c.fillStyle=n?'#3a2010':'rgba(36,24,16,.95)';c.strokeStyle=n?'#ffd27a':'#6a4a2a';c.lineWidth=n?3:1.5;c.beginPath();c.roundRect(x,y,w,h-40,8);c.fill();c.stroke();
  c.drawImage(itemIcon(it,64),x+w/2-36,y+8,72,72);c.fillStyle='#f4ead6';c.font=`bold 14px ${FONT}`;c.textAlign='center';c.fillText(ITEMS[it].n,x+w/2,y+96,w-8);c.fillStyle='#a89878';c.font=`12px ${FONT}`;c.fillText('+'+ITEMS[it].exp+' EXP · own '+have,x+w/2,y+114,w-6);
  if(n){c.fillStyle='#e8442a';c.beginPath();c.arc(x+w-10,y+10,16,0,7);c.fill();c.fillStyle='#fff';c.font=`bold 15px ${FONT}`;c.fillText(n,x+w-10,y+15)}
  if(can)BTNS.push({x,y,w,h:h-40,fn:()=>{CLV[it]++}});btn(x+w/2-30,y+h-32,60,30,'−',()=>{CLV[it]=Math.max(0,CLV[it]-1)},{fs:20,dis:n?0:1})});
 // preview
 const py=Y+290;c.fillStyle='rgba(255,255,255,.04)';c.fillRect(X+20,py,W-40,100);c.fillStyle='#c8b48c';c.font=`bold 14px ${FONT}`;c.textAlign='left';c.fillText('RESULT',X+36,py+26);
 c.fillStyle='#f4ead6';c.font=`bold 40px ${FONT}`;c.fillText('Lv '+lv,X+36,py+74);c.fillStyle='#ffd27a';c.fillText('→',X+156,py+74);c.fillStyle=sim.lv>lv?'#8af0a0':'#f4ead6';c.fillText('Lv '+sim.lv,X+206,py+74);
 const nd=expNeed(sim.lv);c.fillStyle='#2a1a12';c.fillRect(X+360,py+44,220,12);c.fillStyle='#e8a030';c.fillRect(X+360,py+44,220*(sim.lv>=LVMAX?1:sim.ex/nd),12);c.fillStyle='#c8b48c';c.font=`13px ${FONT}`;c.textAlign='right';c.fillText(sim.lv>=LVMAX?'MAX LEVEL':sim.ex+' / '+nd+' EXP',X+580,py+32);
 c.textAlign='left';c.fillText('+'+sim.add+' EXP  ·  HP '+hpAt(k,lv)+' → '+hpAt(k,sim.lv),X+360,py+80);
 btn(X+20,Y+H-70,180,52,'AUTO FILL',()=>{const s={t1:0,t2:0,t3:0,t4:0};const tgt=Math.min(LVMAX,lv+1);for(const it of ITK){while(lvSim(k,s).lv<tgt&&s[it]<(SAVE.inv[it]||0))s[it]++}CLV=s},{fs:18});
 btn(X+210,Y+H-70,150,52,'CLEAR',()=>{CLV={t1:0,t2:0,t3:0,t4:0}},{fs:18});
 btn(X+370,Y+H-70,230,52,'CONFIRM',()=>{const lv0=SAVE.lv[k];for(const it of ITK){const n=CLV[it];if(!n)continue;SAVE.inv[it]-=n;addExp(k,n*ITEMS[it].exp)}saveGame();CLV=null;if(SAVE.lv[k]>lv0){LVFX={t:TNOW};say2(CH[k].n+' reached Lv '+SAVE.lv[k]+'!')}},{fs:22,fill:'#a8401a',col:'#ffd27a',dis:sim.add?0:1})}

// ---------- IDENTITY select ----------
let IDCH='bd',IDSEL=null;
function goIdSel(k){MODE='idsel';if(k)IDCH=k;IDSEL=eqId(IDCH);ov.style.display='none';ov.innerHTML=''}
function drawIdSel(){SCRB=null;cover(bgCanvas('06_bobbin_dawn'));c.fillStyle='rgba(10,6,4,.86)';c.fillRect(0,0,1280,720);
 btn(20,18,120,46,'◀ BACK',()=>fadeTo(CHRET?()=>{const t=CTAB;openChar(IDCH);CTAB=t}:goChars),{fs:20});c.fillStyle='#f4ead6';c.font=`bold 34px ${FONT}`;c.textAlign='left';c.fillText('IDENTITY',160,52);c.fillStyle='#c8b48c';c.font=`italic 17px Georgia,serif`;c.fillText('Choose the costume and fighting style each contractor wears into battle.',340,52);
 ROSTER.forEach((k,i)=>{const y=84+i*84,on=IDCH===k;c.fillStyle=on?'#5a2a10':'rgba(26,16,10,.9)';c.strokeStyle=on?'#ffd27a':'#4a3a2a';c.lineWidth=on?3:1.5;c.beginPath();c.roundRect(24,y,180,74,10);c.fill();c.stroke();
  c.drawImage(IMG['por_'+k],30,y+5,64,64);c.fillStyle=on?'#ffd27a':'#f4ead6';c.font=`bold 18px ${FONT}`;c.textAlign='left';c.fillText(CH[k].n,100,y+32);c.fillStyle='#c8b48c';c.font=`12px ${FONT}`;c.fillText('Lv '+charLv(k)+' · '+IDLIST.filter(id=>IDENT[id].ch===k&&idOwned(id)).length+' owned',100,y+54);
  BTNS.push({x:24,y,w:180,h:74,fn:()=>{IDCH=k;IDSEL=eqId(k)}})});
 c.fillStyle='#8a7a6a';c.font=`12px ${FONT}`;c.textAlign='left';wrap('Level is shared by every Identity of the same contractor. Get more at Extract, or trade Shards at Dispense.',176).forEach((l,i)=>c.fillText(l,26,354+i*16));
 if(CHRET)btn(24,430,180,96,'◀ TEAM',()=>fadeTo(teamBack),{fs:22,fill:'#a8401a',col:'#ffd27a'});else{btn(24,430,180,44,'EXTRACT',()=>fadeTo(goLoom),{fs:16});btn(24,482,180,44,'DISPENSE',()=>fadeTo(goDispense),{fs:16})}
 const PX=218,PY=84,PW=560,PH=600;frameBox(PX,PY,PW,PH);c.fillStyle='rgba(22,14,10,.98)';c.fillRect(PX,PY,PW,PH);c.fillStyle='#3a2416';c.fillRect(PX,PY,PW,40);c.fillStyle='#ffd27a';c.font=`bold 18px ${FONT}`;c.textAlign='left';c.fillText(CH[IDCH].n.toUpperCase()+' · IDENTITIES',PX+16,PY+27);
 const list=IDLIST.filter(id=>IDENT[id].ch===IDCH);const slots=Math.max(8,list.length);
 for(let i=0;i<slots;i++){const col=i%4,row=Math.floor(i/4),x=PX+14+col*136,y=PY+54+row*272,w=126,h=260,id=list[i];c.save();c.fillStyle='#0e0806';c.fillRect(x-3,y-3,w+6,h+6);
  if(id){const I=IDENT[id],own=idOwned(id),on=IDSEL===id,eq=eqId(IDCH)===id;const art=I.art&&artImg(id)?idCardArt(id):cardArtBase(IDCH);c.globalAlpha=own?1:.35;c.drawImage(art,x,y,w,h);c.globalAlpha=1;
   const g=c.createLinearGradient(0,y+h-90,0,y+h);g.addColorStop(0,'rgba(10,6,4,0)');g.addColorStop(1,'rgba(10,6,4,.95)');c.fillStyle=g;c.fillRect(x,y+h-90,w,90);
   c.strokeStyle=on?'#ffffff':STARCOL[I.star];c.lineWidth=on?4:2.5;c.strokeRect(x,y,w,h);c.fillStyle=STARCOL[I.star];c.font=`bold 18px ${FONT}`;c.textAlign='left';c.lineWidth=4;c.strokeStyle='#120a06';c.strokeText('★'.repeat(I.star),x+8,y+24);c.fillText('★'.repeat(I.star),x+8,y+24);
   c.fillStyle='#f4ead6';c.font=`bold 14px ${FONT}`;wrap(I.title,w-12).slice(0,2).forEach((l,q,a)=>c.fillText(l,x+8,y+h-14-(a.length-1-q)*17));
   if(eq){c.fillStyle='#8af0a0';c.beginPath();c.roundRect(x+w-62,y+8,56,20,5);c.fill();c.fillStyle='#0e2010';c.font=`bold 11px ${FONT}`;c.textAlign='center';c.fillText('EQUIPPED',x+w-34,y+22)}
   if(!own)lockIcon(x+w/2,y+h/2,.9);BTNS.push({x,y,w,h,fn:()=>{IDSEL=id}})}
  else{c.fillStyle='#1a1410';c.fillRect(x,y,w,h);c.strokeStyle='#3a3028';c.lineWidth=2;c.strokeRect(x,y,w,h);c.fillStyle='#5a4a40';c.font=`bold 40px ${FONT}`;c.textAlign='center';c.fillText('?',x+w/2,y+h/2+12);c.font=`bold 11px ${FONT}`;c.fillText('LATER CHAPTER',x+w/2,y+h-14)}
  c.restore()}
 // detail
 const id=IDSEL&&IDENT[IDSEL]?IDSEL:eqId(IDCH),I=IDENT[id],DX=796,DY=84,DW=460,DH=600;c.fillStyle='rgba(28,18,14,.97)';c.strokeStyle=STARCOL[I.star];c.lineWidth=3;c.beginPath();c.roundRect(DX,DY,DW,DH,14);c.fill();c.stroke();
 c.fillStyle=STARCOL[I.star];c.font=`bold 22px ${FONT}`;c.textAlign='left';c.fillText('★'.repeat(I.star),DX+20,DY+34);c.fillStyle='#f4ead6';c.font=`bold ${I.n.length>18?22:28}px ${FONT}`;c.fillText(I.n,DX+20,DY+70,DW-40);c.fillStyle='#c8b48c';c.font=`italic 15px Georgia,serif`;wrap(I.why,DW-40).slice(0,2).forEach((l,q)=>c.fillText(l,DX+20,DY+96+q*19));
 const lv=charLv(IDCH);[['HP',Math.round(I.hpB+I.hpG*lv)],['Speed',I.spd.join('–')],['Defense Lv',lv+I.defM],['Elements',I.el]].forEach(([a,v],q)=>{const x=DX+20+(q%2)*210,y=DY+150+Math.floor(q/2)*30;c.fillStyle='#a89878';c.font=`13px ${FONT}`;c.fillText(a,x,y);c.fillStyle='#f4ead6';c.font=`bold 15px ${FONT}`;c.fillText(String(v),x+84,y,120)});
 c.fillStyle='#ffd27a';c.font=`bold 14px ${FONT}`;c.fillText('DECK',DX+20,DY+222);
 [[I.t1,'×3'],[I.t2,'×2'],[I.t3,'×1'],[I.def,'DEF']].forEach(([s2,n],q)=>{const y=DY+232+q*54;c.fillStyle='rgba(255,255,255,.04)';c.fillRect(DX+16,y,DW-32,50);if(ICONSALL[s2])c.drawImage(ICONSALL[s2],DX+22,y+2,46,46);const S=SK[s2];c.fillStyle='#f4ead6';c.font=`bold 17px ${FONT}`;c.fillText(S.n,DX+78,y+21,250);c.fillStyle='#a89878';c.font=`16px ${FONT}`;c.fillText((S.def?DEFN[S.def]:S.sup?'Support':TYPEN[S.type])+' · '+ELEM[S.el].name+(S.sup?'':' · '+S.B+' / +'+S.C+' / '+S.nc+' coin'+(S.nc>1?'s':'')),DX+78,y+40,300);c.fillStyle='#ffd27a';c.font=`bold 15px ${FONT}`;c.textAlign='right';c.fillText(n,DX+DW-24,y+30);c.textAlign='left'});
 const Pz=PASS[I.pas];if(ICONSALL[Pz.icon])c.drawImage(ICONSALL[Pz.icon],DX+20,DY+452,44,44);c.fillStyle='#f4ead6';c.font=`bold 17px ${FONT}`;c.fillText('Passive · '+Pz.n,DX+74,DY+468,DW-100);
 scrollBox('ids|'+id,DX+74,DY+476,DW-94,50,Pz.d.map((p,i)=>({t:p,col:'#d8cbb0',gap:i?4:0})),{fs:18,lh:23});
 const own=idOwned(id),eq=eqId(IDCH)===id;
 if(eq){c.fillStyle='#8af0a0';c.font=`bold 20px ${FONT}`;c.textAlign='center';c.fillText('✓ EQUIPPED',DX+DW/2,DY+DH-30)}
 else if(own)btn(DX+20,DY+DH-70,DW-40,56,'EQUIP',()=>{equipId(id);say2m(I.n+' equipped')},{fs:26,fill:'#a8401a',col:'#ffd27a'});
 else{c.fillStyle='#ff9a7a';c.font=`bold 16px ${FONT}`;c.textAlign='center';c.fillText('Not owned · weave at Extract or trade '+SHARD_COST[I.star]+' Shards at Dispense',DX+DW/2,DY+DH-34,DW-30)}
 if(NOTE&&TNOW-NOTE.t<2){c.fillStyle='#8af0a0';c.font=`bold 16px ${FONT}`;c.textAlign='center';c.fillText(NOTE.x,DX+DW/2,DY+DH+24)}}

// ---------- pre-battle TEAM screen (MODE 'battle', phase 'loadout') ----------
// Same look as the CHARACTER roster. Tapping a contractor opens the normal character screen (drawChar);
// with CHRET='loadout' its back button returns here with the battle still pending.
function openCharFromTeam(k){hideTeamOv();CHRET='loadout';openChar(k)}
function teamBack(){CHRET=null;CLV=null;openLoadout()}
function drawTeam(){c.setTransform(R,0,0,R,0,0);cover(bgCanvas('06_bobbin_dawn'));c.fillStyle='rgba(10,6,4,.84)';c.fillRect(0,0,1280,720);
 // header (the ◀ BACK button itself is HTML in #ov, at 20,18,120×46)
 c.fillStyle='#f4ead6';c.font=`bold 34px ${FONT}`;c.textAlign='left';c.fillText('CHOOSE YOUR TEAM',160,52);
 c.fillStyle='#e8862a';c.font=`bold 20px ${FONT}`;c.textAlign='right';c.fillText('⚔ '+BCUR.n+(BCUR.waves?' · '+BCUR.waves.length+' waves':'')+(FARMRUN?' · '+FARMRUN.total+' battle'+(FARMRUN.total>1?'s':''):''),1256,50,700);
 // enemies
 const allF=BCUR.waves?BCUR.waves.flat():BCUR.foes,foes=[...new Set(allF)];
 c.fillStyle='rgba(28,16,10,.96)';c.strokeStyle='#8a6a40';c.lineWidth=2;c.beginPath();c.roundRect(24,80,1232,96,10);c.fill();c.stroke();
 const iw=Math.min(410,(1232-16)/foes.length);
 foes.forEach((k,i)=>{const E=EDEF[k],x=32+i*iw,y=88;c.fillStyle='#0e0806';c.fillRect(x,y,80,80);const P=IMG['por_E_'+k];if(P)c.drawImage(P,x+2,y+2,76,76);c.strokeStyle='#c8963a';c.lineWidth=2;c.strokeRect(x,y,80,80);
  const tx=x+92,tw=iw-104;c.textAlign='left';c.fillStyle='#f4ead6';c.font=`bold 18px ${FONT}`;c.fillText(E.n+'  ×'+allF.filter(q=>q===k).length,tx,y+20,tw);
  c.fillStyle='#c8b48c';c.font=`15px ${FONT}`;c.fillText('Lv '+(BCUR.lv||E.lv)+' · '+E.threat+' · '+ELEM[E.el].name,tx,y+44,tw);
  c.fillStyle='#8af0a0';c.fillText('Weak: '+wkText(E.wk,1),tx,y+68,tw)});
 // team panel
 const PX=24,PY=196,PW=1232,PH=420;frameBox(PX,PY,PW,PH);c.fillStyle='rgba(22,14,10,.98)';c.fillRect(PX,PY,PW,PH);
 c.fillStyle='#3a2416';c.fillRect(PX,PY,PW,40);c.fillStyle='#ffd27a';c.font=`bold 18px ${FONT}`;c.textAlign='left';c.fillText('CONTRACTORS',PX+16,PY+27);
 c.fillStyle='#c8b48c';c.font=`italic 16px Georgia,serif`;c.fillText('Tap a contractor to level up, change Identity, or read skills.',PX+150,PY+27);
 ROSTER.forEach((k,i)=>{const x0=PX+8+i*408,y0=PY+48,w=400,h=364,d=CH[k],L=LOAD[k],I=curId(k),lv=charLv(k);const hov=ptr&&ptr.x>x0&&ptr.x<x0+w&&ptr.y>y0&&ptr.y<y0+h;
  c.fillStyle=hov?'rgba(70,44,24,.75)':'rgba(40,26,16,.7)';c.strokeStyle=hov?'#ffe8a0':'#6a4a2a';c.lineWidth=hov?3:1.5;c.beginPath();c.roundRect(x0,y0,w,h,10);c.fill();c.stroke();
  // card (same as the roster card)
  const cx0=x0+12,cy0=y0+12,cw=144,chh=225;c.save();if(hov)c.translate(0,-3);c.fillStyle='#0e0806';c.fillRect(cx0-3,cy0-3,cw+6,chh+6);rosterCard(k,cx0,cy0,cw,chh,hov,{nf:18,tf:14});c.restore();
  // info
  const X=x0+170,TW=w-182;c.textAlign='left';c.fillStyle='#f4ead6';c.font=`bold 26px ${FONT}`;c.fillText(d.n,X,y0+40,TW-96);
  c.fillStyle='#5a3a1a';c.strokeStyle='#c8963a';c.lineWidth=1.5;c.beginPath();c.roundRect(x0+w-102,y0+14,90,30,6);c.fill();c.stroke();c.fillStyle='#ffd27a';c.font=`bold 15px ${FONT}`;c.textAlign='center';c.fillText('MANAGE ▸',x0+w-57,y0+34);c.textAlign='left';
  c.fillStyle=STARCOL[I.star];c.font=`bold 15px ${FONT}`;c.fillText('★'.repeat(I.star),X,y0+66);const sw=c.measureText('★'.repeat(I.star)+' ').width;c.fillStyle='#c8b48c';c.font=`15px ${FONT}`;c.fillText(I.title,X+sw,y0+66,TW-sw);
  c.fillStyle='#c8b48c';c.font=`bold 16px ${FONT}`;c.fillText('LV',X,y0+112);c.fillStyle='#f4ead6';c.font=`bold 42px ${FONT}`;c.fillText(lv,X+26,y0+118);
  const need=expNeed(lv),ex=SAVE.exp[k];c.fillStyle='#2a1a12';c.fillRect(X+92,y0+100,TW-92,10);c.fillStyle='#e8442a';c.fillRect(X+92,y0+100,(TW-92)*(lv>=LVMAX?1:Math.min(1,ex/need)),10);
  c.fillStyle='#c8b48c';c.font=`14px ${FONT}`;c.fillText(lv>=LVMAX?'MAX':'EXP '+ex+' / '+need,X+92,y0+92);
  c.font=`bold 19px ${FONT}`;c.fillStyle='#f4ead6';iconHeart(X+10,y0+152,1.1);c.fillText(hpAt(k,lv),X+24,y0+160);iconBoot(X+90,y0+152,.9);c.fillText(d.spd[0]+'–'+d.spd[1],X+106,y0+160);iconShield(X+164,y0+152,1.1);c.fillText(lv+d.defM,X+180,y0+160);
  c.fillStyle='#8a7a6a';c.font=`14px ${FONT}`;c.fillText('HP',X+24,y0+180);c.fillText('Speed',X+106,y0+180);c.fillText('Def',X+180,y0+180);
  const P=PASS[k];if(ICONSALL[P.icon])c.drawImage(ICONSALL[P.icon],X,y0+194,36,36);c.fillStyle='#f4ead6';c.font=`bold 15px ${FONT}`;c.fillText(P.n,X+44,y0+210,TW-44);c.fillStyle='#c83a3a';c.font=`14px ${FONT}`;c.fillText('Passive',X+44,y0+228);
  // battle deck
  [[L.t1,'I ×3'],[L.t2,'II ×2'],[d.t3,'III ×1'],[d.def,'DEF']].forEach(([s2,lab],j)=>{const cx=x0+68+j*92,cy=y0+286;skillDisc(s2,cx,cy,24);c.fillStyle='#c8b48c';c.font=`bold 14px ${FONT}`;c.textAlign='center';c.fillText(lab,cx,y0+352)});
  BTNS.push({x:x0,y:y0,w,h,fn:()=>{hideTeamOv();fadeTo(()=>{CHRET='loadout';openChar(k)},260)}})});
 // team deck elements
 c.fillStyle='rgba(28,16,10,.96)';c.strokeStyle='#8a6a40';c.lineWidth=2;c.beginPath();c.roundRect(24,632,900,72,10);c.fill();c.stroke();
 c.fillStyle='#ffd27a';c.font=`bold 15px ${FONT}`;c.textAlign='left';c.fillText('TEAM DECK',40,662);c.fillStyle='#c8b48c';c.font=`14px ${FONT}`;c.fillText('cards per element',40,684);
 const cnt={};for(const k of ROSTER){const L=LOAD[k];[[L.t1,3],[L.t2,2],[CH[k].t3,1]].forEach(([s2,n])=>{const e=SK[s2].el;cnt[e]=(cnt[e]||0)+n})}
 const es=Object.keys(cnt),st=Math.min(150,720/Math.max(1,es.length));es.forEach((e,i)=>{const x=196+i*st;elemDot(e,x+14,668,13);c.fillStyle='#f4ead6';c.font=`bold 20px ${FONT}`;c.textAlign='left';c.fillText('×'+cnt[e],x+34,666);c.fillStyle='#c8b48c';c.font=`14px ${FONT}`;c.fillText(ELEM[e].name,x+34,688,st-40)});
 if(NOTE&&TNOW-NOTE.t<2){c.fillStyle='#ffb080';c.font=`bold 16px ${FONT}`;c.textAlign='center';c.fillText(NOTE.x,640,190)}}
window.__PW.teamChar=openCharFromTeam;window.__PW.teamBack=teamBack;
