# Hub screens open (mode matches), stage list swipes, no JS errors.
import os,sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from _pw import browser,open_page,Checker,run
async def main():
  ck=Checker()
  async with browser(['--autoplay-policy=no-user-gesture-required']) as b:
    pg,errs=await open_page(b)
    await pg.evaluate("(()=>{const S=__PW.SAVE;S.cleared=8;S.inv.thimble=840;S.inv.t1=14;S.inv.t2=5})()")
    await pg.mouse.click(640,400);await pg.wait_for_timeout(1500);await pg.screenshot(path='h_window.png')
    ck.check('title tap opens menu',await pg.evaluate("__PW.mode")=='menu')
    for m in ['drive','theater','chars','loom','storage']:
      await pg.evaluate(f"__PW.go('{m}')");await pg.wait_for_timeout(900);await pg.screenshot(path=f'h_{m}.png')
      ck.check(f'go {m}',await pg.evaluate("__PW.mode")==m)
    await pg.mouse.click(80+int(0.875*0)+640+8+3*107+50,632+40);await pg.wait_for_timeout(800)
    await pg.evaluate("__PW.go('stages')");await pg.wait_for_timeout(1200);await pg.screenshot(path='h_stages.png')
    await pg.mouse.move(800,280);await pg.mouse.down();await pg.mouse.move(400,280,steps=8);await pg.mouse.up();await pg.wait_for_timeout(800);await pg.screenshot(path='h_stages2.png')
    md=await pg.evaluate("__PW.mode");print(md,errs[:3])
    ck.check('still on stages after swipe',md=='stages',md);ck.errors(errs)
  ck.finish()
run(main())
