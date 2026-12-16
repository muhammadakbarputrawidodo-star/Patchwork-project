// ================= IDENTITIES =================
// Each contractor wears one Identity: stats, a fixed deck (Skill 1 ×3, Skill 2 ×2, Skill 3 ×1), a Defense and a passive.
// Level is shared by every Identity of the same contractor.
ST.Charge.tip='Charge: stored power (max 10). It does not fade by itself; skills spend it. A unit with a Unique Charge converts every Charge it gains into that Unique Charge.';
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
function chargeSpend(u,k,n,x){const have=pot(u,k);const m=n==null?have:Math.min(n,have);if(m<=0)return 0;if(have-m>0)u.st[k].p=have-m;else delete u.st[k];if(m>=3&&u.st.Pledge&&x&&!x.pledge){x.pledge=1;x.coinP+=1;pop(u,'Pledge','#d8a0ff',1)}return m}
function keepGain(u,n){uniqGain(u,'Keepsake',n)}
function frac(t,n,s){if(t&&t.hp>0&&n>0)add(t,'Fracture',n,Math.max(1,n),s)}
function stealBuff(s,t,x){if(x.once)return 0;const b=buffs(t)[0];if(!b)return 0;x.once=1;const v=t.st[b];delete t.st[b];if(!(b==='Pledge'&&!isKeep(s)))s.st[b]={p:v.p,c:v.c};pop(s,'Stole '+b,'#c8a0ff',1);return 1}
function isBoss(t){const d=typeof EDEF!=='undefined'&&EDEF[t.kind];return !!(d&&(d.boss||d.lv>=12||t.mhp>=700))}
function seatFoe(s,t){if(!t||t.hp<=0)return;if(isBoss(t)){frac(t,3,s);pop(t,'Remain seated…','#c83a4a',1)}else{add(t,'Seated',1,1,s);pop(t,'SEATED','#c83a4a')}}
function keepAllies(ex){return alive('ally').filter(a=>isKeep(a)&&a!==ex)}
Object.assign(SK,{
 // ---- Keepsake Doorman Baldric ----
 gk_live_wire:{ch:'bd',n:'Live-Wire Gaff',tier:T1,type:'slash',el:'petir',B:3,C:4,nc:2,tg:'enemy',d:['[On Use] Spend 1 Charge: Coin Power +1.','× [On Use] If the target has 3+ Fracture, Clash Power +1.','[On Hit] Inflict Fracture 1.','× [Coin 2] Inflict Electroplate 1 (Count 1).'],
  use(s,t,x){if(chargeSpend(s,'Charge',1,x))x.coinP+=1;if(t&&pot(t,'Fracture')>=3)x.clashP+=1},hit1(s,t){frac(t,1,s)},coin(s,t,x,i){if(i===1)add(t,'Electroplate',1,1,s)}},
 gk_knuckle_dynamo:{ch:'bd',n:'Knuckle Dynamo',tier:T2,type:'blunt',el:'api',B:4,C:3,nc:3,unb:[1,2],tg:'enemy',d:['× [On Use] Spend 2 Charge: Clash Power +2.','× [On Use] Damage +5% for every Fracture on the target (max +20%).','[On Hit] Inflict Fracture 1.','× [Coin 3] If the target has Electroplate, inflict Fracture +2 more.'],
  use(s,t,x){if(pot(s,'Charge')>=2){chargeSpend(s,'Charge',2,x);x.clashP+=2}x.fb=t?Math.min(.2,.05*pot(t,'Fracture')):0},coinB(s,t,x){return x.fb||0},hit1(s,t){frac(t,1,s)},coin(s,t,x,i){if(i===2&&t.st.Electroplate)frac(t,2,s)}},
 gk_overcharged_gate:{ch:'bd',n:'Overcharged Gate',tier:T3,type:'blunt',el:'cahaya',B:5,C:4,nc:3,unb:[0],wt:3,tg:'enemy',d:['Atk Weight 3: hits the target and the 2 nearest foes.','× [On Use] Spend all Charge. Coin Power +1 for every 2 Charge spent (max +2). With 5+ Charge spent, Clash Power +3.','× [On Use] If the target has 6+ Fracture, Base Power +2.','[On Hit] Inflict Fracture 2 and Electroplate 1 (Count 1). All allies gain Protection 20% (1 turn).','× [Coin 3] If the target has 6+ Fracture, inflict Stun.','× [Clash Lose] Short circuit: this unit gains Fracture 2.','× [On Kill] All allies gain Resolve +10.'],
  use(s,t,x){const n=chargeSpend(s,'Charge',null,x);if(n){x.coinP+=Math.min(2,Math.floor(n/2));if(n>=5)x.clashP+=3;pop(s,'Overcharge '+n,'#ffe640')}if(t&&pot(t,'Fracture')>=6)x.baseP+=2},
  hit1(s,t,x){frac(t,2,s);add(t,'Electroplate',1,1,s);if(!x.prot){x.prot=1;for(const a of alive('ally'))add(a,'Protection',20,1,s)}},coin(s,t,x,i){if(i===2&&pot(t,'Fracture')>=6)add(t,'Stun',1,1,s)},
  lose(s){frac(s,2,s);pop(s,'Short circuit','#ffe640')},kill(s){for(const a of alive('ally'))gainRes(a,10)}},
 gk_brass_bulwark:{ch:'bd',n:'Brass Bulwark',tier:0,type:'blunt',el:'tanah',B:6,C:6,nc:1,tg:'self',def:'guard',d:['Defense · Guard. Clashes with the first enemy skill aimed at this unit this turn.','[On Use] If this unit has 3+ Charge, Clash Power +2.','[Clash Win] The attack is blocked completely. The attacker gains Electroplate 1 (Count 1).','[Clash Lose] Gain Shield equal to this skill\'s final Clash Power before the attack lands.'],
  use(s,t,x){if(pot(s,'Charge')>=3)x.clashP+=2},win(s,t){if(t)add(t,'Electroplate',1,1,s)}},
 // ---- Keepsake Usher Whisperwyn ----
 us_ticket_stub:{ch:'wm',n:'Ticket Stub',tier:T1,type:'slash',el:'bayangan',B:3,C:4,nc:2,tg:'enemy',d:['× [On Use] If the target has Fracture, Clash Power +1.','[On Hit] Inflict Fracture 1.','× [Coin 2] If this coin lands Heads, gain Spotlight +1.','× [Clash Win] Inflict Fracture +1 more.'],
  use(s,t,x){if(t&&pot(t,'Fracture'))x.clashP+=1},hit1(s,t){frac(t,1,s)},coin(s,t,x,i,h){if(i===1&&h)uniqGain(s,'Spotlight',1)},win(s,t){frac(t,1,s)}},
 us_house_lights:{ch:'wm',n:'House Lights',tier:T2,type:'proj',el:'cahaya',B:4,C:3,nc:2,unb:[0],tg:'enemy',d:['× [On Use] Gain Spotlight +1. If this unit has 3+ Spotlight, gain Strength 10% (this turn). If the target is Seated, Coin Power +2.','[On Hit] Inflict Fracture 2.','× [Clash Win] Inflict Fracture +1 more.'],
  use(s,t,x){uniqGain(s,'Spotlight',1);if(pot(s,'Spotlight')>=3)add(s,'Strength',10,1,s);if(t&&t.st.Seated)x.coinP+=2},hit1(s,t){frac(t,2,s)},win(s,t){frac(t,1,s)}},
 us_best_seat:{ch:'wm',n:'Best Seat in the House',tier:T3,type:'blunt',el:'tanah',B:5,C:4,nc:3,unb:[1],tg:'enemy',d:['× [On Use] Spend all Spotlight. Base Power +1 for each Spotlight spent.','× [On Use] If the target has 5+ Fracture, Coin Power +1.','[On Hit] Inflict Fracture equal to the Spotlight spent.','× [Coin 3] Deals +5% damage for every Fracture on the target (max +20%). If 3+ Spotlight was spent, or this skill was not Clashed, the target becomes Seated: it cannot act next turn. Bosses gain Fracture +3 instead.','× [On Kill] All allies gain Resolve +8.'],
  use(s,t,x){const n=chargeSpend(s,'Spotlight',null,x);x.sp=n;if(n){x.baseP+=n;pop(s,'House lights '+n,'#ffe8a0')}if(t&&pot(t,'Fracture')>=5)x.coinP+=1},hit1(s,t,x){frac(t,x.sp,s)},coinB(s,t,x,i){return i===2&&t?Math.min(.2,.05*pot(t,'Fracture')):0},coin(s,t,x,i){if(i===2&&(x.sp>=3||x.one))seatFoe(s,t)},kill(s){for(const a of alive('ally'))gainRes(a,8)}},
 us_remain_seated:{ch:'wm',n:'Please Remain Seated',tier:0,type:'slash',el:'bayangan',B:4,C:8,nc:1,tg:'self',def:'evade',d:['Defense · Evade. Clashes with the first enemy skill aimed at this unit this turn.','[On Use] If the attacker has 3+ Fracture, Clash Power +2.','[Clash Win] The attack misses completely. Gain Spotlight +1.'],
  use(s,t,x){if(t&&pot(t,'Fracture')>=3)x.clashP+=2},win(s){uniqGain(s,'Spotlight',1)}},
 // ---- Keepsake Broker Patcheson ----
 op_appraisal:{ch:'ps',n:'Appraisal',tier:T1,type:'proj',el:'air',B:3,C:3,nc:2,tg:'enemy',d:['× [On Use] If the target has a buff, Coin Power +1.','[On Hit] Inflict Fracture 1.','× [Heads] If the target has a buff, steal 1 buff (once per skill) and gain Keepsake +1.','× [Clash Win] The Keepsake ally with the least Charge gains Charge +1.'],
  use(s,t,x){if(t&&buffs(t).length)x.coinP+=1},hit1(s,t){frac(t,1,s)},coin(s,t,x,i,h){if(h&&stealBuff(s,t,x))keepGain(s,1)},win(s){const k=alive('ally').filter(isKeep).sort((a,b)=>chargeTot(a)-chargeTot(b))[0];if(k)chargeGain(k,1)}},
 op_bought_and_sold:{ch:'ps',n:'Bought and Sold',tier:T2,type:'blunt',el:'bayangan',B:2,C:3,nc:3,unb:[0,2],tg:'enemy',d:['× [On Use] Coin Power +1 for every 2 debuffs on the target (max +2).','[On Hit] Inflict Fracture 1 and Weakness 10% (1 turn).','× [Coin 3] If the target has 5+ Fracture, this coin deals +20% damage; spend 1 Keepsake: every other Keepsake ally gains Pledge 1 (2 turns) and Protection 10% (1 turn).','× [On Kill] Gain Keepsake +2.'],
  use(s,t,x){if(t)x.coinP+=Math.min(2,Math.floor(debuffs(t).length/2))},hit1(s,t){frac(t,1,s);add(t,'Weakness',10,1,s)},coinB(s,t,x,i){return i===2&&t&&pot(t,'Fracture')>=5?.2:0},
  coin(s,t,x,i){if(i===2&&pot(t,'Fracture')>=5&&chargeSpend(s,'Keepsake',1,x)){for(const a of keepAllies(s)){add(a,'Pledge',1,2,s);add(a,'Protection',10,1,s)}}},kill(s){keepGain(s,2)}},
 op_encore_of_strangers:{ch:'ps',n:'Encore of Strangers',tier:T3,type:'proj',el:'angin',B:3,C:2,nc:5,wt:3,tg:'enemy',d:['Atk Weight 3: hits the target and the 2 nearest foes.','× [On Use] Spend all Keepsake. Every ally heals 4 HP per Keepsake spent; every other Keepsake ally gains Charge +1, Pledge 1 (2 turns) and Strength 10% (1 turn). With 2+ Keepsake spent, Coin Power +1.','× [Heads] Inflict Fracture 1. If the target has 4+ Fracture, this coin deals +15% damage.','× [Coin 5] If the target has 6+ Fracture, the target falls into Panic for 1 turn.'],
  use(s,t,x){const n=chargeSpend(s,'Keepsake',null,x);if(!n)return;for(const a of alive('ally')){a.hp=Math.min(a.mhp,a.hp+4*n);pop(a,'+'+4*n,'#8affb0',1)}for(const a of keepAllies(s)){chargeGain(a,1);add(a,'Pledge',1,2,s);add(a,'Strength',10,1,s)}if(n>=2)x.coinP+=1;pop(s,'Encore! '+n+' Keepsake','#c8a0ff')},
  coinB(s,t,x,i,h){return h&&t&&pot(t,'Fracture')>=4?.15:0},coin(s,t,x,i,h){if(h)frac(t,1,s);if(i===4&&pot(t,'Fracture')>=6&&t.hp>0){t.panic=1;pop(t,'PANIC','#ff5050')}}},
 op_reserve_price:{ch:'ps',n:'Reserve Price',tier:0,type:'slash',el:'air',B:4,C:7,nc:1,tg:'self',def:'counter',d:['Defense · Counter. Clashes with the first enemy skill aimed at this unit this turn.','[On Use] If the attacker has a buff, Clash Power +2.','[Clash Win] Strike the attacker back with this coin, steal 1 buff from it and turn it into Keepsake +1.'],
  use(s,t,x){if(t&&buffs(t).length)x.clashP+=2},win(s,t,x){if(t&&stealBuff(s,t,x||{}))keepGain(s,1)}}});
Object.assign(PASS,{
 gk:{n:"Doorman's Duty",d:['At the start of every turn, gain Charge +1.'],icon:'doormans_duty'},
 us:{n:'House Lights Down',d:['While this unit has 3+ Spotlight, Keepsake allies gain Coin Power +1 against targets with 3+ Fracture.'],icon:'house_lights_down'},
 op:{n:'Pawned Laughter',d:['At the start of battle, every Keepsake ally gains Pledge 1 (2 turns).','At the start of every turn, the ally with the lowest HP heals 3 HP per Keepsake.'],icon:'pawned_laughter'}});
PASS.bd_base=PASS.bd;PASS.ps_base=PASS.ps;PASS.wm_base=PASS.wm;
// one skill per tier for the base identities: the pick that fits each kit best
const IDENT={
 bd_base:{ch:'bd',star:1,n:'Baldric',title:'Knight of the Gate',t1:'shoulder_check',t2:'shieldwall',t3:'unbreakable_gate',def:'bd_guard',pas:'bd_base',hpB:66,hpG:3.0,defM:2,spd:[2,5],el:'Tanah / Petir / Api',
  why:'Shoulder Check stacks Fracture for Unbreakable Gate to consume. Shieldwall hands out the Shield that makes The Hero Who Came Unbreakable.'},
 bd_gk:{ch:'bd',star:2,n:'Keepsake Doorman Baldric',title:'Keepsake Doorman',t1:'gk_live_wire',t2:'gk_knuckle_dynamo',t3:'gk_overcharged_gate',def:'gk_brass_bulwark',pas:'gk',hpB:70,hpG:3.1,defM:2,spd:[2,4],el:'Petir / Tanah',art:'bd_gk',
  why:'Costume and fighting style of Hook-Hand Garrick. Builds Charge to Bind and Stun.'},
 ps_base:{ch:'ps',star:1,n:'Patcheson',title:'The Jester King',t1:'pie_to_the_face',t2:'punchline',t3:'last_laugh',def:'ps_counter',pas:'ps_base',hpB:54,hpG:2.4,defM:0,spd:[3,6],el:'Cahaya / Bayangan / Api',
  why:'Pie to the Face spreads Weakness and Dread, Punchline turns 4 Dread into Strung, and Last Laugh turns 4 Dread into Panic.'},
 ps_op:{ch:'ps',star:3,n:'Keepsake Broker Patcheson',title:'Keepsake Broker',t1:'op_appraisal',t2:'op_bought_and_sold',t3:'op_encore_of_strangers',def:'op_reserve_price',pas:'op',hpB:52,hpG:2.3,defM:-1,spd:[3,6],el:'Air / Bayangan',art:'ps_op',
  why:'Costume and fighting style of Ossian Pawl. Steals buffs as Keepsake, then cashes them in as healing.'},
 wm_us:{ch:'wm',star:2,n:'Keepsake Usher Whisperwyn',title:'Keepsake Usher',t1:'us_ticket_stub',t2:'us_house_lights',t3:'us_best_seat',def:'us_remain_seated',pas:'us',hpB:48,hpG:2.2,defM:-1,spd:[4,7],art:'wm_us',
  why:'Costume and fighting style of The Usher. Puts foes in the Spotlight for the whole team, then sits one down.'},
 wm_base:{ch:'wm',star:1,n:'Whisperwyn',title:'The Puppeteer',t1:'whisper_dart',t2:'severed_cue',t3:'curtain_call',def:'wm_evade',pas:'wm_base',hpB:46,hpG:2.1,defM:-2,spd:[4,8],el:'Es / Bayangan / Air',
  why:'Whisper Dart piles on Dread for Threadseer, and Severed Cue cashes Strung in as more Dread and a cancelled action.'}};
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
function idFirstHit(s,t){if(s.side!=='ally'||t.side!=='enemy'||!t.st.Electroplate)return;const e=t.st.Electroplate;chargeGain(s,1);if(--e.c<=0)delete t.st.Electroplate}
function idUse(u,t,x){if(!u||u.side!=='ally'||!t||t.side!=='enemy'||!isKeep(u))return;const w=U.find(v=>v.key==='wm'&&v.hp>0);if(w&&eqId('wm')==='wm_us'&&pot(w,'Spotlight')>=3&&pot(t,'Fracture')>=3){x.coinP+=1}}
function artImg(id){const I=IDENT[id];return I&&I.art&&ARTIMG[I.art]&&ARTIMG[I.art].complete&&ARTIMG[I.art].naturalWidth?ARTIMG[I.art]:null}

