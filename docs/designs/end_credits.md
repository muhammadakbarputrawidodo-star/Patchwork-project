# End credits (per chapter)

Status: **in the game** (Chapter 1). `build_g3.py` loads `endcredits.js` after `cutscene_ossian.js`.
Trigger: `g3_story.js` `sceneTap()` → `creditsGate()`: the first tap on Stage 11's last node (`STORY_NODES[10]`, the
CHAPTER 1 COMPLETE card) plays `playEndCredits(CREDITS_CH1)` EVERY time (first clear and every replay), then `stageClear()`.
Each chapter has its own credits: add `CREDITS_CH2` etc. in endcredits.js and map the chapter's final story-stage index in
`CREDITS_AT` (g3_story.js), e.g. `{10:'CREDITS_CH1', 21:'CREDITS_CH2'}`. No Settings replay (owner's call). Skipped under `navigator.webdriver` / `__PW.noCut`
unless `__PW.credForce(1)`; test hooks `__PW.playCredits()`, `__PW.credits()`, `__EC.seek/freeze/state/skip`. Test: `tests/t_credits.py`.
Assets: battle_test.html loads `art_credits_ch1.jpg` and `credits_ch1.mp3` from the repo root; the dist build copies them to
`dist/art/credits_ch1.jpg` (src rewritten with a ?v= hash) and `dist/credits_ch1.mp3`. Nothing is inlined in index.html.
Standalone preview: `previews/end_credits_ch1.html` (`python3 tools/build_endcredits_preview.py`).
Chapter 1 timings now: pages 16 s from 7 s, end card from 119 s, panel fades out 146–152 s (see `CREDITS_CH1.credits`).

## Files
| File | What |
|---|---|
| `endcredits.js` | `playEndCredits(cfg, onDone)` + `CREDITS_CH1` |
| `art_credits_ch1.jpg` | owner's painting, 2576×1398 (unchanged copy) |
| `credits_ch1.m4a` / `credits_ch1.mp3` | "Crossing the Dawn" (새벽을 건너), 269.56 s; mp3 = 128 kbps |
| `tools/build_endcredits_preview.py` | builds the standalone preview |

## What happens (Chapter 1 timings)
- 0–1.5 s fade from black; the camera is already framed on Hook-Hand Garrick and Pip (`cam.box`).
- 0–258 s one eased (sine in-out, log-scale zoom) zoom-out to the whole painting. 258–264.5 s hold. 264.5–269.4 s fade to black → `onDone()`.
- Credits column (right, dark gradient panel): Book Cool logo at 2.5 s, pages from 7 s, 16 s each, end card from 119 s; the panel fades out 146–152 s. After that only the art, rain and lyrics remain; song and zoom keep going.
- Lyrics: bottom centre of the visible art (moves to screen centre once the panel is gone).
- SKIP (top left): from 5 s for 10 s, then again for 4 s after any tap. Esc skips too. In-game music is muted through `window.CUT_MUTE`.
- The clock follows `audio.currentTime` while the song plays (lyrics stay in sync); if the browser blocks sound, the overlay shows TAP TO PLAY and waits.
- Light canvas rain (off with `rain:0` or prefers-reduced-motion) and a soft vignette.

## Reusing it for another chapter
Copy `CREDITS_CH1` to `CREDITS_CH2` and change:
- `art: {src, w, h}` — the painting and its pixel size (the size is in source pixels, used by the camera).
- `song` — list of URLs; the first one the browser can play is used (`.m4a` first, `.mp3` fallback).
- `cam: {box:[x1,y1,x2,y2], at:[x,y], fill, t0, t1}` — `box` is the subject in source pixels; at `t0` its centre sits at canvas point `at`, `fill` canvas px tall; by `t1` the whole painting is shown. Keep `at.x` below ~800 so the subject is not under the credits panel.
- `fadeIn`, `fadeOut:[start,end]` (end = when it closes; keep it ≤ song length), `skipAfter`.
- `credits: {start, pageDur, top, panelIn, logoIn, panelOut, pages}` — each page `{items, d?, center?}`; items:
  `{k:'h',x}` section header with ornament · `{k:'n',x,r?}` big name + small role · `{k:'c',x,r?}` cast name + small tag ·
  `{k:'q',x}` italic title · `{k:'s',x}` small line · `{k:'big',x}` large title · `{k:'orn'}` ornament · `{k:'gap',v?}` space.
  The last page stays until `panelOut`. Text that is too wide shrinks to fit (never below 14 px).
- `lyrics: [[start, end, 'line'], ...]` — one line per cue.
Wiring later (engine-unit): add `endcredits.js` to `build_g3.py`, call `playEndCredits(CREDITS_CH1, ...)` on the story `end` node,
copy the song next to `theme.mp3` in `dist/`, and point `art.src` at the built art (dist uses `dist/art/*.jpg`, `battle_test.html` is inline).

## Placeholders for the owner
Credits filled in (owner, Dec 2026): Director MAPA; Original Story MAPA, Dani; Character Art & Illustrations Noah, Lily, Hannah; Music "Crossing the Dawn" Ha-yoon.

## Lyric timings
The song file has its own embedded lyric track (mov_text subtitle stream with Korean lines and start times).
Start times are taken from it, so they are **not** guesses; I checked them against the loudness envelope (vocal entry at ~13 s,
dip at ~95 s before Verse 2, outro drop at ~222 s all match). End times are mine: next start − 0.15 s, max ~6 s per line.
Worth a listen-check: the final chorus (192–206 s, the music is quiet until ~202 s) and the last two outro lines (243–252 s).
The intro hum "음..." at 13.3 s has zero length in the track and is not shown.

| start | end | Korean | English |
|---|---|---|---|
| 13.34 | 15.61 | 조용히 눈을 감으면 | When I quietly close my eyes, |
| 15.76 | 19.39 | 바람이 지나간 자리에 | where the wind has passed me by, |
| 19.54 | 25.74 | 작은 숨결이 남아 있어 | a small breath still lingers. |
| 26.23 | 28.60 | 길을 잃은 계절 속에서 | Lost inside a wandering season, |
| 28.75 | 32.49 | 나는 어디로 향했을까 | where was I ever heading? |
| 32.64 | 35.47 | 수없이 접어 둔 이야기 | All the stories I folded away |
| 35.62 | 39.08 | 아직 가슴에 남아 있네 | are still here in my chest. |
| 39.23 | 42.30 | 지나간 비를 붙잡으려 | I tried to hold the rain that passed, |
| 42.45 | 45.82 | 젖은 손을 내밀었지만 | I reached out with soaking hands, |
| 45.97 | 48.62 | 손끝에 남은 건 오직 | but all that stayed on my fingertips |
| 48.77 | 52.69 | 희미해진 온기뿐이야 | was a warmth already fading. |
| 52.84 | 55.92 | 얼마나 더 걸어야 할까 | How much farther must I walk? |
| 56.07 | 59.40 | 이 길의 끝을 알 수 없어도 | Though I can't see where this road ends, |
| 59.55 | 62.34 | 언젠가 이 순간마저 | someday even this moment |
| 62.49 | 65.70 | 나의 일부가 되겠지 | will become a part of me. |
| 65.85 | 68.66 | 저 멀리 새벽이 오면 | When the dawn comes from far away, |
| 68.81 | 72.37 | 나는 다시 눈을 뜨겠지 | I will open my eyes again. |
| 72.52 | 75.23 | 어제의 나를 뒤로하고 | Leaving yesterday's me behind, |
| 75.38 | 79.00 | 새로운 이름을 불러보네 | I call out a name that's new. |
| 79.15 | 82.37 | 아직 끝나지 않은 길 | A road that hasn't ended yet, |
| 82.52 | 85.60 | 아직 전하지 못한 말 | words I still haven't said; |
| 85.75 | 88.58 | 흔들리는 발걸음으로 | on footsteps that still tremble, |
| 88.73 | 94.93 | 나는 내일을 향해 가 | I walk on toward tomorrow. |
| 96.02 | 98.85 | 창가에 맺힌 빗방울은 | The raindrops beading on the window |
| 99.00 | 102.53 | 말없이 흘러내려 가고 | slide away without a word, |
| 102.68 | 105.62 | 잊었다 믿었던 목소리 | and a voice I thought I'd forgotten |
| 105.77 | 108.99 | 다시 마음을 두드리네 | comes knocking at my heart again. |
| 109.14 | 112.13 | 돌아갈 수 없는 곳이라도 | Even if it's a place I can't go back to, |
| 112.28 | 115.64 | 그곳에 내가 있었으니 | I was there once, all the same, |
| 115.79 | 119.53 | 아픔조차 지우지 않고 | so I won't erase even the pain; |
| 119.69 | 122.58 | 조용히 품어 보려 해 | I'll hold it, quietly, close to me. |
| 122.73 | 125.64 | 수많은 밤이 지나가면 | When countless nights have passed me by, |
| 125.79 | 129.02 | 조금은 알게 될까 | will I understand a little more, |
| 129.17 | 131.93 | 멈춰 있던 나의 시간도 | that even my time, which stood so still, |
| 132.08 | 135.70 | 다시 흐를 수 있음을 | can begin to flow again? |
| 135.85 | 138.59 | 저 멀리 새벽이 오면 | When the dawn comes from far away, |
| 138.75 | 142.33 | 나는 다시 걸어가겠지 | I will start to walk again, |
| 142.48 | 145.25 | 무너졌던 어제의 약속 | the promise yesterday let fall |
| 145.40 | 149.01 | 가슴 깊이 간직한 채로 | kept deep inside my chest. |
| 149.16 | 152.36 | 아직 끝나지 않은 길 | A road that hasn't ended yet, |
| 152.51 | 155.55 | 아직 만나지 못한 꿈 | a dream I haven't met yet; |
| 155.70 | 158.59 | 서툰 걸음이라 하여도 | even if my steps are clumsy, |
| 158.74 | 163.61 | 나는 나아가고 있어 | I am moving forward still. |
| 163.76 | 166.55 | 만약 다시 비가 내린다면 | If the rain should fall again, |
| 166.70 | 170.02 | 이번에는 피하지 않을게 | this time I won't run from it. |
| 170.17 | 172.58 | 수많은 계절이 지나가도 | Though season after season passes, |
| 172.73 | 175.87 | 내 마음은 여기 남아 있어 | my heart will stay right here. |
| 176.02 | 178.83 | 언젠가 문득 뒤돌아보면 | Someday, if I suddenly look back, |
| 178.98 | 182.36 | 그날의 나를 이해할까 | will I understand who I was that day? |
| 182.51 | 185.24 | 아무것도 아니었던 듯 | As if it had been nothing at all, |
| 185.39 | 191.59 | 웃으며 말할 수 있을까 | will I say it with a smile? |
| 192.49 | 195.37 | 저 멀리 새벽이 오면 | When the dawn comes from far away, |
| 195.52 | 199.02 | 나는 다시 노래하겠지 | I will sing once more. |
| 199.17 | 202.00 | 끝내 놓지 못한 기억도 | Even the memories I could never let go, |
| 202.15 | 205.72 | 바람에 실려 보내리라 | I'll send away upon the wind. |
| 205.87 | 208.68 | 아직 끝나지 않은 길 | A road that hasn't ended yet, |
| 208.83 | 212.19 | 아직 펼쳐지지 않은 날 | days that haven't yet unfolded; |
| 212.34 | 215.30 | 수없이 길을 헤매어도 | though I lose my way again and again, |
| 215.45 | 221.65 | 나는 나의 길을 걸어가 | I walk on down my own road. |
| 222.17 | 225.57 | 오늘도 해는 저물고 | Today, too, the sun goes down, |
| 225.72 | 229.76 | 또 다른 밤이 찾아오겠지 | and another night will come. |
| 229.91 | 234.59 | 그래도 괜찮아... | But it's all right... |
| 234.74 | 240.94 | 내일은 다시 오니까. | because tomorrow comes again. |
| 242.98 | 245.14 | 음... | Mm... |
| 245.29 | 252.18 | 이제, 걸어가 볼까. | Now... shall we start walking? |
