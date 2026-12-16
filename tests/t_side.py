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
    await pg.evaluate("(()=>{const S=__PW.SAVE;S.cleared=7;S.lv={bd:8,ps:8,wm:8}})()")
    await pg.evaluate("__PW.go('stages')");await pg.wait_for_timeout(600);await pg.evaluate("__PW.ssel('7.1')");await pg.wait_for_timeout(600);await pg.screenshot(path='s_stages.png')
    for sid,lv in [('3.1',2),('5.1',4),('7.1',8),('7.2',8),('9.1',11)]:
      await pg.evaluate(f"(()=>{{const S=__PW.SAVE;S.cleared=10;S.lv={{bd:{lv},ps:{lv},wm:{lv}}}}})()")
      await pg.evaluate(f"__PW.side('{sid}')");await pg.wait_for_timeout(500);await pg.click('#go');await pg.wait_for_timeout(1200)
      if sid=='7.1':await pg.screenshot(path='s_battle.png')
      await pg.evaluate("__PW.fast=1")
      for t in range(80):
        if await pg.evaluate("__PW.result"):break
        if await pg.evaluate("__PW.phase")=='plan':await pg.evaluate("__PW.autoPlan();__PW.runTurn()")
        await pg.wait_for_timeout(300)
      d=await pg.evaluate("__PW.dbg()");print(sid,await pg.evaluate("__PW.result"),'turn',d['turn'],[(u[0],u[1],u[2]) for u in d['U']][:3])
      await pg.evaluate("__PW.fast=0");await pg.wait_for_timeout(1200)
      if sid=='7.1':await pg.screenshot(path='s_result.png')
    print(await pg.evaluate("JSON.stringify(__PW.SAVE.inv)"));print(errs[:3]);await b.close()
asyncio.run(main())
