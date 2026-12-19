# Page loads with no JS errors (prints [] when clean) and reaches the title screen.
import os,sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from _pw import browser,open_page,Checker,run
async def main():
  ck=Checker()
  async with browser() as b:
    pg,errs=await open_page(b);await pg.wait_for_timeout(1900)
    print(errs[:3])
    ck.check('title screen reached',await pg.evaluate("window.__PW&&__PW.mode")=='title')
    ck.errors(errs)
  ck.finish()
run(main())
