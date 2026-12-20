# Balancing rules

A **component** is one of: Skill 1, Skill 2, Skill 3, Defense, Passive. Every Identity has 5 components.

*Fixed damage* (status damage) ignores Strength, Weakness, Protection, Fragile, weaknesses and level. Shield still absorbs it.
Rules A–G were set by the owner and are hard limits. Guidelines 1–12 are inspired by Limbus Company.

## Hard rules (owner)

| Rule | Limit |
|---|---|
| A | Strength and Protection given to own team: max 2 components per Identity (counted together). |
| B | Fragile and Weakness given to enemies: max 2 components per Identity (counted together). |
| C | Conditional damage increase ("if the target has X, damage +Y%"): max +20% per skill. Fixed damage from Burn, Bleed, Fracture and Dread is not a conditional damage increase and does not count toward the +20% limit. |
| D | Every Identity has exactly **3 passive effects**, at every rarity. One effect = one trigger (or one always-on condition) and what it does; each effect is written on its own line. Rarity shows in complexity and team synergy (guideline 9), not in the number of effects. |
| E | Skill 1, 2 and 3 of an Identity each have a different element. |
| F | A unit that has a Unique Charge converts every Charge it gains 1:1 into its Unique Charge. |
| G | Unbreakable coins only on Skill 2 and Skill 3. Skill 2: max 2 coins and never all of them. Skill 3: any number, up to all. Randomize the count so skills vary. Skill 1 and Defense: none. |

Offense Level Up/Down and Defense Level Up/Down are NOT used (Strength, Weakness, Protection, Fragile cover them).

## Guidelines (Limbus-inspired)

1. One main status per Identity, chosen from **Burn, Bleed, Fracture, Dread**, plus at most one supporting status. (Keepsake team: Fracture main, Electroplate support.)
2. Identity main status per skill: Skill 1 inflicts 3 Potency and +1 Count, Skill 2 inflicts 6 and +1 Count, Skill 3 inflicts 8 and +1 Count (every target). Defense ≤ 3 and +1 Count, only as its Clash Win reward. Passive ≤ 3 and +1 Count per trigger. At most one conditional bonus per skill, worth +1 Count (Skill 3: up to +2 Count when it spends a resource). Fracture and Dread are inflicted on [After Attack]; Burn and Bleed on [On Hit]. A fresh target starts at Count 1. Caps: Potency 99, Count 99. Enemies keep their own amounts; this table is for Identities.
3. From conditionals: Clash Power ≤ +2 and Coin Power ≤ +2 per skill. Exception: a Skill 3 that spends all of a resource may reach Clash Power +3. Coin Power or Clash Power granted by another unit's passive counts toward the same +2 limit of the skill that receives it.
4. Resource cost per tier: Skill 1 spends ≤ 1, Skill 2 ≤ 2, Skill 3 may "spend all". Big Skill 3 effects need a threshold (3+ or 5+). Status thresholds: "has X", **6+ Potency** (an S2 or S3 landed) or **2+ Count** (stacked with team support). Read thresholds on [On Use], because the skill's own coins consume the stack.
5. Charge budget: about 1 Charge/Unique Charge per Identity per turn. Passive ≤ +1 Charge or Unique Charge per turn **in total across its 3 effects**; a skill ≤ +1 per use (an [On Kill] reward may give +2).
6. Hard control (Stun, Seated, Panic) only from Skill 3, or from a high threshold (**2+ Count** of the main status, or the target at −45 Resolve). The target is immune to that control for 1 turn afterwards (Panic included). **Bosses and mini bosses never receive hard control.** Each such effect names its boss replacement (used for bosses and mini bosses), normally **+2 Count of the skill's main status**. Bosses and mini bosses reach −45 Resolve but never Panic, and their Heads penalty from Resolve is capped at −25. Mini bosses (Chapter 1: Hook-Hand Garrick, The Usher, the Mirror Twins: Mirror Baldric, Mirror Patcheson, Mirror Whisperwyn; `EDEF.miniBoss`, checked with `isBossLike()`) are not the chapter boss: boss music and boss-only scripting stay with Ossian.
7. Defense skills: at most one condition and one Clash Win reward. No damage increases.
8. At most one team-exclusive buff per team, and its text must say who can receive it (e.g. Pledge: "Keepsake Identities only").
9. ★2/★3 are sidegrades, not raw upgrades: HP + Defense within ±10% of the base Identity; rarity adds complexity and synergy. With 3 passive effects at every rarity, a ★1 passive stays simple and self-contained. A ★2/★3 passive links to a resource, a support status or other Identities.
10. Atk Weight > 1 only on Skill 3, max 3.
11. Faster Speed range than the base Identity must be paid with lower HP, and the reverse.
12. Team healing averages ≤ 10% of total team HP per turn from all sources.

## Statuses in use (summary)
Charge (max 10, generic resource) · Unique Charges: Keepsake (Broker, max 3), Spotlight (Usher, max 5) ·
Electroplate (first ally skill that hits gives Charge +1) · Pledge (Keepsake-only: Coin Power +1 when spending 3+) ·
Main statuses (Potency/Count, fixed damage): Burn (turn end), Bleed (per attack coin), Fracture (per hit), Dread (per hit: Resolve; fixed damage at −45) ·
Strung, Fragile, Weakness, Bind, Stun, Seated · Haste, Strength, Protection, Shield,
Regen, Inspired, Poise, Taunt, Ward. Full list: `status_reference.md`.

## Gacha (Extract)
★3 2% · ★2 12% · ★1 86%. ★2+ guaranteed every 10 pulls, ★3 within 30. Duplicates give Shards: ★1 10, ★2 20, ★3 50.
Dispense (exchange): ★2 costs 150 Shards, ★3 costs 300.

## Checklist for a new Identity spec
- [ ] Rules A–G pass (count components explicitly).
- [ ] Guidelines 1–12 pass, or the exception is written down with a reason.
- [ ] Three different elements on Skill 1–3.
- [ ] Unbreakable coins chosen by a random roll within rule G (write the roll result).
- [ ] Passive has exactly 3 effects, one per line (rule D).
