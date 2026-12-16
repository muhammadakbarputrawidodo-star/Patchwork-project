// ================= Storage · The Loom (gacha) · Exchange =================
const STARTER={bd:{t1:'volt_cleave',t2:'thunder_rush'},ps:{t1:'pie_to_the_face',t2:'punchline'},wm:{t1:'frost_wire',t2:'garrote'}};
const POOL={1:['bd_base','ps_base','wm_base'],2:['bd_gk','wm_us'],3:['ps_op']};
const RATE3=.02,RATE2=.12,PITY=10,PITY3=30,COST1=120,COST10=1200,SHARD_DUP={1:10,2:20,3:50},SHARD_COST={2:150,3:300};const STARCOL={1:'#9ab8d8',2:'#ffcc40',3:'#d890ff'};
Object.assign(ITEMS,{thimble:{n:'Silver Thimble',exp:0},sh_bd:{n:'Baldric Shard',exp:0},sh_ps:{n:'Patcheson Shard',exp:0},sh_wm:{n:'Whisperwyn Shard',exp:0}});
const RES_ORDER=['thimble','t1','t2','t3','t4','sh_bd','sh_ps','sh_wm'];
const RES_INFO={thimble:['Currency of The Loom.','Weave 1 costs 120. Weave 10 costs 1,200.','Get 120 the first time you clear any story stage.'],
 t1:['Training material, Tier I.','+150 EXP to one contractor.','EXP Farm and story battles.'],t2:['Training material, Tier II.','+600 EXP to one contractor.','EXP Farm and story battles.'],
 t3:['Training material, Tier III.','+3,000 EXP to one contractor.','EXP Farm (Drill C) and boss rewards.'],t4:['Training material, Tier IV.','+9,000 EXP to one contractor.','Drills of later chapters.'],
 sh_bd:['A scrap of Baldric\'s String, hard as plate.','Unlock Baldric Identities at the Exchange: ★2 for 150, ★3 for 300.','Weave a Baldric Identity you already own (★1 +10, ★2 +20, ★3 +50).'],
 sh_ps:['A scrap of Patcheson\'s String, patterned like a jester\'s coat.','Unlock Patcheson Identities at the Exchange: ★2 for 150, ★3 for 300.','Weave a Patcheson Identity you already own (★1 +10, ★2 +20, ★3 +50).'],
 sh_wm:['A scrap of Whisperwyn\'s String, starry and cold.','Unlock Whisperwyn Identities at the Exchange when they arrive.','Weave a Whisperwyn Identity you already own (★1 +10, ★2 +20, ★3 +50).']};
function initGacha(){SAVE.pity=SAVE.pity||0;for(const k of ['thimble','sh_bd','sh_ps','sh_wm'])SAVE.inv[k]=SAVE.inv[k]||0;initIdent()}
function owned(k){return true}
// ---- pulls ----
function pullOne(){SAVE.pity2++;SAVE.pity3++;const r=Math.random();let star=1;if(SAVE.pity3>=PITY3||r<RATE3)star=3;else if(SAVE.pity2>=PITY||r<RATE3+RATE2)star=2;
 if(star>=2)SAVE.pity2=0;if(star===3)SAVE.pity3=0;const k=pick(POOL[star]);const ch=IDENT[k].ch;const dup=idOwned(k);let shard=0;
 if(dup){shard=SHARD_DUP[star];SAVE.inv['sh_'+ch]+=shard}else SAVE.ids.push(k);return{k,ch,star,t2:star>=2,t3:star===3,dup,shard}}
function weave(n){const cost=n===10?COST10:COST1;if(SAVE.inv.thimble<cost){say2m('Not enough Silver Thimbles ('+SAVE.inv.thimble+' / '+cost+')');return}
 SAVE.inv.thimble-=cost;const res=[];for(let i=0;i<n;i++)res.push(pullOne());saveGame();WV={res,n,t0:TNOW,cards:res.map(()=>null),skip:0};MODE='weave'}
let WV=null,SSEL='thimble',LTAB='std';
// ---- cached art ----
const ICACHE={};function itemIcon(k,size){const key=k+'@'+size;if(!ICACHE[key])ICACHE[key]=offR(size,size,()=>{c.translate(size/2,size/2+size*.02);c.scale(size/300,size/300);drawItemArt(k)});return ICACHE[key]}
let BAGIMG=null;function bagImg(){if(!BAGIMG)BAGIMG=offR(200,200,()=>{c.translate(100,108);c.scale(.9,.9);drawBag()});return BAGIMG}
function octPath2(x,y,r){const p=new Path2D();for(let i=0;i<8;i++){const a=Math.PI/8+i*Math.PI/4;p.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}p.closePath();return p}
function bigNum(t,x,y,fs){c.save();c.font=`bold ${fs}px ${FONT}`;c.textAlign='right';c.lineWidth=7;c.strokeStyle='#120c08';c.strokeText(t,x,y);c.fillStyle='#f0dcc0';c.fillText(t,x,y);c.restore()}
// ---- STORAGE ----
function goStorage(){MODE='storage';ov.style.display='none';ov.innerHTML=''}
function drawStorage(){cover(bgCanvas('03_bobbin_rain'));c.fillStyle='rgba(8,6,5,.86)';c.fillRect(0,0,1280,720);
 for(let y=0;y<720;y+=4){c.fillStyle='rgba(255,255,255,.015)';c.fillRect(0,y,1280,1)}
 btn(20,18,120,46,'◀ BACK',()=>fadeTo(goMenu),{fs:20});c.drawImage(bagImg(),150,8,64,64);c.fillStyle='#f4ead6';c.font=`bold 34px ${FONT}`;c.textAlign='left';c.fillText('STORAGE',222,52);
 c.fillStyle='#c8b48c';c.font=`italic 16px Georgia,serif`;c.fillText('Everything the company carries in Bobbin\'s back seat.',380,52);
 c.fillStyle='rgba(20,14,10,.9)';c.strokeStyle='#5a4030';c.lineWidth=3;c.beginPath();c.roundRect(24,84,860,616,10);c.fill();c.stroke();
 RES_ORDER.forEach((k,i)=>{const col=i%5,row=Math.floor(i/5),x=104+col*168,y=170+row*176,sel=SSEL===k,n=SAVE.inv[k]||0;
  const P=octPath2(x,y,74);c.save();c.fillStyle=sel?'#7a3e1a':'#2a2420';c.fill(P);c.lineWidth=sel?5:4;c.strokeStyle=sel?'#e8862a':'#4a4036';c.stroke(P);
  c.fillStyle=sel?'rgba(255,170,90,.15)':'rgba(0,0,0,.35)';c.fill(octPath2(x,y+8,60));c.restore();
  c.save();if(!n)c.globalAlpha=.3;c.drawImage(itemIcon(k,150),x-66,y-74,132,132);c.restore();bigNum(n.toLocaleString('en-US'),x+70,y+66,38);
  BTNS.push({x:x-74,y:y-74,w:148,h:148,fn:()=>{SSEL=k}})});
 if(SAVE.got&&SAVE.got.slingshot){/* key item placeholder */}
 // detail
 const X=904,Y=84,Wd=352,k=SSEL,I=RES_INFO[k];c.fillStyle='rgba(28,18,14,.96)';c.strokeStyle='#c8963a';c.lineWidth=3;c.beginPath();c.roundRect(X,Y,Wd,616,14);c.fill();c.stroke();
 c.drawImage(itemIcon(k,300),X+Wd/2-120,Y+10,240,240);c.fillStyle='#f4ead6';c.font=`bold 28px ${FONT}`;c.textAlign='center';c.fillText(ITEMS[k].n,X+Wd/2,Y+282);
 c.fillStyle='#ffd27a';c.font=`bold 20px ${FONT}`;c.fillText('Owned: '+(SAVE.inv[k]||0).toLocaleString('en-US'),X+Wd/2,Y+312);
 c.textAlign='left';let yy=Y+356;[['ABOUT',I[0]],['USE',I[1]],['HOW TO GET',I[2]]].forEach(([h,t])=>{c.fillStyle='#c8963a';c.font=`bold 13px ${FONT}`;c.fillText(h,X+22,yy);yy+=22;c.fillStyle='#e8dcc6';c.font=`17px Georgia,serif`;for(const l of wrap(t,Wd-44)){c.fillText(l,X+22,yy);yy+=23}yy+=12});
 if(k[0]==='t')btn(X+22,Y+Wd+196,Wd-44,44,'USE IN CHARACTER ▶',()=>fadeTo(goChars),{fs:16});
 if(k==='thimble'||k.startsWith('sh_'))btn(X+22,Y+Wd+196,Wd-44,44,k==='thimble'?'GO TO THE LOOM ▶':'GO TO EXCHANGE ▶',()=>fadeTo(()=>{goLoom();if(k!=='thimble')LTAB='ex'}),{fs:16})}
// ---- THE LOOM (gacha menu) ----
function goLoom(){MODE='loom';LTAB='std';ov.style.display='none';ov.innerHTML=''}
let LOOMBG=null;
function loomBG(){if(LOOMBG)return LOOMBG;LOOMBG=offR(900,520,()=>{const g=c.createLinearGradient(0,0,0,520);g.addColorStop(0,'#3a0c0e');g.addColorStop(1,'#120406');c.fillStyle=g;c.fillRect(0,0,900,520);
  for(let i=0;i<40;i++){c.strokeStyle=`rgba(${180+i%60},40,40,${.08+(i%5)*.02})`;c.lineWidth=1+i%3;c.beginPath();c.moveTo(-50+i*25,0);c.bezierCurveTo(200+i*7,200,i*20,320,900-i*12,520);c.stroke()}
  const gl=c.createRadialGradient(600,220,10,600,220,420);gl.addColorStop(0,'rgba(255,120,60,.35)');gl.addColorStop(1,'rgba(255,120,60,0)');c.fillStyle=gl;c.fillRect(0,0,900,520);
  [['wm',380,140,.74],['bd',700,60,.86],['ps',540,90,.8]].forEach(([k,x,y,s])=>{const im=vnPortrait(k);c.save();c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=24;c.drawImage(im,x-280*s,y,560*s,760*s);c.restore()});
  const v=c.createLinearGradient(0,380,0,520);v.addColorStop(0,'rgba(18,4,6,0)');v.addColorStop(1,'rgba(18,4,6,.95)');c.fillStyle=v;c.fillRect(0,380,900,140);
  // the loom: a giant spool in the corner
  c.save();c.translate(800,420);c.scale(.55,.55);c.globalAlpha=.9;drawItemArt('t2');c.restore()});return LOOMBG}
function frameBox(x,y,w,h){c.fillStyle='#5a3a1c';c.beginPath();c.roundRect(x-10,y-10,w+20,h+20,14);c.fill();c.strokeStyle='#2a1608';c.lineWidth=4;c.stroke();c.strokeStyle='#c8963a';c.lineWidth=2;c.beginPath();c.roundRect(x-4,y-4,w+8,h+8,10);c.stroke()}
function tabBtn(x,y,w,h,label,sub,on,fn,dis){c.save();c.fillStyle=on?'#5a2a10':'rgba(30,18,12,.92)';c.strokeStyle=on?'#ffd27a':'#7a5a3a';c.lineWidth=on?3.5:2;c.beginPath();c.roundRect(x,y,w,h,10);c.fill();c.stroke();
 c.fillStyle=dis?'#7a6a60':on?'#ffd27a':'#f4ead6';c.font=`bold 22px ${FONT}`;c.textAlign='left';c.fillText(label,x+16,y+h/2+(sub?-2:7));if(sub){c.fillStyle=dis?'#6a5a50':'#c8b48c';c.font=`13px ${FONT}`;c.fillText(sub,x+16,y+h/2+18)}c.restore();if(fn&&!dis)BTNS.push({x,y,w,h,fn})}
function currencyBar(y){c.fillStyle='rgba(16,10,6,.95)';c.strokeStyle='#5a4030';c.lineWidth=2;c.beginPath();c.roundRect(24,y,1232,52,10);c.fill();c.stroke();
 const items=[['thimble',SAVE.inv.thimble],['sh_bd',SAVE.inv.sh_bd],['sh_ps',SAVE.inv.sh_ps],['sh_wm',SAVE.inv.sh_wm]];items.forEach(([k,n],i)=>{const x=200+i*240;c.drawImage(itemIcon(k,64),x,y+4,44,44);c.fillStyle='#f4ead6';c.font=`bold 22px ${FONT}`;c.textAlign='left';c.fillText((n||0).toLocaleString('en-US'),x+52,y+34)})}
function drawLoom(){c.fillStyle='#120a08';c.fillRect(0,0,1280,720);const g=c.createLinearGradient(0,0,0,720);g.addColorStop(0,'#2a1810');g.addColorStop(1,'#0c0604');c.fillStyle=g;c.fillRect(0,0,1280,720);
 btn(20,18,120,46,'◀ BACK',()=>fadeTo(goMenu),{fs:20});c.fillStyle='#f4ead6';c.font=`bold 34px ${FONT}`;c.textAlign='left';c.fillText('THE LOOM',160,52);
 c.fillStyle='#c8b48c';c.font=`italic 16px Georgia,serif`;c.fillText('Weave new Identities. Duplicates become Character Shards.',345,52);
 tabBtn(24,96,260,84,'Standard Weave','Identities ★1 to ★3',LTAB==='std',()=>{LTAB='std'});
 tabBtn(24,192,260,84,'Exchange','Shards → Identities',LTAB==='ex',()=>{LTAB='ex'});
 tabBtn(24,288,260,84,'Featured Weave','Coming in a later update',0,null,1);lockIcon(254,330,.6);
 c.fillStyle='#c8b48c';c.font=`13px ${FONT}`;c.textAlign='left';c.fillText('Identities owned: '+allSkillsOwned()+' / '+IDLIST.length,30,410);
 if(LTAB==='ex'){drawExchange();currencyBar(652);return}
 const X=326,Y=86,Wd=930,Hd=540;frameBox(X,Y,Wd,Hd);c.save();c.beginPath();c.roundRect(X,Y,Wd,Hd,8);c.clip();c.drawImage(loomBG(),X,Y,Wd,Hd);c.restore();
 c.save();c.font=`bold 58px ${FONT}`;c.textAlign='left';c.lineWidth=9;c.strokeStyle='#2a0c04';c.strokeText('Standard',X+34,Y+82);c.strokeText('Weave',X+34,Y+142);c.fillStyle='#ffd040';c.fillText('Standard',X+34,Y+82);c.fillText('Weave',X+34,Y+142);c.restore();
 c.fillStyle='#f4ead6';c.font=`16px ${FONT}`;c.fillText('★3 2%  ·  ★2 12%  ·  ★1 86%',X+38,Y+174);c.fillText('★2+ every 10 · ★3 within 30',X+38,Y+196);
 c.fillStyle='rgba(20,8,4,.85)';c.beginPath();c.roundRect(X+30,Y+214,300,62,8);c.fill();c.fillStyle='#ffd27a';c.font=`bold 15px ${FONT}`;c.fillText('★2+ guaranteed in '+(PITY-SAVE.pity2)+' weave'+(PITY-SAVE.pity2>1?'s':''),X+44,Y+237);c.fillStyle='#e8b0ff';c.fillText('★3 guaranteed in '+(PITY3-SAVE.pity3)+' weave'+(PITY3-SAVE.pity3>1?'s':''),X+44,Y+262);
 {const AC={bd_gk:[330,40,520,812],ps_op:[300,90,600,937]};[['bd_gk',X+Wd-536],['ps_op',X+Wd-272]].forEach(([id,x])=>{const A=artImg(id);if(!A)return;const q=AC[id];c.save();c.shadowColor='rgba(0,0,0,.7)';c.shadowBlur=18;c.drawImage(A,q[0],q[1],q[2],q[3],x,Y+24,252,394);c.restore();c.strokeStyle=STARCOL[IDENT[id].star];c.lineWidth=3;c.strokeRect(x,Y+24,252,394);c.fillStyle=STARCOL[IDENT[id].star];c.font=`bold 20px ${FONT}`;c.textAlign='left';c.lineWidth=4;c.strokeStyle='#120a06';c.strokeText('★'.repeat(IDENT[id].star),x+10,Y+50);c.fillText('★'.repeat(IDENT[id].star),x+10,Y+50)})}
 btn(X+30,Y+Hd-128,140,40,'Probabilities',openProbs,{fs:15});
 const wb=(x,label,n,cost)=>{const ok=SAVE.inv.thimble>=cost;c.save();c.fillStyle=ok?'#6a1a10':'#3a2a24';c.strokeStyle=ok?'#ffb060':'#6a5a50';c.lineWidth=4;c.beginPath();c.roundRect(x,Y+Hd-82,250,66,12);c.fill();c.stroke();
  c.fillStyle=ok?'#fff0d0':'#9a8a80';c.font=`bold 28px ${FONT}`;c.textAlign='left';c.fillText(label,x+18,Y+Hd-38);c.drawImage(itemIcon('thimble',64),x+150,Y+Hd-74,30,30);c.font=`bold 20px ${FONT}`;c.fillStyle=ok?'#ffd27a':'#8a7a70';c.fillText(cost.toLocaleString('en-US'),x+184,Y+Hd-52);c.restore();
  BTNS.push({x,y:Y+Hd-82,w:250,h:66,fn:()=>weave(n)})};
 wb(X+Wd-540,'Weave 1',1,COST1);wb(X+Wd-276,'Weave 10',10,COST10);
 currencyBar(652);if(NOTE&&TNOW-NOTE.t<2.2){c.fillStyle='#ff9a7a';c.font=`bold 18px ${FONT}`;c.textAlign='center';c.fillText(NOTE.x,X+Wd/2,Y+Hd-100)}}
function allSkillsOwned(){return IDLIST.filter(idOwned).length}
function openProbs(){let h=`<div class="panel"><button class="x" id="ovx">✕</button><div class="big">Standard Weave · Probabilities</div>
 <p>Each weave gives one Identity. <b>★3: 2%</b> · <b>★2: 12%</b> · <b>★1: 86%</b>. If 9 weaves in a row give nothing above ★1, the 10th is ★2 or better. If 29 weaves in a row give no ★3, the 30th is ★3. Both counts carry over between Weave 1 and Weave 10.</p>
 <p>An Identity you already own turns into that contractor's Shards: ★1 +10, ★2 +20, ★3 +50. At the Exchange, Shards unlock an Identity directly: ★2 costs 150, ★3 costs 300.</p>`;
 const pr=(st,p)=>POOL[st].map(k=>{const I=IDENT[k];return `<div class="card"><img class="ic" src="${url(IMG['por_'+k]||IMG['por_'+I.ch+'_base']||IMG['por_'+I.ch])}"><div><div class="nm">${'★'.repeat(st)} ${esc(I.n)}${idOwned(k)?' <span class="tag">owned</span>':''}</div><div class="meta">${(p/POOL[st].length).toFixed(2)}% each</div></div></div>`}).join('');
 h+=`<h3>★3 (2%)</h3>`+pr(3,2)+`<h3>★2 (12%)</h3>`+pr(2,12)+`<h3>★1 (86%)</h3>`+pr(1,86)+`</div>`;ov.innerHTML=h;ov.style.display='block';fitOv();document.getElementById('ovx').onclick=()=>{ov.style.display='none';ov.innerHTML=''}}
// ---- EXCHANGE ----
function drawExchange(){const X=326,Y=86;['bd','ps','wm'].forEach((k,i)=>{const x=X+i*316,w=300;c.fillStyle='rgba(28,18,14,.96)';c.strokeStyle=['#3a9ab8','#e8782a','#d8b048'][i];c.lineWidth=3;c.beginPath();c.roundRect(x,Y,w,548,12);c.fill();c.stroke();
  c.drawImage(IMG['por_'+k+'_base']||IMG['por_'+k],x+12,Y+12,64,64);c.fillStyle='#f4ead6';c.font=`bold 22px ${FONT}`;c.textAlign='left';c.fillText(CH[k].n,x+86,Y+38);c.drawImage(itemIcon('sh_'+k,64),x+84,Y+46,30,30);c.fillStyle='#ffd27a';c.font=`bold 18px ${FONT}`;c.fillText(SAVE.inv['sh_'+k]+' shards',x+118,Y+68);
  const list=IDLIST.filter(id=>IDENT[id].ch===k&&IDENT[id].star>=2);
  if(!list.length){c.fillStyle='#8a7a70';c.font=`italic 16px Georgia,serif`;wrap('No Identity for '+CH[k].n+' yet. More arrive in later chapters.',w-40).forEach((l,j)=>c.fillText(l,x+20,Y+120+j*22))}
  list.forEach((id,j)=>{const I=IDENT[id],y=Y+92+j*150,own=idOwned(id),cost=SHARD_COST[I.star];c.fillStyle='rgba(50,32,22,.8)';c.beginPath();c.roundRect(x+10,y,w-20,140,8);c.fill();c.strokeStyle=STARCOL[I.star];c.lineWidth=2;c.stroke();
   c.save();c.beginPath();c.roundRect(x+16,y+6,88,128,6);c.clip();const A=artImg(id);if(A){const sc=Math.max(88/A.width,128/A.height)*1.6;c.drawImage(A,x+60-A.width*sc*.43,y+6-A.height*sc*.06,A.width*sc,A.height*sc)}else c.drawImage(IMG['por_'+id],x+16,y+20,88,88);c.restore();
   c.fillStyle=STARCOL[I.star];c.font=`bold 16px ${FONT}`;c.fillText('★'.repeat(I.star),x+114,y+24);c.fillStyle='#f4ead6';c.font=`bold 16px ${FONT}`;wrap(I.n,170).forEach((l,q)=>c.fillText(l,x+114,y+46+q*20));
   if(own){c.fillStyle='#8af0a0';c.font=`bold 15px ${FONT}`;c.fillText('OWNED',x+114,y+118)}
   else btn(x+114,y+92,150,38,cost+' shards',()=>{if(SAVE.inv['sh_'+k]<cost){say2m('Need '+cost+' '+ITEMS['sh_'+k].n+'s');return}SAVE.inv['sh_'+k]-=cost;SAVE.ids.push(id);saveGame();say2m(I.n+' unlocked!')},{fs:15,dis:SAVE.inv['sh_'+k]>=cost?0:1})})});
 if(NOTE&&TNOW-NOTE.t<2.2){c.fillStyle='#8af0a0';c.font=`bold 18px ${FONT}`;c.textAlign='center';c.fillText(NOTE.x,790,646)}}
// ---- WEAVE ANIMATION + RESULTS ----
const CARDBACK={};
function cardFace(r){const key=r.k;if(CARDBACK['f_'+key])return CARDBACK['f_'+key];const W=220,H=300;const I=IDENT[key],st=I.star,col=STARCOL[st];CARDBACK['f_'+key]=offR(W,H,()=>{const A=artImg(key);const P=A||vnPortrait(I.ch);
  const bgc={bd:['#1f4a5e','#081418'],ps:['#4a1428','#14060c'],wm:['#1e2450','#080a18']}[I.ch];const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,bgc[0]);g.addColorStop(1,bgc[1]);c.fillStyle=g;c.beginPath();c.roundRect(4,4,W-8,H-8,12);c.fill();
  c.save();c.beginPath();c.roundRect(4,4,W-8,H-8,12);c.clip();const gl=c.createRadialGradient(W*.6,H*.35,10,W*.6,H*.35,180);gl.addColorStop(0,st===3?'rgba(220,150,255,.5)':st===2?'rgba(255,200,80,.45)':'rgba(150,200,255,.3)');gl.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gl;c.fillRect(0,0,W,H);
  if(A){const CROP={bd_gk:[300,30,560,760],ps_op:[290,90,620,840],wm_us:[295,20,460,624]}[key]||[0,0,A.width,A.height];c.drawImage(A,CROP[0],CROP[1],CROP[2],CROP[3],4,4,W-8,(W-8)*CROP[3]/CROP[2])}else{const q=P.width/560;c.drawImage(P,120*q,30*q,330*q,450*q,4,4,W-8,(W-8)*450/330)}
  const v=c.createLinearGradient(0,H-110,0,H);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.92)');c.fillStyle=v;c.fillRect(0,H-110,W,110);c.restore();
  c.lineWidth=6;c.strokeStyle=col;c.beginPath();c.roundRect(4,4,W-8,H-8,12);c.stroke();c.lineWidth=2;c.strokeStyle='rgba(255,245,220,.7)';c.beginPath();c.roundRect(11,11,W-22,H-22,8);c.stroke();
  c.fillStyle=col;c.font=`bold 22px ${FONT}`;c.textAlign='right';c.lineWidth=4;c.strokeStyle='#120a06';c.strokeText('★'.repeat(st),W-14,36);c.fillText('★'.repeat(st),W-14,36);
  c.fillStyle='#fff4e0';c.font=`bold 16px ${FONT}`;c.textAlign='left';wrap(I.n,W-28).slice(-2).forEach((l,q,a)=>c.fillText(l,14,H-30-(a.length-1-q)*19));c.fillStyle='#c8b48c';c.font=`12px ${FONT}`;c.fillText(I.title,14,H-14)});return CARDBACK['f_'+key]}
function cardBack(){if(CARDBACK.back)return CARDBACK.back;CARDBACK.back=offR(220,300,()=>{const g=c.createLinearGradient(0,0,0,300);g.addColorStop(0,'#3a1a10');g.addColorStop(1,'#120806');c.fillStyle=g;c.beginPath();c.roundRect(4,4,212,292,12);c.fill();c.strokeStyle='#c8963a';c.lineWidth=5;c.stroke();
  c.save();c.globalAlpha=.25;c.strokeStyle='#e8b060';c.lineWidth=1.5;for(let i=-300;i<300;i+=14){c.beginPath();c.moveTo(i,0);c.lineTo(i+300,300);c.stroke();c.beginPath();c.moveTo(i+300,0);c.lineTo(i,300);c.stroke()}c.restore();
  c.save();c.translate(110,150);c.scale(.5,.5);if(LOGO)c.drawImage(LOGO,-210,-130,420,320);c.restore()});return CARDBACK.back}
function weaveLayout(n,i){if(n===1)return{x:640,y:330,s:1.25};const col=i%5,row=Math.floor(i/5);return{x:180+col*230,y:182+row*298,s:.92}}
const EMB=Array.from({length:70},(_,i)=>({x:Math.random()*1280,y:Math.random()*720,v:20+Math.random()*60,r:1+Math.random()*3,p:Math.random()*6}));
function fireBG(t){const g=c.createLinearGradient(0,0,0,720);g.addColorStop(0,'#1a0604');g.addColorStop(1,'#060202');c.fillStyle=g;c.fillRect(0,0,1280,720);
 [[160,560,420],[1100,520,460],[640,700,520],[420,140,300],[900,120,320]].forEach(([x,y,r],i)=>{const gg=c.createRadialGradient(x,y,10,x,y,r*(1+.06*Math.sin(t*2+i)));gg.addColorStop(0,'rgba(255,140,40,.55)');gg.addColorStop(.5,'rgba(200,50,10,.25)');gg.addColorStop(1,'rgba(120,20,0,0)');c.fillStyle=gg;c.fillRect(0,0,1280,720)});
 for(const e of EMB){const y=((e.y-t*e.v)%760+760)%760;c.fillStyle=`rgba(255,${150+(e.r*30|0)},60,${.5+.4*Math.sin(t*3+e.p)})`;c.beginPath();c.arc(e.x+Math.sin(t+e.p)*20,y,e.r,0,7);c.fill()}}
function drawWeave(){const t=TNOW-WV.t0,n=WV.n,gold=WV.res.some(r=>r.t2);const T_SPOOL=1.6,T_FLASH=1.9,T_DEAL=2.1,STEP=n===1?0:.12,T_FLIP=T_DEAL+.35+n*STEP;
 const tt=WV.skip?99:t;
 if(tt<T_FLASH){c.fillStyle='#040202';c.fillRect(0,0,1280,720);
  // threads pulled into the loom
  const pur=WV.res.some(r=>r.t3);const col=tt>1.0&&pur?'210,140,255':tt>1.0&&gold?'255,200,80':'140,200,255';for(let i=0;i<36;i++){const a=i/36*Math.PI*2+tt*.6,k=Math.min(1,tt/T_SPOOL);const r0=900*(1-k*.85);c.strokeStyle=`rgba(${col},${.25+.5*k})`;c.lineWidth=1.5+k*2;c.beginPath();c.moveTo(640+Math.cos(a)*r0,360+Math.sin(a)*r0);c.quadraticCurveTo(640+Math.cos(a+.8)*r0*.5,360+Math.sin(a+.8)*r0*.5,640,360);c.stroke()}
  const gl=c.createRadialGradient(640,360,10,640,360,260);gl.addColorStop(0,`rgba(${col},${.25+tt*.3})`);gl.addColorStop(1,`rgba(${col},0)`);c.fillStyle=gl;c.fillRect(0,0,1280,720);
  c.save();c.translate(640,370);const sc=1.4+Math.min(.3,tt*.2);c.scale(sc,sc);c.rotate(Math.sin(tt*30)*Math.min(.06,tt*.04));drawItemArt(gold&&tt>1.0?'t3':'t2');c.restore();
  c.fillStyle='rgba(255,240,220,.85)';c.font=`bold 22px ${FONT}`;c.textAlign='center';c.fillText('WEAVING…',640,640)}
 if(tt>=T_FLASH-.1){fireBG(t);
  WV.res.forEach((r,i)=>{const L=weaveLayout(n,i);const dt=tt-(T_DEAL+i*STEP);if(dt<0)return;const k=Math.min(1,dt/.3);const fx=640+(L.x-640)*k,fy=360+(L.y-360)*k;
   const ft=tt-(T_DEAL+.35+i*STEP)-(r.t3?.35:r.t2?.15:0);const flip=Math.max(0,Math.min(1,ft/.25));const sx=Math.abs(Math.cos(flip*Math.PI));const face=flip>=.5;const W=220*L.s,H=300*L.s;
   c.save();c.translate(fx,fy);if(face&&r.t2&&ft<.9){const b=c.createRadialGradient(0,0,10,0,0,240);b.addColorStop(0,r.t3?`rgba(220,150,255,${.9*(1-ft/.9)})`:`rgba(255,220,120,${.8*(1-ft/.9)})`);b.addColorStop(1,'rgba(255,220,120,0)');c.fillStyle=b;c.fillRect(-260,-260,520,520)}
   c.scale(Math.max(.02,sx),1);if(r.t2&&face){c.shadowColor=r.t3?'#d890ff':'#ffcc40';c.shadowBlur=r.t3?44:30}c.drawImage(face?cardFace(r):cardBack(),-W/2,-H/2,W,H);c.restore();
   if(face&&flip>=1){c.save();c.translate(fx,fy);if(r.dup){c.fillStyle='rgba(10,6,4,.8)';c.beginPath();c.roundRect(-W/2+8,-H/2+10,92,34,8);c.fill();c.drawImage(itemIcon('sh_'+r.ch,64),-W/2+10,-H/2+10,34,34);c.save();c.font=`bold 22px ${FONT}`;c.textAlign='left';c.lineWidth=5;c.strokeStyle='#120c08';c.strokeText('+'+r.shard,-W/2+46,-H/2+36);c.fillStyle='#ffd27a';c.fillText('+'+r.shard,-W/2+46,-H/2+36);c.restore()}
    else{c.fillStyle='#c41e3a';c.beginPath();c.roundRect(-W/2+10,-H/2+12,62,24,6);c.fill();c.fillStyle='#fff';c.font=`bold 15px ${FONT}`;c.textAlign='center';c.fillText('NEW!',-W/2+41,-H/2+29)}c.restore()}});
  if(tt<T_FLASH+.35){c.fillStyle=`rgba(255,250,240,${Math.max(0,1-(tt-T_FLASH+.1)/.45)})`;c.fillRect(0,0,1280,720)}
  if(tt>T_FLIP+.4){const by=n===1?640:672;btn(440,by-22,180,46,'BACK',()=>{WV=null;MODE='loom'},{fs:20});btn(660,by-22,180,46,'WEAVE AGAIN',()=>{WV=null;MODE='loom';weave(n)},{fs:20,dis:SAVE.inv.thimble<(n===10?COST10:COST1)?1:0});
   const sh={};for(const r of WV.res)if(r.dup)sh[r.ch]=(sh[r.ch]||0)+r.shard;const nw=WV.res.filter(r=>!r.dup).length;c.fillStyle='#ffe8c0';c.font=`bold 15px ${FONT}`;c.textAlign='center';
   c.fillText(nw+' new Identit'+(nw===1?'y':'ies')+(Object.keys(sh).length?'  ·  Shards: '+Object.entries(sh).map(([k,v])=>CH[k].n+' +'+v).join(', '):''),640,n===1?600:28)}}
 if(!WV.skip&&tt<T_FLIP)BTNS.push({x:0,y:0,w:1280,h:720,fn:()=>{WV.skip=1}})}
}
