"""Render the UI style preview sheet -> previews/ui_style_sheet.png
Usage (repo root): python3 build_g3.py (if stale) && python3 tools/mk_ui_sheet.py
Uses the built page so the real helpers are available (status icons, skill icons, ELEM, ohTicket, ticketBit, Oswald).
Buttons/panels live inside the game's block scope, so their draw code is copied 1:1 below (source noted per helper).
Companion doc: docs/ui_style_guide.md"""
import os,shutil,asyncio,base64
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.chdir(ROOT)
CHROME=shutil.which('google-chrome') or shutil.which('chromium') or shutil.which('chromium-browser')
from playwright.async_api import async_playwright
JS=r"""
(()=>{const D=__PW.data();const C0=c;const F="'Oswald','Arial Narrow',sans-serif";
const S=document.createElement('canvas');S.width=1600;S.height=1640;const g=S.getContext('2d');c=g;
c.fillStyle='#140a08';c.fillRect(0,0,S.width,S.height);
const T=(t,x,y,o={})=>{c.save();c.font=o.f||`bold 16px ${F}`;c.fillStyle=o.col||'#f4ead6';c.textAlign=o.al||'left';c.fillText(t,x,y,o.mw);c.restore()};
const head=(t,x,y)=>{T(t,x,y,{f:`bold 22px ${F}`,col:'#ffd27a'});c.fillStyle='#4a2e1c';c.fillRect(x,y+8,760,2)};
// ---- copied helpers (exact styles) ----
// g3_story.js btn()
function btn(x,y,w,h,label,o={}){const hov=o.hov;c.save();
 c.fillStyle=o.dis?'rgba(30,22,20,.7)':o.fill||(hov?'#3a2014':'rgba(26,14,10,.9)');c.strokeStyle=o.dis?'#5a4a40':o.col||'#c8963a';c.lineWidth=o.lw||3;c.beginPath();c.roundRect(x,y,w,h,o.r??12);c.fill();c.stroke();
 c.fillStyle=o.dis?'#7a6a60':o.tc||'#f4ead6';c.font=`${o.wt||'bold'} ${o.fs||28}px ${F}`;c.textAlign='center';c.textBaseline='middle';c.fillText(label,x+w/2,y+h/2+1);c.textBaseline='alphabetic';c.restore()}
// g3_gacha.js tabBtn()
function tabBtn(x,y,w,h,label,sub,on,dis){c.save();c.fillStyle=on?'#5a2a10':'rgba(30,18,12,.92)';c.strokeStyle=on?'#ffd27a':'#7a5a3a';c.lineWidth=on?3.5:2;c.beginPath();c.roundRect(x,y,w,h,10);c.fill();c.stroke();
 c.fillStyle=dis?'#7a6a60':on?'#ffd27a':'#f4ead6';c.font=`bold 22px ${F}`;c.textAlign='left';c.fillText(label,x+16,y+h/2+(sub?-2:7));if(sub){c.fillStyle=dis?'#6a5a50':'#c8b48c';c.font=`13px ${F}`;c.fillText(sub,x+16,y+h/2+18)}c.restore()}
// g3_gacha.js frameBox()
function frameBox(x,y,w,h){c.fillStyle='#5a3a1c';c.beginPath();c.roundRect(x-10,y-10,w+20,h+20,14);c.fill();c.strokeStyle='#2a1608';c.lineWidth=4;c.stroke();c.strokeStyle='#c8963a';c.lineWidth=2;c.beginPath();c.roundRect(x-4,y-4,w+8,h+8,10);c.stroke()}
// g3_hub.js nav tab
function navTab(x,y,w,h,lab,on,hov){const gg=c.createLinearGradient(0,y,0,y+h);gg.addColorStop(0,on?'#c8401a':hov?'#5a3020':'#3a2418');gg.addColorStop(1,on?'#7a1a08':'#1c100a');c.fillStyle=gg;c.strokeStyle=on?'#ffd27a':'#6a4a2a';c.lineWidth=on?3:1.5;c.beginPath();c.roundRect(x,y,w,h,5);c.fill();c.stroke();
 c.fillStyle=on?'#ffe040':'#c8b8a0';c.font=`bold 15px ${F}`;c.textAlign='center';c.fillText(lab,x+w/2,y+h-8)}
// g3_ui.js numTag(), resOrb()
function numTag(x,y,n){c.fillStyle='#f0c060';c.font=`bold 24px ${F}`;c.textAlign='center';c.lineWidth=4;c.strokeStyle='#1a0e08';c.strokeText(n,x,y);c.fillText(n,x,y)}
function resOrb(x,y,r,v){const pos=v>=0;const q=c.createRadialGradient(x-4,y-5,2,x,y,r);q.addColorStop(0,pos?'#cfe8ff':'#f0d0ff');q.addColorStop(.5,pos?'#3a7ae8':'#8a3ab0');q.addColorStop(1,pos?'#0c2a6a':'#2a0c3a');
 c.fillStyle=q;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.strokeStyle=v<=-25?'#ff5050':v>=25?'#fff0a0':'#0c0a10';c.lineWidth=2.5;c.stroke();c.fillStyle='#fff';c.font=`bold ${Math.round(r*.85)}px ${F}`;c.textAlign='center';c.fillText((v>0?'+':'')+v,x,y+r*.3)}
// lockIcon (g3_story.js)
function lockIcon(x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle='#c8b48c';c.lineWidth=5;c.beginPath();c.arc(0,-10,13,Math.PI,0);c.stroke();c.fillStyle='#c8b48c';c.beginPath();c.roundRect(-19,-10,38,30,6);c.fill();c.fillStyle='#1a100c';c.beginPath();c.arc(0,2,4,0,7);c.fill();c.fillRect(-2,2,4,9);c.restore()}

T('Patchwork Company · UI style sheet',24,44,{f:`bold 34px ${F}`});
T('Values extracted from g3_ui.js, g3_story.js, g3_hub.js, g3_chars.js, g3_gacha.js, status_icons.js, border.js · see docs/ui_style_guide.md',24,70,{f:`italic 16px Georgia,serif`,col:'#c8b48c'});
T('Font check: Oswald '+(document.fonts.check('20px Oswald')?'loaded':'NOT loaded (fallback shown)'),1576,44,{al:'right',f:`13px ${F}`,col:'#8a7a6a'});

// ---- 1. palette ----
const sw=(x,y,hex,name,use)=>{c.fillStyle=hex;c.fillRect(x,y,46,46);c.strokeStyle='#000';c.lineWidth=1;c.strokeRect(x+.5,y+.5,45,45);T(name,x+54,y+16,{f:`bold 14px ${F}`,mw:128});T(hex,x+54,y+31,{f:`12px ${F}`,col:'#c8b48c'});T(use,x+54,y+45,{f:`11px ${F}`,col:'#8a7a6a',mw:128})};
head('1 · Core palette',24,110);
const PAL=[
 ['#0c0606','Page bg','html body / letterbox'],['#140a08','Hub bg','drawHub fill'],['#120a08','Ink-dark','text stroke, img wells'],['#1c120e','Panel solid','#ov .panel, char info'],['#2a1a12','Card fill','#ov .card, bar tracks'],['#3a2416','Header bar','frameBox title strip'],['#5a3a1c','Wood frame','frameBox outer'],['#4a2e1c','Divider','h3 underline, rules'],
 ['#c8963a','Brass','default border, labels'],['#8a5a30','Brass dim','scrollbar, open card'],['#a87838','Brass nav','hub nav panels'],['#ffd27a','Gold','headings, selected'],['#f0c070','Gold arrow','ally arrows, stage no.'],['#f0c060','Speed tag','numTag'],['#e8a030','Progress','progress fill'],['#e8642a','Orange','portrait ring, START'],
 ['#f4ead6','Text','primary text'],['#c8b48c','Text 2','subtitles, labels'],['#e8dcc6','Body serif','Georgia descriptions'],['#d8cbb0','Body dim','tooltip / 2nd para'],['#8a7a6a','Muted','hints, footnotes'],['#7a6a60','Disabled','locked text'],['#a8401a','CTA fill','PLAY / EQUIP'],['#5a2a10','Selected','tab on fill'],
 ['#8af0a0','Success','CLEARED, Favored, +'],['#f0e080','Even','clash 40-59%'],['#ff7a6a','Struggling','clash <40%'],['#ff9a7a','Warn','not met / unlock'],['#ffb080','Note','say2m toasts'],['#ff5050','Panic','PANIC / SEATED'],['#e04040','Danger','boss tag, reset'],['#bfeaf6','Defense','DEF glow, ring']];
PAL.forEach((p,i)=>sw(24+(i%8)*195,124+Math.floor(i/8)*58,...p));

// ---- 2. elements + rarity + characters ----
head('2 · Elements (border.js ELEM: col / dk / lt) · Rarity (STARCOL) · Contractor colours',24,372);
Object.keys(ELEM).forEach((k,i)=>{const E=ELEM[k],x=24+i*172,y=388;[E.col,E.dk,E.lt].forEach((h,j)=>{c.fillStyle=h;c.fillRect(x+j*40,y,38,38);c.strokeStyle='#000';c.strokeRect(x+j*40+.5,y+.5,37,37)});T(E.name+' · '+k,x,y+56,{f:`bold 14px ${F}`});T(E.col,x,y+72,{f:`12px ${F}`,col:'#c8b48c'})});
[['★1','#9ab8d8'],['★2','#ffcc40'],['★3','#d890ff']].forEach(([s,h],i)=>{const x=24+i*120,y=480;c.fillStyle=h;c.fillRect(x,y,40,40);T(s,x+48,y+18,{f:`bold 18px ${F}`,col:h});T(h,x+48,y+36,{f:`12px ${F}`,col:'#c8b48c'})});
const CHS=[['bd','Baldric'],['ps','Patcheson'],['wm','Whisperwyn']],SETS=[['CHCOL',{bd:'#3a8ab8',ps:'#c83a4c',wm:'#5a62c8'}],['NAMECOL',{bd:'#2a6a8a',ps:'#8c1a2c',wm:'#2a2e6a'}],['Exchange',{bd:'#3a9ab8',ps:'#e8782a',wm:'#d8b048'}],['cardFace bg',{bd:'#1f4a5e',ps:'#4a1428',wm:'#1e2450'}]];
T('Same contractor, four colour sets (inconsistent):',400,478,{f:`bold 13px ${F}`,col:'#ff9a7a'});
SETS.forEach(([n,m],j)=>{const x=400+j*290,y=486;T(n,x,y+50,{f:`12px ${F}`,col:'#c8b48c'});CHS.forEach(([k],i)=>{c.fillStyle=m[k];c.fillRect(x+i*44,y,40,36);T(k,x+i*44+12,y+24,{f:`bold 13px ${F}`})})});

// ---- 3. buttons ----
head('3 · Buttons (btn / tabBtn / hub nav / battle HUD)',24,572);
btn(24,590,170,52,'DEFAULT',{fs:22});T('btn() fill rgba(26,14,10,.9) · #c8963a lw3 r12',24,660,{f:`11px ${F}`,col:'#8a7a6a'});
btn(214,590,170,52,'HOVER',{fs:22,hov:1});T('hover fill #3a2014',214,660,{f:`11px ${F}`,col:'#8a7a6a'});
btn(404,590,170,52,'PLAY',{fs:26,fill:'#a8401a',col:'#ffd27a'});T('CTA fill #a8401a · stroke #ffd27a',404,660,{f:`11px ${F}`,col:'#8a7a6a'});
btn(594,590,170,52,'LOCKED',{fs:22,dis:1});T('disabled #5a4a40 / text #7a6a60',594,660,{f:`11px ${F}`,col:'#8a7a6a'});
btn(784,590,170,52,'SURRENDER',{fs:22,fill:'#8a1a14',col:'#ffb0a0'});T('danger #8a1a14 / #ffb0a0',784,660,{f:`11px ${F}`,col:'#8a7a6a'});
btn(974,590,170,52,'IDENTITY',{fs:22,fill:'#7a2a8a',col:'#f0c0ff'});T('identity / side stage purple',974,660,{f:`11px ${F}`,col:'#8a7a6a'});
btn(1164,590,120,46,'◀ BACK',{fs:20});T('screen BACK 120×46 @20,18',1164,660,{f:`11px ${F}`,col:'#8a7a6a'});
btn(1304,590,114,50,'Normal',{fs:20,fill:'#a8401a',col:'#ffd27a'});btn(1424,590,114,50,'Fast',{fs:20,col:'#8a5a30'});T('settings option on / off',1304,660,{f:`11px ${F}`,col:'#8a7a6a'});
tabBtn(24,680,240,72,'Standard Weave','Identities ★1 to ★3',1);tabBtn(280,680,240,72,'Exchange','Shards → Identities',0);tabBtn(536,680,240,72,'Featured Weave','Coming later',0,1);lockIcon(752,716,.55);
c.fillStyle='#4a0e0e';c.strokeStyle='#a87838';c.lineWidth=2.5;c.beginPath();c.roundRect(800,676,340,82,8);c.fill();c.stroke();navTab(808,681,101,62,'Window',1);navTab(915,681,101,62,'Patches',0);navTab(1022,681,101,62,'Drive',0,1);
T('hub nav: active / idle / hover',800,776,{f:`11px ${F}`,col:'#8a7a6a'});
// battle HUD: AUTO, gear START, numTag, resolve orb, clash label
{const b={x:1160,y:690,w:104,h:44};c.fillStyle='rgba(20,10,8,.88)';c.strokeStyle='#c8963a';c.lineWidth=2.5;c.beginPath();c.roundRect(b.x,b.y,b.w,b.h,10);c.fill();c.stroke();T('AUTO',b.x+b.w/2,b.y+29,{al:'center',f:`bold 18px ${F}`});
 c.fillStyle='#7a2a10';c.strokeStyle='#ffd27a';c.beginPath();c.roundRect(1272,690,104,44,10);c.fill();c.stroke();T('AUTO ●',1324,719,{al:'center',f:`bold 18px ${F}`,col:'#ffe8b0'});
 c.save();c.translate(1450,712);c.scale(.62,.62);c.fillStyle='#e8642a';c.beginPath();for(let i=0;i<24;i++){const a=i/24*6.283,r=i%2?52:60;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.fill();c.lineWidth=4;c.strokeStyle='#2a1208';c.stroke();c.fillStyle='#ffb04a';c.beginPath();c.arc(0,0,38,0,7);c.fill();c.stroke();c.fillStyle='#2a1208';c.font=`bold 21px ${F}`;c.textAlign='center';c.fillText('START',0,8);c.restore();
 numTag(1530,722,5);T('HUD: AUTO off/on · START gear · speed tag',1160,776,{f:`11px ${F}`,col:'#8a7a6a'})}

// ---- 4. panels ----
head('4 · Panels, frames, dialogue, toasts',24,812);
c.fillStyle='rgba(28,18,14,.96)';c.strokeStyle='#c8963a';c.lineWidth=3;c.beginPath();c.roundRect(24,830,300,190,14);c.fill();c.stroke();
T('STAGE 3  ·  DIALOGUE & BATTLE',44,862,{f:`bold 16px ${F}`,col:'#f0c070'});T('Welcome to Low Quay',44,896,{f:`bold 28px ${F}`});T('Low Quay · Pawn Street',44,922,{f:`italic 17px Georgia,serif`,col:'#c8b48c'});
T('Memories sold in jars in every window,',44,952,{f:`17px Georgia,serif`,col:'#e8dcc6'});T('✓ CLEARED',44,1000,{f:`bold 16px ${F}`,col:'#8af0a0'});
{const tg=['DIALOGUE & BATTLE','#e8862a'];c.font=`bold 14px ${F}`;const tw=c.measureText(tg[0]).width+16;c.fillStyle=tg[1];c.beginPath();c.roundRect(180,980,tw,24,6);c.fill();T(tg[0],188,997,{f:`bold 14px ${F}`,col:'#120a08'})}
T('detail panel rgba(28,18,14,.96) · #c8963a lw3 r14',24,1038,{f:`11px ${F}`,col:'#8a7a6a'});
frameBox(354,840,300,170);c.fillStyle='rgba(22,14,10,.98)';c.fillRect(354,840,300,170);c.fillStyle='#3a2416';c.fillRect(354,840,300,40);T('CONTRACTORS',370,867,{f:`bold 18px ${F}`,col:'#ffd27a'});T('3 / 12 hired',494,867,{f:`14px ${F}`,col:'#c8b48c'});
[['HP','72'],['Speed','3–6'],['Def Lv','2']].forEach(([a,b],i)=>{const y=910+i*30;c.fillStyle=i%2?'rgba(255,255,255,.02)':'rgba(255,255,255,.05)';c.fillRect(364,y-20,280,28);T(a,376,y,{f:`16px ${F}`,col:'#c8b48c'});T(b,634,y,{al:'right',f:`bold 17px ${F}`})});
T('frameBox (wood + brass) + #3a2416 header',344,1038,{f:`11px ${F}`,col:'#8a7a6a'});
// dialogue box (g3_story.js drawScene)
{const bx=684,by=860,bw=520,bh=150;c.fillStyle='rgba(22,12,9,.93)';c.strokeStyle='#c8963a';c.lineWidth=3;c.beginPath();c.roundRect(bx,by,bw,bh,16);c.fill();c.stroke();
 const nm='WHISPERWYN';c.font=`bold 24px ${F}`;const nw=c.measureText(nm).width+40;c.fillStyle='#2a2e6a';c.beginPath();c.roundRect(bx+30,by-22,nw,42,10);c.fill();c.strokeStyle='#120806';c.lineWidth=2;c.stroke();T(nm,bx+30+nw/2,by+7,{al:'center',f:`bold 24px ${F}`,col:'#fff6e6'});
 T('Keep that.',bx+36,by+56,{f:`25px Georgia,serif`,col:'#f6ecd8'});T('(It is a ticket. It is expecting you.)',bx+36,by+92,{f:`italic 22px Georgia,serif`,col:'#f0c070'});
 c.fillStyle='#f0c070';c.beginPath();c.moveTo(bx+bw-40,by+bh-28);c.lineTo(bx+bw-24,by+bh-28);c.lineTo(bx+bw-32,by+bh-18);c.fill();
 T('VN dialogue: rgba(22,12,9,.93) · name plate NAMECOL · Georgia 25 · translation italic #f0c070',684,1038,{f:`11px ${F}`,col:'#8a7a6a'})}
// Voice / narration variants
{const v=[[1234,'rgba(30,4,6,.93)','#a01818','THE VOICE','#ff6a6a','25px Georgia,serif'],[1234,'rgba(10,8,12,.88)','#6a6070','','#d8d0e0','italic 23px Georgia,serif']];
 v.forEach(([x,f,s,n,tc,ft],i)=>{const y=850+i*90;c.fillStyle=f;c.strokeStyle=s;c.lineWidth=3;c.beginPath();c.roundRect(x,y,340,72,14);c.fill();c.stroke();T(n?'The Voice line':'Narration line',x+20,y+44,{f:ft,col:tc})});
 T('Voice (red) · narration (grey)',1234,1038,{f:`11px ${F}`,col:'#8a7a6a'})}
// toast + flash + clash label
{c.fillStyle='rgba(20,12,8,.95)';c.strokeStyle='#ffd27a';c.lineWidth=2.5;c.beginPath();c.roundRect(24,1056,300,60,14);c.fill();c.stroke();T('STAGE 3 FIRST CLEAR',174,1092,{al:'center',f:`bold 17px ${F}`,col:'#ffd27a'});
 c.font=`bold 28px ${F}`;const t='Not enough coins';const w=c.measureText(t).width+44;c.fillStyle='rgba(12,6,4,.92)';c.beginPath();c.roundRect(354,1066,w,42,12);c.fill();c.strokeStyle='#ff8a5a';c.lineWidth=2.5;c.stroke();T(t,354+w/2,1097,{al:'center',f:`bold 28px ${F}`,col:'#ffd0b0'});
 [['Favored','#8af0a0'],['Even','#f0e080'],['Struggling','#ff7a6a'],['Unopposed','#d8d0c0']].forEach(([s,col],i)=>{c.font=`bold 15px ${F}`;const w=c.measureText(s).width+16,mx=820+i*110;c.fillStyle='rgba(10,6,4,.85)';c.beginPath();c.roundRect(mx-w/2,1074,w,22,8);c.fill();c.strokeStyle=col;c.lineWidth=2;c.stroke();T(s,mx,1091,{al:'center',f:`bold 15px ${F}`,col})});
 resOrb(1290,1086,16,12);resOrb(1340,1086,16,-30);T('toast · battle flash · clash labels · Resolve orbs',24,1134,{f:`11px ${F}`,col:'#8a7a6a'})}

// ---- 5. cards ----
head('5 · Card frames (gacha cardFace, ID select, roster) and skill icons',24,1170);
[1,2,3].forEach((st,i)=>{const col={1:'#9ab8d8',2:'#ffcc40',3:'#d890ff'}[st],W=150,H=205,x=24+i*170,y=1186;const q=c.createLinearGradient(0,y,0,y+H);q.addColorStop(0,['#1f4a5e','#4a1428','#1e2450'][i]);q.addColorStop(1,'#080608');c.fillStyle=q;c.beginPath();c.roundRect(x+3,y+3,W-6,H-6,9);c.fill();
 const v=c.createLinearGradient(0,y+H-80,0,y+H);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.92)');c.fillStyle=v;c.fillRect(x+3,y+H-80,W-6,77);
 c.lineWidth=5;c.strokeStyle=col;c.beginPath();c.roundRect(x+3,y+3,W-6,H-6,9);c.stroke();c.lineWidth=1.5;c.strokeStyle='rgba(255,245,220,.7)';c.beginPath();c.roundRect(x+8,y+8,W-16,H-16,6);c.stroke();
 c.font=`bold 18px ${F}`;c.textAlign='right';c.lineWidth=4;c.strokeStyle='#120a06';c.strokeText('★'.repeat(st),x+W-10,y+28);c.fillStyle=col;c.fillText('★'.repeat(st),x+W-10,y+28);
 T(['Baldric','Keepsake Usher','Keepsake Broker'][i],x+10,y+H-26,{f:`bold 14px ${F}`,col:'#fff4e0'});T(['Contractor','Keepsake Usher','Keepsake Broker'][i],x+10,y+H-11,{f:`11px ${F}`,col:'#c8b48c'});
 if(i===0){c.fillStyle='#c41e3a';c.beginPath();c.roundRect(x+10,y+12,52,20,5);c.fill();T('NEW!',x+36,y+27,{al:'center',f:`bold 13px ${F}`,col:'#fff'})}});
T('gacha cardFace: r12, STARCOL lw6 + cream inner line',24,1408,{f:`11px ${F}`,col:'#8a7a6a'});
// roster card (square corners, brass)
{const x=540,y=1186,w=110,h=180;c.fillStyle='#0e0806';c.fillRect(x-3,y-3,w+6,h+6);const q=c.createLinearGradient(0,y,0,y+h);q.addColorStop(0,'#3a8ab8');q.addColorStop(1,'#120c0a');c.fillStyle=q;c.fillRect(x,y,w,h);c.strokeStyle='#c8963a';c.lineWidth=2.5;c.strokeRect(x,y,w,h);
 c.fillStyle='rgba(12,8,6,.85)';c.beginPath();c.roundRect(x+6,y+6,50,22,5);c.fill();T('Lv.07',x+10,y+22,{f:`bold 14px ${F}`,col:'#ffd27a'});T('Baldric',x+w/2,y+h-22,{al:'center',f:`bold 16px ${F}`});T('★1 Contractor',x+w/2,y+h-8,{al:'center',f:`10px ${F}`,col:'#c8b48c'});
 const x2=670;c.fillStyle='#0e0806';c.fillRect(x2-3,y-3,w+6,h+6);c.fillStyle='#1f2a40';c.fillRect(x2,y,w,h);c.strokeStyle='#ffcc40';c.lineWidth=2.5;c.strokeRect(x2,y,w,h);T('★★',x2+8,y+22,{f:`bold 18px ${F}`,col:'#ffcc40'});
 c.fillStyle='#8af0a0';c.beginPath();c.roundRect(x2+w-58,y+8,52,18,5);c.fill();T('EQUIPPED',x2+w-32,y+21,{al:'center',f:`bold 10px ${F}`,col:'#0e2010'});
 T('roster / ID select: square corners',540,1408,{f:`11px ${F}`,col:'#8a7a6a'})}
// skill icons (real, from ICONSALL)
{const ks=Object.keys(D.ICONSALL);const pick=['volt_cleave','pie_to_the_face','frost_wire','garrote'].filter(k=>D.ICONSALL[k]);const L=(pick.length?pick:ks.slice(0,4)).concat(ks.filter(k=>/pass|^p_|_pas/.test(k)).slice(0,1));
 L.slice(0,5).forEach((k,i)=>{c.drawImage(D.ICONSALL[k],820+i*100,1200,90,90);T(k.slice(0,14),865+i*100,1306,{al:'center',f:`11px ${F}`,col:'#c8b48c'})});
 T('skill icons: octagon, frame colour = element, ornament = tier (border.js / icons.html)',820,1330,{f:`11px ${F}`,col:'#8a7a6a'})}

// ---- 6. status grid + tickets ----
head('6 · Status icons (drawStatusGrid: Potency bottom-left, Count bottom-right) · Ticket motif',24,1448);
{c.fillStyle='rgba(0,0,0,.75)';c.fillRect(60,1468,90,8);c.fillStyle='#5ad07a';c.fillRect(61,1469,60,6);c.fillStyle='rgba(0,0,0,.75)';c.fillRect(300,1468,90,8);c.fillStyle='#e8443a';c.fillRect(301,1469,70,6);
 drawStatusGrid(115,1482,[{k:'Burn',p:3,c:2},{k:'Bleed',p:2,c:3},{k:'Haste',p:2,c:1},{k:'Stun',p:null,c:null}],{size:42,cols:4,gx:42*1.42,gy:42*1.06,align:'center',inner:1,ns:.54});
 drawStatusGrid(345,1482,[{k:'Dread',p:4,c:2},{k:'Tendril',p:3,c:null},{k:'Jar',p:2,c:null},{k:'Encore',p:null,c:2}],{size:42,cols:4,gx:42*1.42,gy:42*1.06,align:'center',inner:1,ns:.54});
 T('ally: HP bar #5ad07a',60,1548,{f:`11px ${F}`,col:'#8a7a6a'});T('enemy #e8443a · boss specials = white "?" template',250,1548,{f:`11px ${F}`,col:'#8a7a6a'});
 ['Fragile','Weakness','Bind','Strength','Protection','Shield','Poise','Ward'].forEach((k,i)=>{c.drawImage(statusIcon(k,48),40+i*56,1562,48,48)});T('basic icons @48 px: free-standing ink glyphs, no box',40,1626,{f:`11px ${F}`,col:'#8a7a6a'})}
{// tickets: ohTicket (pawn tag) + ticketBit (usher stub) + SOLD stamp (icons.html)
 const ok=typeof ohTicket==='function';if(ok){ohTicket(560,1530,-.2,'SOLD',2.2);ohTicket(650,1530,.15,'ADMIT ONE',2.2)}
 if(typeof ticketBit==='function'){ticketBit(750,1520,-.3,2.4);ticketBit(760,1580,.2,1.6)}
 if(typeof stamp==='function')stamp(900,1530,44,-.2);
 c.save();c.translate(1100,1540);c.rotate(-.08);const W=300,H=92;c.fillStyle='#efe6cf';c.beginPath();c.moveTo(-W/2,-H/2);c.lineTo(W/2,-H/2);c.lineTo(W/2,-12);c.arc(W/2,0,12,-Math.PI/2,Math.PI/2,true);c.lineTo(W/2,H/2);c.lineTo(-W/2,H/2);c.lineTo(-W/2,12);c.arc(-W/2,0,12,Math.PI/2,-Math.PI/2,true);c.closePath();c.fill();c.lineWidth=2.6;c.strokeStyle=INK;c.stroke();
 c.fillStyle='#a01828';c.fillRect(-W/2+18,-H/2,30,H);c.setLineDash([4,4]);c.strokeStyle='#6a1a2a';c.lineWidth=1.6;c.beginPath();c.moveTo(-W/2+62,-H/2+8);c.lineTo(-W/2+62,H/2-8);c.stroke();c.setLineDash([]);
 c.fillStyle='#6a1a2a';c.font='bold 30px Georgia,serif';c.textAlign='center';c.fillText('ADMIT ONE',30,6);c.font='bold 13px Georgia,serif';c.fillText('ROW A  ·  SEAT 13',30,30);c.restore();
 T('ohTicket pawn tag (ossian_hollow.js) · ticketBit stub (identity_usher.js) · SOLD stamp (icons.html) · ADMIT ONE overflows the pawn tag (as in cutscene_ossian.js) · right: mock stub panel',520,1626,{f:`11px ${F}`,col:'#8a7a6a'})}
c=C0;return S.toDataURL('image/png')})()
"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=CHROME,args=['--no-sandbox']);pg=await b.new_page(viewport={'width':1280,'height':720})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file://'+ROOT+'/battle_test.html');await pg.wait_for_timeout(3500)
    try: await pg.evaluate("document.fonts.load('20px Oswald')")
    except Exception: pass
    d=await pg.evaluate(JS);await b.close()
  os.makedirs('previews',exist_ok=True);open('previews/ui_style_sheet.png','wb').write(base64.b64decode(d.split(',')[1]))
  print('written previews/ui_style_sheet.png',errs[:3])
asyncio.run(main())
