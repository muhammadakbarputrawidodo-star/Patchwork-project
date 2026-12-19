# UI style guide: Patchwork Company

This guide covers screens, panels, buttons, HUD, cards and status icons. Sprites, icons and portraits are in `docs/art_guide.md`.
All values below come from the code (December 2026). **If the code and this guide disagree, the code is right.** Update this file when you change a value.
Preview sheet: `previews/ui_style_sheet.png` (`python3 tools/mk_ui_sheet.py` renders it from the built `battle_test.html`).

The look is dark lacquered wood with brass trim, warm cream text and one hot orange call to action, like a travelling
company's van at dusk. Lines are thick and corners are rounded. There are no flat greys and no pure black panels.

## 1. Canvas, scaling, phone
- Logical canvas: **1280 × 720** (`W,H` in `g3_data.js`). The backing store is ×`R = min(2, devicePixelRatio)`. Always draw in logical px.
- `fitGame()` (`g3_story.js`) letterboxes the canvas at 16:9 inside the visible viewport and respects safe areas through `#safe`.
  The page background is `#0c0606`.
- HTML overlay `#ov` (info panel, loadout, probabilities) is a 1280×720 layer scaled with `fitOv()`, so its CSS px are canvas px.
- **Hub screens** (`g3_hub.js`) draw their content scaled by `HS = .875` and offset by `HX = 80`. Wood side frames are 80 px wide.
  The bottom nav bar is at `y 632`, height 86. Content text in the hub is therefore 12.5 % smaller than its font size.
- Phone landscape is the target (for example 800×330 CSS → scale ≈ 0.46). Rules:
  - Text in the battle and hub: **13 px minimum** (about 6 CSS px on a phone). Body text should be 15 px or more. HTML `#ov` uses 19–23 px body text.
  - Tap targets: **44 px tall minimum** in logical px (`AUTO` 104×44, view 158×44, gear 54×44, `#fsb` 44×44 CSS). Use 60–66 px for main actions.
  - Keep the top 64 px for BACK, title and battle buttons. Battle keeps `y ≥ 440` for the dashboard.
  - Portrait shows `#hint` "Rotate your phone to landscape…". The fullscreen button `#fsb` only appears on the title and hub screens.

## 2. Fonts
| Role | Font | Size / weight |
|---|---|---|
| Everything UI (`FONT`) | `'Oswald','Arial Narrow',sans-serif` (Google Fonts 400/600/700) | `bold` for labels, buttons and numbers |
| Screen title | Oswald bold | 34 (Story, Character, Identity, Storage, Loom) · 40 (Drive, Theater, Settings) |
| Screen subtitle / flavour / location | Georgia italic | 16–20, `#c8b48c` |
| Descriptions (stage, item, lore) | Georgia regular | 14–19, `#e8dcc6` / `#d8cbb0` |
| VN dialogue | Georgia 25 `#f6ecd8` · narration italic 23 `#d8d0e0` · The Voice 25 `#ff6a6a` · translation italic 22 `#f0c070` · Bobbin Oswald bold 30 `#ffe08a` |
| Section label | Oswald bold 13–15 uppercase, `#ffd27a` or `#c8963a` |
| Big numbers (HP, Lv, clash) | Oswald bold 20–88 with a dark stroke (`lineWidth` ≈ size/6, `#120806`/`#120a08`) |
| Battle popups | bold 28 (×`big`) or 15 (small), stroke `rgba(0,0,0,.8)` lw 5, rise 50 px over 1.2 s |

Numbers drawn over art always get a dark stroke. Stroke first, then fill.

## 3. Palette
### Surfaces
| Hex | Name | Used for |
|---|---|---|
| `#0c0606` | page | html body, boot screen |
| `#140a08` / `#120808` | hub / battle bg | `drawHub`, `draw()` clear |
| `#120a08` | ink-dark | text strokes, image wells, card backs |
| `rgba(28,18,14,.96)` | **detail panel** | stage detail, Theater, Storage, Settings, Identity detail |
| `rgba(26,14,10,.9)` | button fill | `btn()` default |
| `#1c120e` / `#1c120c` | solid panel | `#ov .panel`, character info side |
| `#2a1a12` | card / track | `#ov .card`, progress tracks |
| `#3a2416` | header strip | 40 px title bar in `frameBox` panels |
| `#5a3a1c` + `#2a1608` | wood frame | `frameBox()` outer and outline |
| `#4a2e1c` | divider | `#ov h3` underline, settings rule |
| `rgba(8,4,3,.7–.86)` | screen dim | full-screen veil over VN backgrounds behind menus |
| `rgba(10,4,4,.72)` + `#2a1610` top line | battle dashboard | `y 440 → 720` |

### Brass, gold, orange
| Hex | Used for |
|---|---|
| `#c8963a` | **default border** (buttons, panels, overlay), small caps labels, scrollbar thumb |
| `#8a5a30` / `#8a6a40` / `#a87838` | dim brass: unselected cards, sidebars, hub nav panels |
| `#ffd27a` | **gold: selection border, headings, CTA border**, rewards |
| `#f0c070` | ally target arrows, stage numbers, VN "next" caret |
| `#f0c060` | speed number tag (`numTag`) |
| `#e8a030` | progress fill |
| `#e8862a` | orange labels (battle tags, Theater kind line) |
| `#e8642a` | portrait hex ring, unit ground arc, START gear |
| `#a8401a` | **primary CTA fill** (PLAY, EQUIP, CONFIRM, DRIVE, RETRY) |
| `#5a2a10` | selected tab fill |

### Text
`#f4ead6` primary · `#c8b48c` secondary · `#e8dcc6`/`#d8cbb0` serif body · `#8a7a6a` muted/hints · `#7a6a60` disabled ·
`#fff4e0` text on colour banners.

### State
| Hex | Meaning |
|---|---|
| `#8af0a0` | success, ✓ CLEARED, Favored ≥ 60 %, EQUIPPED, level met |
| `#f0e080` | Even (40–59 %) |
| `#ff7a6a` | Struggling (< 40 %) |
| `#ff9a7a` | requirement not met, "Clear stage N to unlock" |
| `#ffb080` | short notes (`say2m`) |
| `#ff5050` | PANIC / SEATED, Resolve ≤ −25 ring |
| `#e04040` | boss stage tag, reset, EXP STOCK |
| `#bfeaf6` | Defense: selected DEF glow, portrait ring, DEF badge (`rgba(10,20,28,.9)` bg) |
| `#c070d8` / `#7a2a8a` / `#f0c0ff` | side stages (BATTLE ONLY) and IDENTITY buttons |
| HP bar | ally `#5ad07a`, enemy `#e8443a`, track `rgba(0,0,0,.75)`, 90×8 |
| HP number | `#ff7a4a` (field), `#ff6a4a` (portrait) |
| Resolve orb | radial blue `#cfe8ff→#3a7ae8→#0c2a6a` (≥ 0) / purple `#f0d0ff→#8a3ab0→#2a0c3a` (< 0) |

### Stage tags (`TAGS`)
DIALOGUE ONLY `#5aa0d8` · DIALOGUE & BATTLE `#e8862a` · DIALOGUE & BOSS BATTLE `#e04040` · BATTLE ONLY `#c070d8`. All have dark text `#120a08`, bold 14, r6.

### Elements (`ELEM`, `border.js`): `col` / `dk` / `lt`
| Key | Name | col | dk | lt |
|---|---|---|---|---|
| api | Api (fire) | `#d8342a` | `#6a1010` | `#ff8a5a` |
| air | Air (water) | `#2a7ad8` | `#0c2a5a` | `#8ac8ff` |
| angin | Angin (wind) | `#8ccf8a` | `#2a5a30` | `#d8f4c8` |
| tanah | Tanah (earth) | `#a8743c` | `#4a2a10` | `#e0b880` |
| petir | Petir (lightning) | `#f0c828` | `#6a5008` | `#fff0a0` |
| es | Es (ice) | `#bfe6f4` | `#3a6a80` | `#ffffff` |
| cahaya | Cahaya (light) | `#f0d070` | `#7a5a18` | `#fff8d8` |
| bayangan | Bayangan (shadow) | `#8a4ab0` | `#2a0c40` | `#d0a0f0` |
| netral | Passive | `#c8ccd4` | `#4a4e58` | `#ffffff` |

Use `col` for frames, skill banners and the drag chain. Use `dk` for disc backgrounds and the coin-power tag fill. Use `lt` for highlights.
`elemDot()` and `skillDisc()` show the use: a `dk` fill, a `col` ring and the plate icon. Contractor elements (`CHEL`): bd = petir, ps = cahaya, wm = es.

### Rarity (`STARCOL`)
★1 `#9ab8d8` · ★2 `#ffcc40` · ★3 `#d890ff`. Rarity sets the card border, star text, the Exchange row outline and the gacha glow.

## 4. Components
| Component | Spec (source) |
|---|---|
| **Button** `btn()` (`g3_story.js`) | `roundRect r12`, stroke lw 3 `#c8963a`, fill `rgba(26,14,10,.9)`, hover `#3a2014`, text bold 28 (usually `fs` 16–32) `#f4ead6`, centred and middle-aligned. Options: `fill`, `col` (stroke), `tc`, `fs`, `r`, `dis`. |
| CTA | `{fill:'#a8401a', col:'#ffd27a'}`, height 52–66 |
| Disabled | fill `rgba(30,22,20,.7)`, stroke `#5a4a40`, text `#7a6a60`, not added to `BTNS` |
| Danger | `{fill:'#8a1a14', col:'#ffb0a0'}`. The reset button only sets `col:'#e04040'`. |
| Option toggle (Settings) | 114×50, on = CTA colours, off = `col:'#8a5a30'` |
| BACK | `btn(20,18,120,46,'◀ BACK',…,{fs:20})`. The title sits at `x 160, y 52`, and the italic subtitle continues on the same baseline. |
| Tab `tabBtn()` (Loom) | r10, on `#5a2a10` / `#ffd27a` lw 3.5, off `rgba(30,18,12,.92)` / `#7a5a3a` lw 2; label bold 22, sub 13 `#c8b48c` |
| Side tabs (Theater, chapters, Identity list) | r8–10, on `#5a2a10` + `#ffd27a` lw 3, off `rgba(26,16,10,.9)` + `#4a3a2a` lw 1.5 |
| Hub nav tab | 101×62, r5, vertical gradient: on `#c8401a→#7a1a08` + `#ffd27a` lw 3, label `#ffe040`; off `#3a2418→#1c100a` + `#6a4a2a`, label `#c8b8a0`; icon 3 px line in the label colour |
| Square button `squareBtn()` | 118×128, r12, brass lw 3, 88 px art at the top, bold 17 label at the bottom |
| Battle HUD buttons | `rgba(20,10,8,.88)` + `#c8963a` lw 2.5, r10, height 44, at `y 10`: gear 938, AUTO 1000, view 1112. AUTO on: `#7a2a10`/`#ffd27a`. Inactive = alpha .45. |
| **Detail panel** | `rgba(28,18,14,.96)`, `#c8963a` lw 3, r14 (Settings r18, stage cards r16) |
| **Framed panel** `frameBox()` | wood `#5a3a1c` r14 (+10 px), outline `#2a1608` lw 4, inner brass line `#c8963a` lw 2 r10; inside `rgba(22,14,10,.98)`, header strip `#3a2416` 40 px with a bold 18 `#ffd27a` title |
| Modal | veil `rgba(0,0,0,.62–.66)`, a full-screen dead `BTNS` entry to block taps, then a panel. Surrender uses a red border `#e04a3a`. |
| Toast `drawToast` | 500×96 at (390,20), `rgba(20,12,8,.95)`, `#ffd27a` lw 2.5 r14, fades in and out over 3.2 s |
| Battle flash | `rgba(12,6,4,.92)`, `#ff8a5a` r12, text bold 28 `#ffd0b0`, at y 392 |
| Clash label | `rgba(10,6,4,.85)` r8, 2 px border in the state colour, bold 15 |
| Skill banner (battle) | slanted quad in the element `col`, outline `#120a08` lw 3, name bold 24 `#fff4e0` stroked `#2a1208`, 88 px icon with Power bold 46 |
| Portrait (battle dashboard) | hexagon r46, fill `#1a0e0c`, ring lw 8 `#e8642a` (Defense `#bfeaf6`), outer line `#1a0e08` lw 2 |
| VN dialogue box | (50,516) 1180×188 r16, `rgba(22,12,9,.93)` + `#c8963a` lw 3. Narration `rgba(10,8,12,.88)` + `#6a6070`. The Voice `rgba(30,4,6,.93)` + `#a01818`. Name plate r10, 42 tall, fill `NAMECOL[who]`, bold 24 `#fff6e6` |
| Scroll box | 6 px track `rgba(255,255,255,.12)`, thumb `#c8963a` r4, fade at the bottom |
| Lock | `lockIcon()` in `#c8b48c` on a locked card dimmed to `rgba(0,0,0,.75)` |
| Fade between screens | `fadeTo()` 380 ms (260 for quick ones), `rgba(6,3,2,a)` |

**Spacing.** The screen margin is 24 px (panels start at `x 24`, `y 84`). Panel inner padding is 16–22 px, and the gap between panels is 14–24 px.
Grids step at card width plus 12–18 px. Text baselines in rows step 20–30 px.

## 5. Cards
- **Gacha card** `cardFace()` 220×300: r12 clip. The background is a vertical gradient per contractor. The owner's artwork is cropped (`CROP`).
  A black fade covers the bottom 110 px. Border: lw 6 in `STARCOL`, plus an inner line `rgba(255,245,220,.7)` lw 2 at an inset of 11 px with r8.
  Stars are top-right, bold 22. The name is bold 16 `#fff4e0`, the title 12 `#c8b48c`. Badges: NEW! uses `#c41e3a` r6. A duplicate shows the shard icon + `+N` in `#ffd27a`.
  The card back has a brass r12 lw 5, a diagonal lattice and the logo.
- **Roster card** 130×214 and **Identity card** 126×260: square corners (`strokeRect`) on a `#0e0806` mat. The roster card border is brass `#c8963a` (hover `#ffe8a0`).
  The Identity card border is in `STARCOL` (selected = white lw 4). The Lv chip is `rgba(12,8,6,.85)` r5 with text `#ffd27a`. The EQUIPPED chip is `#8af0a0` with dark text.
- **Stage card** 290×392 (side stages 190×320): r16, BG thumbnail, dim `.3` when open and `.75` when locked. Big number bold 60 `#f0c070`, tag chip, name bold 25.
  Border: selected `#ffd27a` lw 5, open `#8a5a30` lw 3, locked `#3a2a22`. Side stages use purple (`#c070d8`, selected `#f8d0ff`).
- **Skill disc** `skillDisc()`: an `ELEM.dk` disc with a `col` ring. Base Power sits left (bold, r×.62), the Coin tag sits on top (`dk` fill, `col` border, `+C`), and the coins are gold dots below.

## 6. Status icons (`status_icons.js`)
- Icons are free-standing ink glyphs with **no box**, in the sprite style. They use `INK` outlines (lw 5/4/3 in icon units), flat colour, hatching,
  stitch seams, a brush-grain overlay and a soft drop shadow. They are designed on a 104-unit grid and must read at about 40 px.
- Kinds (`STATUS_ICON_KIND`): `main` (Dread, Burn, Bleed, Fracture) · `basic` · `ident` (Keepsake, Spotlight, Electroplate, Pledge) · `boss`.
- **Boss-only mechanics** (`boss`: Tendril, Jar, Encore, Soaked) and unknown keys use the **white template** `_SI._tpl`:
  an `#fbfaf6` rounded box r14, `#3a3438` lw 3 border and a faint `?` (`rgba(60,52,56,.22)`). The template gets no grain.
  A boss special keeps this placeholder until it gets its own glyph. Do not invent a coloured box for one.
- **Numbers:** Potency sits **bottom-left** and Count **bottom-right**. Both are bold Oswald at about 0.54 × icon size, fill `#f6f0e2`, stroke `#100c0e`.
  - `inner:1` (battle grid and info-panel badge): the numbers sit on the icon's bottom corners.
  - Without `inner`, they hang outside the icon (left and right).
  - `mech` statuses show Potency only. `ST_NOP` (Stun, Seated, Encore, Taunt, Ward, Electroplate, Pledge) hide Potency, and `ST_NOC` (Stun, Seated) hide Count. A 0 or null value is not drawn.
- Order in a grid (`stList`): Panic first, then main debuffs → other debuffs → buffs → mech resources.
- The battle grid has 4 columns, size `36 × clamp(k/.72, .9, 1.2)`, step 1.42 × size horizontally and 1.06 × size vertically, centred at `unit.y + 29` (under the HP bar).
  A front-row grid that would cross the dashboard switches to one wide row of 4–5 icons at 0.9 size.
- The info panel row uses the same badge (`stBadgeURL`), 52 px, then the label (`Burn 3 (Count 2)`) and the tooltip.

## 7. Battle draw order (`draw()` in `g3_ui.js`)
1. World background (camera).
2. **Status grids** (`statusGrids(false)`). These go under the sprites, so a sprite may hide part of a grid.
3. **Unit sprites**, sorted by `y`: ground shadow `rgba(0,0,0,.45)`, orange arc `#e8642a`, then the sprite or attack pose.
4. **HP / Resolve row** `under()`: HP number, Resolve orb, HP bar, enemy `Lv`.
5. Enemy skill slots, red target arrows `rgba(230,40,50,.85)`, then ally slots, gold arrows `#f0c070` and clash labels.
6. Dashboard veil from y 440, portraits, the two skill options per slot, then the **low part of the status grids redrawn** (clipped below y 439).
7. Drag chain, START gear, Win Rate, left panel (WAVE/TURN/PASSIVES, 84 px wide).
8. Hit and buff FX → skill banners → clash numbers → **popups** → flash → hint line → view and AUTO buttons → result overlay.

New battle UI goes into this order. Anything that must never cover a sprite goes in step 2. Readouts go in step 4 or later.

## 8. The ticket motif ("SOLD" / "ADMIT ONE")
The ticket motif belongs to **Keepsake & Co. and The Lining**: Ossian the pawnbroker and the Usher's theatre.
Memories are bought, sold and admitted like cheap paper. Use it for content tied to those characters only: the boss intro, the
Ossian cutscene, Keepsake Identity props and icons, and Lining story moments. It is not decoration for general menus.
- Paper `#efe6cf`, `INK` outline lw 2–2.6, print in serif **Georgia bold**, dark maroon `#6a1a2a`. A stamp has a red border and text
  (`#a01428`–`#d83a4a`) and sits tilted −0.18…−0.25 rad, as if stamped in a hurry.
- Shapes: **pawn tag** (`ohTicket`, `ossian_hollow.js`: a pentagon with a punched hole and a rule line) for SOLD / LOT / No. / PAID / UNCLAIMED.
  **Ticket stub** (`ticketBit`, `identity_usher.js`: a rounded rect with a red stub end and a punch) for ADMIT ONE / ROW A · SEAT 13.
- Words come from the closed set already in the game: `SOLD`, `LOT No.612`, `No.17`, `PAID IN FULL`, `UNCLAIMED`, `ADMIT ONE`,
  `ROW A. SEAT 13`. They are short, upper case and transactional. They are never jokes or modern slang.
- Tone: polite, cheap and eerie. This is a receipt for something that should not be for sale. The printed text is low contrast
  (`rgba(239,230,207,.22)` on the boss intro strips). Tickets flutter and scatter, and they never sit in neat rows.

## 9. Checklist for new UI
- [ ] Uses `btn()`, `frameBox()` or the detail-panel recipe. No new radius, border or fill without a reason.
- [ ] Colours come from §3. A state colour means the same thing everywhere.
- [ ] Text is 13 px or more and buttons are 44 px tall or more. Checked on a phone-size screenshot (for example 800×330).
- [ ] Numbers over art have a dark stroke. Element and rarity use `ELEM` and `STARCOL`, not new hexes.
- [ ] Battle overlays respect the draw order in §7. Status numbers follow the Potency-left / Count-right rule.
- [ ] In-game text is English, and the team is called **Patches**.

## 10. Known inconsistencies (logged, not fixed)
1. **Four colour sets for each contractor.** `CHCOL` (bd `#3a8ab8`, ps `#c83a4c`, wm `#5a62c8`), `NAMECOL` (`#2a6a8a`, `#8c1a2c`, `#2a2e6a`),
   Exchange borders (`#3a9ab8`, **ps `#e8782a` orange, wm `#d8b048` gold**) and `cardFace` backgrounds (`#1f4a5e`, `#4a1428`, `#1e2450`).
   `CHCOL.bd` is also `#3a8ab8`, while the sprite steel is `#3a9ab8`.
2. **Popups don't match the icons.** `ST.Dread.col` is `#8a4ab0` (purple) but the Dread icon is teal (`#1f5c6c`).
   `ST.Fracture.col` is `#a8743c` (brown) but the icon is teal-green (`#22a184`).
3. **Gacha naming is mixed.** The hub tabs say *Extract / Dispense*, but the screen says *THE LOOM*, *Standard Weave*, *Exchange* and *Weave 1/10*.
   Storage says "GO TO THE LOOM ▶ / GO TO EXCHANGE ▶", the item text says "Currency of The Loom" and Identity select says "Extract/Dispense".
4. **Screen title sizes differ.** Titles are bold 34 or bold 40 depending on the screen. Subtitles are italic 16, 17, 18 or 20.
5. **Corner radii are not standard.** Values 4, 5, 6, 8, 10, 12, 14, 16 and 18 are all in use. Roster and Identity cards have square corners while gacha, stage and Exchange cards are rounded.
6. **There are five muted text greys** used interchangeably: `#8a7a6a`, `#8a7a70`, `#a89878`, `#7a6a60`, `#6a5a50`.
7. **Star colours drift.** The ★3 pity text is `#e8b0ff` (STARCOL `#d890ff`). The weave threads use `rgb(210,140,255)` and `rgb(255,200,80)` instead of STARCOL.
8. **Purple means four things:** side stages, IDENTITY buttons, ★3 and the Bayangan element. The Defense colour `#bfeaf6` is almost the same as Es `#bfe6f4`.
9. **Fonts:** the status template `?` and the Seated "A-1" use plain `sans-serif`. The VN ID card uses `'Liberation Sans Narrow',Arial`.
   `FONT` is declared again in `bossintro.js` and `cutscene_ossian.js`. Oswald only loads from Google Fonts, and the fallback Arial Narrow is missing on Android/Linux.
   Weight 600 is used only by `bossintro.js` and `cutscene_ossian.js`. The rest of the UI uses `bold` (700) or regular.
10. **The ticket motif mixes its shapes.** `cutscene_ossian.js` and the boss intro print `ADMIT ONE` on the pawn-tag shape, where it overflows at small sizes.
    The reds vary: `#6a1a2a`, `#a01828`, `#a01428`, `#d83a4a`, and the NEW! badge `#c41e3a`.
11. **Tiny text.** Several labels are 10–12 px: deck count, PASSIVES, EXP STOCK, EQUIPPED, LATER CHAPTER, "cards per element", the farm 10 px label and the Identity-select note.
    Inside the hub they are scaled by another ×.875, which makes them about 4–5 CSS px on a phone. The battle HUD buttons (44 px) are about 20 CSS px on a phone.
12. **Dead UI code keeps old labels and styles.** `drawMenuOld`, `drawStagesOld`, `drawCharsOld`, `navBar()` (STORY/CHARACTER/FARM/THE LOOM/STORAGE) and `companyPanel()` are never called.
    The internal hub key is still `'sinners'`, though the label is correct. The `bossintro.js` header says "NOT in build_g3.py yet", but it is in the build.
13. **Hub screens keep their own "◀ BACK" buttons** (Loom, Storage, Character), which duplicate the hub nav bar. The Loom's BACK goes to Window even when it was opened from Storage.
