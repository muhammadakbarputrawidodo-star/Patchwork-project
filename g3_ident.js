// ================= IDENTITIES =================
// Each contractor wears one Identity: stats, a fixed deck (Skill 1 ×3, Skill 2 ×2, Skill 3 ×1), a Defense and a passive.
// Level is shared by every Identity of the same contractor.
ST.Charge.tipA='Charge: stored power (max 10). It does not fade by itself; skills spend it. A unit with a Unique Charge converts every Charge it gains into that Unique Charge.';
ST.Keepsake={d:0,mech:1,kind:'mech',col:'#c8a0ff',tip:'Keepsake (Unique Charge): Keepsake Broker Patcheson only, max 3. Counts as Charge. Charge this unit gains becomes Keepsake. At the start of every turn, the ally with the lowest HP heals 3 HP per Keepsake.'};
ST.Spotlight={d:0,mech:1,kind:'mech',col:'#ffe8a0',tip:'Spotlight (Unique Charge): Keepsake Usher Whisperwyn only, max 5. Counts as Charge. Charge this unit gains becomes Spotlight. Best Seat in the House spends it all.'};
ST.Electroplate={d:1,kind:'trig',col:'#f0d040',tip:'Electroplate: the first ally skill that hits this unit gives its user Charge +1, then Count −1.'};
ST.Pledge={d:0,kind:'turn',col:'#d8a0ff',tip:'Pledge: Keepsake Identities only. When this unit spends 3+ Charge or Unique Charge in one skill, Coin Power +1. Lasts for Count turns.'};
const KEEPIDS=['bd_gk','ps_op','wm_us'];
function isKeep(u){return u&&u.side==='ally'&&KEEPIDS.includes(eqId(u.key))}
function uniqK(u){if(!u||u.side!=='ally')return null;const id=eqId(u.key);return id==='wm_us'?'Spotlight':id==='ps_op'?'Keepsake':null}
const UMAX={Charge:10,Spotlight:5,Keepsake:3};
function chargeTot(u){return pot(u,'Charge')+pot(u,'Spotlight')+pot(u,'Keepsake')}
function chargeGain(u,n){if(!u||u.hp<=0||n<=0)return;const k=uniqK(u)||'Charge';const v=Math.min(UMAX[k],pot(u,k)+n);u.st[k]={p:v,c:1};pop(u,k+' '+v,ST[k].col,1)}
function uniqGain(u,k,n){if(!u||u.hp<=0||n<=0)return;const v=Math.min(UMAX[k],pot(u,k)+n);u.st[k]={p:v,c:1};pop(u,k+' '+v,ST[k].col,1)}
function chargeSpend(u,k,n,x){const have=pot(u,k);const m=n==null?have:Math.min(n,have);if(m<=0)return 0;if(have-m>0)u.st[k].p=have-m;else delete u.st[k];if(m>=3&&u.st.Pledge&&x&&!x.pledge){x.pledge=1;x.coinP+=1;pop(u,'Pledge','#d8a0ff',1)}
 if(m>=3&&isKeep(u)&&eqId(u.key)!=='ps_op'){const b=idUnit('ps_op');if(b&&b.opT!==turn){b.opT=turn;keepGain(b,1);lg('Pawned Laughter: '+u.n+' spent '+m+', the Broker books Keepsake +1.')}}return m}
function keepGain(u,n){uniqGain(u,'Keepsake',n)}
function frac(t,n,s){if(t&&t.hp>0&&n>0)add(t,'Fracture',n,1,s)}
function fcnt(t){return t&&t.st.Fracture?t.st.Fracture.c:0}
// the living ally wearing Identity id (or null)
function idUnit(id){const k=IDENT[id]&&IDENT[id].ch;const u=k&&U.find(v=>v.key===k&&v.side==='ally'&&v.hp>0);return u&&eqId(k)===id?u:null}
function stealBuff(s,t,x){if(x.once)return 0;const b=buffs(t)[0];if(!b)return 0;x.once=1;const v=t.st[b];delete t.st[b];if(!(b==='Pledge'&&!isKeep(s)))s.st[b]={p:v.p,c:v.c};pop(s,'Stole '+b,'#c8a0ff',1);return 1}
// boss rules: isBoss = the chapter boss only (EDEF boss:1, Ossian). isBossLike = boss or mini boss (EDEF miniBoss:1:
// Garrick, Usher, the Mirror Twins m_bd/m_ps/m_wm). Hard control (Stun/Seated/Panic) and the Resolve Heads-penalty cap (-25) use isBossLike.
function isBoss(t){const d=t&&t.side==='enemy'&&typeof EDEF!=='undefined'&&EDEF[t.kind];return !!(d&&d.boss)}
function isBossLike(t){const d=t&&t.side==='enemy'&&typeof EDEF!=='undefined'&&EDEF[t.kind];return !!(d&&(d.boss||d.miniBoss))}
// returns 1 when the target is a boss (the caller gives its +2 Count replacement instead)
function seatFoe(s,t){if(!t||t.hp<=0)return 0;if(isBossLike(t)){pop(t,'Remain seated…','#c83a4a',1);return 1}if(!t.seatImm&&!t.st.Seated){add(t,'Seated',1,1,s);pop(t,'SEATED','#c83a4a')}return 0}
function keepAllies(ex){return alive('ally').filter(a=>isKeep(a)&&a!==ex)}
Object.assign(SK,{
 // ---- Keepsake Doorman Baldric ----
 gk_live_wire:{ch:'bd',n:'Live-Wire Gaff',tier:T1,type:'slash',el:'petir',B:3,C:4,nc:2,tg:'enemy',d:['[On Use] Spend 1 Charge: Coin Power +1.','× [On Use] If the target has Fracture, Clash Power +1.','[After Attack] Inflict 3 Fracture and +1 Fracture Count.','× [Coin 2] Inflict Electroplate 1 (Count 1).'],
  use(s,t,x){if(chargeSpend(s,'Charge',1,x))x.coinP+=1;if(t&&pot(t,'Fracture'))x.clashP+=1},coin(s,t,x,i){if(i===1)add(t,'Electroplate',1,1,s)},aa(s,t){ainf(s,t,'Fracture',3,1)}},
 gk_knuckle_dynamo:{ch:'bd',n:'Knuckle Dynamo',tier:T2,type:'blunt',el:'api',B:4,C:3,nc:3,unb:[1,2],tg:'enemy',d:['× [On Use] Spend 2 Charge: Clash Power +2.','× [On Use] Damage +10% for each Fracture Count on the target (max +20%).','[After Attack] Inflict 6 Fracture and +1 Fracture Count.','× [Coin 3] If the target has Electroplate, +1 Fracture Count.'],
  use(s,t,x){if(pot(s,'Charge')>=2){chargeSpend(s,'Charge',2,x);x.clashP+=2}x.fb=t?Math.min(.2,.1*fcnt(t)):0;x.ep=t&&t.st.Electroplate?1:0},coinB(s,t,x){return x.fb||0},coin(s,t,x,i){if(i===2&&(x.ep||t.st.Electroplate))x.bc=1},aa(s,t,x){ainf(s,t,'Fracture',6,1+(x.bc||0))}},
 gk_overcharged_gate:{ch:'bd',n:'Overcharged Gate',tier:T3,type:'blunt',el:'cahaya',B:5,C:4,nc:3,unb:[0],wt:3,tg:'enemy',d:['Atk Weight 3: hits the target and the 2 nearest foes.','× [On Use] Spend all Charge. Coin Power +1 for every 2 Charge spent (max +2). With 5+ Charge spent, Clash Power +3.','× [On Use] If the target has 2+ Fracture Count, Base Power +2.','[On Hit] Inflict Electroplate 1 (Count 1). All allies gain Protection 20% (1 turn).','[After Attack] Inflict 8 Fracture and +1 Fracture Count on each target.','× [Coin 3] If the target had 2+ Fracture Count, inflict Stun. Bosses & mini bosses: +2 Fracture Count instead.','× [Clash Lose] Short circuit: this unit gains 3 Fracture.','× [On Kill] All allies gain Resolve +10.'],
  use(s,t,x){const n=chargeSpend(s,'Charge',null,x);if(n){x.coinP+=Math.min(2,Math.floor(n/2));if(n>=5)x.clashP+=3;pop(s,'Overcharge '+n,'#ffe640')}if(t&&fcnt(t)>=2)x.baseP+=2;x.f2=new Set();x.bm=new Set()},
  hit1(s,t,x){if(fcnt(t)>=2)(x.f2=x.f2||new Set()).add(t);add(t,'Electroplate',1,1,s);if(!x.prot){x.prot=1;for(const a of alive('ally'))add(a,'Protection',20,1,s)}},
  coin(s,t,x,i){if(i===2&&x.f2&&x.f2.has(t)){if(isBossLike(t))(x.bm=x.bm||new Set()).add(t);else add(t,'Stun',1,1,s)}},aa(s,t,x){ainf(s,t,'Fracture',8,1+(x.bm&&x.bm.has(t)?2:0))},
  lose(s){add(s,'Fracture',3,1,s);pop(s,'Short circuit','#ffe640')},kill(s){for(const a of alive('ally'))gainRes(a,10)}},
 gk_brass_bulwark:{ch:'bd',n:'Brass Bulwark',tier:0,type:'blunt',el:'tanah',B:6,C:6,nc:1,tg:'self',def:'guard',d:['Defense · Guard. Clashes with the first enemy skill aimed at this unit this turn.','[On Use] If this unit has 3+ Charge, Clash Power +2.','[Clash Win] The attack is blocked completely. The attacker gains Electroplate 1 (Count 1).','[Clash Lose] Gain Shield equal to this skill\'s final Clash Power before the attack lands.'],
  use(s,t,x){if(pot(s,'Charge')>=3)x.clashP+=2},win(s,t){if(t)add(t,'Electroplate',1,1,s)}},
 // ---- Keepsake Usher Whisperwyn ----
 us_ticket_stub:{ch:'wm',n:'Ticket Stub',tier:T1,type:'slash',el:'bayangan',B:3,C:4,nc:2,tg:'enemy',d:['× [On Use] If the target has Fracture, Clash Power +1.','[After Attack] Inflict 3 Fracture and +1 Fracture Count.','× [Coin 2] If this coin lands Heads, gain Spotlight +1.','× [Clash Win] +1 Fracture Count.'],
  use(s,t,x){if(t&&pot(t,'Fracture'))x.clashP+=1},coin(s,t,x,i,h){if(i===1&&h)uniqGain(s,'Spotlight',1)},win(s,t,x){if(x)x.bc=1},aa(s,t,x){ainf(s,t,'Fracture',3,1+(x.bc||0))}},
 us_house_lights:{ch:'wm',n:'House Lights',tier:T2,type:'proj',el:'cahaya',B:4,C:3,nc:2,unb:[0],tg:'enemy',d:['× [On Use] Gain Spotlight +1. If this unit has 3+ Spotlight, gain Strength 10% (this turn). If the target is Seated, Coin Power +2.','[After Attack] Inflict 6 Fracture and +1 Fracture Count.','× [Clash Win] +1 Fracture Count.'],
  use(s,t,x){uniqGain(s,'Spotlight',1);if(pot(s,'Spotlight')>=3)add(s,'Strength',10,1,s);if(t&&t.st.Seated)x.coinP+=2},win(s,t,x){if(x)x.bc=1},aa(s,t,x){ainf(s,t,'Fracture',6,1+(x.bc||0))}},
 us_best_seat:{ch:'wm',n:'Best Seat in the House',tier:T3,type:'blunt',el:'tanah',B:5,C:4,nc:3,unb:[1],tg:'enemy',d:['× [On Use] Spend all Spotlight. Base Power +1 for each Spotlight spent.','× [On Use] If the target has 2+ Fracture Count, Coin Power +1.','[After Attack] Inflict 8 Fracture and +1 Fracture Count; +1 more Count if 3+ Spotlight was spent.','× [Coin 3] Deals +10% damage for each Fracture Count on the target (max +20%). If 3+ Spotlight was spent, or this skill was not Clashed, the target becomes Seated: it cannot act next turn. Bosses & mini bosses: +2 Fracture Count instead.','× [On Kill] All allies gain Resolve +8.'],
  use(s,t,x){const n=chargeSpend(s,'Spotlight',null,x);x.sp=n;if(n){x.baseP+=n;pop(s,'House lights '+n,'#ffe8a0')}if(t&&fcnt(t)>=2)x.coinP+=1},coinB(s,t,x,i){return i===2&&t?Math.min(.2,.1*fcnt(t)):0},
  coin(s,t,x,i){if(i===2&&(x.sp>=3||x.one)&&seatFoe(s,t))x.bc=2},aa(s,t,x){ainf(s,t,'Fracture',8,1+(x.sp>=3?1:0)+(x.bc||0))},kill(s){for(const a of alive('ally'))gainRes(a,8)}},
 us_remain_seated:{ch:'wm',n:'Please Remain Seated',tier:0,type:'slash',el:'bayangan',B:4,C:8,nc:1,tg:'self',def:'evade',d:['Defense · Evade. Clashes with the first enemy skill aimed at this unit this turn.','[On Use] If the attacker has Fracture, Clash Power +2.','[Clash Win] The attack misses completely. Gain Spotlight +1.'],
  use(s,t,x){if(t&&pot(t,'Fracture'))x.clashP+=2},win(s){uniqGain(s,'Spotlight',1)}},
 // ---- Keepsake Broker Patcheson ----
 op_appraisal:{ch:'ps',n:'Appraisal',tier:T1,type:'proj',el:'air',B:3,C:3,nc:2,tg:'enemy',d:['× [On Use] If the target has a buff, Coin Power +1.','[After Attack] Inflict 3 Fracture and +1 Fracture Count.','× [Heads] If the target has a buff, steal 1 buff (once per skill) and gain Keepsake +1.','× [Clash Win] The Keepsake ally with the least Charge gains Charge +1.'],
  use(s,t,x){if(t&&buffs(t).length)x.coinP+=1},coin(s,t,x,i,h){if(h&&stealBuff(s,t,x))keepGain(s,1)},win(s){const k=alive('ally').filter(isKeep).sort((a,b)=>chargeTot(a)-chargeTot(b))[0];if(k)chargeGain(k,1)},aa(s,t){ainf(s,t,'Fracture',3,1)}},
 op_bought_and_sold:{ch:'ps',n:'Bought and Sold',tier:T2,type:'blunt',el:'bayangan',B:2,C:3,nc:3,unb:[0,2],tg:'enemy',d:['× [On Use] Coin Power +1 for every 2 debuffs on the target (max +2).','[On Hit] Inflict Weakness 10% (1 turn).','[After Attack] Inflict 6 Fracture and +1 Fracture Count.','× [Coin 3] If the target had 6+ Fracture when this skill was used, this coin deals +20% damage; spend 1 Keepsake: every other Keepsake ally gains Pledge 1 (2 turns) and Protection 10% (1 turn).','× [On Kill] Gain Keepsake +2.'],
  use(s,t,x){if(t){x.coinP+=Math.min(2,Math.floor(debuffs(t).length/2));x.f6=pot(t,'Fracture')>=6}},hit1(s,t){add(t,'Weakness',10,1,s)},coinB(s,t,x,i){return i===2&&x.f6?.2:0},
  coin(s,t,x,i){if(i===2&&x.f6&&chargeSpend(s,'Keepsake',1,x)){for(const a of keepAllies(s)){add(a,'Pledge',1,2,s);add(a,'Protection',10,1,s)}}},aa(s,t){ainf(s,t,'Fracture',6,1)},kill(s){keepGain(s,2)}},
 op_encore_of_strangers:{ch:'ps',n:'Encore of Strangers',tier:T3,type:'proj',el:'angin',B:3,C:2,nc:5,wt:3,tg:'enemy',d:['Atk Weight 3: hits the target and the 2 nearest foes.','× [On Use] Spend all Keepsake. Every ally heals 4 HP per Keepsake spent; every other Keepsake ally gains Charge +1, Pledge 1 (2 turns) and Strength 10% (1 turn). With 2+ Keepsake spent, Coin Power +1.','[After Attack] Inflict 8 Fracture and +1 Fracture Count on each target.','× [Heads] If the target had Fracture when this skill was used, this coin deals +15% damage.','× [Coin 5] If the target had 2+ Fracture Count, it falls into Panic for 1 turn. Bosses & mini bosses: +2 Fracture Count instead.'],
  use(s,t,x){x.hf=new Map();if(t)x.hf.set(t,fcnt(t));const n=chargeSpend(s,'Keepsake',null,x);if(!n)return;for(const a of alive('ally')){a.hp=Math.min(a.mhp,a.hp+4*n);pop(a,'+'+4*n,'#8affb0',1)}for(const a of keepAllies(s)){chargeGain(a,1);add(a,'Pledge',1,2,s);add(a,'Strength',10,1,s)}if(n>=2)x.coinP+=1;pop(s,'Encore! '+n+' Keepsake','#c8a0ff')},
  hit1(s,t,x){x.hf=x.hf||new Map();if(!x.hf.has(t))x.hf.set(t,fcnt(t))},coinB(s,t,x,i,h){return h&&x.hf&&x.hf.get(t)?.15:0},
  coin(s,t,x,i){if(i===4&&x.hf&&x.hf.get(t)>=2&&t.hp>0){if(isBossLike(t))(x.bm=x.bm||new Set()).add(t);else doPanic(t)}},aa(s,t,x){ainf(s,t,'Fracture',8,1+(x.bm&&x.bm.has(t)?2:0))}},
 op_reserve_price:{ch:'ps',n:'Reserve Price',tier:0,type:'slash',el:'air',B:4,C:7,nc:1,tg:'self',def:'counter',d:['Defense · Counter. Clashes with the first enemy skill aimed at this unit this turn.','[On Use] If the attacker has a buff, Clash Power +2.','[Clash Win] Strike the attacker back with this coin, steal 1 buff from it and turn it into Keepsake +1.'],
  use(s,t,x){if(t&&buffs(t).length)x.clashP+=2},win(s,t,x){if(t&&stealBuff(s,t,x||{}))keepGain(s,1)}}});
Object.assign(PASS,{
 gk:{n:"Doorman's Duty",d:['At the start of every turn, gain Charge +1.','When an ally gains Charge from Electroplate, that ally also gains Shield 4 (1 turn).','At the end of the turn, every enemy that has both Electroplate and Fracture gains +1 Fracture Count.'],icon:'doormans_duty'},
 us:{n:'House Lights Down',d:['While this unit has 3+ Spotlight, Keepsake allies gain Coin Power +1 against targets with Fracture (it counts toward that skill\'s +2 limit).','Once per turn, when an enemy\'s Fracture reaches 2+ Count, this unit gains Spotlight +1.','Once per battle for each ally, when that ally drops below 50% HP, they gain Shield 8 (1 turn).'],icon:'house_lights_down'},
 op:{n:'Pawned Laughter',d:['At the start of battle, every Keepsake ally gains Pledge 1 (2 turns). When Fracture on an enemy deals damage, that enemy loses 1 Resolve.','At the start of every turn, the ally with the lowest HP heals 3 HP per Keepsake.','Once per turn, when another Keepsake ally spends 3+ Charge or Unique Charge in one skill, this unit gains Keepsake +1.'],icon:'pawned_laughter'}});
PASS.bd_base=PASS.bd;PASS.ps_base=PASS.ps;PASS.wm_base=PASS.wm;
// one skill per tier for the base identities: the pick that fits each kit best
const IDENT={
 bd_base:{ch:'bd',star:1,n:'Baldric',title:'Knight of the Gate',t1:'shoulder_check',t2:'shieldwall',t3:'unbreakable_gate',def:'bd_guard',pas:'bd_base',hpB:66,hpG:3.0,defM:2,spd:[2,5],el:'Earth / Lightning / Fire',
  why:'Shoulder Check stacks Fracture for Unbreakable Gate to consume. Shieldwall hands out the Shield that makes The Hero Who Came Unbreakable.'},
 bd_gk:{ch:'bd',star:2,n:'Keepsake Doorman Baldric',title:'Keepsake Doorman',t1:'gk_live_wire',t2:'gk_knuckle_dynamo',t3:'gk_overcharged_gate',def:'gk_brass_bulwark',pas:'gk',hpB:70,hpG:3.1,defM:2,spd:[2,4],el:'Lightning / Earth',art:'bd_gk',
  why:'Costume and fighting style of Hook-Hand Garrick. Builds Charge and Electroplate to keep Fracture Count stacked for Overcharged Gate.'},
 ps_base:{ch:'ps',star:1,n:'Patcheson',title:'The Jester King',t1:'pie_to_the_face',t2:'punchline',t3:'last_laugh',def:'ps_counter',pas:'ps_base',hpB:54,hpG:2.4,defM:0,spd:[3,6],el:'Light / Shadow / Fire',
  why:'Pie to the Face and Punchline sink Resolve with Dread. A Shaken target is Strung by Punchline and panicked by Last Laugh.'},
 ps_op:{ch:'ps',star:3,n:'Keepsake Broker Patcheson',title:'Keepsake Broker',t1:'op_appraisal',t2:'op_bought_and_sold',t3:'op_encore_of_strangers',def:'op_reserve_price',pas:'op',hpB:52,hpG:2.3,defM:-1,spd:[3,6],el:'Water / Shadow',art:'ps_op',
  why:'Costume and fighting style of Ossian Pawl. Steals buffs as Keepsake, then cashes them in as healing.'},
 wm_us:{ch:'wm',star:2,n:'Keepsake Usher Whisperwyn',title:'Keepsake Usher',t1:'us_ticket_stub',t2:'us_house_lights',t3:'us_best_seat',def:'us_remain_seated',pas:'us',hpB:48,hpG:2.2,defM:-1,spd:[4,7],art:'wm_us',
  why:'Costume and fighting style of The Usher. Puts foes in the Spotlight for the whole team, then sits one down.'},
 wm_base:{ch:'wm',star:1,n:'Whisperwyn',title:'The Puppeteer',t1:'whisper_dart',t2:'severed_cue',t3:'curtain_call',def:'wm_evade',pas:'wm_base',hpB:46,hpG:2.1,defM:-2,spd:[4,8],el:'Ice / Shadow / Water',
  why:'Whisper Dart piles on Dread for Threadseer, and Severed Cue cashes Strung in as more Dread Count and a cancelled action.'}};
for(const id in IDENT){const I=IDENT[id];I.el=[...new Set([I.t1,I.t2,I.t3,I.def].map(k=>ELEM[SK[k].el].name))].join(' / ')}
const IDLIST=Object.keys(IDENT);
const IDPOSE={bd_gk:{1:'gk_hook',2:'gk_dynamo',3:'gk_over',def:'gk_def'},ps_op:{1:'op_appraise',2:'op_sold',3:'op_encore',def:'op_def'},wm_us:{1:'us_ticket',2:'us_light',3:'us_seat',def:'us_def'}};
function eqId(k){return (SAVE.eq&&SAVE.eq[k])||k+'_base'}
function idOwned(id){return IDENT[id].star===1||(SAVE.ids||[]).includes(id)}
function curId(k){return IDENT[eqId(k)]}
function applyIdent(k){const I=curId(k),d=CH[k];Object.assign(d,{hpB:I.hpB,hpG:I.hpG,defM:I.defM,spd:I.spd,t3:I.t3,def:I.def});d.t1=[I.t1];d.t2=[I.t2];LOAD[k].t1=I.t1;LOAD[k].t2=I.t2;PASS[k]=PASS[I.pas];
 const id=eqId(k);if(IMG[k+'_base']===undefined){IMG[k+'_base']=IMG[k];IMG['por_'+k+'_base']=IMG['por_'+k]}
 if(id.endsWith('_base')){IMG[k]=IMG[k+'_base'];IMG['por_'+k]=IMG['por_'+k+'_base']}else{IMG[k]=IMG['spr_'+id];IMG['por_'+k]=IMG['por_'+id]}if(typeof CCROP!=='undefined')delete CCROP[k]}
function initIdent(){SAVE.ids=SAVE.ids||[];SAVE.eq=SAVE.eq||{};SAVE.pity2=SAVE.pity2||0;SAVE.pity3=SAVE.pity3||0;
 const S=.36,A=f=>spriteImg(f,420,300,200,280,S);
 IMG.spr_bd_gk=spriteImg(()=>battleBD_GK({charge:2}),260,240,130,220,S);IMG.spr_ps_op=spriteImg(()=>battlePS_OP({ticket:1}),260,240,130,220,S);IMG.spr_wm_us=spriteImg(()=>battleWM_US({}),260,240,130,220,S);
 for(const id in IDPOSE)for(const q in IDPOSE[id]){const p=IDPOSE[id][q];if(!IMG[p])IMG[p]=A(ATKX[p])}
 IMG.por_bd_gk=offR(110,110,()=>{c.translate(55,55+344*.5-10);c.scale(.5,.5);battleBD_GK({})});IMG.por_ps_op=offR(110,110,()=>{c.translate(55,55+344*.5-10);c.scale(.5,.5);battlePS_OP({})});IMG.por_wm_us=offR(110,110,()=>{c.translate(55,55+296*.5);c.scale(.5,.5);battleWM_US({beam:0})});
 for(const k of ['bd','ps','wm']){if(!idOwned(eqId(k)))SAVE.eq[k]=k+'_base';applyIdent(k)}}
function equipId(id){const I=IDENT[id];if(!idOwned(id))return;SAVE.eq[I.ch]=id;applyIdent(I.ch);saveGame()}
// passive hooks
function idUpkeep(){for(const u of alive('ally')){const id=eqId(u.key);
  if(id==='bd_gk')chargeGain(u,1);
  if(id==='ps_op'){const n=pot(u,'Keepsake');if(n){const low=alive('ally').sort((a,b)=>a.hp/a.mhp-b.hp/b.mhp)[0];if(low&&low.hp<low.mhp){const h=3*n;low.hp=Math.min(low.mhp,low.hp+h);pop(low,'+'+h,'#8affb0',1)}}}}}
function idStartBattle(){const op=eqId('ps')==='ps_op';if(op){for(const a of alive('ally'))add(a,'Pledge',1,2,a);pops=[];lg('Pawned Laughter: Keepsake allies gain Pledge 1.')}else{for(const a of alive('ally'))gainRes(a,10);pops=[];lg('Laughter Is Armor: all allies gain Resolve +10.')}}
function idFirstHit(s,t){if(s.side!=='ally'||t.side!=='enemy'||!t.st.Electroplate)return;const e=t.st.Electroplate;chargeGain(s,1);if(--e.c<=0)delete t.st.Electroplate;
 if(idUnit('bd_gk'))add(s,'Shield',4,1,s)}
function idUse(u,t,x){if(!u||u.side!=='ally'||!t||t.side!=='enemy'||!isKeep(u))return;const w=idUnit('wm_us');if(w&&pot(w,'Spotlight')>=3&&pot(t,'Fracture')&&x.coinP<2){x.coinP+=1}}
// Pawned Laughter 1: Fracture on an enemy dealt damage -> that enemy loses 1 Resolve (Broker alive)
function idFracHit(t){if(t.side==='enemy'&&t.hp>0&&idUnit('ps_op'))loseRes(t,1)}
// Usher passive 2: an enemy's Fracture reaches 2+ Count
function idFracCount(t,c0){if(t.side!=='enemy'||c0>=2||!t.st.Fracture||t.st.Fracture.c<2)return;const w=idUnit('wm_us');if(w&&w.usT!==turn){w.usT=turn;uniqGain(w,'Spotlight',1)}}
// Threadseer 3: Dread on an enemy dealt damage or sank it to -45
function idDreadHit(t){const w=idUnit('wm_base');if(w&&w.wmT!==turn){w.wmT=turn;add(w,'Poise',2,1,w)}}
// Laughter Is Armor 3: Patcheson hits an enemy at -45 Resolve
function idCoinHit(s,t){if(s.side!=='ally'||t.side!=='enemy'||t.res>RMIN||s.key!=='ps'||eqId('ps')!=='ps_base'||s.psT===turn)return;s.psT=turn;for(const a of alive('ally'))gainRes(a,5);lg('Laughter Is Armor: all allies gain Resolve +5.')}
// The Hero Who Came 3: Clash Win with Taunt
function idClashWin(u){if(u.side!=='ally'||u.key!=='bd'||eqId('bd')!=='bd_base'||!u.st.Taunt||u.bdT===turn)return;u.bdT=turn;const low=alive('ally').sort((a,b)=>a.hp/a.mhp-b.hp/b.mhp)[0];if(low)add(low,'Shield',5,1,u)}
// House Lights Down 3: an ally drops below 50% HP (once per battle each)
function idHurt(u){if(u.side!=='ally'||u.hp<=0||u.hp>=u.mhp*.5||u.usSh)return;if(!idUnit('wm_us'))return;u.usSh=1;add(u,'Shield',8,1,u);pop(u,'Mind your step','#ffe8a0',1)}
// Doorman's Duty 3: end of turn
function idEndTurn(){if(!idUnit('bd_gk'))return;for(const e of alive('enemy'))if(e.st.Electroplate&&e.st.Fracture)add(e,'Fracture',0,1,null)}
function artImg(id){const I=IDENT[id];return I&&I.art&&ARTIMG[I.art]&&ARTIMG[I.art].complete&&ARTIMG[I.art].naturalWidth?ARTIMG[I.art]:null}

