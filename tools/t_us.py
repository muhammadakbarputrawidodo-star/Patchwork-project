import os,shutil
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
CHROME=shutil.which('google-chrome') or shutil.which('chromium') or shutil.which('chromium-browser')
import asyncio,sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=CHROME,args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':1800,'height':1250});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file://'+ROOT+'/id_test.html');await pg.wait_for_timeout(500)
    await pg.evaluate("draw('us')");await pg.wait_for_timeout(300)
    print(errs,await pg.title());await pg.screenshot(path='identity_usher.png')
    await pg.screenshot(path='us_zoom.png',clip={'x':470,'y':120,'width':425,'height':400})
    await b.close()
asyncio.run(main())
