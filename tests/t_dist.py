# Published build (dist/) served over HTTP like GitHub Pages: artwork comes from dist/art/*.jpg, not inlined.
# Checks: index.html size budget, no inline ARTSRC base64, all artwork loads, title / gacha card / character
# detail draw with artwork, no JS errors. Screenshots go to previews/dist_*.png.
import os,sys,json,threading,functools,http.server,socketserver
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from _pw import browser,open_page,Checker,run,ROOT
MAX_KB=1500  # index.html budget; it was ~2370 KB with inline art
class Q(http.server.SimpleHTTPRequestHandler):
  def log_message(self,*a):pass
async def main():
  ck=Checker();D=os.path.join(ROOT,'dist');html=open(os.path.join(D,'index.html')).read()
  kb=len(html.encode())//1024;print('dist/index.html',kb,'KB')
  ck.check(f'index.html under {MAX_KB} KB',kb<MAX_KB,kb)
  ck.check('ARTSRC points to art/ files (no inline base64)','const ARTSRC={"title": "art/' in html and "ARTSRC={title:'data:" not in html)
  arts=sorted(os.listdir(os.path.join(D,'art'))) if os.path.isdir(os.path.join(D,'art')) else []
  ck.check('dist/art has jpg files',len(arts)>0,arts)
  srv=socketserver.TCPServer(('127.0.0.1',0),functools.partial(Q,directory=D));port=srv.server_address[1]
  threading.Thread(target=srv.serve_forever,daemon=True).start()
  try:
    async with browser() as b:
      pg,errs=await open_page(b,url=f'http://127.0.0.1:{port}/index.html')
      await pg.wait_for_function("Object.values(ARTIMG).every(i=>i.complete)",timeout=15000)
      st=json.loads(await pg.evaluate("JSON.stringify(Object.fromEntries(Object.entries(ARTIMG).map(([k,i])=>[k,i.naturalWidth])))"));print('art',st)
      ck.check('every artwork loaded over HTTP',st and all(v>0 for v in st.values()),st)
      await pg.wait_for_timeout(800);await pg.screenshot(path='previews/dist_title.png')
      await pg.evaluate("(()=>{const S=__PW.SAVE;S.cleared=11;S.lv={bd:15,ps:15,wm:15};S.inv.thimble=3600})()")
      await pg.evaluate("__PW.ownId('bd_gk');__PW.ownId('ps_op');__PW.ownId('wm_us');__PW.equip('bd_gk');__PW.equip('ps_op');__PW.equip('wm_us')")
      await pg.mouse.click(640,400);await pg.wait_for_timeout(800)
      ok=json.loads(await pg.evaluate("JSON.stringify(['bd_gk','ps_op','wm_us'].map(i=>!!artImg(i)))"))
      ck.check('artImg() returns artwork for Keepsake Identities',all(ok),ok)
      await pg.evaluate("__PW.openChar('bd')");await pg.wait_for_timeout(700);await pg.screenshot(path='previews/dist_char_bd.png')
      ck.check('character detail opens',await pg.evaluate("__PW.mode")=='char')
      await pg.evaluate("__PW.go('loom')");await pg.wait_for_timeout(500);await pg.evaluate("__PW.weave(10)");await pg.wait_for_timeout(6500);await pg.screenshot(path='previews/dist_gacha.png')
      ck.check('gacha 10-pull works',await pg.evaluate("__PW.WV.res.length")==10)
      ck.errors(errs)
  finally:
    srv.shutdown()
  ck.finish()
run(main())
