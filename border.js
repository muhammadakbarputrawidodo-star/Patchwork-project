// ===== Skill borders: octagon frames per element, 3 tiers + emblem =====
const BINK='#141216';
const ELEM={
 api:{name:'Api',col:'#d8342a',dk:'#6a1010',lt:'#ff8a5a'},
 air:{name:'Air',col:'#2a7ad8',dk:'#0c2a5a',lt:'#8ac8ff'},
 angin:{name:'Angin',col:'#8ccf8a',dk:'#2a5a30',lt:'#d8f4c8'},
 tanah:{name:'Tanah',col:'#a8743c',dk:'#4a2a10',lt:'#e0b880'},
 petir:{name:'Petir',col:'#f0c828',dk:'#6a5008',lt:'#fff0a0'},
 es:{name:'Es',col:'#bfe6f4',dk:'#3a6a80',lt:'#ffffff'},
 cahaya:{name:'Cahaya',col:'#f0d070',dk:'#7a5a18',lt:'#fff8d8'},
 bayangan:{name:'Bayangan',col:'#8a4ab0',dk:'#2a0c40',lt:'#d0a0f0'},
 netral:{name:'Passive',col:'#c8ccd4',dk:'#4a4e58',lt:'#ffffff'}};
function octPts(r){const p=[];for(let i=0;i<8;i++){const a=Math.PI/8+i*Math.PI/4;p.push([Math.cos(a)*r,Math.sin(a)*r])}return p}
function octPath(r){const p=new Path2D();octPts(r).forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));p.closePath();return p}
function band(r0,r1,E){const p=octPath(r0);const q=octPts(r1).reverse();p.moveTo(...q[0]);q.slice(1).forEach(v=>p.lineTo(...v));p.closePath();
 c.fillStyle=E.col;c.fill(p,'evenodd');
 // inner dark bevel
 c.save();c.clip(p,'evenodd');c.strokeStyle=E.dk;c.lineWidth=(r0-r1)*.7;c.stroke(octPath(r1));c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=2;c.stroke(octPath(r0-3));c.restore();
 c.lineWidth=4;c.strokeStyle=BINK;c.lineJoin='miter';c.stroke(octPath(r0));c.stroke(octPath(r1))}
// ---- element motifs (drawn around a point, size s) ----
function mF(p,col,lw=3.4){c.fillStyle=col;c.fill(p);c.lineWidth=lw;c.strokeStyle=BINK;c.lineJoin='round';c.stroke(p)}
const MOTIF={
 api(s,E){[[0,0,1],[-.5,.3,.7],[.5,.35,.6]].forEach(([dx,dy,k])=>{const p=new Path2D();const x=dx*s,y=dy*s,h=s*k;p.moveTo(x-h*.4,y+h*.3);p.quadraticCurveTo(x-h*.5,y-h*.4,x-h*.05,y-h);p.quadraticCurveTo(x+h*.05,y-h*.5,x+h*.25,y-h*.55);p.quadraticCurveTo(x+h*.55,y-h*.1,x+h*.4,y+h*.3);p.closePath();mF(p,E.col);
  const q=new Path2D();q.moveTo(x-h*.18,y+h*.25);q.quadraticCurveTo(x-h*.2,y-h*.2,x,y-h*.5);q.quadraticCurveTo(x+h*.25,y-h*.1,x+h*.18,y+h*.25);q.closePath();c.fillStyle=E.lt;c.fill(q)})},
 air(s,E){[[0,0,1],[.55,.35,.6]].forEach(([dx,dy,k])=>{const x=dx*s,y=dy*s,r=s*.5*k;const p=new Path2D();p.moveTo(x-r*1.4,y+r*.6);p.quadraticCurveTo(x-r*1.2,y-r*1.1,x+r*.2,y-r);p.quadraticCurveTo(x+r*1.1,y-r*.8,x+r*.8,y);p.quadraticCurveTo(x+r*.4,y+r*.5,x,y);p.quadraticCurveTo(x+r*.3,y-r*.4,x-r*.2,y-r*.3);p.quadraticCurveTo(x-r*.9,y,x-r*.4,y+r*.6);p.closePath();mF(p,E.col)});
  [[-.4,-.7,.16],[.1,-.85,.11]].forEach(([dx,dy,k])=>{const x=dx*s,y=dy*s,r=s*k;const p=new Path2D();p.moveTo(x,y-r*1.6);p.quadraticCurveTo(x+r,y,x,y+r);p.quadraticCurveTo(x-r,y,x,y-r*1.6);mF(p,E.lt,2.4)})},
 angin(s,E){c.save();c.lineCap='round';[[0,0,1],[.3,.45,.65]].forEach(([dx,dy,k])=>{const x=dx*s,y=dy*s,r=s*.45*k;c.strokeStyle=BINK;c.lineWidth=s*.16*k+4;c.beginPath();c.moveTo(x-r*1.8,y+r*.2);c.lineTo(x,y+r*.2);c.arc(x,y-r*.3,r*.5,Math.PI/2,-Math.PI,true);c.stroke();c.strokeStyle=E.col;c.lineWidth=s*.16*k;c.stroke()});c.restore();
  [[.5,-.55,0.9],[-.55,-.5,-.6]].forEach(([dx,dy,rot])=>{c.save();c.translate(dx*s,dy*s);c.rotate(rot);const p=new Path2D();p.moveTo(-s*.25,0);p.quadraticCurveTo(0,-s*.16,s*.25,0);p.quadraticCurveTo(0,s*.16,-s*.25,0);mF(p,E.lt,2.4);c.restore()})},
 tanah(s,E){[[0,0,1,.2],[-.55,.3,.6,-.4],[.5,.4,.55,.5]].forEach(([dx,dy,k,rot])=>{c.save();c.translate(dx*s,dy*s);c.rotate(rot);const h=s*.6*k;const p=new Path2D();p.moveTo(-h*.6,h*.4);p.lineTo(-h*.4,-h*.5);p.lineTo(h*.1,-h*.9);p.lineTo(h*.6,-h*.2);p.lineTo(h*.5,h*.45);p.closePath();mF(p,E.col);c.fillStyle=E.lt;c.beginPath();c.moveTo(-h*.4,-h*.5);c.lineTo(h*.1,-h*.9);c.lineTo(0,-h*.2);c.closePath();c.fill();c.strokeStyle=E.dk;c.lineWidth=2;c.beginPath();c.moveTo(-h*.1,h*.3);c.lineTo(h*.15,-h*.1);c.stroke();c.restore()})},
 petir(s,E){[[0,0,1,0],[-.55,.15,.6,-.5],[.55,.3,.55,.6]].forEach(([dx,dy,k,rot])=>{c.save();c.translate(dx*s,dy*s);c.rotate(rot);const h=s*k;const p=new Path2D();p.moveTo(h*.15,-h*.7);p.lineTo(-h*.3,h*.05);p.lineTo(-h*.02,h*.05);p.lineTo(-h*.18,h*.7);p.lineTo(h*.32,-h*.12);p.lineTo(h*.04,-h*.12);p.lineTo(h*.22,-h*.7);p.closePath();mF(p,E.col);c.restore()})},
 es(s,E){[[0,0,1,0],[-.5,.25,.55,-.7],[.5,.3,.6,.7],[.1,-.2,.45,.3]].forEach(([dx,dy,k,rot])=>{c.save();c.translate(dx*s,dy*s);c.rotate(rot);const h=s*.8*k;const p=new Path2D();p.moveTo(0,-h);p.lineTo(h*.22,0);p.lineTo(0,h*.45);p.lineTo(-h*.22,0);p.closePath();mF(p,E.col);c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.moveTo(0,-h*.8);c.lineTo(0,h*.3);c.stroke();c.restore()})},
 cahaya(s,E){c.save();for(let i=0;i<8;i++){const a=i/8*6.283,l=i%2?s*.55:s*.9;const p=new Path2D();p.moveTo(Math.cos(a-.3)*s*.3,Math.sin(a-.3)*s*.3);p.lineTo(Math.cos(a)*l,Math.sin(a)*l);p.lineTo(Math.cos(a+.3)*s*.3,Math.sin(a+.3)*s*.3);p.closePath();mF(p,E.col,2.6)}
  const C=new Path2D();C.arc(0,0,s*.32,0,7);mF(C,E.lt,3);c.restore()},
 bayangan(s,E){[[0,0,1,0],[-.5,.3,.7,-.6],[.45,.35,.65,.5]].forEach(([dx,dy,k,rot])=>{c.save();c.translate(dx*s,dy*s);c.rotate(rot);const h=s*k;const p=new Path2D();p.moveTo(-h*.3,h*.4);p.bezierCurveTo(-h*.5,-h*.1,h*.2,-h*.2,-h*.05,-h*.75);p.bezierCurveTo(h*.4,-h*.4,h*.5,h*.1,h*.3,h*.4);p.closePath();mF(p,E.col);c.restore()});
  c.fillStyle=E.lt;c.strokeStyle=BINK;c.lineWidth=2.4;c.beginPath();c.ellipse(0,s*.05,s*.2,s*.11,0,0,7);c.fill();c.stroke();c.fillStyle=BINK;c.beginPath();c.ellipse(0,s*.05,s*.06,s*.1,0,0,7);c.fill()},
 netral(s,E){const p=new Path2D();for(let i=0;i<8;i++){const a=i/8*6.283-Math.PI/2,r=i%2?s*.32:s*.75;p.lineTo(Math.cos(a)*r,Math.sin(a)*r)}p.closePath();mF(p,E.col)}};
function motifAt(el,x,y,s,rot=0){c.save();c.translate(x,y);c.rotate(rot);MOTIF[el](s,ELEM[el]);c.restore()}
// frame: R = outer radius. Corner of the octagon at top-right is at angle -22.5deg (vertex). Motifs sit on vertices.
function skillBorder(el,tier,R=100){const E=ELEM[el];const v=a=>[Math.cos(a)*R,Math.sin(a)*R];
 if(tier===1){band(R,R-16,E);const [x,y]=v(-Math.PI/8);motifAt(el,x,y,R*.3)}
 else if(tier===2){band(R,R-10,E);band(R-15,R-24,E);const [x,y]=v(-Math.PI/8);motifAt(el,x,y,R*.4);const [x2,y2]=v(Math.PI/8);motifAt(el,x2+4,y2,R*.24,.4)}
 else{band(R,R-9,E);band(R-14,R-23,E);
  [[-Math.PI/8,.5,0],[Math.PI/8,.3,.4],[Math.PI*7/8,.32,-.4],[Math.PI*9/8,.38,0],[Math.PI*5/8,.26,.8],[-Math.PI*5/8,.3,-.3],[Math.PI*3/8,.22,.6]].forEach(([a,k,rot])=>{const [x,y]=v(a);motifAt(el,x,y,R*k,rot)})}}
function emblem(el,s=60){const E=ELEM[el];c.save();const p=new Path2D();for(let i=0;i<10;i++){const a=i/10*6.283-Math.PI/2,r=i%2?s*.95:s*1.05;p.lineTo(Math.cos(a)*r,Math.sin(a)*r)}p.closePath();c.fillStyle=BINK;c.fill(p);MOTIF[el](s*1.02,E);c.restore()}
