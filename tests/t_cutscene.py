# Ossian transformation cutscene: subtitles must appear at their beats, no JS errors.
import os,sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from _pw import browser,open_page,Checker,run
async def main():
  ck=Checker()
  async with browser() as b:
    pg,errs=await open_page(b)
    await pg.evaluate("playOssianCutscene(()=>{window.__done=1})")
    miss=[]
    for t in [3,10,20,52]:
      await pg.evaluate(f"__CSSEEK({t})");await pg.wait_for_timeout(800)
      st=await pg.evaluate("__CSSTATE()")
      if not st or not st.get('line'):miss.append(t)
    print('NO_SUBTITLE_AT',miss)
    print(errs)
    ck.check('subtitle at every beat',not miss,miss);ck.errors(errs)
  ck.finish()
run(main())
