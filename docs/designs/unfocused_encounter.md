# Unfocused Encounter (sample spec)

Status: **SAMPLE / draft**. The owner said "buatkan sampel dulu": nothing is published. This spec does not change any skill, passive or status number.
Owner: balance-unit (Clara). Implementer: engine-unit. Checked by: qa-unit.

## 0. Summary

Regular fights become **Unfocused**. Mini bosses (Garrick, The Usher), the Mirror Twins and the boss (Ossian) stay **Focused**, as they work today.

In an Unfocused fight:
- The player only picks **which skill** each slot uses. There is no dragging and no manual targeting.
- After START the game assigns every target automatically (§2.4 to §2.6).
- The turn plays out as **one simultaneous combat phase** (§3). All Skill 1 and Skill 2 clashes and attacks play together on a wide camera. Each Skill 3 then gets its own zoomed spotlight.
- The combat engine stays the same: coins, Clash math, damage, statuses and passives are unchanged. Only targeting, the order of resolution and the presentation change.
- We have **no Stagger**, and this spec adds none.

## 1. Goal and baseline

### 1.1 Baseline today (measured)

How it was measured:
- Autoplay (`autoPlan` + `runTurn`), base Identities, seeds 1–3.
- Ran against the current `battle_test.html`.
- Script: `/tmp/claude-0/s/916278584640/scratchpad/base.py` (scratch, not committed).
- "Actions" means skill slots alive at plan time, ally + enemy, summed over the fight.

| Stage | Turns (s1/s2/s3) | Ally actions | Enemy actions | Result |
|---|---|---|---|---|
| b1 Street Toll | 3 / 3 / 3 | 12 | 14–16 | 3/3 WIN |
| b2 The Ones Who Sold | 3 / 3 / 3 | 12 | 12–14 | 3/3 WIN |
| b3 Something in the Canal | 6 / 6 / 6 | 30 | 22 | 3/3 WIN |
| b6 The Echo Crowd | 4 / 5 / 4 | 18–24 | 22 | 3/3 WIN |
| Side 3.1 | 4 / 4 / 4 | 18 | 14–17 | 3/3 WIN |
| Side 5.1 | 4 / 5 / 4 | 18–24 | 16–18 | 3/3 WIN |
| Side 7.2 | 5 / 5 / 5 | 24 | 20–22 | 3/3 WIN |
| Side 9.1 | 6 / 6 / 6 | 30 | 22–23 | 3/3 WIN |

How long a turn takes on screen today, estimated from the `sleep`/tween timings in `g3_flow.js` and `g3_core.js` at normal speed:
- Every slot plays **one after another**.
- A Skill 1 clash takes about 4.5 s: approach 0.3 s, about 3 rounds × 0.95 s, 2 strike coins × 0.36 s, then the return.
- An unopposed attack takes about 1.8 s.
- So a turn with 9–12 actions takes about **30–40 s**, and b1 takes about 1.5 min.

Taps today, per turn:
- Manual play: 1 tap or drag per slot (3–6) plus START, so **4–7 taps**.
- Win Rate + START: 2 taps, but the player then cannot pick skills.

### 1.2 Targets

| Metric | Today | Unfocused target |
|---|---|---|
| Screen time per turn | 30–40 s | **8–15 s** (one montage of about 6 s plus about 5 s per Skill 3 used) |
| Taps per turn (player picks skills) | 4–7 incl. drags | 1 tap per slot only if the player changes the default skill, plus START. Usually **1–3 taps** |
| Turns per fight | 3–6 | the same or −1 (focus-fire and kill-steal rules in §2.5, fewer enemy actions in §2.2) |
| Win rate (autoplay, 3 seeds) | 100% | stays 100%. Team HP lost may fall by about 30%; see §6 |

Expected overall: a regular fight takes about **60–70% less wall-clock time**. Example: b1 goes from about 90 s to about 30 s, and Side 9.1 from about 3.5 min to about 1.2 min.

## 2. Rules adapted to Patchwork

### 2.1 Ally Skill Slots (unchanged from today on purpose)

These rules are the same as today's `allySlotCount()`:
- Each living Patch starts turn 1 with **1 slot**.
- From turn 2, **one Patch per turn gains +1 slot**, in deployment order: Baldric, then Patcheson, then Whisperwyn.
- **Cap: 2 slots per Patch, 6 per team.** The team is full on turn 4.
- If a Patch is down, the next living Patch in the order takes the growth.

Why the cap is 2 per Patch (6 team) and not Limbus's 12:
- The deck has 6 cards (3×S1, 2×S2, 1×S3), and each slot shows 2 cards.
- With 3 slots, a Patch would see the whole deck every turn and could use its Skill 3 every turn.
- 12 slots for 6 Sinners is also 2 per unit, so the ratio stays the same.

### 2.2 Enemy Skill Slots per tier (Unfocused only)

Enemy tier comes from `EDEF`:
- **grunt** = threat `Hum`
- **elite** = threat `Murmur` or `Chorus`, without `miniBoss` or `boss`

| Tier | Enemies (Ch.1) | Slots in Unfocused |
|---|---|---|
| Grunt | rowdy, brat, brat2, drowned, shade | **1, fixed** (today 2 in story fights, 1 in side stages via `eslots:1`) |
| Elite | tide, echo | **1 on turns 1–2, 2 from turn 3 on** (+1 after 2 turns, max 2) |
| Mini boss / boss | garrick, usher, ossian | never in Unfocused |

Notes:
- A stage-level `eslots` overrides the table, as it does today (side stages already use 1).
- The `e.nsl` field becomes a function: `enemySlotCount(e)`.

### 2.3 Turn plan (what the player does)

1. The dashboard shows each slot with its 2 card options, as it does today.
2. The **pre-selected default** for each slot is the option `autoPlan` would choose (skill only).
3. **Tap a card** to select it. There is no drag. Tap the portrait to toggle Defense, as today.
4. **Win Rate** re-picks the skills for every slot.
5. **START** runs auto-targeting (§2.4 to §2.6), then the combat phase (§3).

### 2.4 Enemy targeting (rolled at turn start, shown as intent as today)

Enemy slots are processed in this order: Speed high to low, then enemy position index (E0, E1, …), then slot index.

For each enemy slot:
1. If any ally has **Taunt**, the candidates are only the Taunt allies' slots.
2. If the skill has `aim:'fastest'` or `aim:'slowest'`, it keeps that rule.
3. Otherwise it picks the **slowest ally slot not yet targeted by another enemy slot** ("faster hunts slower").
   - If every slot is already targeted, it picks the slowest slot overall.
   - Ties: lowest HP%, then deployment order (Baldric, Patcheson, Whisperwyn), then seeded random.
4. A Defense or panicked slot is still a valid target.

Because Baldric is the slowest Patch (2–5), he naturally soaks hits. This fits his tank role.

This replaces today's random `pick(free)` only in Unfocused fights.

### 2.5 Ally auto-targeting (at START)

Ally attack slots are processed in this order: Speed high to low, then deployment order, then slot index.

For each slot `a` using skill `k`, every living enemy slot `es` (owned by unit `e`) gets a score:

```
P = 40 · [es already targets a]                       // answer the hit aimed at you (guarantees a clash)
  + 25 · [expDmg(a,k,e) ≥ e.hp − assigned(e)]         // can finish it this turn
  + 20 · [no ally action is assigned to e yet]        // spread when nothing can be finished
  + 15 · [canClash(a,k,es) and es not claimed] · (2·p − 1)   // p = predict() win chance; a losing clash scores negative
  + 10 · (1 − e.hp / e.mhp)                           // prefer wounded
  +  8 · [e is elite]
  + 10 · [k's type or element is a weakness of e] − 10 · [resisted]
  +  1 · es.spd                                       // faster threats first
  − 30 · [assigned(e) ≥ e.hp]                         // already dead on paper: avoid overkill
```

Definitions:
- `assigned(e)` is the sum of `expDmg` from the ally slots already pointed at `e` this turn.
- `expDmg` and `predict` are the existing functions in `g3_flow.js`.

Pick the `es` with the highest P. Ties: lowest enemy position index, then lowest HP, then seeded random.

The chosen pairing:
- If `canClash(a,k,es)` and `es` is not claimed, it becomes a **Clash pair** and `es` is claimed. This is today's rule: the enemy slot targets `a`, or `a` is faster.
- Otherwise it is an **Unopposed attack** on `e`.

Skills that are not single-target attacks:
- Support skills with `tg:'ally'` use today's `defaultTarget` (lowest HP%), with these exceptions:
  - **Royal Decree** prefers a panicked ally, then a Shaken one.
  - **Puppeteer's Cue** prefers the ally with Bind, then the slowest.
- `tg:'allies'`, `'self'` and `'random'` need no target (Grand Volley stays random per coin, no Clash).

### 2.6 Clash pairing algorithm (deterministic, run once at START)

1. **Defense pairs.**
   - Walk the enemy slots in order (Speed high to low, then position, then slot index).
   - The first enemy slot aimed at an ally slot that has Defense is paired with that Defense: role guard, counter or evade (`defUsed`).
   - Skills with `noclash` skip this step.
2. **Mutual pairs.**
   - Walk the ally attack slots in order (§2.5).
   - If an unclaimed enemy slot targets this ally slot and `canClash` is true, pair them. If several qualify, take the highest P.
3. **Intercept pairs.** Take the remaining ally attack slots in the same order and run §2.5. A faster ally slot can claim a free enemy slot.
   - The intercepted enemy slot switches its target to that ally slot. This matches today's "Intercepted".
4. **Unopposed actions.** Everything not paired: remaining ally attacks, remaining enemy attacks, supports, and `noclash` skills.

Each enemy slot is in at most one pair. Each ally slot is in at most one pair.

### 2.7 Attack Weight in Unfocused

Unchanged engine rule (`targetsFor`):
- The main target is the one chosen in §2.5.
- The extra targets are the nearest living foes.
- Each target takes the full coin hits and its own On Hit effects. Damage is not split.

| Skill | Owner | Tier | Atk Weight |
|---|---|---|---|
| Crimson Crescent | Baldric (base) | S2 | 2 (existing exception to guideline 10, not changed here) |
| Curtain Call | Whisperwyn (base) | S3 | 3 |
| Overcharged Gate | Baldric · Doorman (bd_gk) | S3 | 3 |
| Encore of Strangers | Patcheson · Broker (ps_op) | S3 | 3 |
| Grand Volley | Patcheson (base) | S2 | random per coin (3 coins), no Clash |
| Stampede (enemy) | Echo Crowd | — | 2, no Clash |
| Overcharged Dynamo / Encore of Strangers (enemy) | Garrick / Ossian | — | 3. Focused fights only |

### 2.8 Conditions that read "the target" or Speed

- `use()`, `idUse()` and every "if the target has X" read the **auto-chosen target** of that action, exactly as with a dragged target today.
- "Faster than the target" compares the **slot Speeds** of the two slots in the pair. For an unopposed attack it compares against the target unit's fastest slot this turn.
- The engine must set `u.spd = slot.spd` before each action's `use()`, as `act()` does today.

## 3. Simultaneous Clash Resolution

### 3.1 What a combat phase is: one batch per turn

**Decision: one combat phase = one batch per turn.** All actions of the turn (pairs, unopposed attacks, supports) go into one batch. Skill 3 actions are calculated inside the same batch but **presented** after it (§3.6).

Why one batch and not Speed bands:
- **Speed:** one montage per turn is the biggest time saving. Speed bands would bring back 2–4 sequential montages.
- **Most of our Speed rules survive.** Slot Speed is rolled once per turn, so "faster than the target" (Thunder Rush, Garrote, Volt Cleave, Frost Wire, Firecracker Card) does not depend on batching.
- **Speed order still matters inside the batch.** Effects are applied in Speed order (§3.2), so a fast Shield or support still lands before a slower enemy hit.
- **What changes is small and written down.** Effects that stop or redirect an action (Stun, Cancel, Strung, Taunt, Puppeteer's Cue "acts immediately", The Hero Who Came intercept) are read when the batch is **collected**. If one is inflicted during the batch, it takes effect from the **next turn**. Stun already lasts into the next turn because it is "fresh", so it is not lost. It just cannot cancel a slot in the same turn.

### 3.2 Order of operations inside the batch (deterministic)

**Action order** (used by steps B and E):
- Speed of the action, high to low. For a pair, use the higher of the two slot Speeds.
- Then ally-side before enemy-side.
- Then deployment order: Baldric, Patcheson, Whisperwyn, then enemies by position E0…E4.
- Then slot index.

**A. Collect.**
- Build the action list from §2.6.
- Drop an action if its actor is Stunned, Seated, Panicked or cancelled at this moment (as `blocked()` does today).
- Read Strung redirects and Taunt now.

**B. On Use.**
- Run `use()` / `idUse()` for every action in action order. In a pair, run both sides.
- Cost effects happen here, such as Unbreakable Gate consuming Fracture.

**C. Flip and Clash calc. Nothing is applied yet.**
- Using the Heads% at batch start, flip every coin of every action: clash coins and strike coins.
- Resolve each pair's clash rounds (ties, cracking, Severed Cue, Offense Level bonus), with the same math as today's `clash()`.
- Record the winner, the coin states and the clash powers.

**D. Snapshot for animation.**
- Store per action: an event list (round powers, coin faces, the hits with their damage numbers, the statuses applied) and the display HP before and after.

**E. Apply, in action order.** For each action:
1. Clash Win hooks: Resolve +10, `win()`, `lose()`, `enemyLostClash`, `idClashWin`, the Poise from Puppeteer's Cue.
2. Defense outcomes: Guard blocks, or Guard Lose gives Shield equal to its clash power before the hit; Evade dodges, gives Poise 1 and Resolve +5; Counter strikes back.
3. The winner's strike: the coins flipped in C, then On Hit, Coin, Heads/Tails, Bleed, Fracture and Dread hooks, then After Attack, then the `kill()` rewards and Resolve +10.
4. Cracked strike-back by the loser.
5. Unopposed strikes and `sup()` effects follow the same flow at their place in the order.

**F. End of batch.**
- Deaths become final.
- Apply "an ally fell: −10 Resolve" once per fallen ally.
- Run the wave check: spawn the next wave if all enemies are down, or end the battle.

**G. End of turn.** Same as today: Burn ticks, `idEndTurn`, turn Counts go down, hand discard. Growth happens on the next turn.

### 3.3 A unit that dies mid-batch

- **Everything in the batch already happened.** A unit brought to 0 HP in step E is **Down**, but its own actions that come later in the same batch still resolve fully. This applies to its clash strike, its unopposed attack and its support.
- A Down unit **takes no further hits**. Any strike coin whose target is already Down **retargets**:
  - Ally coins use §2.5 among the living enemies. Overkill and Elite terms still apply.
  - Enemy coins use §2.4 among the living allies.
  - If nobody is left, the coins fizzle.
  - This keeps damage from being wasted, which is the whole point of speeding fights up.
- Exception, as today: if a unit's **own Bleed** takes it to 0 during its own strike, its remaining coins stop. Bleed is a cost paid by the acting unit.
- Removal from the board, death animation and victory check all happen in step F.

### 3.4 Bleed, Fracture, Dread, Burn and Resolve inside a batch

| Effect | Rule in a batch |
|---|---|
| Bleed | Same as today: fixed damage to the **acting** unit for each attack coin it uses, in step E. Bleed inflicted earlier in step E counts for later actions by that unit in the same batch. |
| Fracture | Same as today: fixed damage per hit taken, at the moment of the hit in step E. |
| Dread | Resolve loss per hit in step E. At −45 it deals fixed damage instead (same as today). **Coin faces were flipped in step C**, so Resolve lost during the batch does not change Heads for this batch, only from the next turn. |
| Panic | Reaching −45 sets Panic at the next upkeep (unchanged). |
| Resolve gains | Clash Win +10, kill +10 and Evade +5 apply in step E. "Ally fell" −10 applies in step F. Patcheson's "all Tails gives +8" uses the faces from step C. |
| Burn | Unchanged, at end of turn (step G). |
| Strung | Read at Collect. Strung inflicted this batch triggers on the target's next turn. |
| Shield / Protection / Fragile / Weakness | Live values at the moment of each hit in step E. A faster support or Unbreakable Gate's Protection protects against slower hits in the same batch. |

### 3.5 Defense skills inside a batch

- A Defense is chosen through the portrait, for one turn only, as today.
- It pairs with the **first** enemy slot aimed at it in step 1 of §2.6. That pair runs its clash calc in step C and its outcome in step E, at the pair's position in the action order.
- Further enemy slots aimed at the same ally are unopposed.
- Guard Lose Shield is applied before that pair's own hit lands. It does not protect against faster actions that came earlier in the order.

### 3.6 Presentation, camera and phone readability

**Fixed decision from the owner (camera):**
- During the simultaneous clash phase there is **NO camera zoom**. The camera stays wide on the whole field (`CAM` stays at `tz:1`, no `camEvent`), and every Skill 1 / Skill 2 clash and attack plays together.
- The camera **zooms in ONLY when a Skill 3 is used**, for that Skill 3's spotlight clash or attack.

**Montage (Skill 1 / Skill 2, plus Defense, supports, enemy skills):**
- All actions animate **at the same time**, from the event lists made in step D.
- Units **do not walk** to the centre:
  - Melee attackers lean or step about 60 px toward their target.
  - Ranged attackers stay in place.
  - A thin gold line links each clash pair. This reuses the clash chain arrow.
- Each pair gets a **compact clash plate** above the midpoint of its two units. The plate is about 150×44 px on the 1280×720 canvas and shows two power numbers plus coin pips. Plates are offset vertically so they do not overlap, with at most 4 per row.
- The montage plays the clash rounds in sync: every pair shows round 1 together, then round 2, and so on, about 0.5 s per round. Pairs that finish early hold their result.
- Strike hits follow together: 0.25 s per coin index, with hit FX and damage pops on every target.
- **Readability on a phone:**
  - Power numbers at least 26 px bold with a dark outline.
  - Damage pops at least 24 px.
  - At most about 6 to 8 pops on screen at once; extra pops merge into one total per target.
  - The skill name banners at the top are replaced by **one line**, for example "4 Clashes · 2 Attacks", with a tap-to-see list in the battle log.
- Montage length is about 5–7 s, whatever the number of actions.

**Skill 3 spotlight:**
- Skill 3 actions play after the montage in action order, **one at a time**, using today's full Focused presentation: zoom (`camEvent`), approach, big banners, coin-by-coin clash.
- Their numbers were already calculated in the batch. The spotlight only replays them.
- HP bars of their targets show the "before" value until the spotlight plays.

**Ending the turn:**
- Death animations, the Down state and the wave banner play after all spotlights (step F), then the turn ends.

**Speed setting:** the existing speed toggle (`SPEEDK`) scales the montage and spotlights.

### 3.7 Engine note: separate calculation from animation

Today `clash()`, `strike()` and `oneSided()` `await sleep()` inside the logic.

For the batch, the recommended approach:
- Run the same functions in a **calc mode** where `sleep()` resolves at once and every visible change is recorded as an event. Visible changes are pops, FX, HP changes and coin faces.
- Then **replay** the event lists in parallel for the montage, and one by one for Skill 3.
- This keeps one combat engine. The damage and status code is not duplicated.

## 4. Which stages use Unfocused

Add the flag `enc:'unfocused'` to the stage or tier data. If the flag is missing, the stage is Focused.

| Stage | Mode | Note |
|---|---|---|
| b1, b2, b3, b6 | Unfocused | b3 Tidecaller counts as elite. Its `endAt` (Bobbin rams) is checked in step F. |
| b4 (Garrick), b5 (Usher) | Focused | Mini boss in the fight. |
| b7 Mirror Twins | Focused | Mirror reflection and the 8-turn limit need manual counterplay. |
| boss (Ossian) | Focused | |
| Side 3.1, 5.1, 7.1, 7.2, 9.1 | Unfocused | |
| Farm f1, Thimble tf1 | Unfocused | All waves are regular. |
| Farm f2, f3 | **per wave** | f2 wave 1 Unfocused, wave 2 (Garrick) Focused. f3 wave 1 Unfocused, wave 2 (Mirrors) Focused. Use `encW:['unfocused','focused']`. |

Rule for engine-unit:
- A wave is forced to Focused if any foe is `isBossLike()` or `mirror`, whatever the flag says.
- The tutorial (TUT) stays Focused.

## 5. UI flow in words

1. On turn start, the enemy intents are shown as today: icons above enemy slots and faint red arrows to the targeted ally slot.
2. The dashboard shows each Patch's slots with 2 cards each, with the default card already lit.
3. Tapping a card selects it. Tapping the portrait toggles Defense. There is **no drag**, and dragging is ignored in Unfocused.
4. **Target preview: recommended "live preview".** Whenever a card is selected, the game re-runs §2.5/§2.6 at once and draws **faint dashed arrows** from each ally slot to its auto target.
   - Gold dashed means a Clash pair. It shows the win % if Threadseer is active.
   - White dashed means an unopposed attack.
   - Why: it costs zero taps, the player learns why a skill choice matters, and the result is identical to what happens on START. Auto-targeting is deterministic, so START re-runs the same function with the same inputs.
5. START runs the combat phase: wide montage, then Skill 3 spotlights.
6. Auto battle uses `autoPlan` for skills only, then START.

## 6. Balance impact and risks

| Change | Effect | Mitigation |
|---|---|---|
| Grunts 2 slots → 1 in story fights b1/b2/b3/b6 | Enemy actions down about 40%, team HP lost down about 30%. Regular fights get easier. | Accepted: the goal is speed, and regular fights are not the difficulty gate. If the owner wants the old pressure, set grunt "1, then 2 from turn 3" (same as elite). This is one table edit. |
| Auto-targeting focus-fire and overkill avoidance | Fewer wasted coins, about −0.5 turn. | None needed. |
| No mid-turn Stun or Cancel | Slight nerf to Thunder Rush (Bind into Stun), Unbreakable Gate, Curtain Call and Severed Cue against grunts. Their control now hits the next turn, which Stun already does today. | Accepted. These are Focused-fight tools. In Unfocused the enemies are weak anyway. |
| Puppeteer's Cue "acts immediately" | Only moves the cued ally right after Whisperwyn in the apply order. It keeps Haste 2 and Bind removal. | Accepted. Write it in the Unfocused help text. |
| AoE (Atk Weight 2–3) with 5 foes | Already true today in side stages. Unfocused adds nothing, because the extras are the nearest foes. | Keep the rule 10 cap (3). Do not add Atk Weight to more skills because of Unfocused. |
| Slot growth snowball | None: ally growth is unchanged and capped at 2 per Patch. Elites grow to 2 at most. | — |
| Retarget of coins on a Down target | Slightly more damage per turn. It also applies to enemies. | Symmetric, so fair. |

### Rule check (A–G, guidelines 1–12)

This spec adds **0 components**: no new skill, passive, Defense or status, and no number changes. Rules that judge one Identity's 5 components are therefore N/A. The table below checks that the **mechanic** does not break them.

| Rule | Result | Reason |
|---|---|---|
| A Strength/Protection ≤ 2 components | PASS | No new sources. Counts per Identity are unchanged. |
| B Fragile/Weakness ≤ 2 components | PASS | No new sources. |
| C Conditional damage ≤ +20% | PASS | No new conditional. Target conditions read the auto target the same way. |
| D 3 passive effects | PASS | No passive changed. |
| E Different elements S1–S3 | PASS | No skill changed. |
| F Unique Charge 1:1 | PASS | Charge hooks unchanged. They fire in step E. |
| G Unbreakable coins | PASS (N/A roll) | No skill created, so no Unbreakable roll is needed. Unbreakable and cracked coins work in clash calc (step C) exactly as in `clash()`. |
| 1 One main status | PASS | Unchanged. |
| 2 Status amounts / timing | PASS | Burn and Bleed on hit, Fracture and Dread after attack, unchanged (§3.4). |
| 3 Clash/Coin Power ≤ +2 | PASS | No new power sources. |
| 4 Resource cost / thresholds read on [On Use] | PASS | On Use runs in step B, before any coin. |
| 5 Charge budget | PASS | Unchanged. |
| 6 Hard control | PASS (changed timing) | Stun, Seated and Panic inflicted mid-batch apply from the next turn (§3.1). No control on bosses or mini bosses, because they never appear in Unfocused. |
| 7 Defense skills | PASS | One condition and one Clash Win reward, unchanged (§3.5). |
| 8 One team-exclusive buff | PASS | Unchanged. |
| 9 Sidegrades | PASS | Unchanged. |
| 10 Atk Weight > 1 only on S3, max 3 | PASS for this spec | Crimson Crescent (base S2, Atk Weight 2) is a **pre-existing** exception, not introduced here. It should be flagged to the owner separately. |
| 11 Speed vs HP | PASS | No stat change. |
| 12 Healing ≤ 10%/turn | PASS | Regen and Mending Thread are unchanged. Drowned self-heal is unchanged. |

## 7. Sample scope for engine-unit

**Turn on only:**
- **b1 Street Toll**: 3 grunts, the shortest fight, and it shows the slot change from 2 to 1.
- **Side 7.2 Low Tide**: 5 grunts, so it stresses the montage layout and Atk Weight.

Everything else stays Focused.

**Build:**
1. The `enc:'unfocused'` flag on `BTL.b1` and `BTL.s7_2`.
2. `enemySlotCount(e)` (§2.2).
3. `enemyTargetSlot` with the §2.4 branch.
4. `autoTargetAll()` (§2.5 + §2.6).
5. `runBatch()` with calc mode and event lists (§3.2, §3.7).
6. The montage renderer with no zoom.
7. The Skill 3 spotlight replay.
8. Tap-only dashboard input and the dashed preview arrows.

The Focused path must stay byte-for-byte the same in behaviour, so `t_bal.py b4 b5 boss` must not change.

**Test hooks (`window.__PW`):**
- `__PW.enc`: the current mode, `'unfocused'` or `'focused'`.
- `__PW.autoTarget()`: returns `[{slot, skill, target, pair:true|false}]` for the current plan, without side effects.
- `__PW.batchLog`: the event lists of the last batch (for asserting order and determinism).
- `__PW.forceEnc(id, mode)`: run any stage in either mode, for A/B measurement.
- `__PW.stats`: `{turns, taps, actions, wallMs}` counters, reset on `restart()`.

**Measure (seeds 1–5, base and Keepsake team), before vs after, on b1 and 7.2:**

| Metric | Pass target |
|---|---|
| Win rate (autoplay) | 5/5 both modes |
| Turns per fight | ≤ today (b1 ≤ 3, 7.2 ≤ 5) |
| Wall-clock at normal speed (`fast=0`), 1 seed | −50% or better |
| Taps per turn (scripted "manual" player that keeps defaults except 1 change) | ≤ 3 |
| Team HP lost | Report only (expected about −30%) |
| Determinism | Same seed and same choices give identical `autoTarget()` and identical `batchLog` damage numbers |
| `t_err.py` and the full `run_all.py` | Clean |

qa-unit takes screenshots of a b1 montage frame and a Skill 3 spotlight frame, both at a phone-sized scale (for example 640×360), to check readability.

## 8. Open questions for the owner

1. Grunts get 1 slot in Unfocused story fights, so fights get easier. Is that fine, or should grunts get 2 slots from turn 3?
2. Target preview: live dashed arrows while choosing (recommended), or arrows shown only after START?
3. Farm f2/f3: switch per wave (Unfocused wave 1, Focused for Garrick and the Mirrors), or keep the whole tier Focused?
