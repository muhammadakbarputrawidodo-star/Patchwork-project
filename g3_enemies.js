// ---------------- Chapter 1 enemies: skills, stats, sprites, battles ----------------
ST.Seated={d:1,kind:'turn',col:'#c83a4a',tip:'You were offered the best seat in the house. You can\'t seem to stand. Cannot act next turn.'};
// Mechanic counters shown as status chips (not buffs: they cannot be stolen or removed)
Object.assign(ST,{
 Charge:{d:0,mech:1,kind:'mech',col:'#ffe640',tip:'Loomtech battery. +1 at the start of every turn (max 3). Each Clash Garrick loses drains 1. At 3, his next turn is a telegraphed Overcharged Dynamo.'},
 Tendril:{d:0,mech:1,kind:'mech',col:'#4a8ab8',tip:'Each Tendril gives Undertow Final Power +2. Each Clash the Tidecaller loses severs one. Severed Tendrils regrow after 2 turns.'},
 Jar:{d:0,mech:1,kind:'mech',col:'#cfe0ff',tip:'Memory Jars. At the start of every turn Ossian heals 10 HP per Jar. Beat Appraisal in a Clash to shatter one Jar and deal 20 damage. In Phase 2 all Jars shatter.'},
 Encore:{d:0,mech:1,kind:'mech',col:'#ff7ad8',tip:'Encore of Strangers fires NEXT turn and hits every character. Make Ossian lose 2 Clashes this turn to cancel it.'},
 Soaked:{d:0,mech:1,kind:'mech',col:'#5ab0c8',tip:'Waterlogged: while below 50% HP, heals 3 HP at the start of every turn.'}});
const ESK={
 // ---- Quay Rats (fodder) ----
 e_pipe_down:{n:'Pipe Down',tier:T1,type:'blunt',el:'tanah',B:3,C:2,nc:1,tg:'enemy',d:['[On Hit] Inflict Fracture 1 (Count 2).','× [On Use] If another Quay Rat is alive, Clash Power +1.'],
  use(s,t,x){if(alive('enemy').some(v=>v!==s&&(v.kind==='rowdy'||v.kind==='brat')))x.clashP+=1},hit1(s,t){add(t,'Fracture',1,2,s)}},
 e_heavy_pipe:{n:'Heavy Pipe',tier:T2,type:'blunt',el:'tanah',B:4,C:6,nc:1,tg:'enemy',d:['A big swing: Power 4 to 10.','[On Hit] Inflict Fracture 2 (Count 2).'],
  hit1(s,t){add(t,'Fracture',2,2,s)}},
 e_nut_shot:{n:'Nut Shot',tier:T1,type:'proj',el:'angin',B:2,C:6,nc:1,tg:'enemy',aim:'fastest',d:['Always aims at the fastest character.','[On Hit] Inflict Bind 1.'],
  hit1(s,t){add(t,'Bind',1,1,s)}},
 e_pebble_spray:{n:'Pebble Spray',tier:T1,type:'proj',el:'angin',B:2,C:1,nc:3,tg:'enemy',d:['Three quick shots: Power 2 to 5.','× [Heads] If this unit is faster than the target, inflict Bind 1 (once per skill).'],
  coin(s,t,x,i,h){if(h&&s.spd>t.spd&&!x.once){x.once=1;add(t,'Bind',1,1,s)}}},
 // ---- Base Hollows (fodder) ----
 e_brackish:{n:'Brackish Spit',tier:T1,type:'proj',el:'air',B:3,C:3,nc:1,tg:'enemy',d:['[On Hit] Inflict Bleed 1 (Count 2).'],
  hit1(s,t){add(t,'Bleed',1,2,s)}},
 e_drag_down:{n:'Drag Down',tier:T1,type:'blunt',el:'air',B:2,C:1,nc:3,tg:'enemy',aim:'slowest',d:['Always aims at the slowest character.','× [Coin 3] If the target is slower than this unit, inflict Bind 1.'],
  coin(s,t,x,i){if(i===2&&t.spd<s.spd)add(t,'Bind',1,1,s)}},
 e_hush_claw:{n:'Hush Claw',tier:T1,type:'slash',el:'bayangan',B:2,C:1,nc:3,tg:'enemy',d:['[On Hit] Inflict Dread 1 (Count 2).','× [Heads] If the target already had Dread before this skill, inflict 1 more Dread (once per skill).'],
  use(s,t,x){x.had=t?pot(t,'Dread'):0},hit1(s,t){add(t,'Dread',1,2,s)},coin(s,t,x,i,h){if(h&&x.had&&!x.once){x.once=1;add(t,'Dread',1,0,s)}}},
 e_hush_lunge:{n:'Hush Lunge',tier:T2,type:'slash',el:'bayangan',B:2,C:6,nc:1,tg:'enemy',d:['[On Hit] Inflict Dread 2 (Count 2).'],
  hit1(s,t){add(t,'Dread',2,2,s)}},
 // ---- Garrick (mini-boss) ----
 e_live_wire:{n:'Live Wire Hook',off:3,tier:T1,type:'slash',el:'petir',B:2,C:7,nc:1,tg:'enemy',d:['[On Hit] Inflict Bind 1.','× [On Use] Final Power +1 for each Charge (max +3).'],
  use(s,t,x){x.baseP+=pot(s,'Charge')},hit1(s,t){add(t,'Bind',1,1,s)}},
 e_knuckle:{n:'Knuckle Dynamo',off:3,tier:T2,type:'blunt',el:'petir',B:4,C:4,nc:2,tg:'enemy',d:['× [Heads] Each Heads coin inflicts Bind +1.','× [Coin 2] If the target has Bind 2+, inflict Stun.'],
  coin(s,t,x,i,h){if(h)add(t,'Bind',1,1,s);if(i===1&&pot(t,'Bind')>=2)add(t,'Stun',1,1,s)}},
 e_overcharge:{n:'Overcharged Dynamo',off:4,tier:T3,type:'blunt',el:'petir',B:5,C:4,nc:2,tg:'enemy',wt:3,d:['Atk Weight 3: hits every character. Telegraphed one turn before (Charge 3). Uses up all Charge.','[On Hit] Inflict Bind 1.','× [Clash Lose] Garrick is Stunned.'],
  use(s){delete s.st.Charge},hit1(s,t){add(t,'Bind',1,1,s)},lose(s){add(s,'Stun',1,1,s);pop(s,'Short circuit!','#ffe640')}},
 // ---- Tidecaller (mini-boss) ----
 e_tendril:{n:'Tendril Lash',off:3,tier:T1,type:'slash',el:'air',B:2,C:1,nc:2,tg:'enemy',d:['[On Hit] Inflict Bleed 1 (Count 2).','× [On Use] Coin Power +2 for every 3 Bleed (Potency + Count) on the target (max +4).'],
  use(s,t,x){if(t&&t.st.Bleed)x.coinP+=Math.min(4,2*Math.floor((t.st.Bleed.p+t.st.Bleed.c)/3))},hit1(s,t){add(t,'Bleed',1,2,s)}},
 e_undertow:{n:'Undertow',off:4,tier:T2,type:'blunt',el:'air',B:4,C:5,nc:1,tg:'enemy',aim:'slowest',d:['Always aims at the slowest character.','[On Hit] Inflict Bind 2 and Bleed Count +1.','× [On Use] Final Power +2 for each Tendril (max +4).'],
  use(s,t,x){x.baseP+=2*pot(s,'Tendril')},hit1(s,t){add(t,'Bind',2,1,s);if(t.st.Bleed)t.st.Bleed.c++}},
 // ---- The Usher (mini-boss) ----
 e_ticket:{n:'Ticket Punch',off:4,tier:T1,type:'slash',el:'bayangan',B:2,C:7,nc:1,tg:'enemy',d:['[On Hit] Inflict Weakness 10% (1 turn).','× [On Use] If the target already has Weakness, Final Power +3.'],
  use(s,t,x){if(t&&t.st.Weakness)x.baseP+=3},hit1(s,t){add(t,'Weakness',10,1,s)}},
 e_take_seat:{n:'Take a Seat',off:4,tier:T2,type:'blunt',el:'bayangan',B:6,C:2,nc:1,tg:'enemy',d:['× If this skill was not Clashed, the target becomes Seated: it cannot act next turn.','× [Heads] Inflict Fragile 10% (1 turn).','× [On Use] If any character is already Seated, Clash Power +2.'],
  use(s,t,x){if(alive('ally').some(a=>a.st.Seated))x.clashP+=2},hit1(s,t,x){if(x.one)add(t,'Seated',1,1,s)},coin(s,t,x,i,h){if(h)add(t,'Fragile',10,1,s)}},
 // ---- Lining Dwellers ----
 e_mimic:{n:'Mimic',tier:T1,type:'blunt',el:'angin',B:2,C:1,nc:2,tg:'enemy',d:['Copies the type, element, Coin Power and coins of the last skill your team used, with Base −2 (minimum 1). No effects are copied.','× If nothing has been used yet: Base 2 · Coin +1 · 2 coins (Blunt, Angin).']},
 e_stampede:{n:'Stampede',tier:T2,type:'blunt',el:'angin',B:3,C:2,nc:2,tg:'enemy',wt:2,noclash:1,d:['Atk Weight 2: hits the target and the character next to it. Cannot be Clashed.','[On Hit] Inflict Bind 1.','× [On Use] If all 3 of the crowd are alive, Coin Power +1.'],
  use(s,t,x){if(alive('enemy').length>=3)x.coinP+=1},hit1(s,t){add(t,'Bind',1,1,s)}},
 e_glass_cleave:{n:'Glass Cleave',tier:T1,type:'slash',el:'tanah',B:3,C:4,nc:2,tg:'enemy',d:['[On Hit] Inflict Fracture 1 (Count 2).','× [On Use] If the target is the real Baldric, Clash Power −1.'],
  use(s,t,x){if(t&&t.key==='bd')x.clashP-=1},hit1(s,t){add(t,'Fracture',1,2,s)}},
 e_jokes:{n:"Joke's on You",tier:T1,type:'blunt',el:'bayangan',B:3,C:3,nc:2,tg:'enemy',d:['[On Hit] Inflict Weakness 10% (1 turn).','× [Tails] Each Tails coin makes the target lose 3 Resolve.'],
  hit1(s,t){add(t,'Weakness',10,1,s)},coin(s,t,x,i,h){if(!h)loseRes(t,3)}},
 e_silver_wire:{n:'Silver Wire',tier:T1,type:'slash',el:'es',B:2,C:5,nc:2,tg:'enemy',d:['[On Hit] Inflict Bind 1.','× [Coin 2] If this unit is faster than the target, inflict Bleed 1 (Count 2).'],
  hit1(s,t){add(t,'Bind',1,1,s)},coin(s,t,x,i){if(i===1&&s.spd>t.spd)add(t,'Bleed',1,2,s)}},
 // ---- Ossian Pawl (final boss) · Phase 1 ----
 e_appraisal:{n:'Appraisal',off:5,tier:T2,type:'proj',el:'air',B:5,C:5,nc:1,tg:'enemy',key:1,d:['His key skill: Power 5 to 10.','[Clash Win] The target loses 10 Resolve and gains Bleed 1 (Count 2).','× [Clash Lose] Shatter 1 Memory Jar and Ossian takes 20 damage.','× [Heads] Steal 1 buff from the target.'],
  win(s,t){loseRes(t,10);add(t,'Bleed',1,2,s)},lose(s){if(pot(s,'Jar')>0){s.st.Jar.p--;if(!s.st.Jar.p)delete s.st.Jar;pop(s,'Jar shattered!','#cfe0ff')}dmg(s,20,null,'#cfe0ff')},
  coin(s,t,x,i,h){if(h&&!x.once){const b=buffs(t)[0];if(b){x.once=1;const v=t.st[b];delete t.st[b];s.st[b]={p:v.p,c:v.c};pop(s,'Stole '+b,'#8ac8ff',1)}}}},
 e_haggle:{n:'Haggle',off:3,tier:T1,type:'proj',el:'air',B:2,C:1,nc:2,tg:'enemy',d:['[On Hit] Inflict Bleed 1 (Count 2).','× [Coin 2] Ossian heals 5 HP.'],
  hit1(s,t){add(t,'Bleed',1,2,s)},coin(s,t,x,i){if(i===1&&s.hp>0){s.hp=Math.min(s.mhp,s.hp+5);pop(s,'+5','#8affb0',1)}}},
 e_bought:{n:'Bought and Sold',off:4,tier:T2,type:'blunt',el:'air',B:5,C:2,nc:1,tg:'enemy',d:['[On Hit] The target loses 5 Resolve.','× [On Use] If the target\'s Resolve is 0 or lower, Coin Power +2.'],
  use(s,t,x){if(t&&t.res<=0)x.coinP+=2},hit1(s,t){loseRes(t,5)}},
 // ---- Phase 2 ----
 e_silk_rend:{n:'Silk Rend',off:5,tier:T2,type:'slash',el:'air',B:4,C:8,nc:1,tg:'enemy',d:['Phase 2. Power 4 to 12.','[On Hit] Inflict Bleed 2 (Count 2) and Fragile 10% (1 turn).'],
  hit1(s,t){add(t,'Bleed',2,2,s);add(t,'Fragile',10,1,s)}},
 e_final_offer:{n:'Final Offer',off:4,tier:T2,type:'proj',el:'air',B:4,C:4,nc:2,tg:'enemy',d:['Phase 2.','[On Hit] Inflict Bleed 1 (Count 2).','× [Coin 2] Ossian heals 10 HP.'],
  hit1(s,t){add(t,'Bleed',1,2,s)},coin(s,t,x,i){if(i===1&&s.hp>0){s.hp=Math.min(s.mhp,s.hp+10);pop(s,'+10','#8affb0',1)}}},
 e_encore:{n:'Encore of Strangers',off:5,tier:T3,type:'proj',el:'air',B:6,C:3,nc:3,tg:'enemy',wt:3,noclash:1,d:['Atk Weight 3: hits every character. Cannot be Clashed.','Telegraphed: announced one turn before. Make Ossian lose 2 Clashes on the warning turn to cancel it.','[On Hit] Inflict Dread 2 (Count 2) on each target.','× [Heads] Coins that hit a Shaken character deal 20% more damage.'],
  hit1(s,t){add(t,'Dread',2,2,s)},coinB(s,t,x,i,h){return h&&shaken(t)?.2:0}}};
Object.assign(SK,ESK);
// weakness tables: [type mult, element mult]
function WK(weakT,weakE,resT,resE){const w={type:{},el:{}};for(const k of weakT||[])w.type[k]=1.5;for(const k of weakE||[])w.el[k]=1.3;for(const k of resT||[])w.type[k]=.7;for(const k of resE||[])w.el[k]=.7;return w}
const F_=fn=>()=>{c.save();c.scale(-1,1);fn();c.restore()};
const IMGFN=k=>()=>{c.drawImage(k,-k.width/2,-640)};
const EDEF={
 rowdy:{n:'Quay Rat Rowdy',lv:1,hp:40,slots:2,spd:[1,3],heads:45,el:'tanah',threat:'Hum',kind:'Hooligan · The Quay Rats',wk:WK(['slash'],['air'],[],['tanah']),pat:['e_pipe_down','e_pipe_down','e_heavy_pipe'],sc:.42,hy:236,
  idle:F_(()=>npcRowdy({brow:-3})),atk:F_(()=>{c.save();c.rotate(.06);npcRowdy({atk:1,shout:1,brow:-4});c.restore();c.save();c.translate(190,-210);drawHitFx('tanah','blunt',.28,1,3);c.restore()}),ph:-344,
  lore:'Low Quay muscle with a scrapped Loomtech pipe. Low HP and slow, but every few swings comes a Heavy Pipe (Power 4 to 10). Brave in a pack.'},
 brat:{n:'Slingshot Brat (Pip)',lv:1,hp:32,slots:2,spd:[4,7],heads:45,el:'angin',threat:'Hum',kind:'Hooligan · The Quay Rats',wk:WK(['blunt'],['tanah'],[],['angin']),pat:['e_nut_shot','e_pebble_spray'],sc:.42,hy:196,
  idle:F_(()=>npcPip({grin:1})),atk:F_(()=>{npcPip({atk:1,shout:1,brow:-4});c.save();c.translate(260,-240);drawHitFx('angin','proj',.2,1,5);c.restore()}),ph:-280,
  lore:'A scrappy street kid with a nut-loaded slingshot. Low HP, high Speed: he shoots the fastest target first.'},
 garrick:{n:'Hook-Hand Garrick',lv:7,hp:300,slots:3,spd:[2,4],heads:50,el:'petir',threat:'Murmur',kind:'Hooligan · mini-boss',miniBoss:1,wk:WK(['blunt'],['tanah'],['slash'],['petir']),pat:['e_live_wire','e_knuckle'],extra:['e_overcharge'],sc:.44,hy:262,
  idle:F_(()=>npcGarrick({brow:-2})),atk:F_(()=>{c.save();c.rotate(.05);npcGarrick({atk:1,shout:1,brow:-4});c.restore();c.save();c.translate(230,-280);drawHitFx('petir','slash',.3,1.25,7);c.restore()}),ph:-390,
  lore:'Doorman of Keepsake & Co. with a sparking Loomtech hook. He builds Charge every turn; at 3 Charge he warns you, then hits everyone with an Overcharged Dynamo. Win Clashes against him to drain Charge, or win the Clash against the Dynamo to Stun him.'},
 drowned:{n:'Drowned Husk',lv:3,hp:50,slots:2,spd:[1,3],heads:45,el:'air',threat:'Hum',kind:'Base Hollow · stage 1',wk:WK(['slash'],['petir'],[],['api']),pat:['e_brackish','e_drag_down'],sc:.52,hy:222,
  idle:()=>drownedHusk(),atk:()=>ATTACK.air[0](),ph:-250,lore:'A citizen who drowned in grief. Her String knotted black. Waterlogged: below 50% HP she heals 3 HP every turn, so finish her quickly.'},
 shade:{n:'Shade Husk',lv:3,hp:42,slots:2,spd:[3,5],heads:45,el:'bayangan',threat:'Hum',kind:'Base Hollow · stage 1',wk:WK(['slash'],['cahaya'],[],['bayangan']),pat:['e_hush_claw','e_hush_lunge'],sc:.5,hy:228,
  idle:()=>{HATK=0;shadeHusk()},atk:()=>{HATK=1;lean(-.2,0,0,shadeHusk);HATK=0;clawMarks(-250,-250,SHD.wisp,3,170,-.7);c.save();c.translate(-300,-260);drawHitFx('bayangan','slash',.35,.9,9);c.restore()},ph:-260,
  lore:'Someone who sold their last memory. Fast, fragile, and every claw spreads Dread.'},
 tide:{n:'Tidecaller',lv:5,hp:260,slots:2,spd:[1,4],heads:50,el:'air',threat:'Murmur',kind:'Base Hollow · stage 2 · mini-boss',wk:WK(['slash'],['petir'],['blunt'],['air']),pat:['e_tendril','e_undertow'],sc:.5,hy:300,
  idle:()=>tidecaller(),atk:()=>ATTACK.air[1](),ph:-330,endAt:.25,
  lore:'Rose from the canal during Silent Hour and grabbed the van. Two Tendrils feed its Undertow; win Clashes against it to sever them (they regrow after 2 turns). Below 25% HP, Bobbin rams it back into the water.'},
 usher:{n:'The Usher',lv:9,hp:320,slots:2,miniBoss:1,spd:[2,5],heads:50,el:'bayangan',threat:'Murmur',kind:'Lining Dweller',wk:WK(['blunt'],['cahaya'],['proj'],['bayangan']),pat:['e_ticket','e_take_seat'],sc:.42,hy:246,
  idle:F_(()=>npcUsher({})),atk:F_(()=>{npcUsher({tilt:1});velvetSeat(250,-120,1.3,.25);c.save();c.translate(290,-110);drawHitFx('bayangan','blunt',.3,.9,11);c.restore()}),ph:-330,
  lore:'A porcelain theatre usher who offers the best seat in the house. Never sit.'},
 echo:{n:'The Echo Crowd',lv:10,hp:76,slots:2,spd:[3,5],heads:50,el:'angin',threat:'Murmur',kind:'Lining Dweller',wk:WK(['slash'],['tanah'],['blunt'],['angin']),pat:['e_mimic','e_mimic','e_stampede'],sc:.36,hy:210,
  idle:F_(()=>echoCrowd({})),atk:F_(()=>{echoCrowd({rush:1});c.save();c.translate(300,-160);drawHitFx('angin','blunt',.3,1.1,13);c.restore()}),ph:-300,
  lore:'A faceless crowd that copies your moves. Finish them fast.'},
 m_bd:{n:'Mirror Baldric',lv:11,hp:130,slots:1,spd:[2,5],heads:55,el:'tanah',threat:'Chorus',kind:'Lining Dweller · mini-boss',miniBoss:1,orig:'bd',wk:WK(['blunt'],[],[],[]),pat:['e_glass_cleave'],sc:.36,hy:200,mirror:1,
  idle:()=>IMGFN(mirrorOf(battleBD,1000,500))(),atk:()=>IMGFN(mirrorOf(P=>ATK.bd_slash(P),1000,500))(),ph:-344,lore:'Baldric, flipped and smiling. From turn 2 it copies the skill the real Baldric used last turn.'},
 m_ps:{n:'Mirror Patcheson',lv:11,hp:110,slots:1,spd:[3,6],heads:55,el:'bayangan',threat:'Chorus',kind:'Lining Dweller · mini-boss',miniBoss:1,orig:'ps',wk:WK(['blunt'],[],[],[]),pat:['e_jokes'],sc:.36,hy:200,mirror:1,
  idle:()=>IMGFN(mirrorOf(battlePS,1000,500))(),atk:()=>IMGFN(mirrorOf(P=>ATK.ps_blunt(P),1000,500))(),ph:-344,lore:'Patcheson, flipped and smiling forever. From turn 2 it copies the real Patcheson.'},
 m_wm:{n:'Mirror Whisperwyn',lv:11,hp:96,slots:1,spd:[4,8],heads:55,el:'es',threat:'Chorus',kind:'Lining Dweller · mini-boss',miniBoss:1,orig:'wm',wk:WK(['blunt'],[],[],[]),pat:['e_silver_wire'],sc:.36,hy:184,mirror:1,
  idle:()=>IMGFN(mirrorOf(battleWM,1000,500))(),atk:()=>IMGFN(mirrorOf(P=>ATK.wm_slash(P),1000,500))(),ph:-296,lore:'Whisperwyn, flipped, with a warm voice. From turn 2 it copies the real Whisperwyn.'},
 ossian:{n:'Ossian Pawl',lv:11,hp:1100,slots:4,spd:[1,4],heads:55,el:'air',threat:'Chorus',kind:'Hooligan · Silk bearer · BOSS',wk:WK(['slash'],['petir'],['blunt'],['air']),pat:['e_appraisal','e_haggle','e_bought'],pat2:['e_silk_rend','e_final_offer','e_bought'],extra:['e_encore'],sc:.46,hy:286,boss:1,phases:[.25,.75],
  idle:F_(()=>npcOssian({grin:1})),idle2:F_(()=>npcOssianHollow()),atk2:F_(()=>npcOssianHollow({pose:'rend'})),enc:F_(()=>npcOssianHollow({pose:'encore'})),hy2:450,sc2:.6,n2:'Ossian · The Unclaimed Lot',ph2y:-500,atk:F_(()=>{c.save();c.rotate(.05);npcOssian({shout:1,brow:-3});c.restore();c.save();c.translate(300,-310);drawHitFx('air','proj',.22,1.2,17);c.restore();glowAt2(118,-310,60,'200,220,255',.6)}),ph:-390,
  lore:'The Keepsake Broker, with a strand of Silk stabbed into his chest. He fights alone, in two phases. Phase 1 (25% of his HP): 3 Memory Jars heal him every turn; beat Appraisal in a Clash to shatter them. When Phase 1 falls the Silk swallows him: The Unclaimed Lot rises with the other 75% of his HP, Resolve 0 and no debuffs. The Jars break, Speed +2, 5 skill slots, and every 3rd turn a telegraphed Encore of Strangers that you can cancel by winning 2 Clashes on the warning turn.'}};
const BTL={
 s3_1:{lv:2,n:'Back-Alley Ambush',bg:'08_pawn_street',foes:['rowdy','brat2','rowdy','brat2','rowdy'],eslots:1},
 s5_1:{lv:4,n:'Lantern Wake',bg:'09_canal',foes:['drowned','shade','drowned','shade','drowned'],eslots:1},
 s7_1:{lv:8,n:'Rat Reinforcements',bg:'10_keepsake_front',foes:['rowdy','brat2','rowdy','brat2','rowdy'],eslots:1},
 s7_2:{lv:8,n:'Low Tide',bg:'09_canal',foes:['shade','drowned','shade','drowned','shade'],eslots:1,enc:'unfocused'},
 s9_1:{lv:11,n:'Standing Room Only',bg:'12_lining_street',foes:['shade','echo','shade','echo','shade'],eslots:1},
 b1:{n:'Street Toll',lv:1,bg:'08_pawn_street',foes:['rowdy','brat','rowdy'],enc:'unfocused'},
 b2:{lv:3,n:'The Ones Who Sold',bg:'09_canal',foes:['drowned','shade','drowned']},
 b3:{lv:5,n:'Something in the Canal',bg:'09_canal',foes:['tide','drowned','drowned']},
 b4:{lv:7,n:'Doormen of Keepsake & Co.',bg:'10_keepsake_front',foes:['garrick','rowdy','rowdy']},
 b5:{lv:9,n:'Best Seats in the House',bg:'12_lining_street',foes:['usher','shade','shade']},
 b6:{lv:10,n:'The Echo Crowd',bg:'12_lining_street',foes:['echo','echo','echo']},
 b7:{lv:11,n:'Mirror Twins',bg:'12_lining_street',foes:['m_bd','m_ps','m_wm'],limit:8},
 boss:{lv:11,n:'The Keepsake Broker',bg:'13_vault_theatre',foes:['ossian'],intro:'ossian'}};
// Enemy growth: same rule as contractors. HP = hpB + hpG × Level, Defense Lv = Level + defM, Offense Lv = Level + skill modifier.
const ELVMAX=11;// Chapter 1 level cap for enemies
const EGROW={rowdy:[4,-4],brat:[3,-3],drowned:[4,-3],shade:[4,-4],echo:[5,-3],m_bd:[9,1],m_ps:[8,-1],m_wm:[7,-3],garrick:[20,1],tide:[18,1],usher:[22,1],ossian:[70,0]};
// Canto I ratios, scaled to this game's damage (3 contractors with up to 2 slots hit harder than Limbus Sinners per unit)
const HPK={ossian:1.9};// Ossian fights solo in 2 phases (25% / 75% of this total, see EDEF.ossian.phases)
for(const k in EGROW){const d=EDEF[k],q=HPK[k]||2.5;d.hp=Math.round(d.hp*q/5)*5;const m=EGROW[k][1],g=Math.round(EGROW[k][0]*q);d.hpG=g;d.hpB=d.hp-g*d.lv;d.defM=m}
EDEF.brat2=Object.assign({},EDEF.brat,{n:'Slingshot Brat',lore:'Another Low Quay kid with a slingshot, paid in toll money. Low HP, high Speed: shoots the fastest target first.'});
function eHpAt(k,lv){const d=EDEF[k];return Math.max(10,Math.round(d.hpB+d.hpG*lv))}
// EXP farm: every run is one battle of 2 waves. Farm = regular grunts only (Unfocused); mini bosses and the Mirrors stay in story fights.
const FARM=[{ch:1,n:'Chapter 1 · Low Quay',tiers:[
  {id:'f1',n:'Back-Alley Toll',lv:4,need:3,waves:[['rowdy','brat','rowdy'],['drowned','shade','drowned']],bg:'08_pawn_street',rw:{t1:5},enc:'unfocused'},
  {id:'f2',n:'Canal Night Shift',lv:9,need:6,waves:[['shade','drowned','shade'],['rowdy','brat','rowdy','brat2','rowdy']],bg:'09_canal',rw:{t1:4,t2:2},enc:'unfocused'},
  {id:'f3',n:'Lining Rehearsal',lv:11,need:9,waves:[['shade','drowned','shade','drowned','shade'],['rowdy','brat','rowdy','brat2','rowdy']],bg:'12_lining_street',rw:{t2:4,t3:1},bonus:{k:'t3',p:.15},enc:'unfocused'}]},
 {ch:2,n:'Chapter 2 · ???',tiers:[],soon:1},{ch:3,n:'Chapter 3 · ???',tiers:[],soon:1}];
// Thimble farm: same rules as the EXP farm, pays Silver Thimbles
const FARMT=[{ch:1,n:'Chapter 1 · Low Quay',tiers:[
  {id:'tf1',n:"Pawnbroker's Back Room",lv:6,need:3,waves:[['brat','rowdy','brat'],['shade','drowned','shade']],bg:'10_keepsake_front',rw:{thimble:60},enc:'unfocused'}]},
 {ch:2,n:'Chapter 2 · ???',tiers:[],soon:1},{ch:3,n:'Chapter 3 · ???',tiers:[],soon:1}];
let BCUR=BTL.b1,LASTA=null,LASTBY={};
// sprites: idle/attack canvases, portraits, skill plates
function eSprite(fn,sc){return offR(1000*sc,700*sc,()=>{c.scale(sc,sc);c.translate(560,640);hs=9;fn()})}
function buildEnemy(kind){const d=EDEF[kind];if(IMG['E_'+kind])return;
 IMG['E_'+kind]=eSprite(d.idle,d.sc);IMG['E_'+kind+'_atk']=eSprite(d.atk,d.sc);if(d.idle2)IMG['E_'+kind+'_2']=eSprite(d.idle2,d.sc2||d.sc);if(d.atk2)IMG['E_'+kind+'_atk2']=eSprite(d.atk2,d.sc2||d.sc);if(d.enc)IMG['E_'+kind+'_enc']=eSprite(d.enc,d.sc2||d.sc);
 if(d.idle2)IMG['por_E_'+kind+'_2']=offR(110,110,()=>{c.beginPath();c.rect(0,0,110,110);c.clip();c.translate(55,64);c.scale(.36,.36);c.translate(0,-d.ph2y);hs=9;d.idle2()});
 IMG['por_E_'+kind]=offR(110,110,()=>{c.beginPath();c.rect(0,0,110,110);c.clip();c.translate(55,64);c.scale(.42,.42);c.translate(0,-d.ph);hs=9;d.idle()})}
function plateFor(el){const k='plate_'+el;if(!IMG[k])IMG[k]=offR(110,110,()=>{c.translate(55,55);c.fillStyle='#121014';c.fill(octPath(36));c.save();c.globalAlpha=.55;emblem(el,22);c.restore();skillBorder(el,1,42)});return IMG[k]}
function eIcon(k){if(!ICONSALL[k])ICONSALL[k]=plateFor(SK[k].el);return ICONSALL[k]}
// mimic: rebuild from the team's last attack
function updMimic(){const m=SK.e_mimic,s=LASTA&&SK[LASTA];if(s){m.type=s.type;m.el=s.el;m.B=Math.max(1,s.B-2);m.C=s.C;m.nc=s.nc;m.unb=s.unb;m.src=s.n}else{Object.assign(m,{type:'blunt',el:'angin',B:2,C:1,nc:2,unb:null,src:null})}ICONSALL.e_mimic=plateFor(m.el)}
function reflectable(k){const s=SK[k];if(!s||s.sup||s.def||s.ch==='en'||!['enemy','enemy2','enemies','random'].includes(s.tg))return false;
 return !['use','hit1','coin','win','kill','after','aa','sink','coinB'].some(h=>s[h]&&/'ally'|alive\('ally'\)|CH\[/.test(String(s[h])))}
function pickEnemySkill(e,i=0){const d=EDEF[e.kind];
 if(i===0&&d.mirror&&turn>1&&LASTBY[d.orig]&&reflectable(LASTBY[d.orig])){e.reflect=1;return LASTBY[d.orig]}e.reflect=0;
 if(i===0&&e.ocNow){e.ocNow=0;return 'e_overcharge'}if(i===0&&e.encNow){e.encNow=0;return 'e_encore'}
 const pat=e.ph2&&d.pat2?d.pat2:d.pat;const k=pat[e.pi%pat.length];e.pi++;return k}
function enemyTarget(e){const sk=SK[e.skill];const al=alive('ally').filter(a=>!a.panic||1);if(!al.length)return null;const tau=al.filter(a=>a.st.Taunt);if(tau.length)return pick(tau);
 if(sk.aim==='fastest')return al.slice().sort((a,b)=>b.spd-a.spd)[0];if(sk.aim==='slowest')return al.slice().sort((a,b)=>a.spd-b.spd)[0];
 const d=EDEF[e.kind];if(d.mirror&&e.reflect){const o=al.find(a=>a.key===d.orig);if(o&&Math.random()<.5)return o}return pick(al)}
// per-turn specials (called at the start of each turn after upkeep)
function enemySpecials(){for(const e of alive('enemy')){const d=EDEF[e.kind];
  if(turn===1){if(e.kind==='tide')e.st.Tendril={p:2,c:1};if(e.kind==='ossian')e.st.Jar={p:3,c:1};if(e.kind==='drowned')e.st.Soaked={p:3,c:1}}
  if(e.kind==='drowned'&&e.hp<e.mhp*.5){e.hp=Math.min(e.mhp,e.hp+3);pop(e,'+3','#8affb0',1)}
  if(e.kind==='garrick'){if(e.ocNext&&pot(e,'Charge')>=3){e.ocNow=1;e.ocNext=0}else{e.ocNext=0;const c0=pot(e,'Charge');if(turn>1||c0)e.st.Charge={p:Math.min(3,c0+1),c:1};if(pot(e,'Charge')>=3){e.ocNext=1;pop(e,'Fully charged!','#ffe640');say('Garrick is fully charged: Overcharged Dynamo hits everyone NEXT turn. Win Clashes against him to drain it!')}}}
  if(e.kind==='tide'){e.regrow=(e.regrow||[]).filter(t=>{if(turn>=t){e.st.Tendril={p:Math.min(2,pot(e,'Tendril')+1),c:1};pop(e,'Tendril regrows','#4a8ab8',1);return false}return true})}
  if(e.kind==='ossian'){
   if(!e.ph2&&pot(e,'Jar')>0&&turn>1){const h=10*pot(e,'Jar');e.hp=Math.min(e.mhp,e.hp+h);pop(e,'+'+h+' Jars','#cfe0ff',1)}
   if(e.ph2){e.encNow=0;if(e.st.Encore){if(e.encLost>=2){delete e.st.Encore;pop(e,'Encore cancelled!','#8af0a0');say('Encore cancelled!')}else{delete e.st.Encore;e.encNow=1}}
    else if((turn-e.p2t)%3===2){e.st.Encore={p:1,c:1};e.encLost=0;pop(e,'Encore next turn!','#ff7ad8');say('Ossian prepares Encore of Strangers for NEXT turn. Make him lose 2 Clashes this turn to cancel it!')}}}}}
// two-phase bosses (EDEF.phases=[p1,p2] share of the total HP): Phase 1 falling ends the turn, the cutscene plays, then Phase 2 starts in the same battle
const PHASECUT={ossian:cb=>{if(typeof playOssianCutscene==='function')playOssianCutscene(cb);else cb()}};
let CUTSKIP=0;
function cutSkip(){return CUTSKIP||SPEEDK<.1}
function phaseDown(){return U.find(e=>e.side==='enemy'&&e.hp<=0&&!e.ph2&&EDEF[e.kind].phases)}
function playPhaseCut(kind){return new Promise(r=>{const f=PHASECUT[kind];if(!f||cutSkip())return r();(window.__CUTLOG=window.__CUTLOG||[]).push('cut:'+kind);f(r)})}
function enterPhase2(e){const d=EDEF[e.kind];
 e.ph2=1;e.p2t=turn;e.pi=0;e.mhp=Math.round((e.hpT||e.mhp)*d.phases[1]/5)*5;e.hp=e.mhp;e.fade=1;e.res=0;e.panic=0;e.cancel=0;e.allUnb=0;
 for(const k of debuffs(e))delete e.st[k];delete e.st.Jar;delete e.st.Encore;
 if(e.kind==='ossian'){e.sr=[e.sr[0]+2,e.sr[1]+2];e.heads=60;e.threat='Aria';e.nsl=5;e.img='E_ossian_2';SAVE.seen=SAVE.seen||{};SAVE.seen.ossian2=1;e.hy=d.hy2||e.hy;e.scx=d.sc2;if(d.n2)e.n=d.n2;e.hollow=1;
  pop(e,'The Silk flares!','#cfe0ff');say('Phase 2: The Unclaimed Lot. Resolve reset, debuffs cleared. He is faster and acts 5 times a turn.');lg('The Silk swallows Ossian whole: The Unclaimed Lot rises.')}}
// called by clash() when an enemy loses a Clash
function enemyLostClash(e){if(e.side!=='enemy'||e.hp<=0)return;
 if(e.kind==='garrick'&&pot(e,'Charge')>0){e.st.Charge.p--;if(!e.st.Charge.p)delete e.st.Charge;pop(e,'Charge −1','#ffe640',1)}
 if(e.kind==='tide'&&pot(e,'Tendril')>0){e.st.Tendril.p--;if(!e.st.Tendril.p)delete e.st.Tendril;(e.regrow=e.regrow||[]).push(turn+2);pop(e,'Tendril severed!','#4a8ab8')}
 if(e.kind==='ossian'&&e.st.Encore)e.encLost=(e.encLost||0)+1}
