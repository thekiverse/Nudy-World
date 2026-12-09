/* ANYWAYS POOL — 8-ball trick shots (Websites by Ki, Nov 4 2026; table restyled to the ANYWAYS album cover 11:40 PM — Ki: "look more like the album cover"; Ki 12:09 PM: "Make an Anyways pool game… make sure the pool table look good… I want levels… trick shots with the 8-ball").
Replaces the old "Anyways 8-Ball" catch tile in the arcade and on the Anyways world. Own overlay, own canvas (rendered at devicePixelRatio).
Rules: drag back from the white ball to aim + set power, let go to shoot. Each level is one trick shot; a miss resets the table and costs a shot.
Stars: made on the 1st try = 3, 2nd = 2, later = 1. Progress: localStorage nw-pool; arcade best: nw-best-pool (total points); TOP 10 via NWLB. */
(function(root){
'use strict';
/* ---------------- physics (also runs in node for the level solver) ---------------- */
var W=500,H=1000,R=16;
var POCK={TL:[0,0],TR:[W,0],ML:[0,H/2],MR:[W,H/2],BL:[0,H],BR:[W,H]};
var PK=['TL','TR','ML','MR','BL','BR'];
function table(gaps){ /* gaps: per pocket half-mouth along each rail (corner) / half-gap (side) */
  var g=function(k,d){return (gaps&&gaps[k])||d}, CG=50, SG=36, J=18, segs=[];
  var tl=g('TL',CG),tr=g('TR',CG),bl=g('BL',CG),br=g('BR',CG),ml=g('ML',SG),mr=g('MR',SG);
  function S(a,b,c,d){segs.push([a,b,c,d])}
  S(tl,0,W-tr,0); S(bl,H,W-br,H);                     /* short rails */
  S(0,tl,0,H/2-ml); S(0,H/2+ml,0,H-bl);               /* left long rail */
  S(W,tr,W,H/2-mr); S(W,H/2+mr,W,H-br);               /* right long rail */
  /* corner jaws (45 degrees into the pocket) */
  S(tl,0,tl-J,-J); S(0,tl,-J,tl-J); S(W-tr,0,W-tr+J,-J); S(W,tr,W+J,tr-J);
  S(bl,H,bl-J,H+J); S(0,H-bl,-J,H-bl+J); S(W-br,H,W-br+J,H+J); S(W,H-br,W+J,H-br+J);
  /* side jaws */
  S(0,H/2-ml,-J,H/2-ml+5); S(0,H/2+ml,-J,H/2+ml-5); S(W,H/2-mr,W+J,H/2-mr+5); S(W,H/2+mr,W+J,H/2+mr-5);
  return {segs:segs,gaps:{TL:tl,TR:tr,BL:bl,BR:br,ML:ml,MR:mr}};
}
function mkBalls(L){
  var b=[{id:'cue',k:'cue',x:L.cue[0],y:L.cue[1]},{id:'8',k:'eight',x:L.eight[0],y:L.eight[1]}];
  (L.blk||[]).forEach(function(p,i){b.push({id:'b'+i,k:p[2]||'blk',n:p[3]||[3,2,5,6,4,7,1][i%7],x:p[0],y:p[1]})});
  b.forEach(function(o){o.vx=0;o.vy=0;o.in=null;o.q=[0,0,1];o.sink=0});
  /* spot faces up, tilted a touch so the number reads */
  b.forEach(function(o,i){var a=0.35+i*0.7;o.q=[Math.sin(a)*0.25,-Math.cos(a)*0.25,0.968]});
  return b;
}
function rot(o,dx,dy){var d=Math.sqrt(dx*dx+dy*dy);if(d<1e-6)return;var ax=-dy/d,ay=dx/d,th=d/R,c=Math.cos(th),s=Math.sin(th),q=o.q;
  /* Rodrigues around (ax,ay,0) */
  var dot=ax*q[0]+ay*q[1];var cx=ay*q[2],cy=-ax*q[2],cz=ax*q[1]-ay*q[0];
  var nx=q[0]*c+cx*s+ax*dot*(1-c),ny=q[1]*c+cy*s+ay*dot*(1-c),nz=q[2]*c+cz*s;var m=Math.sqrt(nx*nx+ny*ny+nz*nz)||1;o.q=[nx/m,ny/m,nz/m]}
var FA=150,FB=0.32,ER=0.8,EB=0.95,STOP=5;
/* one fixed step; ev collects events for the rules */
function step(st,dt){
  var B=st.balls,T=st.tab,i,j,o,p;
  for(i=0;i<B.length;i++){o=B[i];if(o.in)continue;var sp=Math.sqrt(o.vx*o.vx+o.vy*o.vy);if(sp<=0)continue;
    var ns=sp-(FA+FB*sp)*dt;if(ns<STOP)ns=0;var f=ns/sp;o.vx*=f;o.vy*=f;var dx=o.vx*dt,dy=o.vy*dt;o.x+=dx;o.y+=dy;if(st.vis)rot(o,dx,dy)}
  /* balls */
  for(i=0;i<B.length;i++){o=B[i];if(o.in)continue;for(j=i+1;j<B.length;j++){p=B[j];if(p.in)continue;
    var ex=p.x-o.x,ey=p.y-o.y,d2=ex*ex+ey*ey;if(d2>=4*R*R||d2<1e-9)continue;var d=Math.sqrt(d2),nx=ex/d,ny=ey/d;
    var rv=(o.vx-p.vx)*nx+(o.vy-p.vy)*ny;var ov=2*R-d;o.x-=nx*ov/2;o.y-=ny*ov/2;p.x+=nx*ov/2;p.y+=ny*ov/2;
    if(rv>0){var im=rv*(1+EB)/2;o.vx-=im*nx;o.vy-=im*ny;p.vx+=im*nx;p.vy+=im*ny;st.ev.push({t:'hit',a:o.id,b:p.id,v:rv})}}}
  /* cushions */
  for(i=0;i<B.length;i++){o=B[i];if(o.in)continue;for(j=0;j<T.segs.length;j++){var s=T.segs[j],sx=s[2]-s[0],sy=s[3]-s[1],l2=sx*sx+sy*sy;
    var t=((o.x-s[0])*sx+(o.y-s[1])*sy)/l2;t=t<0?0:t>1?1:t;var qx=s[0]+sx*t,qy=s[1]+sy*t,ddx=o.x-qx,ddy=o.y-qy,dd=ddx*ddx+ddy*ddy;
    if(dd>=R*R||dd<1e-9)continue;var dl=Math.sqrt(dd),mx=ddx/dl,my=ddy/dl,vn=o.vx*mx+o.vy*my;o.x=qx+mx*R;o.y=qy+my*R;
    if(vn<0){o.vx-=(1+ER)*vn*mx;o.vy-=(1+ER)*vn*my;/* a little grip on the rail */var tx=-my,ty=mx,vt=o.vx*tx+o.vy*ty;o.vx-=vt*0.06*tx;o.vy-=vt*0.06*ty;st.ev.push({t:'rail',a:o.id,v:-vn})}}}
  /* pockets: the ball center leaves the bed through a mouth */
  for(i=0;i<B.length;i++){o=B[i];if(o.in)continue;var out=o.x<-R*0.55||o.x>W+R*0.55||o.y<-R*0.55||o.y>H+R*0.55,best=null,bd=1e9;
    for(j=0;j<6;j++){var P=POCK[PK[j]],qd=(o.x-P[0])*(o.x-P[0])+(o.y-P[1])*(o.y-P[1]);if(qd<bd){bd=qd;best=PK[j]}}
    var isC=best!=='ML'&&best!=='MR';if(out||(isC&&bd<(R*1.05)*(R*1.05))){o.in=best;o.vx*=0.4;o.vy*=0.4;st.ev.push({t:'pot',a:o.id,p:best})}}
}
function moving(st){for(var i=0;i<st.balls.length;i++){var o=st.balls[i];if(!o.in&&(o.vx||o.vy))return true}return false}
/* rules for one shot from its event list */
function judge(L,ev){
  var first=null,cueRails=0,eightRails=0,pot8=null,scratch=false,touched=false,i,e;
  for(i=0;i<ev.length;i++){e=ev[i];
    if(e.t==='hit'&&(e.a==='cue'||e.b==='cue')&&!first)first=e.a==='cue'?e.b:e.a;
    if(e.t==='hit'&&L.hands!=null&&(e.a==='b'+L.hands||e.b==='b'+L.hands))touched=true;
    if(e.t==='rail'&&e.a==='cue'&&!first)cueRails++;
    if(e.t==='rail'&&e.a==='8'&&!pot8)eightRails++;
    if(e.t==='pot'&&e.a==='8')pot8=e.p;
    if(e.t==='pot'&&e.a==='cue')scratch=true}
  var r={ok:false,why:''};
  if(!first){r.why='Missed everything';return r}
  if(L.first&&first!==L.first){r.why=L.first==='8'?'Hit the 8 first':'Hit the '+numOf(L,L.first)+'-ball first';return r}
  if(L.kick&&cueRails<L.kick){r.why='The white has to hit a rail first';return r}
  if(touched){r.why='You touched the gold ball';return r}
  if(!pot8){r.why='No good. Run it back';return r}
  if(L.pockets&&L.pockets.indexOf(pot8)<0){r.why='Wrong pocket';return r}
  if(L.bank&&eightRails<L.bank){r.why=L.bank>1?'It has to hit 2 rails first':'Bank it: hit a rail first';return r}
  if(scratch){r.why='Scratch! The white went in';return r}
  r.ok=true;return r;
}
function numOf(L,id){var i=+String(id).slice(1);var b=(L.blk||[])[i];return b?(b[3]||[3,2,5,6,4,7,1][i%7]):''}
function sim(L,ang,pow,maxT){var st={balls:mkBalls(L),tab:table(L.gaps),ev:[],vis:false},c=st.balls[0];c.vx=Math.cos(ang)*pow;c.vy=Math.sin(ang)*pow;
  var t=0,dt=1/240;maxT=maxT||14;while(t<maxT){step(st,dt);t+=dt;if(!moving(st))break}return {r:judge(L,st.ev),st:st,t:t}}
var MAXV=2300;
/* ---------------- levels ---------------- */
var LEVELS=[
 {n:'STRAIGHT IN',g:'Sink the 8 in any pocket',cue:[200,500],eight:[355,500],shots:5},
 {n:'CORNER POCKET',g:'Sink the 8 in any pocket',cue:[300,640],eight:[165,352],shots:5},
 {n:'CUT IT',g:'Clip the 8 into the corner',cue:[260,620],eight:[400,200],shots:5},
 {n:'GO AROUND',g:'The wall blocks you. Bank the white around it',cue:[250,880],eight:[420,130],blk:[[300,520],[334,520],[368,520],[266,520],[402,520]],shots:5},
 {n:'THE GAP',g:'Shoot through the gap, sink the 8',cue:[250,880],eight:[120,200],blk:[[160,520],[240,520],[40,520],[335,520]],shots:5},
 {n:'HANDS OFF',g:'Sink the 8. Don\u2019t touch the gold ball',cue:[250,820],eight:[250,420],blk:[[250,230,'gold',9]],hands:0,shots:5},
 {n:'KICK SHOT',g:'The white hits a rail first, then sinks the 8',cue:[380,800],eight:[110,190],kick:1,shots:5},
 {n:'BANK IT',g:'Bank the 8 off a rail, then in',cue:[300,520],eight:[250,180],bank:1,shots:5},
 {n:'COMBO',g:'Hit the 3 into the 8, the 8 goes in',cue:[302,610],eight:[100,200],blk:[[168,336,'blk',3]],first:'b0',shots:5},
 {n:'CALL IT',g:'Sink the 8 in the glowing pocket only',cue:[360,330],eight:[230,660],pockets:['BL'],shots:5},
 {n:'TWO-RAIL BANK',g:'The 8 hits 2 rails, then goes in',cue:[250,780],eight:[250,470],bank:2,shots:6},
 {n:'TIGHT POCKET',g:'One small pocket. Thread it',cue:[200,720],eight:[370,250],pockets:['TR'],gaps:{TR:34},shots:5},
 {n:'BANK THE CALL',g:'Bank the 8 into a glowing pocket',cue:[250,850],eight:[330,560],bank:1,pockets:['TL','BL'],blk:[[200,420],[150,700]],shots:6},
 {n:'ANYWAYS..!?',g:'Hit the 6 first, sink the 8 in a glowing pocket',cue:[250,880],eight:[380,330],blk:[[300,560,'blk',6],[120,300],[190,240]],first:'b0',pockets:['TL','ML','TR'],shots:6}
];
var API={W:W,H:H,R:R,POCK:POCK,PK:PK,table:table,mkBalls:mkBalls,step:step,moving:moving,judge:judge,sim:sim,LEVELS:LEVELS,MAXV:MAXV};
if(typeof module!=='undefined'&&module.exports){module.exports=API}
if(typeof window==='undefined')return;
root.NWPoolPhys=API;

/* ---------------- game UI ---------------- */
var IM={},KEY='pool',RW=44,CU=13,TAU=Math.PI*2,doc=document;
var SAVE='nw-pool';
function load(){try{var j=JSON.parse(localStorage.getItem(SAVE)||'{}');return {u:j.u||1,s:j.s||[],p:j.p||[]}}catch(e){return {u:1,s:[],p:[]}}}
function save(d){try{localStorage.setItem(SAVE,JSON.stringify(d))}catch(e){}var t=0;for(var i=0;i<d.p.length;i++)t+=(+d.p[i]||0);var b=+(localStorage.getItem('nw-best-'+KEY)||0);if(t>b){try{localStorage.setItem('nw-best-'+KEY,t)}catch(e){}}return t}
function total(d){var t=0;for(var i=0;i<d.p.length;i++)t+=(+d.p[i]||0);return t}
var ICON='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><defs><radialGradient id="f" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#c2c2bf"/><stop offset="1" stop-color="#8a8a87"/></radialGradient><radialGradient id="b" cx="36%" cy="32%" r="70%"><stop offset="0" stop-color="#6a6a6a"/><stop offset=".35" stop-color="#1b1b1b"/><stop offset="1" stop-color="#000"/></radialGradient></defs><rect x="6" y="6" width="116" height="116" rx="22" fill="#262626"/><rect x="16" y="16" width="96" height="96" rx="12" fill="url(#f)"/><circle cx="22" cy="22" r="8" fill="#050505"/><circle cx="106" cy="22" r="8" fill="#050505"/><circle cx="22" cy="106" r="8" fill="#050505"/><circle cx="106" cy="106" r="8" fill="#050505"/><ellipse cx="68" cy="72" rx="30" ry="9" fill="rgba(0,0,0,.35)"/><circle cx="64" cy="62" r="30" fill="url(#b)"/><circle cx="60" cy="56" r="13" fill="#f6f3ea"/><text x="60" y="62" font-family="Arial Black,Arial" font-weight="900" font-size="17" text-anchor="middle" fill="#111">8</text><ellipse cx="52" cy="44" rx="9" ry="5" fill="rgba(255,255,255,.55)" transform="rotate(-30 52 44)"/></svg>');
/* register: the pool tile takes the old 8-ball tile's place */
function register(){
  var G=window.NWGAMES;if(!G)return;
  var me={t:'Anyways Pool',ic:'<img class="apl-tic" src="'+ICON+'" width="128" height="128" alt="">',d:'8-ball trick shots. 14 levels.',bg:'linear-gradient(140deg,#1f1f1f,#5a5a58)'};
  if(!G[KEY]){var ks=Object.keys(G),had=ks.indexOf('eightball')>=0,cp={};ks.forEach(function(k){cp[k]=G[k]});ks.forEach(function(k){delete G[k]});
    ks.forEach(function(k){if(k==='eightball')G[KEY]=me;else G[k]=cp[k]});if(!had)G[KEY]=me}
  delete G.eightball;
  if(window.NW_ERAGAMES)delete window.NW_ERAGAMES.eightball; /* nw-eragames re-mounts every key it holds */
  var WG=window.NW_WG;if(WG)for(var k in WG){var a=WG[k];if(a&&a.indexOf){var i=a.indexOf('eightball');if(i>=0)a[i]=KEY}}
  window.NWC=window.NWC||{};window.NWC[KEY]=function(){open()};window.NWC.eightball=function(){open()};
}
register();
if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',register);

/* tiles already on the page (rendered before this file ran) become the pool tile */
function fixDom(){var els=doc.querySelectorAll('[data-game="eightball"]');if(!els.length)return;var g=(window.NWGAMES||{})[KEY];if(!g)return;var b=+(localStorage.getItem('nw-best-'+KEY)||0);
  els.forEach(function(e){if(e.parentNode&&e.parentNode.querySelector('[data-game="'+KEY+'"]')){e.remove();return}e.setAttribute('data-game',KEY);var ic=e.querySelector('.ic');if(ic)ic.innerHTML=g.ic;var t=e.querySelector('b');if(t)t.textContent=g.t;var d=e.querySelector('small');if(d)d.textContent=g.d;
    if(e.classList.contains('gtile'))e.style.background=g.bg;var s=e.querySelector('.best');if(s){if(b)s.textContent='BEST '+b.toLocaleString();else s.remove()}})}
function watch(){fixDom();try{new MutationObserver(function(){if(doc.querySelector('[data-game="eightball"]'))fixDom()}).observe(doc.getElementById('app')||doc.body,{childList:true,subtree:true})}catch(e){}}
if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',watch);else watch();
/* ---------- overlay ---------- */
var ov,cv,cx,bgc,wrap,tip,st=null,data=load(),li=0,raf=0,last=0,dpr=1,sc=1,L,tab,balls,aim={on:false,a:-Math.PI/2,t:-Math.PI/2,p:0,snap:true},phase='aim',tries=0,shots=0,msgT=0,fx=[],tipOn=true,shotEv=[],settle=0;
function el(h){var d=doc.createElement('div');d.innerHTML=h;return d.firstChild}
function build(){
  if(ov)return;
  ov=el('<div class="apl-ov" role="dialog" aria-label="Anyways Pool">'+
   '<div class="apl-tip" id="apl-tip"><span>\u261D\uFE0F Drag back from the white ball to shoot</span></div>'+
   '<div class="apl-hud"><button type="button" class="apl-x" aria-label="Close">\u2715</button>'+
    '<div class="apl-lv"><b id="apl-lvn">LEVEL 1</b><small id="apl-lvt">STRAIGHT IN</small></div>'+
    '<div class="apl-sh"><div id="apl-shots"></div><small>SHOTS</small></div></div>'+
   '<div class="apl-wrap" id="apl-wrap"><canvas id="apl-cv"></canvas>'+
    '<div class="apl-lvls" id="apl-lvls" hidden><div class="apl-lvh"><b>LEVELS</b><span id="apl-tot"></span><button type="button" class="apl-lx" aria-label="Close levels">\u2715</button></div><div class="apl-grid" id="apl-grid"></div><button type="button" class="apl-top" id="apl-top">\uD83C\uDFC6 TOP 10</button></div></div>'+
   '<div class="apl-bar"><div class="apl-msg" id="apl-msg"></div><div class="apl-btns"><button type="button" class="apl-b" id="apl-retry" aria-label="Reset the table">\u21BA</button><button type="button" class="apl-b" id="apl-lvb" aria-label="Levels">\u25A6</button><button type="button" class="apl-go" id="apl-next" hidden>NEXT \u203A</button></div></div>'+
  '</div>');
  doc.body.appendChild(ov);
  cv=ov.querySelector('#apl-cv');cx=cv.getContext('2d');loadArt();wrap=ov.querySelector('#apl-wrap');tip=ov.querySelector('#apl-tip');
  ov.querySelector('.apl-x').addEventListener('click',close);
  ov.querySelector('#apl-retry').addEventListener('click',function(){if(phase==='roll')return;start(li,true)});
  ov.querySelector('#apl-lvb').addEventListener('click',function(){showLevels(true)});
  ov.querySelector('.apl-lx').addEventListener('click',function(){showLevels(false)});
  ov.querySelector('#apl-top').addEventListener('click',function(){try{window.NWLB&&NWLB.open(KEY)}catch(e){}});
  ov.querySelector('#apl-next').addEventListener('click',function(){if(phase==='out'){start(li);return}if(li+1<LEVELS.length)start(li+1);else{showLevels(true)}});
  /* the first tap anywhere hides the tip; on the table that same tap starts the aim */
  ov.addEventListener('pointerdown',hideTip,true);
  wrap.addEventListener('pointerdown',down);wrap.addEventListener('pointermove',move);wrap.addEventListener('pointerup',up);wrap.addEventListener('pointercancel',function(){aim.on=false});
  doc.addEventListener('keydown',function(e){if(!ov.classList.contains('on'))return;if(e.key==='Escape')close()});
  addEventListener('resize',function(){if(ov.classList.contains('on'))fit()});
}
function hideTip(){if(!tipOn)return;tipOn=false;tip.classList.add('off')}
function open(){
  build();data=load();ov.classList.add('on');doc.body.style.overflow='hidden';tipOn=true;tip.classList.remove('off');
  try{window.dispatchEvent(new CustomEvent('nw:pool-open'))}catch(e){}
  var n=Math.min(data.u,LEVELS.length)-1;start(n);fit();cancelAnimationFrame(raf);last=0;raf=requestAnimationFrame(loop);
}
function close(){if(!ov)return;ov.classList.remove('on');doc.body.style.overflow='';cancelAnimationFrame(raf);raf=0;
  try{window.dispatchEvent(new CustomEvent('arcade:close'))}catch(e){}
  var b=+(localStorage.getItem('nw-best-'+KEY)||0);if(b)doc.querySelectorAll('[data-game="'+KEY+'"]').forEach(function(l){var s=l.querySelector('.best');if(!s){s=doc.createElement('span');s.className='best';l.appendChild(s)}s.textContent='BEST '+b.toLocaleString()})}
function start(n,keepTries){
  li=n;L=LEVELS[li];tab=table(L.gaps);balls=mkBalls(L);phase='aim';aim.on=false;aim.p=0;aim.snap=true;fx=[];shotEv=[];
  if(!keepTries){tries=0;shots=L.shots}else if(shots<=0){tries=0;shots=L.shots}
  aim.a=aim.t=Math.atan2(L.eight[1]-L.cue[1],L.eight[0]-L.cue[0]);
  ov.querySelector('#apl-lvn').textContent='LEVEL '+(li+1);
  var s=data.s[li]||0;ov.querySelector('#apl-lvt').innerHTML=esc(L.n)+(s?' <i>'+stars(s)+'</i>':'');
  ov.querySelector('.apl-lv').classList.remove('pop');void ov.querySelector('.apl-lv').offsetWidth;ov.querySelector('.apl-lv').classList.add('pop');
  ov.querySelector('#apl-next').hidden=true;showLevels(false);drawShots();say(L.g,'');
}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function stars(n){var h='';for(var i=0;i<3;i++)h+=i<n?'\u2605':'\u2606';return h}
function drawShots(){var h='';for(var i=0;i<L.shots;i++)h+='<i class="'+(i<shots?'on':'')+'"></i>';ov.querySelector('#apl-shots').innerHTML=h}
function say(t,cls){var m=ov.querySelector('#apl-msg');m.className='apl-msg '+(cls||'');m.innerHTML=t}
function showLevels(on){var p=ov.querySelector('#apl-lvls');if(!on){p.hidden=true;return}
  data=load();var h='';for(var i=0;i<LEVELS.length;i++){var lock=i+1>data.u;h+='<button type="button" class="apl-lb'+(lock?' lock':'')+(i===li?' cur':'')+'" data-i="'+i+'"'+(lock?' disabled':'')+'><b>'+(lock?'\uD83D\uDD12':(i+1))+'</b><small>'+(lock?'':stars(data.s[i]||0))+'</small></button>'}
  var g=ov.querySelector('#apl-grid');g.innerHTML=h;ov.querySelector('#apl-tot').textContent=total(data).toLocaleString()+' PTS';
  g.querySelectorAll('.apl-lb').forEach(function(b){b.addEventListener('click',function(){start(+b.getAttribute('data-i'))})});p.hidden=false}
/* ---------- sizing + the table art (pre-rendered once per size) ---------- */
function fit(){
  var cw=wrap.clientWidth,ch=wrap.clientHeight;if(!cw||!ch)return;dpr=Math.min(window.devicePixelRatio||1,3);
  var TW=W+2*RW,TH=H+2*RW;sc=Math.min((cw-28)/TW,(ch-16)/TH);var w=Math.floor(TW*sc),h=Math.floor(TH*sc);
  cv.style.width=w+'px';cv.style.height=h+'px';cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);
  bgc=doc.createElement('canvas');bgc.width=cv.width;bgc.height=cv.height;var x=bgc.getContext('2d');x.setTransform(sc*dpr,0,0,sc*dpr,RW*sc*dpr,RW*sc*dpr);art(x);
}
function rr(x,X,Y,w,h,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()}
function rnd(i){var s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)}
function pocketGeo(k){var P=POCK[k],side=k==='ML'||k==='MR',g=tab.gaps[k],sx=P[0]===0?-1:1,sy=P[1]===0?-1:P[1]===H?1:0;
  var r=side?g*0.72:g*0.6,o=side?10:9;return {x:P[0]+sx*o,y:P[1]+sy*o,r:r,side:side}}
function loadArt(){if(IM.hands)return;[['hands','img/apl-hands.webp'],['title','img/t/anyways-title-light.webp'],['print','img/t/anyways-title.webp']].forEach(function(p){var im=new Image();im.decoding='async';im.onload=function(){im.ok=1;if(ov&&ov.classList.contains('on'))fit()};im.src=p[1];IM[p[0]]=im});
  try{doc.fonts&&doc.fonts.load('40px Creepster').then(function(){if(ov&&ov.classList.contains('on'))fit()})}catch(e){}}
/* table art = the ANYWAYS cover (Nov 4 2026 11:33 PM, Ki: "look more like the album cover"): black-and-white photocopy, grey xerox paper (#dcdcda),
   charcoal ink (#363636 / #232323), toner speckle, drippy hand lettering, the skeleton hands holding the 8-ball (cut from the real cover). */
/* ANYWAYS POOL (Noir Album-Cover Luxury, Nov 26 2026) — Jet-Black Obsidian Rails, Brushed Chrome/Silver Castings & Sights, Charcoal-Slate Velvet Baize with Anyways Skeleton Hands & Logo */
var CV={rail0:'#252529',rail1:'#111114',rail2:'#323238',chr0:'#ffffff',chr1:'#c8cbd4',chr2:'#62646c',felt0:'#58585d',felt1:'#3e3e42',felt2:'#262629',felt3:'#141417'};
function woodGrain(x,X,Y,w,h,seed){
  x.save();
  for(var i=0;i<34;i++){
    var t=i/34,py=Y+t*h+(rnd(seed+i*3)-.5)*6;
    x.strokeStyle=i%3?'rgba(0,0,0,'+(0.18+rnd(seed+i*7)*0.22).toFixed(2)+')':'rgba(255,255,255,'+(0.04+rnd(seed+i*9)*0.06).toFixed(2)+')';
    x.lineWidth=1+rnd(seed+i*5)*2.0;
    x.beginPath();x.moveTo(X,py);x.bezierCurveTo(X+w*.33,py+(rnd(seed+i*11)-.5)*14,X+w*.66,py+(rnd(seed+i*13)-.5)*14,X+w,py+(rnd(seed+i*17)-.5)*6);x.stroke();
  }
  x.restore();
}
function chromePlate(x,cx0,cy0,rad,a0,a1){
  var g=x.createLinearGradient(cx0-rad,cy0-rad,cx0+rad,cy0+rad);
  g.addColorStop(0,'#52545c');g.addColorStop(.32,CV.chr1);g.addColorStop(.52,CV.chr0);g.addColorStop(.72,'#9b9ea8');g.addColorStop(1,'#383a40');
  x.save();x.fillStyle=g;x.beginPath();x.arc(cx0,cy0,rad,a0,a1);x.lineTo(cx0,cy0);x.closePath();x.fill();
  x.strokeStyle='rgba(255,255,255,.72)';x.lineWidth=1.4;x.beginPath();x.arc(cx0,cy0,rad-.8,a0,a1);x.stroke();
  x.restore();
}
function art(x){
  var TWd=W+2*RW,THd=H+2*RW;
  x.save();x.shadowColor='rgba(0,0,0,.85)';x.shadowBlur=30;x.shadowOffsetY=12;rr(x,-RW,-RW,TWd,THd,26);x.fillStyle='#08080a';x.fill();x.restore();
  var wg=x.createLinearGradient(-RW,-RW,W+RW,H+RW);
  wg.addColorStop(0,'#2b2b30');wg.addColorStop(.28,'#131316');wg.addColorStop(.52,'#34343a');wg.addColorStop(.78,'#101013');wg.addColorStop(1,'#232327');
  rr(x,-RW,-RW,TWd,THd,26);x.fillStyle=wg;x.fill();
  x.save();rr(x,-RW,-RW,TWd,THd,26);x.clip();
  woodGrain(x,-RW,-RW,TWd,THd,41);
  var rshine=x.createRadialGradient(W/2,H*.38,80,W/2,H*.45,H*.75);
  rshine.addColorStop(0,'rgba(240,242,250,.18)');rshine.addColorStop(.55,'rgba(210,214,225,.05)');rshine.addColorStop(1,'rgba(0,0,0,.44)');
  x.fillStyle=rshine;x.fillRect(-RW,-RW,TWd,THd);
  var cR=58;
  chromePlate(x,-RW+18,-RW+18,cR,0,Math.PI*.55);
  chromePlate(x,W+RW-18,-RW+18,cR,Math.PI*.45,Math.PI);
  chromePlate(x,-RW+18,H+RW-18,cR,-Math.PI*.55,0);
  chromePlate(x,W+RW-18,H+RW-18,cR,Math.PI,Math.PI*1.55);
  var sg1=x.createLinearGradient(-RW,H/2-40,-RW+44,H/2+40);
  sg1.addColorStop(0,'#5c5e66');sg1.addColorStop(.48,CV.chr0);sg1.addColorStop(1,'#4d4f57');
  x.fillStyle=sg1;rr(x,-RW-4,H/2-44,34,88,12);x.fill();rr(x,W+RW-30,H/2-44,34,88,12);x.fill();
  x.restore();
  rr(x,-RW+1.5,-RW+1.5,TWd-3,THd-3,25);x.strokeStyle='rgba(226,230,238,.72)';x.lineWidth=2.5;x.stroke();
  rr(x,-RW+6,-RW+6,TWd-12,THd-12,21);x.strokeStyle='rgba(255,255,255,.22)';x.lineWidth=1;x.stroke();
  rr(x,-CU-4,-CU-4,W+2*CU+8,H+2*CU+8,8);x.strokeStyle='rgba(215,220,230,.50)';x.lineWidth=1.8;x.stroke();
  var dm=function(X,Y,vert){
    x.save();x.translate(X,Y);
    x.fillStyle='rgba(0,0,0,.65)';x.beginPath();if(vert){x.moveTo(0,-8.5);x.lineTo(5,0);x.lineTo(0,8.5);x.lineTo(-5,0)}else{x.moveTo(-8.5,0);x.lineTo(0,5);x.lineTo(8.5,0);x.lineTo(0,-5)}x.closePath();x.fill();
    var dg=x.createLinearGradient(-5,-6,5,6);dg.addColorStop(0,'#ffffff');dg.addColorStop(.5,'#cfd2da');dg.addColorStop(1,'#7a7d86');
    x.fillStyle=dg;x.beginPath();if(vert){x.moveTo(0,-6.8);x.lineTo(3.8,0);x.lineTo(0,6.8);x.lineTo(-3.8,0)}else{x.moveTo(-6.8,0);x.lineTo(0,3.8);x.lineTo(6.8,0);x.lineTo(0,-3.8)}x.closePath();x.fill();
    x.restore();
  };
  var mid=-(RW+CU)/2-1;
  for(var i=1;i<8;i++){if(i===4)continue;dm(mid,H*i/8,1);dm(W-mid,H*i/8,1)}
  for(i=1;i<4;i++){dm(W*i/4,mid,0);dm(W*i/4,H-mid,0)}
  /* Head rail obsidian-chrome plaque: YOUNG NUDY */
  x.save();
  var plW=210,plH=30,plX=W/2-plW/2,plY=-RW*.5-plH/2-1;
  var plg=x.createLinearGradient(plX,plY,plX,plY+plH);
  plg.addColorStop(0,'#242428');plg.addColorStop(.5,'#0d0d10');plg.addColorStop(1,'#26262b');
  rr(x,plX,plY,plW,plH,7);x.fillStyle=plg;x.fill();
  x.strokeStyle='rgba(230,234,242,.78)';x.lineWidth=1.5;x.stroke();
  x.fillStyle='#ffffff';[[plX+9,plY+plH/2],[plX+plW-9,plY+plH/2]].forEach(function(pt){x.beginPath();x.arc(pt[0],pt[1],2.2,0,TAU);x.fill()});
  x.textAlign='center';x.textBaseline='middle';
  var tg=x.createLinearGradient(0,plY,0,plY+plH);tg.addColorStop(0,'#ffffff');tg.addColorStop(.55,'#d9dce3');tg.addColorStop(1,'#969aa4');
  x.fillStyle=tg;x.shadowColor='rgba(255,255,255,.38)';x.shadowBlur=8;
  x.font='25px Creepster,"Permanent Marker",Anton,sans-serif';
  if(x.letterSpacing!==undefined)x.letterSpacing='3px';
  x.fillText('YOUNG NUDY',W/2,-RW*.48);x.restore();
  var t=IM.title;
  if(t&&t.ok){x.save();var th=29,tw=th*706/262;x.shadowColor='rgba(255,255,255,.38)';x.shadowBlur=8;x.drawImage(t,0,0,706,262,W/2-tw/2,H+RW*.5-th/2+1,tw,th);x.restore()}
  else{x.save();x.font='25px "Permanent Marker",Anton,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#f4f4f6';x.fillText('anyways..!?',W/2,H+RW*.5);x.restore()}
  /* Beveled dark slate cushions */
  var cg=x.createLinearGradient(0,-CU,0,H+CU);
  cg.addColorStop(0,'#303034');cg.addColorStop(.5,'#232327');cg.addColorStop(1,'#18181b');
  x.fillStyle=cg;x.fillRect(-CU,-CU,W+2*CU,H+2*CU);
  /* Charcoal-slate velvet baize felt matching the ANYWAYS black/grey album cover */
  var fg=x.createRadialGradient(W*.5,H*.42,30,W*.5,H*.5,H*.68);
  fg.addColorStop(0,CV.felt0);fg.addColorStop(.45,CV.felt1);fg.addColorStop(.82,CV.felt2);fg.addColorStop(1,CV.felt3);
  x.fillStyle=fg;x.fillRect(0,0,W,H);
  var lamp=x.createRadialGradient(W*.5,H*.36,10,W*.5,H*.36,W*.64);
  lamp.addColorStop(0,'rgba(255,255,255,.16)');lamp.addColorStop(.5,'rgba(220,224,235,.05)');lamp.addColorStop(1,'rgba(0,0,0,0)');
  x.fillStyle=lamp;x.fillRect(0,0,W,H);
  var nz=doc.createElement('canvas');nz.width=nz.height=128;var nx=nz.getContext('2d'),id=nx.createImageData(128,128);
  for(i=0;i<id.data.length;i+=4){var v=115+Math.floor(rnd(i*.25+7)*45);id.data[i]=v;id.data[i+1]=v;id.data[i+2]=v+3;id.data[i+3]=18}
  nx.putImageData(id,0,0);
  x.save();x.beginPath();x.rect(0,0,W,H);x.clip();
  x.fillStyle=x.createPattern(nz,'repeat');x.fillRect(0,0,W,H);
  /* Subtle chrome-silver ring + ANYWAYS album skeleton hands + 8-ball & lettering woven into the charcoal felt */
  x.save();x.strokeStyle='rgba(255,255,255,.11)';x.lineWidth=1.6;
  x.beginPath();x.arc(W/2,H/2,118,0,TAU);x.stroke();
  x.strokeStyle='rgba(255,255,255,.06)';x.lineWidth=1;
  x.beginPath();x.arc(W/2,H/2,126,0,TAU);x.stroke();x.restore();
  var hd=IM.hands;if(hd&&hd.ok){x.save();x.globalAlpha=.17;x.globalCompositeOperation='screen';x.translate(W/2,H*.30);x.rotate(-.04);x.drawImage(hd,-125,-126,250,252);x.restore()}
  var pr=IM.title;if(pr&&pr.ok){x.save();x.globalAlpha=.18;x.translate(W/2,H*.64);x.rotate(-.04);x.drawImage(pr,-170,-63,340,126);x.restore()}
  x.restore();
  /* Crisp tournament baulk line, D-arc, and chalk spots */
  x.save();
  x.strokeStyle='rgba(255,255,255,.16)';x.lineWidth=1.5;
  x.beginPath();x.moveTo(0,H*.75);x.lineTo(W,H*.75);x.stroke();
  x.beginPath();x.arc(W/2,H*.75,78,0,Math.PI);x.stroke();
  [[W/2,H*.25],[W/2,H*.5],[W/2,H*.75]].forEach(function(pt,idx){
    x.fillStyle=idx===1?'rgba(255,255,255,.32)':'rgba(255,255,255,.42)';
    x.beginPath();x.arc(pt[0],pt[1],idx===1?4.5:3.2,0,TAU);x.fill();
  });
  x.restore();
  /* Deep 3D cushion drop shadows + crisp silver nose highlight */
  var sh=function(x0,y0,x1,y1,rx,ry,rw,rh){var g=x.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,'rgba(0,0,0,.52)');g.addColorStop(.5,'rgba(0,0,0,.18)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(rx,ry,rw,rh)};
  sh(0,0,0,26,0,0,W,26);sh(0,H,0,H-26,0,H-26,W,26);sh(0,0,26,0,0,0,26,H);sh(W,0,W-26,0,W-26,0,26,H);
  x.save();x.strokeStyle='rgba(235,238,246,.32)';x.lineWidth=1.8;
  tab.segs.slice(0,6).forEach(function(s){x.beginPath();x.moveTo(s[0],s[1]);x.lineTo(s[2],s[3]);x.stroke()});
  x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=1;
  tab.segs.slice(6).forEach(function(s){x.beginPath();x.moveTo(s[0],s[1]);x.lineTo(s[2],s[3]);x.stroke()});
  x.restore();
  /* Deep black leather pockets with brushed chrome collar rings */
  PK.forEach(function(k){var p=pocketGeo(k);
    x.save();
    var lg=x.createRadialGradient(p.x-4,p.y-4,p.r*.7,p.x,p.y,p.r+9);
    lg.addColorStop(0,'#040404');lg.addColorStop(.72,'#141417');lg.addColorStop(.86,CV.chr1);lg.addColorStop(.95,'#64666e');lg.addColorStop(1,'rgba(12,12,14,0)');
    x.fillStyle=lg;x.beginPath();x.arc(p.x,p.y,p.r+9,0,TAU);x.fill();
    var wg2=x.createRadialGradient(p.x+2,p.y+3,2,p.x,p.y,p.r);
    wg2.addColorStop(0,'#000000');wg2.addColorStop(.78,'#060608');wg2.addColorStop(1,'#1a1a1d');
    x.fillStyle=wg2;x.beginPath();x.arc(p.x,p.y,p.r,0,TAU);x.fill();
    x.strokeStyle='rgba(230,234,242,.48)';x.lineWidth=1.5;x.stroke();
    x.restore();
  });
}
/* ---------- input ---------- */
function toT(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)/sc-RW,(e.clientY-r.top)/sc-RW]}
var pid=null;
function down(e){if(phase!=='aim'||!ov.querySelector('#apl-lvls').hidden)return;e.preventDefault();pid=e.pointerId;try{wrap.setPointerCapture(pid)}catch(_){}aim.on=true;aim.snap=true;aim.sx=e.clientX;aim.sy=e.clientY;aim.mv=0;track(e)}
function move(e){if(!aim.on||e.pointerId!==pid)return;e.preventDefault();var mx=e.clientX-aim.sx,my=e.clientY-aim.sy,m=Math.sqrt(mx*mx+my*my);if(m>aim.mv)aim.mv=m;track(e)}
function track(e){var p=toT(e),c=balls[0],dx=c.x-p[0],dy=c.y-p[1],d=Math.sqrt(dx*dx+dy*dy);
  if(d>R*0.8){aim.t=Math.atan2(dy,dx);if(aim.snap){aim.a=aim.t;aim.snap=false}}
  aim.p=Math.max(0,Math.min(1,(d-R*1.4)/240))}
function up(e){if(!aim.on||e.pointerId!==pid)return;aim.on=false;try{wrap.releasePointerCapture(pid)}catch(_){}/* a tap is not a shot: it has to be a drag */if(aim.p<0.04||aim.mv<10||phase!=='aim'){aim.p=0;return}shoot()}
function shoot(){var c=balls[0],v=MAXV*(0.05+0.95*aim.p);c.vx=Math.cos(aim.a)*v;c.vy=Math.sin(aim.a)*v;phase='roll';tries++;shotEv=[];settle=0;heard=0;aim.p=0;say(L.g,'dim')}
/* ---------- loop ---------- */
var STATE={balls:null,tab:null,ev:null,vis:true};
function loop(ts){raf=requestAnimationFrame(loop);var dt=last?Math.min(.05,(ts-last)/1000):.016;last=ts;
  if(aim.on||phase==='aim'){var d=aim.t-aim.a;d=Math.atan2(Math.sin(d),Math.cos(d));var k=Math.min(1,dt*9),m=d*k,cap=2.4*dt;if(m>cap)m=cap;if(m<-cap)m=-cap;aim.a+=m}
  if(phase==='roll'){STATE.balls=balls;STATE.tab=tab;STATE.ev=shotEv;var n=Math.round(dt*240);for(var i=0;i<n;i++)step(STATE,1/240);
    for(i=0;i<balls.length;i++){var o=balls[i];if(o.in&&o.sink<1)o.sink=Math.min(1,o.sink+dt*4)}
    sounds();
    if(!moving(STATE)){settle+=dt;if(settle>.35)finish()}}
  fx=fx.filter(function(f){f.t+=dt;return f.t<f.d});
  draw();}
var heard=0;function sounds(){/* pocket flashes for every pot */for(;heard<shotEv.length;heard++){var e=shotEv[heard];if(e.t==='pot'){var p=pocketGeo(e.p);fx.push({k:'ring',x:p.x,y:p.y,t:0,d:.6,c:e.a==='8'?'#fff':'rgba(255,255,255,.5)'})}}}
function finish(){heard=0;var r=judge(L,shotEv);
  if(r.ok){phase='won';var s=tries<=1?3:tries===2?2:1,pts=s*100+(shots-1)*25+li*10;data=load();
    var prevS=data.s[li]||0;if(s>prevS)data.s[li]=s;if(pts>(data.p[li]||0))data.p[li]=pts;if(data.u<li+2)data.u=Math.min(LEVELS.length,li+2);var t=save(data);
    shots--;drawShots();var p8=pocketGeo(balls[1].in);fx.push({k:'burst',x:p8.x,y:p8.y,t:0,d:1.1});
    var last1=li+1>=LEVELS.length;
    say('<b class="st">'+stars(s)+'</b> '+(s===3?'CLEAN!':s===2?'NICE!':'GOT IT!')+' <span>+'+pts+'</span>','win');
    ov.querySelector('#apl-lvt').innerHTML=esc(L.n)+' <i>'+stars(Math.max(s,prevS))+'</i>';
    var nx=ov.querySelector('#apl-next');nx.textContent=last1?'LEVELS \u203A':'NEXT \u203A';nx.hidden=false;
    if(last1){say('<b class="st">'+stars(s)+'</b> YOU BEAT ANYWAYS POOL <span>'+t.toLocaleString()+' PTS</span>','win');
      try{window.NWLB&&NWLB._over&&NWLB._over(KEY,t,function(){return ov.querySelector('.apl-bar')},function(){return ov.classList.contains('on')&&phase==='won'})}catch(e){}}
    return}
  shots--;drawShots();
  if(shots<=0){phase='out';say((r.why?esc(r.why)+'. ':'')+'Out of shots. <b>\u21BA Try again</b>','bad');
    var nx2=ov.querySelector('#apl-next');nx2.textContent='TRY AGAIN \u21BA';nx2.hidden=false;return}
  phase='reset';say(esc(r.why||'Run it back')+' <span>'+shots+' shot'+(shots===1?'':'s')+' left</span>','bad');
  setTimeout(function(){if(phase!=='reset')return;var t=tries;balls=mkBalls(L);tries=t;phase='aim';fx.push({k:'fade',t:0,d:.35});say(L.g,'')},1100);
}
/* ---------- drawing ---------- */
function ballArt(x,o,al){var X=o.x,Y=o.y,r=R,s=1;if(o.in){var P=pocketGeo(o.in);s=1-o.sink*.45;X=X+(P.x-X)*o.sink;Y=Y+(P.y-Y)*o.sink;al*=1-o.sink;if(al<=0)return}
  r=R*s;x.save();x.globalAlpha=al;
  /* shadow */
  var sg=x.createRadialGradient(X+4,Y+7,r*.18,X+4,Y+7,r*1.32);sg.addColorStop(0,'rgba(0,0,0,.65)');sg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=sg;x.beginPath();x.arc(X+4,Y+6,r*1.25,0,TAU);x.fill();
  var base=o.k==='cue'?['#ffffff','#f3efe2','#b9b4a4']:o.k==='eight'?['#5c5c5c','#141414','#000']:o.k==='gold'?['#fff1a8','#d4a017','#5a4000']:(['#ff6b6b','#d21f1f','#5a0606']);
  if(o.k==='blk'){var C={1:['#ffe680','#f2c200','#6b5200'],2:['#7fa8ff','#1f4fd1','#0a1a5a'],3:['#ff7a7a','#d21f1f','#5a0606'],4:['#c58cff','#6a1fb8','#2a0a4a'],5:['#ffb070','#f06a10','#5a2600'],6:['#7ee08a','#138a2c','#063a12'],7:['#d08a6a','#7a2a12','#2a0a04']};base=C[o.n]||base}
  var g=x.createRadialGradient(X-r*.35,Y-r*.4,r*.1,X,Y,r);g.addColorStop(0,base[0]);g.addColorStop(.45,base[1]);g.addColorStop(1,base[2]);x.fillStyle=g;x.beginPath();x.arc(X,Y,r,0,TAU);x.fill();
  if(o.k!=='cue'){var q=o.q;if(q[2]>0.02){x.save();x.beginPath();x.arc(X,Y,r,0,TAU);x.clip();var cx2=X+q[0]*r,cy2=Y+q[1]*r,ph=Math.atan2(q[1],q[0]);x.translate(cx2,cy2);x.rotate(ph);x.scale(q[2],1);x.rotate(-ph);
    var dr=r*.5;x.fillStyle='#f7f4ea';x.beginPath();x.arc(0,0,dr,0,TAU);x.fill();x.fillStyle='#111';x.font='900 '+(dr*1.25)+'px "Arial Black",Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(o.k==='eight'?'8':String(o.n),0,dr*.06);x.restore()}}
  else{/* cue ball: faint red dot like a measle */var q2=o.q;if(q2[2]>0.1){x.fillStyle='rgba(200,30,30,.55)';x.beginPath();x.ellipse(X+q2[0]*r*.8,Y+q2[1]*r*.8,r*.13*Math.max(.3,q2[2]),r*.13,Math.atan2(q2[1],q2[0]),0,TAU);x.fill()}}
  /* shine */
  var hg=x.createRadialGradient(X-r*.38,Y-r*.42,0,X-r*.38,Y-r*.42,r*.55);hg.addColorStop(0,'rgba(255,255,255,.85)');hg.addColorStop(.4,'rgba(255,255,255,.18)');hg.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=hg;x.beginPath();x.arc(X,Y,r,0,TAU);x.fill();
  x.strokeStyle=o.k==='eight'?'rgba(235,238,246,.52)':'rgba(10,10,12,.68)';x.lineWidth=1.4;x.beginPath();x.arc(X,Y,r-.5,0,TAU);x.stroke();
  x.restore()}
function cast(c,a){/* first thing the white touches along a */var dx=Math.cos(a),dy=Math.sin(a),bt=1e9,hit=null,i;
  for(i=1;i<balls.length;i++){var o=balls[i];if(o.in)continue;var fx2=o.x-c.x,fy=o.y-c.y,t=fx2*dx+fy*dy;if(t<=0)continue;var pd=fx2*fx2+fy*fy-t*t,rr2=4*R*R;if(pd>rr2)continue;var th=t-Math.sqrt(rr2-pd);if(th<bt){bt=th;hit=o}}
  var tw=1e9,nx=0,ny=0;if(dx<0){var t1=(R-c.x)/dx;if(t1<tw){tw=t1;nx=1;ny=0}}if(dx>0){var t2=(W-R-c.x)/dx;if(t2<tw){tw=t2;nx=-1;ny=0}}if(dy<0){var t3=(R-c.y)/dy;if(t3<tw){tw=t3;nx=0;ny=1}}if(dy>0){var t4=(H-R-c.y)/dy;if(t4<tw){tw=t4;nx=0;ny=-1}}
  if(hit&&bt<tw)return {k:'ball',t:bt,o:hit,x:c.x+dx*bt,y:c.y+dy*bt};return {k:'rail',t:tw,x:c.x+dx*tw,y:c.y+dy*tw,nx:nx,ny:ny}}
function guide(x){var c=balls[0];if(c.in)return;var a=aim.a,dx=Math.cos(a),dy=Math.sin(a),h=cast(c,a),u=1/sc;
  x.save();x.lineCap='round';x.setLineDash([.1,9]);x.lineWidth=6.6;x.strokeStyle='rgba(20,20,20,.55)';x.beginPath();x.moveTo(c.x+dx*R*1.3,c.y+dy*R*1.3);x.lineTo(h.x,h.y);x.stroke();x.lineWidth=4.2;x.strokeStyle='rgba(255,255,255,.95)';x.stroke();
  x.setLineDash([]);x.lineWidth=3.2;x.strokeStyle='rgba(20,20,20,.45)';x.beginPath();x.arc(h.x,h.y,R,0,TAU);x.stroke();x.lineWidth=1.6;x.strokeStyle='rgba(255,255,255,.9)';x.stroke();
  if(h.k==='ball'){var ox=h.o.x-h.x,oy=h.o.y-h.y,ol=Math.sqrt(ox*ox+oy*oy)||1;ox/=ol;oy/=ol;x.strokeStyle=h.o.k==='eight'?'rgba(255,236,150,.95)':'rgba(255,255,255,.6)';x.setLineDash([.1,8]);x.beginPath();x.moveTo(h.o.x+ox*R,h.o.y+oy*R);x.lineTo(h.o.x+ox*(R+120),h.o.y+oy*(R+120));var sc0=x.strokeStyle;x.lineWidth=5.4;x.strokeStyle='rgba(20,20,20,.5)';x.stroke();x.lineWidth=3;x.strokeStyle=sc0;x.stroke();
    var tx=dx-ox*(dx*ox+dy*oy),ty=dy-oy*(dx*ox+dy*oy),tl=Math.sqrt(tx*tx+ty*ty);if(tl>.05){x.strokeStyle='rgba(255,255,255,.3)';x.lineWidth=2;x.beginPath();x.moveTo(h.x,h.y);x.lineTo(h.x+tx/tl*60,h.y+ty/tl*60);x.stroke()}}
  else{var rx=dx,ry=dy;if(h.nx)rx=-rx;if(h.ny)ry=-ry;var h2=cast({x:h.x,y:h.y},Math.atan2(ry,rx));var len=Math.min(h2.t,170);x.setLineDash([.1,9]);x.beginPath();x.moveTo(h.x,h.y);x.lineTo(h.x+rx*len,h.y+ry*len);x.lineWidth=5.6;x.strokeStyle='rgba(20,20,20,.4)';x.stroke();x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=3.2;x.stroke()}
  x.restore()}
function cue(x){var c=balls[0];if(c.in)return;var a=aim.a,dx=Math.cos(a),dy=Math.sin(a),pull=8+aim.p*95,L0=560;
  x.save();x.translate(c.x-dx*(R+pull),c.y-dy*(R+pull));x.rotate(a+Math.PI);
  x.save();x.translate(6,9);x.fillStyle='rgba(0,0,0,.48)';x.beginPath();x.moveTo(0,-3.2);x.lineTo(L0,-7.8);x.lineTo(L0,7.8);x.lineTo(0,3.2);x.fill();x.restore();
  var w0=3.2,w1=7.6,seg=function(a0,a1,col){var t0=w0+(w1-w0)*a0/L0,t1=w0+(w1-w0)*a1/L0;x.fillStyle=col;x.beginPath();x.moveTo(a0,-t0);x.lineTo(a1,-t1);x.lineTo(a1,t1);x.lineTo(a0,t0);x.closePath();x.fill()};
  seg(0,5,'#3d88d6');seg(5,17,'#f8f8fa');
  var sg=x.createLinearGradient(0,-6,0,6);sg.addColorStop(0,'#f4f4f6');sg.addColorStop(.5,'#cfd2da');sg.addColorStop(1,'#848790');seg(17,326,sg);
  var jg=x.createLinearGradient(0,-7,0,7);jg.addColorStop(0,'#ffffff');jg.addColorStop(.5,'#b8bcc6');jg.addColorStop(1,'#4d5058');seg(326,338,jg);
  var bg=x.createLinearGradient(0,-8,0,8);bg.addColorStop(0,'#2c2c32');bg.addColorStop(.45,'#111114');bg.addColorStop(1,'#040406');seg(338,L0,bg);
  seg(374,380,jg);seg(385,390,'#f5f5f7');seg(468,475,jg);seg(548,L0,'#1b1b1e');
  x.fillStyle='rgba(255,255,255,.45)';x.fillRect(17,-1.7,308,1.2);
  x.fillStyle='rgba(255,255,255,.22)';x.fillRect(338,-2.6,205,1.4);
  x.strokeStyle='rgba(0,0,0,.8)';x.lineWidth=1;x.beginPath();x.moveTo(0,-w0);x.lineTo(L0,-w1);x.lineTo(L0,w1);x.lineTo(0,w0);x.closePath();x.stroke();x.restore();
  if(aim.on&&aim.p>0){x.save();x.lineWidth=4.5;x.lineCap='round';x.strokeStyle='rgba(0,0,0,.55)';x.beginPath();x.arc(c.x,c.y,R+9,0,TAU);x.stroke();
    var pc=aim.p<.5?'#ffffff':aim.p<.8?'#ffd84a':'#ff4d38';x.strokeStyle=pc;x.shadowColor=pc;x.shadowBlur=10;x.beginPath();x.arc(c.x,c.y,R+9,-Math.PI/2,-Math.PI/2+TAU*aim.p);x.stroke();x.restore()}}
function draw(){var x=cx;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv.width,cv.height);if(bgc)x.drawImage(bgc,0,0);
  x.setTransform(sc*dpr,0,0,sc*dpr,RW*sc*dpr,RW*sc*dpr);
  var tm=(performance.now()/1000);
  /* target pockets glow */
  if(L.pockets){L.pockets.forEach(function(k){var p=pocketGeo(k),a=.55+.35*Math.sin(tm*4);x.save();x.strokeStyle='rgba(255,226,120,'+a+')';x.lineWidth=3;x.shadowColor='#ffd84a';x.shadowBlur=14;x.beginPath();x.arc(p.x,p.y,p.r+4,0,TAU);x.stroke();x.restore()})}
  var fade=1;fx.forEach(function(f){if(f.k==='fade')fade=Math.min(fade,f.t/f.d)});
  for(var i=balls.length-1;i>=0;i--)ballArt(x,balls[i],fade);
  if(phase==='aim'&&fade>=1){guide(x);cue(x)}
  fx.forEach(function(f){var k=f.t/f.d;if(f.k==='ring'){x.save();x.strokeStyle=f.c;x.globalAlpha=1-k;x.lineWidth=3;x.beginPath();x.arc(f.x,f.y,20+k*40,0,TAU);x.stroke();x.restore()}
    if(f.k==='burst'){x.save();for(var j=0;j<14;j++){var an=j/14*TAU,d=30+k*90;x.globalAlpha=1-k;x.fillStyle=j%2?'#ffd84a':'#fff';x.beginPath();x.arc(f.x+Math.cos(an)*d,f.y+Math.sin(an)*d,4*(1-k)+1,0,TAU);x.fill()}x.restore()}});
}
})(typeof window!=='undefined'?window:this);
