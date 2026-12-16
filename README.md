# Patchwork Company · Chapter 1

Game RPG gacha berbasis canvas (HTML + JS murni), terinspirasi Limbus Company.

- Aturan proyek untuk Claude: `CLAUDE.md`
- Unit kerja (subagent): `.claude/agents/`
- Prosedur identity baru: `.claude/skills/new-identity/SKILL.md`
- Aturan balancing: `docs/balancing_rules.md`
- Referensi skill & status (otomatis): `docs/skills_reference.md`, `docs/status_reference.md`

## Build
```
python3 build_g3.py        # hasil: dist/index.html + dist/theme.mp3
```
Buka `dist/index.html` di browser untuk bermain.

## Tes
```
bash scripts/setup.sh      # sekali saja: Playwright + Chromium
python3 tests/t_err.py
python3 tests/t_bal_us.py b1 b4 b5 boss
```

## Versi online
Game yang sudah terbit: https://claude.ai/artifact/22ANNDa6GBiTFyrgkYkbv6
