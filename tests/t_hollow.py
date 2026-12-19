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
    await pg.wait_for_timeout(300);await pg.click('#go');await pg.wait_for_timeout(700)
    # boss intro plays after BEGIN BATTLE (own overlay canvas), then Phase 1 starts
    print('intro', await pg.evaluate("!!document.getElementById('bossintro')"), await pg.evaluate("window.__CUTLOG"))
    await pg.evaluate("__PW.skipCut()")
    for k in range(30):
      if await pg.evaluate("__PW.phase")=='plan':break
      await pg.wait_for_timeout(200)
    print('solo', await pg.evaluate("__PW.U.filter(u=>u.side==='enemy').map(u=>[u.n,u.hp,u.mhp])"))
    await pg.screenshot(path='h_p1.png')
    # Phase 1 nearly down: the next kill ends the turn, plays the transformation cutscene, then Phase 2 starts
    print(await pg.evaluate("__PW.boss(.02)"))
    await pg.evaluate("(()=>{const e=__PW.U.find(v=>v.kind==='ossian');e.res=-20;e.st.Bleed={p:2,c:3};e.st.Fragile={p:10,c:2}})()")
    for t in range(80):
      if await pg.evaluate("__PW.boss()[1]"):break
      if await pg.evaluate("__PW.phase")=='plan':
        await pg.evaluate("__PW.autoPlan();__PW.runTurn()")
      await pg.wait_for_timeout(300);await pg.evaluate("__PW.skipCut()")
    print('played', await pg.evaluate("window.__CUTLOG"))
    for t in range(30):
      if await pg.evaluate("__PW.phase")=='plan':break
      await pg.wait_for_timeout(300)
    await pg.wait_for_timeout(1500)
    print(await pg.evaluate("__PW.boss()"))
    print('p2', await pg.evaluate("(()=>{const e=__PW.U.find(v=>v.kind==='ossian');return [e.hp,e.mhp,e.res,Object.keys(e.st)]})()"))
    await pg.screenshot(path='h_p2.png')
    await pg.evaluate("__PW.boss(null,'E_ossian_atk2')");await pg.wait_for_timeout(300);await pg.screenshot(path='h_atk.png')
    await pg.evaluate("__PW.boss(null,'E_ossian_enc')");await pg.wait_for_timeout(300);await pg.screenshot(path='h_enc.png')
    await pg.evaluate("__PW.boss(null,null)")
    print(errs[:3]);await b.close()
asyncio.run(main())
