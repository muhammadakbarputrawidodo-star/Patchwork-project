// ---------------- Unfocused Encounter (SAMPLE, docs/designs/unfocused_encounter.md) ----------------
// Regular fights: the player only links skills (Dashboard Chain); targets are chosen automatically (§2.4–2.6).
// START runs ONE batch per turn: every action is calculated first in calc mode (sleep() resolves at once, every
// visible change is recorded as an event), then replayed: Skill 1/2 actions together on a wide camera (no zoom),
// then each Skill 3 alone with the full Focused presentation (zoom). The combat engine (act/clash/strike) is the same.
let ENC='focused',FORCEENC=null,TUTDEMO=0,MONT=null,BATCHLOG=[],UDEF=new Map(),UPV=null,UCHAIN=null,UTIP=null;
const USTATS={turns:0,taps:0,actions:0,t0:0,end:0,ms0:0,ms1:0};
const UDEP={bd:0,ps:1,wm:2};
// ---- mode ----
// Mode is derived per wave: Unfocused unless the wave has a boss / mini boss (or a Mirror). Stage override: enc:'focused'.
function encForFoes(kinds,bc){if(kinds.some(k=>{const d=EDEF[k];return !d||d.boss||d.miniBoss||d.mirror}))return 'focused';
 if(FORCEENC&&bc&&FORCEENC.id===bc.id)return FORCEENC.mode;
 if(bc&&bc.enc==='focused')return 'focused';return 'unfocused'}
function encFor(){if(TUT||TUTDEMO||typeof BCUR==='undefined'||!BCUR)return 'focused';
 const m=encForFoes(alive('enemy').map(e=>e.kind),BCUR);if(m!=='unfocused')return m;
 // first-time players get the drag tutorial on b1: that fight stays Focused
 if(!BCUR.farm&&!BCUR.sideId&&(SAVE.tut||0)<TUTV&&!(typeof navigator!=='undefined'&&navigator.webdriver)&&!CUTSKIP)return 'focused';
 return 'unfocused'}
// §2.2 (owner: grunts AND elites get 1 slot on turns 1–2, 2 from turn 3). A stage-level eslots overrides.
function enemySlotCount(e){if(ENC!=='unfocused')return e.nsl;if(BCUR.eslots)return BCUR.eslots;const d=EDEF[e.kind];return Math.min(d.slots||1,turn>=3?2:1)}
function uRng(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}let a=h>>>0;
 return ()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
function uOrdE(a,b){return b.spd-a.spd||(a.u.key<b.u.key?-1:a.u.key>b.u.key?1:0)||a.i-b.i}
function uOrdA(a,b){return b.spd-a.spd||UDEP[a.u.key]-UDEP[b.u.key]||a.i-b.i}
// §2.4 enemy targeting: faster hunts slower; free slots first; Taunt and aim rules kept
function uEnemyTargets(){const E=enemySlots().filter(z=>!z.u.panic).sort(uOrdE);for(const z of enemySlots())z.target=null;
 for(const z of E){const sk=SK[z.skill];let c=allySlots();if(!c.length)break;const tau=c.filter(q=>q.u.st.Taunt);if(tau.length)c=tau;
  if(sk.aim==='fastest'){z.target=c.slice().sort((a,b)=>b.spd-a.spd||UDEP[a.u.key]-UDEP[b.u.key])[0];continue}
  if(sk.aim==='slowest'){z.target=c.slice().sort((a,b)=>a.spd-b.spd||UDEP[a.u.key]-UDEP[b.u.key])[0];continue}
  const free=c.filter(q=>!E.some(o=>o!==z&&o.target===q));const pool=free.length?free:c;const m=Math.min(...pool.map(q=>q.spd));
  z.target=pool.filter(q=>q.spd===m).sort((a,b)=>a.u.hp/a.u.mhp-b.u.hp/b.u.mhp||UDEP[a.u.key]-UDEP[b.u.key]||a.i-b.i)[0]}}
// turn start: remember the recommended skill per slot (autoPlan, skills only), then clear the chain
function uTurnStart(){UDEF=new Map();UPV=null;UTIP=null;UCHAIN=null;const S=allySlots();
 autoPlan(1);for(const sl of S){UDEF.set(sl,{ci:sl.ci,def:sl.def});sl.ci=-1;sl.def=0;sl.target=null}}
function uSkill(sl){if(!sl||sl.panic||sl.def||sl.u.hp<=0)return null;const k=sl.ci>=0?sl.opts[sl.ci]:null;return k&&SK[k]?k:null}
function uWeak(e,sk){if(!e.wk)return 0;const a=(e.wk.type[sk.type]||1)*(e.wk.el[sk.el]||1);return a>1?1:a<1?-1:0}
function uElite(e){const d=EDEF[e.kind];return !!(d&&d.threat!=='Hum'&&!d.miniBoss&&!d.boss)}
function uAllyTarget(k,u){const A=alive('ally');
 if(k==='royal_decree'){const p=A.find(a=>a.panic)||A.find(a=>shaken(a));if(p)return p}
 if(k==='puppeteers_cue'){const o=A.filter(a=>a!==u);const b=o.find(a=>a.st.Bind);if(b)return b;if(o.length)return o.slice().sort((a,b)=>Math.min(...(a.slots||[]).map(z=>z.spd),99)-Math.min(...(b.slots||[]).map(z=>z.spd),99))[0]}
 return defaultTarget(k,u)}
// §2.5 + §2.6 auto-targeting and Clash pairing. apply=0: no side effects (live preview); apply=1: sets targets + pairs.
function uPlan(apply){const out=[],claimed=new Set(),asg=new Map(),cnt=new Map(),pr=new Map();
 const E=enemySlots().slice().sort((a,b)=>(a.u.key<b.u.key?-1:a.u.key>b.u.key?1:0)||a.i-b.i);
 const A=allySlots().filter(sl=>{const k=uSkill(sl);return k&&SK[k].tg==='enemy'&&!SK[k].sup}).sort(uOrdA);
 // 1. Defense pairs: the first enemy slot aimed at a Defense slot is reserved for it (act() resolves the guard/counter/evade)
 for(const d of allySlots().filter(z=>z.def&&!z.panic)){const es=E.slice().sort(uOrdE).find(z=>z.target===d&&!SK[z.skill].noclash&&!claimed.has(z));if(es)claimed.add(es)}
 const P=(a,k,es)=>{const e=es.u,sk=SK[k];const ed=expDmg(a.u,k,e),as=asg.get(e)||0;let p=0;
  if(es.target===a)p+=40;if(ed>=e.hp-as)p+=25;if(!cnt.get(e))p+=20;if(canClash(a,k,es)&&!claimed.has(es))p+=15*(2*predict(a,k,es)-1);
  p+=10*(1-e.hp/e.mhp);if(uElite(e))p+=8;p+=10*uWeak(e,sk);p+=es.spd;if(as>=e.hp)p-=30;return p};
 const take=(a,k,es,pair)=>{if(pair){claimed.add(es);pr.set(a,es)}const e=es.u;asg.set(e,(asg.get(e)||0)+expDmg(a.u,k,e));cnt.set(e,(cnt.get(e)||0)+1);out.push({sl:a,k,es,pair:!!pair})};
 const best=(a,k,L)=>{let b=null,bv=-1e9;for(const es of L){const v=P(a,k,es);if(v>bv+1e-9){bv=v;b=es}}return b};
 // 2. mutual pairs, 3. intercept pairs / unopposed
 const left=[];for(const a of A){const k=uSkill(a);const c=E.filter(es=>es.target===a&&!claimed.has(es)&&canClash(a,k,es));if(c.length)take(a,k,best(a,k,c),1);else left.push(a)}
 for(const a of left){const k=uSkill(a);const b=best(a,k,E.filter(es=>es.u.hp>0));if(b)take(a,k,b,canClash(a,k,b)&&!claimed.has(b))}
 // supports and skills without a single enemy target
 for(const sl of allySlots()){const k=uSkill(sl);if(!k)continue;const sk=SK[k];if(sk.tg==='enemy'&&!sk.sup)continue;out.push({sl,k,ally:sk.tg==='ally'?uAllyTarget(k,sl.u):null,pair:false})}
 if(apply){pairs=new Map();for(const sl of allySlots())if(!sl.def&&!sl.panic)sl.target=null;
  for(const o of out){if(o.es){o.sl.target=o.es;if(o.pair){pairs.set(o.sl,o.es);pairs.set(o.es,o.sl);if(o.es.target!==o.sl){o.es.target=o.sl;pop(o.es.u,'Intercepted','#f0c070',1)}}}else o.sl.target=o.ally||null}}
 return out}
function uDesc(list){return list.map(o=>({slot:o.sl.u.key+':'+o.sl.i,skill:o.k,target:o.es?o.es.u.n+':'+o.es.i:o.ally?o.ally.n:null,pair:o.pair}))}
// live preview: unlinked slots are assumed to use their recommended skill (as START will do)
function uPreview(){const sig=turn+'|'+SLOTS.map(z=>z.ci+':'+(z.def?1:0)+':'+(z.target&&z.target.u?z.target.u.key+z.target.i:'')).join(',');if(UPV&&UPV.sig===sig)return UPV.list;
 const sv=[];for(const sl of allySlots()){sv.push([sl,sl.ci,sl.def]);if(sl.ci<0&&!sl.def&&!sl.panic){const d=UDEF.get(sl);if(d){sl.ci=d.ci;sl.def=d.def}}}
 let list=[];try{list=uPlan(0)}catch(e){list=[]}finally{for(const [sl,ci,def] of sv){sl.ci=ci;sl.def=def}}UPV={sig,list};return list}
function uFillDefaults(){for(const sl of allySlots()){if(sl.panic||sl.def||sl.ci>=0)continue;const d=UDEF.get(sl);if(d){sl.ci=d.ci;sl.def=d.def}}}
function uRetarget(u,k){const E=enemySlots();if(!E.length)return null;return E.slice().sort((a,b)=>a.u.hp-b.u.hp||(a.u.key<b.u.key?-1:1)||a.i-b.i)[0]}
// ---- calc mode recorder ----
function stClone(st){const o={};for(const q in st)o[q]=Object.assign({},st[q]);return o}
function calcSleep(ms){uRec(ms);return Promise.resolve()}
function uRec(ms){const C=CALC,tr=C&&C.cur;if(!tr)return;const t=C.t;
 if(pops.length){for(const p of pops)tr.ev.push({t,k:'pop',p:Object.assign({},p,{ox:p.x-p.u.x,oy:p.y-p.u.y})});pops=[]}
 if(FXS.length){for(const f of FXS)tr.ev.push({t,k:'fx',f});FXS=[]}
 for(const u of U){const L=C.last.get(u);if(!L)continue;if(u.hp!==L.hp){tr.ev.push({t,k:'hp',u,d:u.hp-L.hp});L.hp=u.hp}if(u.res!==L.res){tr.ev.push({t,k:'res',u,d:u.res-L.res});L.res=u.res}
  const js=JSON.stringify(u.st);if(js!==L.js){tr.ev.push({t,k:'st',u,st:stClone(u.st)});L.js=js}}
 const bs=banners.map(b=>({u:b.u,sk:b.sk,side:b.side,power:b.power,coins:(b.coins||[]).map(c=>({st:c.st,face:c.face,unb:c.unb}))}));const bj=JSON.stringify(bs.map(b=>[b.u.key,b.power,b.coins]));
 if(bj!==C.lbj){tr.ev.push({t,k:'bn',b:bs});C.lbj=bj}
 if(clashNum!==C.lcn){tr.ev.push({t,k:'cn',v:clashNum?{a:clashNum.a,b:clashNum.b}:null});C.lcn=clashNum}
 C.t+=ms}
function uIsS3(tr){const m=tr.meta;if(!m)return false;if(m.kind==='clash')return m.ska.tier===3||m.ske.tier===3;return !!(m.sk&&m.sk.tier===3)}
// ---- the batch (one per turn) ----
async function uBatch(){uFillDefaults();UCHAIN=null;UTIP=null;setView('all',1);
 for(const sl of allySlots()){if(sl.panic||sl.def)continue;if(sl.ci<0)sl.ci=0;if(!sl.opts[sl.ci])sl.def=1}
 const plan=uPlan(1);USTATS.turns++;USTATS.actions+=SLOTS.filter(z=>z.u.hp>0&&!z.panic).length;
 const snap=new Map(U.map(u=>[u,{hp:u.hp,res:u.res,st:stClone(u.st)}]));
 const q=SLOTS.slice().sort((a,b)=>b.spd-a.spd||(a.side==='ally'?-1:1));const tracks=[];
 CALC={t:0,cur:null,last:new Map(U.map(u=>[u,{hp:u.hp,res:u.res,js:JSON.stringify(u.st)}])),lbj:'[]',lcn:null};
 const sfx0=typeof sfxCoin==='function'?sfxCoin:null;if(sfx0)sfxCoin=()=>{};const pops0=pops;pops=[];
 try{while(q.length){const sl=q.shift();if(sl.u.hp<=0||sl.done)continue;if(!alive('enemy').length||!alive('ally').length)break;
   const tr={sl,ev:[],meta:null,dmg:[]};CALC.cur=tr;CALC.t=0;await act(sl);sl.done=1;uRec(0);if(tr.ev.length||tr.meta)tracks.push(tr);
   if(cueNext){const nx=q.find(z=>z.u===cueNext&&!z.done);if(nx){q.splice(q.indexOf(nx),1);q.unshift(nx)}cueNext=null}}}
 finally{CALC=null;if(sfx0)sfxCoin=sfx0;pops=pops0;FXS=[];banners=[];clashNum=null}
 BATCHLOG.push({turn,plan:uDesc(plan),actions:tracks.map(tr=>{const m=tr.meta||{};const sk=m.kind==='clash'?m.ska:m.sk;return{actor:tr.sl.u.n,side:tr.sl.side,slot:tr.sl.i,kind:m.kind||'skip',skill:sk?sk.n:null,vs:m.kind==='clash'?m.ske.n:null,s3:uIsS3(tr),dmg:tr.dmg}})});
 // replay: montage (all Skill 1/2 actions together, wide camera, no zoom), then Skill 3 spotlights
 const spot=tracks.filter(uIsS3),mont=tracks.filter(tr=>!uIsS3(tr));
 for(const u of U){const s=snap.get(u);if(!s)continue;u.dhp=s.hp;u.dres=s.res;u.dst=s.st;u.hx=u.wx;u.hy0=u.wy}
 MONT={tracks:mont,all:tracks,spot,nC:mont.filter(t=>t.meta&&t.meta.kind==='clash').length,nA:mont.filter(t=>t.meta&&t.meta.kind!=='clash').length,s3:null};
 try{if(mont.length)await uPlayMontage(mont);
  for(const tr of spot){MONT.s3=tr;await uSpotlight(tr);MONT.s3=null}}
 finally{for(const u of U){if(u.hx!=null){u.wx=u.hx;u.wy=u.hy0}u.pose=null;delete u.dhp;delete u.dres;delete u.dst;delete u.hx;delete u.hy0}MONT=null;banners=[];clashNum=null;camRelease()}
 await sleep(250);const ce=checkEnd();return ce}
// apply one recorded event to the display
function uApply(tr,e,spot){if(e.k==='pop'){const p=e.p,u=p.u;const dmgPop=!p.small&&p.t[0]==='-';
  if(!spot&&dmgPop){const o=pops.find(q=>q.u===u&&q.mg&&q.age<.35);if(o){o.v+=+p.t.slice(1)||0;o.t='-'+o.v;o.age=0;return}}
  if(!spot&&p.small&&pops.length>=8)return;
  pops.push(Object.assign({},p,{x:u.x+p.ox,y:u.y+p.oy,age:0,mg:dmgPop&&!spot?1:0,v:dmgPop?(+p.t.slice(1)||0):0}))}
 else if(e.k==='fx')FXS.push(Object.assign({},e.f,{age:0}));
 else if(e.k==='hp'){e.u.dhp+=e.d;if(e.d<0)e.u.shake=.3}
 else if(e.k==='res')e.u.dres+=e.d;
 else if(e.k==='st')e.u.dst=e.st;
 else if(e.k==='bn'){tr.bn=e.b;if(spot)banners=e.b.map(b=>({u:b.u,sk:b.sk,side:b.side,power:b.power,coins:b.coins,age:1}))}
 else if(e.k==='cn'){tr.cn=e.v;if(spot)clashNum=e.v?{a:e.v.a,b:e.v.b,age:0}:null;if(e.v)uSfx(2)}}
function uSfx(n){if(typeof sfxCoin!=='function')return;const R=Math.random,r=uRng(''+performance.now());Math.random=r;try{sfxCoin(n)}finally{Math.random=R}}
const UMSC=.6;// montage time scale: a Focused clash round of 0.95 s plays in about 0.57 s
function uTrackEnd(tr,sc){const L=tr.ev.length?tr.ev[tr.ev.length-1].t:0;return L*sc}
function uFrame(){return new Promise(r=>requestAnimationFrame(()=>r()))}
async function uPlayMontage(L){for(const tr of L){tr.i=0;tr.end=uTrackEnd(tr,UMSC)+250;tr.bn=null;tr.cn=null}
 // clash plates: one per pair, placed above the midpoint and pushed up when they overlap
 const pl=[];for(const tr of L){const m=tr.meta;if(!m||m.kind!=='clash')continue;const mx=(m.a.hx+m.e.hx)/2;let y=Math.min(m.a.hy0,m.e.hy0)-205;
  for(let g=0;g<6&&pl.some(o=>Math.abs(o.x-mx)<160&&Math.abs(o.y-y)<48);g++)y-=50;tr.px=mx;tr.py=Math.max(118,y);pl.push({x:mx,y:tr.py})}
 const total=Math.max(...L.map(t=>t.end))+350;STATMS+=total;const t0=performance.now();
 while(true){const el=(performance.now()-t0)/Math.max(.02,SPEEDK);
  for(const tr of L)while(tr.i<tr.ev.length&&tr.ev[tr.i].t*UMSC<=el)uApply(tr,tr.ev[tr.i++],0);
  uPoses(L,el);if(el>=total)break;await uFrame()}
 for(const tr of L)while(tr.i<tr.ev.length)uApply(tr,tr.ev[tr.i++],0);uPoses(L,1e9)}
// lean / pose: melee attackers step about 60 px toward their target; ranged stay in place
function uPoses(L,el){const off=new Map();for(const u of U){u.pose=null}
 for(const tr of L){const m=tr.meta;if(!m||el>tr.end)continue;const k=Math.min(1,el/180)*Math.min(1,Math.max(0,(tr.end-el)/220));
  const lean=(u,t,sk)=>{if(!u||!t||u===t||sk.type==='proj'||sk.sup)return;const dx=t.hx-u.hx,dy=t.hy0-u.hy0,d=Math.hypot(dx,dy)||1;const o=off.get(u)||[0,0];off.set(u,[o[0]+dx/d*60*k,o[1]+dy/d*60*k])};
  if(m.kind==='clash'){m.a.pose=poseFor(m.a,m.ska);m.e.pose=poseFor(m.e,m.ske);lean(m.a,m.e,m.ska);lean(m.e,m.a,m.ske)}
  else if(m.u){m.u.pose=poseFor(m.u,m.sk);if(m.kind==='one')lean(m.u,m.t,m.sk)}}
 for(const u of U){if(u.hx==null)continue;const o=off.get(u)||[0,0];u.wx=u.hx+o[0];u.wy=u.hy0+o[1]}}
// Skill 3 spotlight: today's Focused presentation (zoom, approach, banners, coin by coin), replaying the batch numbers
async function uSpotlight(tr){const m=tr.meta;tr.i=0;let back=null,ox,oy;
 if(m.kind==='clash'){m.a.pose=poseFor(m.a,m.ska);m.e.pose=poseFor(m.e,m.ske);back=await approach(m.a,m.e)}
 else if(m.kind==='one'){m.u.pose=poseFor(m.u,m.sk);const t=m.t;ox=m.u.wx;oy=m.u.wy;
  if(m.melee&&t){camEvent(t.wx+(m.u.side==='ally'?-50:50),t.wy-75,1.5);STATMS+=280;await tweenW(m.u,t.wx+(m.u.side==='ally'?-100:100),t.wy+2,280)}
  else{const tg=t&&t!==m.u?t:null;camEvent(tg?(m.u.wx+tg.wx)/2:m.u.wx,(tg?(m.u.wy+tg.wy)/2:m.u.wy)-70,tg?1.2:1.4);await sleep(300)}}
 else if(m.u){m.u.pose=poseFor(m.u,m.sk);camEvent(420,320,1.35);await sleep(250)}
 const end=uTrackEnd(tr,1)+300;STATMS+=end;const t0=performance.now();
 while(true){const el=(performance.now()-t0)/Math.max(.02,SPEEDK);while(tr.i<tr.ev.length&&tr.ev[tr.i].t<=el)uApply(tr,tr.ev[tr.i++],1);if(el>=end)break;await uFrame()}
 while(tr.i<tr.ev.length)uApply(tr,tr.ev[tr.i++],1);
 if(back)await back();else{camRelease();if(m.kind==='one'&&m.melee){STATMS+=240;await tweenW(m.u,ox,oy,240)}}
 for(const u of U)u.pose=null;banners=[];clashNum=null;await sleep(150)}
// draw(): during the replay the HP / Resolve / statuses shown are the replayed ones, not the final ones
function uSwap(on){for(const u of U){if(u.dhp==null)continue;if(on){u._r=[u.hp,u.res,u.st];u.hp=u._r[0]>0?Math.max(1,Math.min(u.mhp,u.dhp)):Math.max(0,Math.min(u.mhp,u.dhp));u.res=Math.max(RMIN,Math.min(RMAX,u.dres));u.st=u.dst||u.st}
 else if(u._r){[u.hp,u.res,u.st]=u._r;delete u._r}}}
function uEndStats(){if(!USTATS.end){USTATS.end=performance.now();USTATS.ms1=STATMS}}
function uResetStats(){Object.assign(USTATS,{turns:0,taps:0,actions:0,t0:performance.now(),end:0,ms0:STATMS,ms1:0});BATCHLOG=[];MONT=null;UCHAIN=null;UTIP=null;UPV=null}
// ---- montage overlay (drawn after the sprites) ----
function uDrawMont(){const M=MONT;if(!M)return;
 if(!M.s3){const t=[M.nC?M.nC+' Clash'+(M.nC>1?'es':''):'',M.nA?M.nA+' Action'+(M.nA>1?'s':''):'',M.spot.length?M.spot.length+' Skill 3':''].filter(Boolean).join(' · ');
  c.save();c.font=`bold 24px ${FONT}`;const w=c.measureText(t).width+48,x=(84+W)/2;c.fillStyle='rgba(20,10,8,.9)';c.beginPath();c.roundRect(x-w/2,12,w,40,12);c.fill();c.strokeStyle='#c8963a';c.lineWidth=2.5;c.stroke();
  c.fillStyle='#ffd27a';c.textAlign='center';c.fillText(t,x,40);c.restore()}
 else{const m=M.s3.meta;c.save();c.font=`bold 20px ${FONT}`;c.fillStyle='#fff0a0';c.textAlign='center';c.lineWidth=5;c.strokeStyle='#120a08';const t='SKILL 3 · '+(m.kind==='clash'?m.ska.n:m.sk.n);c.strokeText(t,(84+W)/2,130);c.fillText(t,(84+W)/2,130);c.restore();return}
 for(const tr of M.tracks){const m=tr.meta;if(!m||!tr.bn||!tr.bn.length)continue;
  if(m.kind==='clash'){const a=headPos(m.a),e=headPos(m.e);c.save();c.strokeStyle='rgba(240,200,110,.85)';c.lineWidth=3;c.shadowColor='#f0c070';c.shadowBlur=8;c.beginPath();c.moveTo(a.x,a.y+30);c.lineTo(e.x,e.y+30);c.stroke();c.restore();
   const p=w2s(tr.px,tr.py);uPlate(p.x,p.y,tr)}
  else if(m.kind==='one'&&m.t&&m.t!==m.u){const a=headPos(m.u),e=headPos(m.t);arrow(a.x,a.y+20,e.x,e.y+20,'rgba(255,240,220,.55)',1,1,40);
   const b=tr.bn&&tr.bn[0];if(b&&b.power!=null)uPow(a.x,a.y-6,b.power,'#fff4e0',26)}}}
function uPow(x,y,v,col,sz){c.save();c.font=`bold ${sz}px ${FONT}`;c.textAlign='center';c.lineWidth=Math.max(4,sz/5);c.strokeStyle='#120a08';c.strokeText(v,x,y);c.fillStyle=col;c.fillText(v,x,y);c.restore()}
// compact clash plate (~150×44): two power numbers + coin pips
function uPlate(x,y,tr){const B=tr.bn||[];const L=B.find(b=>b.side==='L'),Rr=B.find(b=>b.side==='R');if(!L&&!Rr)return;const w=150,h=44;
 c.save();c.fillStyle='rgba(18,10,8,.88)';c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,10);c.fill();c.strokeStyle='#c8963a';c.lineWidth=2;c.stroke();
 const pa=L?L.power:null,pb=Rr?Rr.power:null;const win=pa==null||pb==null||pa===pb?0:pa>pb?1:2;
 if(pa!=null)uPow(x-44,y+11,pa,win===1?'#ffe070':win?'#a09080':'#fff',28);if(pb!=null)uPow(x+44,y+11,pb,win===2?'#ffe070':win?'#a09080':'#fff',28);
 c.font=`bold 14px ${FONT}`;c.fillStyle='#ff9a50';c.textAlign='center';c.fillText('VS',x,y+5);
 const pip=(b,cx)=>{if(!b)return;const n=b.coins.length,sz=10;for(let i=0;i<n;i++){const cn=b.coins[i];const im=cn.st==='broken'?IMG.cB:cn.st==='cracked'?IMG.uC:cn.face==='T'?IMG.cT:(cn.unb?IMG.uH:IMG.cH);c.globalAlpha=cn.st==='ok'&&!cn.face?.55:1;c.drawImage(im,cx-n*(sz+2)/2+i*(sz+2),y+h/2+2,sz,sz)}c.globalAlpha=1};
 pip(L,x-44);pip(Rr,x+44);c.restore()}
// ---- plan phase: Dashboard Chain (orb + chain), live yellow arrows, skill tooltip ----
function uOrb(){const d=DASH[0];return d?{x:d.x-108,y:(OPTY[0]+OPTY[1])/2}:{x:200,y:526}}
function uCardPos(col){const sl=col.sl;if(!sl)return null;if(sl.def)return {x:col.x,y:OPTY[0]};if(sl.ci<0)return null;return {x:col.x,y:OPTY[sl.ci]}}
function uDrawPlan(){if(phase!=='plan'||ENC!=='unfocused')return;const o=uOrb();
 // orb
 c.save();const g=c.createRadialGradient(o.x-6,o.y-8,4,o.x,o.y,34);g.addColorStop(0,'#fff0c0');g.addColorStop(.45,'#ff9a3a');g.addColorStop(1,'#8a2a0c');c.shadowColor='#ff9a3a';c.shadowBlur=24+6*Math.sin(TNOW*4);
 c.fillStyle=g;c.beginPath();c.arc(o.x,o.y,30,0,7);c.fill();c.shadowBlur=0;c.lineWidth=4;c.strokeStyle='#2a1208';c.stroke();
 c.strokeStyle='#c8963a';c.lineWidth=3;c.beginPath();for(let i=0;i<12;i++){const a=i/12*6.283+TNOW*.6;c.moveTo(o.x+Math.cos(a)*34,o.y+Math.sin(a)*34);c.lineTo(o.x+Math.cos(a)*42,o.y+Math.sin(a)*42)}c.stroke();c.restore();
 // chain through the linked cards, left to right
 let px=o.x,py=o.y;for(const col of DASH){const p=uCardPos(col);if(!p)continue;chain(px,py,p.x-30,p.y,'#ff9a3a');px=p.x+30;py=p.y}
 if(UCHAIN&&UCHAIN.drag)chain(px,py,ptr.x,ptr.y,'#ffc070');
 c.fillStyle='rgba(240,228,200,.75)';c.font=`bold 12px ${FONT}`;c.textAlign='center';c.fillText('CHAIN',o.x,o.y+56)}
function uDrawArrows(){if(phase!=='plan'||ENC!=='unfocused')return;const L=uPreview();
 for(const o of L){const sl=o.sl;if(sl.ci<0||sl.def||sl.u.hp<=0)continue;const p=slotPos(sl);const lift=50+(allySlots().indexOf(sl)%6)*22;
  if(o.es&&o.es.u.hp>0){const tp=slotPos(o.es);const ex=tp.x-6,ey=tp.y-28;arrow(p.x,p.y-22,ex,ey,'#ffd84a',0,0,lift);
   const L2=o.pair?Object.assign({},clashLabel(sl,o.k,o.es)):{t:'Attack',col:'#f4ead6'};if(o.pair)L2.t='Clash '+L2.t;const mx=(p.x+ex)/2,my=Math.min(p.y,ey)-lift*.5-6;
   c.font=`bold 15px ${FONT}`;const w=c.measureText(L2.t).width+16;c.fillStyle='rgba(10,6,4,.85)';c.beginPath();c.roundRect(mx-w/2,my-13,w,22,8);c.fill();c.strokeStyle=L2.col;c.lineWidth=2;c.stroke();c.fillStyle=L2.col;c.textAlign='center';c.fillText(L2.t,mx,my+4)}
  else if(o.ally){const tp=headPos(o.ally);arrow(p.x,p.y-22,tp.x,tp.y-26,'#ffd84a',0,1,lift)}
  else if(SK[o.k].tg==='random')for(const e of alive('enemy')){const tp=headPos(e);arrow(p.x,p.y-22,tp.x,tp.y-30,'#ffd84a',1,1)}
  else if(SK[o.k].tg==='allies')for(const a of alive('ally'))if(a!==sl.u){const tp=headPos(a);arrow(p.x,p.y-22,tp.x,tp.y-26,'#ffd84a',0,1)}}}
function uWrap(t,w){const out=[];let line='';for(const wd of t.split(' ')){const s=line?line+' '+wd:wd;if(c.measureText(s).width>w&&line){out.push(line);line=wd}else line=s}if(line)out.push(line);return out}
function uDrawTip(){if(phase!=='plan'||ENC!=='unfocused'||!UTIP)return;const k=UTIP.k,sk=SK[k];if(!sk)return;const x=96,y=66,w=420;
 c.save();c.font=`15px ${FONT}`;const lines=[];for(const d of sk.d.slice(0,3))lines.push(...uWrap(d,w-24));const h=78+lines.length*19;
 c.fillStyle='rgba(28,18,14,.95)';c.beginPath();c.roundRect(x,y,w,h,12);c.fill();c.strokeStyle='#ffd84a';c.lineWidth=2.5;c.stroke();
 c.drawImage(ICONSALL[k],x+10,y+10,48,48);c.fillStyle='#f4ead6';c.font=`bold 21px ${FONT}`;c.textAlign='left';c.fillText(sk.n,x+66,y+32);
 c.fillStyle='#c8b48c';c.font=`13px ${FONT}`;c.fillText((sk.def?'Defense · '+DEFN[sk.def]:sk.sup?'Support':'Tier '+sk.tier+' · '+TYPEN[sk.type])+' · '+ELEM[sk.el].name+(sk.nc?' · Base '+sk.B+' · Coin +'+sk.C:''),x+66,y+52);
 if(sk.nc)coinRow(x+66+sk.nc*8.5,y+68,sk,13);c.fillStyle='#e8dcc6';c.font=`15px ${FONT}`;lines.forEach((l,i)=>c.fillText(l,x+12,y+92+i*19));c.restore()}
// ---- input ----
function uCardAt(p){for(const col of DASH){const sl=col.sl;if(!sl||sl.panic||sl.u.hp<=0)continue;for(let i=0;i<2;i++){if(!sl.opts[i])continue;if(near(p,{x:col.x,y:OPTY[i]},38))return {sl,i,col}}}return null}
function uLink(sl,i){if(sl.def)sl.def=0;sl.ci=i;UTIP={k:sl.opts[i],t:TNOW}}
function uDown(p){const o=uOrb();const hit=uCardAt(p);
 if(near(p,o,48)){UCHAIN={drag:1,from:'orb'};return true}
 if(hit){UCHAIN={drag:1,from:'card',sl:hit.sl,i:hit.i,was:hit.sl.ci,def:hit.sl.def};uLink(hit.sl,hit.i);return true}return false}
function uMove(p){if(!UCHAIN||!UCHAIN.drag)return;const hit=uCardAt(p);if(hit&&!(hit.sl.ci===hit.i&&!hit.sl.def)){uLink(hit.sl,hit.i);UCHAIN.moved=1}}
function uUp(p,moved){const ch=UCHAIN;UCHAIN=null;if(!ch)return;
 // plain tap on a card: pick it, or cycle to the other card when it was already picked
 if(!moved&&ch.from==='card'&&ch.was===ch.i&&!ch.def){const j=1-ch.i;if(ch.sl.opts[j])uLink(ch.sl,j)}}
// ---- test hooks (window.__PW) ----
function uHooks(){const P=window.__PW;
 Object.defineProperty(P,'enc',{get:()=>ENC});
 P.autoTarget=()=>uDesc(phase==='plan'&&ENC==='unfocused'?(()=>{UPV=null;return uPreview()})():[]);
 Object.defineProperty(P,'batchLog',{get:()=>BATCHLOG});
 P.forceEnc=(id,mode)=>{FORCEENC=id?{id,mode}:null};
 Object.defineProperty(P,'stats',{get:()=>({turns:USTATS.turns||turn,taps:USTATS.taps,actions:USTATS.actions,wallMs:Math.round((USTATS.end||performance.now())-USTATS.t0),screenMs:Math.round((USTATS.end?USTATS.ms1:STATMS)-USTATS.ms0),turn,enc:ENC})});
 P.tapCard=(col,i)=>{const d=DASH[col];if(!d||!d.sl)return 0;UCHAIN={from:'card',sl:d.sl,i,was:d.sl.ci,def:d.sl.def};uLink(d.sl,i);uUp(null,0);return 1};
 Object.defineProperty(P,'dash',{get:()=>DASH.map(q=>({x:q.x,u:q.u.key,i:q.sl?q.sl.i:-1,ci:q.sl?q.sl.ci:-1,opts:q.sl?q.sl.opts:[]}))});
 P.orb=()=>uOrb();P.optY=OPTY;P.farmWaves=()=>FARM[0].tiers.concat(FARMT[0].tiers).map(t=>t.waves);
 P.encCheck=()=>['garrick','usher','m_bd','m_ps','m_wm','ossian'].every(k=>EDEF[k].boss||EDEF[k].miniBoss);
 P.encTable=()=>{const o={};for(const id in BTL)o[id]=[encForFoes(BTL[id].foes,BTL[id])];for(const t of FARM[0].tiers.concat(FARMT[0].tiers))o[t.id]=t.waves.map(w=>encForFoes(w,t));return o};
 P.mont=()=>MONT?(MONT.s3?'s3':'mont'):null}
