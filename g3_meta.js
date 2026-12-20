// ================= levels, items, EXP farm, character screen =================
const ITEMS={t1:{n:'Loose Thread',exp:150,col:'#d8b070'},t2:{n:'Wound Spool',exp:600,col:'#6ab0e8'},t3:{n:'Brass Bobbin',exp:3000,col:'#e8b848'},t4:{n:'Golden Skein',exp:9000,col:'#ffe070'}};const ITK=['t1','t2','t3','t4'];
const STAGE_LV=[0,0,1,0,3,5,7,9,10,12,0];
const STAGE_RW=[{t1:1},{t1:1},null,{t1:1},null,null,null,null,null,null,{t2:2,t3:1}];// dialogue-only stages; battle stages pay through BATTLE_RW
const BATTLE_RW={s3_1:{thimble:120,t1:3},s5_1:{thimble:120,t1:4},s7_1:{thimble:120,t1:3,t2:1},s7_2:{thimble:120,t2:2},s9_1:{thimble:120,t2:3},b1:{t1:1},b2:{t1:1},b3:{t1:1},b4:{t1:2},b5:{t1:2},b6:{t1:2},b7:{t1:2},boss:{t2:2,t3:1}};
function battleExp(lv){return 10*lv}// direct EXP for each contractor after every won battle
let FARMRUN=null,FARMSUM=null,FSEL={ch:0,tier:0,count:1,mode:'exp'},CSEL='bd',TOAST=null;
function giveItems(rw){if(!rw)return;for(const k in rw)SAVE.inv[k]=(SAVE.inv[k]||0)+(rw[k]||0)}
function toastItems(rw,title){TOAST={rw,title,t:TNOW}}
function say2m(x){NOTE={x,t:TNOW}}
function addExp(k,n){if(SAVE.lv[k]>=LVMAX)return 0;SAVE.exp[k]+=n;let up=0;while(SAVE.lv[k]<LVMAX&&SAVE.exp[k]>=expNeed(SAVE.lv[k])){SAVE.exp[k]-=expNeed(SAVE.lv[k]);SAVE.lv[k]++;up++}if(SAVE.lv[k]>=LVMAX)SAVE.exp[k]=0;return up}
function useItem(k,it){if(SAVE.lv[k]>=LVMAX){say2('Already at max level');return}if(!SAVE.inv[it]){say2('No '+ITEMS[it].n+' left');return}SAVE.inv[it]--;const up=addExp(k,ITEMS[it].exp);saveGame();say2(up?CH[k].n+' reached Lv '+SAVE.lv[k]+'!':'+'+ITEMS[it].exp+' EXP');if(up)LVFX={t:TNOW}}
function levelUpOnce(k){if(SAVE.lv[k]>=LVMAX){say2('Already at max level');return}const lv0=SAVE.lv[k];let used=0;
 for(const it of ITK){while(SAVE.lv[k]===lv0&&SAVE.inv[it]>0){SAVE.inv[it]--;addExp(k,ITEMS[it].exp);used++}}
 saveGame();if(SAVE.lv[k]>lv0){say2(CH[k].n+' reached Lv '+SAVE.lv[k]+'!');LVFX={t:TNOW}}else say2(used?'Not enough items for a full level':'No EXP items. Try the EXP Farm.')}
let LVFX=null;
// item icons
const ITIMG={};
function itemImg(k){if(ITIMG[k])return ITIMG[k];ITIMG[k]=offR(64,64,()=>{c.translate(32,33);c.scale(.24,.24);drawItemArt(k)});return ITIMG[k]}
function itemImgOld(k){if(ITIMG[k])return ITIMG[k];ITIMG[k]=offR(64,64,()=>{c.translate(32,32);const col=ITEMS[k].col;
 if(k==='t1'){c.strokeStyle=col;c.lineWidth=4;c.lineCap='round';for(let i=0;i<3;i++){c.beginPath();c.ellipse(0,0,22-i*5,14-i*3,i*.6,0,6);c.stroke()}c.beginPath();c.moveTo(18,6);c.quadraticCurveTo(26,20,14,26);c.stroke()}
 else{const gold=k==='t3';c.fillStyle=gold?'#8a5a10':'#5a3a22';c.fillRect(-20,-24,40,8);c.fillRect(-20,16,40,8);const g=c.createLinearGradient(-16,0,16,0);g.addColorStop(0,gold?'#a87810':'#2a5a8a');g.addColorStop(.5,col);g.addColorStop(1,gold?'#a87810':'#2a5a8a');c.fillStyle=g;c.fillRect(-15,-16,30,32);
  c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1.5;for(let y=-13;y<16;y+=5){c.beginPath();c.moveTo(-15,y);c.lineTo(15,y+2);c.stroke()}if(gold){c.fillStyle='#fff8c0';c.beginPath();c.arc(-8,-8,3,0,7);c.fill()}}});return ITIMG[k]}
function itemRow(cx,cy,rw,s=1){const ks=RES_ORDER.filter(k=>rw&&rw[k]);const st=150*s,w=ks.length*st;ks.forEach((k,i)=>{const x=cx-w/2+i*st;c.drawImage(itemImg(k),x,cy-27*s,54*s,54*s);c.fillStyle='#f4ead6';c.font=`bold ${Math.round(22*s)}px ${FONT}`;c.textAlign='left';c.fillText('×'+rw[k],x+58*s,cy+4*s);c.fillStyle='#d8c8a0';c.font=`${Math.round(14*s)}px ${FONT}`;c.fillText(ITEMS[k].n,x+58*s,cy+22*s,st-60*s)})}
function drawToast(){if(!TOAST)return;const t=TNOW-TOAST.t;if(t>3.2){TOAST=null;return}const a=Math.min(1,t*4,(3.2-t)*2);c.save();c.globalAlpha=a;c.fillStyle='rgba(20,12,8,.95)';c.strokeStyle='#ffd27a';c.lineWidth=2.5;c.beginPath();c.roundRect(390,20,500,96,14);c.fill();c.stroke();
 c.fillStyle='#ffd27a';c.font=`bold 17px ${FONT}`;c.textAlign='center';c.fillText(TOAST.title.toUpperCase(),640,46);itemRow(640,80,TOAST.rw,.9);c.restore()}
// ---------- EXP FARM ----------
function goFarm(){MODE='farm';ov.style.display='none';ov.innerHTML='';FARMRUN=null}
let FBUILD=[];
function farmSet(){return FSEL.mode==='thm'?FARMT:FARM}
function farmTierOpen(t){return SAVE.cleared>=t.need}
function drawFarm(){cover(bgCanvas('09_canal'));c.fillStyle='rgba(8,4,3,.8)';c.fillRect(0,0,1280,720);
 btn(20,18,120,46,'◀ BACK',()=>fadeTo(goDrive),{fs:20});
 c.fillStyle='#f4ead6';c.font=`bold 34px ${FONT}`;c.textAlign='left';c.fillText('FARM',160,52);
 const thm=FSEL.mode==='thm',SET=farmSet();
 tabBtn(270,12,250,58,'EXP FARM','Materials to level up',!thm,()=>{if(thm){FSEL.mode='exp';FSEL.ch=0;FSEL.tier=0}});tabBtn(532,12,250,58,'THIMBLE FARM','Currency for The Loom',thm,()=>{if(!thm){FSEL.mode='thm';FSEL.ch=0;FSEL.tier=0}});
 c.fillStyle='#c8b48c';c.font=`italic 15px Georgia,serif`;c.textAlign='left';c.fillText('1 battle = 2 waves. Choose how many battles to run.',800,48);
 // build enemy art lazily (one kind per frame)
 if(!FBUILD.length)FBUILD=[...new Set(FARM.concat(FARMT).flatMap(ch=>ch.tiers.flatMap(t=>t.waves.flat())))];const nb=FBUILD.find(k=>!IMG['por_E_'+k]);if(nb)buildEnemy(nb);
 // chapters
 SET.forEach((ch,i)=>{const x=24,y=84+i*110,w=300,h=96,sel=FSEL.ch===i;c.fillStyle=ch.soon?'rgba(30,22,20,.9)':sel?'#3a2014':'rgba(26,14,10,.92)';c.strokeStyle=sel?'#ffd27a':ch.soon?'#4a3a30':'#8a5a30';c.lineWidth=sel?3.5:2;c.beginPath();c.roundRect(x,y,w,h,12);c.fill();c.stroke();
  c.fillStyle=ch.soon?'#6a5a50':'#f0c070';c.font=`bold 15px ${FONT}`;c.textAlign='left';c.fillText('CHAPTER '+ch.ch,x+16,y+28);c.fillStyle=ch.soon?'#7a6a60':'#f4ead6';c.font=`bold 21px ${FONT}`;c.fillText(ch.soon?'Coming soon':ch.n.split('· ')[1],x+16,y+58);
  if(ch.soon)lockIcon(x+w-34,y+52,.8);else{c.fillStyle='#c8b48c';c.font=`13px ${FONT}`;c.fillText(ch.tiers.filter(farmTierOpen).length+' / '+ch.tiers.length+' drills open',x+16,y+82)}
  if(!ch.soon)BTNS.push({x,y,w,h,fn:()=>{FSEL.ch=i;FSEL.tier=0}})});
 // party levels
 c.fillStyle='#c8b48c';c.font=`bold 14px ${FONT}`;c.fillText('YOUR TEAM',30,436);['bd','ps','wm'].forEach((k,i)=>{c.drawImage(IMG['por_'+k],30+i*100,446,70,70);c.fillStyle='#f4ead6';c.font=`bold 15px ${FONT}`;c.textAlign='center';c.fillText('Lv '+charLv(k),65+i*100,536)});
 c.textAlign='left';c.fillStyle='#c8b48c';c.font=`bold 14px ${FONT}`;c.fillText(thm?'IN STORAGE':'MATERIALS',30,580);
 if(thm){c.drawImage(itemImg('thimble'),30,588,44,44);c.fillStyle='#f4ead6';c.font=`bold 22px ${FONT}`;c.fillText((SAVE.inv.thimble||0).toLocaleString('en-US'),82,618);c.fillStyle='#c8b48c';c.font=`13px ${FONT}`;c.fillText('= '+Math.floor((SAVE.inv.thimble||0)/COST1)+' weaves',200,618)}
 else ITK.forEach((k,i)=>{c.drawImage(itemImg(k),30+i*76,590,40,40);c.fillStyle='#f4ead6';c.font=`bold 15px ${FONT}`;c.textAlign='left';c.fillText('×'+(SAVE.inv[k]||0),70+i*76,616)});
 thm?btn(30,650,290,48,'THE LOOM ▶',()=>fadeTo(goLoom),{fs:20}):btn(30,650,290,48,'CHARACTER ▶',()=>fadeTo(goChars),{fs:20});
 // tiers
 const ch=SET[FSEL.ch];const X=350;
 ch.tiers.forEach((t,i)=>{const y=84+i*132,open=farmTierOpen(t),sel=FSEL.tier===i;c.fillStyle=open?(sel?'#3a2014':'rgba(26,14,10,.92)'):'rgba(26,20,18,.9)';c.strokeStyle=sel?'#ffd27a':open?'#8a5a30':'#3a2e28';c.lineWidth=sel?3.5:2;c.beginPath();c.roundRect(X,y,520,120,12);c.fill();c.stroke();
  c.fillStyle=open?'#f0c070':'#6a5a50';c.font=`bold 14px ${FONT}`;c.textAlign='left';c.fillText('DRILL '+String.fromCharCode(65+i)+'  ·  ENEMY LV '+t.lv,X+16,y+26);c.fillStyle=open?'#f4ead6':'#7a6a60';c.font=`bold 23px ${FONT}`;c.fillText(t.n,X+16,y+56);
  if(open){t.waves.forEach((w,wi)=>{c.fillStyle='#c8b48c';c.font=`12px ${FONT}`;c.fillText('WAVE '+(wi+1),X+16+wi*250,y+80);w.forEach((k,j)=>{const im=IMG['por_E_'+k];const px=X+70+wi*250+j*52,py=y+66;c.fillStyle='#120a08';c.fillRect(px,py,46,46);if(im)c.drawImage(im,px,py,46,46);c.strokeStyle='#6a3a1a';c.lineWidth=1.5;c.strokeRect(px,py,46,46)})})}
  else{lockIcon(X+470,y+60);c.fillStyle='#8a7a70';c.font=`15px ${FONT}`;c.fillText('Clear Story Stage '+t.need+' to open this drill.',X+16,y+92)}
  BTNS.push({x:X,y,w:520,h:120,fn:()=>{FSEL.tier=i}})});
 if(thm)for(let i=ch.tiers.length;i<3;i++){const y=84+i*132;c.fillStyle='rgba(22,16,14,.85)';c.strokeStyle='#3a2e28';c.lineWidth=2;c.setLineDash([8,6]);c.beginPath();c.roundRect(X,y,520,120,12);c.fill();c.stroke();c.setLineDash([]);lockIcon(X+470,y+60);c.fillStyle='#6a5a50';c.font=`bold 14px ${FONT}`;c.textAlign='left';c.fillText('DRILL '+String.fromCharCode(65+i),X+16,y+26);c.fillStyle='#8a7a70';c.font=`bold 21px ${FONT}`;c.fillText('More Thimble drills arrive in later chapters',X+16,y+60);c.font=`14px ${FONT}`;c.fillText('Higher enemy level, bigger payout.',X+16,y+88)}
 // detail + start
 const t=ch.tiers[FSEL.tier];const DX=890,DY=84;c.fillStyle='rgba(28,18,14,.96)';c.strokeStyle='#c8963a';c.lineWidth=3;c.beginPath();c.roundRect(DX,DY,366,612,16);c.fill();c.stroke();
 if(!t)return;const open=farmTierOpen(t);
 c.fillStyle='#f0c070';c.font=`bold 15px ${FONT}`;c.textAlign='left';c.fillText('DRILL '+String.fromCharCode(65+FSEL.tier),DX+20,DY+34);c.fillStyle='#f4ead6';c.font=`bold 26px ${FONT}`;c.fillText(t.n,DX+20,DY+66);
 c.fillStyle='#c8b48c';c.font=`15px ${FONT}`;c.fillText('Enemy level '+t.lv+'  ·  1 battle = 2 waves',DX+20,DY+92);
 const tl=Math.min(...['bd','ps','wm'].map(charLv));c.fillStyle=tl>=t.lv-2?'#8af0a0':'#ff9a7a';c.fillText('Your lowest level: '+tl+(tl<t.lv-2?'  (risky)':''),DX+20,DY+114);
 c.fillStyle='#ffd27a';c.font=`bold 14px ${FONT}`;c.fillText('REWARD PER BATTLE',DX+20,DY+150);itemRow(DX+183,DY+180,t.rw,.85);
 c.fillStyle='#c8b48c';c.font=`12px ${FONT}`;c.textAlign='left';c.fillText((t.bonus?'+ '+Math.round(t.bonus.p*100)+'% chance of 1 more '+ITEMS[t.bonus.k].n+'  ·  ':'')+'+'+battleExp(t.lv)+' battle EXP each',DX+20,DY+214)
 c.fillStyle='#ffd27a';c.font=`bold 14px ${FONT}`;c.textAlign='left';c.fillText('NUMBER OF BATTLES',DX+20,DY+252);
 btn(DX+20,DY+266,64,56,'−',()=>{FSEL.count=Math.max(1,FSEL.count-1)},{fs:34});btn(DX+282,DY+266,64,56,'+',()=>{FSEL.count=Math.min(10,FSEL.count+1)},{fs:34});
 c.fillStyle='#f4ead6';c.font=`bold 42px ${FONT}`;c.textAlign='center';c.fillText('×'+FSEL.count,DX+183,DY+308);
 [1,5,10].forEach((n,i)=>btn(DX+20+i*112,DY+334,102,38,'×'+n,()=>{FSEL.count=n},{fs:16,fill:FSEL.count===n?'#5a2a10':undefined}));
 c.fillStyle='#ffd27a';c.font=`bold 14px ${FONT}`;c.textAlign='left';c.fillText('TOTAL IF ALL ARE WON',DX+20,DY+402);const tot={};for(const k in t.rw)tot[k]=t.rw[k]*FSEL.count;itemRow(DX+183,DY+432,tot,.85);
 c.fillStyle='#c8b48c';c.font=`13px ${FONT}`;c.textAlign='left';if(thm)c.fillText('= '+(Math.floor(tot.thimble/COST1*10)/10)+' × Weave 1  ·  '+(tot.thimble/COST10*100).toFixed(0)+'% of a Weave 10',DX+20,DY+466);else{const ex=ITK.reduce((a,k)=>a+(tot[k]||0)*ITEMS[k].exp,0);c.fillText('= '+ex+' EXP to share between the contractors',DX+20,DY+466)}
 btn(DX+20,DY+476,326,44,'Auto battle: '+(AUTOB?'ON':'OFF'),()=>{AUTOB=AUTOB?0:1;SAVE.autoB=AUTOB;saveGame()},{fs:17,fill:AUTOB?'#5a2a10':undefined});
 if(open){btn(DX+20,DY+528,158,60,'START',()=>fadeTo(()=>startFarm(t,FSEL.count)),{fs:28,fill:'#a8401a',col:'#ffd27a'});farmSkipBtn(DX+188,DY+528,158,60,t,FSEL.count);
  const won=farmWon(t),cost=FSEL.count*SKIPC,have=SAVE.inv.thimble||0;c.textAlign='center';c.font=`bold 13px ${FONT}`;
  if(NOTE&&TNOW-NOTE.t<2){c.fillStyle='#ff9a7a';c.fillText(NOTE.x,DX+183,DY+604,330)}
  else if(!won){c.fillStyle='#c8b48c';c.fillText('Win this tier once to unlock Skip',DX+183,DY+604,330)}
  else{c.fillStyle=have>=cost?'#c8b48c':'#ff9a7a';c.fillText('Skip: instant rewards · '+SKIPC+' Thimbles per battle (you have '+have.toLocaleString('en-US')+')',DX+183,DY+604,330)}}
 else btn(DX+20,DY+528,326,60,'LOCKED',null,{fs:28,dis:1});
 if(FARMSUM&&TNOW-FARMSUM.t<6){const a=Math.min(1,(6-(TNOW-FARMSUM.t)));c.save();c.globalAlpha=a;c.fillStyle='rgba(12,8,6,.96)';c.strokeStyle='#8af0a0';c.lineWidth=2.5;c.beginPath();c.roundRect(350,520,520,170,14);c.fill();c.stroke();
  c.fillStyle='#8af0a0';c.font=`bold 20px ${FONT}`;c.textAlign='center';c.fillText('FARMING DONE · '+(FARMSUM.skip?FARMSUM.won+' BATTLES SKIPPED':FARMSUM.won+' / '+FARMSUM.total+' WON'),610,556);itemRow(610,600,FARMSUM.gain,1);c.fillStyle='#c8b48c';c.font=`14px ${FONT}`;c.textAlign='center';c.fillText(FARMSUM.skip?'SKIPPED · paid '+FARMSUM.cost+' Silver Thimbles · +'+FARMSUM.bexp+' battle EXP for each contractor':FARMSUM.gain.thimble?'Spend Thimbles at THE LOOM.':'Spend materials in CHARACTER to level up.',610,664,500);c.restore()}}
// reward for one won farm battle (shared by real wins and Skip)
function farmRoll(t){const rw={};for(const k in t.rw)rw[k]=t.rw[k];if(t.bonus&&Math.random()<t.bonus.p)rw[t.bonus.k]=(rw[t.bonus.k]||0)+1;return rw}
const SKIPC=10;// Silver Thimbles per skipped battle
function farmWon(t){return !!(SAVE.farmWon&&SAVE.farmWon[t.id])}
function farmSkip(t,n){if(!t||!farmTierOpen(t))return 'locked';SAVE.farmWon=SAVE.farmWon||{};if(!farmWon(t)){say2m('Win this tier once to unlock Skip');return 'notwon'}
 const cost=n*SKIPC,have=SAVE.inv.thimble||0;if(have<cost){say2m('Not enough Silver Thimbles ('+have+' / '+cost+')');return 'poor'}
 SAVE.inv.thimble=have-cost;const gain={t1:0,t2:0,t3:0,t4:0,thimble:0},ex=battleExp(t.lv||1);
 for(let i=0;i<n;i++){for(const k of ['bd','ps','wm'])addExp(k,ex);const rw=farmRoll(t);giveItems(rw);for(const k in rw)gain[k]=(gain[k]||0)+rw[k]}
 saveGame();FARMRUN=null;FARMSUM={gain,won:n,total:n,t:TNOW,skip:1,cost,bexp:ex*n};return 'ok'}
function farmSkipBtn(x,y,w,h,t,n){const won=farmWon(t),cost=n*SKIPC,ok=won&&(SAVE.inv.thimble||0)>=cost;const hov=ok&&ptr&&ptr.x>x&&ptr.x<x+w&&ptr.y>y&&ptr.y<y+h;c.save();
 c.fillStyle=ok?(hov?'#3a2014':'rgba(26,14,10,.9)'):'rgba(30,22,20,.7)';c.strokeStyle=ok?'#c8963a':'#5a4a40';c.lineWidth=3;c.beginPath();c.roundRect(x,y,w,h,12);c.fill();c.stroke();c.textAlign='center';
 if(!won){lockIcon(x+30,y+h/2+6,.7);c.fillStyle='#7a6a60';c.font=`bold 22px ${FONT}`;c.fillText('SKIP ×'+n,x+w/2+14,y+h/2+8)}
 else{c.fillStyle=ok?'#f4ead6':'#7a6a60';c.font=`bold 21px ${FONT}`;c.fillText('SKIP ×'+n,x+w/2,y+25);c.globalAlpha=ok?1:.5;c.drawImage(itemImg('thimble'),x+w/2-38,y+30,24,24);c.globalAlpha=1;c.fillStyle=ok?'#ffd27a':'#a87a6a';c.font=`bold 17px ${FONT}`;c.textAlign='left';c.fillText(String(cost),x+w/2-10,y+48)}
 c.restore();BTNS.push({x,y,w,h,fn:()=>{if(farmSkip(t,n)==='ok')FARMSUM.t=TNOW}})}
window.__PW&&(window.__PW.farmSkip=(L,i,n)=>farmSkip(({FARM,FARMT})[L][0].tiers[i],n),Object.defineProperty(window.__PW,'FARMSUM',{get:()=>FARMSUM}),window.__PW.farmWon=()=>SAVE.farmWon);
function startFarm(t,n){FARMRUN={tier:t,total:n,done:0,gain:{t1:0,t2:0,t3:0,t4:0,thimble:0},bexp:0};FARMSUM=null;
 BCUR={n:t.n,lv:t.lv,waves:t.waves.map(w=>w.slice()),foes:t.waves[0].slice(),bg:t.bg,id:t.id,farm:1,enc:t.enc};
 for(const k of new Set(t.waves.flat()))buildEnemy(k);battleBG(t.bg);applySpeed();MODE='battle';result=null;U=[];SLOTS=[];phase='loadout';
 Object.assign(CAM,{x:682,y:300,z:1,tx:682,ty:300,tz:1,lock:0,mode:'all'});openLoadout()}
function farmNext(){RES=null;result=null;restart()}
function farmFinish(){const f=FARMRUN;FARMSUM={gain:f?f.gain:{},won:f?f.done:0,total:f?f.total:0,t:TNOW};RES=null;result=null;FARMRUN=null;fadeTo(()=>{MODE='farm';FARMSUM.t=TNOW})}
// ---------- CHARACTER ----------
function goChars(){MODE='chars';ov.style.display='none';ov.innerHTML=''}
function drawCharsOld(){cover(bgCanvas('06_bobbin_dawn'));c.fillStyle='rgba(8,4,3,.72)';c.fillRect(0,0,1280,720);
 btn(20,18,120,46,'◀ BACK',()=>fadeTo(goMenu),{fs:20});c.fillStyle='#f4ead6';c.font=`bold 34px ${FONT}`;c.textAlign='left';c.fillText('CHARACTER',160,52);
 c.fillStyle='#c8b48c';c.font=`italic 17px Georgia,serif`;c.fillText('Contractors of Patchwork Company',395,52);
 // tabs
 ['bd','ps','wm'].forEach((k,i)=>{const x=24,y=84+i*206,sel=CSEL===k;c.save();c.globalAlpha=sel?1:.6;c.drawImage(idCardImg(k),x+(sel?0:8),y,120,189);c.restore();if(sel){c.strokeStyle='#ffd27a';c.lineWidth=4;c.strokeRect(x,y,120,189)}
  c.fillStyle='#f4ead6';c.font=`bold 18px ${FONT}`;c.textAlign='left';c.fillText('Lv '+charLv(k),x+132,y+30);BTNS.push({x,y,w:170,h:189,fn:()=>{CSEL=k}})});
 const k=CSEL,d=CH[k],lv=charLv(k);
 // portrait
 const im=vnPortrait(k);const lf=LVFX&&TNOW-LVFX.t<1.2?TNOW-LVFX.t:null;c.save();if(lf!=null){c.shadowColor='#ffd27a';c.shadowBlur=40*(1.2-lf)}c.drawImage(im,200,70,480,651);c.restore();
 if(lf!=null){c.save();c.globalAlpha=1.2-lf;c.fillStyle='#ffd27a';c.font=`bold 54px ${FONT}`;c.textAlign='center';c.lineWidth=8;c.strokeStyle='#2a1208';c.strokeText('LEVEL UP!',440,330-lf*40);c.fillText('LEVEL UP!',440,330-lf*40);c.restore()}
 // panel
 const X=680,Y=76,Wd=576;c.fillStyle='rgba(24,14,10,.95)';c.strokeStyle='#c8963a';c.lineWidth=3;c.beginPath();c.roundRect(X,Y,Wd,626,16);c.fill();c.stroke();
 c.fillStyle='#f4ead6';c.font=`bold 34px ${FONT}`;c.textAlign='left';c.fillText(d.n,X+20,Y+44);c.fillStyle='#c8b48c';c.font=`15px ${FONT}`;c.fillText(d.sub,X+20,Y+68);
 c.fillStyle='#ffd27a';c.font=`bold 40px ${FONT}`;c.textAlign='right';c.fillText('Lv '+lv,X+Wd-20,Y+48);c.fillStyle='#c8b48c';c.font=`13px ${FONT}`;c.fillText('max '+LVMAX,X+Wd-20,Y+68);
 const need=expNeed(lv),ex=SAVE.exp[k];c.fillStyle='#2a1a12';c.beginPath();c.roundRect(X+20,Y+82,Wd-40,16,8);c.fill();c.fillStyle='#e8a030';c.beginPath();c.roundRect(X+20,Y+82,Math.max(16,(Wd-40)*(lv>=LVMAX?1:ex/need)),16,8);c.fill();
 c.fillStyle='#f4ead6';c.font=`12px ${FONT}`;c.textAlign='center';c.fillText(lv>=LVMAX?'MAX LEVEL':ex+' / '+need+' EXP',X+Wd/2,Y+95);
 // stats
 const nx=Math.min(LVMAX,lv+1),row=(i,lab,v,v2)=>{const y=Y+130+i*28;c.textAlign='left';c.fillStyle='#c8b48c';c.font=`16px ${FONT}`;c.fillText(lab,X+20,y);c.fillStyle='#f4ead6';c.font=`bold 17px ${FONT}`;c.fillText(v,X+200,y);if(v2!=null&&v2!==v&&lv<LVMAX){c.fillStyle='#8af0a0';c.fillText('→ '+v2,X+300,y)}};
 row(0,'HP',hpAt(k,lv),hpAt(k,nx));row(1,'Speed',d.spd[0]+' – '+d.spd[1]);row(2,'Defense Level',lv+d.defM,nx+d.defM);row(3,'Base Heads chance','50% + Resolve');
 c.fillStyle='#8a7a70';c.font=`12px ${FONT}`;c.textAlign='left';c.fillText('HP = '+d.hpB+' + '+d.hpG+' × Level  ·  Defense Lv = Level '+(d.defM>=0?'+ ':'− ')+Math.abs(d.defM)+'  ·  Offense Lv = Level + skill modifier',X+20,Y+236);
 // deck skills
 c.fillStyle='#ffd27a';c.font=`bold 14px ${FONT}`;c.fillText('CURRENT DECK',X+20,Y+268);const L=LOAD[k];const fake={lv,st:{}};
 [[L.t1,'×3'],[L.t2,'×2'],[d.t3,'×1'],[d.def,'DEF']].forEach(([sk,tag],i)=>{const S=SK[sk];const y=Y+282+i*54;c.drawImage(ICONSALL[sk],X+20,y,46,46);c.fillStyle='#f4ead6';c.font=`bold 17px ${FONT}`;c.textAlign='left';c.fillText(S.n+'  '+tag,X+76,y+20);
  c.fillStyle='#c8b48c';c.font=`13px ${FONT}`;c.fillText(S.sup?'Support · '+ELEM[S.el].name:`Base ${S.B} · Coin +${S.C} · ${S.nc} coin${S.nc>1?'s':''} · Offense Lv ${offLv(fake,S)}${S.def?'':' · Atk Weight '+(S.wt||1)}`,X+76,y+40)});
 btn(X+Wd-190,Y+256,170,34,'ALL SKILLS ▸',()=>openCharSkills(k),{fs:15});
 // materials
 c.fillStyle='#ffd27a';c.font=`bold 14px ${FONT}`;c.textAlign='left';c.fillText('USE MATERIALS',X+20,Y+514);
 ITK.forEach((it,i)=>{const x=X+20+i*136,y=Y+526;c.fillStyle='rgba(40,24,16,.9)';c.beginPath();c.roundRect(x,y,130,52,10);c.fill();c.drawImage(itemImg(it),x+4,y+6,40,40);c.fillStyle='#f4ead6';c.font=`bold 14px ${FONT}`;c.textAlign='left';c.fillText('×'+(SAVE.inv[it]||0),x+46,y+22);c.fillStyle='#c8b48c';c.font=`10px ${FONT}`;c.fillText('+'+ITEMS[it].exp+' EXP',x+46,y+40);
  btn(x+88,y+12,38,28,'USE',()=>useItem(k,it),{fs:11,dis:SAVE.inv[it]&&lv<LVMAX?0:1})});
 btn(X+20,Y+586,Wd-40,30,lv>=LVMAX?'MAX LEVEL':'LEVEL UP (use materials, smallest first)',()=>levelUpOnce(k),{fs:15,fill:'#a8401a',col:'#ffd27a',dis:lv>=LVMAX?1:0});
 if(NOTE&&TNOW-NOTE.t<1.8){c.fillStyle='#8af0a0';c.font=`bold 18px ${FONT}`;c.textAlign='right';c.fillText(NOTE.x,X+Wd-20,Y+514)}}
function openCharSkills(k){const d=CH[k],lv=charLv(k),fake={lv,st:{}};const por=url(IMG['por_'+k]);
 let h=`<div class="panel"><button class="x" id="ovx">✕</button><div class="head"><img class="por" src="${por}"><div><div class="big">${esc(d.n)} · Lv ${lv}</div><div class="sub">${d.sub}</div><div class="stats">HP ${hpAt(k,lv)} · Speed ${d.spd[0]}–${d.spd[1]} · Defense Lv ${lv+d.defM}</div></div></div>`;
 const tg=(q,t)=>q===LOAD[k][t]?'in deck':owned(q)?'':'locked · The Loom';h+=`<h3>Tier 1 (pick one for the deck, ×3)</h3>`+d.t1.map(q=>skillCard(q,tg(q,'t1'),fake)).join('')+`<h3>Tier 2 (pick one, ×2)</h3>`+d.t2.map(q=>skillCard(q,tg(q,'t2'),fake)).join('')+`<h3>Tier 3 (×1)</h3>`+skillCard(d.t3,'',fake)+`<h3>Defense</h3>`+skillCard(d.def,'',fake);
 const P=PASS[k];h+=`<h3>Passive</h3><div class="card"><img class="ic" src="${iconURL(P.icon)}"><div><div class="nm">${esc(P.n)}</div>${P.d.map(x=>`<p>${esc(x)}</p>`).join('')}</div></div>`;
 h+=`<h3>How levels work</h3><p>HP grows with level. Offense Level = Level + the skill's modifier (Tier 1 +0, Tier 2 +1, Tier 3 +3, Defense −1). Defense Level = Level + this character's modifier. In a Clash, the skill with the higher Offense Level gains +1 Clash Power for every 3 levels of difference. Damage changes by (Offense − Defense) ÷ (|Offense − Defense| + 25).</p></div>`;
 ov.innerHTML=h;ov.style.display='block';fitOv();document.getElementById('ovx').onclick=()=>{ov.style.display='none';ov.innerHTML=''}}
