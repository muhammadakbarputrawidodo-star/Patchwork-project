# Renders the PWA icons (icon-192.png, icon-512.png) from the in-game Patchwork logo.
# Needs a built battle_test.html (python3 build_g3.py). Run from anywhere: python3 tools/make_icons.py
import os,shutil,base64,asyncio
from playwright.async_api import async_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CHROME=shutil.which('google-chrome') or shutil.which('chromium') or shutil.which('chromium-browser')
JS='''(n)=>{const cv=document.createElement('canvas');cv.width=cv.height=n;const old=c;c=cv.getContext('2d');
 c.fillStyle='#0c0606';c.fillRect(0,0,n,n);const g=c.createRadialGradient(n/2,n/2,n*.1,n/2,n/2,n*.6);g.addColorStop(0,'rgba(200,150,58,.22)');g.addColorStop(1,'rgba(200,150,58,0)');c.fillStyle=g;c.fillRect(0,0,n,n);
 c.translate(n/2,n/2);const s=n*.8/192;c.shadowColor='rgba(0,0,0,.7)';c.shadowBlur=n*.04;VAN.logo(s);c=old;return cv.toDataURL('image/png')}'''
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=CHROME,args=['--no-sandbox'])
    pg=await b.new_page();await pg.goto('file://'+ROOT+'/battle_test.html');await pg.wait_for_timeout(1500)
    for n in (192,512):
      d=await pg.evaluate(JS,n);open(os.path.join(ROOT,f'icon-{n}.png'),'wb').write(base64.b64decode(d.split(',')[1]))
    await b.close();print('ok: icon-192.png icon-512.png')
asyncio.run(main())
