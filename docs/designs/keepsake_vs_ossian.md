# Keepsake team vs Ossian: analysis and fix options

Analysis by balance-unit · 2026-12-19 · Status: **DRAFT for the owner**. No game code changed, nothing published ("jangan update").
Experiments ran on patched copies of `battle_test.html` in a scratch folder, never in the repo.

## 1. Measured gap (12 seeds each, Lv 12, autoplay `__PW.autoPlan`, same setup as `t_bal.py` / `t_bal_us.py`)

| | Base team | Keepsake team |
|---|---|---|
| Boss win rate | **12/12** | **6/12** |
| Phase 1 length | 3.9 turns | 4.2 turns |
| Phase 2 length (wins) | 8.1 turns | 8.2 turns |
| Ossian's Resolve in Phase 2 (mean of turn snapshots) | **−35** (Heads 35 %) | **+13**; in every loss it climbs to +40/+45 (Heads 95 %) |
| HP lost to Ossian's coins, whole fight | **~60** (12–99) | **~236** (123–312) |
| Phase 2: Ossian slots that get Clashed / go unopposed | 302 / 73 (80 % Clashed) | 218 / 169 (56 % Clashed) |
| Patcheson's damage in Phase 2 | ~580 | ~225 |
| Fixed damage (Fracture / Dread) in Phase 2 | ~320 | ~400 |
| First to fall | nobody falls | Patcheson 6×, Whisperwyn 2×, Baldric 0× |

Outgoing damage is about the same; the Keepsake team even deals more fixed damage. The fight is lost on **incoming damage**.
Ossian goes unopposed twice as often, with higher Heads, and every Clash he wins gives him +10 Resolve.

## 2. Side by side (Lv 12)

| | Baldric → Doorman | Patcheson → Broker | Whisperwyn → Usher |
|---|---|---|---|
| HP | 102 → 107 | 83 → 80 | 71 → 74 |
| Defense mod | +2 → +2 | 0 → −1 | −2 → −1 |
| Speed | 2–5 → **2–4** | 3–6 → 3–6 | 4–8 (+2 on turn 1) → **4–7** |
| S1 vs Ossian (type × element) | Shoulder Check 0.7 → **Live-Wire Gaff 1.95** | Pie to the Face 0.7 → Appraisal 0.7 | Whisper Dart 1.0 → **Ticket Stub 1.5** |
| S2 vs Ossian | Shieldwall (Shield 12 to all + Taunt) → Knuckle Dynamo 0.7 | **Punchline 1.5 → Bought and Sold 0.7** | **Severed Cue 1.5** → House Lights 1.0 |
| S3 vs Ossian | Unbreakable Gate 0.7, 4/4 Unbreakable → Overcharged Gate 0.7, 1/3 | **Last Laugh 1.5, 4/4 → Encore of Strangers 1.0, 0/5 (Coin +2)** | Curtain Call 1.0, 4/4 → Best Seat 0.7, 1/3 |
| Statuses on the enemy | Fracture → Fracture + Electroplate | **Dread + Weakness 15 % + Resolve −3 (Tails)** → Fracture + Weakness 10 % | **Dread** + Strung → Fracture |
| Team sustain | Shieldwall 36 Shield per use, Protection 30 % for 2 turns (Gate), Hero intercept | Inspired 10 (Last Laugh) | – |
| → Keepsake sustain | Shield 4 when Electroplate pays out, Protection 20 % for 1 turn | Heal 3 per Keepsake per turn (Keepsake was 0 on 52 % of turns) | Shield 8 once per ally per battle |

Ossian: weak to Slash (×1.5) and Lightning (×1.3); resists Blunt (×0.7) and Water (×0.7). The Broker copies Ossian's own style (Water, Blunt), so Ossian resists 5 of his 6 deck cards.

### What is LOST going base → Keepsake
1. **Resolve pressure on the boss.** Base Patcheson and Whisperwyn put Dread on every hit, and Pie's Tails coins take 3 more Resolve. The Keepsake team has **nothing** that lowers an enemy's Resolve. Ossian's Heads stays at 55–60 % and climbs to 95 % as he wins Clashes. This is the main loss.
2. **Clash strength.** Base has three all-Unbreakable 4-coin Skill 3s plus Severed Cue and Punchline (average Clash Power 10–14). Keepsake Skill 1/2 average 6–9 and Encore of Strangers has 0 Unbreakable coins. Base Clashes 80 % of Ossian's Phase 2 slots, Keepsake 56 %.
3. **Defense tools.** Shieldwall (used ~5 times per fight), Protection 30 % for 2 turns, the Gate's boss slot cancel (one Ossian slot less per Gate) and The Hero Who Came.
4. **Patcheson's damage.** Punchline and Last Laugh are Slash (×1.5). The Broker's Skill 1 and 2 are resisted (×0.7).
5. Weakness 15 % on a 3-copy Skill 1 (Pie) became Weakness 10 % on a 2-copy Skill 2. Speed −1 on Baldric and Whisperwyn's top roll.

### What is GAINED
- Fracture from all three units: more fixed damage, and fixed damage ignores Ossian's resistances.
- Live-Wire Gaff (Slash + Lightning, ×1.95): the best Skill 1 against Ossian in the game.
- Buff stealing: the Broker can take back buffs Ossian stole. Small heals and Shields. Spotlight for Coin Power +1.

## 3. Why Ossian in particular punishes the Keepsake kit
- **The snowball.** A Clash winner gains +10 Resolve. Without Dread nothing pulls Ossian back down, so each lost Clash makes the next one more likely to be lost (Heads 60 → 95 %). Every Keepsake loss follows this curve: Resolve 0, 0, 0, then 30, 40, 45, then someone falls.
- **Long Phase 2 with 5 slots.** 1,570 HP and 5 actions a turn. A kit with low Clash Power and little sustain bleeds out. Ossian Clashed or not is the whole fight.
- **Phase 2 wipes debuffs.** Fracture stacks and Electroplate are cleared. The 2+ Count thresholds (Overcharged Gate, Best Seat, Encore) have to be rebuilt. Base loses its Dread stacks too, but it gets Ossian back to −45 within 3 turns.
- **Solo boss.** Atk Weight 3 on Overcharged Gate and Encore of Strangers hits only one target.
- **Resource economy stalls.** Live-Wire auto-spends Charge, so Baldric had 3+ Charge on only 17 % of turns (Overcharged Gate rarely gets its bonus). Ossian has no buffs in Phase 2, so the Broker gains Keepsake mostly from Best Seat and his healing is often 0.

## 4. Autoplay check (test/AI, not balance)
- The AI does not misuse a Keepsake kit as such: Charge, Spotlight and Keepsake are spent automatically by the skills, so there is no timing to get wrong.
- **One bias:** `simWin`/`predict` (`g3_flow.js`) ignores conditional Clash/Coin/Base Power from `use()`. The Keepsake kit leans on these (Live-Wire +1/+1, Ticket Stub +1, Knuckle +2, Spotlight, Best Seat, Brass/Reserve/Remain Seated +2), so the AI underrates its Clashes. On top of that the AI only counts blocking damage aimed at the unit itself (+6), so with a low predicted win chance it prefers an unopposed hit.
- Experiment: AI values blocking any Ossian slot (`v = ed·p + 0.8·p·enemyDmg − (1−p)·3`). Result: Keepsake **8/12** (from 6/12), base 12/12 unchanged. So the AI is a small part of the gap, not the cause.
- Side finding: `g3_flow.js` has a dead branch "Doorman's Duty: Baldric intercepts!" (`chargeGain(b,3)`). It never runs, because `heroGuard` is never set while `bd_gk` is equipped. Harmless, could be cleaned up.

## 5. Fix options (smallest first; all tested on 12 seeds)

Fixed constraints: enemies keep their status amounts, base team unchanged, Identities stay sidegrades. Buffs go on the Keepsake side; nothing in the evidence says Ossian is wrong (base wins 12/12).

### Option A: the Broker copies Ossian's Resolve lines (2 lines)
- Appraisal: add `[Clash Win] The target loses 10 Resolve.` (Ossian's own Appraisal line.)
- Bought and Sold: add `[On Hit] The target loses 5 Resolve.` (Ossian's own Bought and Sold line.)
- **Tested: 7/12.** Ossian's Phase 2 Resolve mean −7, HP lost ~184. Not enough: Appraisal rarely wins its Clash, and Bought and Sold is only 2 of 6 cards.

### Option B (RECOMMENDED): Pawned Laughter gets a Resolve drain tied to Fracture (1 passive line)
Replace Pawned Laughter effect 1 (`At the start of battle, every Keepsake ally gains Pledge 1 (2 turns).`) with:

> When Fracture on an enemy deals damage, that enemy loses 1 Resolve.

Lore: the Broker appraises every crack, and every crack lowers the price. The whole team's Fracture now wears down the boss's nerve, Keepsake style, without adding Dread.
Pledge stays in the kit (Bought and Sold Coin 3, Encore of Strangers).

| Variant | Win rate | Phase 2 length | Ossian Resolve P2 | HP lost |
|---|---|---|---|---|
| Today | 6/12 | 8.2 | +13 | ~236 |
| **B, −1 Resolve per Fracture trigger** | **11/12** | 7.6 | −21 | ~142 |
| B, −2 Resolve per Fracture trigger | 11/12 | 7.2 | −28 | ~100 |
| Base team (reference) | 12/12 | 8.1 | −35 | ~60 |

Recommend **−1** first: same win rate as −2, a fight length close to the base team's, less spill-over into normal fights. −2 is the fallback if real players still struggle.
The one loss (B −2, seed 9) came after the Broker fell; the drain needs the Broker alive.
Side effect: normal enemies driven to −45 Resolve Panic (the generic Resolve rule, same as Dread). Bosses and mini bosses never Panic and their Heads penalty stays capped at −25.

Rule check (Option B, `ps_op` after the change):

| Rule | Result |
|---|---|
| A Strength/Protection to own team ≤ 2 components | PASS: Bought and Sold (Protection), Encore of Strangers (Strength) = 2. Unchanged. |
| B Fragile/Weakness ≤ 2 components | PASS: Bought and Sold (Weakness) = 1. |
| C conditional damage ≤ +20 % | PASS: no damage change. |
| D exactly 3 passive effects | PASS: Resolve drain / lowest-HP heal / Keepsake on 3+ spend = 3. |
| E three elements on S1–S3 | PASS: Water / Shadow / Wind, unchanged. |
| F Unique Charge 1:1 | PASS: unchanged. |
| G Unbreakable coins | PASS: no coin change. |
| 1 one main + one support status | PASS: Resolve loss is not a status; main stays Fracture. |
| 2 main-status amounts | PASS: unchanged. |
| 3 Clash/Coin Power ≤ +2 | PASS: none added. |
| 4 resource cost | PASS: none. |
| 5 Charge budget | PASS: passive still gives ≤ +1 Keepsake per turn (effect 3 only). |
| 6 hard control | PASS: no direct control. Panic only through the existing −45 Resolve threshold; bosses are excluded. |
| 7 Defense skills | PASS: n/a. |
| 8 one team-exclusive buff | PASS: Pledge is still the only one. |
| 9 sidegrade / ★3 synergy | PASS: HP and Defense unchanged. The new line links to the team's main status (Fracture), lines 2–3 to Keepsake and the other Keepsake allies. |
| 10 Atk Weight | PASS: n/a. |
| 11 Speed vs HP | PASS: unchanged. |
| 12 healing ≤ 10 %/turn | PASS: no healing change. |

Option A passes the same table: it adds no status, power, coins or healing. Only the Appraisal and Bought and Sold lines grow.

### Option C (optional, not balance): autoplay values blocking
Engine-unit change in `autoPlan` only (also drives the in-game auto button): count the damage of any Ossian slot a Clash would stop, not only slots aimed at the unit itself. Better still, add a side-effect-free preview of `use()` bonuses to `predict`.
Tested alone: Keepsake 8/12, base 12/12. It makes the test fairer to conditional-heavy kits, but does not fix the gap alone. Can ship with B or later.

## 6. Recommendation
**Option B at −1 Resolve.** It needs one passive line, no new status, and passes every rule. Measured: 6/12 → 11/12, base team untouched.
After the owner says yes: engine-unit edits `PASS.op` and `idStartBattle` in `g3_ident.js` and puts the hook in the Fracture trigger in `coinHit` (`g3_core.js`). Then run `python3 tools/gen_docs.py`. qa-unit runs `python3 tests/t_bal_us.py b1 b4 b5 boss --seeds 10 --noshots` and `python3 tests/t_content.py`.

New `ps_op` passive text (Pawned Laughter):
- When Fracture on an enemy deals damage, that enemy loses 1 Resolve.
- At the start of every turn, the ally with the lowest HP heals 3 HP per Keepsake.
- Once per turn, when another Keepsake ally spends 3+ Charge or Unique Charge in one skill, this unit gains Keepsake +1.
