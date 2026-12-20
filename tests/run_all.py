# Build the game, run every test, print a PASS/FAIL table. Exit code 1 if the build or any test fails.
#   python3 tests/run_all.py                 # build + all tests (sequential)
#   python3 tests/run_all.py -j 2            # run 2 tests at a time (faster, slightly more timing noise)
#   python3 tests/run_all.py --seed 7        # base seed for seeded tests (also env PW_SEED)
#   python3 tests/run_all.py --boss-seeds 10 # boss runs per team (default 5; fail below 3/5)
#   python3 tests/run_all.py t_err t_content # only these tests
#   python3 tests/run_all.py --nobuild
import os, sys, time, subprocess
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)

def opt(name, default=None):
  a = sys.argv
  for i, x in enumerate(a):
    if x == name and i + 1 < len(a): return a[i + 1]
  return default

def main():
  seed = opt('--seed', os.environ.get('PW_SEED', ''))
  boss = opt('--boss-seeds', '5')
  jobs = int(opt('-j', '1'))
  vals = {seed, boss, opt('-j')}
  only = [x for x in sys.argv[1:] if not x.startswith('-') and x not in vals]
  bal_story = ['b1', 'b2', 'b3', 'b4', 'b5', 'b6']
  tests = [
    ('t_err', []), ('t_content', []), ('t_title', []), ('t_dist', []), ('t_hub', []), ('t_chars', []),
    ('t_gacha', []), ('t_id2', []), ('t_vn2', []), ('t_cutscene', []), ('t_hollow', []), ('t_farmskip', []),
    ('t_side', []), ('t_credits', []), ('t_unfocused', []),
    ('t_bal', bal_story + ['--noshots']), ('t_bal_us', bal_story + ['--noshots']),
    ('t_bal:boss', ['boss', '--seeds', boss, '--noshots']), ('t_bal_us:boss', ['boss', '--seeds', boss, '--noshots']),
  ]
  if only: tests = [t for t in tests if t[0] in only or t[0].split(':')[0] in only]
  env = dict(os.environ)
  if seed: env['PW_SEED'] = str(seed)
  rows = []
  if '--nobuild' not in sys.argv:
    t0 = time.time(); r = subprocess.run([sys.executable, os.path.join(ROOT, 'build_g3.py')], cwd=ROOT, capture_output=True, text=True)
    print(r.stdout.strip(), r.stderr.strip()[-2000:])
    rows.append(('build_g3.py', r.returncode == 0, time.time() - t0, r.stdout.strip().splitlines()[-1:] or r.stderr.strip().splitlines()[-1:]))
    if r.returncode != 0:
      table(rows); sys.exit(1)

  def one(t):
    name, args = t; f = name.split(':')[0] + '.py'; t0 = time.time()
    try:
      r = subprocess.run([sys.executable, os.path.join(HERE, f), *args], cwd=ROOT, capture_output=True, text=True, env=env, timeout=1500)
      out = r.stdout + r.stderr; ok = r.returncode == 0
    except subprocess.TimeoutExpired as e:
      out = (e.stdout or b'').decode(errors='replace') if isinstance(e.stdout, bytes) else (e.stdout or ''); out += '\nTIMEOUT'; ok = False
    lines = [l for l in out.splitlines() if l.strip()]
    note = [l for l in lines if l.startswith('FAIL ') or 'Traceback' in l or 'Error' in l][:3] or \
           [l for l in lines if 'win rate' in l][:1] or lines[-1:]
    with open(os.path.join(HERE, '.last_' + name.replace(':', '_') + '.log'), 'w') as fh: fh.write(out)
    print(('PASS ' if ok else 'FAIL ') + name + ' (%.0fs)' % (time.time() - t0), flush=True)
    return (name, ok, time.time() - t0, note)

  with ThreadPoolExecutor(max_workers=max(1, jobs)) as ex:
    rows += list(ex.map(one, tests))
  table(rows)
  sys.exit(0 if all(r[1] for r in rows) else 1)

def table(rows):
  print('\n%-16s %-5s %6s  %s' % ('TEST', 'RES', 'TIME', 'NOTE'))
  print('-' * 90)
  for n, ok, dt, note in rows:
    print('%-16s %-5s %5.0fs  %s' % (n, 'PASS' if ok else 'FAIL', dt, (' | '.join(note))[:120]))
  bad = [r[0] for r in rows if not r[1]]
  print('-' * 90); print('ALL PASS' if not bad else 'FAILED: ' + ', '.join(bad))
  print('(logs: tests/.last_<test>.log)')

if __name__ == '__main__':
  main()
