// ===== Patchwork Company · test battle v3 (clash, coins, sanity Resolve, deck, defense) =====
{
const W=1280,H=720,R=Math.min(2,window.devicePixelRatio||1);
const cv=document.getElementById('game');cv.width=W*R;cv.height=H*R;const MC=cv.getContext('2d');
// sleep: in Unfocused calc mode (CALC set, g3_unfocused.js) it resolves at once and records a frame; STATMS sums screen time (normal speed)
const sleep=ms=>{if(CALC)return calcSleep(ms);STATMS+=ms;return new Promise(r=>setTimeout(r,ms*SPEEDK))};
let SPEEDK=1,CALC=null,STATMS=0;
const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function offR(w,h,fn){return off(Math.ceil(w*R),Math.ceil(h*R),()=>{c.scale(R,R);fn()})}
const FONT="'Oswald','Arial Narrow',sans-serif";
// ---------------- status definitions ----------------
const ST={
 Burn:{d:1,kind:'trig',col:'#ff6a1a',tip:'At the end of the turn, take fixed damage equal to Potency, then Count −1.'},
 Bleed:{d:1,kind:'trig',col:'#c41e3a',tip:'Each time this unit strikes with an attack coin, take fixed damage equal to Potency, then Count −1.'},
 Fracture:{d:1,kind:'trig',col:'#a8743c',tip:'When hit by a coin, take fixed damage equal to Potency, then Count −1.'},
 Fragile:{d:1,kind:'turn',pct:1,col:'#e08a8a',tip:'Take Potency% more damage. Lasts for Count turns.'},
 Weakness:{d:1,kind:'turn',pct:1,col:'#8a6a9a',tip:'Deal Potency% less damage. Lasts for Count turns.'},
 Bind:{d:1,kind:'turn',col:'#9ad0e0',tip:'Speed −Potency when rolling Speed. Lasts for Count turns.'},
 Stun:{d:1,kind:'turn',col:'#f0c828',tip:'Cannot act this turn. Afterwards, immune to Stun for 1 turn.'},
 Dread:{d:1,kind:'trig',col:'#8a4ab0',tip:'When hit by a coin, lose Resolve equal to Potency, then Count −1. At −45 Resolve, take fixed damage equal to Potency instead.'},
 Strung:{d:1,kind:'trig',col:'#d8d8e8',tip:'Potency × 10% chance that this unit\'s next action is redirected to one of its own allies.'},
 Haste:{d:0,kind:'turn',col:'#8ccf8a',tip:'Speed +Potency when rolling Speed. Lasts for Count turns.'},
 Strength:{d:0,kind:'turn',pct:1,col:'#ff8a5a',tip:'Deal Potency% more damage. Lasts for Count turns.'},
 Protection:{d:0,kind:'turn',pct:1,col:'#e0b880',tip:'Take Potency% less damage. Lasts for Count turns.'},
 Shield:{d:0,kind:'turn',col:'#bfeaf6',tip:'Absorbs damage equal to Potency before HP. Disappears after Count turns.'},
 Regen:{d:0,kind:'turn',col:'#8ac8ff',tip:'At the start of the turn, recover HP equal to Potency. Lasts for Count turns.'},
 Poise:{d:0,kind:'trig',col:'#fff0a0',tip:'Each coin has Potency × 5% critical chance. A critical hit deals 50% more damage and uses 1 Count.'},
 Taunt:{d:0,kind:'turn',col:'#a8743c',tip:'Enemies must target this unit. Lasts for Count turns.'},
 Ward:{d:0,kind:'trig',col:'#f0d070',tip:'Block the next debuff that would be applied. Count = debuffs blocked.'},
 Inspired:{d:0,kind:'turn',col:'#f0d070',tip:'At the start of the turn, recover Resolve equal to Potency. Dread hits do not lower this unit\'s Resolve (Count still −1). Lasts for Count turns.'}};
// ---------------- skills ----------------
// B base power, C coin power, nc coins, unb unbreakable coin indexes (0-based) or 'all'
// hooks: use(s,t,x) before clash · hit1(s,t,x) first coin that hits (per target) · coin(s,t,x,i,heads) every coin that hits · win(s,t,x) clash win · kill(s,t,x) · after(s,x) · sup(s,t)
const T1=1,T2=2,T3=3;
const SK={
 volt_cleave:{ch:'bd',n:'Volt Cleave',tier:T1,type:'slash',el:'petir',B:4,C:3,nc:2,tg:'enemy',d:['[On Hit] Inflict Bind 1.','× [Clash Win] If the target is faster than this unit, inflict 1 more Bind.'],
  hit1(s,t){add(t,'Bind',1,1,s)},win(s,t){if(t.spd>s.spd)add(t,'Bind',1,0,s)}},
 shoulder_check:{ch:'bd',n:'Shoulder Check',tier:T1,type:'blunt',el:'tanah',B:3,C:3,nc:2,tg:'enemy',d:['[After Attack] Inflict 3 Fracture and +1 Fracture Count.','× [On Use] If this unit has Shield, Clash Power +2.'],
  use(s,t,x){if(pot(s,'Shield'))x.clashP+=2},aa(s,t){ainf(s,t,'Fracture',3,1)}},
 rampart_stance:{ch:'bd',n:'Rampart Stance',tier:T1,type:'blunt',el:'tanah',sup:1,tg:'ally',d:['Target ally gains Shield 10. This unit gains Taunt (1 turn).','× If the target ally is below 50% HP, they also gain Clash Power +2 this turn.'],
  sup(s,t){add(t,'Shield',10,1,s);add(s,'Taunt',1,1,s);if(t.hp<t.mhp*.5)t.clashB=(t.clashB||0)+2}},
 crimson_crescent:{ch:'bd',n:'Crimson Crescent',tier:T2,type:'slash',el:'api',B:3,C:4,nc:3,tg:'enemy',wt:2,d:['Atk Weight 2: also hits the enemy next to the target. [On Hit] Inflict Burn 2 (Count 2) on each target.','× [Heads] Each Heads coin that hits a target with Fracture inflicts Burn Count +1.','× [On Use] If this unit has Taunt, Coin Power +1.'],
  use(s,t,x){if(pot(s,'Taunt'))x.coinP+=1},hit1(s,t){add(t,'Burn',2,2,s)},coin(s,t,x,i,h){if(h&&pot(t,'Fracture')&&t.st.Burn)t.st.Burn.c++}},
 thunder_rush:{ch:'bd',n:'Thunder Rush',tier:T2,type:'slash',el:'petir',B:4,C:5,nc:3,tg:'enemy',d:['× [Clash Win] If the target has Bind, inflict Stun.','× [On Use] If this unit is faster than the target, Clash Power +2 and Coin 3 deals 20% more damage.'],
  use(s,t,x){if(s.spd>t.spd){x.clashP+=2;x.cb[2]=.2}},win(s,t){if(pot(t,'Bind'))add(t,'Stun',1,1,s)}},
 shieldwall:{ch:'bd',n:'Shieldwall',tier:T2,type:'blunt',el:'es',sup:1,tg:'allies',d:['All allies gain Shield 12. This unit gains Taunt (1 turn).','× Allies below 50% HP also gain Protection 15% (1 turn).','× If this unit\'s Resolve is Steady, Cracked coins of all allies deal full damage this turn.'],
  sup(s){const st=steady(s);for(const u of alive('ally')){add(u,'Shield',12,1,s);if(u.hp<u.mhp*.5)add(u,'Protection',15,1,s);if(st)u.fullCrack=1}add(s,'Taunt',1,1,s)}},
 unbreakable_gate:{ch:'bd',n:'Unbreakable Gate',tier:T3,type:'blunt',el:'cahaya',B:5,C:3,nc:4,unb:'all',tg:'enemy',d:['× [On Use] If the target has Fracture, consume it all: Coin Power +1 for every 4 Potency consumed (max +2).','[On Hit] Inflict Stun. Bosses & mini bosses: instead, cancel the boss\'s next unused skill slot this turn and inflict +2 Fracture Count (once per skill). All allies gain Protection 30% (2 turn).','[After Attack] Inflict 8 Fracture and +1 Fracture Count.','× [On Use] If an ally is below 25% HP, Clash Power +4 and this unit gains Taunt (2 turn).','× [On Kill] All allies gain Resolve +10.'],
  use(s,t,x){const f=t?pot(t,'Fracture'):0;if(f){delete t.st.Fracture;x.coinP+=Math.min(2,Math.floor(f/4));pop(t,'Fracture consumed','#a8743c',1)}if(alive('ally').some(u=>u.hp<u.mhp*.25)){x.clashP+=4;add(s,'Taunt',1,2,s)}},
  hit1(s,t,x){if(isBossLike(t)){if(!x.gate){x.gate=1;x.bc=2;bossCancel(t)}}else add(t,'Stun',1,1,s);if(!x.prot){x.prot=1;for(const u of alive('ally'))add(u,'Protection',30,2,s)}},aa(s,t,x){ainf(s,t,'Fracture',8,1+(isBossLike(t)?x.bc||0:0))},kill(s){for(const u of alive('ally'))gainRes(u,10)}},
 royal_snip:{ch:'ps',n:'Royal Snip',tier:T1,type:'slash',el:'cahaya',B:2,C:5,nc:2,tg:'enemy',d:['[On Hit] Inflict Fragile 10% (1 turn).','× [Heads] If the target has any buff, remove 1 buff (once per skill).'],
  hit1(s,t){add(t,'Fragile',10,1,s)},coin(s,t,x,i,h){if(h&&!x.snip){const b=buffs(t);if(b.length){delete t.st[b[0]];x.snip=1;pop(t,'-'+b[0],'#fff0a0',1)}}}},
 pie_to_the_face:{ch:'ps',n:'Pie to the Face',tier:T1,type:'blunt',el:'api',B:3,C:4,nc:2,tg:'enemy',d:['[On Hit] Inflict Weakness 15% (1 turn).','[After Attack] Inflict 3 Dread and +1 Dread Count.','× [Tails] Each Tails coin that hits makes the target lose 3 Resolve.'],
  hit1(s,t){add(t,'Weakness',15,1,s)},coin(s,t,x,i,h){if(!h)loseRes(t,3)},aa(s,t){ainf(s,t,'Dread',3,1)}},
 firecracker_card:{ch:'ps',n:'Firecracker Card',tier:T1,type:'proj',el:'api',B:3,C:3,nc:2,tg:'enemy',d:['[On Hit] Inflict Burn 1 (Count 2).','× [Coin 2] If this unit is faster than the target, inflict 1 more Burn.'],
  hit1(s,t){add(t,'Burn',1,2,s)},coin(s,t,x,i){if(i===1&&s.spd>t.spd)add(t,'Burn',1,0,s)}},
 punchline:{ch:'ps',n:'Punchline',tier:T2,type:'slash',el:'bayangan',B:3,C:5,nc:3,unb:[2],tg:'enemy',d:['× [On Use] Coin Power +1 for every 2 debuffs on the target (max +2).','[After Attack] Inflict 6 Dread and +1 Dread Count.','× [Coin 3] If the target was Shaken when this skill was used, inflict Strung 3 (1 action).'],
  use(s,t,x){if(!t)return;x.coinP+=Math.min(2,Math.floor(debuffs(t).length/2));x.shk=shaken(t)},coin(s,t,x,i){if(i===2&&x.shk)add(t,'Strung',3,1,s)},aa(s,t){ainf(s,t,'Dread',6,1)}},
 royal_decree:{ch:'ps',n:'Royal Decree',tier:T2,type:'blunt',el:'cahaya',sup:1,tg:'ally',d:['Target ally gains Inspired 8 and Strength 10% (2 turn).','× If the target ally is Shaken, their Heads chance +15% this turn.','× If the target ally is in Panic, end the Panic immediately.'],
  sup(s,t){add(t,'Inspired',8,2,s);add(t,'Strength',10,2,s);if(shaken(t))t.headsB=(t.headsB||0)+15;if(t.panic){t.panic=0;t.res=Math.max(t.res,-20);pop(t,'Calm','#fff0a0')}}},
 grand_volley:{ch:'ps',n:'Grand Volley',tier:T2,type:'proj',el:'api',B:3,C:4,nc:3,tg:'random',d:['Each coin picks a random enemy (no Clash) and inflicts Burn 1.','× [Heads] Coins that hit a target with Burn 3+ deal 20% more damage.','× If all 3 coins land Heads, inflict Fragile 15% (1 turn) on every enemy hit.'],
  coinB(s,t,x,i,h){return h&&pot(t,'Burn')>=3?.2:0},coin(s,t){add(t,'Burn',1,1,s)},after(s,x){if(x.heads.length===3&&x.heads.every(Boolean))for(const t of new Set(x.hitList))add(t,'Fragile',15,1,s)}},
 last_laugh:{ch:'ps',n:'Last Laugh',tier:T3,type:'slash',el:'angin',B:4,C:5,nc:4,unb:'all',tg:'enemy',d:['[On Hit] Remove all buffs from the target. All allies gain Inspired 10 (2 turn).','[After Attack] Inflict 8 Dread and +1 Dread Count.','× [On Use] Coin Power +1 for each buff on the target (max +2).','× [Coin 4] If the target is Shaken, it falls into Panic for 1 turn. Bosses & mini bosses: +2 Dread Count instead.','× [On Use] If any ally is in Panic, end it and restore 20 Resolve to that ally.'],
  use(s,t,x){x.coinP+=Math.min(2,t?buffs(t).length:0);for(const u of alive('ally'))if(u.panic){u.panic=0;gainRes(u,20);pop(u,'Calm','#fff0a0')}},
  hit1(s,t){buffs(t).forEach(k=>delete t.st[k]);for(const u of alive('ally'))add(u,'Inspired',10,2,s)},coin(s,t,x,i){if(i===3&&shaken(t)&&t.hp>0){if(isBossLike(t))x.bc=2;else doPanic(t)}},aa(s,t,x){ainf(s,t,'Dread',8,1+(x.bc||0))}},
 frost_wire:{ch:'wm',n:'Frost Wire',tier:T1,type:'slash',el:'es',B:4,C:3,nc:2,tg:'enemy',d:['[On Hit] Inflict Bind 1.','× [Coin 2] If this unit is faster than the target, inflict Bleed 1 (Count 2).'],
  hit1(s,t){add(t,'Bind',1,1,s)},coin(s,t,x,i){if(i===1&&s.spd>t.spd)add(t,'Bleed',1,2,s)}},
 whisper_dart:{ch:'wm',n:'Whisper Dart',tier:T1,type:'proj',el:'angin',B:3,C:3,nc:2,tg:'enemy',d:['[After Attack] Inflict 3 Dread and +1 Dread Count.','× [On Use] If the target has Dread, Coin Power +1.'],
  use(s,t,x){if(t&&pot(t,'Dread'))x.coinP+=1},aa(s,t){ainf(s,t,'Dread',3,1)}},
 mending_thread:{ch:'wm',n:'Mending Thread',tier:T1,type:'proj',el:'air',sup:1,tg:'ally',d:['Target ally gains Regen 4 (2 turn). Their Cracked coins are mended and become whole.','× If the target ally has Bleed or Burn, reduce its Count by 1.'],
  sup(s,t){add(t,'Regen',4,2,s);t.mended=1;['Bleed','Burn'].forEach(k=>{if(t.st[k]){t.st[k].c--;if(t.st[k].c<=0)delete t.st[k]}})}},
 garrote:{ch:'wm',n:'Garrote',tier:T2,type:'slash',el:'es',B:4,C:4,nc:3,unb:[0],tg:'enemy',d:['[On Hit] Inflict Bind 2 and Fragile 15% (2 turn).','× [Coin 3] If the target already had Bind before this skill, inflict Bleed 2 (Count 2).','× [On Use] If this unit is faster than the target, Clash Power +2.'],
  use(s,t,x){x.hadBind=pot(t,'Bind');if(s.spd>t.spd)x.clashP+=2},hit1(s,t){add(t,'Bind',2,2,s);add(t,'Fragile',15,2,s)},coin(s,t,x,i){if(i===2&&x.hadBind)add(t,'Bleed',2,2,s)}},
 severed_cue:{ch:'wm',n:'Severed Cue',tier:T2,type:'slash',el:'es',B:4,C:5,nc:3,tg:'enemy',sever:1,d:['× If this skill wins the first Clash round, every coin of the opponent breaks at once.','[After Attack] Inflict 6 Dread and +1 Dread Count.','× [On Hit] If the target has Strung, consume it, +1 Dread Count, and cancel the target\'s next action.'],
  hit1(s,t,x){if(pot(t,'Strung')){delete t.st.Strung;x.bc=1;if(t.slots&&t.slots.some(q=>!q.done)){t.cancel=1;pop(t,'Cancelled','#d8d8e8')}}},aa(s,t,x){ainf(s,t,'Dread',6,1+(x.bc||0))}},
 puppeteers_cue:{ch:'wm',n:"Puppeteer's Cue",tier:T2,type:'proj',el:'air',sup:1,tg:'ally',d:['Target ally gains Haste 2 and acts immediately after this unit.','× If the target ally has Bind, remove it.','× If the target ally\'s next skill wins a Clash, this unit gains Poise 2.'],
  sup(s,t){add(t,'Haste',2,1,s);delete t.st.Bind;t.cueBy=s;cueNext=t}},
 curtain_call:{ch:'wm',n:'Curtain Call',tier:T3,type:'proj',el:'bayangan',B:4,C:4,nc:4,unb:'all',tg:'enemy',wt:3,d:['Atk Weight 3: hits the target and up to 2 enemies next to it. [On Hit] Inflict Strung 7 (70% chance, 1 action) on each target. All allies gain Haste 2 (1 turn).','[After Attack] Inflict 8 Dread and +1 Dread Count on each target.','× [Heads] Coins that hit a Shaken target deal 15% more damage.','× If this unit is faster than every enemy, Strung always succeeds.','× Targets that reach −45 Resolve during this skill are Stunned. Bosses & mini bosses: +2 Dread Count instead.'],
  use(s,t,x){x.fast=alive('enemy').every(u=>s.spd>u.spd);for(const a of alive('ally'))add(a,'Haste',2,1,s)},hit1(s,t,x){add(t,'Strung',x.fast?10:7,1,s)},coinB(s,t,x,i,h){return h&&shaken(t)?.15:0},
  sink(s,t,x){if(isBossLike(t)){(x.bm=x.bm||new Set).add(t)}else add(t,'Stun',1,1,s)},aa(s,t,x){ainf(s,t,'Dread',8,1+(x.bm&&x.bm.has(t)?2:0))}},
 // defense skills
 bd_guard:{ch:'bd',n:'Iron Bulwark',tier:0,type:'blunt',el:'tanah',B:6,C:6,nc:1,tg:'self',def:'guard',d:['Defense · Guard. Clashes with the first enemy skill aimed at this unit this turn.','[Clash Win] The attack is blocked completely.','[Clash Lose] Gain Shield equal to this skill\'s final Clash Power before the attack lands.']},
 ps_counter:{ch:'ps',n:'Heckle Riposte',tier:0,type:'slash',el:'cahaya',B:4,C:7,nc:1,tg:'self',def:'counter',d:['Defense · Counter. Clashes with the first enemy skill aimed at this unit this turn.','[Clash Win] Strike the attacker back with this coin.','[On Hit] Inflict Weakness 10% (1 turn).'],
  hit1(s,t){add(t,'Weakness',10,1,s)}},
 wm_evade:{ch:'wm',n:'Slipknot Step',tier:0,type:'slash',el:'bayangan',B:4,C:9,nc:1,tg:'self',def:'evade',d:['Defense · Evade. Clashes with the first enemy skill aimed at this unit this turn.','[Clash Win] Dodge the attack completely and gain Poise 1 and Resolve +5.']},
 ashen_claw:{ch:'en',n:'Ashen Claw',tier:T1,type:'slash',el:'api',B:3,C:3,nc:2,tg:'enemy',d:['[On Hit] Inflict Burn 1 (Count 2).','× [Heads] If the target already has Burn, inflict 1 more Burn (once per skill).'],
  use(s,t,x){x.had=pot(t,'Burn')},hit1(s,t){add(t,'Burn',1,2,s)},coin(s,t,x,i,h){if(h&&x.had&&!x.once){x.once=1;add(t,'Burn',1,0,s)}}}};
const PASS={
 bd:{n:'The Hero Who Came',d:['Once per battle, when an ally drops below 25% HP, this unit intercepts the next enemy skill aimed at that ally, whatever the Speed, and Clashes with it. If this unit has Shield, all of its coins are Unbreakable for that Clash.','[Clash Win] When this unit wins that intercept Clash, inflict 3 Fracture and +1 Fracture Count on the opponent.','Once per turn, when this unit wins a Clash while it has Taunt, the ally with the lowest HP gains Shield 5 (1 turn).'],icon:'hero_who_came'},
 ps:{n:'Laughter Is Armor',d:['At the start of battle, all allies gain Resolve +10.','When every coin of this unit\'s skill lands Tails, this unit gains Resolve +8.','Once per turn, when this unit hits an enemy at −45 Resolve, all allies gain Resolve +5.'],icon:'laughter_is_armor'},
 wm:{n:'Threadseer',d:['On turn 1, this unit gains Speed +2.','While this unit is alive, allies see the exact Clash win chance on every gold arrow.','Once per turn, when Dread on an enemy deals damage or brings it to −45 Resolve, this unit gains Poise 2.'],icon:'threadseer'}};
// English display names for elements (internal keys stay Indonesian: api, air, angin, ...)
const ELN={api:'Fire',air:'Water',angin:'Wind',tanah:'Earth',petir:'Lightning',es:'Ice',cahaya:'Light',bayangan:'Shadow',netral:'Passive'};
for(const k in ELN)if(ELEM[k])ELEM[k].name=ELN[k];
const elName=k=>ELN[k]||(ELEM[k]&&ELEM[k].name)||k;
const CH={
 bd:{n:'Baldric',hp:90,hpB:66,hpG:3.0,defM:2,spd:[2,5],t1:['shoulder_check','rampart_stance','volt_cleave'],t2:['crimson_crescent','shieldwall','thunder_rush'],t3:'unbreakable_gate',def:'bd_guard',sub:'Knight of the Gate · Earth / Lightning / Fire'},
 ps:{n:'Patcheson',hp:72,hpB:54,hpG:2.4,defM:0,spd:[3,6],t1:['royal_snip','firecracker_card','pie_to_the_face'],t2:['royal_decree','grand_volley','punchline'],t3:'last_laugh',def:'ps_counter',sub:'The Jester King · Light / Shadow / Fire'},
 wm:{n:'Whisperwyn',hp:60,hpB:46,hpG:2.1,defM:-2,spd:[4,8],t1:['whisper_dart','mending_thread','frost_wire'],t2:['severed_cue','puppeteers_cue','garrote'],t3:'curtain_call',def:'wm_evade',sub:'The Puppeteer · Ice / Shadow / Water'}};
const LOAD={bd:{t1:'volt_cleave',t2:'thunder_rush'},ps:{t1:'pie_to_the_face',t2:'punchline'},wm:{t1:'frost_wire',t2:'garrote'}};
const TYPEN={slash:'Slash',blunt:'Blunt',proj:'Projectile'};
const DEFN={guard:'Guard',counter:'Counter',evade:'Evade'};
const RMIN=-45,RMAX=45;
// ---- levels (Limbus-style): Offense Level = unit level + skill modifier; Defense Level = unit level + modifier
const OFFT={0:-1,1:0,2:1,3:3};const LVMAX=40;// level cap: 40 now, +5 per later chapter up to 65
function skOff(sk){return sk.off!=null?sk.off:(sk.def?-1:OFFT[sk.tier]||0)}
function offLv(u,sk){return (u.lv||1)+skOff(sk)+pot(u,'OffUp')-pot(u,'OffDown')}
function defLv(u){return (u.lv||1)+(u.defM||0)+pot(u,'DefUp')-pot(u,'DefDown')}
function lvDmgMod(off,def){const d=off-def;return d/(Math.abs(d)+25)}
function hpAt(k,lv){const d=CH[k];return Math.round(d.hpB+d.hpG*lv)}
const EXPT=[0, 10, 12, 15, 20, 27, 40, 59, 86, 127, 174, 219, 276, 348, 439, 553, 697, 878, 1106, 1395, 1533, 1756, 2012, 2304, 2639, 2946, 3374, 3864, 4426, 5069, 4543, 4735, 4935, 5144, 5362, 5620, 5857, 6105, 6363, 6632, 6931, 7197, 7464, 7730, 7997, 6964, 7188, 7413, 7638, 7862, 7727, 7941, 8156, 8371, 8585, 8537, 8745, 8953, 9161, 9369, 9384, 9588, 9792, 9996, 10200];// EXP for Lv L -> L+1 (Limbus curve, fitted to its cumulative totals)
function expNeed(lv){return EXPT[lv]||EXPT[64]}
