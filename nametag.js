// ===== Patchwork Company ID card on a lanyard =====
// nameTag(x,y,name,w,rot,detail,neck): card centred at (x,y), width w (portrait card, h = 1.45w).
// detail 'full' = header text, photo, name, barcode; 'small' = header colour, photo, one line.
// neck = [lx,ly,rx,ry]: where the lanyard strap goes round the neck (same coordinates as x,y).
const IDPHOTO={
 BALDRIC:{skin:'#e6c4a2',hair:'#1e2c3a',cloth:'#3a9ab8',spikes:1},
 PATCHESON:{skin:'#f2d4bc',hair:'#7a42a8',hair2:'#e8782a',cloth:'#1c2448',crown:1},
 WHISPERWYN:{skin:'#f6eeea',hair:'#16141e',cloth:'#232a5a',long:1,band:'#c41e3a'},
 HALIM:{plush:1,cloth:'#e9c43c'}};
function idPhoto(name,x,y,w,h){const P=IDPHOTO[name]||{skin:'#e0c0a0',hair:'#333',cloth:'#555'};
 c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.fillStyle='#c9d2dc';c.fillRect(x,y,w,h);
 c.strokeStyle='rgba(60,70,90,.25)';c.lineWidth=Math.max(.5,h*.02);for(let i=1;i<5;i++){c.beginPath();c.moveTo(x,y+h*i/5);c.lineTo(x+w,y+h*i/5);c.stroke()}
 const cx=x+w/2,hr=w*.27,hy=y+h*.44;
 if(P.long){c.fillStyle=P.hair;c.beginPath();c.roundRect(cx-hr*1.25,hy-hr*.6,hr*2.5,h,hr*.6);c.fill()}
 c.fillStyle=P.cloth;c.beginPath();c.ellipse(cx,y+h*1.02,w*.48,h*.34,0,0,7);c.fill();
 if(P.plush){c.fillStyle='#e4e27c';c.strokeStyle='#1c1814';c.lineWidth=Math.max(.6,w*.02);[[-.45,-1],[.45,1]].forEach(([dx,k])=>{c.beginPath();c.moveTo(cx+dx*hr,hy-hr*.8);c.lineTo(cx+dx*hr*1.3,hy-hr*1.45);c.stroke();c.beginPath();c.arc(cx+dx*hr*1.3,hy-hr*1.5,hr*.18,0,7);c.fill()});
  c.beginPath();c.ellipse(cx,hy,hr*1.05,hr*1.1,0,0,7);c.fill();c.stroke();c.fillStyle='#efecd6';c.beginPath();c.ellipse(cx,hy+hr*.62,hr*.62,hr*.36,0,0,7);c.fill();
  c.fillStyle='#1a1614';[-1,1].forEach(k=>{c.beginPath();c.arc(cx+k*hr*.45,hy-hr*.15,hr*.12,0,7);c.fill()})}
 else{c.fillStyle=P.skin;c.fillRect(cx-hr*.32,hy+hr*.6,hr*.64,hr*.6);c.beginPath();c.ellipse(cx,hy,hr*.86,hr,0,0,7);c.fill();
  c.fillStyle=P.hair;c.beginPath();c.ellipse(cx,hy-hr*.42,hr*.95,hr*.66,0,Math.PI,2*Math.PI);c.lineTo(cx+hr*.95,hy-hr*.2);c.lineTo(cx-hr*.95,hy-hr*.2);c.fill();
  if(P.hair2){c.fillStyle=P.hair2;c.beginPath();c.ellipse(cx,hy-hr*.42,hr*.95,hr*.66,0,1.5*Math.PI,2*Math.PI);c.lineTo(cx+hr*.95,hy-hr*.2);c.lineTo(cx,hy-hr*.2);c.fill()}
  if(P.spikes){c.strokeStyle=P.hair;c.lineWidth=Math.max(.8,hr*.16);[-1,1].forEach(k=>{c.beginPath();c.moveTo(cx+k*hr*.2,hy-hr*.9);c.lineTo(cx+k*hr*.4,hy-hr*1.6);c.stroke()})}
  if(P.band){c.strokeStyle=P.band;c.lineWidth=Math.max(.8,hr*.16);c.beginPath();c.ellipse(cx,hy-hr*.1,hr*.95,hr*.85,0,Math.PI*1.1,Math.PI*1.9);c.stroke()}
  if(P.crown){c.fillStyle='#e0b040';c.beginPath();c.moveTo(cx-hr*.6,hy-hr*.95);c.lineTo(cx-hr*.65,hy-hr*1.45);c.lineTo(cx-hr*.3,hy-hr*1.15);c.lineTo(cx,hy-hr*1.55);c.lineTo(cx+hr*.3,hy-hr*1.15);c.lineTo(cx+hr*.65,hy-hr*1.45);c.lineTo(cx+hr*.6,hy-hr*.95);c.closePath();c.fill()}
  c.fillStyle='#1a1614';[-1,1].forEach(k=>{c.beginPath();c.arc(cx+k*hr*.36,hy+hr*.05,Math.max(.5,hr*.1),0,7);c.fill()})}
 c.restore();c.strokeStyle='#1a120e';c.lineWidth=Math.max(.5,w*.02);c.strokeRect(x,y,w,h)}
function lanyard(x,y,w,h,neck){if(!neck)return;const [lx,ly,rx,ry]=neck,top=y-h/2-w*.12,sw=Math.max(1.6,w*.11);
 c.save();c.lineCap='round';[[lx,ly],[rx,ry]].forEach(([nx,ny])=>{c.strokeStyle='#1a120e';c.lineWidth=sw+2;c.beginPath();c.moveTo(nx,ny);c.lineTo(x,top);c.stroke();c.strokeStyle='#9a2230';c.lineWidth=sw;c.stroke();
  if(w>40){c.strokeStyle='rgba(240,200,90,.9)';c.lineWidth=Math.max(.6,sw*.18);c.setLineDash([sw*.6,sw*.5]);c.beginPath();c.moveTo(nx,ny);c.lineTo(x,top);c.stroke();c.setLineDash([])}});c.restore()}
function nameTag(x,y,name,w=120,rot=0,detail='full',neck=null){const h=w*1.45,lw=Math.max(1,w*.025);
 lanyard(x,y,w,h,neck);
 c.save();c.translate(x,y);c.rotate(rot);
 // clip ring
 c.fillStyle='#b8bcc6';c.strokeStyle='#1a120e';c.lineWidth=lw;c.beginPath();c.roundRect(-w*.14,-h/2-w*.16,w*.28,w*.22,w*.06);c.fill();c.stroke();
 // card
 c.fillStyle='#f2e6c8';c.beginPath();c.roundRect(-w/2,-h/2,w,h,w*.08);c.fill();c.stroke();
 c.save();c.beginPath();c.roundRect(-w/2,-h/2,w,h,w*.08);c.clip();c.fillStyle='#e0a82e';c.fillRect(-w/2,-h/2,w,h*.17);c.fillStyle='#9a2230';c.fillRect(-w/2,-h/2+h*.17,w,h*.025);c.restore();
 c.beginPath();c.roundRect(-w*.12,-h/2+h*.035,w*.24,h*.035,h*.02);c.fillStyle='#1a120e';c.fill();// slot hole
 const pw=w*.68,ph=pw*1.05,py=-h/2+h*.24;idPhoto(name,-pw/2,py,pw,ph);
 if(detail==='full'){c.fillStyle='#1a120e';c.textAlign='center';c.textBaseline='middle';
  c.font=`bold ${h*.06}px Georgia`;c.fillText('PATCHWORK CO.',0,-h/2+h*.1);
  let fs=h*.085;c.font=`bold ${fs}px 'Liberation Sans Narrow',Arial`;while(c.measureText(name).width>w*.86&&fs>3){fs-=.5;c.font=`bold ${fs}px 'Liberation Sans Narrow',Arial`}c.fillText(name,0,py+ph+h*.075);
  c.fillStyle='#1a120e';let bx=-w*.36;const by=py+ph+h*.13;let s=7;while(bx<w*.36){const bw=w*(.008+((s=s*16807%2147483647)%3)*.006);c.fillRect(bx,by,bw,h*.06);bx+=bw+w*.012}}
 else{c.strokeStyle='#1a120e';c.lineWidth=Math.max(.6,lw);c.beginPath();c.moveTo(-w*.3,py+ph+h*.1);c.lineTo(w*.3,py+ph+h*.1);c.stroke()}
 c.restore()}
