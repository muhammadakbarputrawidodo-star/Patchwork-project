# Story guide — how Patchwork Company stories are written

Read this before writing any scene, dialogue line, character bio, enemy lore or Identity flavour text.
The lore files are in Indonesian (owner's notes); everything that appears in the game is English.

## 1. Canon order (when sources disagree)
1. **The game itself** (`story_data.js`) and `docs/lore/chapter1_script_v2.md` — the current, final Chapter 1.
2. `docs/lore/world_building_velmora.md` — the world: Velmora, Border, The Desert, The Lead, String, Hollow, The Lining, syndicates, contractors, Patchwork Company, The Silk, Bobbin.
3. `docs/lore/character_profiles.md` — the trio's wounds, contradictions, philosophy and arcs. **Use it for the inner life, not for speech style** (speech style changed in Script v2, see §3).
4. `docs/lore/chapter1_enemies.md`, `docs/lore/base_hollow.md` — enemy roster and Hollow mechanics/lore.
5. `docs/lore/chapters_2_4_plan.md` — approved direction for Chapters 2–4 (follow it; ask before changing a death, a special power or a new recurring faction).
6. `docs/lore/chapter1_outline.md` — an **older** draft (Thimblewick, Bellwarden, Gildmere). Superseded by Script v2; only mine it for ideas.
Open questions listed at the end of the world-building file are still undecided: never answer them in game text without asking the owner.

## 1b. Terminology
- Members of Patchwork Company are called **Patches** (singular **Patch**), never "Sinners". UI numbering: *Patch No. 1 · Baldric*. Outsiders who look down on them (Rook Varga, some Darners) call them **Scraps**.
- "Contractor" stays the general profession in Velmora; a Patch is a contractor of Patchwork Company.

## 2. The world in ten lines
- Velmora: six great cities inside the **Border**; outside is **The Desert**. Each city is run by a company with an **Extraction**; kings are figureheads. Above all sits the unseen **The Lead**.
- Everyone carries a **String** (mental thread). Strings power **Loomtech** (brass, wood, stained glass, cloth — medieval-looking tech).
- People who sell or lose too much of themselves become **Hollows**. Some Hollows still smile and call their family's names: horror comes from that, never from gore.
- **The Lining** is a mirror dimension under the cities (Scenes 8–10).
- **Fall Night**: something fell from the sky and shattered into **The Silk**. Silk in a body multiplies power and rots the mind. **Every chapter ends with a boss who has pushed Silk into their body**; the team takes the Silk back.
- **Patchwork Company**: a small contractor office in mustard-yellow coats, led by the unseen **Director**; orders come through **The Voice** (red letters, speaks inside heads). Rule number one: no drawn weapons inside Bobbin.
- **Bobbin**: a living van. Cannot speak: honks, blinks, engine noises — written in [square brackets]. Likes Halim because Halim has no String.
- **Halim**: the player's viewpoint. Fell from the sky, no memories, can only say "Squeak" (translation in brackets). He narrates in first person, like Dante in Limbus Company.
- Tone: beautiful from afar, rotten up close. Days are warm and funny, nights are bleak and quiet. Loss is real; cruelty is never shown in detail.
- Theme of the whole game: **wearing a costume vs choosing yourself** (chosen, inherited and forced roles).

## 3. Character voices (Script v2 — authoritative)
| Speaker | Modelled on | How they talk | Never |
|---|---|---|---|
| Baldric (`bd`) | Don Quixote | Archaic and grand ("thou", "'tis"), "Whaaaat ho!", ballads, JUSTICE in capitals, overly heroic | Cool or cynical; quiet competence |
| Patcheson (`ps`) | Hong Lu | Kind, rich, innocent noble; "Hm hm", mentions the servants back at the palace, calm in creepy places, funny without meaning to be | Mean jokes; panicking first |
| Whisperwyn (`wm`) | Ishmael | Short, dry, blunt; the straight man; secretly cares most; scolds Baldric | Long speeches; open sentimentality (until a breaking point) |
| Halim (`hl`) | Dante | Only `Squeak` + translation in brackets; first-person narration in italics | Full spoken sentences |
| Bobbin (`bob`) | — | `[honk]`, `[HONK.]`, `[headlights blink twice]` | Words |
| The Voice (`voice`) | — | Calm, cryptic, a little fond; never answers directly | Exposition dumps |
| Patchy (tutorial mascot) | 1930s rubber-hose cartoon clown (owner's design, `patchy.js`) | Bouncy cartoon host: "Hiya, pal!", "Easy peasy!", short playful lines, slapstick asides; The Voice's puppet in the tutorial | Lore exposition; mean jokes; appearing in story scenes unless the owner asks |
Each trio member has a hidden wound that a chapter can open (Chapter 1 used the Mirror Twins):
Baldric always arrives too late · the laughter Patcheson got at court was paid for · Whisperwyn lies to be kind.

## 4. Chapter structure (follow Chapter 1)
- Each contractor chapter: a close person dies (at least one), caused by the contractor's own choice or special power; the boss is a Silk-bearer handed the Silk by The Prompters and mirrors the contractor's worst path. The 7 beats: Setup, Foreshadowing, Escalation, Revelation, Collapse, Resolution, Aftermath. See `docs/lore/chapters_2_4_plan.md`.
- **Trauma on the road:** on the way to a Patch's own chapter, that Patch shows trauma symptoms before the city is even in sight (table in `docs/lore/chapters_2_4_plan.md`, section "Trauma di perjalanan"). Write them as small actions, not speeches, so they work as fair foreshadowing.
- Recurring cast from Chapter 2: The Darning Corps (company troops, Captain Hemlock Saye), The Prompters (Hesper Vane), Rook Varga (mercenary rival). Contractors 7–12 do not exist yet.
- ~11 scenes per chapter, 95–150 lines each, with battles in between (Chapter 1: 7 battles + boss).
- Arc: arrival and comedy → a local person with a small, sad problem (Pip) → night/Silent Hour horror → syndicate or broker villain → The Lining → each trio member's wound exposed → a tragic boss who is the mirror of someone → quiet dawn → epilogue with The Voice.
- The boss is pitiable, not evil for fun: give them a concrete lost thing (Ossian lost his daughter Lark; Row A Seat 13 was her seat).
- Each scene opens with a location line and a background. End scenes on a small image, not a speech.
- Funny lines come in quick 3-beat exchanges (setup by Baldric/Patcheson, deadpan cut by Whisperwyn, honk from Bobbin).
- Choices are rare and matter later (`pipStay`). Use `if` blocks for consequences.

## 5. Writing it into the game (`story_data.js`)
`STORY_NODES` is a list of scenes; each scene is a list of nodes. `STORY_META` holds `[label, title, location]` per scene.
| Node | Example |
|---|---|
| background | `{"t":"bg","k":"09_canal"}` |
| narration (Halim, shown in italics) | `{"t":"nar","x":"The canal smelled of wet paper."}` |
| line | `{"t":"say","w":"wm","n":"Whisperwyn","x":"Don't.","e":"deadpan"}` |
| sub-heading | `{"t":"sub","x":"The first applicant"}` |
| topics menu | `{"t":"topics","opts":[...],"br":[[nodes],[nodes]]}` |
| choice | `{"t":"choice","flag":"pipStay","opts":[{"l":"We go.","v":0,"say":"Squeak. (We go.)"}]}` |
| conditional | `{"t":"if","c":"pipStay","nodes":[...]}` |
| battle | `{"t":"battle","id":"b1"}` (enemy waves are defined in `g3_enemies.js`) |
| end of chapter | `{"t":"end"}` |
Speaker codes: `bd` Baldric, `ps` Patcheson, `wm` Whisperwyn, `hl` Halim, `bob` Bobbin, `voice` The Voice, `pip` Pip, `gk` Hook-Hand Garrick, `os` Ossian Pawl, `us` The Usher, `kt` Missus Kettle, `rw` Quay Rat Rowdy, `out` Voice Outside, `m_bd`/`m_ps`/`m_wm` mirror selves, `all` Everyone.
Expressions already used in Chapter 1 (`e`); check `kit_vn.js` before using any other:
- `bd`: neutral, smile, excited, proud, determined, flustered, surprised, angry, sad, crying, sobbing, guilty, panic
- `ps`: cheerful, curious, innocent, smirk, serious, sad, crying, panic
- `wm`: calm, deadpan, annoyed, exasperated, tch, angry, serious, surprised, worried, guilty, sad, panic, threadseer (spiral eyes, battle trance)
Backgrounds used so far: `01_bobbin_dusk` … `14_bridge_dawn` (drawn in `kit_bg.js`). A new location needs a new background from the art-unit.

## 6. Identities and lore
- An Identity is the contractor **wearing a style**, usually borrowed from someone they met (Keepsake & Co. staff in Chapter 1). It imitates looks and fighting style only; the person stays themself.
- Bosses are obstacles; Identities help the team. Give each Identity one line of in-world reason (`why` in `IDENT`).
- Keep Identity titles in the pattern `<Group> <Role> <Name>` (Keepsake Doorman Baldric, Keepsake Broker Patcheson, Keepsake Usher Whisperwyn).

## 7. Checklist before handing in story work
- [ ] Every line in English; Indonesian only in notes for the owner.
- [ ] Voices match §3 (read three lines out loud: could you tell who speaks without the name?).
- [ ] Halim only says "Squeak (…)"; narration in first person.
- [ ] No answer to an open lore question without the owner's approval.
- [ ] All speaker codes, expressions and backgrounds exist (§5).
- [ ] Build passes and `tests/t_vn2.py` shows no errors.
