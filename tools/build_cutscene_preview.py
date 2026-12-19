#!/usr/bin/env python3
"""Build a standalone preview of the Ossian phase-2 cutscene.

Writes previews/cutscene_ossian.html. It reads build_g3.py (without changing or running it)
to reuse the same <head>, the same lib/game file lists and the same <script> order as the real build,
then appends cutscene_ossian.js and a small auto-start script with a Replay button.
The real game build is NOT touched: cutscene_ossian.js is not part of build_g3.py yet.
"""
import ast, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
SRC = open('build_g3.py').read()
tree = ast.parse(SRC)


def str_lists(node):
    """All list literals made only of string constants under node."""
    out = []
    for n in ast.walk(node):
        if isinstance(n, ast.List) and n.elts and all(isinstance(e, ast.Constant) and isinstance(e.value, str) for e in n.elts):
            out.append([e.value for e in n.elts])
    return out


VARS = {}
for st in tree.body:
    if isinstance(st, ast.Assign) and len(st.targets) == 1 and isinstance(st.targets[0], ast.Name):
        VARS[st.targets[0].id] = st.value
head = ast.literal_eval(VARS['head'])
lib_files = str_lists(VARS['libs'])[0]
game_files = str_lists(VARS['game'])[0]

# icons: same slicing as build_g3.py (up to and including the `const SETS` line, then 4 more lines)
L = open('icons.html').read().split('\n')
si = next(i for i, l in enumerate(L) if l.startswith('const SETS'))
icons = '\n'.join(L[2:si + 1]) + '\n' + '\n'.join(L[si + 2:si + 6])

libs = ''.join(open(f).read() + '\n' for f in lib_files)
game = ''.join(open(f).read() + '\n' for f in game_files)

# <script> order: take it from the line in build_g3.py that writes battle_test.html
wline = next(l for l in SRC.split('\n') if "open('battle_test.html','w').write(" in l)
parts = []
for m in re.finditer(r"<script>'\+(.*?)\+'</script>", wline):
    expr = m.group(1)
    chunk = []
    for tok in expr.split('+'):
        tok = tok.strip()
        fm = re.match(r"open\('([^']+)'\)\.read\(\)", tok)
        if fm:
            chunk.append(open(fm.group(1)).read())
        elif tok == 'libs':
            chunk.append(libs)
        elif tok == 'game':
            chunk.append(game)
        elif tok == 'icons':
            chunk.append(icons)
        elif tok == "'\\n'":
            chunk.append('\n')
        else:
            raise SystemExit('build_cutscene_preview: unknown token in build_g3.py: ' + tok)
    parts.append(''.join(chunk))
if len(parts) < 5:
    raise SystemExit('build_cutscene_preview: could not read the script order from build_g3.py')

cut = open('cutscene_ossian.js').read()
if "open('cutscene_ossian.js')" in wline:  # already part of the real build
    cut = ''
boot = r'''
(function(){
 const box=document.createElement('div');box.id='csEnd';
 box.style.cssText='position:fixed;inset:0;z-index:9;display:none;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:rgba(5,3,4,.92);font-family:Oswald,sans-serif;color:#c8b48c;font-size:22px;text-align:center';
 box.innerHTML='<div>Preview only: this cutscene is not in the game yet.</div>';
 const btn=document.createElement('button');btn.id='csReplay';btn.type='button';btn.textContent='Replay cutscene';
 btn.style.cssText='min-width:260px;min-height:64px;font:700 28px Oswald,sans-serif;color:#1a0e08;background:#c8963a;border:4px solid #2a1208;border-radius:14px;cursor:pointer;touch-action:manipulation';
 box.appendChild(btn);document.body.appendChild(box);
 function done(){box.style.display='flex'}
 function go(){box.style.display='none';playOssianCutscene(done)}
 btn.addEventListener('click',e=>{e.stopPropagation();go()});
 window.__CS={go,state:()=>window.__CSSTATE?window.__CSSTATE():null,ended:()=>box.style.display==='flex'};
 const wait=()=>{if(window.__PW&&window.__PW.mode&&window.__PW.mode!=='boot')go();else setTimeout(wait,50)};wait();
})();
'''
html = head + ''.join('<script>' + p + '</script>' for p in parts) + '<script>' + cut + '</script><script>' + boot + '</script></body></html>'
os.makedirs('previews', exist_ok=True)
open('previews/cutscene_ossian.html', 'w').write(html)
print('ok: previews/cutscene_ossian.html (%d KB)' % (len(html) // 1024))
