import os,shutil
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
CHROME=shutil.which('google-chrome') or shutil.which('chromium') or shutil.which('chromium-browser')
import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=CHROME,args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':1280,'height':720});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+' @ '+(e.stack or '')[:300]))
    await pg.goto('file://'+ROOT+'/battle_test.html');await pg.wait_for_timeout(2500)
    await pg.evaluate("(()=>{const S=__PW.SAVE;S.lv={bd:12,ps:12,wm:12}})()")
    await pg.evaluate("__PW.startStage(9)");await pg.wait_for_timeout(200)
    for k in range(80):
      if await pg.evaluate("__PW.mode")=='battle':break
      await pg.evaluate("(()=>{const S=__PW.SC;if(S&&S.choice){__PW.pickChoice(0)}else __PW.skip()})()");await pg.wait_for_timeout(30)
    await pg.wait_for_timeout(300);await pg.click('#go');await pg.wait_for_timeout(1200)
    await pg.screenshot(path='h_p1.png')
    print(await pg.evaluate("__PW.boss(.45)"))
    await pg.evaluate("__PW.fast=1")
    for t in range(6):
      if await pg.evaluate("__PW.phase")=='plan':
        await pg.evaluate("__PW.autoPlan();__PW.runTurn()")
      await pg.wait_for_timeout(400)
      if await pg.evaluate("__PW.boss()[1]"):break
    for t in range(20):
      if await pg.evaluate("__PW.phase")=='plan':break
      await pg.wait_for_timeout(300)
    await pg.evaluate("__PW.fast=0");await pg.wait_for_timeout(1500)
    print(await pg.evaluate("__PW.boss()"));await pg.screenshot(path='h_p2.png')
    await pg.evaluate("__PW.boss(null,'E_ossian_atk2')");await pg.wait_for_timeout(300);await pg.screenshot(path='h_atk.png')
    await pg.evaluate("__PW.boss(null,'E_ossian_enc')");await pg.wait_for_timeout(300);await pg.screenshot(path='h_enc.png')
    await pg.evaluate("__PW.boss(null,null)")
    print(errs[:3]);await b.close()
asyncio.run(main())
