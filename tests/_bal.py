# Story battle autoplay test, shared by t_bal.py (base team) and t_bal_us.py (Keepsake team).
#   python3 tests/t_bal.py [b1 b4 boss ...] [--seed S] [--seeds N] [--noshots]
# Story fights: expect VICTORY with seed S; on DEFEAT re-run once with seed S+1 (one autoplay loss is normal).
# Boss (Ossian): run seeds 1..N (default 5), report the win rate, FAIL only when wins < 3/5 of the runs.
# The 3/5 threshold is a provisional floor chosen by the test owner, not an official balance target.
import sys
from _pw import browser, open_page, enter_battle, autoplay, Checker, args, seed, nseeds, flag, run

SEQ = [(2, 'b1', 1), (4, 'b2', 3), (5, 'b3', 5), (6, 'b4', 7), (7, 'b5', 9), (8, 'b6', 10), (9, 'boss', 12)]
BOSS_MIN = (3, 5)  # provisional: at least 3 wins per 5 runs
KEEP = "__PW.ownId('bd_gk');__PW.ownId('ps_op');__PW.ownId('wm_us');__PW.equip('bd_gk');__PW.equip('ps_op');__PW.equip('wm_us')"

async def one(b, st, bid, lv, s, keep, shots):
  pg, errs = await open_page(b, s)
  await pg.evaluate(f"(()=>{{const S=__PW.SAVE;S.lv={{bd:{lv},ps:{lv},wm:{lv}}}}})()")
  if keep: await pg.evaluate(KEEP)
  await pg.evaluate(f"__PW.startStage({st})"); await pg.wait_for_timeout(200)
  await enter_battle(pg)
  await pg.evaluate("__PW.skipCut&&__PW.skipCut()"); await pg.wait_for_timeout(300)
  if shots: await pg.screenshot(path=f'z_{bid}_t1.png')
  state = {'shot': 0}
  async def on_plan():
    if shots and not state['shot'] and (await pg.evaluate("__PW.dbg().turn")) == 4:
      await pg.evaluate("__PW.fast=0"); await pg.wait_for_timeout(600); await pg.screenshot(path=f'z_{bid}_t4.png')
      state['shot'] = 1; await pg.evaluate("__PW.fast=1")
  r, d = await autoplay(pg, 90, on_plan)
  print(bid, 'lv', lv, r, 'turn', d['turn'], [(u[0], u[1], u[2]) for u in d['U']], 'seed', s, flush=True)
  if shots: await pg.wait_for_timeout(1200); await pg.screenshot(path=f'z_{bid}_end.png')
  await pg.context.close()
  return r, errs

async def main(keep):
  ck = Checker(); only = args(); shots = not flag('--noshots'); s0 = seed(); allerr = []
  team = 'keepsake' if keep else 'base'
  async with browser() as b:
    for st, bid, lv in SEQ:
      if only and bid not in only: continue
      if bid == 'boss':
        n = nseeds(BOSS_MIN[1]); wins = 0
        for i in range(1, n + 1):
          r, e = await one(b, st, bid, lv, i, keep, shots and i == 1); allerr += e; wins += (r == 'VICTORY')
        need = -(-BOSS_MIN[0] * n // BOSS_MIN[1])
        ck.check(f'{team} boss win rate >= {BOSS_MIN[0]}/{BOSS_MIN[1]}', wins >= need, f'{wins}/{n} (seeds 1..{n})')
      else:
        r, e = await one(b, st, bid, lv, s0, keep, shots); allerr += e
        if r != 'VICTORY':
          print(bid, 'DEFEAT on seed', s0, '- rerun with seed', s0 + 1, flush=True)
          r, e = await one(b, st, bid, lv, s0 + 1, keep, False); allerr += e
        ck.check(f'{team} {bid} VICTORY', r == 'VICTORY', r)
  print(allerr[:6]); ck.errors(allerr); ck.finish()

def start(keep): run(main(keep))
