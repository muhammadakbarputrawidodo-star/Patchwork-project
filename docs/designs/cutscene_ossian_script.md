# Cutscene: Ossian becomes "The Unclaimed Lot" (between boss phase 1 and phase 2)

Status: **preview only**, not in the game yet. Code: `cutscene_ossian.js` (`playOssianCutscene(onDone)`).
Preview: `python3 tools/build_cutscene_preview.py`, then open `previews/cutscene_ossian.html`.
Length: about **73 s** if nobody taps. Tap = finish the typing / jump to the next subtitle. SKIP (top right, 132×52) = end now.
Keys: Space/Enter = next, Esc = skip. Taps are ignored during the transformation flash (44.5–49.2 s) and the first 1.8 s of the title card.
Location: `13_vault_theatre` (the theatre in The Lining), shown only as a tight crop of the stage and curtains (zoom ≥1.85, crop never below y=392 of the background) plus a heavy vignette, so the memory-jar rows are never visible (owner request). Music: none of its own (silent cutscene); typewriter ticks use `sfxType`.

Catatan lore: Ossian belum ingat Lark di sini (namanya baru kembali setelah Silk dicabut, sesuai Script v2).
Baris 8 hanya menyinggung kursi Row A Seat 13 tanpa menyebut nama. Suara-suara di jar adalah kenangan orang lain
(baris 5 = kenangan Wick: anak laki-laki tertidur di lengannya).

## Beats

| Time (s) | Beat | Picture |
|---|---|---|
| 0.0–3.4 | Phase-1 defeat stagger | Fade in, letterbox bars slide in, hard shake. Ossian is knocked back and slumps; camera pushes in. Team in the foreground. |
| 4–14 | Memories tear loose | Coloured memory lights rise into frame from below (the jars stay off-screen), pawn tickets (SOLD, LOT, ADMIT ONE, No.612) fly from his coat. Silk threads start to rip out of his chest; trembling grows. |
| 14.2–31.5 | Strangers' happy days | Team fades out of shot. Grey stranger figures on strings circle him; the one who speaks glows. Memory lights swirl toward the Silk. Scene grows darker and colder. |
| 31.8–36.5 | Seat 13 | Camera moves to an empty velvet seat under a spotlight, brass plate "A · 13", red scarf on the back. Ossian's sad VN portrait on the right. |
| 36.8–44.4 | Breaking point | Back on Ossian. Threads wind around him like a cocoon, all lights are pulled into his chest, his body turns white. Camera push into the Silk. |
| 44.5–48.6 | Transformation | White burst + full-screen flash, heaviest shake. Under the flash the silhouette swaps to The Unclaimed Lot, which grows and fades from white to full colour. |
| 49–62 | Reveal + team reaction | Wide shot: the team faces The Unclaimed Lot. Speaker VN portraits slide in from the left. |
| 62.2–66.5 | The Lot speaks | Encore pose, camera push, shake, red/blue doubled subtitle text. |
| 66.8–72.6 | Title card | "THE KEEPSAKE BROKER · PHASE 2" / **Ossian · The Unclaimed Lot** / "Unconscious Hollow. Six hundred and twelve days, none of them his." |
| 72.3–73.5 | Fade to black | `onDone()` |

## Subtitles (14 lines)

| # | Time (s) | Speaker | Portrait | Line |
|---|---|---|---|---|
| 1 | 0.8–5.2 | Ossian | — | No... no, sit down. Sit DOWN. The show isn't over. Nobody leaves before the encore. |
| 2 | 5.5–10.0 | Ossian | — | Stay in your jars. Please. You're paid for. Every one of you is paid for! |
| 3 | 10.2–14.2 | Whisperwyn | `wm|serious` | The Silk's tearing loose. It's eating what's left of him. |
| 4 | 15.0–18.6 | Voice in a Jar | — | *Happy birthday, love. Go on, make a wish.* |
| 5 | 18.8–22.4 | Voice in a Jar | — | *Shh. He's asleep on my arm. Look at his little hands.* |
| 6 | 22.6–26.4 | Voice in a Jar | — | *I know it's raining. Marry me anyway.* |
| 7 | 26.8–31.5 | Ossian | — | Six hundred and twelve happy days... and not one of them fits. Why won't ONE of them fit? |
| 8 | 31.8–36.5 | Ossian | `os|s` | There's a seat. Row A. I keep it empty. Who... who was supposed to sit there? |
| 9 | 36.8–41.0 | Patcheson | `ps|sad` | Hm. He laughs like my court used to. Every laugh paid for... and nobody happy. |
| 10 | 41.2–44.4 | Ossian | — | Then take the rest of me! If nothing fits the hole, I'll BE the hole! |
| 11 | 50.0–54.5 | Baldric | `bd|determined` | Stand behind me, friends! Whatever wears his coat now... this time, Baldric shall NOT arrive too late! |
| 12 | 54.8–58.5 | Whisperwyn | `wm|worried` | There's still a String in there. Thin as hair. ...Don't waste it, Baldric. |
| 13 | 58.8–62.0 | Halim | `hl` | Squeak. (He isn't angry. He's looking for a seat.) |
| 14 | 62.2–66.5 | The Unclaimed Lot | — | TAKE YOUR SEATS. EVERYONE'S BEST DAY. ALL AT ONCE. FOREVER. |

## Integration notes (for later, not done)
- The cutscene draws on its own overlay canvas over `#game` (the game code sits inside one block, so `MODE`/`MC` are not reachable from outside). The game underneath keeps running; call it between the phase-1 fight and the phase-2 fight and start phase 2 in `onDone`.
- Not yet in `build_g3.py`. When it is added, put `cutscene_ossian.js` after the libs (it needs `npcOssian`, `npcOssianHollow`, `vnPortrait`, `bgCanvas`).
- Battle music keeps playing under it; the owner can decide whether phase 2 should start with silence.

## Ossian fight rework (owner decisions, IMPLEMENTED)
Implemented in the engine (stage `boss`, `BTL.boss` in `g3_enemies.js`):
- `BTL.boss.foes=['ossian']` (solo) and `BTL.boss.intro='ossian'`. `EDEF.ossian.phases=[.25,.75]`.
- Total HP = 2090 (Ossian's level-11 HP, `HPK.ossian` lowered 2.2 → 1.9; old encounter was Ossian 2420 + 2 Rowdies 200). Phase 1 = 525 HP, Phase 2 = 1570 HP (`mkUnit` stores the total in `hpT`).
- Phase 1 reaching 0 HP ends the turn (`checkEnd` → `phaseDown()`), the turn wraps up normally, then
  `playPhaseCut()` plays `playOssianCutscene` and `enterPhase2()` revives him as The Unclaimed Lot:
  HP = 75 % of the total, Resolve 0, panic cleared, every debuff removed, Jars gone, Speed +2, 5 slots,
  Encore every 3rd turn (same pattern as before). Contractors keep HP, statuses, hand and turn count.
- The old "below 50 % HP" transform in `enemySpecials` is removed.
- Boss intro: `bossIntroGate()` (`g3_story.js`, called at the top of `restart()`) plays `BOSS_INTRO[BCUR.intro]`
  after BEGIN BATTLE; a retry plays it again. Any future final boss only needs `intro:'<key>'` on its stage.
- Tests/autoplay: fast mode (`__PW.fast=1`) or `__PW.noCut(1)` skips intro and cutscene; `__PW.skipCut()` ends
  whichever one is playing; `window.__CUTLOG` lists what played.

Original notes:

- **Two separate phases.** The fight is split into Phase 1 and Phase 2 (two battles back to back).
  - Phase 1 = **25 %** of Ossian's total HP. Phase 2 (The Unclaimed Lot) = **75 %** of total HP.
  - The old mechanic "transforms at 50 % HP" is **removed**.
- **Ossian fights alone**: no other enemies in either phase.
- **Order of play:** team select → **boss intro** (`bossintro.js`, `playBossIntro(BOSS_INTRO.ossian, …)`, ~4 s, plays once) → Phase 1 → **transformation cutscene** (`playOssianCutscene`, this file) → Phase 2.
- **Entering Phase 2:** Ossian's Resolve (sanity) is reset to **0** and **all debuffs on him are cleared**.
- Open question for the owner: battle music during the cutscene — silence (stop the boss track, restart for Phase 2) or keep the track playing under it?

## Boss intro (final bosses, all chapters)
Code: `bossintro.js` → `playBossIntro(cfg, onDone)`, config table `BOSS_INTRO` (entry `ossian`). Preview: `python3 tools/build_bossintro_preview.py` → `previews/boss_intro_ossian.html`.
Beats: 0–0.15 s black · 0.15–1.22 s eight crimson pawn-ticket ribbons with gold stitching slam in from the edges (one every 0.13 s, shake + low thud each) and stack into a square-and-diamond lattice · 1.22–1.30 s gold monocle with a SOLD ticket slams into the round hole (biggest shake) · hold to 1.62 s · hard cut to black at 1.72 s · emblem small and glowing red, title "OSSIAN PAWL", "The Keepsake Broker", tag "Chapter 1 · Final Contract", yellow epigraph · text fades 3.05–3.35 s · emblem lingers · fade out 3.6–4.0 s → `onDone()`. Tap/Space/Enter/Esc skips after 0.5 s (0.2 s fade).
Epigraph: *"Every happy day here was borrowed. Tonight, the debt comes due."*
A new final boss only adds one `BOSS_INTRO` entry (title, subtitle, tag, epigraph, colours, strip style, strip layout, emblem drawer).
