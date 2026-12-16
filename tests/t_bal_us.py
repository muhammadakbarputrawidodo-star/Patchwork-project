import os,shutil
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
CHROME=shutil.which('google-chrome') or shutil.which('chromium') or shutil.which('chromium-browser')
import asyncio,sys,json
from playwright.async_api import async_playwright
SEQ=[(2,'b1',1),(4,'b2',3),(5,'b3',5),(6,'b4',7),(7,'b5',9),(8,'b6',10),(9,'boss',12)]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=CHROME,args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':1280,'height':720})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+' @ '+(e.stack or '')[:300]))
    await pg.goto('file://'+ROOT+'/battle_test.html');await pg.wait_for_timeout(2500)
    only=sys.argv[1:]
    for st,bid,lv in SEQ:
      if only and bid not in only: continue
      await pg.evaluate(f"(()=>{{const S=__PW.SAVE;S.lv={{bd:{lv},ps:{lv},wm:{lv}}}}})()")
      await pg.evaluate("__PW.ownId('bd_gk');__PW.ownId('ps_op');__PW.ownId('wm_us');__PW.equip('bd_gk');__PW.equip('ps_op');__PW.equip('wm_us')");await pg.evaluate(f"__PW.startStage({st})");await pg.wait_for_timeout(200)
      for k in range(60):
        if await pg.evaluate("__PW.mode")=='battle':break
        await pg.evaluate("(()=>{const S=__PW.SC;if(S&&S.choice){__PW.pickChoice(0)}else __PW.skip()})()");await pg.wait_for_timeout(30)
      await pg.wait_for_timeout(300);await pg.click('#go');await pg.wait_for_timeout(900)
      await pg.screenshot(path=f'z_{bid}_t1.png');await pg.evaluate("__PW.fast=1")
      shot=0
      for t in range(90):
        if await pg.evaluate("__PW.result"):break
        if await pg.evaluate("__PW.phase")=='plan':
          tn=await pg.evaluate("__PW.dbg().turn")
          if tn==4 and not shot:
            await pg.evaluate("__PW.fast=0");await pg.wait_for_timeout(600);await pg.screenshot(path=f'z_{bid}_t4.png');shot=1;await pg.evaluate("__PW.fast=1")
          await pg.evaluate("__PW.autoPlan();__PW.runTurn()")
        await pg.wait_for_timeout(300)
      d=await pg.evaluate("__PW.dbg()");r=await pg.evaluate("__PW.result")
      print(bid,'lv',lv,r,'turn',d['turn'],[(u[0],u[1],u[2]) for u in d['U']])
      await pg.wait_for_timeout(1200);await pg.screenshot(path=f'z_{bid}_end.png');await pg.evaluate("__PW.fast=0")
    print(errs[:6]);await b.close()
asyncio.run(main())
