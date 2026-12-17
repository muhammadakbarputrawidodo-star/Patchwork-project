# Art guide — Patchwork Company visual style

Look at the reference sheets in `docs/art_refs/` before drawing anything. They are rendered from the real game code
(`python3 tools/make_art_refs.py` regenerates them after a build). New art must sit next to them without looking foreign.

## 1. What is drawn by code vs. by the owner
| Kind | Made by | Where |
|---|---|---|
| Battle sprites, attack poses, enemies, NPCs | Code (art-unit) | `battle.js`, `identity_*.js`, `npc.js`, `hollow.js`, `ossian_hollow.js` |
| Skill / passive icons | Code (art-unit) | `icons.html`, frames in `border.js` |
| VN portraits + expressions | Code (art-unit) | `kit_vn.js`, `trio_ex.js` |
| Chibi (map/hub) | Code | `chibi.js` |
| VN backgrounds, Bobbin van | Code | `kit_bg.js`, `kit_van.js` |
| **Identity illustrations** (gacha card, character detail) | **The owner draws them** | `art_*.jpg` → `art.js` |
Never try to imitate the owner's illustrations in code, and never generate or download illustrations. If a new
Identity has no artwork yet, the game falls back to the VN portrait; tell the owner an illustration is still needed.

## 2. Line, colour and shading (battle sprites, enemies, icons)
- **Outline:** every filled shape uses `Fi(path, colour, lw)` from `battle.js`: fill + stroke in `INK = '#141216'`,
  round joins and caps. Body shapes `lw 3.6`, medium details `3`, small details `2–2.6`, hair strands/strings `1.2–1.8`.
- **Shapes:** helpers `E` (ellipse), `RR` (rounded rect), `PL` (polygon), `cap` (limb capsule), `limbB`, `faceB` (shared face).
  Build from big simple shapes; no gradients on bodies except a soft highlight via `shadeB`.
- **Shading:** `hatch(path, box, {side, a, gap, ang})` — diagonal ink hatching on the shadow side (alpha 0.18–0.3), plus
  `shadeB` for a flat darker band. No soft airbrush shadows on characters. Glow and light only for FX (beams, sparks, fire).
- **Colours:** flat, slightly muted, one strong accent per character. Each contractor wears the Patchwork Company **ID badge**
  on the chest (`nameTag`).
- **Palette per contractor** (hex from the code):
  | Who | Main | Accents | Skin / hair |
  |---|---|---|---|
  | Baldric (`battleBD`) | steel teal armour `#3a9ab8`, `#2e7a94`, dark `#1e2c3a` | light `#7ccce4` `#bfeaf6`, gold `#e8a030`, leather `#7a4a24` | skin `#e6c4a2`, hair `#1e2c3a` (two antenna-like tufts) |
  | Patcheson (`battlePS`) | royal crimson cape `#8c1a2c` `#c8243a`, navy `#1c2240` | gold crown/sceptre `#e0b040`, purple/orange split hair `#7a42a8` `#e8782a`, teal gem `#2a9a90` | skin `#f2d4bc`, cream ruff `#e4ded2` |
  | Whisperwyn (`battleWM`) | navy star dress `#232a5a`, black hair `#16141e` | red bows `#c41e3a`, gold `#d8b048`, striped stockings `#f2f0ec`/`#141218`, wood puppet `#8a6a4a` | pale skin `#f6eeea`, red eyes `#b8283c`, painted tear |
- **Identity costumes** keep the contractor's face, hair, silhouette and signature item colours, and swap clothes and
  props for the imitated style (see `sprites_base.png`: Doorman = brass/leather + hook-spear, Broker = striped suit +
  monocle + ticket staff, Usher = red usher jacket + pillbox hat + half-mask + flashlight).

## 3. Proportions and coordinate system (battle sprites)
- Origin `(0,0)` is between the feet on the ground; up is negative y. A contractor stands about 400 units tall.
- Head centre around `y = -296` (Whisperwyn) to `-344` (Baldric), head radius about 54–56: big chibi head, about 1/3.5 of the height.
- Characters face **right** (towards enemies). Far hand `fh` is on the right, the near arm is drawn last.
- Pose params shared by all contractor sprites: `feet`, `lean`, `fh`, `farHand(fh)`, `near(arm)`, `brow`, `grin`, `shout`, `wink`.
  Attack poses (`ATK`, `ATKX`) reuse the sprite with params, then add FX: `swoosh`, `burst`, `speedLines`, `shards`, `glint`, `dust`, `ward`, `aura`, `sparkles` (`attack.js`).
- Attack pose set per Identity: Skill 1, Skill 2, Skill 3, Defense (see `attack_poses.png`). Skill 3 must be the most dramatic.

## 4. Enemies and Hollows
- Same ink outline and hatching. Humans (`npc*`) use muted street colours. Hollows are elemental: cracks and embers (fire),
  translucent blue bodies and drips (water), striped green leaves and tornado bodies (wind). See `enemies_npcs.png`.
- Base Hollows evolve in three stages per element, growing in size and spectacle (Husk → Wretch → Colossus).
- Bosses who used Silk get a phase-2 "Hollow" form with glowing threads and many arms (`npcOssianHollow`).

## 5. Skill icons (`icons.html`, `border.js`)
- Octagon icon. Inside: a close crop of the **same attack pose** used in battle, in black/white ink with a few colour accents,
  on a background tinted by the element.
- **Frame colour = element** (`ELEM` in `border.js`): Api `#d8342a`, Air `#2a7ad8`, Angin `#8ccf8a`, Tanah `#a8743c`,
  Petir `#f0c828`, Es `#bfe6f4`, Cahaya `#f0d070`, Bayangan `#8a4ab0`, Passive (netral) `#c8ccd4`.
- **Frame ornament = tier:** Tier 1 one band + one element motif · Tier 2 double band + two motifs · Tier 3 double band +
  seven motifs around the rim. Passive icons use the netral frame with a four-point star.
- Each icon entry sets `el`, `tier`, `type`, `pose`, crop (`sx`, `sy`, `k`), background (`bg: 'rays' | 'rings'`), and optional
  `pre()` / `fx()` layers. Copy the Usher entries (`ICONS_US`) as the template. See `skill_icons.png`.

## 6. VN portraits (`kit_vn.js`)
- Cleaner, larger, more detailed than battle sprites: smooth cel shading, softer lines, full standing body.
- Portrait key is `"<who>|<expression>"`. Only the expressions in `vn_bd.png`, `vn_ps.png`, `vn_wm.png` exist; adding one means
  adding it in `trio_ex.js` and showing the owner a before/after.
- Other speakers are in `vn_others.png`. Mirror selves (`m_bd` …) are flipped with a fixed creepy grin.

## 7. The owner's illustration style (for reference only)
Files: `docs/art_refs/artwork_*.jpg`. Anime-style cel-shaded illustrations with bold clean lineart, warm lantern/amber light,
soft bokeh and floating particles, detailed story backgrounds (shops, jars, signs in Indonesian), and the character in a
three-quarter half-body pose holding their signature props. Sprites should match the costume details in these pictures
(colours, props, mask, badge) so the battle sprite and the illustration read as the same person.

## 8. Checklist before handing in art
- [ ] Rendered a preview sheet and compared it side by side with the matching file in `docs/art_refs/`.
- [ ] Ink outline `#141216`, line weights as in §2, hatching on the shadow side.
- [ ] Face, hair and signature colours of the contractor unchanged; costume clearly says who is imitated.
- [ ] 4 attack poses + 5 icons (4 skills + passive) for an Identity; icon frame colour matches each skill's element.
- [ ] No copyrighted characters, logos or real people.
- [ ] Ran `python3 tools/make_art_refs.py` so the reference sheets include the new art.
