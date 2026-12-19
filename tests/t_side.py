# Side stages: autoplay must win each (seeded; one re-run with seed+1 on DEFEAT). No JS errors.
import os,sys,json;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from _pw import browser,open_page,autoplay,Checker,run,seed
STAGES=[('3.1',2),('5.1',4),('7.1',8),('7.2',8),('9.1',11)]
async def one(b,sid,lv,s,shots):
  pg,errs=await open_page(b,s)
  await pg.evaluate(f"(()=>{{const S=__PW.SAVE;S.cleared=10;S.lv={{bd:{lv},ps:{lv},wm:{lv}}}}})()")
  if shots:
    await pg.evaluate("__PW.go('stages')");await pg.wait_for_timeout(600);await pg.evaluate("__PW.ssel('7.1')");await pg.wait_for_timeout(600);await pg.screenshot(path='s_stages.png')
  await pg.evaluate(f"__PW.side('{sid}')");await pg.wait_for_timeout(500);await pg.click('#go');await pg.wait_for_timeout(1200)
  if shots and sid=='7.1':await pg.screenshot(path='s_battle.png')
  r,d=await autoplay(pg,80)
  print(sid,r,'turn',d['turn'],[(u[0],u[1],u[2]) for u in d['U']][:3],'seed',s,flush=True)
  await pg.evaluate("__PW.fast=0");await pg.wait_for_timeout(1200)
  if shots and sid=='7.1':await pg.screenshot(path='s_result.png')
  inv=await pg.evaluate("JSON.stringify(__PW.SAVE.inv)")
  await pg.context.close();return r,errs,inv
async def main():
  ck=Checker();s0=seed();allerr=[];inv=''
  async with browser() as b:
    for i,(sid,lv) in enumerate(STAGES):
      r,e,inv=await one(b,sid,lv,s0,True);allerr+=e
      if r!='VICTORY':
        print(sid,'DEFEAT on seed',s0,'- rerun with seed',s0+1);r,e,inv=await one(b,sid,lv,s0+1,False);allerr+=e
      ck.check(f'side {sid} VICTORY',r=='VICTORY',r)
  print(inv);print(allerr[:3]);ck.errors(allerr);ck.finish()
run(main())
