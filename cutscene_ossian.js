// ===== CUTSCENE · Ossian Pawl becomes "The Unclaimed Lot" (between boss phase 1 and phase 2) =====
// Self-contained: playOssianCutscene(onDone) takes over the 1280x720 game canvas, plays ~73 s, then
// removes its overlay canvas and calls onDone(). Tap = finish the typing / jump to the next subtitle,
// SKIP (top right) = end now. Keys: Space/Enter advance, Esc skips.
// Uses existing art only: bgCanvas (tight stage crop, no jar rows visible), npcOssian, npcOssianHollow + oh* helpers,
// battle sprites, vnPortrait.
// NOT in build_g3.py yet (preview only: tools/build_cutscene_preview.py).
// The game code (g3_*.js) lives inside one block, so W/R/cv/MC/MODE/FONT are not visible here: the cutscene
// draws on its own overlay canvas placed exactly over #game. Taps go to the overlay, the game underneath keeps
// its state and is not touched; the overlay is removed before onDone() runs.
const CSO=(function(){
 const FONT="'Oswald','Arial Narrow',sans-serif";let R=1,MC=null,CV=null;
 const END=73.5;
 // ---- subtitles: [start, end, speaker code, text, portrait key] ----
 const SPK={os:['Ossian','#e6c9a0'],str:['Voice in a Jar','#bfd8ff'],wm:['Whisperwyn','#ff7a8c'],ps:['Patcheson','#f0a848'],bd:['Baldric','#8ad6ee'],hl:['Halim','#f2c94c'],lot:['The Unclaimed Lot','#f6f9ff']};
 const LINES=[
  [0.8,5.2,'os',"No... no, sit down. Sit DOWN. The show isn't over. Nobody leaves before the encore."],
  [5.5,10.0,'os',"Stay in your jars. Please. You're paid for. Every one of you is paid for!"],
  [10.2,14.2,'wm',"The Silk's tearing loose. It's eating what's left of him.",'wm|serious'],
  [15.0,18.6,'str',"Happy birthday, love. Go on, make a wish."],
  [18.8,22.4,'str',"Shh. He's asleep on my arm. Look at his little hands."],
  [22.6,26.4,'str',"I know it's raining. Marry me anyway."],
  [26.8,31.5,'os',"Six hundred and twelve happy days... and not one of them fits. Why won't ONE of them fit?"],
  [31.8,36.5,'os',"There's a seat. Row A. I keep it empty. Who... who was supposed to sit there?",'os|s'],
  [36.8,41.0,'ps',"Hm. He laughs like my court used to. Every laugh paid for... and nobody happy.",'ps|sad'],
  [41.2,44.4,'os',"Then take the rest of me! If nothing fits the hole, I'll BE the hole!"],
  [50.0,54.5,'bd',"Stand behind me, friends! Whatever wears his coat now... this time, Baldric shall NOT arrive too late!",'bd|determined'],
  [54.8,58.5,'wm',"There's still a String in there. Thin as hair. ...Don't waste it, Baldric.",'wm|worried'],
  [58.8,62.0,'hl',"Squeak. (He isn't angry. He's looking for a seat.)",'hl'],
  [62.2,66.5,'lot',"TAKE YOUR SEATS. EVERYONE'S BEST DAY. ALL AT ONCE. FOREVER."]];
 const STOPS=[44.5,66.8,END];                 // non-subtitle beats a tap may jump to
 const LOCKS=[[44.5,49.2],[66.8,68.6]];       // taps ignored here (transformation, title card)
 const BG='13_vault_theatre',OX=860,GY=612;   // Ossian stands at (OX,GY) in world space
 // ---- helpers ----
 const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k;
 const ez=k=>k<.5?2*k*k:1-(-2*k+2)**2/2,eo=k=>1-(1-k)**3,eb=k=>{const s=1.7;k-=1;return 1+(s+1)*k*k*k+s*k*k};
 const win=(t,a,b)=>cl((t-a)/(b-a));
 const hsh=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
 const RM=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 // camera keyframes [time, cx, cy, zoom]
 const CAMK=[[0,640,360,1],[2.6,760,380,1.12],[10,800,360,1.18],[14.5,700,350,1.02],[26.4,700,350,1.04],[30.6,800,350,1.16],
  [32.6,470,470,1.42],[36.4,470,470,1.48],[37.6,700,360,1.04],[41,800,330,1.24],[44.4,850,320,1.5],[45.6,700,360,1],[49.6,640,360,1],
  [61.6,660,360,1],[63.6,800,330,1.1],[66.4,810,320,1.14],[67.2,640,360,1]];
 function cam(t){let i=0;while(i<CAMK.length-1&&CAMK[i+1][0]<=t)i++;const a=CAMK[i],b=CAMK[Math.min(i+1,CAMK.length-1)];
  const k=b[0]>a[0]?ez(cl((t-a[0])/(b[0]-a[0]))):0;let z=lerp(a[3],b[3],k),x=lerp(a[1],b[1],k),y=lerp(a[2],b[2],k);
  const hw=640/z,hh=360/z;return {x:cl(x,hw,1280-hw),y:cl(y,hh,720-hh),z}}
 function shake(t){if(RM)return 0;let s=0;
  if(t<1.6)s=Math.max(s,14*(1-t/1.6));
  if(t>8&&t<44.5)s=Math.max(s,1.5+5*win(t,8,44.4));
  if(t>=44.5&&t<47.5)s=Math.max(s,26*(1-win(t,44.5,47.5)));
  if(t>62.2&&t<66.5)s=Math.max(s,7);
  return s}
 let OC=null,OX2=null;
 function offCtx(){if(!OC||OC.width!==CV.width||OC.height!==CV.height){OC=document.createElement('canvas');OC.width=CV.width;OC.height=CV.height;OX2=OC.getContext('2d')}return OX2}
 // draw fn() with the current transform, tinted toward white by w (0..1), at alpha a
 function tinted(fn,w,a=1){if(w<=0.001&&a>=.999){fn();return}
  const m=c.getTransform(),main=c,o=offCtx();o.setTransform(1,0,0,1,0,0);o.clearRect(0,0,OC.width,OC.height);o.setTransform(m);
  c=o;try{fn()}finally{c=main}
  o.setTransform(1,0,0,1,0,0);if(w>0){o.globalCompositeOperation='source-atop';o.fillStyle=`rgba(246,249,255,${w})`;o.fillRect(0,0,OC.width,OC.height);o.globalCompositeOperation='source-over'}
  c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha*=a;c.drawImage(OC,0,0);c.restore()}
 // ---- stage pieces (world space) ----
 const OSS=1.08;
 function ossChest(t){const sq=1-.1*win(t,1.2,3.4);return [OX+6*OSS,GY-252*OSS*sq]}
 function drawOssian1(t){const k1=win(t,0,1.2),k2=win(t,1.2,3.4);const sq=1-.1*k2;
  const trem=t>5?Math.sin(t*41)*(1+3*win(t,8,44))*.6:0;
  c.save();c.translate(OX+eo(k1)*36+trem,GY);c.rotate((Math.sin(k1*Math.PI)*.12-k2*.07));c.scale(-OSS,OSS*sq);
  const fl=t>6&&(Math.sin(t*(4+t*.35))>.2||t>38);
  npcOssian(t<3.4?{shout:1,brow:-3}:t>41?{shout:1,silk2:1}:{silk2:fl?1:0,brow:-2});c.restore()}
 function drawHollow(t){const k=win(t,45,48.6),s=lerp(.6,.84,eb(k));const sway=Math.sin(t*1.3)*.015;
  c.save();c.translate(OX-20,GY+8);c.rotate(sway);c.scale(-s,s);npcOssianHollow({pose:t>62.2&&t<66.6?'encore':'idle'});c.restore()}
 function drawSeat(t,a){if(a<=0)return;const x=430,y=GY-20;c.save();c.globalAlpha=a;
  // spotlight
  const g=c.createLinearGradient(x,0,x,y+30);g.addColorStop(0,'rgba(255,236,200,0)');g.addColorStop(1,'rgba(255,236,200,.28)');c.fillStyle=g;c.beginPath();c.moveTo(x-30,0);c.lineTo(x+30,0);c.lineTo(x+120,y+30);c.lineTo(x-120,y+30);c.closePath();c.fill();
  c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(x,y+26,110,16,0,0,7);c.fill();
  // velvet theatre seat
  Fi(RR(x-58,y-150,116,120,18),'#5a1420',3.4);hatch(RR(x-58,y-150,116,120,18),[x-58,y-150,116,120],{a:.25,side:1});
  Fi(RR(x-70,y-40,140,34,10),'#6e1a28',3.4);Fi(RR(x-78,y-70,18,70,6),'#2a1a14',3);Fi(RR(x+60,y-70,18,70,6),'#2a1a14',3);
  Fi(RR(x-50,y-6,12,36,3),'#2a1a14',2.6);Fi(RR(x+38,y-6,12,36,3),'#2a1a14',2.6);
  // brass plate "A 13"
  Fi(RR(x-24,y-142,48,22,4),'#d8b048',2.4);c.fillStyle=INK;c.font=`bold 15px ${FONT}`;c.textAlign='center';c.fillText('A · 13',x,y-126);
  // the red scarf draped over the back
  const sc=new Path2D();sc.moveTo(x-50,y-112);sc.bezierCurveTo(x-10,y-96,x+20,y-120,x+56,y-104);sc.lineTo(x+52,y-86);sc.bezierCurveTo(x+20,y-100,x-10,y-78,x-46,y-92);sc.closePath();Fi(sc,'#c8243a',3);
  Fi(PL([[x+36,y-96],[x+52,y-94],[x+46,y-30],[x+30,y-34]]),'#c8243a',3);c.strokeStyle='#8c1a2c';c.lineWidth=2;[x+34,x+40,x+46].forEach(q=>{c.beginPath();c.moveTo(q,y-34);c.lineTo(q-2,y-22);c.stroke()});
  c.restore()}
 function drawTeam(t,a){if(a<=0)return;c.save();c.globalAlpha=a;
  [[300,.5,battleWM,{}],[170,.54,battlePS,{}],[440,.56,battleBD,{feet:1}]].forEach(([x,s,f,p],i)=>{c.save();c.translate(x,GY+30);c.scale(s,s);
   c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(0,4,110,18,0,0,7);c.fill();f(p);c.restore()});c.restore()}
 function drawLights(t){if(t<4)return;const [cx,cy]=t<45?ossChest(t):[OX-40,GY-420];
  for(let i=0;i<70;i++){const b=4+i*.55;if(t<b)continue;const age=t-b;const x0=80+hsh(i)*1120,y0=GY+150;
   const col=['255,200,120','200,140,255','150,240,200','255,150,170','160,210,255','230,230,160'][i%6];
   let x=x0+Math.sin(age*1.7+i)*18,y=y0-age*70;
   // swirl toward the Silk from t=14, swallowed completely by 44.5
   const pull=cl((t-Math.max(b,14))/(14+hsh(i+9)*10))*win(t,12,20);const ang=age*1.4+i,rad=lerp(260,30,win(t,30,44.4))*(.6+hsh(i+3)*.6);
   const sx=cx+Math.cos(ang)*rad*1.5,sy=cy+Math.sin(ang)*rad*.6;x=lerp(x,sx,pull);y=lerp(y,sy,pull);
   let al=cl(age/.6)*(1-win(t,44.3,44.6));if(t>=44.6)al=0;if(y<-40)continue;
   glowAt2(x,y,22,col,.55*al);c.fillStyle=`rgba(255,255,255,${.85*al})`;c.beginPath();c.arc(x,y,3.2,0,7);c.fill()}}
 function drawTickets(t){if(t<5||t>45)return;const [cx,cy]=ossChest(t);const TX=['SOLD','LOT','No.17','ADMIT ONE','No.612','SOLD','PAID','No.4'];
  for(let i=0;i<30;i++){const b=5+i*1.2;if(t<b)continue;const age=t-b;if(age>9)continue;const a=-2.6+hsh(i)*2.4,v=260+hsh(i+5)*240;
   const x=cx+Math.cos(a)*v*age*.55+Math.sin(age*2+i)*30,y=cy+Math.sin(a)*v*age*.45+age*age*38;
   ohTicket(x,y,age*(2+hsh(i)*3)*(i%2?1:-1),TX[i%TX.length],1.5);}}
 function silkEnds(t){const [cx,cy]=ossChest(t);const n=Math.round(lerp(2,10,win(t,8,41)));const out=[];
  for(let i=0;i<n;i++){const a=hsh(i+20)*Math.PI*2,L=lerp(90,340,win(t,8+i*1.4,14+i*1.8))*(1-.85*win(t,41.5,44.4));
   out.push([cx+Math.cos(a+Math.sin(t*1.6+i)*.25)*L*1.25,cy+Math.sin(a+Math.cos(t*1.3+i)*.25)*L*.8])}return out}
 function drawSilk(t){if(t<7.5||t>44.6)return;const [cx,cy]=ossChest(t);ohSilk(cx,cy,silkEnds(t),.6+.4*win(t,30,44));
  if(t>41.2){// cocoon: threads wind around him
   const k=win(t,41.2,44.4);c.save();c.strokeStyle=`rgba(246,249,255,${.4+.5*k})`;c.lineWidth=2.2;c.shadowColor='#e8f0ff';c.shadowBlur=14;
   const turns=Math.round(4+18*k);for(let i=0;i<turns;i++){const y=GY-30-i*(400/22);c.beginPath();c.ellipse(OX+30,y,70+Math.sin(i)*12,14,Math.sin(t*3+i)*.15,0,7);c.stroke()}c.restore()}}
 function drawStrangers(t,front){if(t<14.2||t>45)return;const a0=win(t,14.2,16)*(1-win(t,43.6,44.5));const N=9;
  const li=t>=15&&t<18.8?0:t>=18.8&&t<22.6?3:t>=22.6&&t<26.6?6:-1;
  for(let i=0;i<N;i++){const an=t*.45+i*Math.PI*2/N,dep=Math.sin(an);if((dep>0)!==front)continue;
   const tight=lerp(1,.45,win(t,36,44.4));const x=OX+40+Math.cos(an)*360*tight,y=GY-40+dep*60*tight-Math.sin(t*2+i)*8;const s=1.4+dep*.35;
   const hi=i===li;const al=a0*(hi?1:.35+.25*(dep+1)/2);if(hi)glowAt2(x,y-60*s,90,'190,215,255',.45*a0);
   ohStranger(x,y,s*(hi?1.15:1),Math.sin(t+i)*.08,al)}}
 // ---- background (screen space): a tight crop of the stage + curtains only. The jar rows of 13_vault_theatre
 // start at y≈426 of the 1280x720 background, so the crop never goes below BGMAXY. Light parallax with the camera.
 const BGMAXY=392,BGZ=1.85;
 function drawBG(C,sx,sy){const img=bgCanvas(BG),k=img.width/1280;const z=BGZ*(1+(C.z-1)*.45),sw=1280/z,sh=720/z;
  const cx=cl(640+(C.x-640)*.35,sw/2,1280-sw/2),y0=Math.max(0,BGMAXY-sh);
  c.save();c.translate(sx*.6,sy*.6);c.drawImage(img,(cx-sw/2)*k,y0*k,sw*k,sh*k,-24,-14,1328,748);c.restore();
  // heavy vignette so the cropped edges melt into black
  const v=c.createRadialGradient(640,330,200,640,360,760);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(.7,'rgba(0,0,0,.35)');v.addColorStop(1,'rgba(0,0,0,.85)');c.fillStyle=v;c.fillRect(0,0,1280,720);
  const fl=c.createLinearGradient(0,560,0,720);fl.addColorStop(0,'rgba(5,3,4,0)');fl.addColorStop(1,'rgba(5,3,4,.75)');c.fillStyle=fl;c.fillRect(0,560,1280,160)}
 // ---- overlays (screen space) ----
 function bars(t){const h=Math.round(72*eo(win(t,0,.8))*(1-win(t,END-1.2,END)*0));c.fillStyle='#050304';c.fillRect(0,0,1280,h);c.fillRect(0,720-h,1280,h)}
 function wrap(txt,max){const ws=txt.split(' '),out=[];let cur='';ws.forEach(w=>{const t2=cur?cur+' '+w:w;if(c.measureText(t2).width>max&&cur){out.push(cur);cur=w}else cur=t2});if(cur)out.push(cur);return out}
 function portrait(t,L){if(!L||!L[4])return;const k=eo(win(t,L[0],L[0]+.35)),out=win(t,L[1]-.3,L[1]);const right=L[2]==='os';
  const img=vnPortrait(L[4]);const w=560*.8,h=760*.8;const x=right?lerp(1280,1280-w+10,k)+out*80:lerp(-w,-10,k)-out*80;
  c.save();c.globalAlpha=k*(1-out);const g=c.createLinearGradient(right?1280:0,0,right?1280-560:560,0);g.addColorStop(0,'rgba(5,3,4,.75)');g.addColorStop(1,'rgba(5,3,4,0)');c.fillStyle=g;c.fillRect(right?720:0,0,560,720);
  c.drawImage(img,x,96,w,h);c.restore()}
 function subtitle(t,S){const L=S.line;if(!L)return;const sp=SPK[L[2]];const fade=Math.min(win(t,L[0],L[0]+.2),1-win(t,L[1]-.15,L[1]));if(fade<=0)return;
  const n=S.full?L[3].length:Math.min(L[3].length,Math.floor((t-L[0])*42));
  if(n>S.typed){S.typed=n;if(typeof sfxType==='function'&&L[2]!=='str')sfxType(L[2]==='lot'?'os':L[2])}
  c.save();c.globalAlpha=fade;c.fillStyle='rgba(8,5,5,.84)';c.beginPath();c.roundRect(130,566,1020,142,14);c.fill();c.strokeStyle='rgba(200,150,58,.65)';c.lineWidth=2;c.beginPath();c.moveTo(150,567);c.lineTo(1130,567);c.stroke();
  c.textAlign='left';c.fillStyle=sp[1];c.font=`700 25px ${FONT}`;c.fillText(sp[0].toUpperCase(),160,600);
  const it=L[2]==='str';c.font=`${it?'italic ':''}${L[2]==='lot'?700:400} 30px ${FONT}`;const lines=wrap(L[3],960);let left=n;
  lines.forEach((ln,i)=>{const s=ln.slice(0,Math.max(0,left));left-=ln.length+1;const y=642+i*38;
   if(L[2]==='lot'&&!RM){c.fillStyle='rgba(120,16,30,.8)';c.fillText(s,162+Math.sin(t*37)*2,y+1);c.fillStyle='rgba(160,210,255,.6)';c.fillText(s,158-Math.sin(t*29)*2,y-1)}
   c.fillStyle=it?'#dfe8ff':'#f4ead6';c.fillText(s,160,y)});
  if(n>=L[3].length){c.fillStyle='rgba(244,234,214,'+(.45+.35*Math.sin(t*5))+')';c.beginPath();const bx=1118,by=690;c.moveTo(bx-9,by-8);c.lineTo(bx+9,by-8);c.lineTo(bx,by+2);c.closePath();c.fill()}
  c.restore()}
 function titleCard(t){if(t<66.8)return;const k=win(t,66.8,67.8),o=1-win(t,71.4,72.6);c.save();c.globalAlpha=k*o;c.fillStyle='rgba(6,4,8,.78)';c.fillRect(0,0,1280,720);
  c.textAlign='center';c.fillStyle='#c8963a';c.font=`600 24px ${FONT}`;c.fillText('THE KEEPSAKE BROKER · PHASE 2',640,268);
  const sx=lerp(1.18,1,eo(k));c.save();c.translate(640,350);c.scale(sx,sx);c.shadowColor='#e8f0ff';c.shadowBlur=24;c.fillStyle='#f6f9ff';c.font=`700 72px ${FONT}`;c.fillText('Ossian · The Unclaimed Lot',0,0);c.restore();
  c.strokeStyle='rgba(200,150,58,.8)';c.lineWidth=2;c.beginPath();c.moveTo(380,386);c.lineTo(900,386);c.stroke();
  c.fillStyle='#d8c8b0';c.font=`italic 400 26px ${FONT}`;c.fillText('Unconscious Hollow. Six hundred and twelve days, none of them his.',640,428);c.restore()}
 function skipBtn(){c.save();c.fillStyle='rgba(20,10,8,.7)';c.strokeStyle='rgba(200,150,58,.8)';c.lineWidth=2;c.beginPath();c.roundRect(1130,12,132,52,10);c.fill();c.stroke();
  c.fillStyle='#f4ead6';c.font=`700 24px ${FONT}`;c.textAlign='center';c.fillText('SKIP ▸▸',1196,46);c.restore()}
 // ---- one frame ----
 function frame(S){const t=S.t;c=MC;c.setTransform(R,0,0,R,0,0);c.fillStyle='#050304';c.fillRect(0,0,1280,720);
  const C=cam(t),sh=shake(t),sx=sh?(hsh(Math.floor(t*30))-.5)*2*sh:0,sy=sh?(hsh(Math.floor(t*30)+7)-.5)*2*sh:0;
  drawBG(C,sx,sy);
  c.save();c.translate(640+sx,360+sy);c.scale(C.z,C.z);c.translate(-C.x,-C.y);
  // mood: darker as the Silk takes over, cold blue tint
  const dk=.25+.35*win(t,6,20)+.15*win(t,30,44)-.25*win(t,47,52);c.fillStyle=`rgba(6,6,16,${cl(dk,0,.8)})`;c.fillRect(-100,-100,1480,920);
  glowAt2(OX,GY-300,520,'190,210,255',.12+.18*win(t,8,44));
  drawSeat(t,win(t,31.6,32.4)*(1-win(t,36.4,37.4)));
  drawStrangers(t,false);
  if(t<45){const w=win(t,42.6,44.4);tinted(()=>drawOssian1(t),w)}
  else{const w=1-win(t,45.4,48.6);tinted(()=>drawHollow(t),w)}
  // mist around his feet
  c.fillStyle=`rgba(200,210,235,${.18+.2*win(t,8,44)})`;[[-200,0,120,24],[-60,10,160,28],[120,6,140,22],[260,0,90,18]].forEach(([x,y,rx,ry],i)=>{c.beginPath();c.ellipse(OX+x+Math.sin(t*.7+i)*14,GY+y,rx,ry,0,0,7);c.fill()});
  drawSilk(t);drawStrangers(t,true);drawTickets(t);drawLights(t);
  drawTeam(t,t<14.2?1:t>45.5?win(t,46,48):1-win(t,14.2,15.4));
  if(t>=44.4&&t<47.4){const [bx,by]=t<45?ossChest(t):[OX-20,GY-380];ohBurst(bx,by,900*eo(win(t,44.4,45.6)),1-win(t,45.6,47.4))}
  c.restore();
  // screen-space FX
  if(t>=44.4&&t<48){c.fillStyle=`rgba(246,249,255,${t<45?win(t,44.4,44.7):1-win(t,45.2,48)})`;c.fillRect(0,0,1280,720)}
  {const v=c.createRadialGradient(640,360,260,640,360,780);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.6)');c.fillStyle=v;c.fillRect(0,0,1280,720)}
  portrait(t,S.line);titleCard(t);bars(t);subtitle(t,S);
  if(t<.6||t>END-1.2){c.fillStyle=`rgba(5,3,4,${t<.6?1-t/.6:win(t,END-1.2,END)})`;c.fillRect(0,0,1280,720)}
  if(t<END-1.2)skipBtn();
  if(t<12&&!S.tapped){c.save();c.fillStyle='rgba(244,234,214,.55)';c.font=`18px ${FONT}`;c.textAlign='left';c.fillText('Tap to continue',24,46);c.restore()}}
 function lineAt(t){return LINES.find(L=>t>=L[0]&&t<L[1])||null}
 function makeCanvas(){const g=document.getElementById('game');R=Math.min(2,window.devicePixelRatio||1);
  CV=document.createElement('canvas');CV.id='cutscene';CV.width=Math.round(1280*R);CV.height=Math.round(720*R);
  CV.style.cssText='position:fixed;z-index:7;touch-action:none;display:block;background:#050304';
  const fit=()=>{const r=(g||document.body).getBoundingClientRect();const w=g?r.width:innerWidth,h=g?r.height:innerHeight;
   Object.assign(CV.style,{left:(g?r.left:0)+'px',top:(g?r.top:0)+'px',width:w+'px',height:h+'px'})};
  fit();document.body.appendChild(CV);MC=CV.getContext('2d');return fit}
 // ---- sound (sfx.js, synthesised). Music is muted for the whole cutscene (window.CUT_MUTE, read by bgmTick) ----
 // [time, cue]: thread snaps while the Silk tears loose, shimmer as the cocoon winds (41.2-44.4), crystal burst on the flash
 const CUES=[[7.6,'snap'],[9.4,'snap'],[10.8,'snap'],[12.3,'snap'],[13.7,'snap'],[16.6,'snap'],[19.6,'snap'],[23.0,'snap'],[27.2,'snap'],[30.8,'snap'],
  [34.2,'snap'],[37.8,'snap'],[39.6,'snap'],[40.5,'snap'],[41.2,'shimmer'],[44.4,'crystal']];
 function cue(G,k){try{if(typeof sfxGroup!=='function'||!G||!G.x)return;if(k==='snap')sfxSnap(G);else if(k==='shimmer')sfxShimmer(G,3.2);else if(k==='crystal')sfxCrystal(G)}catch(e){}}
 function play(onDone){const fit=makeCanvas();addEventListener('resize',fit);window.CUT_MUTE=1;const G=typeof sfxGroup==='function'?sfxGroup(.85):null;let lastT=0;
  const S={t:0,line:null,typed:0,full:0,tapped:0,done:0};let last=performance.now(),raf=0;
  function finish(){if(S.done)return;S.done=1;cancelAnimationFrame(raf);removeEventListener('resize',fit);window.removeEventListener('keydown',onKey,true);window.__CSSTATE=null;window.__CSSEEK=null;
   if(G)G.fade(.3);CV.remove();CV=null;MC=null;window.CUT_MUTE=0;if(onDone)onDone()}
  function advance(){S.tapped=1;const t=S.t;if(S.line&&!S.full&&S.typed<S.line[3].length){S.full=1;return}
   if(LOCKS.some(([a,b])=>t>=a&&t<b))return;
   const nx=[...LINES.map(L=>L[0]),...STOPS].filter(v=>v>t+.05).sort((a,b)=>a-b)[0];if(nx==null||nx>=END){finish();return}S.t=nx}
  function onTap(e){e.stopPropagation();e.preventDefault();const r=CV.getBoundingClientRect();const x=(e.clientX-r.left)*1280/r.width,y=(e.clientY-r.top)*720/r.height;
   if(x>1120&&y<76){finish();return}advance()}
  function onKey(e){if(e.key==='Escape'){e.preventDefault();e.stopPropagation();finish()}else if(e.key===' '||e.key==='Enter'){e.preventDefault();e.stopPropagation();advance()}}
  CV.addEventListener('pointerup',onTap);['pointerdown','pointermove','click','wheel'].forEach(ev=>CV.addEventListener(ev,e=>e.stopPropagation()));window.addEventListener('keydown',onKey,true);
  window.__CSSTATE=()=>({t:+S.t.toFixed(2),line:S.line?S.line[3]:null,done:S.done});
  window.__CSSEEK=v=>{S.t=v};
  function step(now){if(S.done)return;S.t+=Math.min(.1,(now-last)/1000);last=now;
   for(const [at,k] of CUES)if(lastT<at&&S.t>=at&&S.t-at<.3)cue(G,k);lastT=S.t;   // cues jumped over by a tap stay silent
   const L=lineAt(S.t);if(L!==S.line){S.line=L;S.typed=0;S.full=0}
   if(S.t>=END){finish();return}const pc=c;try{frame(S)}finally{c=pc}raf=requestAnimationFrame(step)}
  raf=requestAnimationFrame(step)}
 return {play,LINES,END};
})();
function playOssianCutscene(onDone){CSO.play(onDone)}
