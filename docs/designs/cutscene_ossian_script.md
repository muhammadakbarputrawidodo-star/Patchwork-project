# Cutscene: Ossian becomes "The Unclaimed Lot" (between boss phase 1 and phase 2)

Status: **preview only**, not in the game yet. Code: `cutscene_ossian.js` (`playOssianCutscene(onDone)`).
Preview: `python3 tools/build_cutscene_preview.py`, then open `previews/cutscene_ossian.html`.
Length: about **73 s** if nobody taps. Tap = finish the typing / jump to the next subtitle. SKIP (top right, 132×52) = end now.
Keys: Space/Enter = next, Esc = skip. Taps are ignored during the transformation flash (44.5–49.2 s) and the first 1.8 s of the title card.
Location: `13_vault_theatre` (the theatre in The Lining). Music: none of its own (silent cutscene); typewriter ticks use `sfxType`.

Catatan lore: Ossian belum ingat Lark di sini (namanya baru kembali setelah Silk dicabut, sesuai Script v2).
Baris 8 hanya menyinggung kursi Row A Seat 13 tanpa menyebut nama. Suara-suara di jar adalah kenangan orang lain
(baris 5 = kenangan Wick: anak laki-laki tertidur di lengannya).

## Beats

| Time (s) | Beat | Picture |
|---|---|---|
| 0.0–3.4 | Phase-1 defeat stagger | Fade in, letterbox bars slide in, hard shake. Ossian is knocked back and slumps; camera pushes in. Team in the foreground. |
| 4–14 | Memories tear loose | Front-row jars crack one by one, coloured memory lights leak out, pawn tickets (SOLD, LOT, ADMIT ONE, No.612) fly from his coat. Silk threads start to rip out of his chest; trembling grows. |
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
