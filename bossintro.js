// ===== BOSS INTRO · "the contract is signed" title sting before a chapter's final boss =====
// Plays after team select, right before the final-boss battle starts. ~4.0 s, tap to skip after 0.5 s.
//   playBossIntro(cfg, onDone)   cfg = BOSS_INTRO.<boss> (or any object with the same fields)
// Beats: black -> heavy strips slam in from the edges one by one (motion blur + shake) and stack into an
// emblem that fills the screen -> hard cut to black -> the emblem small and glowing in the centre with the
// big title, subtitle and a short epigraph -> text fades, emblem lingers -> fade out -> onDone().
// Draws on its own overlay canvas over #game (same approach as cutscene_ossian.js); the game is not touched.
// NOT in build_g3.py yet (preview only: tools/build_bossintro_preview.py). Needs the libs (c, INK, ohEmblem).
// A future boss adds one entry to BOSS_INTRO: colours, piece style, a pieces layout and an emblem drawer.
const BOSS_INTRO={
 ossian:{
  title:'OSSIAN PAWL',
  subtitle:'The Keepsake Broker',
  tag:'Chapter 1 · Final Contract',
  epigraph:'Every happy day here was borrowed. Tonight, the debt comes due.',
  col:{bg:'#050304',glow:'200,24,44',title:'#f6ead2',titleEdge:'#7a1020',sub:'#d8b048',epi:'#f2c94c',tag:'#c8963a'},
  // strip style: crimson Silk ribbons with gold stitched edges and faded pawn-ticket print
  piece:{style:'ticket',fill:['#3e070e','#8a1626','#5a0c14'],edge:'#d8b048',stitch:'rgba(239,230,207,.75)',
   print:['LOT No.612','SOLD','PAID IN FULL','ADMIT ONE','UNCLAIMED','No.17'],printCol:'rgba(239,230,207,.22)'},
  // [cx, cy, angle (deg), length, thickness] in 1280x720 space, in slam order.
  // A gilded square frame crossed by a diamond (two squares, 8 strips) leaving a round hole for the monocle.
  pieces:(()=>{const d=212,o=[],sq=[[0,-1,0],[1,0,90],[0,1,0],[-1,0,90]];
   for(let i=0;i<4;i++){const a=(45+90*i)*Math.PI/180;o.push([640+Math.cos(a)*d,360+Math.sin(a)*d,45+90*i+90,1700,104]);
    const s=sq[i];o.push([640+s[0]*d,360+s[1]*d,s[2],s[2]?1100:1700,116])}
   return o})(),
  emblem(k){// drawn at the centre of the round hole; monocle ring + chain + a SOLD pawn ticket (ohTicket from ossian_hollow.js)
   const ink=typeof INK!=='undefined'?INK:'#1a0e0a',gold='#d8b048',r=112;c.save();c.lineCap='round';
   c.strokeStyle=ink;c.lineWidth=16;c.beginPath();c.moveTo(r*.72,r*.7);c.bezierCurveTo(r*1.4,r*1.0,r*.6,r*1.3,r*1.02,r*1.42);c.stroke();
   c.strokeStyle=gold;c.lineWidth=8;c.setLineDash([10,6]);c.stroke();c.setLineDash([]);
   if(typeof ohTicket==='function')ohTicket(r*1.08,r*1.62,-.25,'SOLD',2.1);
   c.fillStyle='rgba(200,230,255,.22)';c.beginPath();c.arc(0,0,r-8,0,7);c.fill();
   c.lineWidth=34;c.strokeStyle=ink;c.beginPath();c.arc(0,0,r,0,7);c.stroke();c.lineWidth=22;c.strokeStyle=gold;c.stroke();
   c.lineWidth=3;c.strokeStyle='#fff3c0';c.beginPath();c.arc(0,0,r+4,3.6,4.9);c.stroke();
   c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.ellipse(-r*.34,-r*.36,r*.2,r*.1,-.6,0,7);c.fill();c.restore()}
 }
};
const BI=(function(){
 const FONT="'Oswald','Arial Narrow',sans-serif";
 // beat timings (s)
 const T={p0:.15,gap:.13,fly:.16,emb:.08,hold:1.62,cut:1.72,title:1.72,sub:1.92,epi:2.06,txtOut:3.05,txtEnd:3.35,out:3.6,END:4.0,skipAfter:.5};
 const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),win=(t,a,b)=>cl((t-a)/(b-a)),eo=k=>1-(1-k)**3;
 const hsh=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
 const RM=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 let R=1,CV=null,MC=null;
 const land=(cfg,i)=>T.p0+i*T.gap+T.fly;          // time piece i hits
 const embLand=cfg=>land(cfg,cfg.pieces.length-1)+T.emb;
 // ---- sfx (sfx.js, synthesised): rising dark drone, heavy slams, a low bell under the title. BGM ducks while it plays ----
 const AU=()=>typeof sfxGroup==='function';
 function hit(S,big){try{if(AU()&&S.G)sfxSlam(S.G,big)}catch(e){}}
 // ---- one strip, centred at the origin along +x ----
 function strip(P,L,H,i){const h=H/2;c.save();
  c.fillStyle='rgba(0,0,0,.5)';c.fillRect(-L/2+10,-h+14,L,H);                       // drop shadow (stacking depth)
  const g=c.createLinearGradient(0,-h,0,h);g.addColorStop(0,P.fill[0]);g.addColorStop(.45,P.fill[1]);g.addColorStop(1,P.fill[2]);
  c.fillStyle=g;c.fillRect(-L/2,-h,L,H);
  // fabric grain
  c.globalAlpha=.18;c.fillStyle='#000';for(let k=0;k<9;k++){const y=-h+hsh(i*11+k)*H;c.fillRect(-L/2,y,L,1+hsh(k+i)*3)}c.globalAlpha=1;
  // faded print along the strip
  if(P.print){c.fillStyle=P.printCol;c.font=`700 ${Math.round(H*.34)}px ${FONT}`;c.textAlign='center';c.textBaseline='middle';
   for(let x=-L/2+120+hsh(i)*160,k=0;x<L/2;x+=300,k++)c.fillText(P.print[(i+k)%P.print.length],x,2)}
  // stitched gold edges
  c.strokeStyle=P.edge;c.lineWidth=5;c.beginPath();c.moveTo(-L/2,-h+7);c.lineTo(L/2,-h+7);c.moveTo(-L/2,h-7);c.lineTo(L/2,h-7);c.stroke();
  c.strokeStyle=P.stitch;c.lineWidth=2.6;c.setLineDash([16,11]);c.beginPath();c.moveTo(-L/2,-h+19);c.lineTo(L/2,-h+19);c.moveTo(-L/2,h-19);c.lineTo(L/2,h-19);c.stroke();c.setLineDash([]);
  c.strokeStyle=typeof INK!=='undefined'?INK:'#1a0e0a';c.lineWidth=5;c.strokeRect(-L/2,-h,L,H);
  c.restore()}
 // draw the whole composition at time t (pieces that have started), in 1280x720 space
 function compose(cfg,t,still){const P=cfg.piece;
  cfg.pieces.forEach((p,i)=>{const s=T.p0+i*T.gap;if(!still&&t<s)return;const k=still?1:win(t,s,s+T.fly);
   const [x,y,deg,L,H]=p,a=deg*Math.PI/180;
   // fly in along the strip's own axis, from the side it points away from the centre; ease-in = hits hard
   const side=((x-640)*Math.cos(a)+(y-360)*Math.sin(a))>=0?1:-1,dir=i%2?side:-side,D=1900;
   const off=D*(1-k*k);
   const draw=(o,al)=>{c.save();c.globalAlpha=al;c.translate(x+Math.cos(a)*o*dir,y+Math.sin(a)*o*dir);c.rotate(a);strip(P,L,H,i);c.restore()};
   draw(off,1);
   if(k<1&&!RM){// motion-blur smear: a fading streak ahead of the leading end + a light trail behind
    const S=420*Math.sqrt(1-k)+60;c.save();c.translate(x+Math.cos(a)*off*dir,y+Math.sin(a)*off*dir);c.rotate(a);c.scale(-dir,1);
    const e=L/2,gr=c.createLinearGradient(e,0,e+S,0);gr.addColorStop(0,'rgba(170,24,40,.7)');gr.addColorStop(1,'rgba(170,24,40,0)');c.fillStyle=gr;c.fillRect(e,-H/2+6,S,H-12);
    const gg=c.createLinearGradient(e,0,e+S*.8,0);gg.addColorStop(0,'rgba(216,176,72,.6)');gg.addColorStop(1,'rgba(216,176,72,0)');c.fillStyle=gg;c.fillRect(e,-H/2+4,S*.8,6);c.fillRect(e,H/2-10,S*.8,6);
    c.restore()}});
  // emblem in the hole
  const ek=still?1:win(t,embLand(cfg)-T.emb,embLand(cfg));if(ek<=0)return;
  c.save();c.translate(640,360);const sc=still?1:1+2.2*(1-ek)*(1-ek);c.scale(sc,sc);c.globalAlpha=still?1:ek;cfg.emblem(ek);c.restore()}
 function shakeAt(cfg,t){if(RM)return 0;let s=0;cfg.pieces.forEach((p,i)=>{const l=land(cfg,i);if(t>=l&&t<l+.2)s=Math.max(s,20*(1-(t-l)/.2))});
  const e=embLand(cfg);if(t>=e&&t<e+.3)s=Math.max(s,30*(1-(t-e)/.3));return s}
 // the composition rendered once to an offscreen canvas: dark red tint + radial fade at the edges
 const EMB={};
 function smallEmblem(cfg){const key=cfg.title;if(EMB[key])return EMB[key];const o=document.createElement('canvas');o.width=1280;o.height=720;const x=o.getContext('2d');
  const pc=c;c=x;try{compose(cfg,0,1)}finally{c=pc}
  x.globalCompositeOperation='source-atop';x.fillStyle='rgba(40,0,8,.35)';x.fillRect(0,0,1280,720);
  x.globalCompositeOperation='destination-in';const m=x.createRadialGradient(640,360,190,640,360,360);m.addColorStop(0,'rgba(0,0,0,1)');m.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=m;x.fillRect(0,0,1280,720);
  return EMB[key]=o}
 // ---- title card ----
 function titleCard(cfg,t){const C=cfg.col;const ein=win(t,T.title,T.title+.18),eout=1-win(t,T.out,T.END);const tin=win(t,T.title,T.title+.2),tout=1-win(t,T.txtOut,T.txtEnd);
  const pulse=.75+.25*Math.sin((t-T.title)*6);
  // small glowing emblem (the same composition, shrunk, darkened, soft round edge)
  const E=smallEmblem(cfg);c.save();c.globalAlpha=ein*eout;c.translate(640,330);
  const g=c.createRadialGradient(0,0,10,0,0,250);g.addColorStop(0,`rgba(${C.glow},${.5*pulse})`);g.addColorStop(1,`rgba(${C.glow},0)`);c.fillStyle=g;c.fillRect(-300,-300,600,600);
  const s=.46+.04*win(t,T.title,T.END);c.scale(s,s);c.shadowColor=`rgba(${C.glow},${pulse})`;c.shadowBlur=30;c.drawImage(E,-640,-360,1280,720);c.restore();
  // dark band behind the text so it reads on phones
  const a=tin*tout;if(a<=0)return;c.save();c.globalAlpha=a;
  const bg=c.createLinearGradient(0,200,0,480);bg.addColorStop(0,'rgba(5,3,4,0)');bg.addColorStop(.25,'rgba(5,3,4,.42)');bg.addColorStop(.8,'rgba(5,3,4,.42)');bg.addColorStop(1,'rgba(5,3,4,0)');c.fillStyle=bg;c.fillRect(0,200,1280,280);
  c.textAlign='center';c.textBaseline='alphabetic';
  if(cfg.tag){c.fillStyle=C.tag;c.font=`600 22px ${FONT}`;c.fillText(cfg.tag.toUpperCase(),640,236)}
  const ts=1+.22*(1-eo(tin));c.save();c.translate(640,352);c.scale(ts,ts);c.font=`700 104px ${FONT}`;
  c.lineJoin='round';c.lineWidth=10;c.strokeStyle=C.titleEdge;c.strokeText(cfg.title,0,0);c.shadowColor=`rgba(${C.glow},.9)`;c.shadowBlur=26;c.fillStyle=C.title;c.fillText(cfg.title,0,0);c.restore();
  const sa=win(t,T.sub,T.sub+.2);c.globalAlpha=a*sa;c.fillStyle=C.sub;c.font=`600 30px ${FONT}`;c.fillText(cfg.subtitle,640,398);
  const ea=win(t,T.epi,T.epi+.25);c.globalAlpha=a*ea;c.fillStyle=C.epi;c.font=`italic 400 26px ${FONT}`;c.fillText(cfg.epigraph,640,446);
  c.restore()}
 function frame(cfg,S){const t=S.t;c=MC;c.setTransform(R,0,0,R,0,0);c.fillStyle=cfg.col.bg;c.fillRect(0,0,1280,720);
  if(t<T.cut){const sh=shakeAt(cfg,t),sx=sh?(hsh(Math.floor(t*60))-.5)*2*sh:0,sy=sh?(hsh(Math.floor(t*60)+5)-.5)*2*sh:0;
   const bump=1+.015*sh/20;c.save();c.translate(640+sx,360+sy);c.scale(bump,bump);c.translate(-640,-360);compose(cfg,t,0);c.restore();
   if(t>=T.hold)c.fillStyle='rgba(0,0,0,'+win(t,T.hold,T.cut)*.3+')',c.fillRect(0,0,1280,720);       // hard cut follows
   const v=c.createRadialGradient(640,360,300,640,360,800);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.55)');c.fillStyle=v;c.fillRect(0,0,1280,720)}
  else titleCard(cfg,t);
  if(S.skip>0){c.fillStyle=`rgba(0,0,0,${cl(S.skip/.2)})`;c.fillRect(0,0,1280,720)}
  if(t>=T.skipAfter&&t<T.out&&!S.skip){c.save();c.globalAlpha=.5;c.fillStyle='#f4ead6';c.font=`18px ${FONT}`;c.textAlign='right';c.fillText('Tap to skip',1252,700);c.restore()}}
 function play(cfg,onDone){const g=document.getElementById('game');R=Math.min(2,window.devicePixelRatio||1);
  CV=document.createElement('canvas');CV.id='bossintro';CV.width=Math.round(1280*R);CV.height=Math.round(720*R);
  CV.style.cssText='position:fixed;z-index:7;touch-action:none;display:block;background:#050304';
  const fit=()=>{const r=(g||document.body).getBoundingClientRect();Object.assign(CV.style,{left:(g?r.left:0)+'px',top:(g?r.top:0)+'px',width:(g?r.width:innerWidth)+'px',height:(g?r.height:innerHeight)+'px'})};
  fit();document.body.appendChild(CV);MC=CV.getContext('2d');addEventListener('resize',fit);
  const S={t:0,skip:0,done:0,hits:0,G:AU()?sfxGroup(.9):null,dr:null,tl:0};window.CUT_DUCK=.3;let last=performance.now(),raf=0;
  function finish(){if(S.done)return;S.done=1;cancelAnimationFrame(raf);removeEventListener('resize',fit);window.removeEventListener('keydown',onKey,true);
   window.__BISTATE=null;window.__BISEEK=null;if(S.dr)S.dr.end(.2);if(S.G)S.G.fade(S.skip?.25:1.2);window.CUT_DUCK=null;CV.remove();CV=null;MC=null;if(onDone)onDone()}
  function skip(){if(S.t>=T.skipAfter&&!S.skip)S.skip=.001}
  function onKey(e){if(e.key==='Escape'||e.key===' '||e.key==='Enter'){e.preventDefault();e.stopPropagation();skip()}}
  CV.addEventListener('pointerup',e=>{e.stopPropagation();e.preventDefault();skip()});
  ['pointerdown','pointermove','click','wheel'].forEach(ev=>CV.addEventListener(ev,e=>e.stopPropagation()));window.addEventListener('keydown',onKey,true);
  window.__BISTATE=()=>({t:+S.t.toFixed(2),done:S.done,skip:S.skip>0});window.__BISEEK=(v,hold)=>{S.t=v;S.hits=99;S.hold=!!hold};   // test hook: hold=1 freezes the clock
  function step(now){if(S.done)return;const dt=Math.min(.05,(now-last)/1000);last=now;if(!S.hold)S.t+=dt;if(S.skip)S.skip+=dt;
   // impact sounds as pieces land
   const n=cfg.pieces.length;while(S.hits<=n){const at=S.hits<n?land(cfg,S.hits):embLand(cfg);if(S.t<at)break;hit(S,S.hits===n);if(S.hits===n&&S.dr){S.dr.end(.08);S.dr=null}S.hits++}
   if(!S.drs&&S.G&&S.G.x&&S.t>=T.p0&&S.t<T.p0+.3){S.drs=1;try{S.dr=sfxDrone(S.G,embLand(cfg)-T.p0)}catch(e){}}
   if(!S.tl&&S.G&&S.t>=T.title&&S.t<T.title+.4){S.tl=1;try{sfxToll(S.G)}catch(e){}}
   if(S.t>=T.END||S.skip>=.2){finish();return}const pc=c;try{frame(cfg,S)}finally{c=pc}raf=requestAnimationFrame(step)}
  raf=requestAnimationFrame(step)}
 return {play,T};
})();
function playBossIntro(cfg,onDone){if(typeof cfg==='string')cfg=BOSS_INTRO[cfg];BI.play(cfg,onDone)}
