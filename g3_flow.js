// ---------------- turn flow (skill slots) ----------------
// Every unit acts through skill slots. Each slot rolls its own Speed, holds its own skill and its own target.
// Allies start with 1 slot each; from turn 2 one extra slot is granted per turn in deployment order
// (Baldric → Patcheson → Whisperwyn) until every living ally has 2. Enemies have a fixed slot count (bosses more).
let SLOTS=[],AUTOB=0,WAVEI=0;
function rollSpd(u){return Math.max(1,rand(u.sr[0],u.sr[1])+pot(u,'Haste')-pot(u,'Bind'))}
function allySlotCount(){const al=['bd','ps','wm'].map(k=>U.find(u=>u.key===k)).filter(u=>u&&u.hp>0);const extra=Math.min(al.length,turn-1);const m=new Map();al.forEach((u,i)=>m.set(u,1+(i<extra?1:0)));return m}
function tUnit(t){return t&&t.u?t.u:t}
function enemySlots(){return SLOTS.filter(z=>z.side==='enemy'&&z.u.hp>0)}
function allySlots(){return SLOTS.filter(z=>z.side==='ally'&&z.u.hp>0)}
async function startTurn(){phase='upkeep';cueNext=null;banners=[];
 for(const u of U){u.cancel=0;u.clashB=0;u.headsB=0;u.fullCrack=0;u.mended=0;u.cueBy=null}
 for(const u of U){if(u.hp<=0)continue;
  if(u.panic){u.panic=0;u.res=0;u.panicImm=turn;pop(u,'Resolve reset','#8ab8ff',1)}
  if(u.st.Regen&&u.hp>0){u.hp=Math.min(u.mhp,u.hp+u.st.Regen.p);pop(u,'+'+u.st.Regen.p,'#8affb0')}
  if(u.st.Inspired)gainRes(u,u.st.Inspired.p)}
 idUpkeep();for(const u of U){if(u.hp>0&&u.res<=RMIN&&canPanic(u)){u.panic=1;pop(u,'PANIC','#ff5050');lg(u.n+' panics and cannot act this turn.')}}
 if(BCUR.limit&&turn>BCUR.limit&&alive('enemy').length){result='DEFEAT';endWhy='A Mirror reached the van first.';phase='end';return}
 enemySpecials();if(checkEnd()===1)return;
 SLOTS=[];const cnt=allySlotCount();
 for(const u of alive('ally')){const n=cnt.get(u)||1;const pan=u.panic||(u.st.Seated?'seat':0);if(!pan)drawHand(u,n);u.slots=[];
  for(let i=0;i<n;i++){const sl={u,side:'ally',i,spd:rollSpd(u),opts:pan?[]:u.hand.slice(2*i,2*i+2),ci:-1,def:0,target:null,panic:pan,done:0};
   if(i===0&&u.key==='wm'&&turn===1)sl.spd+=2;u.slots.push(sl);SLOTS.push(sl)}
  u.spd=u.slots[0].spd}
 if(turn>=2&&turn<=4){const nw=[...cnt.keys()][turn-2];if(nw&&cnt.get(nw)===2)say('+1 Skill Slot: '+nw.n)}
 updMimic();
 for(const e of alive('enemy')){e.slots=[];for(let i=0,n=enemySlotCount(e);i<n;i++){const sl={u:e,side:'enemy',i,spd:rollSpd(e),skill:pickEnemySkill(e,i),target:null,done:0};sl.reflect=e.reflect;eIcon(sl.skill);e.slots.push(sl);SLOTS.push(sl)}e.spd=e.slots[0].spd}
 if(ENC==='unfocused')uEnemyTargets();else for(const es of enemySlots())es.target=es.u.panic?null:enemyTargetSlot(es);
 phase='plan';if(ENC==='unfocused')uTurnStart();lg('Turn '+turn+': assign skills, then press START.');if(AUTOB)scheduleAuto()}
function scheduleAuto(){setTimeout(()=>{if(AUTOB&&phase==='plan'&&MODE==='battle'&&!result&&!TUT){autoPlan(1);runTurn()}},250+500*SPEEDK)}
function enemyTargetSlot(es){const sk=SK[es.skill];let c=allySlots();if(!c.length)return null;
 const tau=c.filter(q=>q.u.st.Taunt);if(tau.length)c=tau;
 if(sk.aim==='fastest')return c.slice().sort((a,b)=>b.spd-a.spd)[0];if(sk.aim==='slowest')return c.slice().sort((a,b)=>a.spd-b.spd)[0];
 const d=EDEF[es.u.kind];if(d.mirror&&es.reflect){const o=c.filter(q=>q.u.key===d.orig);if(o.length&&Math.random()<.5)return pick(o)}
 const free=c.filter(q=>!SLOTS.some(z=>z.side==='enemy'&&z.target===q));return pick(free.length?free:c)}
function toggleDef(sl){if(phase!=='plan'||!sl||sl.u.hp<=0)return;const u=sl.u;if(sl.panic){say((sl.panic==='seat'?'Seated: ':'Panic: ')+u.n+' cannot act this turn');return}
 sl.def=!sl.def;sl.target=null;if(sl.def){sl.ci=-1;say(u.n+': '+SK[CH[u.key].def].n+' ('+DEFN[SK[CH[u.key].def].def]+') ready')}else say('Defense cancelled')}
function say(t){flash={t,age:0}}
function defaultTarget(k,u){const sk=SK[k];if(sk.tg==='ally')return alive('ally').sort((a,b)=>a.hp/a.mhp-b.hp/b.mhp)[0];
 if(sk.tg==='enemy'){const es=enemySlots();const mine=es.filter(z=>z.target&&z.target.u===u);return pick(mine.length?mine:es)||null}return null}
// clash prediction
const PCACHE=new Map();
function canClash(as,k,es){const sk=SK[k];if(!sk||sk.tg!=='enemy'||sk.sup||!es||!es.u||es.u.hp<=0||es.u.panic||es.u.st.Stun||es.done)return false;const ek=SK[es.skill];if(ek.tg!=='enemy'||ek.noclash)return false;return es.target===as||as.spd>es.spd}
function simWin(a,sa,b,sb,n=400){let w=0;const RND=ENC==='unfocused'?uRng([a.key,b.key,sa.n,sb.n,a.res,b.res,turn].join('|')):Math.random;const ha=headsPct(a),hb=headsPct(b);const d=offLv(a,sa)-offLv(b,sb);const la=d>0?Math.floor(d/3):0,lb=d<0?Math.floor(-d/3):0;
 for(let k=0;k<n;k++){let ca=sa.nc,cb=sb.nc,ties=0,r=0;while(ca>0&&cb>0&&r<15){r++;let x=0,y=0;for(let i=0;i<ca;i++)if(RND()*100<ha)x++;for(let i=0;i<cb;i++)if(RND()*100<hb)y++;
   const pa=sa.B+la+(a.clashB||0)+(sa.bP||0)+(sa.C+(sa.cP||0))*x,pb=sb.B+lb+(sb.bP||0)+(sb.C+(sb.cP||0))*y;if(pa===pb){if(++ties>=3){ca--;cb--;ties=0}continue}ties=0;if(pa>pb)cb--;else ca--}if(ca>0)w++}
 return w/n}
// side-effect-free preview of conditional [On Use] bonuses (Clash/Coin/Base Power) for both sides of a Clash.
// Runs use()/idUse() on a snapshot of every unit and the battle globals, then restores everything.
function previewUse(a,ka,e,ke){const r={a:{bP:0,cP:0},e:{bP:0,cP:0}};const sa=SK[ka],se=ke?SK[ke]:null;if(!a||!e||!sa||!((sa.use)||isKeep(a)||(se&&se.use)))return r;
 const snap=U.map(u=>{const o=Object.assign({},u);o.st={};for(const q in u.st)o.st[q]=Object.assign({},u.st[q]);return o});
 const G={log:log.slice(),pops:pops.slice(),FXS:FXS.slice(),banners:banners.slice(),flash,heroGuard,heroUsed,lga:window.LGALL?LGALL.length:0,dbg:window.DBG?DBG.length:0};
 try{const xa=newX(),xe=newX();if(sa.use)sa.use(a,e,xa);if(se&&se.use)se.use(e,a,xe);idUse(a,e,xa);if(se)idUse(e,a,xe);
  r.a={bP:xa.baseP+xa.clashP+(e.orig===a.key?2:0),cP:xa.coinP};r.e={bP:xe.baseP+xe.clashP,cP:xe.coinP}}catch(err){}
 finally{U.forEach((u,i)=>{const o=snap[i];for(const q of Object.keys(u))if(!(q in o))delete u[q];Object.assign(u,o)});
  log=G.log;pops=G.pops;FXS=G.FXS;banners=G.banners;flash=G.flash;heroGuard=G.heroGuard;heroUsed=G.heroUsed;if(window.LGALL)LGALL.length=G.lga;if(window.DBG)DBG.length=G.dbg}
 return r}
function predict(as,k,es){const a=as.u,e=es.u;const key=[a.key,k,e.key,es.i,es.skill,a.res,e.res,turn,a.clashB||0].join('|');if(PCACHE.has(key))return PCACHE.get(key);
 const pv=previewUse(a,k,e,es.skill);const p=simWin(a,Object.assign({},SK[k],pv.a),e,Object.assign({},SK[es.skill],pv.e));PCACHE.set(key,p);return p}
function expDmg(s,k,t){const sk=SK[k];if(!sk.nc||sk.def||!t)return 0;const h=headsPct(s)/100;const n=sk.nc;const base=n*sk.B+sk.C*h*n*(n+1)/2;
 let m=dmgMult(s,t,sk)*(1+lvDmgMod(offLv(s,sk),defLv(t)));const mult=Math.min(sk.wt||1,alive('enemy').length);return base*m*mult}
function autoPlan(quiet){if(phase!=='plan')return;const claimed=new Set();
 for(const sl of allySlots().sort((a,b)=>b.spd-a.spd)){if(sl.panic)continue;const u=sl.u;sl.def=0;let best=null;
  const threats=enemySlots().filter(z=>z.target===sl);
  sl.opts.forEach((k,i)=>{const sk=SK[k];if(sk.sup)return;
   if(sk.tg==='enemy'){for(const es of enemySlots()){const ed=expDmg(u,k,es.u);let v=ed;
     if(canClash(sl,k,es)&&!claimed.has(es)){const p=predict(sl,k,es);const eu=tUnit(es.target)||u;v=ed*p+p*Math.max(es.target===sl?6:0,.8*expDmg(es.u,es.skill,eu))-(1-p)*3}
     v+=(1-es.u.hp/es.u.mhp)*.5;if(!best||v>best.v)best={i,t:es,v}}}
   else{const v=expDmg(u,k,alive('enemy')[0]);if(!best||v>best.v)best={i,t:null,v}}});
  // defend if a heavy hit is coming and no clash is available
  if(threats.length&&(!best||!best.t||!canClash(sl,sl.opts[best.i],best.t)||predict(sl,sl.opts[best.i],best.t)<.3)&&u.hp<u.mhp*.5){sl.def=1;sl.ci=-1;sl.target=null;continue}
  if(!best){const k=sl.opts.find(q=>SK[q].sup)||sl.opts[0];best={i:sl.opts.indexOf(k),t:defaultTarget(k,u)}}
  sl.ci=best.i;sl.target=best.t;if(best.t&&canClash(sl,sl.opts[best.i],best.t))claimed.add(best.t)}
 if(!quiet){lg('Win Rate: skills and targets chosen automatically.');say('Win Rate: auto-assigned this turn')}}
async function runTurn(){if(phase!=='plan')return;phase='act';info&&closeInfo();let wave=0;
 if(ENC==='unfocused'){const r=await uBatch();if(r===1)return;if(r===2)wave=1}else{
 for(const sl of allySlots()){if(sl.panic||sl.def)continue;if(sl.ci<0)sl.ci=0;const k=sl.opts[sl.ci];if(!k){sl.def=1;continue}
  const tu=tUnit(sl.target);if(!sl.target||!tu||tu.hp<=0)sl.target=defaultTarget(k,sl.u)}
 // pair ally attacks with enemy skill slots (clash)
 pairs=new Map();for(const sl of allySlots().sort((a,b)=>b.spd-a.spd)){if(sl.panic||sl.def)continue;const k=sl.opts[sl.ci],es=sl.target;
  if(canClash(sl,k,es)&&!pairs.has(es)){pairs.set(sl,es);pairs.set(es,sl);if(es.target!==sl){es.target=sl;pop(es.u,'Intercepted','#f0c070',1)}}}
 let q=SLOTS.slice().sort((a,b)=>b.spd-a.spd||(a.side==='ally'?-1:1));
 while(q.length){const sl=q.shift();if(sl.u.hp<=0||sl.done)continue;await act(sl);sl.done=1;const ce=checkEnd();if(ce===1)return;if(ce===2){wave=1;break}
  if(cueNext){const nx=q.find(z=>z.u===cueNext&&!z.done);if(nx){q.splice(q.indexOf(nx),1);q.unshift(nx)}cueNext=null}}}
 // end of turn: used cards leave the hand (a Defense slot discards its bottom card)
 for(const u of alive('ally')){if(!u.slots.length||u.slots[0].panic)continue;const rm=[];
  for(const sl of u.slots){if(sl.def)rm.push(2*sl.i);else if(sl.ci>=0){rm.push(2*sl.i+sl.ci);if(sl.i===0)LASTBY[u.key]=sl.opts[sl.ci]}}
  rm.sort((a,b)=>b-a).forEach(i=>u.hand.splice(i,1))}
 // end of turn: Burn ticks (fixed damage), end-of-turn passives, then turn Counts
 for(const u of U){if(u.hp>0&&u.st.Burn){const b=u.st.Burn;fixDmg(u,b.p,'#ff8a3a');if(--b.c<=0)delete u.st.Burn}}
 idEndTurn();{const ce=checkEnd();if(ce===1)return;if(ce===2)wave=1}
 for(const u of U){if(u.hp<=0)continue;u.stunImm=u.st.Stun?1:0;u.seatImm=u.st.Seated&&!u.st.Seated.fresh?1:0;for(const k of Object.keys(u.st)){if(ST[k].kind==='turn'){if(u.st[k].fresh){delete u.st[k].fresh;continue}u.st[k].c--;if(u.st[k].c<=0)delete u.st[k]}}}
 turn++;banners=[];await sleep(300);const pd=phaseDown();if(pd){phase='cut';pops=[];FXS=[];await sleep(600);await playPhaseCut(pd.kind);if(result)return;enterPhase2(pd);await sleep(500)}else if(wave){say('WAVE '+(WAVEI+1)+' / '+BCUR.waves.length);await sleep(900)}startTurn()}
function checkEnd(){if(phaseDown())return 2;for(const e of alive('enemy')){const d=EDEF[e.kind];if(d.endAt&&e.hp<e.mhp*d.endAt){e.hp=0;pop(e,'Bobbin rams it!','#f0c060');for(const o of alive('enemy'))o.hp=0;endWhy='Bobbin roars in and rams the Tidecaller back into the canal!'}}
 if(!alive('enemy').length){if(BCUR.waves&&WAVEI<BCUR.waves.length-1){WAVEI++;spawnWave();return 2}result='VICTORY';phase='end';uEndStats();return 1}
 if(!alive('ally').length){result='DEFEAT';phase='end';uEndStats();return 1}return 0}
function spawnWave(){const foes=BCUR.waves[WAVEI];BCUR.foes=foes;U=U.filter(u=>u.side==='ally').concat(foes.map((k,i)=>mkUnit(k,'enemy',i,foes.length,BCUR.lv)));nameFoes();ENC=encFor();
 for(const a of alive('ally'))gainRes(a,5);Object.assign(CAM,{tx:682,ty:300,tz:1,lock:0})}
function nameFoes(){const en=U.filter(u=>u.side==='enemy');const cnt={};for(const e of en)cnt[e.kind]=(cnt[e.kind]||0)+1;const seen={};for(const e of en)if(cnt[e.kind]>1){seen[e.kind]=(seen[e.kind]||0)+1;e.n+=' '+'ABCDE'[seen[e.kind]-1]}}
function blocked(u){return u.hp<=0||u.panic||u.st.Stun||u.cancel}
async function approach(a,b){const al=a.side==='ally'?a:b;const H=[[a,a.wx,a.wy],[b,b.wx,b.wy]];const cx=690,cy=380;
 camEvent(cx,cy-65,1.6);if(!CALC)STATMS+=300;await Promise.all([tweenW(a,a===al?cx-80:cx+80,cy,300),tweenW(b,b===al?cx-80:cx+80,cy,300)]);
 return async()=>{camRelease();if(!CALC)STATMS+=240;await Promise.all(H.map(([u,x,y])=>tweenW(u,x,y,240)))}}
function poseFor(u,sk){if(u.side==='ally'){const ip=IDPOSE[eqId(u.key)];if(ip)return sk.def?ip.def:(ip[sk.tier]||ip[1])}if(u.side==='enemy'){if(u.hollow){if(sk===SK.e_encore&&IMG['E_'+u.kind+'_enc'])return 'E_'+u.kind+'_enc';if(IMG['E_'+u.kind+'_atk2'])return 'E_'+u.kind+'_atk2'}return 'E_'+u.kind+'_atk'}if(sk.def)return u.key==='ps'?'ps_proj':u.key+'_def';if(sk.sup)return u.key+'_buff';
 return u.key+'_'+(sk.type==='proj'&&u.key==='bd'?'slash':sk.type==='blunt'&&u.key==='wm'?'slash':sk.type)}
async function act(sl){const u=sl.u;u.spd=sl.spd;
 if(u.panic){pop(u,'Panic','#ff5050');await sleep(350);return}
 if(sl.panic==='seat'){pop(u,'Seated','#c83a4a');await sleep(350);return}
 if(sl.side==='ally'&&!sl.def&&(sl.ci<0||!SK[sl.opts[sl.ci]]))return;
 if(u.st.Stun){pop(u,'Stunned','#f0c828');await sleep(400);return}
 if(u.cancel){u.cancel=0;pop(u,'Cancelled','#d8d8e8');await sleep(350);return}
 if(u.st.Seated&&!u.st.Seated.fresh){pop(u,'Seated','#ff8a9a');await sleep(400);return}
 if(sl.side==='ally'){if(sl.def)return;// defense waits for an attacker
  const k=sl.opts[sl.ci],sk=SK[k];let t=sl.target;
  if(sk.sup){if(sk.tg==='ally'&&(!t||t.hp<=0))t=defaultTarget(k,u);if(CALC)CALC.cur.meta={kind:'sup',u,t,sk};camEvent(420,320,1.35);await sleep(250);u.pose=poseFor(u,sk);banners=[{u,sk,coins:[],age:0,side:'L'}];sk.sup(u,t);for(const v of (sk.tg==='allies'?alive('ally'):[t,u].filter((v,i,a)=>v&&a.indexOf(v)===i)))FXS.push({kind:'buff',ch:u.key,u:v,age:0,dur:1.3,sd:1+Math.random()*1e6|0});lg(u.n+' uses '+sk.n+(t?' → '+t.n:''));await sleep(650);u.pose=null;banners=[];camRelease();await sleep(150);return}
  LASTA=k;let es=t&&t.u?t:null;let tu=es?es.u:null;if(!tu||tu.hp<=0){es=(ENC==='unfocused'?uRetarget(u,k):pick(enemySlots()))||null;tu=es?es.u:pick(alive('enemy'))}
  const pe=pairs.get(sl);
  if(pe&&pe.u.hp>0&&!pe.done&&!blocked(pe.u)){pe.done=1;pe.u.spd=pe.spd;await doClash(u,sk,pe.u,SK[pe.skill],'atk');return}
  await oneSided(u,sk,sk.tg==='random'?null:tu);return}
 // enemy slot
 const sk=SK[sl.skill];let ts=sl.target&&sl.target.u.hp>0?sl.target:null;if(!ts)ts=pick(allySlots())||null;
 let t=ts?ts.u:pick(alive('ally'));if(!t)return;
 if(u.st.Strung){if(Math.random()<pot(u,'Strung')*.1){const o=alive('enemy').filter(v=>v!==u);if(o.length){t=pick(o);ts=null;pop(u,'Strung!','#e8e8f8')}}delete u.st.Strung}
 let hero=0;if(t.side==='ally'&&heroGuard===t){const b=U.find(v=>v.key==='bd'&&v.hp>0);if(b){heroGuard=null;t=b;ts=b.slots.find(z=>!z.done&&!z.def&&z.ci>=0)||b.slots[0];hero=1;if(eqId('bd')==='bd_gk'){chargeGain(b,3);lg("Doorman's Duty: Baldric intercepts!")}else lg('The Hero Who Came: Baldric intercepts!')}}
 const pa=pairs.get(sl);
 if(pa&&pa.u.hp>0&&!pa.done&&!blocked(pa.u)&&pa===ts){pa.done=1;pa.u.spd=pa.spd;await doClash(pa.u,SK[pa.opts[pa.ci]],u,sk,'atk');return}
 if(t.side==='ally'&&ts&&!blocked(t)&&!sk.noclash){
  if(ts.def&&!ts.defUsed){ts.defUsed=1;await doClash(t,SK[CH[t.key].def],u,sk,SK[CH[t.key].def].def);return}
  if(hero&&!ts.done&&ts.ci>=0&&!ts.def){const tk=ts.opts[ts.ci];if(SK[tk].tg==='enemy'&&!SK[tk].sup){ts.done=1;const ex=pairs.get(ts);if(ex){pairs.delete(ex);pairs.delete(ts)}await doClash(t,SK[tk],u,sk,'atk',{hero:1,unb:eqId('bd')==='bd_gk'?pot(t,'Charge')>=3:!!pot(t,'Shield')});return}}}
 await oneSided(u,sk,t)}
async function doClash(a,ska,e,ske,role,o={}){
 const xa=newX(),xe=newX();
 if(ska.use)ska.use(a,e,xa);if(ske.use)ske.use(e,a,xe);idUse(a,e,xa);idUse(e,a,xe);
 const A={u:a,sk:ska,x:xa,coins:mkCoins(ska,o.unb),role,hero:o.hero,vsM:e.orig===a.key},E={u:e,sk:ske,x:xe,coins:mkCoins(ske,e.allUnb),role:'atk'};e.allUnb=0;
 if(CALC)CALC.cur.meta={kind:'clash',a,e,ska,ske,role};a.pose=poseFor(a,ska);e.pose=poseFor(e,ske);const back=await approach(a,e);
 await clash(A,E);
 await sleep(300);await back();a.pose=null;e.pose=null;banners=[];await sleep(100)}
async function oneSided(u,sk,t){const x=newX();x.one=1;if(sk.use)sk.use(u,t,x);idUse(u,t,x);
 const tl=targetsFor(u,sk,t)||[];const coins=mkCoins(sk,u.allUnb);u.allUnb=0;
 u.pose=poseFor(u,sk);const bn={u,sk,coins,power:null,age:0,side:u.side==='ally'?'L':'R'};banners=[bn];
 const melee=sk.type!=='proj'&&sk.tg==='enemy'&&t&&t.side!==u.side;const ox=u.wx,oy=u.wy;
 if(CALC)CALC.cur.meta={kind:'one',u,t,sk,melee};if(melee){camEvent(t.wx+(u.side==='ally'?-50:50),t.wy-75,1.5);if(!CALC)STATMS+=520;await tweenW(u,t.wx+(u.side==='ally'?-100:100),t.wy+2,280)}else{const tg=t&&t!==u?t:null;camEvent(tg?(u.wx+tg.wx)/2:u.wx,(tg?(u.wy+tg.wy)/2:u.wy)-70,tg?1.2:1.4);await sleep(300)}
 lg(u.n+' uses '+sk.n+(sk.tg==='enemy'&&t?' → '+t.n:'')+' (unopposed)');
 await strike(u,sk,x,coins,tl,bn);
 await sleep(250);camRelease();if(melee)await tweenW(u,ox,oy,240);u.wx=ox;u.wy=oy;u.pose=null;banners=[];await sleep(100)}
function tweenW(u,x1,y1,ms){if(CALC)return Promise.resolve();ms*=SPEEDK;const x0=u.wx,y0=u.wy;return new Promise(r=>{const t0=performance.now();const st=()=>{const k=ms?Math.min(1,(performance.now()-t0)/ms):1;const e=1-(1-k)**3;u.wx=x0+(x1-x0)*e;u.wy=y0+(y1-y0)*e;if(k<1)requestAnimationFrame(st);else r()};st()})}
