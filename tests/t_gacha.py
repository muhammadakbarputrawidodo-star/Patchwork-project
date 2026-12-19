# Extract (gacha): 10-pull and 1-pull, costs and guarantees, then a story battle loads. No JS errors.
import os,sys,json;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from _pw import browser,open_page,Checker,run
async def main():
  ck=Checker()
  async with browser() as b:
    pg,errs=await open_page(b)
    await pg.evaluate("(()=>{const S=__PW.SAVE;S.inv.thimble=2520;S.inv.t1=14;S.inv.t2=3;S.inv.sh_bd=40})()")
    await pg.mouse.click(640,400);await pg.wait_for_timeout(1200);await pg.screenshot(path='g_menu.png')
    await pg.evaluate("__PW.go('storage')");await pg.wait_for_timeout(800);await pg.screenshot(path='g_storage.png')
    await pg.evaluate("__PW.go('loom')");await pg.wait_for_timeout(1500);await pg.screenshot(path='g_loom.png')
    th0=await pg.evaluate("__PW.SAVE.inv.thimble")
    await pg.evaluate("__PW.weave(10)")
    for i,t in enumerate([600,900,800,300,500,600,1500]):
      await pg.wait_for_timeout(t);await pg.screenshot(path=f'g_w{i}.png')
    res=json.loads(await pg.evaluate("JSON.stringify(__PW.WV.res.map(r=>[r.k,r.t2?2:1,r.dup?'dup':'new',r.shard,r.star]))"));print(json.dumps([r[:4] for r in res]))
    th1=await pg.evaluate("__PW.SAVE.inv.thimble")
    ck.check('10-pull gives 10 results',len(res)==10,len(res))
    ck.check('10-pull guarantees a 2-star or better',any((r[4] or 1)>=2 for r in res))
    ck.check('10-pull spends Thimbles',th1<th0,[th0,th1])
    ids=await pg.evaluate("Object.keys(__PW.data().IDENT)")
    ck.check('every result is a known Identity',all(r[0] in ids for r in res))
    await pg.mouse.click(550,672);await pg.wait_for_timeout(500)
    await pg.evaluate("__PW.weave(1)");await pg.wait_for_timeout(4000);await pg.screenshot(path='g_w1.png')
    ck.check('1-pull gives 1 result',await pg.evaluate("__PW.WV.res.length")==1)
    await pg.mouse.click(530,640);await pg.wait_for_timeout(400);await pg.mouse.click(150,234);await pg.wait_for_timeout(500);await pg.screenshot(path='g_ex.png')
    print(await pg.evaluate("JSON.stringify([__PW.SAVE.inv,__PW.SAVE.skills,__PW.SAVE.pity])"))
    await pg.evaluate("__PW.go('stages')");await pg.evaluate("__PW.startStage(2)")
    for k in range(60):
      if await pg.evaluate("__PW.mode")=='battle':break
      await pg.evaluate("__PW.skip()")
    await pg.wait_for_timeout(500);await pg.screenshot(path='g_load.png')
    ck.check('story battle loads after gacha',await pg.evaluate("__PW.mode")=='battle')
    print(errs[:5]);ck.errors(errs)
  ck.finish()
run(main())
