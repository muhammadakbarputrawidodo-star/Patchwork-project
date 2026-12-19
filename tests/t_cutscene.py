# Ossian transformation cutscene: subtitles must appear at their beats, no JS errors.
import asyncio,os,shutil
from playwright.async_api import async_playwright
CHROME=shutil.which('google-chrome') or shutil.which('chromium') or shutil.which('chromium-browser')
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=CHROME,args=['--no-sandbox']);pg=await b.new_page(viewport={'width':1280,'height':720})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file://'+os.path.abspath('battle_test.html'));await pg.wait_for_timeout(2500)
    await pg.evaluate("playOssianCutscene(()=>{window.__done=1})")
    miss=[]
    for t in [3,10,20,52]:
      await pg.evaluate(f"__CSSEEK({t})");await pg.wait_for_timeout(800)
      st=await pg.evaluate("__CSSTATE()")
      if not st or not st.get('line'):miss.append(t)
    print('NO_SUBTITLE_AT',miss)
    print(errs)
    await b.close()
asyncio.run(main())
