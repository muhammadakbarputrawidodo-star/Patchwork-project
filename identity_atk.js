// ===== IDENTITY attack poses =====
function sparkBolts(pts,col='#ffe640',w=3){c.save();c.strokeStyle=col;c.lineWidth=w;c.shadowColor=col;c.shadowBlur=14;c.lineJoin='round';
 pts.forEach(([x0,y0,x1,y1],k)=>{c.beginPath();c.moveTo(x0,y0);for(let i=1;i<5;i++){const t=i/5;c.lineTo(x0+(x1-x0)*t+((i*37+k*11)%17-8)*1.6,y0+(y1-y0)*t+((i*53+k*7)%19-9)*1.6)}c.lineTo(x1,y1);c.stroke()});c.restore()}
function flyTicket(x,y,a,s=1){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);Fi(PL([[-12,-18],[12,-18],[12,14],[0,20],[-12,14]]),'#efe6cf',2.4);c.fillStyle='#6a1a2a';c.font='bold 8px Georgia,serif';c.textAlign='center';c.fillText('SOLD',0,2);c.fillRect(-7,6,14,2);c.restore()}
const ATKX={
 // BALDRIC · Keepsake Doorman — T1 Live-Wire Gaff: hook swept low and wide, sparks trailing
 gk_hook(){swoosh(40,-232,300,96,-.12,Math.PI*1.05,Math.PI*2.9,74,{part:'back',tint:'#e8c030'});
  battleBD_GK({legs:[[-24,-150,-70,-90,-104,-14],[24,-150,74,-98,96,-14]],lean:.07,ne:[-48,-206],nh:[2,-206],fe:[76,-236],fh:[58,-222],farFront:1,brow:-3,shout:1,charge:1});
  swoosh(40,-232,300,96,-.12,Math.PI*1.05,Math.PI*2.9,74,{part:'front',tint:'#e8c030'});sparkBolts([[230,-260,330,-300],[250,-200,350,-170],[200,-150,260,-90]]);speedLines(-280,-120,[-300,-262,-228,-190,-150])},
 // T2 Knuckle Dynamo: shoulder-in ram, brass fist first, a ring of lightning on impact
 gk_dynamo(){speedLines(-300,-90,[-320,-280,-240,-200,-160,-120,-80],.5);
  battleBD_GK({legs:[[-24,-150,-74,-84,-118,-14],[24,-150,82,-100,100,-14]],lean:.16,ne:[-34,-198],nh:[34,-176],fe:[96,-262],fh:[82,-232],farFront:1,brow:-4,shout:1,charge:2});
  c.save();c.translate(0,-150);c.rotate(.16);c.translate(0,150);[0,1,2].forEach(i=>{c.strokeStyle=`rgba(255,230,64,${.85-i*.25})`;c.lineWidth=7-i*2;c.beginPath();c.ellipse(150+i*34,-206,26+i*16,74+i*30,0,-1.2,1.2);c.stroke()});
  burst(116,-206,58,'#fff','#ffe640',11);c.restore();sparkBolts([[140,-220,260,-300],[140,-200,280,-150],[130,-190,220,-60]],'#ffe640',3.4)},
 // T3 Overcharged Gate: three bars full, the gaff raised high, lightning drops on every foe
 gk_over(){c.save();const g=c.createRadialGradient(0,-220,20,0,-220,360);g.addColorStop(0,'rgba(255,230,64,.35)');g.addColorStop(1,'rgba(255,230,64,0)');c.fillStyle=g;c.fillRect(-380,-600,760,620);c.restore();
  battleBD_GK({legs:[[-24,-150,-50,-84,-62,-14],[24,-150,46,-86,58,-14]],ne:[-48,-206],nh:[76,-196],wa:-1.57,fe:[86,-300],fh:[74,-352],shout:1,brow:-3,charge:3});
  sparkBolts([[60,-560,260,-40],[90,-560,380,-60],[40,-560,140,-30],[70,-560,-120,-40]],'#ffe640',4.2);burst(64,-560,50,'#fff','#ffe640',12)},
 gk_def(){battleBD_GK({legs:[[-24,-150,-60,-86,-90,-14],[24,-150,52,-92,70,-14]],lean:-.04,ne:[-30,-206],nh:[34,-184],fe:[82,-258],fh:[60,-280],farFront:1,brow:-4,charge:2});ward(150,-240,190,'rgba(255,220,80,A)');sparkBolts([[150,-330,190,-260],[170,-150,210,-210]])},
 // PATCHESON · Keepsake Broker — T1 Appraisal: monocle glints, the jar on his cane fires a beam
 op_appraise(){c.save();c.setLineDash([10,10]);c.strokeStyle='rgba(200,140,255,.7)';c.lineWidth=3;c.beginPath();c.moveTo(250,-230);c.lineTo(520,-232);c.stroke();c.restore();
  battlePS_OP({legs:[[-14,-168,-44,-96,-70,-22],[14,-168,40,-104,58,-22]],lean:.03,flare:14,ne:[-4,-214],nh:[42,-232],wa:-.02,fe:[96,-244],fh:[100,-230],farFront:1,wink:1,brow:-2,ticket:1,
   eyeGlow(){c.save();const g=c.createRadialGradient(190,0,4,190,0,80);g.addColorStop(0,'rgba(240,225,255,.95)');g.addColorStop(.35,'rgba(200,140,255,.55)');g.addColorStop(1,'rgba(200,140,255,0)');c.fillStyle=g;c.beginPath();c.arc(190,0,80,0,7);c.fill();c.restore()}});
  c.save();c.strokeStyle='rgba(216,176,72,.95)';c.lineWidth=3;c.beginPath();c.arc(500,-232,24,0,7);c.stroke();c.fillStyle='#d8b048';c.font='bold 18px Georgia,serif';c.textAlign='center';c.fillText('¤',500,-226);c.restore();
  flyTicket(330,-300,.3,1.1);flyTicket(420,-180,-.4,1)},
 // T2 Bought and Sold: overhead bonk with the jar-cane, a SOLD stamp lands
 op_sold(){swoosh(70,-300,150,230,.35,Math.PI*1.1,Math.PI*2.25,64,{part:'all',tint:'#d8b048'});
  battlePS_OP({legs:[[-14,-168,-40,-98,-66,-22],[14,-168,50,-106,70,-22]],lean:.12,flare:30,ne:[16,-240],nh:[68,-250],wa:.92,fe:[104,-246],fh:[96,-214],farFront:1,brow:-3,shout:1,jarCol:'255,150,170'});
  burst(184,-96,58,'#fff','#ffd860',10,.3);c.save();c.translate(250,-150);c.rotate(-.18);c.strokeStyle='#a01428';c.lineWidth=6;c.strokeRect(-70,-28,140,56);c.fillStyle='#a01428';c.font='bold 40px Georgia,serif';c.textAlign='center';c.fillText('SOLD',0,14);c.restore();shards(190,-40,12,110,'#4a3a30')},
 // T3 Encore of Strangers: cane raised, jars crack open, paper strangers stream out on threads
 op_encore(){aura(0,-10,'rgba(200,140,255,A)',460);
  battlePS_OP({legs:[[-14,-168,-30,-98,-44,-22],[14,-168,28,-104,40,-22]],flare:-20,ne:[-56,-320],nh:[-40,-398],wa:-1.75,fe:[70,-300],fh:[104,-332],grin:1,brow:-2,ticket:1,
   eyeGlow(){c.save();c.strokeStyle='rgba(246,249,255,.9)';c.lineWidth=2;for(let i=0;i<14;i++){const a=i/14*6.283;c.beginPath();c.moveTo(190+Math.cos(a)*30,Math.sin(a)*30);c.lineTo(190+Math.cos(a)*90,Math.sin(a)*90);c.stroke()}c.restore()}});
  if(typeof ohStranger==='function')[[200,-420,1,.1],[300,-330,.9,-.15],[380,-230,.85,.2],[260,-170,.8,0]].forEach(([x,y,s,a])=>ohStranger(x,y,s,a,.9));
  flyTicket(-160,-420,.4,1.2);flyTicket(160,-470,-.3,1.1);flyTicket(-200,-250,.8)},
 op_def(){battlePS_OP({legs:[[-14,-168,-40,-98,-62,-22],[14,-168,30,-104,42,-22]],lean:-.04,flare:-16,ne:[8,-222],nh:[48,-214],wa:-1.45,fe:[96,-262],fh:[112,-250],farFront:1,brow:-2});ward(170,-250,200,'rgba(200,140,255,A)')}};
