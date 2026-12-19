// ---------- HUB: persistent bottom bar (Window / Patches / Drive / Theater / Extract / Dispense) ----------
const HUBM={menu:'window',chars:'sinners',char:'sinners',idsel:'sinners',drive:'drive',theater:'theater',loom:'extract',storage:'window',settings:'window'};
const HS=.875,HX=80;let SETRET='menu';
function isHub(){if(CHRET&&(MODE==='char'||MODE==='idsel'))return false;return (MODE in HUBM)&&!(MODE==='settings'&&(SETRET==='scene'||SETRET==='battle'))}
function hubTab(){if(MODE==='loom')return LTAB==='ex'?'dispense':'extract';return HUBM[MODE]}
function goDrive(){MODE='drive';ov.style.display='none';ov.innerHTML=''}
function goTheater(){MODE='theater';ov.style.display='none';ov.innerHTML=''}
function goDispense(){goLoom();LTAB='ex'}
function drawHub(fn){c.fillStyle='#140a08';c.fillRect(0,0,1280,720);
 // side frame: dark wood with brass trim
 for(const x0 of [0,1280-HX]){const g=c.createLinearGradient(x0,0,x0+HX,0);g.addColorStop(0,'#2a1610');g.addColorStop(1,'#1a0d09');c.fillStyle=g;c.fillRect(x0,0,HX,720);
  c.strokeStyle='rgba(255,220,160,.05)';c.lineWidth=1;for(let y=8;y<720;y+=14){c.beginPath();c.moveTo(x0,y);c.lineTo(x0+HX,y+4);c.stroke()}}
 const rp={x:ptr.x,y:ptr.y};ptr.x=(rp.x-HX)/HS;ptr.y=rp.y/HS;const n0=BTNS.length;
 c.save();c.translate(HX,0);c.scale(HS,HS);c.beginPath();c.rect(0,0,1280,720);c.clip();fn();c.restore();
 for(let i=n0;i<BTNS.length;i++)BTNS[i].loc=1;ptr.x=rp.x;ptr.y=rp.y;
 c.strokeStyle='#8a5a28';c.lineWidth=3;c.strokeRect(HX-1.5,-2,1280*HS+3,720*HS+2);c.strokeStyle='rgba(255,210,120,.35)';c.lineWidth=1;c.strokeRect(HX-5,-2,1280*HS+10,720*HS+6);
 drawNavBar()}
function navIcon(k,x,y,col){c.save();c.translate(x,y);c.strokeStyle=col;c.fillStyle=col;c.lineWidth=3;c.lineJoin='round';c.lineCap='round';
 if(k==='window'){c.strokeRect(-16,-14,32,26);c.beginPath();c.moveTo(0,-14);c.lineTo(0,12);c.moveTo(-16,-1);c.lineTo(16,-1);c.stroke();c.beginPath();c.moveTo(-20,-14);c.lineTo(0,-24);c.lineTo(20,-14);c.stroke()}
 else if(k==='sinners'){[[-12,2,.8],[12,2,.8],[0,-2,1]].forEach(([a,b,s])=>{c.beginPath();c.arc(a,b-10*s,6*s,0,7);c.fill();c.beginPath();c.moveTo(a-10*s,b+14*s);c.quadraticCurveTo(a,b-6*s,a+10*s,b+14*s);c.fill()})}
 else if(k==='drive'){c.beginPath();c.arc(0,0,17,0,7);c.stroke();c.beginPath();c.arc(0,0,4,0,7);c.fill();[[0,-1],[-.87,.5],[.87,.5]].forEach(([a,b])=>{c.beginPath();c.moveTo(a*4,b*4);c.lineTo(a*16,b*16);c.stroke()})}
 else if(k==='theater'){c.beginPath();c.moveTo(-22,-18);c.lineTo(22,-18);c.stroke();c.beginPath();c.moveTo(-20,-18);c.quadraticCurveTo(-14,4,-20,18);c.lineTo(-8,18);c.quadraticCurveTo(-4,0,-10,-18);c.fill();c.beginPath();c.moveTo(20,-18);c.quadraticCurveTo(14,4,20,18);c.lineTo(8,18);c.quadraticCurveTo(4,0,10,-18);c.fill();c.beginPath();c.arc(0,2,5,0,7);c.stroke()}
 else if(k==='extract'){c.beginPath();c.ellipse(0,-12,14,5,0,0,7);c.stroke();c.beginPath();c.ellipse(0,12,14,5,0,0,7);c.stroke();c.beginPath();c.moveTo(-9,-10);c.lineTo(-9,10);c.moveTo(9,-10);c.lineTo(9,10);c.stroke();c.lineWidth=1.6;for(let i=-6;i<=6;i+=3){c.beginPath();c.moveTo(-9,i);c.lineTo(9,i+2);c.stroke()}}
 else if(k==='dispense'){c.beginPath();c.moveTo(0,-20);c.lineTo(14,-4);c.lineTo(6,18);c.lineTo(-6,18);c.lineTo(-14,-4);c.closePath();c.stroke();c.beginPath();c.moveTo(-14,-4);c.lineTo(14,-4);c.moveTo(0,-20);c.lineTo(-4,-4);c.lineTo(0,18);c.moveTo(0,-20);c.lineTo(4,-4);c.stroke()}
 c.restore()}
function drawNavBar(){const Y=632,H=86;
 const g=c.createLinearGradient(0,Y,0,720);g.addColorStop(0,'#2a1410');g.addColorStop(1,'#120806');c.fillStyle=g;c.fillRect(0,Y,1280,H);c.fillStyle='#8a5a28';c.fillRect(0,Y,1280,3);
 // left: company panel
 const L=8,LW=600;c.fillStyle='#1c0e0a';c.strokeStyle='#a87838';c.lineWidth=2.5;c.beginPath();c.roundRect(L,Y+8,LW,H-14,8);c.fill();c.stroke();
 const lv=Math.floor(['bd','ps','wm'].reduce((a,k)=>a+charLv(k),0)/3);
 c.fillStyle='#c8b48c';c.font=`bold 15px ${FONT}`;c.textAlign='left';c.fillText('LV',L+12,Y+52);c.fillStyle='#f4ead6';c.font=`bold 40px ${FONT}`;c.fillText(String(lv).padStart(3,'0'),L+34,Y+60);
 c.fillStyle='#8a2a1a';c.fillRect(L+112,Y+18,6,56);
 const bx=L+126;const bg=c.createLinearGradient(bx,0,bx+150,0);bg.addColorStop(0,'#2a6ad8');bg.addColorStop(1,'#1a3a8a');c.fillStyle=bg;c.strokeStyle='#cfe0ff';c.lineWidth=2;c.beginPath();c.roundRect(bx,Y+16,152,58,6);c.fill();c.stroke();
 c.fillStyle='rgba(255,255,255,.12)';for(let i=0;i<8;i++)c.fillRect(bx+6+i*19,Y+18,2,54);
 c.fillStyle='#fff';c.font=`bold 13px ${FONT}`;c.fillText('CHAPTER 1',bx+10,Y+34);c.font=`bold italic 19px Georgia,serif`;c.fillText('Strings at Dusk',bx+10,Y+56);c.font=`bold 12px ${FONT}`;c.textAlign='right';c.fillText(SAVE.cleared+'/11',bx+146,Y+70);c.textAlign='left';
 const mx=bx+164;c.fillStyle='#120806';c.strokeStyle='#6a4a2a';c.lineWidth=1.5;c.beginPath();c.roundRect(mx,Y+16,200,26,5);c.fill();c.stroke();c.drawImage(itemIcon('thimble',64),mx+2,Y+14,30,30);c.fillStyle='#f4ead6';c.font=`bold 17px ${FONT}`;c.textAlign='right';c.fillText((SAVE.inv.thimble||0).toLocaleString('en-US'),mx+92,Y+35);
 const sh=(SAVE.inv.sh_bd||0)+(SAVE.inv.sh_ps||0)+(SAVE.inv.sh_wm||0);c.drawImage(itemIcon('sh_bd',64),mx+104,Y+14,30,30);c.fillText(sh,mx+194,Y+35);
 const ex=['t1','t2','t3','t4'].reduce((a,k)=>a+(SAVE.inv[k]||0)*ITEMS[k].exp,0);c.fillStyle='#120806';c.beginPath();c.roundRect(mx,Y+48,200,24,5);c.fill();c.stroke();c.fillStyle='#3a8a3a';c.fillRect(mx+30,Y+54,Math.min(160,160*SAVE.cleared/11),12);c.fillStyle='#f4ead6';c.font=`bold 12px ${FONT}`;c.textAlign='center';c.fillText('STORY '+SAVE.cleared+' / 11',mx+110,Y+65);c.drawImage(itemIcon('t2',64),mx+2,Y+46,26,26);
 const rx=mx+210;c.fillStyle='#e04040';c.beginPath();c.roundRect(rx,Y+16,L+LW-rx-10,18,4);c.fill();c.fillStyle='#fff';c.font=`bold 11px ${FONT}`;c.textAlign='center';c.fillText('EXP STOCK',(rx+L+LW-10)/2,Y+29);c.drawImage(itemIcon('t3',64),rx-2,Y+38,30,30);c.fillStyle='#ff6a5a';c.font=`bold 22px ${FONT}`;c.textAlign='right';c.fillText(ex.toLocaleString('en-US'),L+LW-12,Y+64);
 // right: tabs
 const TB=[['window','Window',goMenu],['sinners','Patches',goChars],['drive','Drive',goDrive],['theater','Theater',goTheater],['extract','Extract',goLoom],['dispense','Dispense',goDispense]];
 const RX=620,RW=652;c.fillStyle='#4a0e0e';c.strokeStyle='#a87838';c.lineWidth=2.5;c.beginPath();c.roundRect(RX,Y+8,RW,H-14,8);c.fill();c.stroke();
 const act=hubTab();TB.forEach(([k,lab,fn],i)=>{const x=RX+8+i*107,y=Y+13,w=101,h=H-24,on=act===k,hov=ptr&&ptr.x>x&&ptr.x<x+w&&ptr.y>y&&ptr.y<y+h;
  const gg=c.createLinearGradient(0,y,0,y+h);gg.addColorStop(0,on?'#c8401a':hov?'#5a3020':'#3a2418');gg.addColorStop(1,on?'#7a1a08':'#1c100a');c.fillStyle=gg;c.strokeStyle=on?'#ffd27a':'#6a4a2a';c.lineWidth=on?3:1.5;c.beginPath();c.roundRect(x,y,w,h,5);c.fill();c.stroke();
  navIcon(k,x+w/2,y+26,on?'#ffe0a0':'#a89070');c.fillStyle=on?'#ffe040':'#c8b8a0';c.font=`bold 15px ${FONT}`;c.textAlign='center';c.fillText(lab,x+w/2,y+h-8);
  if(!on)BTNS.push({x,y,w,h,fn:()=>fadeTo(fn,260)})})}
// ---------- WINDOW (main menu) ----------
function drawMenu(){const t=TNOW;cover(bgCanvas('01_bobbin_dusk'));const g=c.createLinearGradient(0,0,1280,0);g.addColorStop(0,'rgba(8,4,3,.85)');g.addColorStop(.4,'rgba(8,4,3,.35)');g.addColorStop(1,'rgba(8,4,3,.1)');c.fillStyle=g;c.fillRect(0,0,1280,720);
 // the crew standing in the van
 [['wm',560,250,.62],['ps',760,150,.66],['bd',960,110,.7],['hl',1150,140,.62]].forEach(([k,x,y,s],i)=>{const im=vnPortrait(k);c.save();c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=20;c.drawImage(im,x-280*s,y+Math.sin(t*1.3+i)*3,560*s,760*s);c.restore()});
 if(LOGO)c.drawImage(LOGO,40,20,330,252);
 c.fillStyle='rgba(20,10,8,.86)';c.strokeStyle='#c8963a';c.lineWidth=2.5;c.beginPath();c.roundRect(40,300,400,250,14);c.fill();c.stroke();
 c.fillStyle='#ffd27a';c.font=`bold 16px ${FONT}`;c.textAlign='left';c.fillText('CURRENT CONTRACT',62,334);c.fillStyle='#f4ead6';c.font=`bold 30px ${FONT}`;c.fillText('Chapter 1',62,372);c.fillStyle='#c8b48c';c.font=`italic 20px Georgia,serif`;c.fillText('Strings at Dusk',62,400);
 const p=SAVE.cleared;c.fillStyle='#2a1a12';c.beginPath();c.roundRect(62,418,356,14,7);c.fill();c.fillStyle='#e8a030';c.beginPath();c.roundRect(62,418,Math.max(14,356*p/11),14,7);c.fill();
 c.fillStyle='#f4ead6';c.font=`17px ${FONT}`;c.fillText(p+' / 11 stages cleared',62,458);const nx=Math.min(p,10);c.fillStyle='#c8b48c';c.font=`15px ${FONT}`;c.fillText('Next: '+(p>=11?'Chapter complete':STAGES[nx].n),62,484,356);
 btn(62,496,356,44,'DRIVE ▶',()=>fadeTo(goDrive),{fs:22,fill:'#a8401a',col:'#ffd27a'});
 squareBtn(1010,560,118,128,'STORAGE',()=>bagImg(),()=>fadeTo(goStorage));squareBtn(1140,560,118,128,'SETTINGS',null,()=>{SETRET='menu';goSettings()});
 if(NOTE&&TNOW-NOTE.t<2){c.fillStyle='#ffb080';c.font=`bold 18px ${FONT}`;c.textAlign='left';c.fillText(NOTE.x,62,590)}
 c.fillStyle='rgba(240,228,200,.6)';c.font=`italic 17px Georgia,serif`;c.textAlign='left';c.fillText('"Retrieve one strand of Silk. Low Quay, Deuterna."',44,690)}
// ---------- DRIVE ----------
function drawDrive(){cover(bgCanvas('02_bobbin_bridge'));c.fillStyle='rgba(8,4,3,.72)';c.fillRect(0,0,1280,720);
 c.fillStyle='#f4ead6';c.font=`bold 40px ${FONT}`;c.textAlign='left';c.fillText('DRIVE',40,64);c.fillStyle='#c8b48c';c.font=`italic 20px Georgia,serif`;c.fillText('Where to, Bobbin?',190,64);
 const farmOpen=SAVE.cleared>=3;
 const cards=[{k:'story',n:'STORY',s:'Chapter 1 · Strings at Dusk',d:'Follow the contract into Low Quay. Main stages, plus battle-only side stages.',open:1,fn:goStages,th:thumb(Math.min(SAVE.cleared,10)),info:SAVE.cleared+' / 11 cleared'},
  {k:'farm',n:'FARM',s:'EXP Farm · Thimble Farm',d:'Repeat 2-wave battles for level-up materials or Silver Thimbles for The Loom.',open:farmOpen,fn:goFarm,th:bgCanvas('09_canal'),info:farmOpen?'Open':'Clear Story Stage 3'},
  {k:'soon',n:'???',s:'Coming in a later chapter',d:'Another road. Bobbin is not ready for it yet.',open:0,th:null,info:'Locked'}];
 cards.forEach((q,i)=>{const x=40+i*408,y=100,w=388,h=500,hov=q.open&&ptr&&ptr.x>x&&ptr.x<x+w&&ptr.y>y&&ptr.y<y+h;c.save();if(hov)c.translate(0,-6);
  c.beginPath();c.roundRect(x,y,w,h,16);c.save();c.clip();if(q.th)c.drawImage(q.th,x-120,y,w+240,h);else{c.fillStyle='#140c0a';c.fillRect(x,y,w,h)}c.fillStyle=q.open?'rgba(0,0,0,.25)':'rgba(0,0,0,.75)';c.fillRect(x,y,w,h);
  const v=c.createLinearGradient(0,y+h-260,0,y+h);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(10,4,2,.95)');c.fillStyle=v;c.fillRect(x,y+h-260,w,260);c.restore();
  c.strokeStyle=hov?'#ffe8a0':q.open?'#c8963a':'#4a3a30';c.lineWidth=hov?4:3;c.stroke();
  c.fillStyle=q.open?'#ffd27a':'#7a6a60';c.font=`bold 46px ${FONT}`;c.textAlign='left';c.fillText(q.n,x+24,y+h-150);c.fillStyle=q.open?'#f4ead6':'#8a7a70';c.font=`bold 20px ${FONT}`;c.fillText(q.s,x+24,y+h-116);
  c.fillStyle='#d8cbb0';c.font=`17px Georgia,serif`;wrap(q.d,w-48).forEach((l,j)=>c.fillText(l,x+24,y+h-84+j*22));
  c.fillStyle=q.open?'#8af0a0':'#ff9a7a';c.font=`bold 15px ${FONT}`;c.fillText(q.info,x+24,y+h-22);if(!q.open)lockIcon(x+w/2,y+150,1.6);c.restore();
  if(q.open)BTNS.push({x,y,w,h,fn:()=>fadeTo(q.fn)});else if(q.k==='farm')BTNS.push({x,y,w,h,fn:()=>say2m('Clear Story Stage 3 to open the Farm')})});
 if(NOTE&&TNOW-NOTE.t<2){c.fillStyle='#ffb080';c.font=`bold 18px ${FONT}`;c.textAlign='left';c.fillText(NOTE.x,40,640)}}
// ---------- THEATER (enemy records) ----------
const THEATER={ch1:['rowdy','brat','garrick','usher','echo','m_bd','m_ps','m_wm','ossian','ossian2'],general:['drowned','shade','tide']};
const ENC_STAGE={rowdy:2,brat:2,drowned:4,shade:4,tide:5,garrick:6,usher:7,echo:8,m_bd:8,m_ps:8,m_wm:8,ossian:9,ossian2:9};
let THTAB='ch1',THSEL=null;
function thSeen(k){return (SAVE.seen&&SAVE.seen[k])||SAVE.cleared>ENC_STAGE[k]}
function thBase(k){return k==='ossian2'?'ossian':k}
function thPor(k){const b=thBase(k);if(!IMG['por_E_'+b])buildEnemy(b);return k==='ossian2'?IMG['por_E_ossian_2']:IMG['por_E_'+b]}
function drawTheater(){cover(bgCanvas('13_vault_theatre'));c.fillStyle='rgba(8,4,3,.8)';c.fillRect(0,0,1280,720);
 c.fillStyle='#f4ead6';c.font=`bold 40px ${FONT}`;c.textAlign='left';c.fillText('THEATER',40,64);c.fillStyle='#c8b48c';c.font=`italic 20px Georgia,serif`;c.fillText('Everyone you have faced, on record.',238,64);
 [['ch1','CHAPTER 1','Strings at Dusk'],['general','GENERAL','Base Hollows'],['ch2','CHAPTER 2','???']].forEach(([id,a,b],i)=>{const y=100+i*86,on=THTAB===id,lk=id==='ch2';c.fillStyle=on?'#5a2a10':'rgba(26,16,10,.92)';c.strokeStyle=on?'#ffd27a':'#5a4030';c.lineWidth=on?3:1.5;c.beginPath();c.roundRect(40,y,220,74,10);c.fill();c.stroke();
  c.fillStyle=lk?'#6a5a50':on?'#ffd27a':'#f4ead6';c.font=`bold 21px ${FONT}`;c.textAlign='left';c.fillText(a,58,y+32);c.fillStyle=lk?'#5a4a40':'#c8b48c';c.font=`italic 16px Georgia,serif`;c.fillText(b,58,y+56);if(lk)lockIcon(232,y+38,.55);
  if(!lk)BTNS.push({x:40,y,w:220,h:74,fn:()=>{THTAB=id;THSEL=null}})});
 const list=THEATER[THTAB]||[];if(!THSEL||!list.includes(THSEL))THSEL=list.find(thSeen)||list[0];
 const seenN=list.filter(thSeen).length;c.fillStyle='#c8b48c';c.font=`16px ${FONT}`;c.textAlign='left';c.fillText('Recorded '+seenN+' / '+list.length,44,380);
 list.forEach((k,i)=>{const col=i%4,row=Math.floor(i/4),x=290+col*122,y=96+row*140,w=112,h=130,sn=thSeen(k),on=THSEL===k;c.fillStyle='#120a08';c.strokeStyle=on?'#ffd27a':sn?'#8a5a30':'#3a2e28';c.lineWidth=on?3.5:2;c.beginPath();c.roundRect(x,y,w,h,8);c.fill();c.stroke();
  if(sn){const im=thPor(k);if(im)c.drawImage(im,x+6,y+6,w-12,w-12);c.fillStyle='#f4ead6';c.font=`bold 12px ${FONT}`;c.textAlign='center';c.fillText(k==='ossian2'?'The Unclaimed Lot':EDEF[k].n.replace(' (Pip)',''),x+w/2,y+h-9,w-8)}
  else{c.fillStyle='#2a221e';c.beginPath();c.arc(x+w/2,y+44,24,0,7);c.fill();c.beginPath();c.moveTo(x+20,y+104);c.quadraticCurveTo(x+w/2,y+56,x+w-20,y+104);c.fill();c.fillStyle='#6a5a50';c.font=`bold 13px ${FONT}`;c.textAlign='center';c.fillText('???',x+w/2,y+h-9)}
  BTNS.push({x,y,w,h,fn:()=>{THSEL=k}})});
 // detail
 const X=794,Y=86,Wd=456,Hd=610;c.fillStyle='rgba(24,14,10,.96)';c.strokeStyle='#c8963a';c.lineWidth=3;c.beginPath();c.roundRect(X,Y,Wd,Hd,14);c.fill();c.stroke();
 const k=THSEL;if(!k)return;if(!thSeen(k)){lockIcon(X+Wd/2,Y+200,2);c.fillStyle='#8a7a70';c.font=`bold 22px ${FONT}`;c.textAlign='center';c.fillText('Not yet recorded',X+Wd/2,Y+280);c.font=`16px ${FONT}`;c.fillText('Face it in Story Stage '+(ENC_STAGE[k]+1)+' to fill this page.',X+Wd/2,Y+310);return}
 const b=thBase(k),d=EDEF[b],hol=k==='ossian2';const im=IMG[hol?'E_ossian_2':'E_'+b];
 c.save();c.beginPath();c.roundRect(X+12,Y+12,Wd-24,220,10);c.clip();const rg=c.createRadialGradient(X+Wd/2,Y+150,10,X+Wd/2,Y+150,240);rg.addColorStop(0,'#4a2a22');rg.addColorStop(1,'#120a08');c.fillStyle=rg;c.fillRect(X+12,Y+12,Wd-24,220);
 if(im){const ar=im.width/im.height,hh=hol?300:260,ww=hh*ar;c.drawImage(im,X+Wd/2-ww*.56,Y+222-hh*.91,ww,hh)}c.restore();
 c.fillStyle='#f4ead6';c.font=`bold 26px ${FONT}`;c.textAlign='left';c.fillText(hol?d.n2:d.n.replace(' (Pip)',''),X+20,Y+266,Wd-40);c.fillStyle='#e8862a';c.font=`bold 14px ${FONT}`;c.fillText(hol?'Unconscious Hollow · Final Boss Phase 2':d.kind,X+20,Y+288);
 const rows=[['HP',`${d.hpB} + ${d.hpG} × Lv`],['Defense Lv','Level '+(d.defM>=0?'+':'−')+' '+Math.abs(d.defM||0)],['Speed',(hol?[d.spd[0]+2,d.spd[1]+2]:d.spd).join(' – ')],['Actions / turn',hol?5:d.slots]];
 rows.forEach(([a,v],i)=>{const x=X+20+(i%2)*214,y=Y+316+Math.floor(i/2)*26;c.fillStyle='#a89878';c.font=`14px ${FONT}`;c.fillText(a,x,y);c.fillStyle='#f4ead6';c.font=`bold 15px ${FONT}`;c.fillText(String(v),x+106,y)});
 const sk=hol?(d.pat2||[]).concat(['e_encore']):[...new Set(d.pat||[]).values()].concat(d.extra&&!hol&&b!=='ossian'?d.extra:[]);
 c.fillStyle='#ffd27a';c.font=`bold 14px ${FONT}`;c.fillText('SKILLS',X+20,Y+380);
 sk.slice(0,4).forEach((s,i)=>{const S=SK[s];if(!S)return;const y=Y+396+i*30;c.fillStyle='rgba(255,255,255,.04)';c.fillRect(X+16,y,Wd-32,26);if(ICONSALL[s])c.drawImage(ICONSALL[s],X+20,y+1,24,24);c.fillStyle='#f4ead6';c.font=`bold 14px ${FONT}`;c.fillText(S.n,X+52,y+18,200);c.fillStyle='#c8b48c';c.font=`13px ${FONT}`;c.textAlign='right';c.fillText(S.B+' / +'+S.C+' / '+S.nc+' coin'+(S.nc>1?'s':'')+(S.wt>1?' · Wt '+S.wt:''),X+Wd-24,y+18);c.textAlign='left'});
 c.fillStyle='#d8cbb0';c.font=`14px Georgia,serif`;wrap(hol?'The Silk swallowed the Keepsake Broker whole. A walking display cabinet of everything he ever bought, with a monocle for a face and strangers hanging from his threads.':d.lore,Wd-40).slice(0,5).forEach((l,i)=>c.fillText(l,X+20,Y+530+i*18))}
// ---------- STORY select: chapter column (scrolls up/down) + one big row of stages (scrolls left/right) ----------
let STX=0,STXT=null,CHY=0;
function stageRow(){const r=[];for(let i=0;i<11;i++){r.push({m:i});SIDE.filter(q=>q.after===i).forEach(q=>r.push({s:q}))}return r}
function rowX(r){let x=0;const out=[];for(const e of r){out.push(x);x+=(e.s?190:290)+18}return{xs:out,W:x}}
function drawStages(){cover(bgCanvas('02_bobbin_bridge'));c.fillStyle='rgba(8,4,3,.8)';c.fillRect(0,0,1280,720);
 btn(20,16,120,46,'◀ BACK',()=>fadeTo(goDrive),{fs:20});c.fillStyle='#f4ead6';c.font=`bold 34px ${FONT}`;c.textAlign='left';c.fillText('STORY',160,52);
 // chapter column
 const CX=20,CY=80,CW=220,CH_=620;c.save();c.beginPath();c.rect(CX-4,CY-4,CW+8,CH_+8);c.clip();
 [['CHAPTER 1','Strings at Dusk',1],['CHAPTER 2','???',0],['CHAPTER 3','???',0],['CHAPTER 4','???',0],['CHAPTER 5','???',0]].forEach(([a,b,op],i)=>{const y=CY+i*132-CHY,on=i===0;
  c.save();c.beginPath();c.roundRect(CX,y,CW,120,12);c.clip();if(op){const th=thumb(0);if(th)c.drawImage(th,CX,y,CW,124)}else{c.fillStyle='#1a120e';c.fillRect(CX,y,CW,120)}c.fillStyle=op?'rgba(0,0,0,.45)':'rgba(0,0,0,.6)';c.fillRect(CX,y,CW,120);c.restore();
  c.strokeStyle=on?'#ffd27a':'#4a3a30';c.lineWidth=on?4:2;c.beginPath();c.roundRect(CX,y,CW,120,12);c.stroke();
  c.fillStyle=op?'#ffd27a':'#7a6a60';c.font=`bold 24px ${FONT}`;c.textAlign='left';c.fillText(a,CX+16,y+44);c.fillStyle=op?'#f4ead6':'#6a5a50';c.font=`italic 19px Georgia,serif`;c.fillText(b,CX+16,y+74);
  if(op){c.fillStyle='#8af0a0';c.font=`bold 14px ${FONT}`;c.fillText(SAVE.cleared+' / 11 cleared',CX+16,y+102)}else lockIcon(CX+CW-36,y+60,.7);
  BTNS.push({x:CX,y:Math.max(CY,y),w:CW,h:120,fn:()=>{if(!op)say2m('Arrives in a later chapter.')}})});
 c.restore();
 // stage row
 const R0=stageRow(),{xs,W}=rowX(R0),RX=264,RY=80,RW=1000,RH=392;
 if(STXT===null){const idx=R0.findIndex(e=>e.m===SEL&&!SIDESEL);STXT=Math.max(0,Math.min(W-RW,xs[Math.max(0,idx)]-RW/2+145))}
 STX+=(STXT-STX)*.2;
 c.save();c.beginPath();c.rect(RX,RY-8,RW,RH+16);c.clip();
 R0.forEach((e,i)=>{const x=RX+xs[i]-STX,side=!!e.s,w=side?190:290,h=side?320:RH,y=RY+(RH-h)/2;if(x>RX+RW||x+w<RX)return;
  if(side){const q=e.s,op=sideOpen(q),on=SIDESEL===q.id,dn=SAVE.got[q.btl];c.save();c.beginPath();c.roundRect(x,y,w,h,14);c.clip();const th=thumb(q.after);if(th)c.drawImage(th,x-60,y,w+120,h);c.fillStyle=op?'rgba(50,10,60,.55)':'rgba(0,0,0,.78)';c.fillRect(x,y,w,h);c.restore();
   c.strokeStyle=on?'#f8d0ff':op?'#c070d8':'#3a2e38';c.lineWidth=on?5:3;c.beginPath();c.roundRect(x,y,w,h,14);c.stroke();
   c.fillStyle=op?'#f0c0ff':'#7a6a78';c.font=`bold 40px ${FONT}`;c.textAlign='left';c.fillText(q.id,x+16,y+50);c.fillStyle='#c070d8';c.beginPath();c.roundRect(x+16,y+62,120,24,6);c.fill();c.fillStyle='#120a08';c.font=`bold 13px ${FONT}`;c.fillText('BATTLE ONLY',x+26,y+79);
   c.fillStyle=op?'#f4ead6':'#7a6a70';c.font=`bold 21px ${FONT}`;wrap(BTL[q.btl].n,w-28).forEach((l,j)=>c.fillText(l,x+16,y+h-52+j*24));if(dn){c.fillStyle='#8af0a0';c.font=`bold 15px ${FONT}`;c.fillText('✓ CLEARED',x+16,y+112)}if(!op)lockIcon(x+w/2,y+h/2,1.1);
   BTNS.push({x,y,w,h,fn:()=>{if(!STDRAG){SIDESEL=q.id;SEL=q.after}}})}
  else{const k=e.m,op=k<=SAVE.cleared,dn=k<SAVE.cleared,on=k===SEL&&!SIDESEL,S=STAGES[k];c.save();c.beginPath();c.roundRect(x,y,w,h,16);c.clip();const th=op?thumb(k):null;if(th)c.drawImage(th,x-140,y,w+280,h);else{c.fillStyle='#1a120e';c.fillRect(x,y,w,h)}
   c.fillStyle=op?'rgba(0,0,0,.3)':'rgba(0,0,0,.75)';c.fillRect(x,y,w,h);const v=c.createLinearGradient(0,y+h-170,0,y+h);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.92)');c.fillStyle=v;c.fillRect(x,y+h-170,w,170);c.restore();
   c.strokeStyle=on?'#ffd27a':op?'#8a5a30':'#3a2a22';c.lineWidth=on?5:3;c.beginPath();c.roundRect(x,y,w,h,16);c.stroke();
   c.fillStyle=op?'#f0c070':'#6a5a50';c.font=`bold 60px ${FONT}`;c.textAlign='left';c.fillText(String(k+1).padStart(2,'0'),x+18,y+68);
   const tg=TAGS[S.tag];c.font=`bold 14px ${FONT}`;const tw=c.measureText(tg[0]).width+16;c.fillStyle=op?tg[1]:'#4a3e38';c.beginPath();c.roundRect(x+18,y+80,tw,24,6);c.fill();c.fillStyle='#120a08';c.fillText(tg[0],x+26,y+97);
   if(dn){c.fillStyle='#8af0a0';c.font=`bold 16px ${FONT}`;c.fillText('✓ CLEARED',x+18,y+128)}
   c.fillStyle=op?'#f4ead6':'#7a6a60';c.font=`bold 25px ${FONT}`;wrap(S.n,w-36).slice(0,2).forEach((l,j,a)=>c.fillText(l,x+18,y+h-30-(a.length-1-j)*30));if(!op)lockIcon(x+w/2,y+h/2,1.4);
   BTNS.push({x,y,w,h,fn:()=>{if(!STDRAG){SEL=k;SIDESEL=null}}})}});
 c.restore();
 const fade=(x,d)=>{const g=c.createLinearGradient(x,0,x+d*40,0);g.addColorStop(0,'rgba(8,4,3,.85)');g.addColorStop(1,'rgba(8,4,3,0)');c.fillStyle=g;c.fillRect(Math.min(x,x+d*40),RY-8,40,RH+16)};if(STX>4)fade(RX,1);if(STX<W-RW-4)fade(RX+RW,-1);
 btn(RX-4,RY+RH/2-34,44,68,'◀',()=>{STXT=Math.max(0,STXT-600)},{fs:24});btn(RX+RW-40,RY+RH/2-34,44,68,'▶',()=>{STXT=Math.min(W-RW,STXT+600)},{fs:24});
 STROW={x:RX,y:RY,w:RW,h:RH,max:Math.max(0,W-RW)};
 // detail strip
 const DY=488,DH=220;c.fillStyle='rgba(28,18,14,.96)';c.strokeStyle=SIDESEL?'#c070d8':'#c8963a';c.lineWidth=3;c.beginPath();c.roundRect(RX,DY,RW,DH,14);c.fill();c.stroke();
 if(SIDESEL){const q=SIDE.find(z=>z.id===SIDESEL),b=BTL[q.btl],op=sideOpen(q);
  c.fillStyle='#e0a0f0';c.font=`bold 18px ${FONT}`;c.textAlign='left';c.fillText('STAGE '+q.id+'  ·  BATTLE ONLY',RX+22,DY+34);c.fillStyle='#f4ead6';c.font=`bold 30px ${FONT}`;c.fillText(b.n,RX+22,DY+70);c.fillStyle='#c8b48c';c.font=`italic 17px Georgia,serif`;c.fillText(q.loc,RX+22,DY+96);
  c.fillStyle='#e8dcc6';c.font=`18px Georgia,serif`;wrap(q.d,420).slice(0,3).forEach((l,i)=>c.fillText(l,RX+22,DY+126+i*24));
  b.foes.forEach((k,j)=>{const im=IMG['por_E_'+k];const px=RX+470+j*58,py=DY+24;c.fillStyle='#120a08';c.fillRect(px,py,52,52);if(im)c.drawImage(im,px,py,52,52);else buildEnemy(k);c.strokeStyle='#5a3a2a';c.lineWidth=2;c.strokeRect(px,py,52,52)});
  const tl=Math.min(...['bd','ps','wm'].map(charLv));c.fillStyle=tl>=b.lv?'#8af0a0':'#ff9a7a';c.font=`bold 16px ${FONT}`;c.fillText('Enemy Lv '+b.lv+' · your lowest Lv '+tl,RX+470,DY+100);c.fillStyle='#c8b48c';c.font=`14px ${FONT}`;c.fillText('Optional: does not block the story.',RX+470,DY+122);
  rewardBlock(RX+470,DY+140,SAVE.got[q.btl]?null:BATTLE_RW[q.btl]);
  if(op)btn(RX+RW-230,DY+DH-84,208,66,SAVE.got[q.btl]?'REPLAY':'BATTLE',()=>fadeTo(()=>startSide(q)),{fs:30,fill:'#7a2a8a',col:'#f0c0ff'});else{c.fillStyle='#ff9a7a';c.font=`bold 17px ${FONT}`;c.textAlign='right';c.fillText('Clear stage '+(q.after+1)+' to unlock',RX+RW-24,DY+DH-40)}}
 else{const S=STAGES[SEL],op=SEL<=SAVE.cleared;
  c.fillStyle='#f0c070';c.font=`bold 18px ${FONT}`;c.textAlign='left';c.fillText('STAGE '+(SEL+1)+'  ·  '+TAGS[S.tag][0],RX+22,DY+34);c.fillStyle='#f4ead6';c.font=`bold 30px ${FONT}`;c.fillText(S.n,RX+22,DY+70,440);c.fillStyle='#c8b48c';c.font=`italic 17px Georgia,serif`;c.fillText(S.loc,RX+22,DY+96,440);
  c.fillStyle='#e8dcc6';c.font=`18px Georgia,serif`;wrap(S.d,430).slice(0,3).forEach((l,i)=>c.fillText(l,RX+22,DY+126+i*24));
  if(S.b){c.fillStyle='#e8862a';c.font=`bold 16px ${FONT}`;c.fillText('⚔ '+S.b.join('  ·  ⚔ '),RX+470,DY+40,300);const rl=STAGE_LV[SEL];if(rl){const tl=Math.min(...['bd','ps','wm'].map(charLv));c.fillStyle=tl>=rl?'#8af0a0':'#ff9a7a';c.fillText('Recommended Lv '+rl+' · your lowest Lv '+tl,RX+470,DY+66,300)}}
  rewardBlock(RX+470,DY+140,SAVE.got['s'+SEL]?null:Object.assign({thimble:120},STAGE_RW[SEL]||{}));
  if(op)btn(RX+RW-230,DY+DH-84,208,66,SEL<SAVE.cleared?'REPLAY':'PLAY',()=>fadeTo(()=>startStage(SEL)),{fs:32,fill:'#a8401a',col:'#ffd27a'});else{c.fillStyle='#ff9a7a';c.font=`bold 17px ${FONT}`;c.textAlign='right';c.fillText('Clear stage '+SEL+' to unlock',RX+RW-24,DY+DH-40)}}}
function rewardBlock(x,y,rw){c.textAlign='left';if(!rw){c.fillStyle='#8af0a0';c.font=`bold 17px ${FONT}`;c.fillText('✓ First-clear reward collected',x,y+30);return}
 c.fillStyle='#ffd27a';c.font=`bold 16px ${FONT}`;c.fillText('FIRST CLEAR REWARD',x,y+4);const ks=RES_ORDER.filter(k=>rw[k]);ks.forEach((k,i)=>{const px=x+i*92;c.drawImage(itemImg(k),px,y+12,46,46);c.fillStyle='#f4ead6';c.font=`bold 19px ${FONT}`;c.fillText('×'+rw[k],px+48,y+40);c.fillStyle='#c8b48c';c.font=`12px ${FONT}`;c.fillText(ITEMS[k].n,px,y+72,88)})}
let STROW=null,STDRAG=0,STDOWN=null;
cv.addEventListener('pointerdown',e=>{if(MODE!=='stages'||TUT)return;const p=pt(e);STDOWN={x:p.x,y:p.y,sx:STXT||0,cy:CHY};STDRAG=0});
cv.addEventListener('pointermove',e=>{if(MODE!=='stages'||!STDOWN||!STROW)return;const p=pt(e);const dx=p.x-STDOWN.x,dy=p.y-STDOWN.y;
 if(STDOWN.x<250){if(Math.abs(dy)>8)STDRAG=1;CHY=Math.max(0,Math.min(5*132-620,STDOWN.cy-dy))}else if(STDOWN.y>STROW.y&&STDOWN.y<STROW.y+STROW.h){if(Math.abs(dx)>8)STDRAG=1;STXT=Math.max(0,Math.min(STROW.max,STDOWN.sx-dx));STX=STXT}});
cv.addEventListener('pointerup',()=>{setTimeout(()=>{STDOWN=null;STDRAG=0},0)});
cv.addEventListener('wheel',e=>{if(MODE!=='stages'||!STROW)return;e.preventDefault();const p=pt(e);if(p.x<250)CHY=Math.max(0,Math.min(5*132-620,CHY+e.deltaY*.6));else STXT=Math.max(0,Math.min(STROW.max,(STXT||0)+(e.deltaY+e.deltaX)*.8))},{passive:false});
