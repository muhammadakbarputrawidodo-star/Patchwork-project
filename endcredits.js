// ===== END CREDITS · reusable per chapter =====
// playEndCredits(cfg, onDone) takes over the screen with its own overlay canvas (1280x720 coordinates, same
// Oswald font as the game), plays the chapter song, slowly zooms out of the chapter painting, shows timed lyric
// subtitles and a credits column on the right. The credits column ends early (it fades out after the end card);
// the zoom-out and the song keep going to the end, then everything fades to black and onDone() runs.
// SKIP (top left) shows from cfg.skipAfter for 10 s, then again for 4 s after any tap. Esc also skips.
// One config object per chapter: see CREDITS_CH1 below and docs/designs/end_credits.md.
// In the game: build_g3.py loads it after cutscene_ossian.js; g3_story.js calls it after Stage 11 (creditsGate).
// Standalone preview: tools/build_endcredits_preview.py.
// Test hooks while running: window.__EC.seek(t), .freeze(true|false), .state(), .skip().
const ENDCRED=(function(){
 const FONT="'Oswald','Arial Narrow',sans-serif",W=1280,H=720;
 const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k,win=(t,a,b)=>cl((t-a)/(b-a));
 const eio=k=>-(Math.cos(Math.PI*k)-1)/2,eo=k=>1-(1-k)**3;
 const hsh=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
 const RM=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 // Book Cool logo (branding/book_cool_mark_white.svg + the word mark), recoloured warm gold for the credits
 const GOLD='#F3DDB2';
 const MARK=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512"><g transform="translate(256 256) scale(1.16) translate(-231 -238)"><path d="M248 408 C206 382 150 372 84 378 L84 226 C150 218 206 228 248 256 Z" fill="${GOLD}"/><path d="M264 408 C306 382 362 372 428 378 L428 322 C372 318 312 330 264 356 Z" fill="${GOLD}"/><path d="M264 334 C310 274 370 246 434 244 L428 296 C370 296 312 310 264 334 Z" fill="${GOLD}"/><path d="M264 314 C290 228 342 172 410 150 L420 200 C354 216 300 258 264 314 Z" fill="${GOLD}"/><g fill="none" stroke="${GOLD}" stroke-width="18" stroke-linecap="round"><path d="M36 186 C110 186 170 176 222 142"/><path d="M112 124 C168 120 210 104 244 76"/></g></g></svg>`;
 const WORD=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="370 90 1268 160" width="1268" height="160"><g transform="translate(380 100.0)"><clipPath id="cap"><rect x="-10" y="0" width="1258" height="140"/></clipPath><g clip-path="url(#cap)" fill="none" stroke="${GOLD}" stroke-width="24" stroke-linejoin="miter" stroke-linecap="butt"><path d="M12.0 0 V140 M0 12.0 H58 A28.5 28.5 0 0 1 58 70 H12.0 M0 128.0 H64 A28.5 28.5 0 0 0 64 70 H12.0 M146.0 70 A58.0 58.0 0 1 1 262.0 70 A58.0 58.0 0 1 1 146.0 70 M314.0 70 A58.0 58.0 0 1 1 430.0 70 A58.0 58.0 0 1 1 314.0 70 M482.0 0 V140 M582 -20 L488.0 92 M518 52 L590 160 M769.1 31.2 A58.0 58.0 0 1 0 769.1 108.8 M822.0 70 A58.0 58.0 0 1 1 938.0 70 A58.0 58.0 0 1 1 822.0 70 M990.0 70 A58.0 58.0 0 1 1 1106.0 70 A58.0 58.0 0 1 1 990.0 70 M1158.0 0 V128.0 H1238"/></g></g></svg>`;
 const img=src=>{const i=new Image();i.decoding='async';i.src=src;return i};
 const svg=s=>img('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s));
 // colours (warm gold on a dark panel, soft shadow)
 const COL={name:'#f6e4bf',role:'#d49a4e',head:'#ecc47e',line:'rgba(236,196,126,.55)',sub:'#f4b257',panel:'12,10,16'};
 const PX0=930,PCX=1110,PMAXW=300;           // panel left edge, column centre, max text width

 let CV=null,c=null,R=1;
 function makeCanvas(){R=Math.min(2,Math.max(1,window.devicePixelRatio||1));
  CV=document.createElement('canvas');CV.id='endcredits';CV.width=Math.round(W*R);CV.height=Math.round(H*R);
  CV.style.cssText='position:fixed;z-index:8;touch-action:none;display:block;background:#000';
  const fit=()=>{const g=document.getElementById('game');const r=g?g.getBoundingClientRect():{left:0,top:0,width:innerWidth,height:innerHeight};
   const s=Math.min(r.width/W,r.height/H),w=W*s,h=H*s;
   Object.assign(CV.style,{left:(r.left+(r.width-w)/2)+'px',top:(r.top+(r.height-h)/2)+'px',width:w+'px',height:h+'px'})};
  fit();document.body.appendChild(CV);c=CV.getContext('2d');return fit}

 // ---- camera: starts framed on cfg.cam.box, eases out to the whole painting (cover) by cfg.cam.t1 ----
 function camAt(cfg,t){const A=cfg.art.w,B=cfg.art.h,C=cfg.cam,bx=(C.box[0]+C.box[2])/2,by=(C.box[1]+C.box[3])/2;
  const s0=C.fill/(C.box[3]-C.box[1]),s1=Math.max(W/A,H/B);
  const u=RM?1:eio(win(t,C.t0,C.t1));
  const s=Math.exp(lerp(Math.log(s0),Math.log(s1),u));
  const ex=W/2+(bx-A/2)*s1,ey=H/2+(by-B/2)*s1;                 // where the box centre sits at the end
  const px=lerp(C.at[0],ex,u),py=lerp(C.at[1],ey,u);           // ...and where it sits now (keeps them steady)
  const hw=W/2/s,hh=H/2/s;
  return {s,cx:cl(bx+(W/2-px)/s,hw,A-hw),cy:cl(by+(H/2-py)/s,hh,B-hh)}}
 function drawArt(S,t){const cfg=S.cfg;if(!S.art.complete||!S.art.naturalWidth){c.fillStyle='#0b0a12';c.fillRect(0,0,W,H);return}
  const k=S.art.naturalWidth/cfg.art.w,C=camAt(cfg,t),sw=W/C.s,sh=H/C.s;
  c.imageSmoothingQuality='high';
  c.drawImage(S.art,(C.cx-sw/2)*k,(C.cy-sh/2)*k,sw*k,sh*k,0,0,W,H)}

 // ---- soft rain (screen space, very light: the painting already has rain) ----
 const DROPS=Array.from({length:90},(_,i)=>({x:hsh(i)*1400-60,y:hsh(i+99)*800,l:18+hsh(i+7)*34,v:620+hsh(i+3)*520,a:.06+hsh(i+5)*.13,w:hsh(i+11)<.2?1.6:1}));
 function drawRain(t,a){if(RM||a<=0)return;c.save();c.lineCap='round';
  for(const d of DROPS){const y=((d.y+d.v*t)%(H+80))-40,x=d.x+y*.05;c.strokeStyle=`rgba(220,214,240,${d.a*a})`;c.lineWidth=d.w;
   c.beginPath();c.moveTo(x,y);c.lineTo(x+d.l*.05,y+d.l);c.stroke()}
  c.restore()}
 function vignette(){const v=c.createRadialGradient(560,380,300,640,360,860);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(6,4,12,.55)');c.fillStyle=v;c.fillRect(0,0,W,H)}

 // ---- text helpers ----
 function font(px,wt,it){c.font=`${it?'italic ':''}${wt} ${px}px ${FONT}`}
 function fitText(txt,x,y,px,wt,col,maxw,it,sp){font(px,wt,it);if('letterSpacing' in c)c.letterSpacing=(sp||0)+'px';
  let w=c.measureText(txt).width;if(w>maxw){px=Math.max(14,Math.floor(px*maxw/w));font(px,wt,it)}
  c.fillStyle=col;c.fillText(txt,x,y);if('letterSpacing' in c)c.letterSpacing='0px'}
 function ornament(x,y,w,a){c.save();c.globalAlpha*=a;c.strokeStyle=COL.line;c.lineWidth=1.2;
  c.beginPath();c.moveTo(x-w/2,y);c.lineTo(x-9,y);c.moveTo(x+9,y);c.lineTo(x+w/2,y);c.stroke();
  c.fillStyle=COL.head;c.beginPath();c.moveTo(x,y-5);c.lineTo(x+5,y);c.lineTo(x,y+5);c.lineTo(x-5,y);c.closePath();c.fill();
  [-1,1].forEach(s=>{c.beginPath();c.arc(x+s*(w/2),y,2,0,7);c.fill()});c.restore()}
 // height of one credit item
 function itemH(it){return {h:56,n:it.r?74:54,c:it.r?60:46,q:40,s:34,big:58,orn:28,gap:it.v||20}[it.k]||40}
 function drawItem(it,y,a,dy){if(a<=0)return;c.save();c.globalAlpha*=a;c.translate(0,dy);c.textAlign='center';c.textBaseline='alphabetic';
  c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=8;c.shadowOffsetY=2;
  if(it.k==='h'){fitText(it.x,PCX,y+28,24,600,COL.head,PMAXW,0,1.5);c.shadowBlur=0;ornament(PCX,y+42,290,1)}
  else if(it.k==='n'){fitText(it.x,PCX,y+38,38,700,COL.name,PMAXW);if(it.r)fitText(it.r,PCX,y+62,17,600,COL.role,PMAXW,0,1.2)}
  else if(it.k==='c'){fitText(it.x,PCX,y+32,31,700,COL.name,PMAXW);if(it.r)fitText(it.r,PCX,y+53,16,400,COL.role,PMAXW,1)}
  else if(it.k==='q'){fitText(it.x,PCX,y+28,25,400,COL.name,PMAXW,1)}
  else if(it.k==='s'){fitText(it.x,PCX,y+24,19,400,COL.role,PMAXW,0,.5)}
  else if(it.k==='big'){fitText(it.x,PCX,y+44,42,700,COL.name,PMAXW,0,1)}
  else if(it.k==='orn'){c.shadowBlur=0;ornament(PCX,y+14,220,1)}
  c.restore()}
 // ---- credits column ----
 function pageTimes(cfg){const K=cfg.credits;let t=K.start;return K.pages.map(p=>{const a=t;t+=p.d||K.pageDur;return [a,t]})}
 function drawPanel(S,t){const K=S.cfg.credits,pa=win(t,K.panelIn[0],K.panelIn[1])*(1-win(t,K.panelOut[0],K.panelOut[1]));S.panelA=pa;if(pa<=0)return;
  c.save();c.globalAlpha=pa;
  const g=c.createLinearGradient(PX0-90,0,W,0);g.addColorStop(0,`rgba(${COL.panel},0)`);g.addColorStop(.3,`rgba(${COL.panel},.78)`);g.addColorStop(1,`rgba(${COL.panel},.9)`);
  c.fillStyle=g;c.fillRect(PX0-90,0,W-PX0+90,H);
  // logo
  const la=win(t,K.logoIn[0],K.logoIn[1]);
  if(la>0&&S.mark.complete&&S.word.complete){c.save();c.globalAlpha*=la;c.shadowColor='rgba(255,196,110,.55)';c.shadowBlur=22;
   c.drawImage(S.mark,PCX-62,34,124,124);c.shadowBlur=12;const ww=236,wh=ww*160/1268;c.drawImage(S.word,PCX-ww/2,166,ww,wh);c.restore()}
  // pages
  const T=S.pt,n=K.pages.length;
  for(let i=0;i<n;i++){const [a,b]=T[i];if(t<a||t>b+1.2&&i<n-1)continue;const P=K.pages[i],last=i===n-1;
   const its=P.items,hs=its.map(itemH),tot=hs.reduce((x,y)=>x+y,0);
   let y=P.center?Math.round(260+(H-60-260-tot)/2):K.top;
   const out=last?0:win(t,b-1.0,b);
   its.forEach((it,j)=>{const ai=eo(win(t,a+j*.22,a+j*.22+1.1));drawItem(it,y,ai*(1-out),(1-ai)*14);y+=hs[j]})}
  c.restore()}
 // ---- subtitles: bottom centre of the visible art (moves to screen centre once the panel is gone) ----
 function wrap(txt,maxw){const ws=txt.split(' '),L=[];let cur='';for(const w of ws){const s=cur?cur+' '+w:w;if(c.measureText(s).width>maxw&&cur){L.push(cur);cur=w}else cur=s}if(cur)L.push(cur);return L}
 function drawSub(S,t){const L=S.cfg.lyrics.find(q=>t>=q[0]&&t<q[1]);if(!L)return;
  const a=Math.min(win(t,L[0],L[0]+.3),1-win(t,L[1]-.35,L[1]));if(a<=0)return;
  const cx=lerp(640,(PX0-60)/2+10,S.panelA),mw=lerp(1100,780,S.panelA);
  c.save();c.globalAlpha=a;
  const bg=c.createLinearGradient(0,H-150,0,H);bg.addColorStop(0,'rgba(6,4,12,0)');bg.addColorStop(1,'rgba(6,4,12,.5)');c.fillStyle=bg;c.fillRect(0,H-150,W,150);
  font(30,400);c.textAlign='center';c.textBaseline='alphabetic';
  const ls=wrap(L[2],mw);c.shadowColor='rgba(0,0,0,.85)';c.shadowBlur=10;c.shadowOffsetY=2;c.fillStyle=COL.sub;
  c.lineJoin='round';c.lineWidth=4;c.strokeStyle='rgba(10,6,14,.7)';
  ls.forEach((s,i)=>{const y=H-34-(ls.length-1-i)*40;c.strokeText(s,cx,y);c.fillText(s,cx,y)});c.restore()}
 function drawSkip(S,t){const sa=S.cfg.skipAfter,now=performance.now()/1000;
  const a=Math.max(win(t,sa,sa+1)*(1-win(t,sa+10,sa+11)),t>=sa?1-win(now,S.tapAt+4,S.tapAt+5):0)*(1-win(t,S.end-6,S.end-5));S.skipOn=a>.5;if(a<=0)return;
  c.save();c.globalAlpha=a*.85;c.fillStyle='rgba(8,6,12,.55)';c.strokeStyle='rgba(244,226,190,.45)';c.lineWidth=1.5;
  c.beginPath();if(c.roundRect)c.roundRect(14,12,124,50,10);else c.rect(14,12,124,50);c.fill();c.stroke();
  c.fillStyle='#f4e2be';font(21,600);c.textAlign='center';c.textBaseline='middle';c.fillText('SKIP ▸▸',76,38);c.restore()}

 function frame(S){const t=S.t,cfg=S.cfg;
  c.setTransform(R,0,0,R,0,0);c.clearRect(0,0,W,H);
  drawArt(S,t);drawRain(t,cfg.rain);vignette();
  drawPanel(S,t);drawSub(S,t);drawSkip(S,t);
  const fin=win(t,0,cfg.fadeIn),fo=win(t,cfg.fadeOut[0],cfg.fadeOut[1]),sk=S.skipT?win(performance.now()/1000,S.skipT,S.skipT+.9):0;
  const blk=Math.max(1-fin,fo,sk);if(blk>0){c.fillStyle=`rgba(0,0,0,${blk})`;c.fillRect(0,0,W,H)}
  if(S.waiting){c.fillStyle='rgba(0,0,0,.55)';c.fillRect(0,0,W,H);c.fillStyle='#f4e2be';font(40,700);c.textAlign='center';c.textBaseline='middle';c.fillText('TAP TO PLAY',W/2,H/2)}}

 function play(cfg,onDone){
  const fit=makeCanvas();addEventListener('resize',fit);window.CUT_MUTE=1;
  const S={cfg,t:0,end:cfg.fadeOut[1],panelA:0,skipOn:false,skipT:0,tapAt:-99,done:0,frozen:false,waiting:false,
   art:img(cfg.art.src),mark:svg(MARK),word:svg(WORD),pt:pageTimes(cfg)};
  // song: first source the browser can play
  const au=new Audio();au.preload='auto';au.volume=cfg.volume==null?1:cfg.volume;
  const src=[].concat(cfg.song||[]).find(s=>{const ty=/\.m4a($|\?)|^data:audio\/mp4/.test(s)?'audio/mp4':'audio/mpeg';return !s||au.canPlayType(ty)!==''})||[].concat(cfg.song||[])[0];
  let audioOK=!!src;if(src)au.src=src;au.onerror=()=>{audioOK=false};
  function start(){if(!audioOK)return;const p=au.play();if(p&&p.catch)p.then(()=>{S.waiting=false},()=>{S.waiting=true})}
  start();
  let last=performance.now(),raf=0;
  function finish(){if(S.done)return;S.done=1;cancelAnimationFrame(raf);removeEventListener('resize',fit);removeEventListener('keydown',onKey,true);
   try{au.pause();au.removeAttribute('src');au.load()}catch(e){}
   CV.remove();CV=null;c=null;window.CUT_MUTE=0;window.__EC=null;if(onDone)onDone()}
  function skip(){if(S.skipT)return;S.skipT=performance.now()/1000;const v0=au.volume;
   const iv=setInterval(()=>{const k=win(performance.now()/1000,S.skipT,S.skipT+.9);try{au.volume=v0*(1-k)}catch(e){}if(k>=1){clearInterval(iv);finish()}},50)}
  function onTap(e){e.stopPropagation();e.preventDefault();const r=CV.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
   if(S.waiting){start();return}
   if(S.skipOn&&x<160&&y<84)skip();else S.tapAt=performance.now()/1000}
  function onKey(e){e.stopPropagation();if(e.key==='Escape'){e.preventDefault();skip()}}   // keys never reach the game underneath
  CV.addEventListener('pointerup',onTap);['pointerdown','pointermove','click','wheel'].forEach(ev=>CV.addEventListener(ev,e=>e.stopPropagation()));
  addEventListener('keydown',onKey,true);
  window.__EC={seek:v=>{S.t=v;try{au.currentTime=v}catch(e){}},freeze:f=>{S.frozen=!!f;if(f)au.pause();else start()},
   state:()=>({t:+S.t.toFixed(2),panel:+S.panelA.toFixed(2),waiting:S.waiting,done:S.done,line:(cfg.lyrics.find(q=>S.t>=q[0]&&S.t<q[1])||[])[2]||null,
    art:S.art.naturalWidth||0,audio:{ok:audioOK,ready:au.readyState,dur:+(au.duration||0).toFixed(1),src:(au.currentSrc||'').split('/').pop()}}),skip};
  function step(now){if(S.done)return;const dt=Math.min(.1,(now-last)/1000);last=now;
   if(!S.frozen&&!S.waiting){
    // follow the song clock while it plays (keeps the lyrics in sync); otherwise run on the frame clock
    if(audioOK&&!au.paused&&!au.ended&&au.currentTime>0)S.t=au.currentTime+(cfg.audioOffset||0);else S.t+=dt}
   if(S.t>=S.end){finish();return}
   frame(S);raf=requestAnimationFrame(step)}
  raf=requestAnimationFrame(step)}
 return {play};
})();
function playEndCredits(cfg,onDone){ENDCRED.play(cfg,onDone)}

// ===== Chapter 1 · Strings at Dusk =====
// All times are seconds of the song. Names in [BRACKETS] are placeholders the owner still has to fill in.
const CREDITS_CH1={
 art:{src:'art_credits_ch1.jpg',w:2576,h:1398},   // owner's painting (dist build rewrites this to art/credits_ch1.jpg)
 song:['credits_ch1.mp3'],                         // "Crossing the Dawn" (새벽을 건너), 269.56 s (source: credits_ch1.m4a)
 volume:.9,audioOffset:0,
 // camera: at t0 the box (Hook-Hand Garrick + Pip, source pixels) is centred at canvas point `at`, `fill` px tall;
 // eased zoom-out to the whole painting by t1
 cam:{box:[1800,262,2100,690],at:[470,350],fill:540,t0:0,t1:258},
 fadeIn:1.5,fadeOut:[264.5,269.4],skipAfter:5,rain:1,
 credits:{start:7,pageDur:16,top:262,panelIn:[1.5,4.5],logoIn:[2.5,5.5],panelOut:[146,152],
  pages:[
   {items:[{k:'n',x:'MAPA',r:'DIRECTOR'},{k:'gap'},{k:'h',x:'ORIGINAL STORY'},{k:'n',x:'MAPA'},{k:'n',x:'Dani'}]},
   {items:[{k:'h',x:'CHARACTER ART & ILLUSTRATIONS'},{k:'n',x:'Noah'},{k:'n',x:'Lily'},{k:'n',x:'Hannah'}]},
   {items:[{k:'h',x:'MUSIC'},{k:'q',x:'“Crossing the Dawn”'},{k:'n',x:'Ha-yoon'}]},
   {items:[{k:'h',x:'DEVELOPMENT TEAM'},{k:'n',x:'Raka',r:'PRODUCTION COORDINATOR'},{k:'n',x:'Clara',r:'GAME DESIGN & BALANCE'},{k:'n',x:'Iris Calder',r:'SPRITE ART & ANIMATION'}]},
   {items:[{k:'h',x:'DEVELOPMENT TEAM'},{k:'n',x:'Arif',r:'PROGRAMMING'},{k:'n',x:'Maya',r:'SCENARIO, UI & SOUND'},{k:'n',x:'Nadia',r:'QUALITY ASSURANCE'}]},
   {items:[{k:'h',x:'CAST'},{k:'c',x:'Baldric'},{k:'c',x:'Patcheson'},{k:'c',x:'Whisperwyn'},{k:'c',x:'Halim',r:'Squeak. (Thank you.)'}]},
   {items:[{k:'h',x:'CAST'},{k:'c',x:'Bobbin',r:'[honk honk]'},{k:'c',x:'Hook-Hand Garrick'},{k:'c',x:'Pip'}]},
   {center:1,d:30,items:[{k:'big',x:'PATCHWORK COMPANY'},{k:'q',x:'Chapter 1 · Strings at Dusk'},{k:'orn'},{k:'s',x:'Thank you for playing.'}]}]},
 // lyric subtitles: [start, end, line]. Start times come from the song file's own embedded lyric track
 // (mov_text); ends are trimmed so a line never stays up more than ~6 s. Edit freely.
 lyrics:[
  [ 13.34, 15.61,'When I quietly close my eyes,'], // 조용히 눈을 감으면
  [ 15.76, 19.39,'where the wind has passed me by,'], // 바람이 지나간 자리에
  [ 19.54, 25.74,'a small breath still lingers.'], // 작은 숨결이 남아 있어
  [ 26.23, 28.60,'Lost inside a wandering season,'], // 길을 잃은 계절 속에서
  [ 28.75, 32.49,'where was I ever heading?'], // 나는 어디로 향했을까
  [ 32.64, 35.47,'All the stories I folded away'], // 수없이 접어 둔 이야기
  [ 35.62, 39.08,'are still here in my chest.'], // 아직 가슴에 남아 있네
  [ 39.23, 42.30,'I tried to hold the rain that passed,'], // 지나간 비를 붙잡으려
  [ 42.45, 45.82,'I reached out with soaking hands,'], // 젖은 손을 내밀었지만
  [ 45.97, 48.62,'but all that stayed on my fingertips'], // 손끝에 남은 건 오직
  [ 48.77, 52.69,'was a warmth already fading.'], // 희미해진 온기뿐이야
  [ 52.84, 55.92,'How much farther must I walk?'], // 얼마나 더 걸어야 할까
  [ 56.07, 59.40,"Though I can't see where this road ends,"], // 이 길의 끝을 알 수 없어도
  [ 59.55, 62.34,'someday even this moment'], // 언젠가 이 순간마저
  [ 62.49, 65.70,'will become a part of me.'], // 나의 일부가 되겠지
  [ 65.85, 68.66,'When the dawn comes from far away,'], // 저 멀리 새벽이 오면
  [ 68.81, 72.37,'I will open my eyes again.'], // 나는 다시 눈을 뜨겠지
  [ 72.52, 75.23,"Leaving yesterday's me behind,"], // 어제의 나를 뒤로하고
  [ 75.38, 79.00,"I call out a name that's new."], // 새로운 이름을 불러보네
  [ 79.15, 82.37,"A road that hasn't ended yet,"], // 아직 끝나지 않은 길
  [ 82.52, 85.60,"words I still haven't said;"], // 아직 전하지 못한 말
  [ 85.75, 88.58,'on footsteps that still tremble,'], // 흔들리는 발걸음으로
  [ 88.73, 94.93,'I walk on toward tomorrow.'], // 나는 내일을 향해 가
  [ 96.02, 98.85,'The raindrops beading on the window'], // 창가에 맺힌 빗방울은
  [ 99.00,102.53,'slide away without a word,'], // 말없이 흘러내려 가고
  [102.68,105.62,"and a voice I thought I'd forgotten"], // 잊었다 믿었던 목소리
  [105.77,108.99,'comes knocking at my heart again.'], // 다시 마음을 두드리네
  [109.14,112.13,"Even if it's a place I can't go back to,"], // 돌아갈 수 없는 곳이라도
  [112.28,115.64,'I was there once, all the same,'], // 그곳에 내가 있었으니
  [115.79,119.53,"so I won't erase even the pain;"], // 아픔조차 지우지 않고
  [119.69,122.58,"I'll hold it, quietly, close to me."], // 조용히 품어 보려 해
  [122.73,125.64,'When countless nights have passed me by,'], // 수많은 밤이 지나가면
  [125.79,129.02,'will I understand a little more,'], // 조금은 알게 될까
  [129.17,131.93,'that even my time, which stood so still,'], // 멈춰 있던 나의 시간도
  [132.08,135.70,'can begin to flow again?'], // 다시 흐를 수 있음을
  [135.85,138.59,'When the dawn comes from far away,'], // 저 멀리 새벽이 오면
  [138.75,142.33,'I will start to walk again,'], // 나는 다시 걸어가겠지
  [142.48,145.25,'the promise yesterday let fall'], // 무너졌던 어제의 약속
  [145.40,149.01,'kept deep inside my chest.'], // 가슴 깊이 간직한 채로
  [149.16,152.36,"A road that hasn't ended yet,"], // 아직 끝나지 않은 길
  [152.51,155.55,"a dream I haven't met yet;"], // 아직 만나지 못한 꿈
  [155.70,158.59,'even if my steps are clumsy,'], // 서툰 걸음이라 하여도
  [158.74,163.61,'I am moving forward still.'], // 나는 나아가고 있어
  [163.76,166.55,'If the rain should fall again,'], // 만약 다시 비가 내린다면
  [166.70,170.02,"this time I won't run from it."], // 이번에는 피하지 않을게
  [170.17,172.58,'Though season after season passes,'], // 수많은 계절이 지나가도
  [172.73,175.87,'my heart will stay right here.'], // 내 마음은 여기 남아 있어
  [176.02,178.83,'Someday, if I suddenly look back,'], // 언젠가 문득 뒤돌아보면
  [178.98,182.36,'will I understand who I was that day?'], // 그날의 나를 이해할까
  [182.51,185.24,'As if it had been nothing at all,'], // 아무것도 아니었던 듯
  [185.39,191.59,'will I say it with a smile?'], // 웃으며 말할 수 있을까
  [192.49,195.37,'When the dawn comes from far away,'], // 저 멀리 새벽이 오면
  [195.52,199.02,'I will sing once more.'], // 나는 다시 노래하겠지
  [199.17,202.00,'Even the memories I could never let go,'], // 끝내 놓지 못한 기억도
  [202.15,205.72,"I'll send away upon the wind."], // 바람에 실려 보내리라
  [205.87,208.68,"A road that hasn't ended yet,"], // 아직 끝나지 않은 길
  [208.83,212.19,"days that haven't yet unfolded;"], // 아직 펼쳐지지 않은 날
  [212.34,215.30,'though I lose my way again and again,'], // 수없이 길을 헤매어도
  [215.45,221.65,'I walk on down my own road.'], // 나는 나의 길을 걸어가
  [222.17,225.57,'Today, too, the sun goes down,'], // 오늘도 해는 저물고
  [225.72,229.76,'and another night will come.'], // 또 다른 밤이 찾아오겠지
  [229.91,234.59,"But it's all right..."], // 그래도 괜찮아...
  [234.74,240.94,'because tomorrow comes again.'], // 내일은 다시 오니까.
  [242.98,245.14,'Mm...'], // 음...
  [245.29,252.18,'Now... shall we start walking?'], // 이제, 걸어가 볼까.
 ]};
