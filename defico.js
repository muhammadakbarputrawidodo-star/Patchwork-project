// ===== Defense skill icons (Guard / Counter / Evade) =====
const ICONS_DEF=[
 {ch:'bd',key:'bd_guard',name:'Iron Bulwark',el:'tanah',tier:1,type:'Guard',pose:'def',sx:30,sy:-230,k:.6,bg:'rings',
  fx(){const E=ELEM.tanah;heater(70,-250,80,E,1);
   c.save();c.lineCap='round';[[0,'#fff'],[1,E.lt]].forEach(([o,col])=>{c.strokeStyle=o?col:BINK;c.lineWidth=o?7:13;[[-70,.5],[-20,.42],[30,.36]].forEach(([dy,a])=>{c.beginPath();c.arc(40,-250+dy,140,-a,a);c.stroke()})});c.restore();
   [[170,-330],[185,-240],[165,-160]].forEach(([x,y])=>glint(x,y,18))}},
 {ch:'ps',key:'ps_counter',name:'Heckle Riposte',el:'cahaya',tier:1,type:'Counter',pose:'def',sx:40,sy:-250,k:.58,bg:'rays',
  fx(){const E=ELEM.cahaya;c.save();c.lineCap='round';c.lineJoin='round';
   const P=()=>{c.beginPath();c.moveTo(170,-160);c.quadraticCurveTo(230,-300,150,-370);c.quadraticCurveTo(90,-400,40,-360)};
   c.strokeStyle=BINK;c.lineWidth=26;P();c.stroke();c.strokeStyle=E.col;c.lineWidth=16;P();c.stroke();c.strokeStyle='#fff8d0';c.lineWidth=5;P();c.stroke();
   c.fillStyle=E.col;c.strokeStyle=BINK;c.lineWidth=6;c.beginPath();c.moveTo(0,-330);c.lineTo(60,-300);c.lineTo(52,-380);c.closePath();c.fill();c.stroke();
   c.translate(-90,-170);c.rotate(-.12);c.font='bold 64px Georgia';c.textAlign='center';c.lineWidth=10;c.strokeStyle=BINK;c.strokeText('HA!',0,0);c.fillStyle='#fff';c.fillText('HA!',0,0);c.restore();
   glint(170,-160,22)}},
 {ch:'wm',key:'wm_evade',name:'Slipknot Step',el:'bayangan',tier:1,type:'Evade',pose:'still',sx:30,sy:-250,k:.6,bg:'rays',
  pre(){const s=sprite('still','wm');c.save();c.filter='grayscale(1) brightness(1.5)';c.globalAlpha=.6;c.drawImage(s,-400-110,-700);c.globalAlpha=.3;c.drawImage(s,-400-190,-700);c.restore()},
  fx(){const E=ELEM.bayangan;c.save();c.lineCap='round';for(let i=0;i<6;i++){const y=-380+i*50;c.strokeStyle=BINK;c.lineWidth=12;c.beginPath();c.moveTo(-200,y);c.lineTo(-70+(i%2)*30,y);c.stroke();c.strokeStyle=i%2?E.lt:'#fff';c.lineWidth=6;c.stroke()}c.restore();
   thread([[90,-420],[170,-340],[120,-280],[200,-200]],'#eee',3,1)}}];
