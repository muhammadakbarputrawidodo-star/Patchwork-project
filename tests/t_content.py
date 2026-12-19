# Content integrity: Identities, skills, passives, statuses, icons, artwork, gacha pool, and no "Sinners" in hub UI.
#   - every Identity in IDENT: passive exists and has exactly 3 effect lines, skills t1/t2/t3/def exist, icons exist,
#     artwork key exists in ARTSRC
#   - every base character (CH) skill and loadout (LOAD) skill exists and has an icon
#   - every gacha POOL id exists in IDENT
#   - every status name used in game code (add(...,'X'), ainf(...,'X'), Charge helpers, .st.X) exists in ST
#   - no text containing "Sinner" is drawn on the hub screens (team members are called Patches)
import os, re, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _pw import browser, open_page, Checker, run, ROOT

HUB = ['menu', 'drive', 'theater', 'chars', 'loom', 'storage', 'stages', 'idsel', 'farm']
CAPTURE = """(()=>{const T=window.__TXT=new Set();for(const P of [CanvasRenderingContext2D.prototype,
  (typeof OffscreenCanvasRenderingContext2D!=='undefined'?OffscreenCanvasRenderingContext2D.prototype:null)]){if(!P)continue;
  for(const f of ['fillText','strokeText']){const o=P[f];P[f]=function(t,...a){try{T.add(String(t))}catch(e){}return o.call(this,t,...a)}}}})();"""

async def main():
  ck = Checker()
  async with browser() as b:
    pg, errs = await open_page(b)
    await pg.add_init_script(CAPTURE)
    d = json.loads(await pg.evaluate("""(()=>{const D=__PW.data();const j=o=>o;return JSON.stringify({
      IDENT:D.IDENT, SK:Object.keys(D.SK), PASS:Object.fromEntries(Object.entries(D.PASS).map(([k,v])=>[k,{n:v.n,d:v.d,icon:v.icon}])),
      ST:Object.keys(D.ST), ICON:Object.keys(D.ICONSALL),
      CH:D.CH||null, LOAD:D.LOAD||null, POOL:D.POOL||null, ART:(typeof ARTSRC!=='undefined')?Object.keys(ARTSRC):[]})})()"""))
    SK, ST, ICON, PASS, ART = set(d['SK']), set(d['ST']), set(d['ICON']), d['PASS'], set(d['ART'])

    # Identities
    for i, I in d['IDENT'].items():
      P = PASS.get(I.get('pas'))
      ck.check(f'{i}: passive {I.get("pas")} exists', P is not None)
      if P:
        ck.check(f'{i}: passive has exactly 3 effects', isinstance(P.get('d'), list) and len(P['d']) == 3, len(P.get('d') or []))
        if not i.endswith('_base'):
          ck.check(f'{i}: passive icon {P.get("icon")} exists', P.get('icon') in ICON)
      for slot in ('t1', 't2', 't3', 'def'):
        s = I.get(slot)
        ck.check(f'{i}: {slot} skill {s} exists', s in SK)
        ck.check(f'{i}: {slot} icon {s} exists', s in ICON)
      if I.get('art'): ck.check(f'{i}: artwork {I["art"]} in ARTSRC', I['art'] in ART)
    # base characters
    ck.check('CH/LOAD reachable via __PW.data()', bool(d['CH']) and bool(d['LOAD']))
    if d['CH']:
      for k, c in d['CH'].items():
        sk = list(c.get('t1', [])) + list(c.get('t2', [])) + [c.get('t3'), c.get('def')]
        miss = [s for s in sk if s not in SK]; noi = [s for s in sk if s not in ICON]
        ck.check(f'CH {k}: all skills exist', not miss, miss); ck.check(f'CH {k}: all skill icons exist', not noi, noi)
        ck.check(f'CH {k}: passive exists with 3 effects', k in PASS and len(PASS[k]['d']) == 3)
        ck.check(f'CH {k}: passive icon exists', k in PASS and PASS[k].get('icon') in ICON, PASS.get(k, {}).get('icon'))
    if d['LOAD']:
      miss = [s for v in d['LOAD'].values() for s in v.values() if s not in SK]
      ck.check('LOAD: loadout skills exist', not miss, miss)
    # gacha pool
    if d['POOL'] is not None:
      ids = [x for v in (d['POOL'].values() if isinstance(d['POOL'], dict) else d['POOL']) for x in (v if isinstance(v, list) else [v])]
      miss = [x for x in ids if isinstance(x, str) and x not in d['IDENT']]
      ck.check('POOL: every id is in IDENT', not miss, miss)
    else:
      ck.warn('POOL not reachable from the page')

    # statuses used in code
    src = open(os.path.join(ROOT, 'game.js')).read()
    used = set()
    for pat in (r"\badd\([^,()]+,'([A-Z]\w*)'", r"\bainf\([^,()]+,[^,()]+,'([A-Z]\w*)'",
                r"\b(?:chargeGain|uniqGain|chargeSpend)\([^,()]+,'([A-Z]\w*)'", r"\.st\.([A-Z][A-Za-z]+)\b",
                r"\.st\[\s*'([A-Z]\w*)'\s*\]"):
      used |= set(re.findall(pat, src))
    used -= {'Panic'}  # Panic is a unit flag (u.panic) shown like a status, not an ST entry
    miss = sorted(used - ST)
    print('statuses used:', len(used))
    ck.check('every status used in code exists in ST', not miss, miss)

    # hub text: no "Sinners"
    await pg.reload(); await pg.wait_for_function("window.__PW&&__PW.mode==='title'", timeout=15000)
    await pg.evaluate("(()=>{const S=__PW.SAVE;S.cleared=9;S.inv.thimble=840})()")
    await pg.mouse.click(640, 400); await pg.wait_for_timeout(800)
    for m in HUB:
      await pg.evaluate(f"__PW.go('{m}')"); await pg.wait_for_timeout(500)
    txt = await pg.evaluate("[...(window.__TXT||[])]")
    bad = sorted({t for t in txt if re.search(r'sinner', t, re.I)})
    ck.check('hub draws no "Sinners" text', not bad, bad)
    ck.check('hub text was captured', len(txt) > 20, len(txt))
    srcbad = [f for f in ('g3_hub.js', 'g3_chars.js', 'g3_story.js', 'g3_meta.js', 'g3_gacha.js')
              if re.search(r"['\"`][^'\"`\n]*\bSinners?\b[^'\"`\n]*['\"`]", open(os.path.join(ROOT, f)).read())]
    ck.check('no "Sinner" string literals in UI sources', not srcbad, srcbad)
    ck.errors(errs)
  ck.finish()
run(main())
