import os,shutil
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
CHROME=shutil.which('google-chrome') or shutil.which('chromium') or shutil.which('chromium-browser')
import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=CHROME,args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
    pg=await b.new_page(viewport={'width':1280,'height':720});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+' @ '+(e.stack or '')[:300]))
    await pg.goto('file://'+ROOT+'/battle_test.html');await pg.wait_for_timeout(2500)
    await pg.evaluate("(()=>{const S=__PW.SAVE;S.cleared=8;S.inv.thimble=840;S.inv.t1=14;S.inv.t2=5})()")
    await pg.mouse.click(640,400);await pg.wait_for_timeout(1500);await pg.screenshot(path='h_window.png')
    for m in ['drive','theater','chars','loom','storage']:
      await pg.evaluate(f"__PW.go('{m}')");await pg.wait_for_timeout(900);await pg.screenshot(path=f'h_{m}.png')
    await pg.mouse.click(80+int(0.875*0)+640+8+3*107+50,632+40);await pg.wait_for_timeout(800)
    await pg.evaluate("__PW.go('stages')");await pg.wait_for_timeout(1200);await pg.screenshot(path='h_stages.png')
    await pg.mouse.move(800,280);await pg.mouse.down();await pg.mouse.move(400,280,steps=8);await pg.mouse.up();await pg.wait_for_timeout(800);await pg.screenshot(path='h_stages2.png')
    print(await pg.evaluate("__PW.mode"),errs[:3]);await b.close()
asyncio.run(main())
