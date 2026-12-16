import os,shutil
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
CHROME=shutil.which('google-chrome') or shutil.which('chromium') or shutil.which('chromium-browser')
import asyncio,base64
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=CHROME,args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':1540,'height':470});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file://'+ROOT+'/id_icons.html');await pg.wait_for_timeout(500)
    for s in ['gk','op']:
      await pg.evaluate(f"render('{s}')");await pg.wait_for_timeout(200);await pg.locator('canvas').screenshot(path=ROOT+f'/ico_{s}.png')
    print(errs[:3]);await b.close()
asyncio.run(main())
