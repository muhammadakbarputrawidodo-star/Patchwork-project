import os,shutil
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
CHROME=shutil.which('google-chrome') or shutil.which('chromium') or shutil.which('chromium-browser')
import asyncio
from playwright.async_api import async_playwright
fails=[]
def check(name,ok,info=''):
  print(('PASS ' if ok else 'FAIL ')+name+(' '+str(info) if info else ''))
  if not ok:fails.append(name)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=CHROME,args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':1280,'height':720});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+' @ '+(e.stack or '')[:300]))
    await pg.goto('file://'+ROOT+'/battle_test.html');await pg.wait_for_timeout(2500)
    await pg.evaluate("(()=>{const S=__PW.SAVE;S.cleared=9;S.inv.thimble=500;S.lv={bd:12,ps:12,wm:12};S.exp={bd:0,ps:0,wm:0};S.farmWon={}})()")
    sv=lambda: pg.evaluate("JSON.parse(JSON.stringify({inv:__PW.SAVE.inv,lv:__PW.SAVE.lv,exp:__PW.SAVE.exp,won:__PW.SAVE.farmWon}))")
    # locked before a win
    r=await pg.evaluate("__PW.farmSkip('FARMT',0,3)");s=await sv()
    check('skip locked before win',r=='notwon' and s['inv']['thimble']==500,r)
    await pg.evaluate("__PW.go('farm')");await pg.wait_for_timeout(1000);await pg.mouse.click(650,40);await pg.wait_for_timeout(600)
    await pg.screenshot(path='previews/farm_skip_locked.png')
    # win Thimble drill once via autoplay
    await pg.evaluate("__PW.startFarmT(0,1)");await pg.wait_for_timeout(800)
    await pg.evaluate("document.querySelectorAll('#ov button').forEach(b=>{if(/START|BATTLE|GO/i.test(b.textContent))b.click()})");await pg.wait_for_timeout(1500)
    await pg.evaluate("__PW.fast=1")
    for t in range(120):
      if await pg.evaluate("__PW.result"):break
      if await pg.evaluate("__PW.phase")=='plan':await pg.evaluate("__PW.autoPlan();__PW.runTurn()")
      await pg.wait_for_timeout(300)
    res=await pg.evaluate("__PW.result");await pg.evaluate("__PW.fast=0");await pg.wait_for_timeout(1500)
    s=await sv();check('autoplay win marks farmWon',res=='VICTORY' and s['won'].get('tf1')==1,[res,s['won']])
    await pg.evaluate("__PW.go('farm')");await pg.wait_for_timeout(500)
    if not s['won'].get('tf1'):await pg.evaluate("__PW.SAVE.farmWon.tf1=1")
    # skip 3 on Thimble drill via the UI button
    await pg.evaluate("__PW.FSEL.mode='thm';__PW.FSEL.ch=0;__PW.FSEL.tier=0;__PW.FSEL.count=3");await pg.wait_for_timeout(600)
    await pg.screenshot(path='previews/farm_skip.png')
    s0=await sv();await pg.mouse.click(890+188+79,84+528+30);await pg.wait_for_timeout(700);s1=await sv()
    fs=await pg.evaluate("__PW.FARMSUM")
    check('FARMT skip x3: thimbles -30 +180',s1['inv']['thimble']==s0['inv']['thimble']-30+180,[s0['inv']['thimble'],s1['inv']['thimble']])
    check('FARMT summary marked skipped',bool(fs and fs.get('skip') and fs['won']==3),fs)
    await pg.screenshot(path='previews/farm_skip_done.png')
    # EXP drill: mark won, skip 3
    await pg.evaluate("__PW.SAVE.farmWon.f1=1");s0=await sv()
    r=await pg.evaluate("__PW.farmSkip('FARM',0,3)");s1=await sv()
    tot=lambda s:sum(s['lv'][k]*100000+s['exp'][k] for k in ['bd','ps','wm'])
    check('FARM skip x3: ok, thimbles -30',r=='ok' and s1['inv']['thimble']==s0['inv']['thimble']-30,r)
    check('FARM skip x3: t1 +15',s1['inv']['t1']==s0['inv']['t1']+15,[s0['inv']['t1'],s1['inv']['t1']])
    check('FARM skip x3: EXP increased',tot(s1)>tot(s0))
    # not enough thimbles
    await pg.evaluate("__PW.SAVE.inv.thimble=20");s0=await sv()
    r=await pg.evaluate("__PW.farmSkip('FARM',0,3)");s1=await sv()
    check('skip refused when poor',r=='poor' and s1['inv']==s0['inv'],r)
    print('FAILS',fails)
    print(errs[:5]);await b.close()
asyncio.run(main())
