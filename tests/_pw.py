# Shared Playwright helper for the Patchwork tests.
#   - launches Chromium (/usr/bin/google-chrome when present)
#   - loads battle_test.html (or any URL) and waits for the title screen
#   - collects page errors (proxy/font 403 noise is ignored)
#   - seeds Math.random with a small PRNG (mulberry32) via add_init_script
#     seed: --seed N on the command line, else env PW_SEED, else DEFAULT_SEED.
#     seed=None keeps the browser's own Math.random.
#   - Checker: check(name, ok, info) + finish() -> exit code 1 when any check failed.
# Note: the seed fixes the random sequence, but battle animations are frame-timed, so two runs with the
# same seed are usually, not always, identical. Use several seeds for balance numbers.
import os, sys, shutil, asyncio, contextlib
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CHROME = '/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else (
    shutil.which('google-chrome') or shutil.which('chromium') or shutil.which('chromium-browser'))
PAGE = 'file://' + ROOT + '/battle_test.html'
DEFAULT_SEED = 12345
NOISE = ('403', 'fonts.googleapis', 'fonts.gstatic', 'ERR_TUNNEL', 'ERR_PROXY', 'net::ERR')

def _argval(name, default=None):
  a = sys.argv
  for i, x in enumerate(a):
    if x == name and i + 1 < len(a): return a[i + 1]
    if x.startswith(name + '='): return x.split('=', 1)[1]
  return default

def args():
  """Positional CLI args without the --flag value pairs used here."""
  out, skip = [], False
  for x in sys.argv[1:]:
    if skip: skip = False; continue
    if x in ('--seed', '--seeds', '--team'): skip = True; continue
    if x.startswith('--'): continue
    out.append(x)
  return out

def flag(name): return name in sys.argv

def seed():
  v = _argval('--seed', os.environ.get('PW_SEED'))
  return int(v) if v not in (None, '') else DEFAULT_SEED

def nseeds(default):
  v = _argval('--seeds', os.environ.get('PW_SEEDS'))
  return int(v) if v else default

def seed_js(s):
  return ("(()=>{let a=%d>>>0;Math.random=function(){a=(a+0x6D2B79F5)>>>0;let t=a;"
          "t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);"
          "return((t^(t>>>14))>>>0)/4294967296};window.__PW_SEED=%d})();") % (s, s)

def is_noise(msg): return any(n in msg for n in NOISE)

class Checker:
  def __init__(self, name=''):
    self.name = name; self.fails = []; self.warns = []
  def check(self, name, ok, info=''):
    print(('PASS ' if ok else 'FAIL ') + name + ((' ' + str(info)) if info != '' else ''), flush=True)
    if not ok: self.fails.append(name)
    return ok
  def warn(self, name, info=''):
    print('WARN ' + name + ((' ' + str(info)) if info != '' else ''), flush=True); self.warns.append(name)
  def errors(self, errs, label='no JS page errors'):
    return self.check(label, not errs, errs[:3] if errs else '')
  def finish(self):
    print('FAILS', self.fails, flush=True)
    sys.exit(1 if self.fails else 0)

@contextlib.asynccontextmanager
async def browser(extra_args=()):
  async with async_playwright() as p:
    b = await p.chromium.launch(executable_path=CHROME, args=['--no-sandbox', *extra_args])
    try: yield b
    finally: await b.close()

async def open_page(b, seed_val='default', url=None, wait_title=True, viewport=(1280, 720)):
  """New isolated context + page. Returns (page, errs). seed_val: int, None (no seeding) or 'default'."""
  ctx = await b.new_context(viewport={'width': viewport[0], 'height': viewport[1]})
  pg = await ctx.new_page()
  s = seed() if seed_val == 'default' else seed_val
  if s is not None: await pg.add_init_script(seed_js(s))
  errs = []
  def _err(e):
    m = str(e) + ' @ ' + (e.stack or '')[:300]
    if not is_noise(m): errs.append(m)
  pg.on('pageerror', _err)
  await pg.goto(url or PAGE)
  if wait_title: await wait_title_screen(pg)
  return pg, errs

async def wait_title_screen(pg, timeout=15000):
  try:
    await pg.wait_for_function("window.__PW&&__PW.mode==='title'", timeout=timeout)
  except Exception:
    pass
  await pg.wait_for_timeout(600)

async def enter_battle(pg, maxn=120):
  """Skip VN scenes until the battle (team select) shows, then press BEGIN (#go)."""
  for _ in range(maxn):
    if await pg.evaluate("__PW.mode") == 'battle': break
    await pg.evaluate("(()=>{const S=__PW.SC;if(S&&S.choice){__PW.pickChoice(0)}else __PW.skip()})()"); await pg.wait_for_timeout(30)
  await pg.wait_for_timeout(300)
  await pg.click('#go'); await pg.wait_for_timeout(700)

async def autoplay(pg, max_turns=120, on_plan=None):
  """Autoplay until a result. Skips boss intro / cutscenes. Returns (result, dbg)."""
  await pg.evaluate("__PW.skipCut&&__PW.skipCut()")
  await pg.evaluate("__PW.fast=1")
  for _ in range(max_turns * 3):
    if await pg.evaluate("__PW.result"): break
    if await pg.evaluate("__PW.phase") == 'plan':
      if on_plan: await on_plan()
      await pg.evaluate("__PW.autoPlan();__PW.runTurn()")
    await pg.wait_for_timeout(300)
    await pg.evaluate("__PW.skipCut&&__PW.skipCut()")
  r = await pg.evaluate("__PW.result"); d = await pg.evaluate("__PW.dbg()")
  return r, d

def run(coro):
  asyncio.run(coro)
