# Status rework: Limbus-style DoT (Burn, Bleed, Fracture, Dread) · v2

Spec by balance-unit · 2026-12-17 · Status: **v2 DRAFT, owner answers applied, 2 small questions left (§k)**.
No game code changed. Not published ("jangan update dulu").

## v2.1 (owner feedback)

- **Mini bosses = Hook-Hand Garrick (b4) and The Usher (b5)** (flag `miniBoss:1` in `EDEF`, helper `isBossLike()` = boss or mini boss). They follow the boss rules for hard control (no Stun/Seated/Panic; the §h boss replacements apply) and the Resolve Heads-penalty cap (−25). They are not the chapter boss: boss music and boss-only scripting (`isBoss`, jars, phase 2) stay Ossian-only. Their own enemy mechanics are unchanged (Garrick still Stuns himself when his Dynamo loses its Clash). This answers §k1.
- **Mirror Twins:** a reflected player skill inflicts ⅓ Potency, Count 2 — confirmed (§k2).
- **Last Laugh:** unchanged — confirmed.
- **Baldric passive:** the Clash Win Fracture stays intercept-only — confirmed.
- UI: the status grid sits in a band under the HP bar and never covers a unit sprite; overflow shows a "+k" chip (full list in the info panel). The info panel uses the same icons with Potency/Count.

## v2 changelog

- **Q1 (corrected by owner):** enemies keep their **current** inflict amounts (Potency/Count as in the code today). They only move to the new trigger mechanics. The 3/6/8 + 1 Count standard is for **Identities only**. The v1 reduced enemy table and all HP compensation are dropped.
- **Q2:** Dread = option A. On enemies Dread lowers Resolve by Potency per hit. At −45 Resolve it deals fixed damage instead. The v1 boss floor of −25 is removed. Bosses reach −45 too, but never Panic, and their Heads penalty from Resolve is capped at −25 (§b).
- **Q3:** a fresh target gets Count 1 (`3 + 1 Count` = 3/1).
- **Q4:** caps are Potency 99 / Count 99.
- **Q5:** Stun on bosses is replaced now: Unbreakable Gate, Overcharged Gate, Curtain Call, Last Laugh, Encore of Strangers and Best Seat. Full hard-control audit in §h.
- **New owner rule D:** every Identity has **exactly 3 passive effects**. All 6 passives are redesigned (§f), and the rule text is in §d.
- **New §j:** status icon list (what each icon shows: left = Potency, right = Count).
- Rule A fix: base Baldric was at 3 rule-A components. The passive's Strength 20% is removed, so he is now at 2.

---

## 0. What the game does today (short)

| Topic | Current code |
|---|---|
| Data model | Every status is `{p, c}`. `add()` stacks +P/+C. A fresh status gets `c = max(1, cnt)`. This is already a Limbus model. |
| Burn | Start of turn: damage = P, then C −1. No current user. |
| Bleed | Once per action, before acting: damage = P, then C −1. |
| Fracture | On coin hit: P is added to that coin's damage (before Shield), then C −1. |
| Dread | Start of turn: −P Resolve. Each hit: C −1. At C 0 it erupts for P × 2 damage and −10 Resolve. |
| Resolve | −45…+45. Ally Heads% = 50 + Resolve. Enemy Heads% is fixed (`EDEF.heads`). −45 at turn start → Panic. Shaken = −25 or lower, Steady = +25 or higher. |
| Boss check | `isBoss()` = `EDEF.boss` **or Lv ≥ 12 or max HP ≥ 700**. That also catches Garrick (750 at Lv 7), the Usher (800 at Lv 9) and Ossian. |
| Hard control on bosses | Unbreakable Gate Stuns Ossian (no check). Ossian can Panic (Last Laugh, Encore, −45). |
| Identity inflicts | `frac(t,1)` = Fracture 1/1, which the same skill's first coin consumes. Thresholds of "5+/6+ Fracture" almost never fire. This is the real reason Keepsake effects feel weak. |
| Baseline (boss, Lv 12, autoplay, 5 runs) | Base 5/5 VICTORY, 14–16 turns, ≈ 11 dmg taken/turn. Keepsake 2/5, 13–15 turns, ≈ 20 dmg taken/turn. Damage dealt is about equal; Keepsake **takes twice as much**. |

---

## a. New mechanics (the 4 main statuses)

Shared rules:

- **Potency** = strength, **Count** = number of triggers. At Count 0 the status ends.
- **"Inflict X Status and +1 Status Count"** is one inflict. Fresh target: X/1. Existing stack: +X/+1. (Engine: `add(t,k,X,1)`.)
- **Fixed damage**: status damage ignores Strength, Weakness, Protection, Fragile, weaknesses and level. Shield still absorbs it. It shows as its own number in the status colour.
- **Caps: Potency 99, Count 99** (Limbus). In Chapter 1 that is safe. Allies have no Burn/Bleed users, and enemy Bleed (1–2 Potency) is consumed faster than it is inflicted. Re-check this when a Burn/Bleed Identity arrives.
- **Order inside one coin (Limbus):** coin damage → Shield → status trigger (Fracture/Dread on the target) → that coin's [On Hit]/[Heads]/[Coin N]. New engine hook **[After Attack]** (`aa`) runs once per target hit after the skill's last coin. `hit1` is **not** moved.

| Status | New rule | Trigger point | Tooltip (English, for `ST`) |
|---|---|---|---|
| **Burn** | Turn end: fixed dmg = P, then C −1 | End of turn, before turn Counts tick | At the end of the turn, take fixed damage equal to Potency, then Count −1. |
| **Bleed** | Each attack coin this unit strikes with: fixed dmg = P, then C −1 | `strike()`, per coin (also Counter strikes). Not on clash rolls or Guard/Evade. | Each time this unit strikes with an attack coin, take fixed damage equal to Potency, then Count −1. |
| **Fracture** (= Rupture) | Each coin hit: fixed dmg = P (separate number), then C −1 | `coinHit`, after the coin's damage | When hit by a coin, take fixed damage equal to Potency, then Count −1. |
| **Dread** (= Sinking) | Each coin hit: lose Resolve = P, then C −1. At −45 Resolve: fixed dmg = P instead. | `coinHit`, after the coin's damage | When hit by a coin, lose Resolve equal to Potency, then Count −1. At −45 Resolve, take fixed damage equal to Potency instead. |

Removed: Dread's start-of-turn Resolve loss and its eruption. Inspired becomes: "At the start of the turn, recover Resolve equal to Potency. Dread hits do not lower this unit's Resolve (Count still −1). Lasts for Count turns."

Glossary line (new, for `status_reference`): *Fixed damage ignores Strength, Weakness, Protection, Fragile, weaknesses and level. Shield still absorbs it.*

---

## b. Dread on enemies (option A, decided)

1. Dread hit on an enemy: lose Resolve = Potency, then Count −1. At −45: fixed damage = Potency instead.
2. **Enemy Heads% = base Heads + Resolve** (clamped 5–95%), the same rule as allies. Enemies gain +10 Resolve on Clash Win and on a kill, like allies. This is a mechanic change, not an inflict change, so it fits the owner's "enemy numbers unchanged".
3. Fodder and mini-bosses at −45 at turn start: Panic (existing rule), then Resolve resets to 0. **New:** Panic gives 1 turn of Panic immunity (guideline 6).
4. **Bosses** (guideline 6 replacement): Resolve goes down to −45 like everyone else, so Dread turns into damage at −45 as the owner asked. Bosses **never Panic**, and **the Heads penalty from Resolve is capped at −25** (Ossian: 55% → at worst 30%). Without that cap a Dread team could hold Ossian at 10% Heads.

---

## c. Inflict standard

### Identities (owner table)

| Tier | Main status per skill | Where | Fresh / stacked |
|---|---|---|---|
| Skill 1 | Inflict **3** + **1 Count** | Fracture/Dread: [After Attack], once per target hit. Burn/Bleed: [On Hit], first hit per target. | 3/1 · +3/+1 |
| Skill 2 | Inflict **6** + **1 Count** | same | 6/1 · +6/+1 |
| Skill 3 | Inflict **8** + **1 Count**, on every target with Atk Weight | same | 8/1 · +8/+1 |
| Defense | ≤ **3** + 1 Count, only as its one Clash Win reward | Clash Win | 3/1 |
| Passive | ≤ **3** + 1 Count per trigger | its trigger | 3/1 |
| Conditional bonus | At most one per skill: **+1 Count** (Skill 3: up to +2 when it spends a resource) | any | – |
| Support skills (no target) | Exempt (Shieldwall) | – | – |

A skill whose coins never hit inflicts nothing.

### Enemies: amounts unchanged

Every enemy skill keeps its current Potency and Count (for example Pipe Down "Fracture 1 (Count 2)", Hush Lunge "Dread 2 (Count 2)", Haggle "Bleed 1 (Count 2)"). Only the trigger rules from §a apply. Enemy skills keep their `hit1` timing, so there are no other text changes. See §g.

**Mirror Twins:** a reflected skill is a player skill and would now inflict 3/6/8 on the team. To respect "enemy numbers unchanged", a reflected skill inflicts its main status at **⅓ Potency (rounded down, min 1) and Count 2**, about today's values (S1 3 → 1/2, S2 6 → 2/2, S3 8 → 2/2). This is question Q-k2.

### What one inflict is worth

| Case | Result |
|---|---|
| Fracture 8/1 on a Rowdy, then a 3-coin ally hit | coin 1 +8, then gone (8% of a Lv 1 Rowdy) |
| Same with +2 Count support (8/3) | +24: the Keepsake payoff |
| Average coin damage for comparison | S1 ≈ 12, S2 ≈ 21, S3 ≈ 27 → the standard adds about +25–30% per skill |

---

## d. Proposed text for `docs/balancing_rules.md` (not edited; for the owner/coordinator)

**Rule D** (replace):
> D | Every Identity has exactly **3 passive effects**, at every rarity. One effect = one trigger (or one always-on condition) and what it does; each effect is written on its own line. Rarity shows in complexity and team synergy (guideline 9), not in the number of effects.

**Rule C** (append):
> Fixed damage from Burn, Bleed, Fracture and Dread is not a conditional damage increase and does not count toward the +20% limit.

**Guideline 1** (replace):
> 1. One main status per Identity, chosen from **Burn, Bleed, Fracture, Dread**, plus at most one supporting status. (Keepsake team: Fracture main, Electroplate support.)

**Guideline 2** (replace):
> 2. Identity main status per skill: Skill 1 inflicts 3 Potency and +1 Count, Skill 2 inflicts 6 and +1 Count, Skill 3 inflicts 8 and +1 Count (every target). Defense ≤ 3 and +1 Count, only as its Clash Win reward. Passive ≤ 3 and +1 Count per trigger. At most one conditional bonus per skill, worth +1 Count (Skill 3: up to +2 Count when it spends a resource). Fracture and Dread are inflicted on [After Attack]; Burn and Bleed on [On Hit]. A fresh target starts at Count 1. Caps: Potency 99, Count 99. Enemies keep their own amounts; this table is for Identities.

**Guideline 3** (append):
> Coin Power or Clash Power granted by another unit's passive counts toward the same +2 limit of the skill that receives it.

**Guideline 4** (append):
> Status thresholds: "has X", **6+ Potency** (an S2 or S3 landed) or **2+ Count** (stacked with team support). Read thresholds on [On Use], because the skill's own coins consume the stack.

**Guideline 5** (clarify):
> 5. … Passive ≤ +1 Charge or Unique Charge per turn **in total across its 3 effects**; a skill ≤ +1 per use (an [On Kill] reward may give +2).

**Guideline 6** (replace):
> 6. Hard control (Stun, Seated, Panic) only from Skill 3, or from a high threshold (**2+ Count** of the main status, or the target at −45 Resolve). The target is immune to that control for 1 turn afterwards (Panic included). **Bosses never receive hard control.** Each such effect names its boss replacement, normally **+2 Count of the skill's main status**. Bosses reach −45 Resolve but never Panic, and their Heads penalty from Resolve is capped at −25.

**Guideline 9** (append):
> With 3 passive effects at every rarity, a ★1 passive stays simple and self-contained. A ★2/★3 passive links to a resource, a support status or other Identities.

**"Statuses in use"** (replace the first part):
> Main statuses (Potency/Count, fixed damage): Burn (turn end), Bleed (per attack coin), Fracture (per hit), Dread (per hit: Resolve; fixed damage at −45).

**Checklist** (replace the last line):
> - [ ] Passive has exactly 3 effects, one per line (rule D).

---

## e. Identity skill changes (old → new)

"A.A." = [After Attack]. Coins, Unbreakable coins and elements are unchanged everywhere, so **no rule G roll is needed** (no coin was added or changed).

### Base Baldric (`bd_base`) · Fracture, support Stun/Shield

| Comp. | New text |
|---|---|
| S1 Shoulder Check | [After Attack] Inflict 3 Fracture and +1 Fracture Count. [On Use] If this unit has Shield, Clash Power +2. |
| S2 Shieldwall | Unchanged (support skill, exempt). |
| S3 Unbreakable Gate | [On Use] If the target has Fracture, consume it all: Coin Power +1 for every 4 Potency consumed (max +2). [On Hit] Inflict Stun. **Bosses: instead, cancel the boss's next unused skill slot this turn and inflict +2 Fracture Count (once per skill).** All allies gain Protection 30% (2 turn). [After Attack] Inflict 8 Fracture and +1 Fracture Count. (Ally <25% and On Kill clauses kept.) |
| Defense Iron Bulwark | Unchanged. |

### Base Patcheson (`ps_base`) · Dread, support Weakness (+ Strung, pre-existing)

| Comp. | New text |
|---|---|
| S1 Pie to the Face | [On Hit] Inflict Weakness 15% (1 turn). [After Attack] Inflict 3 Dread and +1 Dread Count. [Tails] Each Tails coin that hits makes the target lose 3 Resolve. |
| S2 Punchline | [On Use] Coin Power +1 for every 2 debuffs (max +2). [After Attack] Inflict 6 Dread and +1 Dread Count. [Coin 3] If the target was Shaken when this skill was used, inflict Strung 3 (1 action). |
| S3 Last Laugh | [On Hit] Remove all buffs; all allies gain Inspired 10 (2 turn). [After Attack] Inflict 8 Dread and +1 Dread Count. [Coin 4] If the target is Shaken, it falls into Panic for 1 turn. **Bosses: +2 Dread Count instead.** (Ally-Panic clause kept.) |
| Defense | Unchanged. |

### Base Whisperwyn (`wm_base`) · Dread, support Strung

| Comp. | New text |
|---|---|
| S1 Whisper Dart | [After Attack] Inflict 3 Dread and +1 Dread Count. [On Use] If the target has Dread, Coin Power +1. |
| S2 Severed Cue | First-round break kept. [After Attack] Inflict 6 Dread and +1 Dread Count. [On Hit] If the target has Strung, consume it, +1 Dread Count, and cancel its next action. |
| S3 Curtain Call | Strung 7 and Haste kept. [After Attack] Inflict 8 Dread and +1 Dread Count on each target. [Heads] Coins that hit a Shaken target deal +15% damage. Targets that reach −45 Resolve during this skill are Stunned. **Bosses: +2 Dread Count instead.** |
| Defense | Unchanged. |

### Keepsake Doorman Baldric (`bd_gk`, ★2) · Fracture, support Electroplate

| Comp. | New text |
|---|---|
| S1 Live-Wire Gaff | [On Use] Spend 1 Charge: Coin Power +1. [On Use] If the target has Fracture, Clash Power +1. [After Attack] Inflict 3 Fracture and +1 Fracture Count. [Coin 2] Inflict Electroplate 1 (Count 1). |
| S2 Knuckle Dynamo | [On Use] Spend 2 Charge: Clash Power +2. [On Use] Damage +10% for each Fracture Count on the target (max +20%). [After Attack] Inflict 6 Fracture and +1 Fracture Count. [Coin 3] If the target has Electroplate, +1 Fracture Count. |
| S3 Overcharged Gate | Charge spend kept. [On Use] If the target has 2+ Fracture Count, Base Power +2. [On Hit] Electroplate 1 (Count 1); all allies gain Protection 20% (1 turn). [After Attack] Inflict 8 Fracture and +1 Fracture Count (each target). [Coin 3] If the target had 2+ Fracture Count, inflict Stun. **Bosses: +2 Fracture Count instead.** [Clash Lose] This unit gains 3 Fracture. |
| Defense | Unchanged. |

### Keepsake Usher Whisperwyn (`wm_us`, ★2) · Fracture, resource Spotlight

| Comp. | New text |
|---|---|
| S1 Ticket Stub | [On Use] If the target has Fracture, Clash Power +1. [After Attack] Inflict 3 Fracture and +1 Fracture Count. [Coin 2] Heads: gain Spotlight +1. [Clash Win] +1 Fracture Count. |
| S2 House Lights | On Use kept. [After Attack] Inflict 6 Fracture and +1 Fracture Count. [Clash Win] +1 Fracture Count. |
| S3 Best Seat in the House | Spotlight spend kept. [On Use] If the target has 2+ Fracture Count, Coin Power +1. [After Attack] Inflict 8 Fracture and +1 Fracture Count; +1 more Count if 3+ Spotlight was spent. [Coin 3] +10% damage per Fracture Count (max +20%). Seated as before. **Bosses: +2 Fracture Count instead.** |
| Defense Please Remain Seated | [On Use] If the attacker has Fracture, Clash Power +2. Rest unchanged. |

### Keepsake Broker Patcheson (`ps_op`, ★3) · Fracture, support Weakness

| Comp. | New text |
|---|---|
| S1 Appraisal | [After Attack] Inflict 3 Fracture and +1 Fracture Count. Buff steal and Clash Win Charge kept. |
| S2 Bought and Sold | [On Hit] Inflict Weakness 10% (1 turn). [After Attack] Inflict 6 Fracture and +1 Fracture Count. [Coin 3] If the target had 6+ Fracture when this skill was used: +20% and the Keepsake spend as before. |
| S3 Encore of Strangers | Keepsake spend and heal kept. [After Attack] Inflict 8 Fracture and +1 Fracture Count (each target). [Heads] If the target had Fracture when this skill was used, +15%. [Coin 5] If it had 2+ Fracture Count, Panic. **Bosses: +2 Fracture Count instead.** |
| Defense | Unchanged. |

---

## f. Passives: exactly 3 effects each

Format: one line = one effect. "(kept)", "(reworded)" or "(new)" marks what changed.

### Base Baldric · The Hero Who Came (★1)
1. Once per battle, when an ally drops below 25% HP, this unit intercepts the next enemy skill aimed at that ally, whatever the Speed, and Clashes with it. If this unit has Shield, all of its coins are Unbreakable for that Clash. *(kept; the Strength 20% is removed to fix rule A)*
2. [Clash Win] Inflict 3 Fracture and +1 Fracture Count on the opponent. *(reworded from Fracture 3 / Count 2)*
3. Once per turn, when this unit wins a Clash while it has Taunt, the ally with the lowest HP gains Shield 5 (1 turn). *(new)*
- Lore: the knight who holds the gate, and the only one who still steps in front of a blow.

### Base Patcheson · Laughter Is Armor (★1)
1. At the start of battle, all allies gain Resolve +10. *(kept)*
2. When every coin of this unit's skill lands Tails, this unit gains Resolve +8. *(kept)*
3. Once per turn, when this unit hits an enemy at −45 Resolve, all allies gain Resolve +5. *(new; replaces "immune to Dread" and "Haste 2 when an ally Panics")*
- Lore: the jester laughs loudest when the crowd breaks. Enemy Dread is now weaker for players (no eruption), so losing the immunity costs little.

### Base Whisperwyn · Threadseer (★1)
1. On turn 1, this unit gains Speed +2. *(kept)*
2. While this unit is alive, allies see the exact Clash win chance on every gold arrow. *(kept; was on the same line as 1)*
3. Once per turn, when Dread on an enemy deals damage or brings it to −45 Resolve, this unit gains Poise 2. *(reworded from "Dread erupts → Poise 1")*

### Keepsake Doorman Baldric · Doorman's Duty (★2)
1. At the start of every turn, gain Charge +1. *(kept)*
2. When an ally gains Charge from Electroplate, that ally also gains Shield 4 (1 turn). *(new: closes part of the Keepsake defence gap)*
3. At the end of the turn, every enemy that has both Electroplate and Fracture gains +1 Fracture Count. *(new: a Count source for the 2+ Count gates)*
- Lore: Garrick's hook-and-battery style; the Doorman's charged hand keeps the cracks open and the door shut behind his own.

### Keepsake Usher Whisperwyn · House Lights Down (★2)
1. While this unit has 3+ Spotlight, Keepsake allies gain Coin Power +1 against targets with Fracture (it counts toward that skill's +2 limit). *(kept; "3+ Fracture" → "Fracture")*
2. Once per turn, when an enemy's Fracture reaches 2+ Count, this unit gains Spotlight +1. *(new)*
3. Once per battle for each ally, when that ally drops below 50% HP, they gain Shield 8 (1 turn). *(new: "Mind your step, please.")*
- Lore: the Usher's manners without his cruelty; she leads her own people to safety instead of to a seat.

### Keepsake Broker Patcheson · Pawned Laughter (★3)
1. At the start of battle, every Keepsake ally gains Pledge 1 (2 turns). *(kept)*
2. At the start of every turn, the ally with the lowest HP heals 3 HP per Keepsake. *(kept)*
3. Once per turn, when another Keepsake ally spends 3+ Charge or Unique Charge in one skill, this unit gains Keepsake +1. *(new: Pledge → spend → Keepsake → heal loop)*
- Lore: Ossian's trade without the Silk; every big spend by a colleague goes on the Broker's books.

Engine notes: base Baldric needs the Strength 20% removed from `g3_flow.js:113` (the Doorman branch there is dead code, because `g3_core.js:37` already skips Doorman). `Speed +2` on turn 1 stays as code (`g3_flow.js:25`).

---

## g. Enemies: amounts unchanged, mechanics converted

| Enemy status today | What changes under §a | Net effect on players |
|---|---|---|
| Fracture 1–2 (Count 2): Rowdy, Glass Cleave | Fixed +P per hit (was +P added to coin damage); Shield still absorbs | ≈ same |
| Bleed 1–2 (Count 2): Drowned, Tidecaller, Silver Wire, Ossian | Triggers per attack coin (was per action), so it is spent sooner | Same total, paid earlier |
| Dread 1–2 (Count 2): Shade, Encore | −P Resolve per hit; no start-of-turn loss, **no eruption** (was P × 2 dmg + −10 Resolve) | **Weaker** for players |
| Bind, Weakness, Fragile, Seated, Stun (Garrick) | Unchanged | – |

No enemy gets a new status. Garrick's Knuckle Dynamo Stun (T2, Bind 2+) and his self-Stun on Overcharged Dynamo are enemy mechanics and stay as they are; Stun immunity already exists. Mirror Twins: the reflected-skill rule is in §c.

---

## h. Hard-control audit (guideline 6, Q5)

| Source | Tier | Non-boss | Boss replacement |
|---|---|---|---|
| Unbreakable Gate (bd_base) | S3 | Stun | Cancel the boss's next unused slot this turn and +2 Fracture Count (once per skill) |
| Overcharged Gate (bd_gk) | S3 | Stun at 2+ Fracture Count | +2 Fracture Count |
| Curtain Call (wm_base) | S3 | Stun on reaching −45 | +2 Dread Count |
| Last Laugh (ps_base) | S3 | Panic if Shaken | +2 Dread Count |
| Encore of Strangers (ps_op) | S3 | Panic at 2+ Fracture Count | +2 Fracture Count |
| Best Seat in the House (wm_us) | S3 | Seated | +2 Fracture Count (was Fracture +3) |
| Resolve −45 | – | Panic, then 1 turn of immunity | No Panic; Heads penalty capped at −25 |
| Thunder Rush (legacy bd S2) | S2 | Clash Win + Bind → Stun **breaks guideline 6** | Not in any deck now. Fix before reuse (2+ Bind Count). |

Severed Cue's "cancel next action" counts as soft control and is allowed on bosses.

---

## i. Survivability and impact (enemy numbers unchanged)

Incoming status damage is about the same as today, and a bit lower overall because Dread no longer erupts. **No player HP change is needed.** The three changes that move the result:

1. Dread lowers enemy Heads (base team). Ossian goes down to 30% Heads at worst.
2. The boss Stun from Unbreakable Gate is gone (base team). A Stun cost Ossian 4–5 actions once in a while; the replacement cancels 1.
3. New passive Shields (Keepsake) and DoT damage of +17% (Keepsake).

| Boss, Lv 12 (team HP: base 256, Keepsake 261) | Base today | Base v2 | Keepsake today | Keepsake v2 |
|---|---|---|---|---|
| Damage taken/turn | ≈ 11 | ≈ 11 (+15–20% from losing Stun, −15–20% from Ossian's lower Heads) | ≈ 20 | ≈ 14 effective (Doorman Shield ≈ 4–8/turn, Usher Shield 8 × 3 once, no Dread eruptions) |
| Status damage dealt/turn | ≈ 10 | ≈ 25–28 (Dread at −45) | ≈ 8 | ≈ 36 |
| Turns | 14–16 | ≈ 12–13 | 13–15 | ≈ 12 |
| Total taken vs HP | ≈ 160 / 256 | ≈ 140 / 256 | ≈ 280 / 261 + heals | ≈ 170 / 261 + ≈ 36 heals |
| Estimated win rate | 5/5 | **≈ 5/5** | 2/5 | **≈ 4/5** |

**b4 (Lv 7, Garrick 750 HP + 2 Rowdies 160 HP; team HP: base 219, Keepsake 223):** the enemy numbers do not change. Garrick counts as a boss through `isBoss` (750 ≥ 700), so Unbreakable Gate loses its Stun against him too and the base team takes about 10–15% more damage. Both teams deal more damage. Estimate: **both teams still VICTORY**, low risk. If question k1 makes Garrick a non-boss, b4 stays as it is today.

**Verdict:** no compensation is needed. If Keepsake stays below 4/5 in measurement, use lever **L1**: Knuckle Dynamo [Clash Win] Keepsake allies gain Protection 10% (1 turn). That is the Doorman's 2nd rule-A component, still allowed.

Tests for engine-unit and qa-unit: `tools/gen_docs.py` → `build_g3.py` → `t_err.py` (`[]`). `t_bal.py b1 b4 boss` and `t_bal_us.py b1 b4 b5 boss`, 5 runs of `boss` each (targets: base ≥ 4/5, Keepsake ≥ 4/5). Also `t_side`, `t_hub`, `t_id2`, `t_gacha`, and b7 within 8 turns. Unit checks through `__PW`:

- Fracture 6/1 plus a 2-coin hit → only 1 trigger.
- Bleed 3/2 plus a 3-coin attack → 2 triggers.
- Burn ticks at turn end.
- Dread at −45 → damage.
- The boss never Panics, and its Heads penalty stops at −25.
- Shield absorbs the fixed damage.
- Every passive shows 3 lines.

---

## j. Status icon list

Layout (Limbus): one row of icons under the HP bar, about 22 px each, wrapping after 6. Numbers in the bottom corners: **left = Potency, right = Count**. "–" = not shown. % statuses show the number without "%" on the icon; the inspect panel shows "Name P (Count C)". This replaces the current 2-letter chips (`g3_ui.js:95`).

### Main debuffs (new official icons)
| Status | Left | Right | Icon idea |
|---|---|---|---|
| Burn | Potency | Count | orange flame |
| Bleed | Potency | Count | red drop |
| Fracture | Potency | Count | brass plate with a crack |
| Dread | Potency | Count | purple sinking wave / slack string |

### Base statuses (`g3_data.js` ST and shared)
| Status | Left | Right | Icon idea |
|---|---|---|---|
| Fragile | Potency | Count (turns) | cracked shield, pink |
| Weakness | Potency | Count (turns) | broken sword, violet |
| Bind | Potency | Count (turns) | chain on a boot |
| Stun | – | – | yellow stars |
| Strung | Potency | Count (actions) | puppet cross with strings |
| Seated | – | – | red theatre seat (base status, also used by Usher) |
| Haste | Potency | Count (turns) | green winged boot |
| Strength | Potency | Count (turns) | raised fist, orange |
| Protection | Potency | Count (turns) | tan shield |
| Shield | Potency | Count (turns) | pale-blue barrier |
| Regen | Potency | Count (turns) | blue leaf/heart |
| Poise | Potency | Count | gold eye/crosshair |
| Taunt | – | Count (turns) | shouting helmet |
| Ward | – | Count | gold seal |
| Inspired | Potency | Count (turns) | gold spark / jester bell |
| Charge | Potency (value; Garrick max 3, Identity max 10) | – | yellow battery coil (shared by Garrick and Doorman) |
| Panic (state, not in ST) | – | – | optional: frayed string, shown while Panicking |

### Identity-special statuses (new official icons)
| Status | Owner | Left | Right | Icon idea |
|---|---|---|---|---|
| Keepsake | Broker Patcheson | Potency (value, max 3) | – | lilac locket / pawn ticket |
| Spotlight | Usher Whisperwyn | Potency (value, max 5) | – | warm stage spotlight |
| Electroplate | Doorman Baldric (on enemies) | – | Count | yellow bolt over brass |
| Pledge | Keepsake team | – | Count (turns) | violet wax seal / handshake |

No new statuses are added in v2.

### Boss-special statuses: keep the white template box
| Status | Owner | Left | Right |
|---|---|---|---|
| Tendril | Tidecaller | Potency (Tendrils) | – |
| Jar | Ossian | Potency (Jars) | – |
| Encore | Ossian P2 | – | – |
| Soaked | Drowned Husk | Potency (heal) | – |

Finding: `ST.Charge` is defined twice, so the Identity tooltip overwrites Garrick's battery tooltip (`g3_ident.js:4` after `g3_enemies.js:5`). Garrick's chip shows the Identity text. One icon for both is fine, but the tooltip needs to be per owner (engine-unit).

---

## Rule check (all 6 Identities, v2)

| Rule | Count / result |
|---|---|
| **A** Strength/Protection ≤ 2 components | bd_base: S2 Shieldwall (Protection), S3 Gate (Protection) = **2** (was 3, fixed by removing the passive Strength). bd_gk: S3 = **1** (2 with L1). wm_us: S2 House Lights (Strength) = **1**. ps_op: S2 (Protection), S3 (Strength) = **2**. ps_base **0**, wm_base **0**. New passive Shields are not rule A. **PASS** |
| **B** Fragile/Weakness ≤ 2 | ps_base: S1, Defense = **2**. ps_op: S2 = **1**. Others **0**. **PASS** |
| **C** conditional dmg ≤ +20% | Knuckle +20% max, Best Seat +20% max, Bought and Sold +20%, Encore +15%, Curtain Call +15%. Fixed DoT is excluded (new note). **PASS** |
| **D** 3 passive effects | 6 Identities × 3 effects, listed one per line in §f. **PASS** (new rule) |
| **E** 3 elements | bd_base Tanah/Es/Cahaya · bd_gk Petir/Api/Cahaya · ps_base Api/Bayangan/Angin · ps_op Air/Bayangan/Angin · wm_us Bayangan/Cahaya/Tanah · wm_base Angin/Es/Bayangan. **PASS** |
| **F** Unique Charge 1:1 | Broker passive 3 and Usher passive 2 give the Unique Charge directly; Charge conversion unchanged. **PASS** |
| **G** Unbreakable coins | No coin changes → **no roll** (nothing to randomize). Existing S2 sets: Punchline 1/3, Knuckle 2/3, House Lights 1/2, Bought and Sold 2/3, Severed Cue 0/3. No S1/Defense coins. **PASS** |
| 1 main + 1 support | All mains are from the 4. ps_base has Dread + Weakness + Strung = **pre-existing exception** (Strung links with Severed Cue), kept. |
| 2 Potency per tier | 3/6/8 + 1 Count on every Identity attack skill; passive inflict 3 + 1 (bd_base). Shieldwall exempt (support). **PASS** |
| 3 Clash/Coin Power ≤ +2 | Gate fixed +3 → +2. Overcharged Gate Clash +3 = the allowed spend-all S3 exception. Usher passive +1 counts toward the receiving skill's +2 (fixes Bought and Sold possibly reaching +3). Best Seat "Base +1 per Spotlight" is a pre-existing spend-all, noted. **PASS** |
| 4 cost/thresholds | Thresholds: "has X", 6+ Potency, 2+ Count. **PASS** |
| 5 Charge budget | Passives: Doorman +1/turn, Usher ≤ +1/turn, Broker ≤ +1/turn. Bought and Sold On Kill +2 = kill-reward exception (wording in §d). **PASS** |
| 6 hard control | All sources in §h have a boss replacement; Panic immunity added; Thunder Rush flagged (unused). **PASS** |
| 7 Defense | One condition and one Clash Win reward each; Usher condition reworded. **PASS** |
| 8 team-exclusive buff | Pledge only. Usher passive 1 is a conditional, not a status. **PASS** |
| 9 sidegrade | HP and Defense unchanged: gk +5% HP vs base, us +4%, op −4%. ★1 passives are simple; ★2/★3 passives link resources and allies. **PASS** |
| 10 Atk Weight | Only S3 (Overcharged Gate 3, Encore 3, Curtain Call 3). **PASS** |
| 11 Speed vs HP | gk 2–4 (slower, more HP), us 4–7 (slower, more HP), op 3–6 (same, −4% HP). **PASS** |
| 12 healing ≤ 10% | Keepsake team HP 261 → 26/turn cap. Broker ≤ 9/turn plus Encore ≤ 36 about once per 3 turns ≈ 12/turn → ≈ 21/turn. Shields are not healing. **PASS** |

New `status_reference` lines: none (all reused). Only new text: the "fixed damage" glossary line and the new Dread/Inspired/Burn/Bleed/Fracture tooltips (§a).

---

## k. Open questions (max 2)

1. **Who counts as "boss" for hard control?** Today `isBoss` also catches Garrick and the Usher (≥ 700 HP). Recommended: only Ossian (Chorus/boss), using an explicit `boss` flag; mini-bosses can be Stunned or Seated, with 1 turn of immunity.
2. **Mirror Twins:** a reflected player skill inflicts ⅓ Potency, Count 2 (about today's values), so that enemy numbers stay unchanged. OK?
