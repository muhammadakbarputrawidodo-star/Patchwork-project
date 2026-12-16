import os,shutil
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
CHROME=shutil.which('google-chrome') or shutil.which('chromium') or shutil.which('chromium-browser')
libs=''.join(open(ROOT+'/'+f).read()+'\n' for f in ['helpers.js','chibi.js','nametag.js','battle.js','attack.js','border.js','hollow.js','coins.js','fx.js','npc.js','ossian_hollow.js','identity_sprites.js','identity_atk.js','identity_usher.js'])
html='''<html><body style="margin:0;background:#555"><canvas id=cv width=1800 height=1250></canvas><script>'''+libs+r'''
const cv=document.getElementById('cv');c=cv.getContext('2d');
function panel(x,y,w,h,fn,lab,sub,sc=.62){c.save();c.fillStyle='#e8e2dc';c.fillRect(x,y,w,h);c.strokeStyle='#2a1a14';c.lineWidth=2;c.strokeRect(x,y,w,h);c.beginPath();c.rect(x,y,w,h);c.clip();c.translate(x+w*.42,y+h-34);c.scale(sc,sc);hs=9;try{fn()}catch(e){document.title='ERR '+lab+' '+e.message}c.restore();
 c.fillStyle='#2a1a14';c.font='bold 20px Georgia,serif';c.textAlign='left';c.fillText(lab,x+12,y+28);c.fillStyle='#6a4a3a';c.font='italic 14px Georgia,serif';c.fillText(sub,x+12,y+48)}
function sheet(title,sub,col,items){c.fillStyle='#d6d2cf';c.fillRect(0,0,1800,1250);c.fillStyle='#2a1a14';c.font='bold 40px Georgia,serif';c.textAlign='left';c.fillText(title,40,64);c.fillStyle=col;c.font='italic 22px Georgia,serif';c.fillText(sub,42,98);
 items.forEach(([fn,lab,s],i)=>{const cx=i%4,cy=Math.floor(i/4);panel(30+cx*440,120+cy*560,425,545,fn,lab,s)})}
window.draw=(w)=>{if(w==='gk')sheet('IDENTITY · Keepsake Doorman Baldric','Costume and fighting style of Hook-Hand Garrick',"#8a5a10",[
 [()=>battleBD({}),'Baldric (base)','for comparison'],[()=>battleBD_GK({}),'Keepsake Doorman','idle'],[()=>ATKX.gk_def(),'Defense','Brass Bulwark'],[()=>ATKX.gk_hook(),'Skill 1','Live-Wire Gaff · slash'],
 [()=>ATKX.gk_dynamo(),'Skill 2','Knuckle Dynamo · blunt'],[()=>ATKX.gk_over(),'Skill 3','Overcharged Gate · blunt']]);
 else if(w==='us')sheet('IDENTITY · Keepsake Usher Whisperwyn','Costume and fighting style of The Usher',"#a01828",[
 [()=>battleWM({}),'Whisperwyn (base)','for comparison'],[()=>battleWM_US({}),'Keepsake Usher','idle'],[()=>ATKX.us_def(),'Defense','Please Remain Seated'],[()=>ATKX.us_ticket(),'Skill 1','Ticket Stub · slash'],
 [()=>ATKX.us_light(),'Skill 2','House Lights · projectile'],[()=>ATKX.us_seat(),'Skill 3','Best Seat in the House · blunt'],[()=>npcUsher({}),'The Usher','reference (enemy)']]);
 else sheet('IDENTITY · Keepsake Broker Patcheson','Costume and fighting style of Ossian Pawl',"#6a1a4a",[
 [()=>battlePS({}),'Patcheson (base)','for comparison'],[()=>battlePS_OP({ticket:1}),'Keepsake Broker','idle'],[()=>ATKX.op_def(),'Defense','Reserve Price'],[()=>ATKX.op_appraise(),'Skill 1','Appraisal · projectile'],
 [()=>ATKX.op_sold(),'Skill 2','Bought and Sold · blunt'],[()=>ATKX.op_encore(),'Skill 3','Encore of Strangers · projectile']])}
</script></body></html>'''
open(ROOT+'/id_test.html','w').write(html)
