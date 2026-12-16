// ---------------- units ----------------
let endWhy='',FXS=[],U=[],turn=1,phase='load',cueNext=null,log=[],pops=[],banners=[],clashNum=null,result=null,heroUsed=0,heroGuard=null,flash=null,pairs=new Map();
function mkUnit(key,side,i,nfoes,lvO){if(side==='ally'){const d=CH[key];const lv=charLv(key);const hp=hpAt(key,lv);return{key,side,n:d.n,lv,defM:d.defM,hp,mhp:hp,res:0,sr:d.spd,st:{},wx:[385,480,275][i],wy:[400,285,285][i],x:0,y:0,k:.72,slots:[],hand:[],deck:[]}}
 const d=EDEF[key],solo=nfoes===1;if(typeof SAVE!=='undefined'){SAVE.seen=SAVE.seen||{};SAVE.seen[key==='brat2'?'brat':key]=1}const lv=Math.min(ELVMAX,lvO||d.lv);const hp=eHpAt(key,lv);
 return{key:'E'+i,kind:key,side,n:d.n,lv,defM:d.defM||0,hp,mhp:hp,res:0,sr:d.spd.slice(),st:{},wx:solo?975:nfoes>3?[960,860,1070,1160,770][i]:[965,870,1075][i],wy:solo?360:nfoes>3?[405,290,290,410,410][i]:[400,285,285][i],x:0,y:0,k:.72,kb:.72,hy:d.hy,heads:d.heads,wk:d.wk,img:'E_'+key,pi:0,threat:d.threat,nsl:(typeof BCUR!=='undefined'&&BCUR&&BCUR.eslots)||d.slots||1,slots:[],orig:d.orig,jars:d.boss?4:0}}
function alive(side){return U.filter(u=>u.side===side&&u.hp>0)}
function pot(u,k){return u.st[k]?u.st[k].p:0}
function buffs(u){return Object.keys(u.st).filter(k=>!ST[k].d&&!ST[k].mech)}
function debuffs(u){return Object.keys(u.st).filter(k=>ST[k].d)}
function steady(u){return u.res>=25}
function shaken(u){return u.res<=-25}
function headsPct(u){const b=u.side==='ally'?50+u.res:u.heads;return Math.max(5,Math.min(95,b+(u.headsB||0)))}
function add(u,k,p,cnt,src){if(u.hp<=0)return;const s=ST[k];
 if(s.d&&u.st.Ward){u.st.Ward.c--;if(!u.st.Ward.c)delete u.st.Ward;pop(u,'Blocked','#f0d070');return}
 if(k==='Dread'&&u.key==='ps'&&u.side==='ally'&&eqId('ps')!=='ps_op')return;if(k==='Pledge'&&!isKeep(u))return;if(k==='Stun'&&u.stunImm)return;if(k==='Seated'&&(u.seatImm||u.st.Seated))return;
 const e=u.st[k];if(e){e.p=Math.min(s.pct?60:99,e.p+p);e.c=Math.min(99,e.c+cnt);if(e.c<=0)e.c=1}else{if(p<=0)return;u.st[k]={p,c:Math.max(1,cnt)}}if(['Bind','Haste','Seated'].includes(k)&&phase==='act')u.st[k].fresh=1;
 pop(u,k+' '+p,s.col,1)}
function pop(u,t,col,small){pops.push({x:u.x+(Math.random()*40-20),y:u.y-150-pops.filter(p=>p.u===u&&p.age<.4).length*22,t,col,age:0,small,u})}
function lg(t){log.push(t);if(window.LGALL)LGALL.push(turn+": "+t);if(log.length>5)log.shift()}
function gainRes(u,n){if(u.hp<=0)return;const o=u.res;u.res=Math.max(RMIN,Math.min(RMAX,u.res+n));if(u.res!==o)pop(u,(n>0?'+':'')+(u.res-o)+' Resolve',n>0?'#8ab8ff':'#b080ff',1)}
function loseRes(u,n){gainRes(u,-n)}
const WEAK={en:{type:{blunt:1.5},el:{air:1.3,api:.7}}};
function dmgMult(s,t,sk){let m=1;if(t.wk){m*=t.wk.type[sk.type]||1;m*=t.wk.el[sk.el]||1}
 m*=1+pot(s,'Strength')/100-pot(s,'Weakness')/100;m*=1+pot(t,'Fragile')/100-pot(t,'Protection')/100;return Math.max(.1,m)}
// one coin landing on a target
function coinHit(s,t,sk,x,power,bonus,cracked){const res={dmg:0,killed:0,erupt:0};if(t.hp<=0)return res;
 let m=dmgMult(s,t,sk)*(1+bonus)*(1+lvDmgMod(offLv(s,sk),defLv(t)));if(cracked&&!s.fullCrack)m*=.5;
 let crit=0;if(s.st.Poise&&Math.random()<pot(s,'Poise')*.05){crit=1;m*=1.5;s.st.Poise.c--;if(!s.st.Poise.c)delete s.st.Poise}
 let d=Math.max(1,Math.round(power*m));if(t.st.Fracture){d+=t.st.Fracture.p;t.st.Fracture.c--;if(!t.st.Fracture.c)delete t.st.Fracture}
 if(t.st.Shield){const a=Math.min(t.st.Shield.p,d);t.st.Shield.p-=a;d-=a;if(t.st.Shield.p<=0)delete t.st.Shield;if(a)pop(t,'-'+a+' Shield','#bfeaf6',1)}
 dmg(t,d,s,crit?'#ffe060':'#fff',crit);res.dmg=d;
 if(t.st.Dread&&t.hp>0){t.st.Dread.c--;if(t.st.Dread.c<=0){const p=t.st.Dread.p;delete t.st.Dread;res.erupt=1;pop(t,'Dread erupts','#b070e0');dmg(t,p*2,null,'#c090ff');loseRes(t,10);
   const w=U.find(v=>v.key==='wm'&&v.hp>0);if(w&&t.side==='enemy')add(w,'Poise',1,1,w)}}
 if(t.hp<=0)res.killed=1;return res}
function dmg(u,d,src,col='#fff',big){if(u.hp<=0||d<=0)return;if(window.DBG)DBG.push([src?src.n:'-',u.n,d]);u.hp=Math.max(0,u.hp-d);u.shake=.3;pops.push({x:u.x+(Math.random()*30-15),y:u.y-120,t:'-'+d,col,age:0,big:big?1.4:1,u});
 if(u.hp<=0){lg(u.n+' is defeated.');if(u.side==='ally')for(const a of alive('ally'))loseRes(a,10);else{for(const a of alive('enemy'))loseRes(a,10);if(u.orig){const o=U.find(v=>v.key===u.orig&&v.hp>0);if(o){add(o,'Fragile',10,1,u);pop(u,'Shatter!','#e8f4ff')}}}}
 else if(u.side==='ally'&&u.key!=='bd'&&eqId('bd')!=='bd_gk'&&!heroUsed&&u.hp<u.mhp*.25){const b=U.find(v=>v.key==='bd'&&v.hp>0);if(b){heroUsed=1;heroGuard=u;lg('The Hero Who Came: Baldric will guard '+u.n+'.');pop(b,'Hero!','#fff0a0')}}}
function newX(){return{clashP:0,coinP:0,baseP:0,cb:[0,0,0,0,0],heads:[],hitList:[],first:new Set()}}
function mkCoins(sk,allUnb){const n=sk.nc;return Array.from({length:n},(_,i)=>({unb:allUnb||sk.unb==='all'||(sk.unb||[]).includes(i),st:'ok',face:null}))}
function keyOf(sk){return Object.keys(SK).find(q=>SK[q]===sk)}
// Atk Weight: the main target plus (weight-1) more foes, nearest first
function targetsFor(s,sk,t){const foe=s.side==='ally'?'enemy':'ally';if(sk.tg==='enemy'){if(!t)return [];const w=sk.wt||1;if(w<=1)return [t];
  const o=alive(foe).filter(u=>u!==t).sort((a,b)=>Math.hypot(a.wx-t.wx,a.wy-t.wy)-Math.hypot(b.wx-t.wx,b.wy-t.wy));return [t].concat(o.slice(0,w-1))}
 return null}
// coins strike (after a won clash, unopposed, or cracked strike-back)
async function strike(s,sk,x,coins,tgList,bn){let h=0;const kills=[];const allT=[];
 for(let i=0;i<coins.length;i++){const cn=coins[i];if(cn.st==='broken')continue;if(s.hp<=0)break;
  sfxCoin(1);const hd=Math.random()*100<headsPct(s);cn.face=hd?'H':'T';const cracked=cn.st==='cracked';if(hd)h++;
  const power=sk.B+x.baseP+(sk.C+x.coinP)*h;if(bn)bn.power=power;
  const ts=sk.tg==='random'?[pick(alive(s.side==='ally'?'enemy':'ally'))].filter(Boolean):tgList.filter(t=>t&&t.hp>0);
  if(!ts.length)break;
  for(const t of ts){if(t.hp<=0)continue;if(!x.first.has(t)){x.first.add(t);idFirstHit(s,t);if(sk.hit1)sk.hit1(s,t,x)}
   const bonus=(x.cb[i]||0)+(sk.coinB?sk.coinB(s,t,x,i,hd&&!cracked):0);
   const r=coinHit(s,t,sk,x,power,bonus,cracked);FXS.push({kind:'hit',el:sk.el,type:sk.type,u:t,age:0,dur:.6,sd:1+Math.random()*1e6|0,big:power>=8});x.hitList.push(t);allT.push(t);
   if(sk.coin)sk.coin(s,t,x,i,hd&&!cracked);if(r.erupt&&sk.erupt)sk.erupt(s,t,x);if(r.killed)kills.push(t)}
  x.heads.push(hd);await sleep(360)}
 if(sk.after)sk.after(s,x);
 for(const t of kills){if(sk.kill)sk.kill(s,t,x);if(s.side==='ally')gainRes(s,10)}
 if(s.key==='ps'&&x.heads.length&&x.heads.every(v=>!v)){if(eqId('ps')!=='ps_op')gainRes(s,8)}
 if(s.cueBy&&allT.length){s.cueHit=1}
 return allT}
// ---------------- clash ----------------
function clashPower(side,flip){let h=0;for(const cn of side.coins){if(cn.st!=='ok'){cn.face=cn.st==='cracked'?'X':cn.face;continue}if(flip){cn.face=Math.random()*100<headsPct(side.u)?'H':'T'}if(cn.face==='H')h++}
 return side.sk.B+side.x.baseP+side.x.clashP+(side.u.clashB||0)+(side.vsM?2:0)+(side.lvB||0)+(side.sk.C+side.x.coinP)*h}
function loseCoin(side,all){for(const cn of side.coins){if(cn.st!=='ok')continue;cn.st=cn.unb&&!all?'cracked':'broken';cn.face=null;if(!all)return}}
function okCoins(side){return side.coins.filter(c=>c.st==='ok').length}
async function clash(A,Bs){// A,Bs: {u,sk,x,coins,role}
 lg('Clash! '+A.u.n+' ('+A.sk.n+') vs '+Bs.u.n+' ('+Bs.sk.n+')');
 const bA={u:A.u,sk:A.sk,coins:A.coins,power:null,age:0,side:A.u.side==='ally'?'L':'R'},bB={u:Bs.u,sk:Bs.sk,coins:Bs.coins,power:null,age:0,side:Bs.u.side==='ally'?'L':'R'};banners=[bA,bB];
 {const d=offLv(A.u,A.sk)-offLv(Bs.u,Bs.sk);A.lvB=d>0?Math.floor(d/3):0;Bs.lvB=d<0?Math.floor(-d/3):0;if(A.lvB)pop(A.u,'Offense Lv +'+A.lvB,'#ffd27a',1);if(Bs.lvB)pop(Bs.u,'Offense Lv +'+Bs.lvB,'#ffd27a',1)}
 let ties=0,round=0,last={A:0,B:0};
 while(okCoins(A)&&okCoins(Bs)&&round<15){round++;
  sfxCoin(2);const pa=clashPower(A,1),pb=clashPower(Bs,1);bA.power=pa;bB.power=pb;last={A:pa,B:pb};clashNum={a:pa,b:pb,age:0};
  await sleep(700);
  if(pa===pb){ties++;if(ties>=3){loseCoin(A);loseCoin(Bs);ties=0}continue}ties=0;
  const [W,L]=pa>pb?[A,Bs]:[Bs,A];
  if(round===1&&W.sk.sever){loseCoin(L,1);pop(L.u,'Severed!','#d8d8e8')}else loseCoin(L);
  if(L.u.ph2&&L.u.hp>0){dmg(L.u,5,null,'#cfe0ff');pop(L.u,'Silk tears','#cfe0ff',1)}
  await sleep(250)}
 clashNum=null;
 if(!okCoins(A)&&!okCoins(Bs))return {W:null};
 const W=okCoins(A)?A:Bs,L=W===A?Bs:A;
 pop(W.u,'Clash Win','#f0d070');
 if(W.u.side==='ally')gainRes(W.u,10);
 if(W.u.cueBy){add(W.u.cueBy,'Poise',2,1,W.u.cueBy);W.u.cueBy=null}
 if(W.hero)add(L.u,'Fracture',3,2,W.u)
 if(W.sk.win)W.sk.win(W.u,L.u,W.x);
 if(L.sk.lose)L.sk.lose(L.u,W.u,L.x);enemyLostClash(L.u);
 // outcomes by role
 if(W.role==='guard'){pop(L.u,'Blocked','#bfeaf6');lg(W.u.n+' blocks the attack.');await sleep(400);return {W}}
 if(W.role==='evade'){pop(W.u,'Evaded','#e0d0ff');add(W.u,'Poise',1,1,W.u);gainRes(W.u,5);lg(W.u.n+' evades.');await sleep(400);return {W}}
 if(L.role==='guard'){add(L.u,'Shield',last[L===A?'A':'B'],1,L.u)}
 for(const cn of W.coins)if(cn.st!=='broken')cn.face=null;
 const wb=W===A?bA:bB;await strike(W.u,W.sk,W.x,W.coins,[L.u],wb);
 // cracked coins strike back
 if(L.u.hp>0&&!L.u.st.Stun&&(L.role==='atk'||L.role==='counter')&&L.coins.some(c=>c.st==='cracked')){
  const lb=L===A?bA:bB;for(const cn of L.coins)if(cn.st==='cracked')cn.face=null;pop(L.u,'Cracked strike','#ff9aa0');
  const cr=L.coins.filter(c=>c.st==='cracked');await strike(L.u,L.sk,L.x,cr,[W.u],lb)}
 return {W}}
// ---------------- deck ----------------
function fullDeck(k){const l=LOAD[k],d=CH[k];return [l.t1,l.t1,l.t1,l.t2,l.t2,d.t3]}
function drawHand(u,n=1){while(u.hand.length<2*n){if(!u.deck.length)u.deck=shuffle(fullDeck(u.key));u.hand.push(u.deck.shift())}}
function chosenKey(sl){if(!sl)return null;if(sl.def)return CH[sl.u.key].def;return sl.ci>=0?sl.opts[sl.ci]:null}
