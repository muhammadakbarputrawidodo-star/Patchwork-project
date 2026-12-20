import os,shutil,json
os.chdir(os.path.dirname(os.path.abspath(__file__)))
L=open('icons.html').read().split('\n'); _si=next(i for i,l in enumerate(L) if l.startswith('const SETS')); icons='\n'.join(L[2:_si+1])+'\n'+'\n'.join(L[_si+2:_si+6])
libs=''.join(open(f).read()+'\n' for f in ['helpers.js','chibi.js','nametag.js','battle.js','attack.js','border.js','hollow.js','coins.js','fx.js','npc.js','ossian_hollow.js','identity_sprites.js','identity_atk.js','identity_usher.js','status_icons.js','patchy.js'])
game=''.join(open(f).read()+'\n' for f in ['story_data.js','g3_data.js','g3_core.js','g3_flow.js','g3_unfocused.js','g3_ui.js','g3_cam2.js','g3_enemies.js','g3_ident.js','g3_input.js','g3_story.js','g3_meta.js','g3_chars.js','g3_hub.js','g3_gacha.js'])
open('game.js','w').write(game)
head='''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#0c0606"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="Patchwork">
<link rel="manifest" href="manifest.webmanifest"><link rel="icon" type="image/png" sizes="192x192" href="icon-192.png"><link rel="apple-touch-icon" href="icon-192.png">
<title>Patchwork Company · Chapter 1</title>
<meta name="claude:search" content="Patchwork Company, Chapter 1: Strings at Dusk. A title screen, story stage select with locked stages, visual-novel cutscenes in a living van, and turn-based coin-clash battles against hooligans, Hollows and Lining dwellers. Earlier description: a playable turn-based battle prototype in a dark ink style: a knight, a jester king and a puppeteer fight three burning hollow monsters. Pick a skill loadout, drag chains onto enemy skills to clash with coin flips, arm defense skills, then press the start gear. Similar to a gacha RPG battle screen.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;600;700&display=swap" rel="stylesheet">
<style>html,body{margin:0;height:100%;background:#0c0606;overflow:hidden;overscroll-behavior:none}@supports (height:100dvh){body{height:100dvh}}body{display:flex;align-items:center;justify-content:center;font-family:Oswald,'Arial Narrow',sans-serif;color:#f4ead6}
#game{width:100vw;height:56.25vw;max-height:100vh;max-width:177.78vh;touch-action:none;display:block}
@supports (height:100dvh){#game{max-height:100dvh;max-width:177.78dvh}}
#safe{position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}
#fsb{position:fixed;z-index:6;width:44px;height:44px;display:none;align-items:center;justify-content:center;padding:0;margin:0;border:1.5px solid rgba(200,150,58,.55);border-radius:10px;background:rgba(20,10,8,.6);cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;opacity:.8}
#fsb:hover,#fsb:focus-visible{opacity:1;border-color:#c8963a}
#hint{position:fixed;inset:auto 0 8px 0;text-align:center;font-size:13px;opacity:.6;pointer-events:none}
@media (orientation:landscape){#hint{display:none}}
#ov{position:fixed;left:0;top:0;width:1280px;height:720px;transform-origin:0 0;display:none;z-index:5;background:rgba(0,0,0,.6)}
#ov .panel{position:absolute;left:70px;right:70px;top:24px;bottom:24px;background:#1c120e;border:3px solid #c8963a;border-radius:16px;overflow-y:auto;padding:26px 34px 40px;box-sizing:border-box;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}
#ov .panel::-webkit-scrollbar{width:12px}#ov .panel::-webkit-scrollbar-thumb{background:#8a5a30;border-radius:6px}
#ov .x{position:sticky;top:0;float:right;font:700 30px Oswald,sans-serif;color:#1a0e08;background:#c8963a;border:0;border-radius:10px;width:52px;height:52px;cursor:pointer;z-index:2}
#ov .head{display:flex;gap:24px;align-items:center;margin-bottom:10px}
#ov .por{width:140px;height:140px;border:5px solid #e8642a;border-radius:18px;background:#120a08}#ov .por.sm{width:84px;height:84px}
#ov .big{font-size:46px;font-weight:700;line-height:1.1}#ov .sub{font-size:21px;color:#c8b48c}#ov .stats{font-size:23px;margin-top:6px}
#ov h3{font-size:26px;color:#c8963a;margin:24px 0 10px;letter-spacing:.04em;text-transform:uppercase;border-bottom:2px solid #4a2e1c;padding-bottom:4px}
#ov p{font-size:21px;line-height:1.45;margin:5px 0}#ov .dim{color:#b8a890}#ov .st{font-size:22px;margin:8px 0}#ov .tip{font-size:19px;color:#d8c8b0}
#ov .chip{display:inline-block;width:18px;height:18px;border-radius:4px;margin-right:8px;vertical-align:-2px}
#ov .card{display:flex;gap:22px;align-items:flex-start;background:#2a1a12;border-radius:14px;padding:16px 20px;margin:12px 0}
#ov .ic{width:120px;height:120px;flex:none}#ov .nm{font-size:30px;font-weight:700}#ov .meta{font-size:19px;color:#c8b48c;margin-bottom:6px}
#ov .tag{font-size:17px;background:#c8963a;color:#1a0e08;border-radius:6px;padding:1px 8px;vertical-align:4px}
#ov .coins{display:flex;align-items:center;gap:5px;margin:4px 0 8px}#ov .coin{width:34px;height:34px}#ov .coins span{font-size:19px;color:#e8d8c0;margin-left:8px}
#ov .cols{display:flex;gap:22px;margin-top:14px}#ov .col{flex:1;background:#2a1a12;border-radius:14px;padding:14px}
#ov .ch{display:flex;align-items:center;gap:14px;margin-bottom:6px}#ov .lab{font-size:18px;color:#c8963a;margin:10px 0 4px}
#ov .row{display:flex;gap:8px}#ov .pick{width:96px;height:96px;border-radius:12px;opacity:.45;cursor:pointer;border:3px solid transparent}
#ov .pick.on{opacity:1;border-color:#f0c070;box-shadow:0 0 16px #f0c070}#ov .pw{position:relative;display:inline-block}#ov .pick.lock{filter:grayscale(1) brightness(.45);opacity:.6;cursor:not-allowed}#ov .lk{position:absolute;left:50%;top:50%;transform:translate(-50%,-60%);font-size:30px;pointer-events:none}
#ov .pick.sel{outline:3px dashed #bfeaf6;outline-offset:2px}
#ov .foes{display:flex;gap:14px;flex-wrap:wrap;margin:8px 0 16px}#ov .foe{display:flex;gap:10px;align-items:center;background:#2a1a12;border-radius:12px;padding:8px 14px 8px 8px;font-size:19px}#ov .foe img{width:70px;height:70px;border-radius:10px;border:3px solid #a8401a;background:#120a08}#ov .foe span{font-size:15px;color:#c8b48c}
#ov .detail{margin-top:10px}#ov .go{display:block;margin:20px auto 0;font:700 34px Oswald,sans-serif;background:#e8642a;color:#1a0e08;border:4px solid #2a1208;border-radius:14px;padding:10px 54px;cursor:pointer}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}</style></head>
<body><canvas id="game"></canvas><div id="safe"></div><button id="fsb" type="button" aria-label="Fullscreen"></button><div id="ov"></div><div id="hint">Rotate your phone to landscape for a bigger battle screen.</div>'''
open('battle_test.html','w').write(head+'<script>'+libs+'</script><script>'+open('itemart.js').read()+'</script><script>'+open('art.js').read()+'</script><script>'+open('sfx.js').read()+'</script><script>'+open('trio_ex.js').read()+'</script><script>'+open('kit_vn.js').read()+'</script><script>'+open('kit_bg.js').read()+'</script><script>'+open('kit_van.js').read()+'</script><script>'+icons+'\n'+open('defico.js').read()+'</script><script>'+game+'</script><script>'+open('bossintro.js').read()+'\n'+open('cutscene_ossian.js').read()+'\n'+open('endcredits.js').read()+'</script></body></html>')
# dist/index.html: artwork is NOT inlined. art.js (ARTSRC base64) is split into dist/art/<key>.jpg and a tiny
# loader; the browser caches the JPEGs and the page stays small. battle_test.html (file://, tests) keeps it inline,
# because file:// images would taint the canvas.
import re,base64,hashlib
os.makedirs('dist',exist_ok=True);shutil.rmtree('dist/art',ignore_errors=True);os.makedirs('dist/art')
_art=dict(re.findall(r"(\w+):'data:image/jpeg;base64,([A-Za-z0-9+/=]+)'",open('art.js').read()));_ref={}
for k,b in _art.items():
  raw=base64.b64decode(b);h=hashlib.sha1(raw).hexdigest()[:8];open(f'dist/art/{k}.jpg','wb').write(raw);_ref[k]=f'art/{k}.jpg?v={h}'
_loader='const ARTSRC='+json.dumps(_ref)+';const ARTIMG={};for(const k in ARTSRC){const im=new Image();im.decoding="async";im.src=ARTSRC[k];ARTIMG[k]=im}'
_html=open('battle_test.html').read();_inl='<script>'+open('art.js').read()+'</script>';assert _html.count(_inl)==1
if _ref:_html=_html.replace(_inl,'<script>'+_loader+'</script>').replace('</head>','<link rel="preload" as="image" href="'+_ref.get('title','')+'"></head>',1)
# end credits (endcredits.js): the painting goes to dist/art/credits_ch1.jpg, the song next to theme.mp3 (never inlined)
_cr=open('art_credits_ch1.jpg','rb').read();open('dist/art/credits_ch1.jpg','wb').write(_cr);_crs="src:'art_credits_ch1.jpg'";assert _html.count(_crs)==1
_html=_html.replace(_crs,"src:'art/credits_ch1.jpg?v=%s'"%hashlib.sha1(_cr).hexdigest()[:8])
open('dist/index.html','w').write(_html);[shutil.copyfile(m,'dist/'+m) for m in ('theme.mp3','battle.mp3','boss.mp3','credits_ch1.mp3','manifest.webmanifest','icon-192.png','icon-512.png')]
print('ok: battle_test.html + dist/index.html (%d KB) + dist/art/ (%d files)'%(os.path.getsize('dist/index.html')//1024,len(_art)))
