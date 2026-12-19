# Every story stage's VN scenes play through to a battle or the hub (never stuck). No JS errors.
import os,sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from _pw import browser,open_page,Checker,run
async def go(pg,st,maxn=400):
  await pg.evaluate(f"__PW.startStage({st})");await pg.wait_for_timeout(200);n=0
  for k in range(maxn):
    m=await pg.evaluate("__PW.mode")
    if m!='scene':return m,n
    await pg.evaluate("(()=>{const S=__PW.SC;if(!S)return;if(S.choice){__PW.pickChoice(0)}else{S.shown=1e9;S.title=-99}})()");await pg.mouse.click(640,620);n+=1
    if k==25:await pg.screenshot(path=f'w_s{st}.png')
  return 'stuck',n
async def main():
  ck=Checker()
  async with browser() as b:
    pg,errs=await open_page(b)
    for st in range(11):
      r=await go(pg,st);print(st,r)
      ck.check(f'stage {st} scenes finish',r[0]!='stuck',r)
      await pg.evaluate("__PW.go('stages')");await pg.wait_for_timeout(300)
    print(errs[:5]);ck.errors(errs)
  ck.finish()
run(main())
