# Title screen: screenshots, title artwork loaded and drawn, no JS errors.
import os,sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from _pw import browser,open_page,Checker,run
async def main():
  ck=Checker()
  async with browser() as b:
    pg,errs=await open_page(b);await pg.wait_for_timeout(1900)
    await pg.screenshot(path='title1.png');await pg.wait_for_timeout(350);await pg.screenshot(path='title2.png');print(errs[:3])
    ck.check('mode is title',await pg.evaluate("__PW.mode")=='title')
    w=await pg.evaluate("(typeof ARTIMG!=='undefined'&&ARTIMG.title)?ARTIMG.title.naturalWidth:0")
    ck.check('title artwork loaded',w>0,w)
    # canvas is not blank: sample pixel variance on the main canvas
    v=await pg.evaluate("(()=>{const c=document.getElementById('game'),x=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let s=new Set();for(let i=0;i<x.length;i+=4*997)s.add(x[i]>>4<<8|x[i+1]>>4<<4|x[i+2]>>4);return s.size})()")
    ck.check('title canvas has content',v>20,v)
    ck.errors(errs)
  ck.finish()
run(main())
