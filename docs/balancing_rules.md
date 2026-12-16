# Balancing rules

A **component** is one of: Skill 1, Skill 2, Skill 3, Defense, Passive. Every Identity has 5 components.
Rules A–G were set by the owner and are hard limits. Guidelines 1–12 are inspired by Limbus Company.

## Hard rules (owner)

| Rule | Limit |
|---|---|
| A | Strength and Protection given to own team: max 2 components per Identity (counted together). |
| B | Fragile and Weakness given to enemies: max 2 components per Identity (counted together). |
| C | Conditional damage increase ("if the target has X, damage +Y%"): max +20% per skill. |
| D | Passive effects: ★2 Identity = 1 effect, ★3 Identity = 2 effects. |
| E | Skill 1, 2 and 3 of an Identity each have a different element. |
| F | A unit that has a Unique Charge converts every Charge it gains 1:1 into its Unique Charge. |
| G | Unbreakable coins only on Skill 2 and Skill 3. Skill 2: max 2 coins and never all of them. Skill 3: any number, up to all. Randomize the count so skills vary. Skill 1 and Defense: none. |

Offense Level Up/Down and Defense Level Up/Down are NOT used (Strength, Weakness, Protection, Fragile cover them).

## Guidelines (Limbus-inspired)

1. One main status per Identity, at most one supporting status. (Keepsake team: Fracture main, Electroplate support.)
2. Status potency per skill: Skill 1 ≤ 2, Skill 2 ≤ 3, Skill 3 ≤ 5, Defense ≤ 2.
3. From conditionals: Clash Power ≤ +2 and Coin Power ≤ +2 per skill. Exception: a Skill 3 that spends all of a resource may reach Clash Power +3.
4. Resource cost per tier: Skill 1 spends ≤ 1, Skill 2 ≤ 2, Skill 3 may "spend all". Big Skill 3 effects need a threshold (3+ or 5+).
5. Charge budget: about 1 Charge/Unique Charge per Identity per turn. Passive ≤ +1 per turn; a skill ≤ +1 per use.
6. Hard control (Stun, Seated, Panic) only from Skill 3 or a high status threshold (6+). Target is immune for 1 turn after. Bosses get a replacement effect.
7. Defense skills: at most one condition and one Clash Win reward. No damage increases.
8. At most one team-exclusive buff per team, and its text must say who can receive it (e.g. Pledge: "Keepsake Identities only").
9. ★2/★3 are sidegrades, not raw upgrades: HP + Defense within ±10% of the base Identity; rarity adds complexity and synergy.
10. Atk Weight > 1 only on Skill 3, max 3.
11. Faster Speed range than the base Identity must be paid with lower HP, and the reverse.
12. Team healing averages ≤ 10% of total team HP per turn from all sources.

## Statuses in use (summary)
Charge (max 10, generic resource) · Unique Charges: Keepsake (Broker, max 3), Spotlight (Usher, max 5) ·
Electroplate (first ally skill that hits gives Charge +1) · Pledge (Keepsake-only: Coin Power +1 when spending 3+) ·
Fracture, Burn, Bleed, Dread, Strung, Fragile, Weakness, Bind, Stun, Seated · Haste, Strength, Protection, Shield,
Regen, Inspired, Poise, Taunt, Ward. Full list: `status_reference.md`.

## Gacha (Extract)
★3 2% · ★2 12% · ★1 86%. ★2+ guaranteed every 10 pulls, ★3 within 30. Duplicates give Shards: ★1 10, ★2 20, ★3 50.
Dispense (exchange): ★2 costs 150 Shards, ★3 costs 300.

## Checklist for a new Identity spec
- [ ] Rules A–G pass (count components explicitly).
- [ ] Guidelines 1–12 pass, or the exception is written down with a reason.
- [ ] Three different elements on Skill 1–3.
- [ ] Unbreakable coins chosen by a random roll within rule G (write the roll result).
- [ ] Passive effect count matches rarity.
