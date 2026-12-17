# Preview sheets for status_icons.js -> previews/status_icons_sheet.png, previews/status_grid_mock.png
import os,shutil,asyncio
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
CHROME=shutil.which('google-chrome') or shutil.which('chromium') or shutil.which('chromium-browser')
from playwright.async_api import async_playwright
libs=''.join(open(ROOT+'/'+f).read()+'\n' for f in ['helpers.js','chibi.js','nametag.js','battle.js','attack.js','border.js','hollow.js','coins.js','fx.js','npc.js','ossian_hollow.js','identity_sprites.js','identity_atk.js','identity_usher.js','status_icons.js'])
html='''<html><body style="margin:0;background:#333"><canvas id=a width=1600 height=1420></canvas><br><canvas id=b width=1000 height=560></canvas><script>'''+libs+r'''
const FONT="'Arial Narrow','Liberation Sans Narrow',sans-serif";
const ST={Charge:{mech:1},Keepsake:{mech:1},Spotlight:{mech:1},Tendril:{mech:1},Jar:{mech:1},Encore:{mech:1},Soaked:{mech:1}};
const G={main:['Dread','Burn','Bleed','Fracture'],basic:['Fragile','Weakness','Bind','Stun','Seated','Strung','Haste','Strength','Protection','Shield','Regen','Poise','Taunt','Ward','Inspired','Charge','Resolve','Panic'],
 ident:['Keepsake','Spotlight','Electroplate','Pledge'],boss:['Tendril','Jar','Encore','Soaked']};
// sheet
(()=>{const cv=document.getElementById('a');c=cv.getContext('2d');c.fillStyle='#e8e2d8';c.fillRect(0,0,1600,1420);
 c.fillStyle='#2a1a14';c.font='bold 34px Georgia,serif';c.fillText('Status icons · status_icons.js',30,50);c.font='italic 18px Georgia,serif';c.fillStyle='#6a4a3a';c.fillText('128px (large) with 40px in-game size beside each · boss mechanics = white template',32,78);
 let y=100;[['MAIN DEBUFFS','main','#5a1a1a'],['BASIC','basic','#2a3a4a'],['IDENTITY SPECIAL','ident','#4a2a6a'],['BOSS SPECIAL (template, not reworked)','boss','#555']].forEach(([t,g,col])=>{
  c.fillStyle=col;c.font='bold 20px Georgia,serif';c.textAlign='left';c.fillText(t,30,y+22);y+=32;
  G[g].forEach((k,i)=>{const x=30+(i%8)*194,yy=y+Math.floor(i/8)*196;c.fillStyle=g==='main'?'#3a2a2a':'#4a4448';c.beginPath();c.roundRect(x,yy,184,186,10);c.fill();
   c.drawImage(statusIcon(k,128),x+8,yy+8);c.drawImage(statusIcon(k,40),x+138,yy+100);c.fillStyle='#f4ead6';c.font='bold 18px sans-serif';c.textAlign='left';c.fillText(k,x+10,yy+176)});
  y+=Math.ceil(G[g].length/8)*196+8});})();
// HP bar mock (Limbus-style layout: name, HP bar, grid of icons with Potency left / Count right)
(()=>{const cv=document.getElementById('b');c=cv.getContext('2d');const g=c.createLinearGradient(0,0,0,560);g.addColorStop(0,'#3a3236');g.addColorStop(1,'#1c1618');c.fillStyle=g;c.fillRect(0,0,1000,560);
 c.fillStyle='rgba(255,255,255,.04)';for(let i=0;i<12;i++)c.fillRect(0,i*50,1000,20);
 const unit=(X,draw,name,hp,mhp,list,sc,fy)=>{c.save();c.translate(X,fy);c.scale(sc,sc);draw();c.restore();
  const bw=260,bx=X-bw/2,by=50;c.fillStyle='#000';c.fillRect(bx-3,by-3,bw+6,20);c.fillStyle='#4a1212';c.fillRect(bx,by,bw,14);c.fillStyle='#d83a2a';c.fillRect(bx,by,bw*hp/mhp,14);
  c.font="bold 24px 'Arial Narrow',sans-serif";c.textAlign='right';c.lineWidth=5;c.strokeStyle='#000';c.strokeText(hp,bx-8,by+15);c.fillStyle='#ff6a3a';c.fillText(hp,bx-8,by+15);
  c.textAlign='center';c.font="bold 20px 'Arial Narrow',sans-serif";c.strokeText(name,X,by-10);c.fillStyle='#efe2c4';c.fillText(name,X,by-10);
  drawStatusGrid(X,by+24,list,{size:40,cols:4,align:'center'})};
 unit(250,()=>npcOssian({}),'OSSIAN PAWL',412,600,[['Dread',6,3],['Burn',9,13],['Bleed',5,4],['Fracture',3,2],['Bind',2,1],['Fragile',20,2],['Weakness',10,1],['Electroplate',1,2],['Jar',3,0],['Encore',1,0]],.5,540);
 unit(750,()=>battleWM_US({}),'KEEPSAKE USHER WHISPERWYN',96,130,[['Spotlight',4,0],['Pledge',1,2],['Poise',5,8],['Haste',2,1],['Shield',12,1],['Strength',20,2],['Regen',4,2],['Charge',3,0]],.62,545);})();
</script></body></html>'''
open(ROOT+'/status_icons_test.html','w').write(html)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=CHROME,args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':1600,'height':2000},device_scale_factor=1);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type in('error','warning') else 0)
    await pg.goto('file://'+ROOT+'/status_icons_test.html');await pg.wait_for_timeout(500)
    os.makedirs(ROOT+'/previews',exist_ok=True)
    await pg.locator('#a').screenshot(path=ROOT+'/previews/status_icons_sheet.png')
    await pg.locator('#b').screenshot(path=ROOT+'/previews/status_grid_mock.png')
    print(errs[:5]);await b.close()
  os.remove(ROOT+'/status_icons_test.html')
asyncio.run(main())
