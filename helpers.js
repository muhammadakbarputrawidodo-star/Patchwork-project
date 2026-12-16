
let c;const PI=Math.PI;
const mk=(w,h,f)=>{const k=document.createElement('canvas');k.width=w;k.height=h;f(k.getContext('2d'),w,h);return k};
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
// ---- texture tiles ----
const T={
 grain:mk(160,160,(x,w,h)=>{const im=x.createImageData(w,h);for(let i=0;i<im.data.length;i+=4){const v=170+rnd()*85;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255}x.putImageData(im,0,0);x.strokeStyle='rgba(90,80,70,.25)';for(let i=0;i<60;i++){x.lineWidth=1;x.beginPath();const a=rnd()*w,b=rnd()*h;x.moveTo(a,b);x.lineTo(a+rnd()*10-5,b+rnd()*10-5);x.stroke()}}),
 harle:mk(64,88,(x,w,h)=>{x.fillStyle='#5a2c6c';x.fillRect(0,0,w,h);x.fillStyle='#2b6a62';x.beginPath();x.moveTo(32,0);x.lineTo(64,44);x.lineTo(32,88);x.lineTo(0,44);x.closePath();x.fill();x.strokeStyle='rgba(225,190,110,.65)';x.lineWidth=2.5;x.stroke();x.fillStyle='rgba(225,190,110,.8)';[[32,0],[64,44],[32,88],[0,44]].forEach(([a,b])=>{x.beginPath();x.arc(a,b,3,0,7);x.fill()})}),
 stripes:mk(36,10,(x)=>{x.fillStyle='#3a2756';x.fillRect(0,0,18,10);x.fillStyle='#d8cdb4';x.fillRect(18,0,18,10)}),
 dots:mk(40,40,(x)=>{x.fillStyle='#e9e0cc';x.fillRect(0,0,40,40);x.fillStyle='#b02020';[[10,10,7],[30,30,7],[30,8,3],[8,30,3]].forEach(([a,b,r])=>{x.beginPath();x.arc(a,b,r,0,7);x.fill()})}),
 hazard:mk(40,40,(x)=>{x.fillStyle='#e0b020';x.fillRect(0,0,40,40);x.fillStyle='#161412';x.beginPath();x.moveTo(0,0);x.lineTo(20,0);x.lineTo(0,20);x.fill();x.beginPath();x.moveTo(40,0);x.lineTo(40,20);x.lineTo(20,40);x.lineTo(0,40);x.fill()}),
 scratch:mk(220,220,(x,w,h)=>{x.strokeStyle='rgba(230,235,240,.35)';for(let i=0;i<70;i++){x.lineWidth=rnd()*1.4+.3;x.beginPath();const a=rnd()*w,b=rnd()*h,l=10+rnd()*40,t=rnd()*PI;x.moveTo(a,b);x.lineTo(a+Math.cos(t)*l,b+Math.sin(t)*l);x.stroke()}}),
 rust:mk(260,260,(x,w,h)=>{for(let i=0;i<55;i++){const a=rnd()*w,b=rnd()*h,r=4+rnd()*22;const g=x.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,`rgba(${110+rnd()*40|0},${45+rnd()*20|0},15,.75)`);g.addColorStop(1,'rgba(110,45,15,0)');x.fillStyle=g;x.fillRect(a-r,b-r,r*2,r*2)}}),
 fabric:mk(8,8,(x)=>{x.fillStyle='rgba(0,0,0,.12)';x.fillRect(0,0,8,1);x.fillRect(0,4,8,1);x.fillStyle='rgba(255,255,255,.06)';x.fillRect(0,2,8,1)})
};
const pat=k=>c.createPattern(k,'repeat');
// ---- path helpers ----
const PS=s=>new Path2D(s);
const pE=(x,y,rx,ry,r=0)=>{const p=new Path2D();p.ellipse(x,y,rx,ry,r,0,2*PI);return p};
const pR=(x,y,w,h,r)=>{const p=new Path2D();p.roundRect(x,y,w,h,r);return p};
const pPoly=(a)=>{const p=new Path2D();p.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)p.lineTo(a[i],a[i+1]);p.closePath();return p};
const pCap=(x1,y1,x2,y2,r1,r2=r1)=>{const a=Math.atan2(y2-y1,x2-x1),p=new Path2D();p.arc(x2,y2,r2,a-PI/2,a+PI/2);p.arc(x1,y1,r1,a+PI/2,a+PI*1.5);p.closePath();return p};
// ---- shaded, outlined shape ----
function S(p,fill,o={}){c.save();c.fillStyle=fill;c.fill(p);c.save();c.clip(p);
 if(o.pat){c.globalAlpha=o.pa??1;c.fillStyle=pat(o.pat);c.fill(p);c.globalAlpha=1}
 if(o.pat2){c.globalAlpha=o.pa2??1;c.fillStyle=pat(o.pat2);c.fill(p);c.globalAlpha=1}
 if(o.sh){const[x0,y0,x1,y1]=o.sh;const g=c.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,`rgba(255,240,220,${o.hi??.25})`);g.addColorStop(.42,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${o.dk??.6})`);c.fillStyle=g;c.fill(p)}
 if(o.rad){const[x,y,r]=o.rad;const g=c.createRadialGradient(x,y,r*.05,x,y,r);g.addColorStop(0,`rgba(255,245,230,${o.hi??.3})`);g.addColorStop(.5,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${o.dk??.55})`);c.fillStyle=g;c.fill(p)}
 if(o.grime){for(let i=0;i<o.grime;i++){const b=o.gb;const x=b[0]+rnd()*b[2],y=b[1]+rnd()*b[3],r=6+rnd()*26;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(40,20,10,${.25+rnd()*.35})`);g.addColorStop(1,'rgba(40,20,10,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}}
 if(o.fn)o.fn();
 c.globalCompositeOperation='multiply';c.globalAlpha=o.ga??.45;c.fillStyle=pat(T.grain);c.fill(p);
 c.restore();
 if(o.ol!==false){c.lineJoin='round';c.lineCap='round';c.lineWidth=o.lw||5;c.strokeStyle=o.oc||'#120b0b';c.stroke(p)}c.restore()}
const line=(pts,col,w=3)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.stroke()};
const curve=(s,col,w=3)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.stroke(PS(s))};
function glow(x,y,r,col){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
function joint(x,y,rx,ry,n=3,rot=0){for(let i=0;i<n;i++)S(pE(x,y-ry*1.2+i*ry*1.2,rx,ry*.75,rot),'#6d7378',{sh:[x-rx,y,x+rx,y],hi:.35,dk:.6,lw:3,pat:T.scratch,pa:.6})}
function wire(x1,y1,x2,y2,col,sag=30,w=5){c.lineCap='round';c.strokeStyle='#0c0808';c.lineWidth=w+3;c.beginPath();c.moveTo(x1,y1);c.quadraticCurveTo((x1+x2)/2,Math.max(y1,y2)+sag,x2,y2);c.stroke();c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function spark(x,y,n=6,r=50){glow(x,y,r*1.4,'rgba(255,220,120,.5)');c.strokeStyle='#fff3b0';c.lineWidth=3;for(let i=0;i<n;i++){const a=rnd()*2*PI,l=r*(.4+rnd()*.6);c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a+.3)*l*.5,y+Math.sin(a+.3)*l*.5);c.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}}
function eyeball(x,y,r,iris,o={}){S(pE(x,y,r,r),'#efe9dc',{rad:[x-r*.4,y-r*.4,r*1.4],lw:4});
 S(pE(x+(o.dx||0),y+(o.dy||0),r*.55,r*.55),iris,{rad:[x-r*.2,y-r*.2,r*.7],lw:3});
 S(pE(x+(o.dx||0),y+(o.dy||0),r*.26,r*.26),'#050404',{ol:false});
 c.fillStyle='#fff';c.beginPath();c.arc(x+(o.dx||0)-r*.2,y+(o.dy||0)-r*.22,r*.13,0,7);c.fill();
 if(o.lid){const p=new Path2D();p.moveTo(x-r-2,y);p.arc(x,y,r+2,PI,0);p.lineTo(x+r+2,y-r*(1-o.lid)*2+r);p.closePath();
  const q=new Path2D();q.arc(x,y,r+3,PI,2*PI);q.lineTo(x+r+3,y-r+o.lid*r*2);q.quadraticCurveTo(x,y-r+o.lid*r*2+r*.25,x-r-3,y-r+o.lid*r*2);q.closePath();S(q,o.lidc||'#e3d8c4',{sh:[x,y-r,x,y+r],lw:4})}}
function bg(top,bot,name,sub,accent){const g=c.createLinearGradient(0,0,0,1200);g.addColorStop(0,top);g.addColorStop(1,bot);c.fillStyle=g;c.fillRect(0,0,900,1200);
 glow(450,420,560,accent);c.fillStyle='rgba(255,235,200,.05)';c.beginPath();c.moveTo(410,0);c.lineTo(490,0);c.lineTo(760,1140);c.lineTo(140,1140);c.fill();
 c.fillStyle='rgba(0,0,0,.55)';c.beginPath();c.ellipse(450,1128,260,34,0,0,7);c.fill()}
function label(name,sub){const g=c.createRadialGradient(450,560,300,450,560,900);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.75)');c.fillStyle=g;c.fillRect(0,0,900,1200);
 c.fillStyle='#000';c.globalAlpha=.6;c.fillRect(0,1140,900,60);c.globalAlpha=1;
 c.textAlign='left';c.fillStyle='#f0e6d2';c.font='bold 46px Georgia';c.fillText(name,36,1182);c.textAlign='right';c.fillStyle='#bba98f';c.font='italic 24px Georgia';c.fillText(sub,864,1180)}

