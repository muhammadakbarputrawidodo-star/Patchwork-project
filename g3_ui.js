// ---------------- caches ----------------
const IMG={};const ICONSALL={};const ICONURL={};
function spriteImg(fn,w,h,ax,ay,s){return offR(w,h,()=>{c.translate(ax,ay);c.scale(s,s);fn()})}
function buildCaches(){const S=.36;
 IMG.bd=spriteImg(()=>battleBD({}),260,240,130,220,S);IMG.ps=spriteImg(()=>battlePS({}),260,240,130,220,S);IMG.wm=spriteImg(()=>battleWM({}),260,240,130,220,S);
 const A=f=>spriteImg(f,420,300,200,280,S);
 IMG.bd_slash=A(ATK.bd_slash);IMG.bd_blunt=A(ATK.bd_blunt);IMG.bd_buff=A(ATK.bd_buff);IMG.bd_def=A(ATK.bd_def);
 IMG.ps_slash=A(ATK.ps_slash);IMG.ps_blunt=A(ATK.ps_blunt);IMG.ps_proj=A(ATK.ps_proj);IMG.ps_buff=A(ATK.ps_buff);
 IMG.wm_slash=A(ATK.wm_slash);IMG.wm_proj=A(ATK.wm_proj);IMG.wm_buff=A(ATK.wm_buff);IMG.wm_def=A(ATK.wm_def);
 for(const I of ALL.concat(ICONS_DEF)){const S=SK[I.key];ICONSALL[I.key]=offR(120,120,()=>{c.translate(60,60);framed(S&&S.el&&S.el!==I.el?Object.assign({},I,{el:S.el}):I,50)})}
 for(const k of ['bd','ps','wm']){const hy=k==='wm'?-296:-344;IMG['por_'+k]=offR(110,110,()=>{c.translate(55,55+(-hy)*.5-10);c.scale(.5,.5);(k==='bd'?battleBD:k==='ps'?battlePS:battleWM)({})})}
 const coin=(f)=>offR(60,60,()=>{c.translate(30,30);c.scale(.11,.11);f()});
 IMG.cH=coin(coinHeads);IMG.cT=coin(coinTails);IMG.cB=coin(coinLost);IMG.uH=coin(unbHeads);IMG.uC=coin(unbCracked);
 IMG.bg=offR(BGW,BGH,drawBG2);for(const k of Object.keys(ESK))eIcon(k)}
function url(cvs){return cvs.toDataURL('image/png')}
// ---------------- layout ----------------
const OPTY=[566,486],PORY=655,GEAR={x:1030,y:618},WR={x:1100,y:590,w:160,h:58};let DASH=[];
function dashCols(){const cols=[];for(const k of ['wm','ps','bd']){const u=U.find(v=>v.key===k);if(!u)continue;if(u.hp<=0||!u.slots||!u.slots.length){cols.push({u,sl:null});continue}for(const sl of u.slots)cols.push({u,sl})}
 const n=cols.length,w=Math.min(160,760/Math.max(1,n));const x0=600-(n-1)*w/2;cols.forEach((q,i)=>q.x=x0+i*w);return cols}
function slotPos(sl){const h=headPos(sl.u);const n=sl.u.slots.length;return{x:h.x+(sl.i-(n-1)/2)*60,y:h.y}}
function headPos(u){const y=u.y-(u.side==='ally'?194:u.hy)*u.k;return{x:u.x,y:u.side==='ally'?y:Math.max(110,y)}}// tall bosses: keep skill slots below the top buttons
let drag=null,hover=null,ptr={x:0,y:0,down:0,sx:0,sy:0};
function coinRow(x,y,sk,sz=14,coins){const n=sk.nc||0;const w=n*(sz+3);for(let i=0;i<n;i++){const cx=x-w/2+i*(sz+3)+sz/2;const cn=coins?coins[i]:null;
  let im;if(cn){im=cn.st==='broken'?IMG.cB:cn.st==='cracked'?IMG.uC:cn.face==='T'?IMG.cT:(cn.unb?IMG.uH:IMG.cH)}else im=(sk.unb==='all'||(sk.unb||[]).includes(i))?IMG.uH:IMG.cH;
  c.save();if(cn&&cn.st==='ok'&&!cn.face)c.globalAlpha=.55;c.drawImage(im,cx-sz/2,y-sz/2,sz,sz);c.restore()}}
function clashLabel(a,k,e){const p=predict(a,k,e);const wm=U.find(v=>v.key==='wm'&&v.hp>0);if(wm)return{t:Math.round(p*100)+'%',col:p>=.6?'#8af0a0':p>=.4?'#f0e080':'#ff7a6a'};
 return p>=.6?{t:'Favored',col:'#8af0a0'}:p>=.4?{t:'Even',col:'#f0e080'}:{t:'Struggling',col:'#ff7a6a'}}
function draw(){if(!MONT)return draw0();uSwap(1);try{draw0()}finally{uSwap(0)}}
function draw0(){c=MC;c.setTransform(R,0,0,R,0,0);c.fillStyle='#120808';c.fillRect(0,0,W,H);if(IMG.bg){camStep();drawWorldBG()}
 if(phase==='load'){c.fillStyle='#f4ead6';c.font=`28px ${FONT}`;c.textAlign='center';c.fillText('Loading…',W/2,H/2);return}
 const order=U.slice().sort((a,b)=>a.y-b.y);
 // layers: status grids (under) -> unit sprites -> HP/Resolve rows -> slots, dashboard, popups
 statusGrids(false);
 for(const u of order){const sh=u.shake>0?Math.sin(performance.now()*.09+u.wx)*5*u.shake:0;u.shake=Math.max(0,(u.shake||0)-.02);const k=u.k;const q=k/.92;
  c.save();if(u.hp<=0)c.globalAlpha=Math.max(0,(u.fade=(u.fade??1)-.02));
  c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(u.x,u.y+4,64*q,14*q,0,0,7);c.fill();c.strokeStyle='#e8642a';c.lineWidth=3;c.beginPath();c.ellipse(u.x,u.y+4,58*q,11*q,0,.1,Math.PI-.1);c.stroke();
  const atk=u.pose&&IMG[u.pose];
  if(u.side==='enemy'){const im=IMG[u.pose]||IMG[u.img],sc=(u.scx||EDEF[u.kind].sc)*k/.72*.72;c.drawImage(im,u.x-560*sc+sh,u.y-640*sc,1000*sc,700*sc)}
  else if(atk)c.drawImage(atk,u.x-200*k+sh,u.y-280*k,420*k,300*k);
  else c.drawImage(IMG[u.key],u.x-130*k+sh,u.y-220*k,260*k,240*k);
  c.restore()}
 for(const u of order)if(u.hp>0)under(u);
 const plan=phase==='plan';
 if(MONT)uDrawMont();
 // enemy skill slots: intent plates + red target arrows
 for(const es of (MONT?[]:enemySlots())){const e=es.u;const p=slotPos(es);const hv=drag&&hover===es;
  if(e.panic){if(es.i===0){c.fillStyle='#ff5050';c.font=`bold 16px ${FONT}`;c.textAlign='center';c.fillText('PANIC',headPos(e).x,headPos(e).y)}continue}
  c.save();c.globalAlpha=es.done&&phase==='act'?.35:1;if(hv){c.shadowColor='#ff8a3a';c.shadowBlur=24}c.drawImage(eIcon(es.skill),p.x-28,p.y-28,56,56);c.restore();numTag(p.x+38,p.y+10,es.spd);coinRow(p.x,p.y+38,SK[es.skill],12);
  if(plan&&es.target&&es.target.u.hp>0){const tp=slotPos(es.target);arrow(p.x-10,p.y-24,tp.x+12,tp.y-28,'rgba(230,40,50,.85)',0,1,36+(es.i*23+e.wx%7*6)%70)}}
 // ally skill slots above heads + gold arrows
 uDrawArrows();
 for(const sl of (MONT?[]:allySlots())){if(phase==='end')continue;const u=sl.u;const p=slotPos(sl);
  if(sl.panic){if(sl.i===0){c.fillStyle='#ff5050';c.font=`bold 18px ${FONT}`;c.textAlign='center';c.fillText(sl.panic==='seat'?'SEATED':'PANIC',headPos(u).x,headPos(u).y)}continue}
  const k=chosenKey(sl);if(!k){c.save();c.globalAlpha=.5;c.strokeStyle='#f0c070';c.setLineDash([5,5]);c.lineWidth=2;c.strokeRect(p.x-22,p.y-22,44,44);c.restore();numTag(p.x-36,p.y+10,sl.spd);continue}const sk=SK[k];
  if(plan&&!sk.def&&ENC!=='unfocused'){const t=sl.target;const tu=tUnit(t);if(t&&tu&&tu.hp>0&&(sk.tg==='enemy'||sk.tg==='ally')){const tp=t.u?slotPos(t):headPos(t);const ex=tp.x+(t.u?-6:0),ey=tp.y-(t.u?28:26);const lift=50+(allySlots().indexOf(sl)%6)*24;arrow(p.x,p.y-22,ex,ey,'#f0c070',0,0,lift);
    if(t.u&&sk.tg==='enemy'){const L=canClash(sl,k,t)?clashLabel(sl,k,t):{t:'Unopposed',col:'#d8d0c0'};const mx=(p.x+ex)/2,my=Math.min(p.y,ey)-lift*.5-6;
     c.font=`bold 15px ${FONT}`;const w=c.measureText(L.t).width+16;c.fillStyle='rgba(10,6,4,.85)';c.beginPath();c.roundRect(mx-w/2,my-13,w,22,8);c.fill();c.strokeStyle=L.col;c.lineWidth=2;c.stroke();c.fillStyle=L.col;c.textAlign='center';c.fillText(L.t,mx,my+4)}
    if((sk.wt||1)>1&&t.u)for(const o of targetsFor(u,sk,tu).slice(1)){const op=headPos(o);arrow(ex,ey,op.x,op.y-30,'rgba(240,192,112,.55)',1,1,30)}}
   else if(sk.tg==='random')for(const e of alive('enemy')){const tp=headPos(e);arrow(p.x,p.y-22,tp.x,tp.y-30,'#f0c070',1,1)}
   else if(sk.tg==='allies')for(const a of alive('ally'))if(a!==u){const tp=headPos(a);arrow(p.x,p.y-22,tp.x,tp.y-26,'#f0c070',0,1)}}
  c.save();c.globalAlpha=sl.done&&phase==='act'?.35:1;if(sk.def){c.shadowColor='#bfeaf6';c.shadowBlur=18}c.drawImage(ICONSALL[k],p.x-25,p.y-25,50,50);c.restore();numTag(p.x-36,p.y+10,sl.spd);if(sk.nc)coinRow(p.x,p.y+34,sk,11)}
 // dashboard: one column per ally skill slot
 c.fillStyle='rgba(10,4,4,.72)';c.fillRect(84,440,W-84,H-440);c.fillStyle='#2a1610';c.fillRect(84,438,W-84,3);
 DASH=dashCols();
 for(const col of DASH){const u=col.u,sl=col.sl;portrait(u,col.x,PORY,sl);if(u.hp<=0||!sl||phase==='end')continue;if(sl.panic){c.fillStyle='#ff5050';c.font=`bold 18px ${FONT}`;c.textAlign='center';c.fillText(sl.panic==='seat'?'SEATED':'PANIC',col.x,530);continue}
  for(let i=1;i>=0;i--){const op={x:col.x,y:OPTY[i]};const isDef=sl.def&&i===0;const k=isDef?CH[u.key].def:sl.opts[i];if(!k)continue;const sk=SK[k];const ch=isDef||(!sl.def&&sl.ci===i);const t3=sk.tier===3;
   c.save();if((sl.def&&!isDef)||(sl.ci>=0&&!ch))c.globalAlpha=.4;if(ch||t3||isDef){c.shadowColor=isDef?'#bfeaf6':t3?'#fff0a0':'#f0c070';c.shadowBlur=22}const sz=t3?78:70;c.drawImage(ICONSALL[k],op.x-sz/2,op.y-sz/2,sz,sz);c.restore();
   if(sk.nc){c.save();if((sl.def&&!isDef)||(sl.ci>=0&&!ch))c.globalAlpha=.4;coinRow(op.x,op.y+34,sk,11);c.restore()}
   if(ch){c.fillStyle=isDef?'#bfeaf6':'#f0c070';c.beginPath();c.arc(op.x+28,op.y-26,9,0,7);c.fill();c.strokeStyle='#1a0e08';c.lineWidth=3;c.beginPath();c.moveTo(op.x+23,op.y-26);c.lineTo(op.x+27,op.y-22);c.lineTo(op.x+33,op.y-31);c.stroke()}}
  if(sl.i===u.slots.length-1){c.fillStyle='rgba(240,228,200,.55)';c.font=`11px ${FONT}`;c.textAlign='center';c.fillText('deck '+u.deck.length,col.x+50,PORY-40)}}
 statusGrids(true);uDrawPlan();
 if(drag)chain(drag.x0,drag.y0,ptr.x,ptr.y,ELEM[SK[drag.k].el].col);
 gear(GEAR.x,GEAR.y,plan);winRate(plan);
 leftPanel();
 for(const f of FXS){f.age+=.016/Math.max(.05,SPEEDK);const t=Math.min(1,f.age/f.dur);const q=f.u.k/.72;c.save();
  if(f.kind==='hit'){c.translate(f.u.x,f.u.y-110*f.u.k);if(f.u.flip)c.scale(-1,1);if(f.u.side==='ally')c.scale(-1,1);drawHitFx(f.el,f.type,t,q*(f.big?.95:.8),f.sd)}else{c.translate(f.u.x,f.u.y);drawBuffFx(f.ch,t,q*.8,f.sd)}c.restore()}
 FXS=FXS.filter(f=>f.age<f.dur);
 for(const b of banners)drawBanner(b);uDrawTip();
 if(clashNum){clashNum.age+=.016;const k=Math.min(1,clashNum.age*5);c.save();c.globalAlpha=k;c.font=`bold 64px ${FONT}`;c.textAlign='center';c.lineWidth=8;c.strokeStyle='#120a08';
  const win=clashNum.a===clashNum.b?0:clashNum.a>clashNum.b?1:2;[[clashNum.a,W/2-80,1],[clashNum.b,W/2+80,2]].forEach(([v,x,id])=>{c.strokeText(v,x,175);c.fillStyle=win===id?'#ffe070':win?'#a09080':'#fff';c.fillText(v,x,175)});
  c.font=`bold 30px ${FONT}`;c.fillStyle='#ff9a50';c.strokeText('VS',W/2,167);c.fillText('VS',W/2,167);c.restore()}
 for(const p of pops){p.age+=.016;const a=Math.max(0,1-p.age/1.2);c.globalAlpha=a;c.font=`bold ${p.small?15:Math.round(28*(p.big||1))}px ${FONT}`;c.textAlign='center';c.lineWidth=5;c.strokeStyle='rgba(0,0,0,.8)';c.strokeText(p.t,p.x,p.y-p.age*50);c.fillStyle=p.col;c.fillText(p.t,p.x,p.y-p.age*50);c.globalAlpha=1}
 pops=pops.filter(p=>p.age<1.2);

 if(flash){flash.age+=.016;c.save();c.globalAlpha=Math.max(0,Math.min(1,2.2-flash.age));c.font=`bold 28px ${FONT}`;const w=c.measureText(flash.t).width+44;const x=(84+W)/2;
  c.fillStyle='rgba(12,6,4,.92)';c.beginPath();c.roundRect(x-w/2,392,w,42,12);c.fill();c.strokeStyle='#ff8a5a';c.lineWidth=2.5;c.stroke();c.fillStyle='#ffd0b0';c.textAlign='center';c.fillText(flash.t,x,423);c.restore();if(flash.age>2.2)flash=null}
 if(plan&&!drag){c.fillStyle='rgba(240,228,200,.6)';c.font=`13px ${FONT}`;c.textAlign='left';if(ENC==='unfocused')c.fillText('UNFOCUSED · drag from the orb across the skills, or tap one per column · targets are chosen for you · START fills empty slots · tap a portrait for Defense',96,712);else c.fillText('Drag a skill onto an enemy skill to Clash (the camera zooms to the targets) · tap a portrait for Defense · FOCUS VIEW to spread the arrows',96,712)}
 viewButton();autoButton();
 if(result&&MODE==='battle'){resultShow();return}
 if(result){c.fillStyle='rgba(0,0,0,.6)';c.fillRect(0,0,W,H);c.fillStyle=result==='VICTORY'?'#f0d070':'#ff6060';c.font=`bold 84px ${FONT}`;c.textAlign='center';c.fillText(result,W/2,H/2-20);
  c.fillStyle='#2a1610';c.strokeStyle='#e8642a';c.lineWidth=4;c.beginPath();c.roundRect(W/2-110,H/2+30,220,60,10);c.fill();c.stroke();c.fillStyle='#f4ead6';c.font=`bold 28px ${FONT}`;c.fillText('RESTART',W/2,H/2+70)}}
const ABTN={x:1000,y:10,w:104,h:44};
function autoButton(){const b=ABTN;c.save();c.fillStyle=AUTOB?'#7a2a10':'rgba(20,10,8,.88)';c.strokeStyle=AUTOB?'#ffd27a':'#c8963a';c.lineWidth=2.5;c.beginPath();c.roundRect(b.x,b.y,b.w,b.h,10);c.fill();c.stroke();
 c.fillStyle=AUTOB?'#ffe8b0':'#f4ead6';c.font=`bold 18px ${FONT}`;c.textAlign='center';c.fillText(AUTOB?'AUTO ●':'AUTO',b.x+b.w/2,b.y+29);c.restore()}
function elCol(el){return ELEM[el]?ELEM[el].col:'#fff'}
function numTag(x,y,n){c.fillStyle='#f0c060';c.font=`bold 24px ${FONT}`;c.textAlign='center';c.lineWidth=4;c.strokeStyle='#1a0e08';c.strokeText(n,x,y);c.fillText(n,x,y)}
function resOrb(x,y,r,v){const pos=v>=0;const g=c.createRadialGradient(x-4,y-5,2,x,y,r);g.addColorStop(0,pos?'#cfe8ff':'#f0d0ff');g.addColorStop(.5,pos?'#3a7ae8':'#8a3ab0');g.addColorStop(1,pos?'#0c2a6a':'#2a0c3a');
 c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.strokeStyle=v<=-25?'#ff5050':v>=25?'#fff0a0':'#0c0a10';c.lineWidth=2.5;c.stroke();c.fillStyle='#fff';c.font=`bold ${Math.round(r*.85)}px ${FONT}`;c.textAlign='center';c.fillText((v>0?'+':'')+v,x,y+r*.3)}
function under(u){const q=Math.max(.8,u.k/.8);if(u.side==='enemy'){c.font=`bold 13px ${FONT}`;c.textAlign='center';c.lineWidth=3;c.strokeStyle='#000';c.textAlign='left';c.strokeText('Lv '+u.lv,u.x+80*q,u.y+9);c.fillStyle='#ffd0a0';c.fillText('Lv '+u.lv,u.x+80*q,u.y+9)}c.font=`bold ${Math.round(17*Math.min(1.35,q))}px ${FONT}`;c.textAlign='right';c.lineWidth=4;c.strokeStyle='#120808';c.strokeText(u.hp,u.x-50*q,u.y+10);c.fillStyle='#ff7a4a';c.fillText(u.hp,u.x-50*q,u.y+10);
 resOrb(u.x+60*q,u.y+4,15*Math.min(1.35,q),u.res);
 const x=u.x-45,y=u.y+18;c.fillStyle='rgba(0,0,0,.75)';c.fillRect(x,y,90,8);c.fillStyle=u.side==='ally'?'#5ad07a':'#e8443a';c.fillRect(x+1,y+1,88*u.hp/u.mhp,6);
}
// status grid under the HP bar. Drawn BEFORE the unit sprites (sprites sit on top; icons may be partly hidden).
// Front-row grids that run into the dashboard use one wide row; their part below the dashboard edge is redrawn
// after the dashboard (clipped), so the dashboard never covers them and they never cover a sprite.
function gridSpec(u){const L=stList(u);if(!L.length)return null;const sz=Math.round(36*Math.min(1.2,Math.max(.9,u.k/.72)));const y=u.y+29;const rows=Math.ceil(L.length/4);
 const low=y+rows*sz*1.08>438;return {L,y,sz,low,cols:low?Math.max(4,Math.min(5,L.length)):4,szz:low?Math.round(sz*.9):sz}}
function statusGrids(low){if(low){c.save();c.beginPath();c.rect(0,439,W,H-439);c.clip()}for(const u of U){if(u.hp<=0)continue;const g=gridSpec(u);if(!g||(low&&!g.low))continue;const s=g.szz;
 drawStatusGrid(u.x,g.y,g.L,{size:s,cols:g.cols,gx:s*1.42,gy:s*1.06,align:'center',inner:1,ns:.54})}if(low)c.restore()}
// status grid entries (Limbus layout: Potency bottom-left, Count bottom-right). Main debuffs first, then other debuffs, buffs, resources.
const ST_NOP=['Stun','Seated','Encore','Taunt','Ward','Electroplate','Pledge'],ST_NOC=['Stun','Seated'];
function stList(u){const ord=k=>{const K=STATUS_ICON_KIND[k];return K==='main'?0:ST[k].d?1:ST[k].mech?3:2};
 const L=Object.keys(u.st).filter(k=>ST[k]).sort((a,b)=>ord(a)-ord(b)).map(k=>({k,p:ST_NOP.includes(k)?null:u.st[k].p,c:ST_NOC.includes(k)?null:u.st[k].c}));
 if(u.panic)L.unshift({k:'Panic',p:null,c:null});return L}
// tooltip text per owner (Garrick's battery and the Identity Charge share one icon)
function stTip(u,k){return k==='Charge'&&u.side==='ally'&&ST.Charge.tipA?ST.Charge.tipA:ST[k].tip}
function stLabel(u,k){const e=u.st[k],s=ST[k];if(s.mech)return k+' '+e.p;if(ST_NOC.includes(k))return k;if(['Taunt','Ward','Electroplate','Pledge'].includes(k))return k+' (Count '+e.c+')';return k+' '+e.p+(s.pct?'%':'')+' (Count '+e.c+')'}
function stIconURL(k){const id='si_'+k;if(!ICONURL[id])ICONURL[id]=url(statusIcon(k,64));return ICONURL[id]}
// info panel row: the battle-grid icon (same sprite, Potency bottom-left, Count bottom-right) + label + tooltip
function stBadgeURL(e){const id='sb_'+e.k+'|'+e.p+'|'+e.c;if(!ICONURL[id]){const S=64;ICONURL[id]=url(off(S,S+4,()=>drawStatusGrid(0,0,[e],{ctx:c,size:S,cols:1,gx:S,gy:S,align:'left',inner:1,ns:.5})))}return ICONURL[id]}
function stRow(u,e){if(typeof e==='string')e=stList(u).find(z=>z.k===e)||{k:e,p:null,c:null};const k=e.k,pan=k==='Panic'&&!u.st.Panic;
 return `<div class="st"><img src="${stBadgeURL(e)}" style="width:52px;height:55px;vertical-align:-16px;margin-right:10px"><b>${esc(pan?'Panic':stLabel(u,k))}</b><br><span class="tip">${esc(pan?(ST.Panic&&ST.Panic.tip||'Cannot act this turn.'):stTip(u,k))}</span></div>`}
function hexPath(x,y,r){const p=new Path2D();for(let i=0;i<6;i++){const a=i/6*6.283+Math.PI/6;p.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}p.closePath();return p}
function portrait(u,x,y,sl){const r=46,P=hexPath(x,y,r);c.save();c.fillStyle='#1a0e0c';c.fill(P);c.clip(P);c.drawImage(IMG['por_'+u.key],x-46,y-46,92,92);if(u.hp<=0){c.fillStyle='rgba(0,0,0,.7)';c.fillRect(x-50,y-50,100,100)}c.restore();
 const def=sl&&sl.def;c.lineWidth=8;c.strokeStyle=def?'#bfeaf6':'#e8642a';c.stroke(P);c.lineWidth=2;c.strokeStyle='#1a0e08';c.stroke(hexPath(x,y,r+4));
 if(!sl||sl.i===0){c.font=`bold 20px ${FONT}`;c.textAlign='left';c.lineWidth=4;c.strokeStyle='#000';c.strokeText(u.hp,x-58,y+52);c.fillStyle='#ff6a4a';c.fillText(u.hp,x-58,y+52);resOrb(x+40,y+38,16,u.res)}
 else{c.font=`bold 12px ${FONT}`;c.textAlign='center';c.fillStyle='#f0c070';c.fillText('SLOT '+(sl.i+1),x,y+60)}
 if(sl&&phase==='plan'&&!sl.panic){numTag(x-40,y-26,sl.spd)}
 c.font=`bold 12px ${FONT}`;c.textAlign='center';c.lineWidth=3;c.strokeStyle='#000';c.strokeText('Lv '+u.lv,x+30,y-36);c.fillStyle='#ffe8b0';c.fillText('Lv '+u.lv,x+30,y-36);
 if(def){const t=DEFN[SK[CH[u.key].def].def].toUpperCase();c.font=`bold 13px ${FONT}`;const w=c.measureText(t).width+12;c.fillStyle='rgba(10,20,28,.9)';c.beginPath();c.roundRect(x-w/2,y-30,w,18,6);c.fill();c.fillStyle='#bfeaf6';c.textAlign='center';c.fillText(t,x,y-16)}}
function arrow(x0,y0,x1,y1,col,dash,thin,lift=90){const cx=(x0+x1)/2,cy=Math.min(y0,y1)-lift;c.save();c.strokeStyle=col;c.lineWidth=thin?2.4:3.4;c.shadowColor=col;c.shadowBlur=10;if(dash)c.setLineDash([10,8]);c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(cx,cy,x1,y1);c.stroke();c.setLineDash([]);
 const a=Math.atan2(y1-cy,x1-cx);c.fillStyle=col;c.beginPath();c.moveTo(x1,y1);c.lineTo(x1-15*Math.cos(a-.4),y1-15*Math.sin(a-.4));c.lineTo(x1-15*Math.cos(a+.4),y1-15*Math.sin(a+.4));c.closePath();c.fill();c.restore()}
function chain(x0,y0,x1,y1,col){const d=Math.hypot(x1-x0,y1-y0),n=Math.max(2,Math.floor(d/22)),a=Math.atan2(y1-y0,x1-x0);
 for(let i=0;i<n;i++){const t=i/n,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t;c.save();c.translate(x,y);c.rotate(a+(i%2?Math.PI/2:0));c.lineWidth=6;c.strokeStyle='#1a120e';c.beginPath();c.ellipse(0,0,13,i%2?5:8,0,0,7);c.stroke();c.lineWidth=3.5;c.strokeStyle=i%2?'#b8bcc6':col;c.stroke();c.restore()}
 c.save();c.shadowColor=col;c.shadowBlur=20;c.fillStyle=col;c.beginPath();c.arc(x1,y1,9,0,7);c.fill();c.restore()}
function gear(x,y,on){c.save();c.translate(x,y);c.globalAlpha=on?1:.45;c.fillStyle='#e8642a';c.beginPath();for(let i=0;i<24;i++){const a=i/24*6.283,r=i%2?52:60;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.fill();c.lineWidth=4;c.strokeStyle='#2a1208';c.stroke();
 c.fillStyle='#ffb04a';c.beginPath();c.arc(0,0,38,0,7);c.fill();c.stroke();c.fillStyle='#2a1208';c.font=`bold 21px ${FONT}`;c.textAlign='center';c.fillText('START',0,8);c.restore()}
function winRate(on){const b=WR;c.save();c.globalAlpha=on?1:.45;c.fillStyle='#5a1414';c.strokeStyle='#c8963a';c.lineWidth=3;c.beginPath();c.roundRect(b.x,b.y,b.w,b.h,8);c.fill();c.stroke();c.fillStyle='#f4ead6';c.font=`bold 22px ${FONT}`;c.textAlign='left';c.fillText('Win Rate',b.x+14,b.y+37);
 c.fillStyle='#c8963a';c.beginPath();c.moveTo(b.x+b.w-30,b.y+38);c.lineTo(b.x+b.w-14,b.y+38);c.lineTo(b.x+b.w-22,b.y+24);c.closePath();c.fill();c.restore()}
function leftPanel(){c.fillStyle='rgba(20,10,8,.85)';c.fillRect(0,0,84,H);c.strokeStyle='#8a5a30';c.lineWidth=2;c.strokeRect(1,1,82,H-2);
 [['WAVE',BCUR.waves?(WAVEI+1)+'/'+BCUR.waves.length:BCUR.wave||'1/1'],['TURN',''+turn]].forEach(([a,b],i)=>{const y=12+i*44;c.fillStyle='#2a1a10';c.beginPath();c.roundRect(6,y,72,36,8);c.fill();c.strokeStyle='#c8963a';c.stroke();c.fillStyle='#c8963a';c.font=`11px ${FONT}`;c.textAlign='left';c.fillText(a,12,y+14);c.fillStyle='#f4ead6';c.font=`bold 20px ${FONT}`;c.textAlign='right';c.fillText(b,72,y+30)});
 if(ENC==='unfocused'){c.fillStyle='#ffd84a';c.font=`bold 11px ${FONT}`;c.textAlign='center';c.fillText('UNFOCUSED',42,108)}c.fillStyle='#c8963a';c.font=`11px ${FONT}`;c.textAlign='center';c.fillText('PASSIVES',42,124);
 ['bd','ps','wm'].forEach((k,i)=>{const u=U.find(v=>v.key===k);const y=134+i*70;const act=passActive(k,u);c.save();c.globalAlpha=u&&u.hp>0?(act?1:.4):.15;if(act){c.shadowColor='#fff0a0';c.shadowBlur=14}c.drawImage(ICONSALL[PASS[k].icon],12,y,60,60);c.restore()})}
function passActive(k,u){if(!u||u.hp<=0)return 0;if(k==='ps'||k==='wm')return 1;if(k==='bd')return !heroUsed||!!heroGuard;return 0}
function drawBanner(b){const u=b.u,sk=b.sk;b.age+=.016;const L=b.side==='L';const x=L?110:W-470,y=56;const col=elCol(sk.el);const k=Math.min(1,b.age*6);
 c.save();c.globalAlpha=k;c.fillStyle=col;c.beginPath();c.moveTo(x,y);c.lineTo(x+250,y-8);c.lineTo(x+256,y+32);c.lineTo(x+4,y+38);c.closePath();c.fill();c.lineWidth=3;c.strokeStyle='#120a08';c.stroke();
 c.fillStyle='#fff4e0';c.font=`bold 24px ${FONT}`;c.textAlign='left';c.lineWidth=4;c.strokeStyle='#2a1208';c.strokeText(sk.n,x+14,y+26);c.fillText(sk.n,x+14,y+26);
 const ix=x+300,iy=y+14;c.drawImage(ICONSALL[keyOf(sk)]||plateFor(sk.el),ix-44,iy-44,88,88);
 if(b.power!=null){c.font=`bold 46px ${FONT}`;c.textAlign='center';c.lineWidth=6;c.strokeStyle='#120a08';c.strokeText(b.power,ix,iy+16);c.fillStyle='#fff4e0';c.fillText(b.power,ix,iy+16)}
 c.fillStyle='#e8d8c0';c.font=`13px ${FONT}`;c.textAlign='left';const info=sk.def?DEFN[sk.def]+' · '+ELEM[sk.el].name:sk.sup?'Support · '+ELEM[sk.el].name:'Tier '+sk.tier+' · '+TYPEN[sk.type]+' · '+ELEM[sk.el].name;c.fillText(info+(sk.nc?' · Base '+sk.B+' · Coin +'+sk.C:''),x+8,y+58);
 if(sk.nc){const n=sk.nc;for(let i=0;i<n;i++){const cn=b.coins[i];let im=IMG.cH;if(cn){im=cn.st==='broken'?IMG.cB:cn.st==='cracked'?IMG.uC:cn.face==='T'?IMG.cT:(cn.unb?IMG.uH:IMG.cH)}
  c.save();if(cn&&cn.st==='ok'&&!cn.face)c.globalAlpha=.6;c.drawImage(im,x+8+i*34,y+66,30,30);c.restore()}}
 c.restore()}
