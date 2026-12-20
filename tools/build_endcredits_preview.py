#!/usr/bin/env python3
"""Build a standalone, single-file preview of the end credits (Chapter 1).

Writes previews/end_credits_ch1.html with the painting (art_credits_ch1.jpg) and the song (credits_ch1.mp3)
inlined as base64, so the owner can open the one file on a phone. The real game build is NOT touched:
endcredits.js is not part of build_g3.py yet.
Usage: python3 tools/build_endcredits_preview.py
"""
import base64, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
b64 = lambda p: base64.b64encode(open(p, 'rb').read()).decode()
art, song = b64('art_credits_ch1.jpg'), b64('credits_ch1.mp3')
js = open('endcredits.js').read()

html = '''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#000000"><title>Patchwork Company · End Credits · Chapter 1 (preview)</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;600;700&display=swap" rel="stylesheet">
<style>html,body{margin:0;height:100%;background:#000;overflow:hidden;font-family:Oswald,'Arial Narrow',sans-serif}
#start{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;color:#f4e2be;text-align:center;z-index:9;
 background:radial-gradient(ellipse at center,#2a1f36 0%,#000 75%)}
#start button{min-width:300px;min-height:84px;font:700 34px Oswald,'Arial Narrow',sans-serif;letter-spacing:2px;color:#1b1208;background:#e7b866;border:0;border-radius:16px;cursor:pointer;touch-action:manipulation;box-shadow:0 0 40px rgba(231,184,102,.45)}
#start small{font-size:16px;opacity:.7;max-width:80vw}</style></head><body>
<div id="start"><div style="font-size:22px;letter-spacing:3px;opacity:.85">PATCHWORK COMPANY · CHAPTER 1 · END CREDITS</div>
<button id="go" type="button">TAP TO PLAY</button><small>Preview only (not in the game yet). Sound on. Turn your phone sideways. 4:30</small></div>
<script>''' + js + '''</script>
<script>
(function(){
 const ART="data:image/jpeg;base64,''' + art + '''";
 const SONG_B64="''' + song + '''";
 let songURL=null;
 function songUrl(){if(songURL)return songURL;const bin=atob(SONG_B64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
  songURL=URL.createObjectURL(new Blob([u],{type:'audio/mpeg'}));return songURL}
 const box=document.getElementById('start'),btn=document.getElementById('go');
 function go(){box.style.display='none';
  const cfg=Object.assign({},CREDITS_CH1,{art:Object.assign({},CREDITS_CH1.art,{src:ART}),song:[songUrl()]});
  playEndCredits(cfg,()=>{btn.textContent='REPLAY';box.style.display='flex'})}
 btn.addEventListener('click',go);window.__PREVIEW={go};
})();
</script></body></html>'''
os.makedirs('previews', exist_ok=True)
open('previews/end_credits_ch1.html', 'w').write(html)
print('ok: previews/end_credits_ch1.html (%.1f MB)' % (len(html) / 1048576))
