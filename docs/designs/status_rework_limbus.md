# Status rework: Limbus-style DoT (Burn, Bleed, Fracture, Dread)

Spec by balance-unit · 2026-12-17 · Status: **DRAFT, needs owner decisions (§g)**. No code changed.

Owner decision (translated): copy Limbus Company's DoT system. Dread = Sinking, Fracture = Rupture, with the same
maths and mechanics as Limbus. Burn, Bleed, Fracture and Dread are the main debuffs of Patchwork Company, and every
Identity and enemy from now on inflicts them. The standard amount per skill is Skill 1 = 3 Potency + 1 Count,
Skill 2 = 6 + 1, Skill 3 = 8 + 1. The owner's diagnosis is that Identity effects are too weak and that this is why
the Keepsake team loses to the boss.

Sources read: `CLAUDE.md`, `docs/balancing_rules.md`, `docs/status_reference.md`, `docs/skills_reference.md`,
`docs/design_history/{status_and_speed,status_dictionary_and_rules,identity_keepsake}.md`, `g3_data.js`, `g3_core.js`,
`g3_flow.js`, `g3_ident.js`, `g3_enemies.js`.

---

## 0. What the game does today (findings)

| Topic | Current code |
|---|---|
| Data model | Every status is `{p, c}` (Potency, Count). `add()` adds Potency and Count to an existing status. Caps: 99, or 60 for % statuses. A fresh status gets `c = max(1, cnt)`. Already a Limbus model. |
| Burn | Triggers at the **start** of the turn (`startTurn`): `dmg(Potency)` and Count −1. Bypasses Shield and every modifier. |
| Bleed | Triggers **once per action** (`act()`), before the unit acts: `dmg(Potency)` and Count −1. Bypasses Shield. |
| Fracture | Triggers on every coin hit (`coinHit`): Potency is **added to the coin's damage before Shield** and Count −1. Already very close to Rupture. |
| Dread | Two parts. At the start of the turn the unit loses Resolve equal to Potency, with no Count change. Each coin hit takes Count −1. At Count 0 it **erupts** for Potency × 2 damage and −10 Resolve. Not Limbus Sinking. |
| SP equivalent | **Resolve** runs from −45 to +45 and starts at 0. For allies, Heads% = 50 + Resolve. Clash Win and kills give +10; an ally death gives −10 to the rest of the team. A unit at −45 at the start of a turn **Panics** (cannot act that turn) and resets to 0 the turn after. **Enemies also have Resolve**, but it only feeds Panic: enemy Heads% is a fixed value (`EDEF.heads`), and enemies never gain Resolve. |
| Panic on bosses | No boss check. Ossian can Panic from Last Laugh, Encore or −45 Resolve, which breaks guideline 6. |
| Stun on bosses | Unbreakable Gate (base Baldric, Skill 3) applies Stun to Ossian unconditionally, which also breaks guideline 6. A Stunned Ossian loses every remaining slot (4–5 actions) that turn. |
| Skill hook order | `hit1` (the [On Hit] effect) runs **before** the first coin's damage, so a skill triggers its own fresh Fracture on its first coin. |
| UI | The chip shows 2 letters + Potency only (`g3_ui.js:95`). The inspect panel shows "Name P (Count C)" plus the tooltip (`g3_input.js:16`). |
| HP | Players at Lv 12: Baldric 102 / Doorman 107, Patcheson 83 / Broker 80, Whisperwyn 71 / Usher 74 (≈ 255–260 for the team). Enemies at Lv 1: Rowdy 100 and Brat 80. At Lv 11: Rowdy 200, Garrick 950, Usher 910, Ossian **2420**. |

### Measured baseline (boss stage, Lv 12, autoplay, 5 runs per team, scratch logger on `window.DBG`)

| Team | Result | Turns | Ally coin dmg to Ossian | Other dmg to Ossian (Jar shatter, Dread eruptions) | Dmg taken by allies |
|---|---|---|---|---|---|
| Base (bd/ps/wm) | **5/5 VICTORY** | 14–16 | 2250–2380 (≈160/turn) | 210–270 | 150–200 (≈11/turn) |
| Keepsake (gk/op/us) | **2/5 VICTORY** | 13–15 | 1630–2430 (≈150–170/turn) | 125–195 | 210–355 (≈20/turn) |

**Diagnosis:** Keepsake does about the same damage as the base team but **takes about twice as much**. Ossian
phase 1 lands 19–20 hits on Keepsake and 11–14 on base. The base team wins because of mitigation and control:
Shieldwall (Shield 12 to every ally + Taunt), Protection 30%, a Gate Stun on Ossian that has no boss exception,
Resolve +10 at the start, and Severed Cue's cancel. The owner is right that Keepsake effects are too weak, but
specifically because **their conditional effects never fire**. Keepsake's `frac(t,1)` gives Fracture 1/1, which
the same skill's first coin consumes at once, so "6+ Fracture" (Stun, Base +2, Panic) and "5+ Fracture" are
practically unreachable. Raising Fracture to 3/6/8 and re-anchoring the thresholds fixes that. §e and §f cover
what this does and does not fix.

---

## a. Current vs new mechanics (the 4 main statuses)

Shared rules (new):

- **Potency** is strength and **Count** is the number of triggers. The status ends at Count 0, and its Potency is lost with it.
- **Inflict X Status** adds Potency +X. If the target had none, Count starts at 1. **+N Status Count** adds Count +N. If the target had none, Potency starts at 1.
- **The standard line "Inflict X Status and +1 Status Count" counts as one inflict.** On a fresh target the result is **X Potency / 1 Count**. On a target that already has the status it adds **+X Potency / +1 Count**. This is exactly the current `add(t,k,X,1)` call. The Limbus-literal alternative (fresh target = X/2) is open question Q3.
- **Fixed damage:** status damage ignores Strength, Weakness, Protection, Fragile, type and element weakness and level difference. Shield still absorbs it, as Limbus Shield absorbs all HP damage. It shows as its own damage number in the status colour.
- **Caps (recommended for Chapter 1–2):** Potency 20, Count 10 per status. Limbus uses 99/99 (open question Q4). The reason is that Burn and Bleed Potency never decays. With up to 6 ally skills per turn, uncapped Bleed on Ossian reaches 99 within about 4 turns, which works out to about 500 damage per turn.
- **Order inside one coin (Limbus order):** coin damage → Shield → **status trigger (Fracture/Dread on the target)** → that coin's [On Hit]/[Heads]/[Coin N] effects. Engine: add a per-target `aa(s,t,x)` hook (**[After Attack]**) that runs after the skill's last coin, once for every target that was hit. Do not reorder `hit1`, because that would change every existing [On Hit] Fragile/Weakness.

| Status | Today | New (Limbus) | Trigger | Decay | Stacking | Tooltip (new, English) |
|---|---|---|---|---|---|---|
| **Burn** | Turn start, dmg = P, C −1 | **Turn end**: fixed dmg = Potency, then Count −1 | Turn end (in `runTurn`, before turn-based Counts tick) | −1 Count per turn | +P / +C, caps 20/10 | At the end of the turn, take fixed damage equal to Potency, then Count −1. |
| **Bleed** | Once per action, dmg = P, C −1 | **Each attack coin this unit strikes with**: fixed dmg = Potency, then Count −1 | In `strike()`, before each coin of the afflicted attacker, including Cracked strike-backs and Counter strikes. Not on clash rolls and not on Guard/Evade. | −1 Count per coin | +P / +C | Each time this unit strikes with an attack coin, take fixed damage equal to Potency, then Count −1. |
| **Fracture** (= Rupture) | Coin hit: +P added to coin dmg (before Shield), C −1 | **Each coin hit**: fixed dmg = Potency (separate number), then Count −1 | `coinHit`, after the coin's damage | −1 Count per hit | +P / +C | When hit by a coin, take fixed damage equal to Potency, then Count −1. |
| **Dread** (= Sinking) | Turn start: −P Resolve. Each hit: C −1. Count 0 → erupt P×2 | **Each coin hit**: lose Resolve = Potency, then Count −1. **At −45 Resolve** (or Panicking) it deals fixed damage = Potency instead. | `coinHit`, after the coin's damage | −1 Count per hit | +P / +C | When hit by a coin, lose Resolve equal to Potency, then Count −1. At −45 Resolve, take fixed damage equal to Potency instead. |

Removed: Dread's start-of-turn Resolve loss and the **eruption** (Potency × 2). Inspired's "ignore Dread" becomes
"Dread hits do not lower this unit's Resolve (Count still −1)".

UI and tooltips:

- The chip for the 4 DoTs shows Potency large and Count small (for example `6·2`). Other chips stay as they are.
- Inflict popups read "Fracture +6 (+1)". Trigger popups show the fixed damage number in the status colour, and Dread shows "−6 Resolve".
- The inspect panel stays "Fracture 6 (Count 2)" with the new tooltip.
- `tools/gen_docs.py` regenerates `status_reference.md`. A new glossary line is needed for "fixed damage": *Fixed damage ignores Strength, Weakness, Protection, Fragile, weaknesses and level. Shield still absorbs it.*

Self-consumption note: the standard Fracture/Dread inflict sits on **[After Attack]**, so a skill never consumes its
own stack. One skill sets it up and the next ally hit cashes it. That is the team play the Keepsake kit already
describes. Burn and Bleed use [On Hit], because their trigger is not "being hit".

---

## b. Dread / Sinking

The game already has the Sanity equivalent: **Resolve** (−45 … +45, Heads% = 50 + Resolve, Panic at −45).

### Recommendation (A): faithful Sinking on Resolve, for allies and enemies

1. Each coin hit on a unit with Dread makes it lose Resolve equal to Potency, then Count −1.
2. If the unit is at −45 (or Panicking), the hit deals **fixed damage = Potency** instead. This is Limbus Gloom damage for units at minimum SP.
3. **Enemy Heads% = base Heads + Resolve** (clamped to 5–95%), the same rule as allies. Enemies also gain **+10 Resolve on Clash Win** and on a kill, as allies do and as Limbus enemies gain SP. Without this, Dread against enemies only matters at −45.
4. Fodder and mini-bosses: −45 at turn start → Panic (existing rule), then reset to 0. Panic grants 1 turn of Panic immunity (new, guideline 6).
5. **Bosses (guideline 6 replacement):** Resolve cannot go below **−25** (Shaken), and they never Panic from Resolve. While at −25, Dread hits deal the fixed damage. Skills that "make the target Panic" give bosses **+2 Count of the skill's main status** instead.

Impact: Dread becomes a Limbus Sinking team tool. It weakens enemy coins and clash odds, then turns into damage.
Ossian at −25 has 30% Heads instead of 55%. That helps the base team beat **Appraisal** (which shatters Jars),
which is how the boss fight is meant to be solved. Engine work is medium: `headsPct` for enemies, enemy Resolve
gain, a boss floor and Panic immunity. The risk is that enemy Resolve now matters in every battle. Enemy deaths
already cost the remaining enemies −10 Resolve, which becomes −10% Heads, so 5-enemy waves get easier as they
thin out. The +10 on Clash Win balances that.

### Alternative (B): enemies have no Resolve, like Limbus Abnormalities

Dread on an **ally** works as in A. Dread on an **enemy** always deals fixed damage = Potency per hit and never
touches Resolve or Heads.

Impact: the smallest engine change, and no change to enemy Heads. But Dread becomes a reskin of Fracture against
enemies, and the base Patcheson/Whisperwyn payoffs ("Shaken", "Panic") stop working on enemies. Those would need
Potency/Count thresholds instead. Not recommended, because it throws away the one status that makes the base trio
different from Keepsake.

---

## c. The new inflict standard

| Tier | Main status per skill | Where it sits | Fresh target | Existing stack |
|---|---|---|---|---|
| Skill 1 | Inflict **3** + **1 Count** | Fracture/Dread: [After Attack], once per target hit. Burn/Bleed: [On Hit], first hit per target. | 3 / 1 | +3 / +1 |
| Skill 2 | Inflict **6** + **1 Count** | same | 6 / 1 | +6 / +1 |
| Skill 3 | Inflict **8** + **1 Count** (to **every** target with Atk Weight) | same | 8 / 1 | +8 / +1 |
| Defense | ≤ **3** + 1 Count, only as its single Clash Win reward | Clash Win | 3 / 1 | +3 / +1 |
| Conditional bonus | At most **one** per skill: **+1 Count** (or +1 Count per X resource, max +2 on Skill 3) | any trigger | – | – |
| Support skills (no target) | Exempt (for example Shieldwall) | – | – | – |

A skill whose coins never hit (every coin broken) inflicts nothing.

### Damage sanity (what one inflict is worth)

With per-hit decay and +1 Count per skill, **one inflict of Fracture/Dread ≈ one trigger of its Potency** on the
next hit. Potency only builds up while Count stays above the number of incoming hits, which is why Count is the
team resource in Limbus Rupture.

| Case | Result | % of HP | Verdict |
|---|---|---|---|
| Fracture 8/1 on a Rowdy (100 HP, Lv 1), next ally skill has 3 coins | coin 1 +8, then the status ends | 8% | Sane |
| Same with +2 Count support (8/3) | +8 × 3 = 24 | 24% | Strong but earned. This is the Keepsake payoff. |
| Skill coin damage for comparison (50% Heads) | S1 3/+4/2 ≈ 12, S2 4/+3/3 ≈ 21, S3 5/+4/3 ≈ 27 | – | The standard adds **+25–30%** per skill |
| Enemy Fracture at the **full** owner table on Usher Whisperwyn (74 HP): 4 Rowdy skills/turn × 3–6 | up to ≈ 24/turn | ≈ 32%/turn | **Not sane**, see below |
| Uncapped Bleed on Ossian from a future 6-skill Bleed team (≈ +29 Potency, +6 Count/turn vs ≈ 5 coins/turn) | Potency 99 by turn 4 → ≈ 500/turn | 20%/turn | **Not sane** → cap 20 (≤ 100/turn) |

**Scaling proposal (keeps the owner's numbers as the Identity baseline):**

1. **Identities use the owner table as written.** There are no HP changes for players or enemies.
2. **Enemies use a reduced table**, because player HP (70–110) is about half of a Limbus Sinner's. Fodder (Hum): S1 1+1, S2 2+1. Mini-boss (Murmur) and Chorus/boss: S1 2+1, S2 3+1, key skill 4+1, S3 (AoE) 4+1 to each target. This keeps enemy DoT totals equal to today's (old P × C ≈ new P), so all of the gain goes to the player, which is what the owner asked for. With the full table on enemies, incoming damage in the boss fight rises from ≈ 11–20/turn to ≈ 40–55/turn, which would flip the base team to losing as well. This is open question Q1.
3. **Caps of Potency 20 / Count 10** per status (Q4).
4. **Mirror Twins**: a reflected player skill inflicts **half** Potency (rounded down). Mirrors copy player skill hooks, so without this they would hit players with Identity-sized numbers.

---

## d. Rule changes needed in `docs/balancing_rules.md` (proposed text only; the file itself is not edited)

**Guideline 1** (replace):
> 1. One main status per Identity, chosen from **Burn, Bleed, Fracture, Dread**, plus at most one supporting status (any other status). (Keepsake team: Fracture main, Electroplate support.) Enemies also use one of the four as their main status.

**Guideline 2** (replace; conflicts with the owner table: the old caps S1 ≤ 2, S2 ≤ 3, S3 ≤ 5, Defense ≤ 2 are all below 3/6/8):
> 2. Main status per skill: Skill 1 inflicts 3 Potency and +1 Count, Skill 2 inflicts 6 and +1 Count, Skill 3 inflicts 8 and +1 Count (every target). Defense ≤ 3 and +1 Count, only as its Clash Win reward. At most one conditional bonus per skill, worth +1 Count (Skill 3: up to +2 Count when it spends a resource). Fracture and Dread are inflicted on [After Attack]; Burn and Bleed on [On Hit]. Enemies use the reduced table: fodder 1/2, mini-boss and boss 2/3/4 (+1 Count each). Status caps: Potency 20, Count 10.

**Guideline 4** (append):
> Status thresholds: "has X" (any), **6+ Potency** (an S2 or S3 landed), **10+ Potency** or **2+ Count** (stacked with team support). Read thresholds on [On Use], because the skill's own coins consume the stack.

**Guideline 6** (replace the threshold part):
> 6. Hard control (Stun, Seated, Panic) only from Skill 3, or from a high threshold (**2+ Count** of the main status, **Shaken**/−45 Resolve). The target is immune for 1 turn afterwards (Panic included). Bosses never receive hard control: the replacement is **+2 Count of the skill's main status**. Bosses cannot drop below −25 Resolve.

**Rule C** (append a clarification):
> Fixed damage from Burn, Bleed, Fracture and Dread is not a conditional damage increase and does not count toward the +20% limit.

**"Statuses in use" summary** (replace the first sentence): Main DoT statuses (Potency/Count, fixed damage): Burn
(turn end), Bleed (per attack coin), Fracture (per hit), Dread (per hit: Resolve, fixed damage at −45).

Existing thresholds that break under 3/6/8 are listed in §e: "3+ Fracture", "4+ Dread", "5+ Fracture",
"6+ Fracture" (Stun/Panic/Base +2), "+5% per Fracture", "Dread erupts".

---

## e. Per-skill change table

Format: old → new. "A.A." = [After Attack]. Unchanged lines are left out. Coin counts, Unbreakable coins and
elements are unchanged everywhere.

### Base Baldric (`bd_base`), main **Fracture**, support Stun

| Component | Old | New |
|---|---|---|
| S1 Shoulder Check | [On Hit] Fracture 2 (Count 2) | **[After Attack] Inflict 3 Fracture and +1 Fracture Count.** (Shield clause kept.) |
| S2 Shieldwall | support | Unchanged (support skill, exempt from the standard) |
| S3 Unbreakable Gate | [On Use] If Fracture 3+, consume all: Coin Power +1 per 2 (max **+3**). [On Hit] Stun. | [On Use] **If the target has Fracture, consume it all: Coin Power +1 for every 4 Potency consumed (max +2).** [On Hit] Inflict Stun (**bosses: +2 Fracture Count instead**). **[After Attack] Inflict 8 Fracture and +1 Fracture Count.** Also fixes guideline 3 (+3 → +2) and guideline 6. |
| Passive The Hero Who Came | [Clash Win] attacker gains Fracture 3 (Count 2) | [Clash Win] **Inflict 6 Fracture and +1 Fracture Count** on the attacker |

### Base Patcheson (`ps_base`), main **Dread**, support Weakness (Strung is a pre-existing third status; see rule check)

| Component | Old | New |
|---|---|---|
| S1 Pie to the Face | [Tails] If the target has Dread, each Tails coin inflicts Dread +1 | **[After Attack] Inflict 3 Dread and +1 Dread Count.** [Tails] Each Tails coin that hits makes the target lose 3 Resolve. (Weakness kept.) |
| S2 Punchline | [Coin 3] If 4+ Dread, Strung 3 | **[After Attack] Inflict 6 Dread and +1 Dread Count.** [Coin 3] If the target was **Shaken** when this skill was used, inflict Strung 3 (1 action). |
| S3 Last Laugh | [Coin 4] If 4+ Dread → Panic | **[After Attack] Inflict 8 Dread and +1 Dread Count.** [Coin 4] If the target is **Shaken**, it falls into Panic for 1 turn (**bosses: +2 Dread Count instead**). |
| Defense, Passive | – | Unchanged ("immune to Dread" stays) |

### Base Whisperwyn (`wm_base`), main **Dread**, support Strung

| Component | Old | New |
|---|---|---|
| S1 Whisper Dart | Dread 3 (Count 2). If 4+ Dread: Coin Power +1. | **[After Attack] Inflict 3 Dread and +1 Dread Count.** [On Use] If the target has Dread, Coin Power +1. |
| S2 Severed Cue | Strung → inflict Dread = its Potency, cancel | **[After Attack] Inflict 6 Dread and +1 Dread Count.** [On Hit] If the target has Strung, consume it, **+1 Dread Count**, and cancel its next action. |
| S3 Curtain Call | [Heads] 4+ Dread → +15%. Erupt → Stun. | **[After Attack] Inflict 8 Dread and +1 Dread Count** on each target. [Heads] Coins that hit a **Shaken** target deal +15% damage. **Targets that reach −45 Resolve during this skill are Stunned (bosses: +2 Dread Count instead).** |
| Passive Threadseer | Dread erupts → Poise 1 | **Once per turn, when Dread brings an enemy to −45 Resolve or deals fixed damage, this unit gains Poise 1.** |

### Keepsake Doorman Baldric (`bd_gk`, ★2), main **Fracture**, support Electroplate

| Component | Old | New |
|---|---|---|
| S1 Live-Wire Gaff | [On Hit] Fracture 1. If 3+ Fracture: Clash +1. | **[After Attack] Inflict 3 Fracture and +1 Fracture Count.** [On Use] If the target has Fracture, Clash Power +1. (Charge and Electroplate kept.) |
| S2 Knuckle Dynamo | +5% per Fracture (max 20%). [On Hit] Fracture 1. [Coin 3] Electroplate → Fracture +2. | [On Use] **Damage +10% for each Fracture Count on the target (max +20%).** **[After Attack] Inflict 6 Fracture and +1 Fracture Count.** [Coin 3] If the target has Electroplate, **+1 Fracture Count**. |
| S3 Overcharged Gate | 6+ Fracture → Base +2. [On Hit] Fracture 2. [Coin 3] 6+ → Stun. [Clash Lose] self Fracture 2. | [On Use] **If the target has 2+ Fracture Count, Base Power +2.** **[After Attack] Inflict 8 Fracture and +1 Fracture Count** (each target). [Coin 3] **If the target had 2+ Fracture Count, inflict Stun (bosses: +2 Fracture Count instead).** [Clash Lose] This unit gains 3 Fracture. (Charge, Electroplate and Protection kept.) |
| Defense, Passive | – | Unchanged |

### Keepsake Usher Whisperwyn (`wm_us`, ★2), main **Fracture**, resource Spotlight

| Component | Old | New |
|---|---|---|
| S1 Ticket Stub | [On Hit] Fracture 1. [Clash Win] Fracture +1. | **[After Attack] Inflict 3 Fracture and +1 Fracture Count.** [Clash Win] **+1 Fracture Count.** |
| S2 House Lights | [On Hit] Fracture 2. [Clash Win] Fracture +1. | **[After Attack] Inflict 6 Fracture and +1 Fracture Count.** [Clash Win] **+1 Fracture Count.** |
| S3 Best Seat in the House | 5+ Fracture → Coin +1. [On Hit] Fracture = Spotlight spent. +5% per Fracture (max 20%). Boss: Fracture +3. | [On Use] If the target has **2+ Fracture Count**, Coin Power +1. **[After Attack] Inflict 8 Fracture and +1 Fracture Count; +1 more Count if 3+ Spotlight was spent.** [Coin 3] **+10% damage per Fracture Count (max +20%).** Seated as before; **bosses: +2 Fracture Count instead.** |
| Defense Please Remain Seated | Attacker 3+ Fracture → Clash +2 | Attacker **has Fracture** → Clash +2 |
| Passive House Lights Down | targets with 3+ Fracture | targets **with Fracture** |

### Keepsake Broker Patcheson (`ps_op`, ★3), main **Fracture**, support Weakness

| Component | Old | New |
|---|---|---|
| S1 Appraisal | [On Hit] Fracture 1 | **[After Attack] Inflict 3 Fracture and +1 Fracture Count.** |
| S2 Bought and Sold | [On Hit] Fracture 1 + Weakness. [Coin 3] 5+ Fracture → +20% and Keepsake spend. | [On Hit] Weakness 10% (1 turn). **[After Attack] Inflict 6 Fracture and +1 Fracture Count.** [Coin 3] If the target had **6+ Fracture** when this skill was used: +20% and the Keepsake spend as before. |
| S3 Encore of Strangers | [Heads] Fracture 1 per coin. 4+ → +15%. [Coin 5] 6+ → Panic. | **[After Attack] Inflict 8 Fracture and +1 Fracture Count** (each target). [Heads] If the target had Fracture when this skill was used, +15%. [Coin 5] If it had **2+ Fracture Count**, Panic (**bosses: +2 Fracture Count instead**). |
| Defense, Passive | – | Unchanged |

**Keepsake vs Ossian, stated plainly.** After this rework Keepsake's conditionals fire. "Has Fracture" is true
after almost any ally skill, and the 2+ Count gates are reached through the Count sources: Knuckle Coin 3
(Electroplate), Usher Clash Win, Best Seat, and the boss replacements. Against Ossian, Stun, Seated and Panic all
become **+2 Fracture Count**, so Keepsake converts control into damage instead of mitigation. That raises damage
by an estimated +17% (§f) but **does not remove the defence gap** measured in §0. If autoplay stays below 4/5,
apply **optional lever L1**: Knuckle Dynamo gains "[Clash Win] Keepsake allies gain Protection 10% (1 turn)". This
would be the Doorman's 2nd rule-A component, still within the limit. Lever L2, raising the Broker heal from 3 to
4 HP per Keepsake, is the fallback; check guideline 12 first.

### Enemies (reduced table; main status in bold)

| Enemy · skill | Old | New |
|---|---|---|
| Rowdy · Pipe Down (T1) | Fracture 1 (C2) | **A.A. 1 Fracture +1 Count** |
| Rowdy · Heavy Pipe (T2) | Fracture 2 (C2) | **A.A. 2 Fracture +1 Count** |
| Brat · Nut Shot (T1) | Bind 1 | Bind 1 + **A.A. 1 Fracture +1 Count** |
| Brat · Pebble Spray | Bind 1 (Heads, once) | Unchanged |
| Drowned · Brackish Spit (T1) | Bleed 1 (C2) | **[On Hit] 1 Bleed +1 Count** |
| Shade · Hush Claw (T1) | Dread 1 (C2); [Heads] had Dread → +1 | **A.A. 1 Dread +1 Count**; [Heads] had Dread → **+1 Dread Count** (once) |
| Shade · Hush Lunge (T2) | Dread 2 (C2) | **A.A. 2 Dread +1 Count** |
| Garrick · Live Wire Hook | Bind 1 | Bind 1 + **A.A. 2 Fracture +1 Count** |
| Garrick · Knuckle Dynamo | Bind per Heads, Coin 2 Stun at Bind 2+ | Kept + **A.A. 3 Fracture +1 Count** |
| Garrick · Overcharged Dynamo (AoE) | Bind 1 | Bind 1 + **A.A. 4 Fracture +1 Count** each |
| Tidecaller · Tendril Lash | Bleed 1 (C2); Coin +2 per 3 Bleed (P+C), max +4 | **[On Hit] 2 Bleed +1 Count**; Coin Power +2 if the target has Bleed, +4 if it has 4+ Bleed |
| Tidecaller · Undertow | Bind 2, Bleed Count +1 | Bind 2, **3 Bleed +1 Count** |
| Usher · Ticket Punch | Weakness 10% | Weakness kept + **A.A. 2 Fracture +1 Count** |
| Usher · Take a Seat | Seated, Fragile | Kept + **A.A. 3 Fracture +1 Count** |
| Echo · Stampede | Bind 1 | Bind 1 + **A.A. 2 Dread +1 Count** (Mimic copies no effects: unchanged) |
| Mirror Baldric · Glass Cleave | Fracture 1 (C2) | **A.A. 2 Fracture +1 Count** |
| Mirror Patcheson · Joke's on You | Weakness, Tails −3 Resolve | Kept + **A.A. 2 Dread +1 Count** |
| Mirror Whisperwyn · Silver Wire | Bind 1, Coin 2 Bleed 1 (C2) | Bind 1, Coin 2 (if faster) **2 Bleed +1 Count** |
| Mirrors · reflected player skill | full effects | **half Potency** (round down) |
| Ossian · Appraisal (key) | Clash Win: −10 Resolve, Bleed 1 (C2) | Clash Win: −10 Resolve, **4 Bleed +1 Count** |
| Ossian · Haggle | Bleed 1 (C2) | **2 Bleed +1 Count** |
| Ossian · Bought and Sold | −5 Resolve | Unchanged |
| Ossian P2 · Silk Rend | Bleed 2 (C2), Fragile | **3 Bleed +1 Count**, Fragile kept |
| Ossian P2 · Final Offer | Bleed 1 (C2) | **3 Bleed +1 Count** |
| Ossian P2 · Encore (AoE) | Dread 2 (C2) each | **A.A. 4 Dread +1 Count** each |

Burn has no Chapter 1 user. `ashen_claw` and the legacy Loom skills (Volt Cleave, Crimson Crescent, Firecracker
Card, Grand Volley, Frost Wire, Garrote, …) are not in any current deck. Convert them with the same table when they
come back.

---

## f. Expected impact

Assumptions: 6 ally skills per turn from turn 4. The average standard Potency per skill is (3×3 + 2×6 + 1×8)/6 ≈ **4.8**.
About 85% of ally skills target Ossian. Numbers are per turn against Ossian.

| | Base team now | Base team new (A) | Keepsake now | Keepsake new |
|---|---|---|---|---|
| Coin damage to Ossian | ≈ 160 | ≈ 160–175 (more clash wins at Ossian 30% Heads) | ≈ 150–170 | ≈ 155–170 |
| Status damage to Ossian | ≈ 10 (Dread eruptions) | ≈ 28 (Dread at −25 floor ≈ 19, Fracture ≈ 9) | ≈ 8 (Fracture 1/1) | ≈ 36 (5 × 4.8 + ≈ 2 extra Count × 6) |
| Net change | – | **≈ +11% damage, ≈ −15–20% damage taken** (Ossian Heads 55 → 30) | – | **≈ +17% damage** |
| Turns to win | 14–16 | ≈ 12–13 | 13–15 (if alive) | ≈ 12 |
| Damage taken | ≈ 11/turn | ≈ 9/turn | ≈ 20/turn | ≈ 20/turn, but ≈ 45 HP less in total from 2 fewer turns |
| Win rate (autoplay) | 5/5 | ≈ 5/5, **too easy?** | 2/5 | **≈ 3–4/5**; add lever L1 if < 4/5 |

If the base Gate's boss Stun is replaced (guideline 6, Q5), the base team loses its biggest mitigation and its
damage taken rises an estimated +25–35%. Ship that as a separate step after these numbers are measured.

### Risks

1. Burn/Bleed Potency never decays, so it snowballs. The caps (Q4) bound it.
2. Enemy Heads tied to Resolve (option A) changes every battle (b1–b7, side stages, farms). Re-test everything.
3. Mirror reflections copy player hooks. They need the half-Potency rule.
4. `autoPlan` / `expDmg` ignore status value, so autoplay undervalues the DoT teams. Add Potency × min(Count, coins) to `expDmg` for targets carrying the attacker's main status.
5. Hook order: use a new `aa` ([After Attack]) hook. Do not move `hit1`, or every [On Hit] Fragile/Weakness shifts.
6. Bosses at Dread −25: Ossian at 30% Heads may make phase 1 Jar-breaking trivial for the base team.
7. Panic immunity is new code. Without it, Dread can chain-Panic fodder.

### Tests for engine-unit

- `python3 tools/gen_docs.py`, then `python3 build_g3.py`, then `python3 tests/t_err.py` (must print `[]`).
- `python3 tests/t_bal.py b1 b4 boss` and `python3 tests/t_bal_us.py b1 b4 b5 boss`, **5 runs each for `boss`**. Targets: base ≥ 4/5, Keepsake ≥ 4/5. Record turns and damage taken (the logger approach in §0: `window.DBG` totals per source).
- `tests/t_side.py`, `t_hub.py`, `t_id2.py`, `t_gacha.py` for regressions. Also b7 Mirror Twins within the 8-turn limit.
- Scripted unit checks through `__PW`:
  - Fracture 6/1 plus a 2-coin hit → only coin 1 gets +6, then the status is gone.
  - Bleed 3/2 plus a 3-coin attack by the afflicted unit → 2 triggers.
  - Burn ticks at turn end, not at turn start.
  - Dread at −45 → fixed damage, not Resolve.
  - Boss floor at −25, and no boss Panic.
  - Caps at 20/10.
  - Shield absorbs the fixed damage.
  - The chip shows `P·C`.

---

## Rule check (this rework, all 6 Identities)

| Rule | Result |
|---|---|
| A Strength/Protection ≤ 2 components | Doorman 1 (S3), or 2 with L1 · Usher 1 (S2) · Broker 2 (S2, S3) · Patcheson 0 · Whisperwyn 0: **PASS**. Base Baldric: Shieldwall + Gate (Protection) + passive (Strength) = **3, a pre-existing violation**, not touched here. Flagged for a later fix. |
| B Fragile/Weakness ≤ 2 | Patcheson 2 (S1, Defense) · Broker 1 (S2) · others 0: **PASS** |
| C conditional damage ≤ +20% | Knuckle Dynamo max +20% · Best Seat max +20% · Bought and Sold +20% · Encore +15% · Curtain Call +15%: **PASS** (fixed DoT damage excluded by the new note) |
| D passive effects | Doorman 1, Usher 1, Broker 2: unchanged, **PASS** (★1 has no limit) |
| E 3 elements | Unchanged, **PASS** |
| F Unique Charge 1:1 | Unchanged, **PASS** |
| G Unbreakable coins | No coin changes, so **no roll needed**. Current S2 sets: Punchline 1/3, Knuckle 2/3, House Lights 1/2, Bought and Sold 2/3, Severed Cue 0/3; no S1/Defense coins: **PASS** |
| 1 main + 1 support | All Identities have a main status from the 4. Base Patcheson has Dread + Weakness + Strung = **pre-existing exception** (Strung is the trio link with Severed Cue); kept. |
| 2 Potency per tier | New table applied to every attack skill: **PASS**. Exception: Shieldwall (support skill, exempt). |
| 3 Clash/Coin Power ≤ +2 | Gate fixed from +3 to +2: **PASS**. Best Seat "Base Power +1 per Spotlight (max +5)" is pre-existing, from an S3 spend-all; noted. |
| 4 resource cost / thresholds | Thresholds moved to "has X", 6+ Potency and 2+ Count: **PASS** |
| 5 Charge budget | Unchanged, **PASS** |
| 6 hard control | Boss replacement (+2 Count) added to Gate, Last Laugh, Curtain Call, Overcharged Gate and Encore; Best Seat converted. Panic immunity added: **PASS** after this spec |
| 7 Defense | Unchanged (Usher condition reworded): **PASS** |
| 8 team buff | Pledge only: **PASS** |
| 9 sidegrade HP/Defense | Unchanged, **PASS** |
| 10 Atk Weight | Unchanged, **PASS** |
| 11 Speed vs HP | Unchanged, **PASS** |
| 12 healing ≤ 10% | Unchanged (re-check only if lever L2 is used): **PASS** |

New status definitions for `status_reference`: none. All four statuses are reused with the new tooltips from §a.
The only new term is the "fixed damage" glossary line.

Lore fit (`story_guide` §2): Resolve is the tension of a person's String. Dread loosens it until it frays into
real harm, and Fracture is cracks running through Loomtech brass and porcelain. Tooltips stay mechanical.

---

## g. Open questions for the owner

1. **Enemy amounts:** should enemies use the reduced table (fodder 1/2, mini-boss and boss 2/3/4, +1 Count)? This is recommended. Or the full 3/6/8, which roughly triples incoming damage?
2. **Dread on enemies:** A (lowers enemy Resolve and Heads, boss floor −25; recommended) or B (fixed damage only)?
3. **Fresh target:** "3 + 1 Count" gives 3/**1** (recommended, simple) or the Limbus-literal 3/**2**?
4. **Caps:** Potency 20 / Count 10 (recommended for Chapter 1–2) or Limbus 99/99?
5. **Boss Stun from base Baldric's Gate:** replace it now with +2 Fracture Count (guideline 6), or in a second step after testing?
