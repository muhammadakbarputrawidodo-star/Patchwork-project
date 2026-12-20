// ---------------- HTML overlays (info panel, loadout) ----------------
const ov=document.getElementById('ov');let info=null;
function fitOv(){const r=cv.getBoundingClientRect();ov.style.left=r.left+'px';ov.style.top=r.top+'px';ov.style.transform=`scale(${r.width/W})`}
window.addEventListener('resize',()=>{if(ov.style.display==='block')fitOv()});
function iconURL(k){if(!ICONURL[k])ICONURL[k]=url(ICONSALL[k]);return ICONURL[k]}
function coinURL(n){if(!ICONURL['c_'+n])ICONURL['c_'+n]=url(IMG[n]);return ICONURL['c_'+n]}
function coinsHTML(sk){if(!sk.nc)return '';let h='';for(let i=0;i<sk.nc;i++){const u=sk.unb==='all'||(sk.unb||[]).includes(i);h+=`<img class="coin" src="${coinURL(u?'uH':'cH')}" title="${u?'Unbreakable':'Coin'}">`}return `<div class="coins">${h}<span>Base ${sk.B} · Coin +${sk.C} · ${sk.nc} coin${sk.nc>1?'s':''}${sk.unb?' · Unbreakable: '+(sk.unb==='all'?'all':sk.unb.map(i=>'Coin '+(i+1)).join(', ')):''}</span></div>`}
function esc(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function skillCard(k,tag,u){const sk=SK[k];const ol=sk.sup?'':' · Offense Lv '+(u?offLv(u,sk):(skOff(sk)>=0?'+':'')+skOff(sk));const wt=sk.nc&&!sk.sup&&sk.tg!=='self'?' · Atk Weight '+(sk.wt||1):'';const meta=(sk.def?`Defense · ${DEFN[sk.def]} · ${TYPEN[sk.type]} · ${ELEM[sk.el].name}`:`Tier ${sk.tier} · ${TYPEN[sk.type]} · ${ELEM[sk.el].name}${sk.sup?' · Support':''}`)+ol+wt;
 return `<div class="card"><img class="ic" src="${iconURL(k)}"><div><div class="nm">${esc(sk.n)}${tag?` <span class="tag">${tag}</span>`:''}</div><div class="meta">${meta}</div>${coinsHTML(sk)}${sk.d.map(l=>`<p>${esc(l)}</p>`).join('')}</div></div>`}
function openInfo(u){info=u;const ally=u.side==='ally';const por=url(IMG[ally?'por_'+u.key:(u.hollow&&IMG['por_E_'+u.kind+'_2']?'por_E_'+u.kind+'_2':'por_E_'+u.kind)]);
 const mood=steady(u)?' (Steady)':shaken(u)?' (Shaken)':'';
 let h=`<div class="panel"><button class="x" id="ovx">✕</button><div class="head"><img class="por" src="${por}"><div><div class="big">${esc(u.n)}</div><div class="sub">${ally?CH[u.key].sub:esc(EDEF[u.kind].kind+' · '+ELEM[EDEF[u.kind].el].name+' · '+(u.threat||EDEF[u.kind].threat))+'<br>Weak: '+wkText(u.wk,1)+' · Resists: '+wkText(u.wk,0)}</div>
  <div class="stats">Level ${u.lv} · Defense Lv ${defLv(u)} · HP ${u.hp}/${u.mhp} · Resolve ${u.res>0?'+':''}${u.res}${mood} · Heads ${headsPct(u)}% · Speed ${u.sr[0]}–${u.sr[1]}${u.slots&&u.slots.length?` (this turn ${u.slots.map(z=>z.spd).join(' / ')})`:''}${u.slots&&u.slots.length>1?` · ${u.slots.length} skill slots`:''}${u.panic?' · <b style="color:#ff6a5a">PANIC</b>':''}</div></div></div>`;
 h+=`<h3>Status</h3>`;const ks=stList(u);if(!ks.length)h+=`<p class="dim">No status effects.</p>`;
 for(const e of ks)h+=stRow(u,e);
 if(ally){const l=LOAD[u.key],d=CH[u.key];h+=`<h3>Skill deck</h3><p class="dim">In hand: ${u.hand.map(k=>SK[k].n).join(', ')||'—'} · Cards left before the deck refreshes: ${u.deck.length}</p>`;
  h+=skillCard(l.t1,'×3',u)+skillCard(l.t2,'×2',u)+skillCard(d.t3,'×1',u)+skillCard(d.def,'tap portrait',u);
  const P=PASS[u.key];h+=`<h3>Passive</h3><div class="card"><img class="ic" src="${iconURL(P.icon)}"><div><div class="nm">${esc(P.n)}</div>${P.d.map(x=>`<p>${esc(x)}</p>`).join('')}</div></div>`}
 else{const d=EDEF[u.kind];const pats=[...new Set((d.pat||[]).concat(d.pat2||[]).concat(d.extra||[]))];h+=`<p class="dim" style="font-size:19px">${esc(d.lore)}</p><h3>Level growth</h3><p class="dim">HP = ${d.hpB} + ${d.hpG} × Level · Defense Lv = Level ${d.defM>=0?'+ '+d.defM:'− '+(-d.defM)} · Offense Lv = Level + skill modifier · Chapter 1 enemies stop at Lv ${ELVMAX}.</p><h3>This turn</h3>`+(u.slots||[]).map(z=>skillCard(z.skill,'slot '+(z.i+1)+' · Speed '+z.spd+(z.reflect&&z.i===0?' · reflected':''),u)).join('')+`<h3>Skill pattern</h3><p class="dim">${d.mirror?'Turn 1 uses its own skill. From turn 2 it copies what the original used last turn. ':''}Order: ${(u.ph2&&d.pat2?d.pat2:d.pat).map(k=>SK[k].n).join(' → ')}, repeating. Heads chance is fixed at ${u.heads}%.${u.nsl>1?` <b style="color:#ff9a6a">${u.nsl} skill slots:</b> each slot has its own Speed, skill and target, and each can be Clashed separately.`:''}</p>`+pats.map(k=>skillCard(k,SK[k].tier===3?'phase 2':'pattern',u)).join('')}
 h+=`<h3>Resolve</h3><p>Resolve runs from −45 to +45 and starts at 0. Each coin lands Heads with a chance of 50% + Resolve (enemies: their own base chance + Resolve). Winning a Clash or defeating an enemy gives +10; an ally falling gives −10 to the others. Dread hits lower Resolve; at −45 they deal fixed damage instead. At −45 the unit panics: it skips its next turn, then Resolve resets to 0 and it cannot panic again that turn. Bosses and mini bosses never panic, and Resolve lowers their Heads chance by at most 25%.</p></div>`;
 ov.innerHTML=h;ov.style.display='block';fitOv();ov.querySelector('.panel').scrollTop=0;document.getElementById('ovx').onclick=closeInfo}
function closeInfo(){info=null;ov.style.display='none';ov.innerHTML=''}
// pre-battle team screen: drawn on the canvas by drawTeam() (g3_chars.js), styled like the CHARACTER menu.
// Only BEGIN BATTLE is an HTML button inside #ov (tests click #go); the rest of #ov lets taps through.
(function(){const st=document.createElement('style');st.textContent=`#ov.team{background:transparent;pointer-events:none}#ov.team .tb{pointer-events:auto;position:absolute;box-sizing:border-box;border-radius:12px;border:3px solid #c8963a;background:rgba(26,14,10,.9);color:#f4ead6;font:700 20px ${FONT};cursor:pointer;display:flex;align-items:center;justify-content:center}#ov.team .tb:hover{background:#3a2014}#ov.team #ovback{left:20px;top:18px;width:120px;height:46px}#ov.team #go{left:938px;top:604px;width:318px;height:100px;background:linear-gradient(#c8541e,#8a2a0c);border-color:#ffd27a;color:#ffd27a;font-size:28px;letter-spacing:1px;box-shadow:0 0 18px rgba(255,170,60,.35)}#ov.team #go:hover{background:linear-gradient(#e0682a,#a8401a)}`;document.head.appendChild(st)})();
function hideTeamOv(){ov.classList.remove('team');ov.style.display='none';ov.innerHTML=''}
function openLoadout(){MODE='battle';phase='loadout';info=null;result=null;RES=null;CHRET=null;
 ov.innerHTML='<button class="tb" id="go">BEGIN BATTLE ⚔</button>';ov.classList.add('team');ov.style.display='block';fitOv();
 document.getElementById('go').onclick=()=>{hideTeamOv();restart()}}
function wkText(w,weak){const a=[];for(const [k,v] of Object.entries(w.type))if((v>1)===!!weak)a.push(TYPEN[k]);for(const [k,v] of Object.entries(w.el))if((v>1)===!!weak)a.push(ELEM[k].name);return a.join(', ')||'—'}
// ---------------- canvas input ----------------
function pt(e){const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}}
function near(p,q,r){return Math.hypot(p.x-q.x,p.y-q.y)<r}
function inBody(p,u){const h=u.side==='ally'?230:u.hy+20;return Math.abs(p.x-u.x)<75*u.k&&p.y>u.y-h*u.k&&p.y<u.y+12}
function unitAt(p){return U.find(u=>u.hp>0&&inBody(p,u))}
function dropTarget(p){const tg=SK[drag.k].tg;if(tg==='enemy'){let best=null,bd=40;for(const es of enemySlots()){const d=Math.hypot(p.x-slotPos(es).x,p.y-slotPos(es).y);if(d<bd){bd=d;best=es}}if(best)return best;
  for(const e of alive('enemy'))if(inBody(p,e)){const mine=e.slots.filter(z=>z.target&&z.target===drag.sl);const cl=e.slots.filter(z=>canClash(drag.sl,drag.k,z));return mine[0]||cl[0]||e.slots[0]}}
 if(tg==='ally'){for(const a of alive('ally'))if(DASH.some(q=>q.u===a&&near(p,{x:q.x,y:PORY},50))||near(p,headPos(a),40)||inBody(p,a))return a}return null}
cv.addEventListener('pointerdown',e=>{if(MODE!=='battle'||phase==='load'||phase==='loadout')return;if(TUT){tutPtr(pt(e),1);return}cv.setPointerCapture(e.pointerId);const p=pt(e);ptr={...p,down:1,sx:p.x,sy:p.y};
 if(result){ptr.down=0;return}
 if(phase==='plan'&&ENC==='unfocused'){if(uDown(p))return}
 else if(phase==='plan'){for(const col of DASH){const sl=col.sl;if(!sl||sl.panic||sl.u.hp<=0)continue;for(let i=0;i<2;i++){const op={x:col.x,y:OPTY[i]};if(near(p,op,36)){if(sl.def&&i===0){ptr.opt={sl,def:1};return}
   const k=sl.opts[i];if(!k)return;const tg=SK[k].tg;ptr.opt={sl,i,k};if(['enemy','ally'].includes(tg)){drag={sl,u:sl.u,i,k,x0:op.x,y0:op.y-30};setView(tg==='ally'?'ally':'enemy',1)}return}}}}});
cv.addEventListener('pointermove',e=>{if(MODE!=='battle')return;const p=pt(e);ptr.x=p.x;ptr.y=p.y;if(TUT){tutPtr(p,0);return}if(UCHAIN)uMove(p);if(drag)hover=dropTarget(p)});
cv.addEventListener('pointerup',e=>{if(MODE!=='battle'||result||TUT)return;const p=pt(e);const moved=Math.hypot(p.x-ptr.sx,p.y-ptr.sy)>10;if(phase==='plan')USTATS.taps++;
 if(UCHAIN){uUp(p,moved);ptr.down=0;return}
 if(drag){setView(CAM.mode);const t=dropTarget(p);const sl=drag.sl;if(t){sl.def=0;sl.ci=drag.i;sl.target=t}else if(moved)say(SK[drag.k].tg==='ally'?'Drop the chain on an ally':'Drop the chain on an enemy skill');else{sl.def=0;sl.ci=drag.i;sl.target=null}drag=null;hover=null;ptr.opt=null;return}
 if(ptr.opt){if(!moved){if(ptr.opt.def)say('Defense ready: it will Clash with the first attack aimed at this slot');else{const sl=ptr.opt.sl;sl.def=0;sl.ci=ptr.opt.i;sl.target=null}}ptr.opt=null;return}
 if(!ptr.down||moved){ptr.down=0;return}ptr.down=0;
 if(gearHit(p)){if(!openBattleSettings())say('Settings open between turns');return}
 if(p.x>VBTN.x&&p.x<VBTN.x+VBTN.w&&p.y>VBTN.y&&p.y<VBTN.y+VBTN.h){cycleView();return}
 if(phase==='plan'&&near(p,GEAR,62)){setView(CAM.mode);runTurn();return}
 if(p.x>ABTN.x&&p.x<ABTN.x+ABTN.w&&p.y>ABTN.y&&p.y<ABTN.y+ABTN.h){AUTOB=AUTOB?0:1;SAVE.autoB=AUTOB;saveGame();say(AUTOB?'Auto battle ON':'Auto battle OFF');if(AUTOB&&phase==='plan')scheduleAuto();return}
 if(phase==='plan'&&p.x>WR.x&&p.x<WR.x+WR.w&&p.y>WR.y&&p.y<WR.y+WR.h){autoPlan();return}
 for(const col of DASH){if(col.sl&&near(p,{x:col.x,y:PORY},48)){toggleDef(col.sl);return}}
 const u=unitAt(p);if(u&&phase!=='end'){openInfo(u);return}
 for(const es of enemySlots())if(near(p,slotPos(es),30)){openInfo(es.u);return}
 if(p.x<84&&p.y>130&&p.y<345){const k=['bd','ps','wm'][Math.floor((p.y-134)/70)];const a=U.find(v=>v.key===k);if(a)openInfo(a)}});
function restart(){if(bossIntroGate(restart))return;WAVEI=0;if(BCUR.waves)BCUR.foes=BCUR.waves[0];U=[mkUnit('bd','ally',0),mkUnit('ps','ally',1),mkUnit('wm','ally',2)].concat(BCUR.foes.map((k,i)=>mkUnit(k,'enemy',i,BCUR.foes.length,BCUR.lv)));nameFoes();ENC=encFor();uResetStats();
 SLOTS=[];LASTA=null;LASTBY={};endWhy='';RES=null;FXS=[];
 for(const a of alive('ally')){a.deck=shuffle(fullDeck(a.key));a.hand=[]}Object.assign(CAM,{x:682,y:300,z:1,tx:682,ty:300,tz:1,lock:0,mode:'all'});
 turn=1;result=null;heroUsed=0;heroGuard=null;log=[];pops=[];banners=[];PCACHE.clear();idStartBattle();startTurn()}
function loop(){const tm=MODE==='battle'&&phase==='loadout';if(!tm&&ov.classList.contains('team'))hideTeamOv();
 if(MODE==='battle'){c=MC;BTNS=[];TNOW=(performance.now()-T0)/1000;if(tm)drawTeam();else{draw();if(!result&&phase!=='load')battleGear();tutAutoBattle();if(TUT)drawTut()}drawTrans();bgmTick('battle')}else drawScreens();requestAnimationFrame(loop)}
requestAnimationFrame(loop);
window.__PW={get SLOTS(){return SLOTS},get phase(){return phase},get U(){return U},set fast(v){SPEEDK=v?0.05:1},openLoadout,autoPlan,runTurn,get result(){return result}};
uHooks();window.__PW.startBattle=startBattle;window.__PW.dbg=()=>({turn,U:U.map(u=>[u.n,u.hp,u.mhp,JSON.stringify(u.st)])});const _dmg0=dmg;window.__PW.skip=skipScene;window.__PW.pickChoice=i=>{const ch=SC.choice;if(!ch)return;BTNS=[];drawScene();const bs=BTNS.slice(-((ch.kind==='topics'?ch.left.length:ch.n.opts.length)));bs[i].fn()};window.__PW.startStage=startStage;window.__PW.go=m=>{({title:goTitle,menu:goMenu,stages:goStages,settings:goSettings,farm:goFarm,chars:goChars,idsel:()=>goIdSel('bd'),drive:goDrive,theater:goTheater,char:()=>openChar('bd'),storage:goStorage,loom:goLoom})[m]()};window.__PW.weave=n=>weave(n);window.__PW.data=()=>({IDENT,IDLIST,SK,PASS,ST,ELEM,ICONSALL,IMG,vnPortrait,bgCanvas,CH,LOAD,POOL:typeof POOL!=="undefined"?POOL:null});window.__PW.equip=id=>equipId(id);window.__PW.give=(k,n)=>{SAVE.inv[k]=(SAVE.inv[k]||0)+n};window.__PW.ownId=id=>{SAVE.ids.push(id)};window.__PW.side=id=>startSide(SIDE.find(q=>q.id===id));window.__PW.ssel=id=>{SIDESEL=id};window.__PW.vnp=k=>vnPortrait(k).toDataURL();window.__PW.boss=(f,pose)=>{const e=U.find(v=>v.kind==='ossian');if(f!=null)e.hp=Math.floor(e.mhp*f);if(pose!==undefined)e.pose=pose;return [e.hp,e.ph2,e.n]};window.__PW.openChar=k=>openChar(k);window.__PW.setT=(t)=>{CTAB=t};window.__PW.lvpop=()=>{CLV={t1:0,t2:0,t3:0,t4:0}};window.__PW.startFarmT=(i,n)=>startFarm(FARMT[0].tiers[i],n);Object.defineProperty(window.__PW,'FSEL',{get:()=>FSEL});Object.defineProperty(window.__PW,'WV',{get:()=>WV});window.__PW.startFarm=(i,n)=>startFarm(FARM[0].tiers[i],n);Object.defineProperty(window.__PW,'SAVE',{get:()=>SAVE});Object.defineProperty(window.__PW,'mode',{get:()=>MODE});Object.defineProperty(window.__PW,'SC',{get:()=>SC});Object.defineProperty(window.__PW,'U',{get:()=>U});window.__PW.info=u=>openInfo(u);
(async()=>{try{await document.fonts.load(`20px Oswald`)}catch(e){}await new Promise(r=>setTimeout(r,30));buildCaches();applySpeed();initGacha();AUTOB=SAVE.autoB?1:0;MODE=(typeof navigator!=='undefined'&&navigator.webdriver)?'title':'splash'})();
