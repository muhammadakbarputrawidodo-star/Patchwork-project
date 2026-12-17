"""Render art reference sheets into docs/art_refs/ from the built game.
Usage (repo root): python3 build_g3.py && python3 tools/make_art_refs.py"""
import os,shutil,asyncio,base64
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.chdir(ROOT)
CHROME=shutil.which('google-chrome') or shutil.which('chromium') or shutil.which('chromium-browser')
from playwright.async_api import async_playwright
OUT='docs/art_refs';os.makedirs(OUT,exist_ok=True)
JS=r"""
(()=>{const D=__PW.data();const C0=c;
function sheet(title,items,cw,ch,cols,draw){const rows=Math.ceil(items.length/cols);const S=document.createElement('canvas');S.width=cols*cw+20;S.height=rows*(ch+26)+60;const g=S.getContext('2d');
 g.fillStyle='#efe6d6';g.fillRect(0,0,S.width,S.height);g.fillStyle='#2a1a10';g.font='bold 26px sans-serif';g.fillText(title,14,36);
 items.forEach((it,i)=>{const x=10+(i%cols)*cw,y=50+Math.floor(i/cols)*(ch+26);const T=document.createElement('canvas');T.width=cw;T.height=ch;const t=T.getContext('2d');t.fillStyle='#fbf7ef';t.fillRect(0,0,cw,ch);
  try{c=t;c.save();draw(it,cw,ch);c.restore()}catch(e){t.fillStyle='#a00';t.font='12px sans-serif';t.fillText('ERR '+e.message.slice(0,40),6,20)}c=C0;
  g.drawImage(T,x,y);g.strokeStyle='#b8a080';g.strokeRect(x+.5,y+.5,cw-1,ch-1);g.fillStyle='#2a1a10';g.font='bold 15px sans-serif';g.fillText(it[0],x+4,y+ch+18)});
 return S.toDataURL('image/png')}
const R={};
const fig=(sc,ox=.5,oy=.94)=>(it,w,h)=>{c.translate(w*ox,h*oy);c.scale(sc,sc);it[1]()};
R.sprites_base=sheet('Battle sprites · base Identities and Keepsake Identities (code: battle.js, identity_*.js)',[
 ['Baldric · battleBD',()=>battleBD({})],['Patcheson · battlePS',()=>battlePS({})],['Whisperwyn · battleWM',()=>battleWM({})],
 ['Keepsake Doorman · battleBD_GK',()=>battleBD_GK({})],['Keepsake Broker · battlePS_OP',()=>battlePS_OP({ticket:1})],['Keepsake Usher · battleWM_US',()=>battleWM_US({})]],300,380,3,fig(.72));
const ak=Object.keys(ATK),ax=Object.keys(ATKX);
R.attack_poses=sheet('Attack poses · ATK (base, attack.js) and ATKX (identities, identity_*.js)',[...ak.map(k=>['ATK.'+k,()=>ATK[k]()]),...ax.map(k=>['ATKX.'+k,()=>ATKX[k]()])],330,300,5,fig(.48,.33,.95));
const big=new Set(['pyreColossus','abyssalMourner','tempestShroud','npcOssianHollow']);
const en=['npcPip','npcRowdy','npcGarrick','npcKettle','npcBrann','npcUsher','npcOssian','shadeHusk','echoCrowd','emberHusk','cinderWretch','pyreColossus','drownedHusk','tidecaller','abyssalMourner','hollowDrifter','galeWraith','tempestShroud','npcOssianHollow','enemyWraith','enemyBrigand'].filter(k=>typeof window[k]==='function'||typeof eval('typeof '+k)!=='undefined');
R.enemies_npcs=sheet('Enemies and NPCs (npc.js, hollow.js, ossian_hollow.js, battle.js)',en.map(k=>[k,()=>eval(k)({})]),280,340,5,(it,w,h)=>{c.translate(w/2,h*.95);const s=big.has(it[0])?.3:.55;c.scale(s,s);it[1]()});
const EX={bd:['neutral','smile','excited','proud','determined','flustered','surprised','angry','sad','crying','sobbing','guilty','panic'],ps:['cheerful','curious','innocent','smirk','serious','sad','crying','panic'],wm:['calm','deadpan','annoyed','exasperated','tch','angry','serious','surprised','worried','guilty','sad','panic','threadseer']};
for(const w in EX){R['vn_'+w]=sheet('VN portrait expressions · '+w+' (kit_vn.js, trio_ex.js) · key "'+w+'|<expression>"',EX[w].map(e=>[e,()=>{const P=D.vnPortrait(w+'|'+e);c.drawImage(P,0,0,220,298)}]),220,298,7,(it)=>it[1]())}
R.vn_others=sheet('VN portraits · other speakers',['hl','pip','gk','os','kt','rw','us','bob','m_bd'].map(w=>[w,()=>{const P=D.vnPortrait(w+'|');c.drawImage(P,0,0,220,298)}]),220,298,5,(it)=>it[1]());
const ic=Object.keys(D.ICONSALL);
R.skill_icons=sheet('Skill and passive icons ('+ic.length+') · icons.html (border = tier, background = element)',ic.map(k=>[k.length>22?k.slice(0,21)+'…':k,()=>c.drawImage(D.ICONSALL[k],5,5,120,120)]),130,130,10,(it)=>it[1]());
R.chibi=sheet('Chibi (chibi.js) · chibi(who, dir, frame)',[].concat(...['bd','ps','wm'].map(w=>['down','left','right','up'].map(d=>[w+' '+d,()=>chibi(w,d,0)]))),150,180,12,(it,w,h)=>{c.translate(w/2,h*.92);c.scale(.9,.9);it[1]()});
const bgs=['01_bobbin_dusk','02_bobbin_bridge','03_bobbin_rain','04_bobbin_silent','05_bobbin_lining','06_bobbin_dawn','07_rail_border','08_pawn_street','09_canal','10_keepsake_front','11_keepsake_inside','12_lining_street','13_vault_theatre','14_bridge_dawn'];
R.backgrounds=sheet('VN backgrounds (kit_bg.js) · key',bgs.map(k=>[k,()=>c.drawImage(D.bgCanvas(k),0,0,320,180)]),320,180,4,(it)=>it[1]());
R.bobbin=sheet('Bobbin the van (kit_van.js)',[['VAN.bobbinFront',()=>{c.translate(170,300);c.scale(.5,.5);VAN.bobbinFront()}],['VAN.bobbinSide',()=>{c.translate(260,300);c.scale(.45,.45);VAN.bobbinSide(0)}]],520,320,2,(it)=>it[1]());
return JSON.stringify(R)})()
"""
async def main():
  import json
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=CHROME,args=['--no-sandbox']);pg=await b.new_page(viewport={'width':1280,'height':720})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file://'+ROOT+'/battle_test.html');await pg.wait_for_timeout(3000)
    R=json.loads(await pg.evaluate(JS));await b.close()
  for k,v in R.items():
    open(f'{OUT}/{k}.png','wb').write(base64.b64decode(v.split(',')[1]))
  from PIL import Image
  for f in ['art_bd_gk.jpg','art_ps_op.jpg','art_wm_us.jpg']:
    im=Image.open(f);im.thumbnail((900,900));im.save(f'{OUT}/artwork_{f[4:-4]}.jpg',quality=82)
  print('written',sorted(os.listdir(OUT)),errs[:3])
asyncio.run(main())
