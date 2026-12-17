---
name: new-identity
description: Full procedure for adding a new Identity to Patchwork Company, from concept to tested build. Use when the owner says "buat identity baru", "buat id baru" or asks for a new costume/version of a contractor.
---
# New Identity procedure

Input from the owner: which contractor (Baldric `bd`, Patcheson `ps`, Whisperwyn `wm`), whose style it imitates,
rarity (★2 or ★3), and optional artwork. If the rarity is missing, ask once; if the owner is away, use ★2 and say so.

1. **Concept** (coordinator): name `Keepsake <Role> <Name>` style title, id `<ch>_<tag>`, which visual traits are
   imitated, how it helps the team (Identities help; bosses obstruct).
2. **Spec** → `balance-unit`: writes `docs/designs/<id>.md` with the rule-check table. Show the owner the summary and
   wait for approval if the owner is present.
3. **Visuals** → `art-unit` (can run in parallel with step 4 once the spec is approved): sprite, 4 attack poses,
   5 icons (4 skills + passive) following `docs/art_guide.md`, artwork import if the owner gave an illustration
   (otherwise report that an illustration is still needed; never generate one). Preview PNGs in `previews/`.
4. **Code** → `engine-unit`: data, skills, passive, gacha pool, crops, build, `tools/gen_docs.py`.
5. **QA** → `qa-unit`: full suite. Fix and repeat until "SIAP PUBLISH".
6. **Report** to the owner in Indonesian: concept, skills (short), rule check, preview images, test table.
7. **Publish only if the owner said "Waktunya update"** (see CLAUDE.md). Otherwise stop here.
