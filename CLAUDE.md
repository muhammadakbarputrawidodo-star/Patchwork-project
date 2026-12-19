# Patchwork Company — project rules

Patchwork Company is a browser game (HTML canvas, no framework): a gacha-style turn-based RPG inspired by
Limbus Company. Coin clashes, status effects, visual-novel story scenes, a hub, Identities and a gacha (Extract).
Chapter 1 is "Strings at Dusk". Contractors: Baldric (`bd`, knight/tank), Patcheson (`ps`, jester king),
Whisperwyn (`wm`, puppeteer).

## Language
- Talk to the owner in **Indonesian**. All text inside the game is **English**.
- Keep replies short; the owner reads on a phone.

## Publishing words (the owner controls releases)
- "Jangan update dulu" / "jangan update" = do NOT publish or deploy. Work on a branch, show previews only.
- "Waktunya update" / "Update gamenya" = build, run the full test suite, then publish.
- Never publish when a test fails. Report the failure instead.

## You are the coordinator
The main session coordinates. Split each request into parts and hand them to the units in `.claude/agents/`:

| Unit | Owns |
|---|---|
| `balance-unit` | Skill, passive and number design. Writes a spec in `docs/designs/`. Checks `docs/balancing_rules.md`. Never edits game code. |
| `art-unit` | Battle sprites, attack poses, skill icons, artwork import. Makes preview sheets. |
| `engine-unit` | Turns specs into code (`g3_*.js`), wires gacha/UI data, builds. |
| `story-ui-unit` | Dialogue, VN scenes, menus, hub screens, sound hooks. |
| `qa-unit` | Builds, runs every test, takes screenshots, checks specs against rules, reports. Changes nothing. |

Typical order for new content: balance-unit (spec) → art-unit and engine-unit in parallel → qa-unit.
For "buat identity baru …" follow the skill `.claude/skills/new-identity/SKILL.md`.
Show the owner the spec and preview images before anything is published.

## Build and test
- Build: `python3 build_g3.py` → writes `battle_test.html` and `dist/index.html` (+ `dist/theme.mp3`).
  The build concatenates files in a fixed order (see `build_g3.py`). A new JS file must be added to its lists.
- Build: `dist/index.html` loads artwork from `dist/art/*.jpg` (split from `art.js` by the build); `battle_test.html` keeps it inline.
- Tests (run from the repo root, need Playwright + Chromium). Every test exits non-zero on failure:
  - `python3 tests/run_all.py` — builds, runs every test, prints a PASS/FAIL table (`-j 2` faster, `--boss-seeds N`, `--seed S`).
  - Autoplay is seeded (`--seed S` or env `PW_SEED`); shared helper `tests/_pw.py`.
  - `python3 tests/t_content.py` — data integrity (Identities, skills, passives, statuses, icons, no "Sinners" on the hub).
  - `python3 tests/t_err.py` — page loads with no JS errors (prints `[]` when clean).
  - `python3 tests/t_bal.py b1 b4 boss` — story battles with base Identities (prints VICTORY/DEFEAT).
  - `python3 tests/t_bal_us.py b1 b4 b5 boss` — same with all Keepsake Identities equipped.
  - `python3 tests/t_side.py`, `tests/t_gacha.py`, `tests/t_hub.py`, `tests/t_id2.py` — side stages, gacha, hub, Identity screens.
  - Story fights re-run once with the next seed on DEFEAT. Boss runs seeds 1..N (`--seeds N`, default 5) and fails only below 3/5 wins.
- Regenerate reference docs after any skill/status change: `python3 tools/gen_docs.py`.
- Proxy/font 403 noise in test output is harmless.

## Code map
- `g3_data.js` base skills (`SK`), passives (`PASS`), statuses (`ST`), elements, level formulas.
- `g3_core.js` clash, damage, `add()` for statuses. `g3_flow.js` turn flow. `g3_enemies.js` enemies and bosses.
- `g3_ident.js` Identity system: `IDENT`, identity skills/passives, Charge/Unique Charge helpers, gacha pool data.
- `g3_gacha.js` Extract/Dispense. `g3_chars.js` roster, character detail, Identity select. `g3_hub.js` hub. `g3_story.js` story/VN flow, settings.
- Sprites: `battle.js` (base), `identity_sprites.js`, `identity_usher.js`; attack poses in `attack.js`, `identity_atk.js` (`ATKX`).
- Icons: `icons.html` (`ICONS_*` arrays; the build slices this file up to the `const SETS` line — keep that line).
- Artwork: `art.js` (`ARTSRC`, base64 JPEG). Source images `art_*.jpg`.
- Test hooks: `window.__PW` (go, startStage, weave, equip, ownId, give, data …).

## Lore and story
- Team members are called **Patches** (not Sinners). Any UI text that still says "Sinners" (e.g. the hub nav button) should read "Patches".
- Before writing any story, dialogue, character text, enemy lore or Identity flavour: read `docs/story_guide.md`.
- Source lore (Indonesian notes from the owner): `docs/lore/` — see `docs/lore/README.md` for which file wins when they disagree.
- Older design notes (some numbers outdated; the code wins): `docs/design_history/`.

## Design rules
- Balancing rules A–G and guidelines 1–12: `docs/balancing_rules.md`. Every new skill or Identity must pass them.
- Current skills and statuses: `docs/skills_reference.md`, `docs/status_reference.md` (generated — do not hand-edit).
- Identities only imitate a boss's look and style; bosses are obstacles, Identities help the team.
- Art: read `docs/art_guide.md` and compare with the sheets in `docs/art_refs/` (regenerate with `python3 tools/make_art_refs.py`).
  Identity illustrations (gacha card / character detail) are drawn by the owner, never generated. No copyrighted characters.
