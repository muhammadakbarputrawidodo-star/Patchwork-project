import os,shutil
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
CHROME=shutil.which('google-chrome') or shutil.which('chromium') or shutil.which('chromium-browser')
import asyncio
from playwright.async_api import async_playwright
async def run(pg,st,maxn=400):
  await pg.evaluate(f"__PW.startStage({st})");await pg.wait_for_timeout(200);n=0
  for k in range(maxn):
    m=await pg.evaluate("__PW.mode")
    if m!='scene':return m,n
    await pg.evaluate("(()=>{const S=__PW.SC;if(!S)return;if(S.choice){__PW.pickChoice(0)}else{S.shown=1e9;S.title=-99}})()");await pg.mouse.click(640,620);n+=1
    if k==25:await pg.screenshot(path=f'w_s{st}.png')
  return 'stuck',n
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=CHROME,args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':1280,'height':720})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+' @ '+(e.stack or '')[:200]))
    await pg.goto('file://'+ROOT+'/battle_test.html');await pg.wait_for_timeout(2500)
    for st in range(11):
      r=await run(pg,st);print(st,r)
      await pg.evaluate("__PW.go('stages')");await pg.wait_for_timeout(300)
    print(errs[:5]);await b.close()
asyncio.run(main())
