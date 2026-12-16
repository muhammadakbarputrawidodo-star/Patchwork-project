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
    await pg.evaluate("(()=>{const S=__PW.SAVE;S.cleared=11;S.lv={bd:15,ps:15,wm:15};S.inv.thimble=3600;S.inv.sh_bd=160;S.inv.sh_ps=40})()")
    await pg.mouse.click(640,400);await pg.wait_for_timeout(1200)
    await pg.evaluate("__PW.go('idsel')");await pg.wait_for_timeout(900);await pg.screenshot(path='i_sel_bd.png')
    await pg.evaluate("__PW.ownId('bd_gk');__PW.ownId('ps_op');__PW.ownId('wm_us');__PW.equip('bd_gk');__PW.equip('ps_op');__PW.equip('wm_us')");await pg.wait_for_timeout(300)
    await pg.evaluate("__PW.go('idsel')");await pg.wait_for_timeout(700);await pg.mouse.click(180*0.875+80,(84+2*84+30)*0.875);await pg.wait_for_timeout(400);await pg.screenshot(path='i_sel_bd2.png')
    await pg.evaluate("__PW.go('chars')");await pg.wait_for_timeout(900);await pg.screenshot(path='i_roster.png')
    for k in ['wm']:
      await pg.evaluate(f"__PW.openChar('{k}')");await pg.wait_for_timeout(700);await pg.screenshot(path=f'i_char_{k}.png')
      await pg.evaluate("__PW.setT('skl')");await pg.wait_for_timeout(400);await pg.screenshot(path=f'i_skl_{k}.png')
    await pg.evaluate("__PW.go('loom')");await pg.wait_for_timeout(700);await pg.screenshot(path='i_loom.png')
    await pg.evaluate("__PW.weave(10)");await pg.wait_for_timeout(6500);await pg.screenshot(path='i_w10.png')
    await pg.evaluate("__PW.go('loom')");await pg.evaluate("__PW.weave(10)");await pg.wait_for_timeout(300);await pg.evaluate("__PW.go('loom')");await pg.evaluate("__PW.weave(10)");await pg.wait_for_timeout(6500);await pg.screenshot(path='i_w30.png')
    print(await pg.evaluate("JSON.stringify([__PW.SAVE.ids,__PW.SAVE.pity2,__PW.SAVE.pity3,__PW.SAVE.inv.sh_bd,__PW.SAVE.inv.sh_ps,__PW.SAVE.inv.sh_wm])"))
    await pg.evaluate("__PW.go('dispense')") if False else None
    await pg.evaluate("__PW.go('loom')");await pg.evaluate("1");await pg.wait_for_timeout(300)
    print(errs[:5]);await b.close()
asyncio.run(main())
