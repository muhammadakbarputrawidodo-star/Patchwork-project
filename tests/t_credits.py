# End credits (endcredits.js): trigger after Stage 11's last line (forced past the automation skip), seek through it,
# check the painting and the song load, lyrics/credits panel at their times, it ends back on the stage list, and
# Plays on every Stage 11 clear. Screenshot: previews/credits_ingame.png. No JS errors.
import os,sys,json;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from _pw import browser,open_page,Checker,run,PAGE
async def st(pg):return json.loads(await pg.evaluate("JSON.stringify(window.__EC?__EC.state():null)"))
async def main():
  ck=Checker()
  async with browser(['--autoplay-policy=no-user-gesture-required']) as b:
    pg,errs=await open_page(b)
    # 1) the real trigger: Stage 11 (index 10) skipped to its end card, then one tap
    await pg.evaluate("__PW.credForce(1);__PW.startStage(10)");await pg.wait_for_timeout(500)
    await pg.evaluate("__PW.skip()");await pg.wait_for_timeout(400)
    await pg.mouse.click(640,400);await pg.wait_for_timeout(1500)
    s=await st(pg);print('after tap',s)
    ck.check('credits start after the Stage 11 end card',bool(s),s)
    if s:
      await pg.wait_for_function("window.__EC&&__EC.state().art>0&&__EC.state().audio.ready>=1",timeout=15000)
      s=await st(pg);print('loaded',s)
      ck.check('painting loaded',s['art']==2576,s['art'])
      ck.check('song loaded (metadata, ~269 s)',s['audio']['ok'] and 260<s['audio']['dur']<275,s['audio'])
      seen={}
      for t in [3,40,100,160,250]:
        await pg.evaluate(f"__EC.freeze(true);__EC.seek({t})");await pg.wait_for_timeout(400)
        seen[t]=await st(pg)
        if t==40:await pg.screenshot(path='previews/credits_ingame.png')
      print({t:(v['panel'],v['line']) for t,v in seen.items()})
      ck.check('credits panel shown at 40 s, gone at 160 s',seen[40]['panel']>.9 and seen[160]['panel']==0,(seen[40]['panel'],seen[160]['panel']))
      ck.check('lyrics at 40/100/160/250 s',all(seen[t]['line'] for t in (40,100,160,250)),{t:seen[t]['line'] for t in seen})
      ck.check('bgm muted during credits',await pg.evaluate("!!window.CUT_MUTE"))
      await pg.evaluate("__EC.freeze(false);__EC.seek(268.8)");await pg.wait_for_timeout(1500)
      after=json.loads(await pg.evaluate("JSON.stringify({ec:!!window.__EC,mode:__PW.mode,cred:__PW.credits(),mute:!!window.CUT_MUTE})"));print('end',after)
      ck.check('after the credits: stage list, seen flag saved, bgm unmuted',not after['ec'] and after['mode']=='stages' and after['cred']['seen'] and not after['mute'],after)
    # 2) every time: replaying Stage 11 plays the credits again
    await pg.evaluate("__PW.startStage(10)");await pg.wait_for_timeout(400);await pg.evaluate("__PW.skip()");await pg.wait_for_timeout(400)
    await pg.mouse.click(640,400);await pg.wait_for_timeout(1200)
    m=await pg.evaluate("[!!window.__EC,__PW.mode]");print('second time',m)
    ck.check('second clear: credits play again',m[0],m)
    await pg.evaluate("__EC.skip()");await pg.wait_for_timeout(1500)
    m=await pg.evaluate("[!!window.__EC,__PW.mode]");print('after skip',m)
    ck.check('after skipping: back to the stage list',m==[False,'stages'],m)
    # 3) direct hook + skip
    await pg.evaluate("__PW.playCredits()");await pg.wait_for_timeout(800)
    ck.check('replay hook plays the credits',bool(await st(pg)))
    await pg.evaluate("__EC.skip()");await pg.wait_for_timeout(1500)
    d=await pg.evaluate("__PW.credits()");print('replay',d)
    ck.check('skip closes the credits',d['done'] and not d['on'],d)
    # 4) team splash before the title (only for real players: pretend navigator.webdriver is false)
    ctx=await b.new_context(viewport={'width':1280,'height':720});p2=await ctx.new_page()
    await p2.add_init_script("Object.defineProperty(Navigator.prototype,'webdriver',{get:()=>false})")
    p2.on('pageerror',lambda e:errs.append('splash: '+str(e)))
    await p2.goto(PAGE);await p2.wait_for_function("window.__PW&&__PW.mode!=='boot'",timeout=15000)
    m1=await p2.evaluate("__PW.mode");await p2.wait_for_timeout(1000);await p2.screenshot(path='previews/splash.png')
    await p2.wait_for_function("__PW.mode==='title'",timeout=6000);print('splash',m1)
    ck.check('team splash shows first, then the title',m1=='splash')
    await p2.reload();await p2.wait_for_function("window.__PW&&__PW.mode==='splash'",timeout=15000);await p2.mouse.click(640,360);await p2.wait_for_timeout(200)
    ck.check('tap skips the splash',await p2.evaluate("__PW.mode")=='title')
    await ctx.close()
    print(errs);ck.errors(errs)
  ck.finish()
run(main())
