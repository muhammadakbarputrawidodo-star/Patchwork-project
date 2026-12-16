import os,shutil
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
CHROME=shutil.which('google-chrome') or shutil.which('chromium') or shutil.which('chromium-browser')
import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=CHROME,args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':1280,'height':720});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+' @ '+(e.stack or '')[:200]))
    await pg.goto('file://'+ROOT+'/battle_test.html');await pg.wait_for_timeout(2500)
    await pg.evaluate("(()=>{const S=__PW.SAVE;S.inv.thimble=2520;S.inv.t1=14;S.inv.t2=3;S.inv.sh_bd=40})()")
    await pg.mouse.click(640,400);await pg.wait_for_timeout(1200);await pg.screenshot(path='g_menu.png')
    await pg.evaluate("__PW.go('storage')");await pg.wait_for_timeout(800);await pg.screenshot(path='g_storage.png')
    await pg.evaluate("__PW.go('loom')");await pg.wait_for_timeout(1500);await pg.screenshot(path='g_loom.png')
    await pg.evaluate("__PW.weave(10)")
    for i,t in enumerate([600,900,800,300,500,600,1500]):
      await pg.wait_for_timeout(t);await pg.screenshot(path=f'g_w{i}.png')
    print(await pg.evaluate("JSON.stringify(__PW.WV.res.map(r=>[r.k,r.t2?2:1,r.dup?'dup':'new',r.shard]))"))
    await pg.mouse.click(550,672);await pg.wait_for_timeout(500)
    await pg.evaluate("__PW.weave(1)");await pg.wait_for_timeout(4000);await pg.screenshot(path='g_w1.png')
    await pg.mouse.click(530,640);await pg.wait_for_timeout(400);await pg.mouse.click(150,234);await pg.wait_for_timeout(500);await pg.screenshot(path='g_ex.png')
    print(await pg.evaluate("JSON.stringify([__PW.SAVE.inv,__PW.SAVE.skills,__PW.SAVE.pity])"))
    await pg.evaluate("__PW.go('stages')");await pg.evaluate("__PW.startStage(2)")
    for k in range(60):
      if await pg.evaluate("__PW.mode")=='battle':break
      await pg.evaluate("__PW.skip()")
    await pg.wait_for_timeout(500);await pg.screenshot(path='g_load.png')
    print(errs[:5]);await b.close()
asyncio.run(main())
