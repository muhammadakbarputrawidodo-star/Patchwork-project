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
    await pg.evaluate("(()=>{const S=__PW.SAVE;S.cleared=9;S.inv.thimble=840;S.inv.t1=14;S.inv.t2=5;S.inv.t3=1;S.inv.sh_bd=40;S.lv.bd=9;S.lv.ps=8;S.lv.wm=8;S.exp.bd=900})()")
    await pg.mouse.click(640,400);await pg.wait_for_timeout(1200);await pg.screenshot(path='c_menu.png')
    await pg.evaluate("__PW.go('chars')");await pg.wait_for_timeout(1500);await pg.screenshot(path='c_roster.png')
    await pg.mouse.click(1150,105);await pg.wait_for_timeout(300);await pg.screenshot(path='c_roster_det.png');await pg.mouse.click(1150,105)
    await pg.mouse.click(300,250);await pg.wait_for_timeout(1200);await pg.screenshot(path='c_sum.png')
    for t in ['skl','pas','pro']:
      await pg.evaluate(f"__PW.setT('{t}')");await pg.wait_for_timeout(300);await pg.screenshot(path=f'c_{t}.png')
    await pg.evaluate("__PW.setT('sum')");await pg.mouse.click(640+389,150);await pg.wait_for_timeout(300)
    await pg.mouse.click(330+20+68,110+92+60);await pg.mouse.click(330+20+68,110+92+60);await pg.mouse.click(330+20+146+68,110+92+60);await pg.wait_for_timeout(300);await pg.screenshot(path='c_lvpop.png')
    await pg.mouse.click(330+370+100,110+500-44);await pg.wait_for_timeout(500);await pg.screenshot(path='c_lvdone.png')
    print(await pg.evaluate("JSON.stringify([__PW.SAVE.lv,__PW.SAVE.inv])"))
    await pg.evaluate("__PW.go('farm')");await pg.wait_for_timeout(1000);await pg.screenshot(path='c_farm_exp.png')
    await pg.mouse.click(650,40);await pg.wait_for_timeout(800);await pg.screenshot(path='c_farm_thm.png')
    await pg.evaluate("__PW.startFarmT(0,2)");await pg.wait_for_timeout(800)
    await pg.evaluate("document.querySelectorAll('#ov button').forEach(b=>{if(/START|BATTLE|GO/i.test(b.textContent))b.click()})");await pg.wait_for_timeout(1500);await pg.screenshot(path='c_tf_battle.png')
    print(errs[:5]);await b.close()
asyncio.run(main())
