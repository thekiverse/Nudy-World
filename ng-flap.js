/* NUDY WORLD · SLIME FLAP v3 (round 3, Oct 19 2026). Ki: "Real EA monster", "Buildings instead of pipes".
The flapper is the REAL EA Monster cut-out (img/ea-mon-body.webp, scale only, face untouched). The pipes are Zone 6 / East Atlanta buildings
(corner stores, brick walk-ups, apartment blocks, a MARTA overpass) with the cover's real slime dripping off the edges (img/fl-drips.webp,
cut from the EA MONSTER lettering), brick from a real site photo (img/fl-brick.webp), the cover's red sky (img/fl-sky.webp) and slime lake (img/fl-lake.webp).
10 named levels + haunted L11; real bosses at 5 (the Ghetto Bird) and 10 (the Clean-Up Blimp) with their own HP bars. Canvas only. Websites by Ki. */
(()=>{if(!window.Classics||!Classics._eng)return;
const ENG=Classics._eng,KEY='flap',TAU=Math.PI*2,R=(a,b)=>a+Math.random()*(b-a),UI="Anton,Impact,sans-serif",CL=(v,a,b)=>v<a?a:v>b?b:v;
const IM={};function img(n){let i=IM[n];if(!i){i=IM[n]=new Image();i.decoding='async';i.src='img/'+n}return i}
const ok=i=>i&&i.complete&&i.naturalWidth>0;
['ea-mon-body.webp','t/ea-monster-title.webp','fl-sky.webp','fl-fire.webp','fl-lake.webp','fl-drips.webp','fl-brick.webp'].forEach(img);
function rng(s){s=(s|0)%2147483647;if(s<=0)s+=2147483646;return()=>(s=s*16807%2147483647)/2147483647}
let AC=null;function tone(f,d,ty,v,f2,dl){try{if(localStorage.getItem('cl-snd')==='0')return}catch(e){}try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const t=AC.currentTime+(dl||0),o=AC.createOscillator(),g=AC.createGain();o.type=ty||'square';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v||.05,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.02)}catch(e){}}
const GS={};function glow(x,X,Y,r,col,a){let c=GS[col];if(!c){c=GS[col]=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d'),g=q.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=g;q.fillRect(0,0,64,64)}const pa=x.globalAlpha;x.globalAlpha=pa*CL(a==null?1:a,0,1);x.drawImage(c,X-r,Y-r,r*2,r*2);x.globalAlpha=pa}
const DPR=()=>Math.min(2,window.devicePixelRatio||1);
function off(w,h){const d=DPR(),c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w*d));c.height=Math.max(1,Math.ceil(h*d));const x=c.getContext('2d');x.scale(d,d);c.w=w;c.h=h;return[c,x]}
function rr(x,X,Y,w,h,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()}
function shade(hex,k){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;if(k<0){r*=1+k;g*=1+k;b*=1+k}else{r+=(255-r)*k;g+=(255-g)*k;b+=(255-b)*k}return'rgb('+(r|0)+','+(g|0)+','+(b|0)+')'}
/* ---------- the 11 scenes ---------- */
const NAMES=['MORELAND AVE · DUSK','FLAT SHOALS · NEON NIGHT','GLENWOOD · THE BLOCKS MOVE','CANDLER RD · SLIME ORBS','BOSS · THE GHETTO BIRD','BOULEVARD · RAIN','MEMORIAL DR · WIND','THE MARTA OVERPASS','ZONE 6 RUSH','BOSS · THE CLEAN-UP BLIMP','HAUNTED ZONE 6'];
const BOSSES=['THE GHETTO BIRD','THE CLEAN-UP BLIMP'];
const SC={
1:{sky:['#1a0b2e','#7a2a3a','#ff8a3d'],tint:'rgba(255,120,40,.35)',sun:1,far:'#3a1830',mid:'#1f0d1c',win:['#ffd27a','#ffb35a'],lit:.35,neon:0,sp:140,gap:205,sp2:250},
2:{sky:['#05030f','#2a0a3a','#7a1440'],tint:'rgba(120,20,140,.35)',far:'#1c0a2a',mid:'#0e0616',win:['#ffcf7a','#7fd8ff','#ff5ad8'],lit:.55,neon:1,sp:150,gap:195,sp2:245},
3:{sky:['#120204','#4a0a10','#c8341c'],tint:'rgba(255,40,20,.25)',far:'#2a0a0e',mid:'#160407',win:['#ffcf7a','#ffe9b0'],lit:.5,neon:.5,sp:150,gap:192,sp2:250,slide:1},
4:{sky:['#03100a','#0b2a1a','#2f7a2a'],tint:'rgba(57,255,20,.18)',far:'#0c2016',mid:'#06110b',win:['#d8ff9a','#ffd27a'],lit:.5,neon:.4,sp:152,gap:188,sp2:245,orbs:1},
5:{sky:['#03040c','#0e1430','#3a2a5a'],tint:'rgba(40,60,160,.3)',far:'#141a30',mid:'#0a0d1a',win:['#ffd27a','#9fd8ff'],lit:.4,neon:.5,sp:140,gap:200,sp2:290,orbs:1,boss:1},
6:{sky:['#05080e','#1a2433','#3c4c5e'],tint:'rgba(120,150,190,.35)',far:'#1c2532',mid:'#0d121a',win:['#ffd27a','#bfe4ff'],lit:.5,neon:.6,sp:158,gap:182,sp2:245,rain:1},
7:{sky:['#03100f','#0c2a2a','#3a6a5a'],tint:'rgba(60,200,180,.22)',far:'#10262a',mid:'#071416',win:['#ffe0a0','#a8fff0'],lit:.45,neon:.4,sp:160,gap:165,sp2:240,wind:1},
8:{sky:['#0e0603','#3a1a08','#ff9a2a'],tint:'rgba(255,150,40,.3)',far:'#2c1608',mid:'#170b04',win:['#ffc060','#ffe0a0'],lit:.5,neon:.5,sp:165,gap:178,sp2:250,marta:1},
9:{sky:['#140102','#5a0608','#ff3a1c'],tint:'rgba(255,30,20,.35)',far:'#300608',mid:'#180204',win:['#ffcf7a','#ff8a5a','#7fd8ff'],lit:.6,neon:1,sp:200,gap:170,sp2:255,slide:.6,orbs:.6},
10:{sky:['#04020a','#1e0c2a','#5a1a4a'],tint:'rgba(140,40,120,.3)',far:'#1a0c22',mid:'#0c0611',win:['#ffd27a','#9fd8ff','#ff5ad8'],lit:.5,neon:1,sp:150,gap:192,sp2:300,orbs:1,boss:2},
11:{sky:['#07020f','#3a0f4a','#ff7a1a'],tint:'rgba(150,40,200,.3)',far:'#22093a',mid:'#12041e',win:['#ff9a2a','#c06aff'],lit:.55,neon:.6,sp:160,gap:182,sp2:245,hal:1,moon:1}};
const SIGNS=['FOOD MART','CORNER STORE','WINGS & FISH','BEER · WINE · LOTTO','CHECKS CASHED','GROCERY','HAIR & NAILS','TIRES','CHINESE FOOD','PAWN','SNEAKERS','ZONE 6 FOOD MART'];
const NEON=['OPEN','LIQUOR','WINGS','24 HRS','HOTEL','LOUNGE','EAST ATL','ATM','SLIME'];
const NEONC=['#ff3b8a','#39ff14','#4fe3ff','#ffd21f','#ff6a13','#c06aff'];

ENG[KEY]=(c,api)=>{
let W=360,H=640,u=1,t=0,st='wait',lv=1,cf=SC[1],sc=0,gates=0,shake=0,flash=0,mon=null,bl=[],orbs=[],P=[],drops=[],bg=null,lay=[],scroll=0,gust=null,gustT=6,boss=null,bossDone=0,heat=0,bolt=0,boltT=4,train=null,trainT=3,shield=0,bats=[],rain=[],hint=0,spawnD=0,pops=[];
const GY=()=>H-62*u;
function add(n){sc+=n;api.setScore(sc)}
function pop(txt,X,Y,col){pops.push({txt,x:X,y:Y,col,l:0});if(pops.length>6)pops.shift()}
function burst(X,Y,cols,n,sp,g,sz){n=Math.round(n*(window.NWLOW?.5:1));for(let i=0;i<n;i++){const a=R(0,TAU),v=R(.25,1)*sp;P.push({x:X,y:Y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:0,m:R(.4,.9),c:cols[i%cols.length],s:R(1.6,3.6)*(sz||1)*u,g:g==null?420*u:g})}if(P.length>260)P.splice(0,P.length-260)}
function drop(X,Y,vx,vy,s){drops.push({x:X,y:Y,vx,vy,s:s*u,l:0,m:R(.45,.8)});if(drops.length>70)drops.shift()}
/* ---------- backdrop: the cover's sky + 2 skyline layers ---------- */
function buildBG(){const[cv,x]=off(W,H),g=cf,gy=GY();
 const gr=x.createLinearGradient(0,0,0,gy);gr.addColorStop(0,g.sky[0]);gr.addColorStop(.55,g.sky[1]);gr.addColorStop(1,g.sky[2]);x.fillStyle=gr;x.fillRect(0,0,W,H);
 const r=rng(lv*97+3);
 /* soft night clouds */for(let i=0;i<26;i++){const cx=r()*W,cy=gy*(.05+r()*.6),rw=(60+r()*120)*u;x.save();x.translate(cx,cy);x.scale(1,.35);glow(x,0,0,rw,i%3?'rgba(0,0,0,.5)':g.tint,.55);x.restore()}
 if(!g.sun){for(let i=0;i<90;i++){x.fillStyle='rgba(255,255,255,'+(.15+r()*.6)+')';const s=r()<.1?1.8:1;x.fillRect(r()*W,r()*gy*.5,s,s)}}
 /* the cover's own cloud strip across the top */const sk=img('fl-sky.webp');if(ok(sk)){x.save();x.globalAlpha=.9;const sw=W*1.6,sh=sw*58/1080;x.drawImage(sk,-(lv*37%60)*u,0,sw,sh*1.4);x.restore()}
 if(g.sun){glow(x,W*.68,gy*.66,W*.75,'rgba(255,140,60,.55)');glow(x,W*.68,gy*.68,60*u,'rgba(255,220,150,.9)');x.fillStyle='#ffd9a0';x.beginPath();x.arc(W*.68,gy*.68,22*u,0,TAU);x.fill()}
 else if(g.moon||lv===2||lv===6){const mx=W*.78,my=gy*.2,mr=(g.moon?34:18)*u;glow(x,mx,my,mr*4,g.moon?'rgba(255,150,40,.45)':'rgba(220,230,255,.3)');const mg=x.createRadialGradient(mx-mr*.3,my-mr*.3,1,mx,my,mr);mg.addColorStop(0,g.moon?'#ffe2a0':'#fffbe8');mg.addColorStop(1,g.moon?'#ff8a1a':'#c9cbd8');x.fillStyle=mg;x.beginPath();x.arc(mx,my,mr,0,TAU);x.fill();x.fillStyle='rgba(0,0,0,.12)';[[.3,-.2,.18],[-.25,.25,.14],[.1,.4,.1]].forEach(([a,b,s])=>{x.beginPath();x.arc(mx+a*mr,my+b*mr,s*mr,0,TAU);x.fill()})}
 /* the cover's fire-lit horizon (cut from the EA Monster art), regraded per level */const fi=img('fl-fire.webp');if(ok(fi)){const fh=150*u,fw=fh*416/122,y0=gy-fh-20*u,[bc,b]=off(W,fh);for(let X=-(lv*53%120)*u;X<W;X+=fw-1)b.drawImage(fi,X,0,fw,fh);
  if(!/^rgba\(255,1[0-5]\d|^rgba\(255,\s?\d{1,2},/.test(g.tint)){b.globalCompositeOperation='color';b.fillStyle=g.sky[2];b.fillRect(0,0,W,fh);b.globalCompositeOperation='destination-in';for(let X=-(lv*53%120)*u;X<W;X+=fw-1)b.drawImage(fi,X,0,fw,fh)}
  x.save();x.globalAlpha=.9;x.drawImage(bc,0,y0,W,fh);x.restore()}
 glow(x,W*.5,gy,W*.8,g.tint.replace(/[\d.]+\)$/,'.45)'));
 bg=cv;lay=[skylineFar(),skylineMid()]}
function skylineFar(){const lw=Math.ceil(W*1.6),gy=GY(),[cv,x]=off(lw,gy),r=rng(lv*31+7),g=cf;
 const base=gy-8*u,towers=[];let X=0;while(X<lw){const w=(16+r()*26)*u,h=(50+r()*110)*u;towers.push({X,w,h,k:'b'});X+=w+(2+r()*6)*u}
 [[.22,'pyr',190],[.45,'cyl',150],[.62,'goth',170],[.85,'pyr',130]].forEach(([p,k,h])=>towers.push({X:lw*p,w:(k==='cyl'?26:30)*u,h:h*u,k}));
 towers.sort((a,b)=>a.h-b.h);
 for(const o of towers){const top=base-o.h,gr=x.createLinearGradient(o.X,0,o.X+o.w,0);gr.addColorStop(0,shade(g.far,.14));gr.addColorStop(1,shade(g.far,-.3));x.fillStyle=gr;
  if(o.k==='cyl'){rr(x,o.X,top,o.w,o.h+10*u,o.w*.5);x.fill();x.fillRect(o.X,top+o.w*.5,o.w,o.h)}
  else{x.fillRect(o.X,top,o.w,o.h+10*u);x.beginPath();if(o.k==='pyr'){x.moveTo(o.X,top);x.lineTo(o.X+o.w/2,top-o.w*.9);x.lineTo(o.X+o.w,top);x.fill();x.fillStyle=g.win[0];x.globalAlpha=.8;x.fillRect(o.X+o.w/2-.6*u,top-o.w*1.6,1.2*u,o.w*.7);glow(x,o.X+o.w/2,top-o.w*.6,10*u,'rgba(255,210,120,.8)');x.globalAlpha=1}
   else if(o.k==='goth'){x.moveTo(o.X+o.w*.15,top);x.lineTo(o.X+o.w*.5,top-o.w*1.1);x.lineTo(o.X+o.w*.85,top);x.fill()}}
  const wr=rng((o.X|0)+3);x.fillStyle=g.win[0];for(let yy=top+6*u;yy<base;yy+=5*u)for(let xx=o.X+3*u;xx<o.X+o.w-3*u;xx+=4*u)if(wr()<g.lit*.45){x.globalAlpha=.35+wr()*.5;x.fillRect(xx,yy,1.6*u,1.6*u)}x.globalAlpha=1;
  {const rg=x.createLinearGradient(0,top,0,base);rg.addColorStop(0,'rgba(255,200,170,.10)');rg.addColorStop(.3,'rgba(0,0,0,0)');x.fillStyle=rg;x.fillRect(o.X,top,o.w,o.h);x.fillStyle='rgba(255,220,200,.18)';x.fillRect(o.X,top,1*u,o.h)}if(o.h>120*u){x.fillStyle='#ff2a2a';x.fillRect(o.X+o.w/2-1*u,top-2*u,2*u,2*u)}}
 const hz=x.createLinearGradient(0,base-70*u,0,gy);hz.addColorStop(0,'rgba(0,0,0,0)');hz.addColorStop(1,g.sky[2]);x.globalAlpha=.35;x.fillStyle=hz;x.fillRect(0,base-70*u,lw,gy);x.globalAlpha=1;
 return cv}
function skylineMid(){const lw=Math.ceil(W*1.6),gy=GY(),[cv,x]=off(lw,gy),r=rng(lv*53+11),g=cf;
 let X=-10*u;const base=gy+2*u;
 while(X<lw+20*u){const k=r(),w=(26+r()*40)*u,h=(24+r()*44)*u,top=base-h;x.fillStyle=g.mid;
  if(k<.35){x.fillRect(X,top,w,h);x.beginPath();x.moveTo(X-3*u,top);x.lineTo(X+w/2,top-w*.38);x.lineTo(X+w+3*u,top);x.fill()}
  else if(k<.43){x.fillRect(X,top,w,h);x.fillRect(X+w*.4,top-30*u,w*.2,30*u);x.beginPath();x.moveTo(X+w*.36,top-30*u);x.lineTo(X+w*.5,top-58*u);x.lineTo(X+w*.64,top-30*u);x.fill();x.fillRect(X+w*.5-.7*u,top-70*u,1.4*u,14*u);x.fillRect(X+w*.5-4*u,top-65*u,8*u,1.4*u)}
  else if(k<.62){x.beginPath();for(let i=0;i<6;i++){x.arc(X+w*.5+(r()-.5)*w*.7,top+(r()-.3)*h*.5,w*(.22+r()*.14),0,TAU)}x.fill();x.fillRect(X+w*.46,top+h*.3,w*.08,h*.7)}
  else{x.fillRect(X,top,w,h);x.fillRect(X+w*.1,top-4*u,w*.8,4*u)}
  if(k<.35||k>.62){const wr=rng((X|0)+5);for(let yy=top+8*u;yy<base-8*u;yy+=12*u)for(let xx=X+5*u;xx<X+w-8*u;xx+=11*u)if(wr()<g.lit){const wc=g.win[(wr()*g.win.length)|0];glow(x,xx+2.5*u,yy+3*u,9*u,wc,.25);x.fillStyle=wc;x.globalAlpha=.75;x.fillRect(xx,yy,5*u,6*u);x.globalAlpha=1}}
  X+=w+(r()*8)*u}
 x.strokeStyle='rgba(0,0,0,.7)';x.lineWidth=1*u;const pw=lw/4;for(let i=0;i<4;i++){const px=i*pw+pw*.3;x.fillStyle='#050205';x.fillRect(px-1.5*u,base-92*u,3*u,92*u);x.fillRect(px-12*u,base-86*u,24*u,2.5*u);
  for(const o of[-10,0,10]){x.beginPath();x.moveTo(px+o*u,base-86*u);x.quadraticCurveTo(px+pw/2+o*u,base-66*u,px+pw+o*u,base-86*u);x.stroke()}
  glow(x,px+16*u,base-60*u,26*u,'rgba(255,190,90,.5)')}
 return cv}
/* ---------- building parts ---------- */
let BP=null;function brickPat(x){const b=img('fl-brick.webp');if(!ok(b))return null;if(!BP){const[cv,q]=off(498,200);q.drawImage(b,0,0,249,100);q.save();q.translate(498,0);q.scale(-1,1);q.drawImage(b,0,0,249,100);q.restore();q.save();q.translate(0,200);q.scale(1,-1);q.drawImage(b,0,0,249,100);q.translate(498,0);q.scale(-1,1);q.drawImage(b,0,0,249,100);q.restore();BP=cv}
 const p=x.createPattern(BP,'repeat');try{p.setTransform(new DOMMatrix().scale(.5*u/DPR()))}catch(e){}return p}
function drips(x,X,Y,w,s,seed){const d=img('fl-drips.webp'),r=rng(seed);x.save();
 /* lumpy slime coat over the edge */const lg=x.createLinearGradient(0,Y-5*u,0,Y+6*u);lg.addColorStop(0,'#c6ff8a');lg.addColorStop(.35,'#45e81a');lg.addColorStop(1,'#137a06');x.fillStyle=lg;x.beginPath();x.moveTo(X-3*u,Y+5*u);for(let k=0;k<=w+6*u;k+=7*u)x.quadraticCurveTo(X-3*u+k+3.5*u,Y-(5+r()*3)*u,X-3*u+k+7*u,Y-3*u);x.lineTo(X+w+3*u,Y+5*u);x.closePath();x.fill();
 /* the cover's real drip strands */if(ok(d)){let xx=X-2*u;while(xx<X+w){const sw=(90+r()*90)*u,sx=r()*290,ww=Math.min(sw,X+w+2*u-xx);x.drawImage(d,sx,8,180*ww/sw,37,xx,Y,ww,(18+r()*10)*u*s);xx+=ww}}
 /* fat glossy drips with a bulb */const n=Math.max(2,Math.round(w/(16*u)));for(let i=0;i<n;i++){const dx=X+(i+.25+r()*.5)*w/n,l=(8+r()*22)*u*s,bw=(2.6+r()*1.8)*u;const g=x.createLinearGradient(dx-bw,0,dx+bw,0);g.addColorStop(0,'#1e9a0a');g.addColorStop(.35,'#7dff4a');g.addColorStop(1,'#137a06');x.fillStyle=g;x.beginPath();x.moveTo(dx-bw*1.6,Y+2*u);x.quadraticCurveTo(dx-bw,Y+l*.5,dx-bw*.8,Y+l);x.arc(dx,Y+l,bw*1.15,Math.PI,0,true);x.quadraticCurveTo(dx+bw,Y+l*.5,dx+bw*1.6,Y+2*u);x.fill();x.fillStyle='rgba(255,255,255,.75)';x.beginPath();x.ellipse(dx-bw*.35,Y+l-bw*.2,bw*.3,bw*.55,0,0,TAU);x.fill()}
 x.fillStyle='rgba(255,255,255,.6)';x.fillRect(X,Y-3*u,w,1.2*u);x.restore()}
function windowsGrid(x,X,Y,w,h,r,g,cool,cw){const col=Math.max(1,Math.floor((w-10*u)/(cw||18*u))),gw=(w-10*u)/col,ww=gw*.56,wh=14*u;
 for(let yy=Y;yy<Y+h-wh;yy+=27*u)for(let i=0;i<col;i++){const wx=X+5*u+i*gw+(gw-ww)/2,on=r()<g.lit;
  x.fillStyle='rgba(0,0,0,.45)';x.fillRect(wx-1.5*u,yy-1.5*u,ww+3*u,wh+3*u);
  if(on){const wc=g.win[(r()*g.win.length)|0],lg=x.createLinearGradient(0,yy,0,yy+wh);lg.addColorStop(0,shade(wc,.3));lg.addColorStop(1,wc);x.fillStyle=lg;x.fillRect(wx,yy,ww,wh);x.save();x.globalCompositeOperation='lighter';glow(x,wx+ww/2,yy+wh/2,ww*1.3,wc,.2);x.restore();
   if(r()<.5){x.fillStyle='rgba(60,30,10,.3)';for(let k=0;k<wh;k+=3*u)x.fillRect(wx,yy+k,ww,1*u)}else if(r()<.5){x.fillStyle='rgba(20,10,10,.6)';x.beginPath();x.arc(wx+ww*(.3+r()*.4),yy+wh,ww*.22,Math.PI,0);x.fill()}}
  else{const lg=x.createLinearGradient(wx,yy,wx+ww,yy+wh);lg.addColorStop(0,'#2a3446');lg.addColorStop(.5,'#0b0f18');lg.addColorStop(1,'#1a2030');x.fillStyle=lg;x.fillRect(wx,yy,ww,wh);x.fillStyle='rgba(255,255,255,.08)';x.beginPath();x.moveTo(wx,yy+wh);x.lineTo(wx+ww*.5,yy);x.lineTo(wx+ww*.7,yy);x.lineTo(wx+ww*.2,yy+wh);x.fill()}
  x.fillStyle='rgba(0,0,0,.35)';x.fillRect(wx+ww/2-.5*u,yy,1*u,wh);x.fillStyle='rgba(255,255,255,.2)';x.fillRect(wx-2*u,yy+wh+1.5*u,ww+4*u,1.5*u);
  if(cool&&r()<.12){x.fillStyle='#9aa3ad';x.fillRect(wx+ww*.15,yy+wh-6*u,ww*.7,6*u);x.fillStyle='rgba(0,0,0,.4)';for(let k=1;k<4;k++)x.fillRect(wx+ww*.15,yy+wh-6*u+k*1.5*u,ww*.7,.6*u)}}}
function facade(x,X,Y,w,h,mat,tn,r){
 if(mat==='brick'){const p=brickPat(x);x.fillStyle=p||tn;x.fillRect(X,Y,w,h);x.save();x.fillStyle=tn;x.globalCompositeOperation='multiply';x.fillRect(X,Y,w,h);x.restore();if(!p){x.fillStyle='rgba(0,0,0,.25)';for(let yy=Y;yy<Y+h;yy+=5*u){x.fillRect(X,yy,w,.8*u);for(let xx=X+((yy/5/u|0)%2?0:6*u);xx<X+w;xx+=12*u)x.fillRect(xx,yy,.8*u,5*u)}}}
 else{const lg=x.createLinearGradient(0,Y,0,Y+h);lg.addColorStop(0,shade(tn,.12));lg.addColorStop(1,shade(tn,-.25));x.fillStyle=lg;x.fillRect(X,Y,w,h);x.fillStyle='rgba(0,0,0,.06)';for(let i=0;i<w*h/(40*u*u);i++)x.fillRect(X+r()*w,Y+r()*h,(1+r()*2)*u,(1+r()*2)*u);x.fillStyle='rgba(0,0,0,.12)';for(let yy=Y+27*u;yy<Y+h;yy+=27*u)x.fillRect(X,yy-5*u,w,1*u)}
 const sh=x.createLinearGradient(X,0,X+w,0);sh.addColorStop(0,'rgba(255,230,200,.14)');sh.addColorStop(.45,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.45)');x.fillStyle=sh;x.fillRect(X,Y,w,h);
 /* night: the facade sits in the dark, lit from below by the street */const nd=x.createLinearGradient(0,Y,0,Y+h);nd.addColorStop(0,'rgba(10,0,20,.35)');nd.addColorStop(1,'rgba(10,0,20,.05)');x.fillStyle=nd;x.fillRect(X,Y,w,h)}
function acUnit(x,X,Y,s){const w=18*u*s,h=11*u*s;x.fillStyle='rgba(0,0,0,.35)';x.fillRect(X+2*u,Y+h-1*u,w,2.5*u);const lg=x.createLinearGradient(X,Y,X,Y+h);lg.addColorStop(0,'#c7cdd3');lg.addColorStop(1,'#6b737c');x.fillStyle=lg;x.fillRect(X,Y,w,h);x.fillStyle='rgba(0,0,0,.35)';for(let k=2*u;k<w-2*u;k+=2.4*u)x.fillRect(X+k,Y+2.5*u,.9*u,h-5*u);x.fillStyle='#3a4048';x.beginPath();x.arc(X+w*.72,Y+h*.5,h*.32,0,TAU);x.fill();x.fillStyle='rgba(255,255,255,.4)';x.fillRect(X,Y,w,1*u)}
function tower(x,X,Y,s){const w=26*u*s,h=26*u*s,lh=14*u*s;x.strokeStyle='#2a2522';x.lineWidth=2*u;x.beginPath();x.moveTo(X+w*.15,Y);x.lineTo(X+w*.1,Y-lh);x.moveTo(X+w*.85,Y);x.lineTo(X+w*.9,Y-lh);x.moveTo(X+w*.15,Y-lh*.4);x.lineTo(X+w*.85,Y-lh*.9);x.moveTo(X+w*.85,Y-lh*.4);x.lineTo(X+w*.15,Y-lh*.9);x.stroke();
 const ty=Y-lh-h,lg=x.createLinearGradient(X,0,X+w,0);lg.addColorStop(0,'#8a5a3a');lg.addColorStop(.35,'#a8744c');lg.addColorStop(1,'#3e2616');x.fillStyle=lg;x.fillRect(X,ty,w,h);x.fillStyle='rgba(0,0,0,.25)';for(let k=3*u;k<w;k+=3.2*u)x.fillRect(X+k,ty,.6*u,h);x.fillStyle='#2b2b2e';for(const f of[.2,.5,.8])x.fillRect(X-1*u,ty+h*f,w+2*u,1.6*u);
 x.fillStyle='#3a3230';x.beginPath();x.moveTo(X-3*u,ty);x.lineTo(X+w/2,ty-h*.5);x.lineTo(X+w+3*u,ty);x.fill();x.fillStyle='rgba(255,255,255,.12)';x.beginPath();x.moveTo(X-3*u,ty);x.lineTo(X+w/2,ty-h*.5);x.lineTo(X+w*.3,ty);x.fill()}
function awning(x,X,Y,w,cols){const h=12*u;x.fillStyle='rgba(0,0,0,.4)';x.fillRect(X,Y+h,w,5*u);for(let i=0;i<w;i+=8*u){x.fillStyle=cols[(i/8/u|0)%2];x.beginPath();x.moveTo(X+i,Y);x.lineTo(X+i+8*u,Y);x.lineTo(X+i+9*u,Y+h);x.lineTo(X+i-1*u,Y+h);x.fill()}const lg=x.createLinearGradient(0,Y,0,Y+h);lg.addColorStop(0,'rgba(255,255,255,.25)');lg.addColorStop(1,'rgba(0,0,0,.35)');x.fillStyle=lg;x.fillRect(X-1*u,Y,w+2*u,h);x.fillStyle=cols[0];for(let i=0;i<w;i+=8*u){x.beginPath();x.arc(X+i+4*u,Y+h,4*u,0,Math.PI);x.fill()}}
function signBoard(x,X,Y,w,txt,lit){const h=15*u,lg=x.createLinearGradient(0,Y,0,Y+h);lg.addColorStop(0,lit?'#fff8e0':'#e8e0cc');lg.addColorStop(1,lit?'#ffd88a':'#a89c84');x.fillStyle='rgba(0,0,0,.5)';x.fillRect(X+2*u,Y+2*u,w,h);x.fillStyle=lg;x.fillRect(X,Y,w,h);x.strokeStyle='#2a1a10';x.lineWidth=1.4*u;x.strokeRect(X,Y,w,h);
 x.font=Math.round(11*u)+'px '+UI;x.textAlign='center';x.textBaseline='middle';x.fillStyle='#b3121b';x.fillText(txt,X+w/2,Y+h/2+.5*u,w-6*u);if(lit){x.save();x.globalCompositeOperation='lighter';glow(x,X+w/2,Y+h/2,w*.7,'rgba(255,220,150,.45)');x.restore()}}
function neonSign(x,X,Y,txt,col,vert){x.save();x.font=Math.round(12*u)+'px '+UI;x.textAlign='center';x.textBaseline='middle';
 if(vert){const ch=txt.replace(/ /g,'').split(''),h=ch.length*12*u+8*u;x.fillStyle='#0d0a10';rr(x,X-9*u,Y,18*u,h,3*u);x.fill();x.strokeStyle='#2c2630';x.lineWidth=1.5*u;x.stroke();x.fillStyle='#555';x.fillRect(X-13*u,Y+4*u,4*u,2*u);x.fillRect(X-13*u,Y+h-6*u,4*u,2*u);
  x.shadowColor=col;x.shadowBlur=10*u;x.fillStyle=col;ch.forEach((k,i)=>x.fillText(k,X,Y+10*u+i*12*u));x.shadowBlur=0;x.fillStyle='#fff';x.globalAlpha=.55;ch.forEach((k,i)=>x.fillText(k,X,Y+10*u+i*12*u))}
 else{const w=x.measureText(txt).width+12*u;x.fillStyle='rgba(0,0,0,.35)';rr(x,X-w/2,Y-9*u,w,18*u,4*u);x.fill();x.shadowColor=col;x.shadowBlur=12*u;x.strokeStyle=col;x.lineWidth=1.6*u;x.stroke();x.fillStyle=col;x.fillText(txt,X,Y);x.shadowBlur=0;x.globalAlpha=.6;x.fillStyle='#fff';x.fillText(txt,X,Y)}
 x.restore()}
function fireEscape(x,X,Y,w,h){x.save();x.strokeStyle='#1a1614';x.fillStyle='#1a1614';x.lineWidth=1.3*u;const fl=27*u;for(let yy=Y+fl*.7;yy<Y+h;yy+=fl){x.fillRect(X,yy,w,2*u);x.beginPath();for(let k=X;k<=X+w;k+=4*u){x.moveTo(k,yy);x.lineTo(k,yy-8*u)}x.moveTo(X,yy-8*u);x.lineTo(X+w,yy-8*u);x.stroke();x.beginPath();x.moveTo(X+w*.15,yy);x.lineTo(X+w*.8,yy+fl-2*u);x.stroke();for(let k=0;k<6;k++){const p=k/6;x.fillRect(X+w*(.15+.65*p),yy+(fl-2*u)*p,4*u,1*u)}}
 x.globalAlpha=.25;x.fillStyle='#000';for(let yy=Y+fl*.7;yy<Y+h;yy+=fl)x.fillRect(X+2*u,yy+2*u,w,3*u);x.restore()}
function jack(x,X,Y,s){const q=9*u*s;glow(x,X,Y,q*3,'rgba(255,140,20,.5)');for(const o of[-.5,.5,0]){const g=x.createRadialGradient(X+o*q-q*.2,Y-q*.3,1,X+o*q,Y,q*.9);g.addColorStop(0,'#ffa040');g.addColorStop(1,'#b8400a');x.fillStyle=g;x.beginPath();x.ellipse(X+o*q,Y,q*.62,q*.82,0,0,TAU);x.fill()}x.fillStyle='#2d4a12';x.fillRect(X-1.5*u,Y-q*1.05,3*u,q*.4);
 x.fillStyle='#ffe066';x.beginPath();x.moveTo(X-q*.5,Y-q*.2);x.lineTo(X-q*.25,Y-q*.45);x.lineTo(X-q*.1,Y-q*.15);x.fill();x.beginPath();x.moveTo(X+q*.5,Y-q*.2);x.lineTo(X+q*.25,Y-q*.45);x.lineTo(X+q*.1,Y-q*.15);x.fill();x.beginPath();x.moveTo(X-q*.55,Y+q*.15);x.lineTo(X-q*.3,Y+q*.4);x.lineTo(X,Y+q*.25);x.lineTo(X+q*.3,Y+q*.4);x.lineTo(X+q*.55,Y+q*.15);x.lineTo(X,Y+q*.32);x.fill()}

/* a bottom building: roof props above y=PROP, roof edge at PROP, the store front sits on the ground line */
const PROP=()=>60*u;
function makeBottom(o){const w=o.w,h=o.h,pad=8*u,[cv,x]=off(w+pad*2+10*u,h+PROP()+20*u),r=rng(o.seed),g=cf,X=pad,Y=PROP(),type=o.type,mat=type==='apt'?'stucco':'brick',
 tones=type==='apt'?['#c9b48a','#b8a07a','#9aa49a','#c4a090','#d8c8a8']:['#a8503a','#8a3a2a','#9a5a3a','#7a4030','#b06048'],tn=tones[(r()*tones.length)|0],gl=o.gl;
 x.fillStyle=shade(tn,-.6);x.beginPath();x.moveTo(X+w,Y);x.lineTo(X+w+8*u,Y+6*u);x.lineTo(X+w+8*u,Y+h);x.lineTo(X+w,Y+h);x.fill();
 facade(x,X,Y,w,h,mat,tn,r);
 const storeH=type==='store'?62*u:0;windowsGrid(x,X,Y+18*u,w,Math.max(0,gl-Y-18*u-storeH-6*u),r,g,type!=='store',type==='apt'?16*u:20*u);
 if(type==='walk')fireEscape(x,X+w*.18,Y+10*u,w*.5,Math.max(0,gl-Y-70*u));
 if(type==='apt'){for(let yy=Y+56*u;yy<gl-30*u;yy+=54*u){x.fillStyle='rgba(0,0,0,.4)';x.fillRect(X+4*u,yy+2*u,w-8*u,3*u);x.strokeStyle='#d8dde2';x.lineWidth=1*u;x.beginPath();x.moveTo(X+4*u,yy);x.lineTo(X+w-4*u,yy);for(let k=X+6*u;k<X+w-4*u;k+=4*u){x.moveTo(k,yy);x.lineTo(k,yy-7*u)}x.moveTo(X+4*u,yy-7*u);x.lineTo(X+w-4*u,yy-7*u);x.stroke()}}
 if(type==='store'){const sy=gl-storeH;x.fillStyle='rgba(0,0,0,.35)';x.fillRect(X,sy-2*u,w,storeH+2*u);
  signBoard(x,X+4*u,sy+2*u,w-8*u,o.sign,g.lit>.4);awning(x,X+2*u,sy+19*u,w-4*u,o.aw);
  const wy=sy+33*u,wh=storeH-36*u,lg=x.createLinearGradient(0,wy,0,wy+wh);lg.addColorStop(0,'#fff0c0');lg.addColorStop(1,'#e8a040');x.fillStyle=lg;x.fillRect(X+5*u,wy,w-24*u,wh);
  for(let k=wy+6*u;k<wy+wh;k+=7*u){x.fillStyle='rgba(80,40,20,.55)';x.fillRect(X+5*u,k,w-24*u,1.4*u);for(let j=X+7*u;j<X+w-21*u;j+=4*u)if(r()<.7){x.fillStyle=['#d42a2a','#2a7ad4','#e8c020','#2ab040','#fff'][(r()*5)|0];x.fillRect(j,k-4*u,2.6*u,4*u)}}
  x.save();x.globalCompositeOperation='lighter';glow(x,X+w*.4,wy+wh*.5,w*.7,'rgba(255,200,120,.35)');x.restore();
  x.fillStyle='#3a2a20';x.fillRect(X+w-17*u,wy-2*u,12*u,wh+2*u);x.fillStyle='rgba(255,220,150,.5)';x.fillRect(X+w-15*u,wy+2*u,8*u,wh*.45);x.fillStyle='#d8c070';x.fillRect(X+w-9*u,wy+wh*.55,1.6*u,3*u);
  if(g.neon&&r()<.8)neonSign(x,X+(w-24*u)*.5+5*u,wy+wh*.4,o.neon,o.neonC)}
 else if(g.neon&&r()<g.neon*.7)neonSign(x,X+w-2*u,Y+26*u,o.neon,o.neonC,1);
 const cap=x.createLinearGradient(0,Y-5*u,0,Y+3*u);cap.addColorStop(0,'#d8d0c4');cap.addColorStop(1,'#6a625a');x.fillStyle=cap;x.fillRect(X-3*u,Y-5*u,w+6*u,8*u);
 x.save();x.beginPath();x.rect(0,0,w+pad*2+10*u,Y-4*u);x.clip();const pr=r();
 if(lv===11)jack(x,X+w*.3,Y-12*u,1.1);
 if(type==='apt'&&pr<.75)tower(x,X+w*.5,Y-4*u,.9);
 else if(type==='store'&&pr<.55){const bw=w*.92,bx=X+w*.04,by=Y-50*u;x.fillStyle='#1d1a18';x.fillRect(bx+bw*.2,by+30*u,2*u,20*u);x.fillRect(bx+bw*.75,by+30*u,2*u,20*u);const lg=x.createLinearGradient(0,by,0,by+30*u);lg.addColorStop(0,'#2a2f3a');lg.addColorStop(1,'#14171e');x.fillStyle=lg;x.fillRect(bx,by,bw,30*u);x.strokeStyle='#4a4f5a';x.lineWidth=1.5*u;x.strokeRect(bx,by,bw,30*u);
  x.font=Math.round(12*u)+'px '+UI;x.textAlign='center';x.textBaseline='middle';x.fillStyle='#39ff14';x.shadowColor='#39ff14';x.shadowBlur=8*u;x.fillText(o.bb,bx+bw/2,by+15*u,bw-6*u);x.shadowBlur=0;x.save();x.globalCompositeOperation='lighter';glow(x,bx+bw/2,by-4*u,bw*.5,'rgba(255,240,200,.3)');x.restore();x.fillStyle='#777';x.fillRect(bx+bw*.3,by-3*u,3*u,3*u);x.fillRect(bx+bw*.65,by-3*u,3*u,3*u)}
 else if(lv!==11){acUnit(x,X+w*.1,Y-15*u,1);if(w>62*u)acUnit(x,X+w*.52,Y-13*u,.85);x.strokeStyle='#222';x.lineWidth=1.2*u;x.beginPath();x.moveTo(X+w*.86,Y-4*u);x.lineTo(X+w*.86,Y-38*u);x.moveTo(X+w*.8,Y-30*u);x.lineTo(X+w*.92,Y-30*u);x.stroke();if(r()<.6){x.fillStyle='#ff2a2a';x.fillRect(X+w*.86-1.5*u,Y-40*u,3*u,3*u);glow(x,X+w*.86,Y-39*u,7*u,'rgba(255,40,40,.7)')}}
 x.restore();
 drips(x,X,Y-2*u,w,1.3,o.seed+7);
 cv.ox=pad;cv.oy=PROP();return cv}
/* a top building: its underside at the bottom of the canvas, slime hanging off the ledge */
function makeTop(o){const w=o.w,h=o.h,pad=8*u,[cv,x]=off(w+pad*2+10*u,h+40*u),r=rng(o.seed),g=cf,X=pad;
 if(o.type==='pier'){const pw=w*.5,px=X+(w-pw)/2,lg=x.createLinearGradient(px,0,px+pw,0);lg.addColorStop(0,'#b8b2a8');lg.addColorStop(.4,'#8f8a82');lg.addColorStop(1,'#4a4640');x.fillStyle=lg;x.fillRect(px,0,pw,h-22*u);x.fillStyle='rgba(0,0,0,.08)';for(let i=0;i<pw*h/(30*u*u);i++)x.fillRect(px+r()*pw,r()*h,(1+r()*2)*u,(1+r()*3)*u);x.fillStyle='rgba(0,0,0,.18)';for(let yy=40*u;yy<h;yy+=40*u)x.fillRect(px,yy,pw,1*u);
  const cy=h-26*u,cg=x.createLinearGradient(0,cy,0,cy+20*u);cg.addColorStop(0,'#c8c2b8');cg.addColorStop(1,'#5a564e');x.fillStyle=cg;x.beginPath();x.moveTo(X,cy);x.lineTo(X+w,cy);x.lineTo(X+w-6*u,cy+20*u);x.lineTo(X+6*u,cy+20*u);x.fill();x.fillStyle='rgba(0,0,0,.3)';x.fillRect(X+6*u,cy+20*u,w-12*u,3*u);
  const mx=px+pw/2,my=cy-36*u;if(my>14*u){x.fillStyle='#fff';x.beginPath();x.arc(mx,my,11*u,0,TAU);x.fill();x.fillStyle='#0b5ea8';x.beginPath();x.arc(mx,my,9.5*u,0,TAU);x.fill();x.fillStyle='#f58220';x.fillRect(mx-9*u,my+1*u,18*u,2*u);x.fillStyle='#ffd200';x.fillRect(mx-9*u,my+4*u,18*u,2*u);x.fillStyle='#fff';x.font=Math.round(6.5*u)+'px '+UI;x.textAlign='center';x.textBaseline='middle';x.fillText('MARTA',mx,my-3*u)}
  x.save();x.globalCompositeOperation='lighter';glow(x,mx,cy+30*u,34*u,'rgba(255,170,60,.45)');x.restore();drips(x,X+6*u,cy+21*u,w-12*u,1,o.seed+3);cv.ox=pad;return cv}
 const tones=['#7a4030','#5a5a62','#8a3a2a','#6a6a5a','#4a3a3a'],tn=tones[(r()*tones.length)|0],mat=r()<.6?'brick':'stucco';
 x.fillStyle=shade(tn,-.6);x.beginPath();x.moveTo(X+w,0);x.lineTo(X+w+8*u,0);x.lineTo(X+w+8*u,h-6*u);x.lineTo(X+w,h);x.fill();
 facade(x,X,0,w,h,mat,tn,r);
 const ly=h-14*u;windowsGrid(x,X,ly-30*u-Math.floor((ly-36*u)/(27*u))*27*u,w,ly-8*u,r,g,true,18*u);
 if(o.fe)fireEscape(x,X+w*.2,ly-27*u*Math.floor(ly/(27*u))-6*u,w*.55,ly);
 const lg=x.createLinearGradient(0,ly,0,h);lg.addColorStop(0,'#cfc6b8');lg.addColorStop(.5,'#8a8278');lg.addColorStop(1,'#3a3630');x.fillStyle=lg;x.fillRect(X-4*u,ly,w+8*u,14*u);x.fillStyle='rgba(0,0,0,.35)';for(let k=X;k<X+w;k+=6*u)x.fillRect(k,ly+3*u,3*u,4*u);x.fillStyle='rgba(255,255,255,.35)';x.fillRect(X-4*u,ly,w+8*u,1*u);
 if(o.fe){x.strokeStyle='#1a1614';x.lineWidth=1.4*u;const lx=X+w*.62;x.beginPath();x.moveTo(lx,ly-10*u);x.lineTo(lx,h+16*u);x.moveTo(lx+8*u,ly-10*u);x.lineTo(lx+8*u,h+16*u);for(let k=ly-6*u;k<h+16*u;k+=5*u){x.moveTo(lx,k);x.lineTo(lx+8*u,k)}x.stroke()}
 if(g.neon&&r()<g.neon&&ly>110*u)neonSign(x,X+3*u,ly-96*u,o.neon,o.neonC,1);
 if(lv===11){x.strokeStyle='rgba(230,230,240,.55)';x.lineWidth=.7*u;const cx=X,cy=ly;for(let k=0;k<5;k++){x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(-k*.38)*18*u,cy+Math.sin(-k*.38)*18*u);x.stroke()}for(let s=5*u;s<18*u;s+=4*u){x.beginPath();x.arc(cx,cy,s,-1.55,0);x.stroke()}}
 drips(x,X-2*u,h-1*u,w+4*u,1.6,o.seed+5);
 cv.ox=pad;return cv}
function spawn(){const g=cf,gy=GY(),gap=g.gap*u,w=(58+Math.random()*26)*u,minTop=(lv===8?96:60)*u,minBot=72*u;
 const sl=g.slide&&Math.random()<g.slide?R(28,48)*u:0,cy=R(minTop+gap/2+sl,gy-minBot-gap/2-sl),ph=R(0,TAU),seed=(Math.random()*1e9)|0;
 const type=['store','walk','apt'][(Math.random()*3)|0];
 const b={x:W+w,w,gap,cy,cy0:cy,sl,ph,passed:false};
 const roof0=cy+gap/2-sl,h=gy-roof0+sl*2+30*u;
 b.bot=makeBottom({w,h,seed,type,gl:PROP()+(gy-(cy+gap/2)),sign:SIGNS[(Math.random()*SIGNS.length)|0],aw:[['#c81e28','#f4efe6'],['#1e6a2a','#f0e8d0'],['#1e3a8a','#e8e8f0'],['#e8a018','#6a1a0a']][(Math.random()*4)|0],neon:NEON[(Math.random()*NEON.length)|0],neonC:NEONC[(Math.random()*NEONC.length)|0],bb:['EAST ATL','ZONE 6','SLIME SEASON','EA MONSTER','MORELAND AVE'][(Math.random()*5)|0]});
 b.topH=Math.max(40*u,cy-gap/2+sl+10*u);b.top=makeTop({w,h:b.topH,seed:seed+1,type:g.marta?'pier':'tower',fe:Math.random()<.55,neon:NEON[(Math.random()*NEON.length)|0],neonC:NEONC[(Math.random()*NEONC.length)|0]});
 bl.push(b);
 if(g.orbs&&Math.random()<g.orbs*(boss?.95:.6))orbs.push({x:b.x+g.sp2*u*.5,y:cy+R(-.2,.2)*gap,ph:R(0,TAU),k:'orb'});
 if(g.hal&&Math.random()<.65)orbs.push({x:b.x+g.sp2*u*.5,y:cy+R(-.2,.2)*gap,ph:R(0,TAU),k:'pk'})}
/* ---------- the monster (the site's real EA Monster cut-out, drawn the way the EA Monster Run draws it) ---------- */
function drawMon(x){const M=img('ea-mon-body.webp'),m=mon,hh=50*u;/* Ki 3:58 AM: a lil smaller (70%) */if(m.inv>0&&Math.sin(t*30)>.3)x.globalAlpha=.5;x.save();x.translate(m.x,m.y);x.rotate(m.rot);x.scale(1-m.sq*.12,1+m.sq*.16);
 x.save();x.globalCompositeOperation='lighter';glow(x,0,4*u,hh*.75,'rgba(57,255,20,.3)');x.restore();
 if(ok(M)){const ww=hh*M.naturalWidth/M.naturalHeight;x.save();x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=12*u;x.shadowOffsetY=7*u;x.drawImage(M,-ww*.5,-hh*.55,ww,hh);x.restore()}
 else{const g=x.createRadialGradient(-6*u,-6*u,2,0,0,24*u);g.addColorStop(0,'#c6ff8a');g.addColorStop(1,'#1d8a0c');x.fillStyle=g;x.beginPath();x.arc(0,0,24*u,0,TAU);x.fill()}
 x.fillStyle='#39d80c';for(let i=0;i<3;i++){const dx=-9*u+i*9*u,dl=(3+3*Math.sin(t*5+i*2.1))*u,y0=hh*.4;x.beginPath();x.moveTo(dx-1.6*u,y0);x.quadraticCurveTo(dx-1.6*u,y0+dl,dx,y0+dl+2.4*u);x.quadraticCurveTo(dx+1.6*u,y0+dl,dx+1.6*u,y0);x.fill()}
 if(shield>0){x.save();x.globalCompositeOperation='lighter';x.strokeStyle='rgba(120,255,80,'+(.5+.3*Math.sin(t*8))+')';x.lineWidth=3*u;x.beginPath();x.arc(0,0,hh*.58,0,TAU);x.stroke();glow(x,0,0,hh*.7,'rgba(57,255,20,.22)');x.restore()}
 x.restore();x.globalAlpha=1}
function flap(){if(st!=='play')return;mon.vy=-345*u;mon.sq=1;tone(520,.08,'triangle',.05,780);for(let i=0;i<5;i++)drop(mon.x-11*u+R(-6,6)*u,mon.y+14*u,R(-70,-10)*u,R(40,150)*u,R(2.2,4))}
function hitBuilding(){if(mon.inv>0)return;if(shield>0){shield=0;flash=.25;mon.inv=1.1;tone(300,.2,'sine',.06,600);burst(mon.x,mon.y,['#39ff14','#c6ff8a','#fff'],26,300*u);pop('SHIELD POPPED',mon.x,mon.y-50*u,'#c6ff8a');return}die('Hit a building')}
function die(why){if(st!=='play')return;st='dead';shake=.8;flash=.5;tone(140,.35,'sawtooth',.06,60);burst(mon.x,mon.y,['#39ff14','#c6ff8a','#fff','#d4111b'],40,320*u);api.gameOver(sc,why)}

/* ---------- bosses ---------- */
function mkBoss(k){return k===1?{k,hp:8,hpM:8,x:W*.7,y:H*.2,ang:.25,dir:1,hit:0,splats:[],glob:[],t:0}:{k,hp:12,hpM:12,x:W*.62,y:H*.19,hit:0,splats:[],glob:[],suds:[],sT:2.4,t:0}}
function throwAt(){if(!boss||boss.hp<=0)return;boss.glob.push({x:mon.x,y:mon.y,tx:boss.x,ty:boss.y,l:0})}
function bossDmg(){boss.hp--;boss.hit=.3;shake=Math.max(shake,.4);tone(200,.15,'square',.06,90);burst(boss.x+R(-30,30)*u,boss.y,['#39ff14','#c6ff8a','#fff'],22,240*u);boss.splats.push({a:R(-.9,.9),b:R(-.5,.5),s:R(.6,1.1)});add(25);
 if(boss.hp<=0){bossDone=3.5;burst(boss.x,boss.y,['#39ff14','#ffcf3a','#fff','#4fe3ff'],70,420*u);pop('BOSSED UP!',W/2,H*.36,'#39ff14');tone(660,.3,'triangle',.07,1320);tone(880,.4,'triangle',.06,1760,.15);add(150)}}
function drawChopper(x,b){x.save();x.translate(b.x,b.y+Math.sin(b.t*2)*5*u);x.scale(1.05*u,1.05*u);x.rotate(Math.sin(b.t*1.3)*.06+(b.hp<=0?-.35:0));
 const tb=x.createLinearGradient(0,-6,0,8);tb.addColorStop(0,'#3a4a6a');tb.addColorStop(1,'#141c2c');x.fillStyle=tb;x.beginPath();x.moveTo(-10,-6);x.lineTo(-78,-4);x.lineTo(-82,2);x.lineTo(-10,8);x.fill();x.fillStyle='#1c2638';x.beginPath();x.moveTo(-74,-4);x.lineTo(-84,-22);x.lineTo(-78,-22);x.lineTo(-66,-3);x.fill();
 x.fillStyle='rgba(200,210,230,.35)';x.beginPath();x.ellipse(-80,-12,3,13,0,0,TAU);x.fill();
 const bg_=x.createLinearGradient(0,-26,0,24);bg_.addColorStop(0,'#6a80aa');bg_.addColorStop(.5,'#26344e');bg_.addColorStop(1,'#0c1220');x.fillStyle=bg_;x.beginPath();x.moveTo(-28,-10);x.quadraticCurveTo(-24,-26,6,-26);x.quadraticCurveTo(40,-24,44,2);x.quadraticCurveTo(42,20,10,22);x.lineTo(-24,20);x.quadraticCurveTo(-34,8,-28,-10);x.fill();
 x.fillStyle='#e8edf5';x.fillRect(-26,2,62,6);x.fillStyle='#0c1220';x.font='8px '+UI;x.textAlign='center';x.textBaseline='middle';x.fillText('ZONE 6 PD',5,5.2);
 const cg=x.createLinearGradient(14,-22,40,0);cg.addColorStop(0,'#bfe8ff');cg.addColorStop(1,'#1a4a7a');x.fillStyle=cg;x.beginPath();x.moveTo(12,-22);x.quadraticCurveTo(36,-20,41,-2);x.lineTo(14,-2);x.closePath();x.fill();x.fillStyle='rgba(255,255,255,.5)';x.fillRect(18,-18,10,2);
 x.strokeStyle='#0a0e16';x.lineWidth=3;x.beginPath();x.moveTo(-18,21);x.lineTo(-22,30);x.moveTo(20,21);x.lineTo(22,30);x.moveTo(-34,30);x.lineTo(36,30);x.quadraticCurveTo(42,30,42,26);x.stroke();
 x.fillStyle='#222';x.beginPath();x.arc(30,18,5,0,TAU);x.fill();x.fillStyle='#fff6d0';x.beginPath();x.arc(31,19,3,0,TAU);x.fill();
 const on=Math.sin(b.t*14)>0;x.fillStyle=on?'#ff2a2a':'#5a0a0a';x.fillRect(-6,-30,8,4);x.fillStyle=on?'#1a3a7a':'#3a7aff';x.fillRect(2,-30,8,4);x.save();x.globalCompositeOperation='lighter';glow(x,on?-2:6,-28,24,on?'rgba(255,40,40,.85)':'rgba(60,120,255,.85)');x.restore();
 x.fillStyle='#0a0e16';x.fillRect(-2,-34,4,6);x.fillStyle='rgba(210,220,235,.25)';x.beginPath();x.ellipse(0,-35,80,5,0,0,TAU);x.fill();x.strokeStyle='rgba(20,24,34,.9)';x.lineWidth=2.5;const ra=b.t*30;x.beginPath();x.moveTo(-Math.cos(ra)*80,-35);x.lineTo(Math.cos(ra)*80,-35);x.stroke();
 b.splats.forEach(p=>{x.fillStyle='#39e014';x.beginPath();x.arc(p.a*26,p.b*16,7*p.s,0,TAU);x.fill();x.fillStyle='#b6ff7a';x.beginPath();x.arc(p.a*26-2,p.b*16-2,2.5*p.s,0,TAU);x.fill();x.fillStyle='#2bc00c';x.fillRect(p.a*26-1.5,p.b*16,3,9*p.s)});
 if(b.hit>0){x.save();x.globalCompositeOperation='lighter';glow(x,0,0,70,'rgba(255,255,255,.5)',b.hit*3);x.restore()}
 if(b.hp<=0)for(let i=0;i<3;i++)glow(x,-24-i*14,-12-Math.sin(b.t*6+i)*6,14,'rgba(40,40,40,.7)');
 x.restore()}
function coneO(b){return{lx:b.x+32*u,ly:b.y+20*u+Math.sin(b.t*2)*5*u}}
function lightCone(x,b){if(b.hp<=0)return;const{lx,ly}=coneO(b),len=H*1.1,a=b.ang,sp=.17;x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(lx,ly,4,lx,ly,len);g.addColorStop(0,'rgba(255,250,220,.5)');g.addColorStop(1,'rgba(255,250,220,.04)');x.fillStyle=g;x.beginPath();x.moveTo(lx,ly);x.lineTo(lx+Math.cos(Math.PI/2+a-sp)*len,ly+Math.sin(Math.PI/2+a-sp)*len);x.lineTo(lx+Math.cos(Math.PI/2+a+sp)*len,ly+Math.sin(Math.PI/2+a+sp)*len);x.fill();x.restore()}
function inCone(b){if(b.hp<=0)return false;const{lx,ly}=coneO(b),dx=mon.x-lx,dy=mon.y-ly,an=Math.atan2(dy,dx)-(Math.PI/2+b.ang);return dy>0&&Math.abs(Math.atan2(Math.sin(an),Math.cos(an)))<.15}
function drawBlimp(x,b){x.save();x.translate(b.x,b.y+Math.sin(b.t*1.1)*6*u);x.scale(u*.95,u*.95);x.rotate(Math.sin(b.t*.7)*.03+(b.hp<=0?.25:0));const L=140,Hh=44;
 x.fillStyle='#b8c2cc';x.beginPath();x.moveTo(-L*.75,-4);x.lineTo(-L*1.02,-Hh*.95);x.lineTo(-L*.88,-4);x.fill();x.beginPath();x.moveTo(-L*.75,4);x.lineTo(-L*1.02,Hh*.95);x.lineTo(-L*.88,4);x.fill();x.fillStyle='#1e5ab4';x.fillRect(-L*1.01,-Hh*.95,12,6);x.fillRect(-L*1.01,Hh*.85,12,6);
 const eg=x.createLinearGradient(0,-Hh,0,Hh);eg.addColorStop(0,'#ffffff');eg.addColorStop(.35,'#dfe6ee');eg.addColorStop(.75,'#8a96a6');eg.addColorStop(1,'#4a5464');x.fillStyle=eg;x.beginPath();x.ellipse(0,0,L,Hh,0,0,TAU);x.fill();
 x.save();x.beginPath();x.ellipse(0,0,L,Hh,0,0,TAU);x.clip();x.fillStyle='#1e5ab4';x.fillRect(-L,-7,L*2,17);x.fillStyle='#39c0ff';x.fillRect(-L,10,L*2,3);x.fillStyle='rgba(0,0,0,.07)';for(let k=-L;k<L;k+=22)x.fillRect(k,-Hh,1.5,Hh*2);const sg=x.createLinearGradient(-L,0,L,0);sg.addColorStop(0,'rgba(0,0,0,.35)');sg.addColorStop(.3,'rgba(0,0,0,0)');sg.addColorStop(.85,'rgba(0,0,0,0)');sg.addColorStop(1,'rgba(0,0,0,.3)');x.fillStyle=sg;x.fillRect(-L,-Hh,L*2,Hh*2);x.restore();
 x.font='14px '+UI;x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.fillText('SQUEAKY CLEAN ATL',4,1.5,L*1.4);
 x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.ellipse(-L*.2,-Hh*.62,L*.5,4.5,0,0,TAU);x.fill();
 const gg=x.createLinearGradient(0,Hh-4,0,Hh+16);gg.addColorStop(0,'#d8dde4');gg.addColorStop(1,'#5a6270');x.fillStyle=gg;rr(x,-30,Hh-6,60,20,8);x.fill();x.fillStyle='#9fd8ff';for(let k=-24;k<24;k+=10)x.fillRect(k,Hh-1,7,7);x.fillStyle='#222';x.fillRect(30,Hh,10,3);x.fillStyle='rgba(200,210,230,.4)';x.beginPath();x.ellipse(42,Hh+2,2,12,0,0,TAU);x.fill();
 x.fillStyle='#4a5464';x.fillRect(-6,Hh+14,12,8);x.fillStyle='#bfe8ff';x.fillRect(-4,Hh+21,8,3);
 const on=Math.sin(b.t*9)>0;x.fillStyle=on?'#ff3a3a':'#3a7aff';x.beginPath();x.arc(L*.98,0,3,0,TAU);x.fill();x.save();x.globalCompositeOperation='lighter';glow(x,L*.98,0,18,on?'rgba(255,60,60,.8)':'rgba(60,120,255,.8)');x.restore();
 b.splats.forEach(p=>{x.fillStyle='#39e014';x.beginPath();x.arc(p.a*L*.8,p.b*Hh,10*p.s,0,TAU);x.fill();x.fillStyle='#b6ff7a';x.beginPath();x.arc(p.a*L*.8-3,p.b*Hh-3,3.5*p.s,0,TAU);x.fill();x.fillStyle='#2bc00c';x.fillRect(p.a*L*.8-2,p.b*Hh,4,14*p.s)});
 if(b.hit>0){x.save();x.globalCompositeOperation='lighter';glow(x,0,0,L,'rgba(255,255,255,.45)',b.hit*3);x.restore()}
 x.restore()}
function drawSuds(x,s){x.save();x.translate(s.x,s.y);const q=s.r,g=x.createRadialGradient(-q*.35,-q*.35,1,0,0,q);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.6,'rgba(200,235,255,.6)');g.addColorStop(1,'rgba(120,190,255,.3)');x.fillStyle=g;for(const[a,b,k]of[[0,0,1],[-.6,.3,.6],[.6,.35,.55],[.1,-.6,.5]]){x.beginPath();x.arc(a*q,b*q,q*k,0,TAU);x.fill()}x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=1.2*u;x.beginPath();x.arc(0,0,q,0,TAU);x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(-q*.4,-q*.4,q*.18,0,TAU);x.fill();x.restore()}
function drawHP(x){if(!boss)return;const bw=W*.62,X=(W-bw)/2,Y=14*u,k=Math.max(0,boss.hp/boss.hpM);x.save();x.fillStyle='rgba(0,0,0,.62)';rr(x,X-6*u,Y-6*u,bw+12*u,28*u,9*u);x.fill();x.strokeStyle='rgba(57,255,20,.65)';x.lineWidth=1.5*u;x.stroke();
 const g=x.createLinearGradient(X,0,X+bw,0);g.addColorStop(0,'#ff3a2a');g.addColorStop(1,'#ffcf3a');x.fillStyle='#2a0a0a';rr(x,X,Y+9*u,bw,8*u,4*u);x.fill();x.fillStyle=g;rr(x,X,Y+9*u,Math.max(2*u,bw*k),8*u,4*u);x.fill();x.fillStyle='rgba(255,255,255,.35)';x.fillRect(X+3*u,Y+10*u,Math.max(0,bw*k-6*u),1.5*u);
 x.font=Math.round(10*u)+'px '+UI;x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.fillText(BOSSES[boss.k-1]+'  ·  '+boss.hp+' / '+boss.hpM,W/2,Y+2*u,bw);x.restore()}
function drawBat(x,b){x.save();x.translate(b.x,b.y);x.scale(b.s*u*(b.v<0?-1:1),b.s*u);const f=Math.sin(t*16+b.ph);x.fillStyle='#120818';x.beginPath();x.ellipse(0,0,5,4,0,0,TAU);x.fill();x.beginPath();x.moveTo(-3,0);x.quadraticCurveTo(-10,-10*f-2,-18,-4*f);x.quadraticCurveTo(-12,0,-14,4);x.quadraticCurveTo(-8,2,-3,3);x.fill();x.beginPath();x.moveTo(3,0);x.quadraticCurveTo(10,-10*f-2,18,-4*f);x.quadraticCurveTo(12,0,14,4);x.quadraticCurveTo(8,2,3,3);x.fill();x.fillStyle='#ff9a2a';x.fillRect(1,-2,1.5,1.5);x.fillRect(-2.5,-2,1.5,1.5);x.restore()}
function drawOrb(x,o){const y=o.y+Math.sin(t*3+o.ph)*6*u;if(o.k==='pk'){jack(x,o.x,y,1.3);return}/* rp2 (Ki Oct 20 "ALL ICONS SHOULD LOOK REAL"): the slime orb is a real glossy slime ball; old drawing stays until it loads */{const oi=img('up2/slime-orb.webp?v=1');if(ok(oi)){x.save();x.globalCompositeOperation='lighter';glow(x,o.x,y,28*u,'rgba(57,255,20,.45)');x.restore();const d=32*u,r=oi.naturalWidth/oi.naturalHeight,w=r>=1?d:d*r,h=r>=1?d/r:d;x.drawImage(oi,o.x-w/2,y-h/2,w,h);return}}x.save();x.globalCompositeOperation='lighter';glow(x,o.x,y,28*u,'rgba(57,255,20,.55)');x.restore();const g=x.createRadialGradient(o.x-4*u,y-4*u,1,o.x,y,11*u);g.addColorStop(0,'#eaffd0');g.addColorStop(.45,'#5cff2a');g.addColorStop(1,'#137a06');x.fillStyle=g;x.beginPath();x.arc(o.x,y,11*u,0,TAU);x.fill();x.fillStyle='#2bd60c';x.beginPath();x.moveTo(o.x-3*u,y+9*u);x.quadraticCurveTo(o.x,y+19*u+Math.sin(t*4+o.ph)*3*u,o.x+3*u,y+9*u);x.fill();x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.ellipse(o.x-4*u,y-5*u,3.5*u,2*u,-.6,0,TAU);x.fill()}
function drawTrain(x,tr,deckY){/* MARTA train rolling across the overpass deck */const cw=110*u,ch=22*u;for(let i=0;i<4;i++){const X=tr.x+i*(cw+4*u),Y=deckY-ch-2*u;if(X>W+10||X+cw<-10)continue;const g=x.createLinearGradient(0,Y,0,Y+ch);g.addColorStop(0,'#e8ecf0');g.addColorStop(.6,'#a8b0b8');g.addColorStop(1,'#5a626a');x.fillStyle=g;rr(x,X,Y,cw,ch,4*u);x.fill();x.fillStyle='#0b5ea8';x.fillRect(X,Y+ch*.62,cw,2.5*u);x.fillStyle='#f58220';x.fillRect(X,Y+ch*.62+2.5*u,cw,2*u);x.fillStyle='#ffd200';x.fillRect(X,Y+ch*.62+4.5*u,cw,1.5*u);
 for(let k=X+8*u;k<X+cw-12*u;k+=14*u){x.fillStyle='#ffe9b0';x.fillRect(k,Y+4*u,9*u,7*u);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(k,Y+9*u,9*u,2*u)}if(i===0){x.save();x.globalCompositeOperation='lighter';glow(x,X-4*u,Y+ch*.5,30*u,'rgba(255,240,180,.7)');x.restore()}}}
/* ---------- level setup + mid-level switch-ups ---------- */
let lt=0,half=0;const SPD=n=>n===11?1.6:Math.min(1.6,1+(n-1)*.055+((n===5||n===10)?.1:0)),DUR=n=>(window.NWLevelKit&&NWLevelKit.dur?NWLevelKit.dur(n):(n===5||n===10)?75:62);
const HALF=['NIGHT FALLS ON MORELAND','THE BLOCKS START MOVING','DOUBLE TIME SHIFT','SLIME RUSH: MORE ORBS','PHASE 2: TWO SWEEPS','THUNDERSTORM','STRONGER GUSTS','RUSH HOUR TRAINS','TOP SPEED','PHASE 2: SUDS STORM','THE FOG ROLLS IN'];
function setup(n){lv=n;cf=Object.assign({},SC[n]||SC[1]);bg=null;lay=[];bl=[];orbs=[];gust=null;gustT=4;train=null;trainT=1.5;heat=0;bolt=0;boltT=3;bossDone=0;lt=0;half=0;spawnD=W*.35;
 boss=cf.boss?mkBoss(cf.boss):null;hint=3;bats=[];if(cf.hal)for(let i=0;i<6;i++)bats.push({x:R(0,W),y:R(H*.08,H*.45),v:R(40,90)*(Math.random()<.5?-1:1),ph:R(0,9),s:R(.8,1.3)});rain=[]}
function onHalf(){half=1;const n=lv;pop(HALF[n-1]||'SWITCH UP',W/2,H*.3,'#c6ff8a');tone(440,.12,'triangle',.05,880);
 if(n===1){cf.lit=.6;cf.gap*=.95}else if(n===2){cf.slide=.5}else if(n===3){cf.slide=1;cf.sfast=1;cf.sp*=1.06}else if(n===4){cf.orbs=1.4;cf.gap*=.95}
 else if(n===6){cf.storm=1}else if(n===7){cf.gust2=1}else if(n===8){cf.gap*=.94;cf.trains=1}else if(n===9){cf.sp*=1.1}else if(n===11){cf.fog=1;for(let i=0;i<5;i++)bats.push({x:R(0,W),y:R(H*.08,H*.5),v:R(50,100)*(Math.random()<.5?-1:1),ph:R(0,9),s:R(.8,1.3)})}}

let lakeC=null,wind=[],dusk=0;
function lakeTile(){const L=img('fl-lake.webp');if(!ok(L))return null;if(!lakeC){const[cv,q]=off(2160,68);q.drawImage(L,0,0);q.save();q.translate(2160,0);q.scale(-1,1);q.drawImage(L,0,0);q.restore();lakeC=cv}return lakeC}
function advance(){try{const G=Classics._g();if(lv<10)G._lv(lv+1);else if(window.NWHAL)G._lv(11);else{boss=null;pop('ZONE 6 CHAMP',W/2,H*.36,'#39ff14')}}catch(e){boss=null}}
function update(dt){t+=dt;shake=Math.max(0,shake-dt*1.6);flash=Math.max(0,flash-dt*1.4);bolt=Math.max(0,bolt-dt*2.2);if(hint>0)hint-=dt;
 for(const p of P){p.l+=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}P=P.filter(p=>p.l<p.m);
 for(const d of drops){d.l+=dt;d.vy+=700*u*dt;d.x+=d.vx*dt;d.y+=d.vy*dt}drops=drops.filter(d=>d.l<d.m&&d.y<H);
 for(const p of pops)p.l+=dt;pops=pops.filter(p=>p.l<1.4);
 bats.forEach(b=>{b.x+=b.v*u*dt;b.y+=Math.sin(t*2+b.ph)*12*u*dt;if(b.x<-30)b.x=W+30;if(b.x>W+30)b.x=-30});
 if(cf.rain){const n=cf.storm?150:85;while(rain.length<n)rain.push({x:R(0,W*1.3),y:R(-H,H),v:R(.8,1.2)});for(const r of rain){r.y+=900*u*r.v*dt;r.x-=220*u*r.v*dt;if(r.y>H){r.y=R(-60,0);r.x=R(0,W*1.3)}}boltT-=dt;if(boltT<=0){bolt=.4;boltT=cf.storm?R(2,3.5):R(5,8);tone(55,.6,'sawtooth',.03,40)}}
 if(st==='wait'){mon.y=H*.42+Math.sin(t*3)*8*u;mon.rot=Math.sin(t*2)*.05;scroll+=cf.sp*u*dt*.5;return}
 if(st==='dead'){mon.vy+=950*u*dt;mon.y=Math.min(GY()-24*u,mon.y+mon.vy*dt);mon.rot=Math.min(1.5,mon.rot+dt*3);return}
 lt+=dt;if(!half&&lt>DUR(lv)*.5*SPD(lv))onHalf();if(lv===1&&half)dusk=Math.min(.42,dusk+dt*.05);
 const sp=cf.sp*u;scroll+=sp*dt;
 /* wind gusts: warned, then they push */
 let acc=950*u;if(cf.wind){if(gust){gust.l-=dt;if(gust.l<1.3)acc+=gust.dir*(cf.gust2?640:450)*u;if(gust.l<=0)gust=null}else{gustT-=dt;if(gustT<=0){gust={dir:Math.random()<.5?-1:1,l:1.9};gustT=R(2.6,4.4)*(cf.gust2?.7:1);pop(gust.dir<0?'UPDRAFT!':'DOWNDRAFT!',W/2,H*.22,'#a8fff0');tone(200,.5,'sine',.03,120)}}
  if(gust&&Math.random()<dt*40)wind.push({x:W+10,y:R(0,GY()),vx:-R(500,800)*u,vy:gust.dir*R(60,160)*u,l:0,k:Math.random()<.3})}
 for(const w_ of wind){w_.l+=dt;w_.x+=w_.vx*dt;w_.y+=w_.vy*dt}wind=wind.filter(w_=>w_.x>-40&&w_.l<2);
 mon.vy=Math.min(mon.vy+acc*dt,640*u);mon.y+=mon.vy*dt;mon.rot=CL(mon.vy/(560*u),-.42,1);mon.sq=Math.max(0,mon.sq-dt*5);mon.inv=Math.max(0,mon.inv-dt);
 if(mon.y<14*u){mon.y=14*u;mon.vy=Math.max(0,mon.vy)}
 if(Math.random()<dt*7)drop(mon.x-18*u+R(-4,4)*u,mon.y+20*u,-R(10,50)*u,R(20,80)*u,R(1.8,3.2));
 spawnD-=sp*dt;if(spawnD<=0&&bossDone<=0){spawn();spawnD=cf.sp2*u*(boss?1.12:1)}
 const hr=11.5*u;
 for(const b of bl){b.x-=sp*dt;if(b.sl)b.cy=b.cy0+Math.sin(t*(cf.sfast?2.7:1.6)+b.ph)*b.sl;
  if(!b.passed&&b.x+b.w/2<mon.x-hr){b.passed=true;gates++;add(10);tone(880,.06,'square',.04);burst(mon.x+10*u,mon.y,['#ffcf3a','#fff','#39ff14'],10,160*u,0)}
  if(Math.abs(mon.x-b.x)<b.w/2+hr*.85&&(mon.y-hr<b.cy-b.gap/2||mon.y+hr>b.cy+b.gap/2))hitBuilding()}
 bl=bl.filter(b=>b.x>-b.w-40*u);
 for(const o of orbs){o.x-=sp*dt;const y=o.y+Math.sin(t*3+o.ph)*6*u;if(!o.got&&Math.hypot(o.x-mon.x,y-mon.y)<30*u){o.got=1;
  if(o.k==='pk'){add(10);pop('+10',o.x,y-20*u,'#ff9a2a');burst(o.x,y,['#ff9a2a','#ffe066','#fff'],18,200*u)}
  else if(boss&&boss.hp>0){throwAt();add(5);pop('SLIME!',o.x,y-20*u,'#c6ff8a');burst(o.x,y,['#39ff14','#c6ff8a'],14,180*u);tone(700,.08,'triangle',.05,1100)}
  else{shield=1;add(5);pop('SLIME SHIELD',o.x,y-24*u,'#c6ff8a');burst(o.x,y,['#39ff14','#c6ff8a','#fff'],18,200*u);tone(660,.1,'triangle',.05,990)}}}
 orbs=orbs.filter(o=>!o.got&&o.x>-40*u);
 if(boss){const b=boss;b.t+=dt;b.hit=Math.max(0,b.hit-dt);
  if(b.hp<=0){b.y+=60*u*dt;b.x+=50*u*dt}
  else if(b.k===1){b.x=W*.68+Math.sin(b.t*.6)*W*.1;b.y=H*.2+Math.sin(b.t*.9)*10*u;b.ang=.3+Math.sin(b.t*(half?1.3:.85))*(half?.72:.58);
   if(inCone(b)){heat=Math.min(1,heat+dt/1.15);if(Math.random()<dt*6)tone(990,.04,'square',.025)}else heat=Math.max(0,heat-dt*.9);if(heat>=1)die('Caught in the spotlight')}
  else{b.x=W*.6+Math.sin(b.t*.4)*W*.12;b.y=H*.19+Math.sin(b.t*.8)*8*u;b.sT-=dt;if(b.sT<=0){b.sT=half?R(.8,1.2):R(1.5,2.1);const n=half?2:1;for(let i=0;i<n;i++)b.suds.push({x:b.x+R(-20,20)*u,y:b.y+64*u,vy:R(30,60)*u,r:R(13,19)*u,ph:R(0,9)})}}
  if(b.suds)for(const s of b.suds){s.x-=sp*.3*dt;s.y+=s.vy*dt;s.x+=Math.sin(t*2+s.ph)*14*u*dt;if(!s.pop&&Math.hypot(s.x-mon.x,s.y-mon.y)<s.r+9*u){s.pop=1;burst(s.x,s.y,['#fff','#bfe8ff'],16,160*u);hitBuilding()}}
  if(b.suds)b.suds=b.suds.filter(s=>!s.pop&&s.y<GY()+20*u&&s.x>-30);
  for(const g of b.glob){g.l+=dt*1.7;if(g.l>=1&&!g.done){g.done=1;bossDmg()}}b.glob=b.glob.filter(g=>!g.done)}
 if(bossDone>0){bossDone-=dt;if(bossDone<=0)advance()}
 if(mon.y+hr>GY())die('Fell in the slime');
 if(cf.marta){trainT-=dt;if(!train&&trainT<=0){train={x:W+20*u};trainT=cf.trains?R(2.5,4):R(5,8);tone(180,.6,'triangle',.03,140)}if(train){train.x-=(sp+250*u)*dt;if(train.x<-480*u)train=null}}}

function draw(x){const gy=GY();if(!bg||bg.w!==W||bg.h!==H)buildBG();
 x.save();if(shake>0){const a=shake*shake*12*u;x.translate(Math.sin(t*91)*a,Math.cos(t*73)*a)}
 x.drawImage(bg,0,0,W,H);
 if(bolt>0){x.save();x.globalCompositeOperation='lighter';x.fillStyle='rgba(200,215,255,'+(bolt*.55)+')';x.fillRect(0,0,W,gy);x.restore()}
 for(let i=0;i<2;i++){const L=lay[i];if(!L)continue;const k=i?.32:.12,o=(scroll*k)%L.w;x.drawImage(L,-o,0,L.w,L.h);x.drawImage(L,L.w-o-1,0,L.w,L.h)}
 if(dusk>0){x.fillStyle='rgba(8,2,24,'+dusk+')';x.fillRect(0,0,W,gy)}
 /* street haze where the buildings meet the slime */const hz=x.createLinearGradient(0,gy-120*u,0,gy);hz.addColorStop(0,'rgba(0,0,0,0)');hz.addColorStop(1,cf.hal?'rgba(255,110,20,.25)':'rgba(57,255,20,.12)');x.fillStyle=hz;x.fillRect(0,gy-120*u,W,120*u);
 if(boss&&boss.k===1)lightCone(x,boss);
 for(const b of bl){const tc=b.top,bc=b.bot;x.save();x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=14*u;x.shadowOffsetX=-6*u;
  x.drawImage(tc,b.x-b.w/2-tc.ox,b.cy-b.gap/2-b.topH,tc.w,tc.h);x.drawImage(bc,b.x-b.w/2-bc.ox,b.cy+b.gap/2-bc.oy,bc.w,bc.h);x.restore()}
 if(cf.marta){/* the MARTA overpass deck across the top */const dy=62*u;if(train)drawTrain(x,train,dy-12*u);const dg=x.createLinearGradient(0,dy-14*u,0,dy+8*u);dg.addColorStop(0,'#d0c8bc');dg.addColorStop(.5,'#8a847a');dg.addColorStop(1,'#3a3630');x.fillStyle=dg;x.fillRect(0,dy-14*u,W,22*u);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,dy+8*u,W,4*u);
  x.fillStyle='#5a564e';const so=(scroll)%(40*u);for(let k=-so;k<W;k+=40*u)x.fillRect(k,dy-26*u,2.5*u,12*u);x.fillRect(0,dy-26*u,W,2*u);for(let k=-(scroll%(160*u));k<W;k+=160*u){x.fillStyle='#2a2622';x.fillRect(k,dy-46*u,2.5*u,32*u);x.fillRect(k-6*u,dy-46*u,14*u,2.5*u);x.save();x.globalCompositeOperation='lighter';glow(x,k+6*u,dy-42*u,22*u,'rgba(255,170,60,.7)');x.restore()}}
 /* the cover's slime lake as the ground */const lk=lakeTile(),lh=H-gy;if(lk){const sw=lh/68*2160*1.15,o=(scroll*1.0)%sw;x.drawImage(lk,-o,gy,sw,lh);x.drawImage(lk,sw-o-1,gy,sw,lh)}else{x.fillStyle='#0a2a08';x.fillRect(0,gy,W,lh)}
 const lg=x.createLinearGradient(0,gy,0,gy+18*u);lg.addColorStop(0,'rgba(0,0,0,.65)');lg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=lg;x.fillRect(0,gy,W,18*u);x.fillStyle='#7dff4a';x.globalAlpha=.8;x.fillRect(0,gy,W,1.5*u);x.globalAlpha=1;
 if(cf.hal){x.fillStyle='rgba(120,30,160,.25)';x.fillRect(0,gy,W,lh)}
 if(boss&&boss.k===1)drawChopper(x,boss);if(boss&&boss.k===2){drawBlimp(x,boss);boss.suds.forEach(s=>drawSuds(x,s))}
 for(const o of orbs)drawOrb(x,o);
 if(boss)for(const g of boss.glob){const k=g.l,X=g.x+(boss.x-g.x)*k,Y=g.y+(boss.y-g.y)*k-Math.sin(k*Math.PI)*90*u;x.save();x.globalCompositeOperation='lighter';glow(x,X,Y,18*u,'rgba(57,255,20,.7)');x.restore();x.fillStyle='#5cff2a';x.beginPath();x.arc(X,Y,7*u,0,TAU);x.fill()}
 /* slime droplets trailing the monster */for(const d of drops){const a=1-d.l/d.m;x.globalAlpha=a;const g=x.createRadialGradient(d.x-d.s*.3,d.y-d.s*.3,.5,d.x,d.y,d.s);g.addColorStop(0,'#eaffd0');g.addColorStop(.5,'#45e81a');g.addColorStop(1,'#137a06');x.fillStyle=g;x.beginPath();x.ellipse(d.x,d.y,d.s*.85,d.s*1.15,Math.atan2(d.vy,d.vx)-Math.PI/2,0,TAU);x.fill()}x.globalAlpha=1;
 if(mon)drawMon(x);
 x.save();x.globalCompositeOperation='lighter';for(const p of P){x.globalAlpha=1-p.l/p.m;x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,p.s,0,TAU);x.fill()}x.restore();x.globalAlpha=1;
 if(cf.rain){x.save();x.strokeStyle='rgba(190,215,255,.35)';x.lineWidth=1*u;x.beginPath();for(const r of rain){x.moveTo(r.x,r.y);x.lineTo(r.x+5*u,r.y-20*u)}x.stroke();x.restore()}
 if(wind.length){x.save();for(const w_ of wind){if(w_.k){x.fillStyle='rgba(240,235,220,.8)';x.save();x.translate(w_.x,w_.y);x.rotate(t*6+w_.y);x.fillRect(-4*u,-3*u,8*u,6*u);x.restore()}else{x.strokeStyle='rgba(200,255,240,.35)';x.lineWidth=1.2*u;x.beginPath();x.moveTo(w_.x,w_.y);x.lineTo(w_.x+40*u,w_.y-w_.vy*.06);x.stroke()}}x.restore()}
 if(cf.fog){for(let i=0;i<3;i++){const fx=((t*20*u*(i+1))%(W*1.5))-W*.25;glow(x,fx,gy-30*u-i*60*u,W*.6,'rgba(190,140,255,.18)')}}
 for(const b of bats)drawBat(x,b);
 x.restore();
 if(bolt>.25){x.fillStyle='rgba(255,255,255,'+((bolt-.25)*1.2)+')';x.fillRect(0,0,W,H)}
 if(flash>0){const g=x.createRadialGradient(W/2,H/2,Math.min(W,H)*.25,W/2,H/2,Math.max(W,H)*.7);g.addColorStop(0,'rgba(57,255,20,0)');g.addColorStop(1,'rgba(57,255,20,'+(flash*.8)+')');x.fillStyle=g;x.fillRect(0,0,W,H)}
 /* spotted meter */if(boss&&boss.k===1&&heat>0&&st==='play'){x.save();x.strokeStyle='rgba(0,0,0,.6)';x.lineWidth=6*u;x.beginPath();x.arc(mon.x,mon.y,46*u,-Math.PI/2,-Math.PI/2+TAU);x.stroke();x.strokeStyle=heat>.7?'#ff3a2a':'#ffe066';x.lineWidth=4*u;x.beginPath();x.arc(mon.x,mon.y,46*u,-Math.PI/2,-Math.PI/2+TAU*heat);x.stroke();x.font=Math.round(12*u)+'px '+UI;x.textAlign='center';x.fillStyle='#fff';x.strokeStyle='#000';x.lineWidth=3*u;x.strokeText('SPOTTED!',mon.x,mon.y-54*u);x.fillText('SPOTTED!',mon.x,mon.y-54*u);x.restore()}
 if(boss&&boss.hp>0)drawHP(x);
 for(const p of pops){const k=p.l/1.4,a=k<.15?k/.15:k>.7?(1-k)/.3:1;x.save();x.globalAlpha=Math.max(0,a);x.font=Math.round(17*u)+'px '+UI;x.textAlign='center';x.textBaseline='middle';x.lineWidth=4*u;x.strokeStyle='#000';x.strokeText(p.txt,p.x,p.y-k*30*u,W*.9);x.fillStyle=p.col;x.shadowColor=p.col;x.shadowBlur=10*u;x.fillText(p.txt,p.x,p.y-k*30*u,W*.9);x.restore()}
 if(st==='play'&&hint>0&&boss){x.save();x.globalAlpha=Math.min(1,hint);x.font=Math.round(13*u)+'px '+UI;x.textAlign='center';x.fillStyle='#fff';x.strokeStyle='#000';x.lineWidth=3.5*u;const s=boss.k===1?'GRAB SLIME ORBS TO HIT THE CHOPPER · STAY OUT OF THE LIGHT':'GRAB SLIME ORBS TO HIT THE BLIMP · DODGE THE SUDS';x.strokeText(s,W/2,H*.2,W*.94);x.fillText(s,W/2,H*.2,W*.94);x.restore()}
 if(st==='wait'){const T=img('t/ea-monster-title.webp');x.save();x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,0,W,H);if(ok(T)){const tw=W*.86,th=tw*T.naturalHeight/T.naturalWidth;x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=18*u;x.drawImage(T,(W-tw)/2,H*.13,tw,th)}
  x.shadowBlur=0;x.font=Math.round(26*u)+'px '+UI;x.textAlign='center';x.fillStyle='#c6ff8a';x.strokeStyle='#000';x.lineWidth=5*u;const s='SLIME FLAP';x.strokeText(s,W/2,H*.13+W*.3+18*u);x.fillText(s,W/2,H*.13+W*.3+18*u);x.font=Math.round(18*u)+'px '+UI;x.fillStyle='#fff';x.strokeText('TAP TO FLAP',W/2,H*.72);x.fillText('TAP TO FLAP',W/2,H*.72);x.restore()}}
return{
 names:NAMES,bosses:BOSSES,lvName:n=>NAMES[(n|0)-1]||'',bossName:n=>n===5?BOSSES[0]:n===10?BOSSES[1]:'BOSS',
 setLevel:n=>{setup(n|0||1);if(mon){mon.y=H*.42;mon.vy=-100*u;mon.inv=1.4}},
 resize:(w,h)=>{W=w;H=h;u=Math.min(w/360,h/640);bg=null;lay=[];bl=[];orbs=[];BP=null;lakeC=null;spawnD=W*.35;if(mon)mon.x=W*.28},
 reset:()=>{mon={x:W*.28,y:H*.42,vy:0,rot:0,sq:0,inv:0};sc=0;gates=0;st='wait';P=[];drops=[];pops=[];wind=[];shield=0;shake=0;flash=0;dusk=0;setup(lv||1);api.setScore(0)},
 begin:()=>{st='play';hint=3;flap()},
 input:(d,on)=>{if(on!==false&&(d==='u'||d==='c'))flap()},release:()=>{},action:()=>flap(),tap:()=>flap(),ptouch:(X,Y,ph)=>{if(ph==='d')flap()},
 update,draw,score:()=>sc,running:()=>st==='play',
 state:()=>({kind:KEY,state:st,score:sc,gates,y:mon?mon.y:0,buildings:bl.length,level:lv,bossHP:boss?Math.max(0,boss.hp):null,shield,vy:mon?mon.vy:0,next:(()=>{const b=bl.find(b=>b.x+b.w/2>(mon?mon.x:0)-10*u);return b?b.cy:H*.45})()})}};
window.NW_FLAP_V=3;if(window.NWLevelKit)NWLevelKit.apply()})();
