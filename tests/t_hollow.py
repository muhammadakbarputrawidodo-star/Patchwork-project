# Ossian boss: intro plays, Phase 1 solo, transformation cutscene, Phase 2 starts. No JS errors.
import os,sys,json;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from _pw import browser,open_page,Checker,run
async def main():
  ck=Checker()
  async with browser() as b:
    pg,errs=await open_page(b)
    await pg.evaluate("(()=>{const S=__PW.SAVE;S.lv={bd:12,ps:12,wm:12}})()")
    await pg.evaluate("__PW.startStage(9)");await pg.wait_for_timeout(200)
    for k in range(80):
      if await pg.evaluate("__PW.mode")=='battle':break
      await pg.evaluate("(()=>{const S=__PW.SC;if(S&&S.choice){__PW.pickChoice(0)}else __PW.skip()})()");await pg.wait_for_timeout(30)
    await pg.wait_for_timeout(300);await pg.click('#go');await pg.wait_for_timeout(700)
    # boss intro plays after BEGIN BATTLE (own overlay canvas), then Phase 1 starts
    intro=await pg.evaluate("!!document.getElementById('bossintro')");log=await pg.evaluate("window.__CUTLOG")
    print('intro',intro,log);ck.check('boss intro plays',bool(log) and any(str(x).startswith('intro:') for x in log),log)
    await pg.evaluate("__PW.skipCut()")
    for k in range(30):
      if await pg.evaluate("__PW.phase")=='plan':break
      await pg.wait_for_timeout(200)
    solo=await pg.evaluate("__PW.U.filter(u=>u.side==='enemy').map(u=>[u.n,u.hp,u.mhp])");print('solo',solo)
    ck.check('Phase 1: Ossian fights alone',len(solo)==1,solo)
    await pg.screenshot(path='h_p1.png')
    # Phase 1 nearly down: the next kill ends the turn, plays the transformation cutscene, then Phase 2 starts
    print(await pg.evaluate("__PW.boss(.02)"))
    await pg.evaluate("(()=>{const e=__PW.U.find(v=>v.kind==='ossian');e.res=-20;e.st.Bleed={p:2,c:3};e.st.Fragile={p:10,c:2}})()")
    for t in range(80):
      if await pg.evaluate("__PW.boss()[1]"):break
      if await pg.evaluate("__PW.phase")=='plan':
        await pg.evaluate("__PW.autoPlan();__PW.runTurn()")
      await pg.wait_for_timeout(300);await pg.evaluate("__PW.skipCut()")
    log=await pg.evaluate("window.__CUTLOG");print('played',log)
    ck.check('transformation cutscene played',any(str(x).startswith('cut:') for x in (log or [])),log)
    for t in range(30):
      if await pg.evaluate("__PW.phase")=='plan':break
      await pg.wait_for_timeout(300)
    await pg.wait_for_timeout(1500)
    bs=await pg.evaluate("__PW.boss()");print(bs)
    ck.check('Phase 2 reached',bool(bs[1]),bs)
    p2=await pg.evaluate("(()=>{const e=__PW.U.find(v=>v.kind==='ossian');return [e.hp,e.mhp,e.res,Object.keys(e.st)]})()");print('p2',p2)
    ck.check('Phase 2 Ossian alive with HP',p2[0]>0,p2)
    await pg.screenshot(path='h_p2.png')
    await pg.evaluate("__PW.boss(null,'E_ossian_atk2')");await pg.wait_for_timeout(300);await pg.screenshot(path='h_atk.png')
    await pg.evaluate("__PW.boss(null,'E_ossian_enc')");await pg.wait_for_timeout(300);await pg.screenshot(path='h_enc.png')
    await pg.evaluate("__PW.boss(null,null)")
    print(errs[:3]);ck.errors(errs)
  ck.finish()
run(main())
