/* NUDY WORLD · EV4L INVADERS v4 (round 4, Oct 19 2026). Ki 3:59 AM: "Chucky from running game shooting the real ea monsters"; Ki 4:00 AM: "Dr. Evil themed carnival background".
The player is Chucky, the real Zone 6 Runner cut-out (img/nudy-run.webp, scale only, face untouched). He stands on the woods floor and fires gold beams from his raised hand (Ki 12:47 PM Oct 19); the monsters drip green slime.
The invaders are the REAL EA Monster cut-out (img/ea-mon-body.webp), all slime green (Ki 12:33 PM Oct 19), with Galaga swoops, bobbing; a hit pops them into a slime splat (no gore).
Backdrop: DR. EV4L'S CARNIVAL at night, built from the real Dr. Ev4l art (img/inv-*.webp are crops of logo-dr-ev4l.webp / cover-dr-ev4l.webp), the real Nudy Land Ferris wheel + coaster cut-outs and drawn, shaded carnival detail.
10 named waves (each its own formation + a mid-level switch-up) + haunted L11. Bosses: L5 the Big Top EA Monster, L10 the Mothership + the Giant EA Monster, with HP bars.
Levels, cards, select, combo and saved progress come from nw-levelkit.js (this engine exposes setLevel / lvName / bossName / state().bossHP). Canvas only. Websites by Ki. */
(()=>{if(!window.Classics||!Classics._eng)return;
const ENG=Classics._eng,KEY='ev4l',TAU=Math.PI*2,R=(a,b)=>a+Math.random()*(b-a),UI="Anton,Impact,sans-serif",CL=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,k)=>a+(b-a)*k;
const IM={};function img(n){let i=IM[n];if(!i){i=IM[n]=new Image();i.decoding='async';i.src='img/'+n}return i}
const ok=i=>i&&i.complete&&i.naturalWidth>0;
const MON='ea-mon-body.webp',RUN='nudy-run.webp';
[MON,RUN,'r4/ev4l-scene.webp','r4/ev4l-sign.webp'].forEach(img);
/* r4c (Ki 6:53 PM Oct 19): the skulls were too big and Nudy was missing from the back: the backdrop is now the whole real Dr. Ev4l cover scene (img/r4/ev4l-scene.webp, 1400px source) framed on Nudy holding Chucky, so the skull heads read at their real, smaller size; the placard is re-cut whole (img/r4/ev4l-sign.webp) so DR. EV4L is never cut; on laptop the player is 1.5x */
const PSZ=(()=>{try{return matchMedia('(pointer:fine)').matches&&!matchMedia('(any-pointer:coarse)').matches?1.5:1}catch(e){return 1}})();
let AC=null;function tone(f,d,ty,v,f2,dl){try{if(localStorage.getItem('cl-snd')==='0')return}catch(e){}try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const t=AC.currentTime+(dl||0),o=AC.createOscillator(),g=AC.createGain();o.type=ty||'square';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v||.05,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.02)}catch(e){}}
const GS={};function glow(x,X,Y,r,col,a){let c=GS[col];if(!c){c=GS[col]=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d'),g=q.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=g;q.fillRect(0,0,64,64)}const pa=x.globalAlpha;x.globalAlpha=pa*CL(a==null?1:a,0,1);x.drawImage(c,X-r,Y-r,r*2,r*2);x.globalAlpha=pa}
const DPR=()=>Math.min(2,window.devicePixelRatio||1);
function off(w,h){const d=DPR(),c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w*d));c.height=Math.max(1,Math.ceil(h*d));const x=c.getContext('2d');x.scale(d,d);c.w=w;c.h=h;return[c,x]}
function rr(x,X,Y,w,h,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()}
function rng(s){s=(s|0)%2147483647;if(s<=0)s+=2147483646;return()=>(s=s*16807%2147483647)/2147483647}
/* tinted copies of the real monster (row variants); the green row is the untouched cut-out */
const TC={};function mon(tint){if(!tint)return img(MON);if(TC[tint])return TC[tint];const s=img(MON);if(!ok(s))return s;const c=document.createElement('canvas');c.width=s.naturalWidth;c.height=s.naturalHeight;const q=c.getContext('2d');q.drawImage(s,0,0);q.globalCompositeOperation='color';q.globalAlpha=.85;q.fillStyle=tint;q.fillRect(0,0,c.width,c.height);q.globalAlpha=1;q.globalCompositeOperation='destination-in';q.drawImage(s,0,0);return TC[tint]=c}
/* Ki 12:33 PM Oct 19: 'All monsters green' — every invader is the real slime-green EA Monster (no gold/purple rows) */
const TINTS=[null,null,null],SPLAT=['#39ff14','#39ff14','#39ff14'],HAUNT=[null,null,null];
/* ---------- the 11 waves ---------- */
const NAMES=['THE GATES','THE MIDWAY','THE FERRIS WHEEL','THE FUNHOUSE','BOSS · THE BIG TOP','THE COASTER','THE GAME BOOTHS','THE SIDESHOW','FIREWORKS NIGHT','BOSS · THE MOTHERSHIP','HAUNTED CARNIVAL'];
const BOSSES=['THE BIG TOP EA MONSTER','THE MOTHERSHIP'];
/* A = opening formation, B = the mid-level switch-up (about 30 s in) */
const LV={
1:{sc:'gates',sky:.62,grade:'rgba(150,10,20,.30)',neon:'#ff2d3c',A:{f:'grid',rows:3,cols:6},B:{f:'grid',rows:4,cols:6,armor:1},sw:'ARMORED ROW INCOMING',fire:.55},
2:{sc:'midway',sky:0,grade:'rgba(200,80,10,.26)',neon:'#ffb02e',A:{f:'chev',n:11},B:{f:'grid',rows:3,cols:6,fast:1},sw:'THEY SPED UP',fire:.65},
3:{sc:'wheel',sky:.15,grade:'rgba(60,30,160,.28)',neon:'#9f7bff',A:{f:'ring',n:10},B:{f:'ring',n:14,two:1},sw:'DOUBLE WHEEL',fire:.6},
4:{sc:'fun',sky:.82,grade:'rgba(170,0,40,.30)',neon:'#39ff14',A:{f:'check',rows:4,cols:6},B:{f:'dive',rows:3,cols:6},sw:'DIVE BOMBERS',fire:.7},
5:{sc:'bigtop',sky:.5,grade:'rgba(160,0,10,.34)',neon:'#ffcf3a',boss:1,fire:.5},
6:{sc:'coaster',sky:.3,grade:'rgba(20,140,60,.24)',neon:'#39ff14',A:{f:'train',n:12},B:{f:'train',n:16,two:1},sw:'SECOND TRAIN',fire:.7},
7:{sc:'booths',sky:.7,grade:'rgba(200,140,20,.22)',neon:'#ffcf3a',A:{f:'gallery',rows:3,cols:5},B:{f:'gallery',rows:4,cols:5,fast:1},sw:'GALLERY SPEEDS UP',fire:.75},
8:{sc:'side',sky:.45,grade:'rgba(110,20,170,.32)',neon:'#c47bff',A:{f:'dive',rows:3,cols:6},B:{f:'split',rows:4,cols:6},sw:'THEY SPLIT UP',fire:.8},
9:{sc:'fire',sky:1,grade:'rgba(30,20,90,.30)',neon:'#7fd4ff',A:{f:'burst',n:14},B:{f:'burst',n:18,two:1},sw:'GRAND FINALE',fire:.85},
10:{sc:'ship',sky:.92,grade:'rgba(120,0,40,.36)',neon:'#ff2d3c',boss:2,fire:.6},
11:{sc:'haunt',sky:.2,grade:'rgba(70,10,110,.40)',neon:'#ff8a1a',A:{f:'ghost',rows:4,cols:6},B:{f:'ghost',rows:4,cols:6,dive:1},sw:'THE GHOSTS DIVE',fire:.7,hal:1}};
const kitSpeed=n=>n===11?1.6:Math.min(1.6,1+(n-1)*.055+((n===5||n===10)?.1:0));
/* ---------- carnival drawing (shaded, no clip-art) ---------- */
function cover(x,im,X,Y,w,h,fx){if(!ok(im))return;const iw=im.naturalWidth,ih=im.naturalHeight,s=Math.max(w/iw,h/ih),sw=w/s,sh=h/s,sx=(iw-sw)*CL(fx==null?.5:fx,0,1),sy=(ih-sh)*.5;x.drawImage(im,sx,sy,sw,sh,X,Y,w,h)}
function tent(x,cx,base,w,h,cA,cB,u,lit){/* striped carnival tent: walls, cone roof, scallop valance, pennant */
 const wh=h*.42,rh=h-wh,L=cx-w/2;x.save();
 x.fillStyle='rgba(0,0,0,.45)';x.beginPath();x.ellipse(cx,base,w*.62,h*.06,0,0,TAU);x.fill();
 x.save();x.beginPath();x.rect(L,base-wh,w,wh);x.clip();const n=8;for(let i=0;i<n;i++){x.fillStyle=i%2?cA:cB;x.fillRect(L+i*w/n,base-wh,w/n+.5,wh)}
 const g=x.createLinearGradient(L,0,L+w,0);g.addColorStop(0,'rgba(0,0,0,.55)');g.addColorStop(.45,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.6)');x.fillStyle=g;x.fillRect(L,base-wh,w,wh);
 x.fillStyle='rgba(0,0,0,.25)';x.fillRect(L,base-wh*.12,w,wh*.12);x.restore();
 /* door */const dw=w*.22;x.fillStyle='#0a0204';x.beginPath();x.moveTo(cx-dw/2,base);x.lineTo(cx-dw/2,base-wh*.62);x.quadraticCurveTo(cx,base-wh*.85,cx+dw/2,base-wh*.62);x.lineTo(cx+dw/2,base);x.fill();
 if(lit){x.globalCompositeOperation='lighter';glow(x,cx,base-wh*.3,dw*1.1,'rgba(255,170,60,.55)',lit);x.globalCompositeOperation='source-over'}
 /* roof */x.save();x.beginPath();x.moveTo(L-w*.06,base-wh);x.quadraticCurveTo(cx-w*.12,base-wh-rh*.55,cx,base-h);x.quadraticCurveTo(cx+w*.12,base-wh-rh*.55,L+w*1.06,base-wh);x.closePath();x.clip();
 for(let i=0;i<10;i++){x.fillStyle=i%2?cA:cB;x.beginPath();x.moveTo(cx,base-h);x.lineTo(L-w*.06+i*w*1.12/10,base-wh);x.lineTo(L-w*.06+(i+1)*w*1.12/10,base-wh);x.closePath();x.fill()}
 const rg=x.createLinearGradient(L,0,L+w,0);rg.addColorStop(0,'rgba(0,0,0,.6)');rg.addColorStop(.4,'rgba(255,255,255,.08)');rg.addColorStop(1,'rgba(0,0,0,.65)');x.fillStyle=rg;x.fillRect(L-w*.1,base-h,w*1.2,rh);x.restore();
 /* valance scallops */const sc=7,sw=w*1.12/sc;for(let i=0;i<sc;i++){x.fillStyle=i%2?cB:cA;x.beginPath();x.moveTo(L-w*.06+i*sw,base-wh);x.lineTo(L-w*.06+(i+1)*sw,base-wh);x.arc(L-w*.06+(i+.5)*sw,base-wh,sw/2,0,Math.PI);x.fill()}
 x.fillStyle='rgba(0,0,0,.3)';x.fillRect(L-w*.06,base-wh,w*1.12,2*u);
 /* pole + pennant */x.strokeStyle='#2a1a10';x.lineWidth=2*u;x.beginPath();x.moveTo(cx,base-h);x.lineTo(cx,base-h-12*u);x.stroke();x.fillStyle=cA;x.beginPath();x.moveTo(cx,base-h-12*u);x.lineTo(cx+10*u,base-h-9*u);x.lineTo(cx,base-h-6*u);x.fill();x.restore()}
function lights(x,X1,Y1,X2,Y2,sag,n,t,u,cols){/* string lights on a catenary, twinkling */x.save();x.strokeStyle='rgba(20,10,10,.9)';x.lineWidth=1.2*u;x.beginPath();x.moveTo(X1,Y1);x.quadraticCurveTo((X1+X2)/2,(Y1+Y2)/2+sag*2,X2,Y2);x.stroke();
 x.globalCompositeOperation='lighter';for(let i=1;i<n;i++){const k=i/n,X=(1-k)*(1-k)*X1+2*k*(1-k)*(X1+X2)/2+k*k*X2,Y=(1-k)*(1-k)*Y1+2*k*(1-k)*((Y1+Y2)/2+sag*2)+k*k*Y2,c=cols[i%cols.length],tw=.65+.35*Math.sin(t*3+i*1.7);glow(x,X,Y+2*u,7*u,c,tw);x.fillStyle='#fff8dc';x.beginPath();x.arc(X,Y+2*u,1.4*u,0,TAU);x.fill()}x.restore()}
function marquee(x,cx,cy,w,h,txt,t,u,col){/* carnival sign board ringed with chasing bulbs */x.save();const L=cx-w/2,T=cy-h/2;
 x.shadowColor='rgba(0,0,0,.7)';x.shadowBlur=10*u;x.shadowOffsetY=4*u;const g=x.createLinearGradient(0,T,0,T+h);g.addColorStop(0,'#5a0a10');g.addColorStop(1,'#1a0204');x.fillStyle=g;rr(x,L,T,w,h,h*.28);x.fill();x.shadowColor='transparent';
 x.strokeStyle='#d9a441';x.lineWidth=2.4*u;rr(x,L+2*u,T+2*u,w-4*u,h-4*u,h*.24);x.stroke();x.strokeStyle='#5a3a10';x.lineWidth=1*u;rr(x,L+5*u,T+5*u,w-10*u,h-10*u,h*.2);x.stroke();
 const per=2*(w+h),nb=Math.round(per/(11*u));x.globalCompositeOperation='lighter';for(let i=0;i<nb;i++){let d=i/nb*per,X,Y;if(d<w){X=L+d;Y=T}else if(d<w+h){X=L+w;Y=T+d-w}else if(d<2*w+h){X=L+w-(d-w-h);Y=T+h}else{X=L;Y=T+h-(d-2*w-h)}const on=((i+Math.floor(t*6))%3)!==0;glow(x,X,Y,6*u,on?'rgba(255,214,120,.9)':'rgba(255,120,40,.35)',on?1:.5);x.fillStyle=on?'#fff6d0':'#8a5a20';x.beginPath();x.arc(X,Y,1.5*u,0,TAU);x.fill()}x.globalCompositeOperation='source-over';
 x.font=`${h*.5}px ${UI}`;x.textAlign='center';x.textBaseline='middle';x.lineWidth=3*u;x.strokeStyle='#1a0204';x.strokeText(txt,cx,cy+1*u,w-16*u);const tg=x.createLinearGradient(0,cy-h*.25,0,cy+h*.25);tg.addColorStop(0,'#fff0b0');tg.addColorStop(1,col||'#ff3a3a');x.fillStyle=tg;x.fillText(txt,cx,cy+1*u,w-16*u);x.restore()}
function booth(x,X,base,w,h,cA,cB,label,u,r){/* game booth: counter, awning, prize shelves with real EA Monster plush prizes */x.save();
 x.fillStyle='rgba(0,0,0,.45)';x.fillRect(X-2*u,base-2*u,w+4*u,5*u);const bg=x.createLinearGradient(0,base-h,0,base);bg.addColorStop(0,'#2a0c08');bg.addColorStop(1,'#120404');x.fillStyle=bg;x.fillRect(X,base-h*.78,w,h*.78);
 x.globalCompositeOperation='lighter';glow(x,X+w/2,base-h*.5,w*.6,'rgba(255,190,80,.35)');x.globalCompositeOperation='source-over';
 /* shelves + plush */const m=img(MON);for(let s=0;s<2;s++){const sy=base-h*.62+s*h*.2;x.fillStyle='#5a3418';x.fillRect(X+3*u,sy,w-6*u,2.5*u);if(ok(m)){const ph=h*.17,pw=ph*.9;for(let i=0;i<3;i++){const px=X+w*(.2+.3*i)-pw/2;x.drawImage(mon(TINTS[(i+s+r)%3]),px,sy-ph,pw,ph)}}}
 /* counter */const cg=x.createLinearGradient(0,base-h*.22,0,base);cg.addColorStop(0,'#c8a060');cg.addColorStop(.15,'#7a4a20');cg.addColorStop(1,'#3a1a08');x.fillStyle=cg;x.fillRect(X-3*u,base-h*.22,w+6*u,h*.22);
 for(let i=0;i<4;i++){x.fillStyle=i%2?cA:cB;x.fillRect(X+i*w/4,base-h*.17,w/4,h*.12)}x.fillStyle='rgba(0,0,0,.25)';x.fillRect(X-3*u,base-h*.05,w+6*u,h*.05);
 /* awning */const n=6,aw=(w+10*u)/n,ay=base-h;for(let i=0;i<n;i++){x.fillStyle=i%2?cA:cB;x.beginPath();x.moveTo(X-5*u+i*aw,ay);x.lineTo(X-5*u+(i+1)*aw,ay);x.lineTo(X-5*u+(i+1)*aw,ay+h*.16);x.arc(X-5*u+(i+.5)*aw,ay+h*.16,aw/2,0,Math.PI);x.closePath();x.fill()}
 const ag=x.createLinearGradient(0,ay,0,ay+h*.2);ag.addColorStop(0,'rgba(255,255,255,.15)');ag.addColorStop(1,'rgba(0,0,0,.35)');x.fillStyle=ag;x.fillRect(X-5*u,ay,w+10*u,h*.16);
 x.fillStyle='#1a0604';rr(x,X+w*.12,ay-h*.2,w*.76,h*.18,3*u);x.fill();x.strokeStyle='#d9a441';x.lineWidth=1.2*u;x.stroke();x.font=`${h*.12}px ${UI}`;x.textAlign='center';x.textBaseline='middle';x.fillStyle='#ffdf8a';x.fillText(label,X+w/2,ay-h*.11,w*.7);x.restore()}
function bigtop(x,cx,base,w,h,u){/* the big top: three-peak striped tent with flags */x.save();x.fillStyle='rgba(0,0,0,.5)';x.beginPath();x.ellipse(cx,base,w*.6,h*.07,0,0,TAU);x.fill();
 tent(x,cx-w*.3,base,w*.5,h*.72,'#c8101c','#f2e6d0',u,.6);tent(x,cx+w*.3,base,w*.5,h*.72,'#c8101c','#f2e6d0',u,.6);tent(x,cx,base,w*.62,h,'#b00c18','#f5e9d4',u,1);x.restore()}
function mothership(x,cx,cy,w,t,u,hf){x.save();x.translate(cx,cy);const h=w*.28;x.globalCompositeOperation='lighter';glow(x,0,h*.2,w*.7,'rgba(57,255,20,.25)',.8+.2*Math.sin(t*3));x.globalCompositeOperation='source-over';
 /* dome */const dg=x.createRadialGradient(-w*.06,-h*.55,2,0,-h*.3,w*.22);dg.addColorStop(0,'rgba(220,255,210,.95)');dg.addColorStop(.5,'rgba(70,200,90,.6)');dg.addColorStop(1,'rgba(10,60,20,.85)');x.fillStyle=dg;x.beginPath();x.ellipse(0,-h*.18,w*.2,h*.62,0,Math.PI,0);x.fill();
 const m=img(MON);if(ok(m)){x.save();x.beginPath();x.ellipse(0,-h*.18,w*.19,h*.6,0,Math.PI,0);x.clip();x.globalAlpha=.8;x.drawImage(m,-w*.1,-h*.75,w*.2,w*.22);x.restore()}
 /* hull */const g=x.createLinearGradient(0,-h*.3,0,h*.4);g.addColorStop(0,'#e8eef4');g.addColorStop(.35,'#8a96a4');g.addColorStop(.6,'#3a424e');g.addColorStop(1,'#14181e');x.fillStyle=g;x.beginPath();x.ellipse(0,0,w/2,h*.36,0,0,TAU);x.fill();
 x.fillStyle='#22282f';x.beginPath();x.ellipse(0,h*.14,w*.32,h*.18,0,0,TAU);x.fill();x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=1*u;x.beginPath();x.ellipse(0,-h*.05,w*.46,h*.22,0,Math.PI*1.05,Math.PI*1.95);x.stroke();
 x.globalCompositeOperation='lighter';for(let i=0;i<10;i++){const a=i/10*TAU+t*1.5,X=Math.cos(a)*w*.42,Y=Math.sin(a)*h*.18+h*.04;if(Math.sin(a)<-.2)continue;const c=i%2?'rgba(255,60,60,.95)':'rgba(255,220,90,.95)';glow(x,X,Y,6*u,c);x.fillStyle='#fff';x.fillRect(X-1*u,Y-1*u,2*u,2*u)}
 if(hf>0){x.globalAlpha=hf;glow(x,0,0,w*.5,'rgba(255,255,255,.6)');x.globalAlpha=1}x.restore()}
function grid(x,W,H,gy,col,u,t){/* the midway grid Chucky stands on */x.save();x.globalCompositeOperation='lighter';x.strokeStyle=col;x.globalAlpha=.42;x.lineWidth=1.2*u;
 for(let i=-12;i<=12;i++){x.beginPath();x.moveTo(W/2+i*18*u,gy);x.lineTo(W/2+i*80*u,H);x.stroke()}const sp=(t*.6)%1;for(let j=0;j<7;j++){const k=(j+sp)/7,Y=gy+(H-gy)*k*k;x.globalAlpha=.15+.35*k;x.beginPath();x.moveTo(0,Y);x.lineTo(W,Y);x.stroke()}x.globalAlpha=.8;x.beginPath();x.moveTo(0,gy);x.lineTo(W,gy);x.stroke();x.restore()}

/* bake one level's static backdrop: real Dr. Ev4l sky art + real crops + drawn carnival detail + grade + ground + grid */
function bake(n,W,H,u){const L=LV[n],[c,x]=off(W,H),gy=H*.8,hz=gy,r=rng(n*977);
 x.fillStyle='#07020a';x.fillRect(0,0,W,H);
 /* Ki 12:46 PM Oct 19 'use the real sign and background': the real Dr. EV4L cover's own woods + house (img/inv-bg-real.webp, a crop of img/cover-dr-ev4l.webp, darkened) */
 {const bi=img('r4/ev4l-scene.webp');if(ok(bi)){const iw=bi.naturalWidth,ih=bi.naturalHeight,bh=hz+2*u,s=Math.max(W/iw,bh/ih),sw=W/s,sh2=bh/s,fx=.585+((n%3)-1)*.03,sx=CL(iw*fx-sw/2,0,iw-sw),sy=CL(ih*.62-sh2*.62,0,ih-sh2);x.drawImage(bi,sx,sy,sw,sh2,0,0,W,bh)}}
 /* night grade over the real painting */const dk=x.createLinearGradient(0,0,0,hz);dk.addColorStop(0,'rgba(4,0,10,.55)');dk.addColorStop(.6,'rgba(4,0,10,.18)');dk.addColorStop(1,'rgba(4,0,10,.5)');x.fillStyle=dk;x.fillRect(0,0,W,hz+2*u);
 x.save();x.globalCompositeOperation='multiply';x.fillStyle=L.grade.replace(/,[.\d]+\)$/,',1)');x.globalAlpha=.35;x.fillRect(0,0,W,H);x.restore();
 const S=L.sc,mo=img('nl-moon.webp');
 /* the real YOUNG NUDY · DR. EV4L placard off the cover, lower-left like on the album (img/inv-sign-real.webp) */
 {const sg=img('r4/ev4l-sign.webp');if(ok(sg)){let sh=Math.min(H*.22,W*.4),sw=sh*sg.naturalWidth/sg.naturalHeight;if(sw>W*.42){sw=W*.42;sh=sw*sg.naturalHeight/sg.naturalWidth}x.save();x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=10*u;x.drawImage(sg,Math.max(6*u,W*.025),hz-sh*.9,sw,sh);x.restore()}}
 /* ground (Ki 12:47 PM "Better floor"): dark woods dirt + dead leaves + grass tufts, misty at the tree line, drawn in canvas */
 {const fg=x.createLinearGradient(0,hz,0,H);fg.addColorStop(0,'#2a2620');fg.addColorStop(.25,'#1a1612');fg.addColorStop(1,'#080605');x.fillStyle=fg;x.fillRect(0,hz,W,H-hz);
  const rr2=rng(n*313+7);for(let i=0;i<260;i++){const k=Math.pow(rr2(),1.6),y=hz+(H-hz)*k,sz=(1+k*4.5)*u,X=rr2()*W;const c=['#3a2a1a','#4a3420','#2a2018','#5a3a1e','#1c1712','#3c3a2a'][i%6];x.fillStyle=c;x.globalAlpha=.55+rr2()*.4;x.beginPath();x.ellipse(X,y,sz*(1.4+rr2()),sz*.55,rr2()*3,0,TAU);x.fill()}
  x.globalAlpha=1;x.lineCap='round';for(let i=0;i<90;i++){const k=Math.pow(rr2(),1.3),y=hz+(H-hz)*k,X=rr2()*W,hh=(3+k*10)*u;x.strokeStyle=i%3?'rgba(70,80,50,.75)':'rgba(110,100,60,.6)';x.lineWidth=Math.max(.7,(.6+k)*u);for(let j=-1;j<=1;j++){x.beginPath();x.moveTo(X+j*1.5*u,y);x.quadraticCurveTo(X+j*2.5*u,y-hh*.6,X+j*4*u+rr2()*2*u,y-hh);x.stroke()}}
  const tl=x.createLinearGradient(0,hz-18*u,0,hz+26*u);tl.addColorStop(0,'rgba(170,185,200,0)');tl.addColorStop(.45,'rgba(170,185,200,.28)');tl.addColorStop(1,'rgba(170,185,200,0)');x.fillStyle=tl;x.fillRect(0,hz-18*u,W,44*u);
  const gg=x.createLinearGradient(0,hz,0,H);gg.addColorStop(0,'rgba(5,0,8,0)');gg.addColorStop(.5,'rgba(5,0,8,.25)');gg.addColorStop(1,'rgba(0,0,0,.7)');x.fillStyle=gg;x.fillRect(0,hz,W,H-hz)}
 x.globalCompositeOperation='lighter';x.fillStyle=L.grade;x.globalAlpha=.6;x.fillRect(0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 const vg=x.createRadialGradient(W/2,H*.45,Math.min(W,H)*.3,W/2,H*.45,Math.max(W,H)*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');x.fillStyle=vg;x.fillRect(0,0,W,H);
 c.gy=gy;c.hz=hz;return c}

ENG[KEY]=(c,api)=>{/* r4: laptop hint names keys, not touch */if((()=>{try{return matchMedia('(pointer:fine)').matches&&!matchMedia('(any-pointer:coarse)').matches}catch(e){return false}})())c.hint=['← → OR A / D TO MOVE · AUTO-FIRE','lr'];
 let W=360,H=640,u=1,t=0,st='wait',sc=0,lives=3,lv=1,lt=0,phase=0,bg=null,bgFull=false,shake=0,flash=0,inv=0,cool=0,auto=0,keys={},touchX=null,
  P=null,shots=[],goo=[],mons=[],forms=[],parts=[],splats=[],pops=[],fw=[],boss=null,ship=null,fireT=1.5,waveT=0,waves=0,hint=0,hurtT=0,swT=3,PUD=[],PU={d:0,f:0,s:0};
 /* p6 power-ups (Ki 10:51 PM Oct 19: "prizes fall out when you hit the ghost… a double gun, fast shooting, a shield"): ~13% of popped monsters drop a prize; catch it with Chucky for 8 s */
 const PUT={d:{n:'DOUBLE GUN',l:'2X',c:'#ffcf3a',g:'rgba(255,190,40,.8)'},f:{n:'FAST SHOOTING',l:'F',c:'#ff4fd8',g:'rgba(255,80,220,.8)'},s:{n:'SHIELD',l:'S',c:'#5ad8ff',g:'rgba(90,216,255,.8)'}},PUDUR=8,PUIC={};
 function puIcon(k){if(PUIC[k])return PUIC[k];const T=PUT[k],[c,q]=off(40,40);const g=q.createRadialGradient(15,14,1,20,20,17);g.addColorStop(0,'#ffffff');g.addColorStop(.35,T.c);g.addColorStop(1,'#1a0610');q.fillStyle=g;q.beginPath();q.arc(20,20,16,0,TAU);q.fill();q.lineWidth=2.5;q.strokeStyle='#fff';q.stroke();q.font=(k==='d'?15:18)+'px '+UI;q.textAlign='center';q.textBaseline='middle';q.lineWidth=3.5;q.strokeStyle='rgba(0,0,0,.85)';q.strokeText(T.l,20,21);q.fillStyle='#fff';q.fillText(T.l,20,21);return PUIC[k]=c}
 function dropPU(X,Y,k){if(PUD.length>=2)return;k=k||'dfs'[Math.random()*3|0];PUD.push({k,x:CL(X,18*u,W-18*u),y:Y,vy:(95+4*lv)*u,t:0})}
 function getPU(k){PU[k]=PUDUR;const T=PUT[k];pop(T.n+'!',W/2,H*.42,T.c,26);burst(P.x,feet()-34*u,[T.c,'#fff'],18,220);tone(660,.09,'triangle',.05,990);tone(990,.12,'triangle',.05,1480,.09)}
 const gyF=()=>H*.8,feet=()=>H*.8+Math.min(46*u,H*.13);
 function pop(txt,X,Y,col,sz){pops.push({txt,x:X,y:Y,col,sz:sz||22,l:0,m:1.4});if(pops.length>8)pops.shift()}
 function burst(X,Y,cols,n,sp,g){n=Math.round(n*(window.NWLOW?.5:1));for(let i=0;i<n;i++){const a=R(0,TAU),v=R(.3,1)*sp*u;parts.push({x:X,y:Y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:0,m:R(.35,.8),c:cols[i%cols.length],s:R(1.5,3.5)*u,g:g==null?320:g})}if(parts.length>260)parts.splice(0,parts.length-260)}
 /* ---- formations ---- */
 function form(def,late){const F={f:def.f,def,t:0,dir:Math.random()<.5?1:-1,top:Math.max(H*.12,64*u),cx:W/2,mons:[],dvT:2.5,fast:def.fast?1.35:1};const L=LV[lv],hal=L.hal;
  const add=(sx,sy,k,extra)=>{const m=Object.assign({F,sx,sy,k,hp:1,ph:R(0,9),ent:0,dl:F.mons.length*.045,x:W/2,y:-40*u,r:19*u,w:Math.min(50*u,(W-40*u)/6.4*.9),a:1,tint:hal?HAUNT[k%3]:TINTS[k%3],sp:SPLAT[k%3]},extra||{});m.ex=(F.f==='burst')?W/2:W/2+sx;m.ey=(F.f==='burst')?H*.52:-40*u-sy*.3;F.mons.push(m);mons.push(m);return m};
  const gx=Math.min(62*u,(W-40*u)/6.4),gyy=58*u;F.gx=gx;F.gy=gyy;
  if(def.f==='grid'||def.f==='check'||def.f==='dive'||def.f==='split'||def.f==='ghost'){for(let r=0;r<def.rows;r++)for(let i=0;i<def.cols;i++){const m=add((i-(def.cols-1)/2)*gx,r*gyy,r);if(def.armor&&r===0){m.hp=2;m.armor=1;m.w=Math.min(64*u,(W-40*u)/6.4*1.08);m.r=23*u}}}
  else if(def.f==='chev'){const n=def.n,md=Math.ceil((n-1)/2);for(let i=0;i<n;i++){const d=Math.ceil(i/2),s=i%2?1:-1;add(s*d*gx*.62,(md-d)*gyy*.55,d%3)}F.top=Math.max(H*.11,60*u)}
  else if(def.f==='ring'){F.cy=H*.38;const n=def.n;for(let i=0;i<n;i++){const inner=def.two&&i>=n/2;add(0,0,inner?2:i%2,{ang:(inner?(i-n/2)/(n/2):i/(def.two?n/2:n))*TAU,rad:inner?.55:1})}}
  else if(def.f==='train'){const n=def.n;for(let i=0;i<n;i++){const b=def.two&&i>=n/2;add(0,0,b?1:(i%3===0?2:0),{seq:b?i-n/2:i,lane:b?1:0})}}
  else if(def.f==='gallery'){for(let r=0;r<def.rows;r++)for(let i=0;i<def.cols;i++)add(i*(W+60*u)/def.cols,r*gyy*1.05,r,{row:r})}
  else if(def.f==='burst'){for(let i=0;i<def.n;i++){const cols=def.two?6:7,r=Math.floor(i/cols),cI=i%cols;add((cI-(cols-1)/2)*gx*.92,r*gyy,r)}}
  if(late)F.top=Math.max(H*.1,58*u);forms.push(F);return F}
 function bounds(F){let a=1e9,b=-1e9;for(const m of F.mons){if(m.dead||m.dv)continue;a=Math.min(a,m.sx);b=Math.max(b,m.sx)}return[a,b]}
 function place(F,dt){F.t+=dt;const alive=F.mons.filter(m=>!m.dead),n=alive.length;if(!n)return;const total=F.mons.length;
  const march=()=>{const sp=(26+60*(1-n/total))*u*F.fast;F.cx+=F.dir*sp*dt;const[a,b]=bounds(F);const pad=20*u;F.bc=(F.bc||0)-dt;if((F.cx+b>W-pad&&F.dir>0||F.cx+a<pad&&F.dir<0)&&F.bc<=0){F.dir*=-1;F.top+=12*u;F.bc=.6}};
  F.top+=dt*(lv===11?4.5:3.2)*u;
  if(F.f==='grid'||F.f==='chev'||F.f==='dive'||F.f==='ghost'){march();for(const m of alive){m.tx=F.cx+m.sx;m.ty=F.top+m.sy}}
  else if(F.f==='check'){march();const sh=Math.sin(F.t*2.1);for(const m of alive){const col=Math.round(m.sx/F.gx);m.tx=F.cx+m.sx;m.ty=F.top+m.sy+(col%2?1:-1)*sh*F.gy*.45}}
  else if(F.f==='split'){march();const s=(.5+.5*Math.sin(F.t*.9))*F.gx*1.4;for(const m of alive){m.tx=F.cx+m.sx+Math.sign(m.sx||1)*s;m.ty=F.top+m.sy}}
  else if(F.f==='ring'){F.cx=W/2+Math.sin(F.t*.5)*W*.08;const cy=F.cy+(F.top-Math.max(H*.12,64*u)),R0=Math.min(W*.33,135*u);for(const m of alive){const a=m.ang+F.t*(m.rad<1?-.9:.55)*F.fast;m.tx=F.cx+Math.cos(a)*R0*m.rad;m.ty=cy+Math.sin(a)*R0*m.rad*.85}F.ringY=cy}
  else if(F.f==='train'){const span=W+80*u,v=95*u*F.fast;for(const m of alive){const s=F.t*v-m.seq*34*u,dirn=m.lane?-1:1,laneY=F.top+(m.lane?90*u:0);let px=((s%span)+span)%span-40*u;if(dirn<0)px=W-px;const loop=Math.floor(s/span);m.tx=px;m.ty=laneY+Math.sin(s/(58*u))*26*u+((loop%3)+3)%3*20*u}}
  else if(F.f==='gallery'){const span=W+60*u;for(const m of alive){const d=m.row%2?-1:1,v=(60+18*m.row)*u*F.fast;let px=((m.sx+d*F.t*v)%span+span)%span-30*u;m.tx=px;m.ty=F.top+m.sy}}
  else if(F.f==='burst'){march();for(const m of alive){m.tx=F.cx+m.sx;m.ty=F.top+m.sy}}
  /* divers peel off toward Chucky */
  if(F.f==='dive'||(F.f==='ghost'&&F.def.dive)){F.dvT-=dt;if(F.dvT<=0){F.dvT=R(1.4,2.6)/F.fast;const c=alive.filter(m=>!m.dv&&m.ent>=1);if(c.length){const m=c[Math.random()*c.length|0];m.dv={t:0,x0:m.x,y0:m.y,tx:P?P.x:W/2};tone(500,.25,'triangle',.03,180)}}}
  for(const m of alive){if(m.ent<1){m.dl-=dt;if(m.dl<=0)m.ent=Math.min(1,m.ent+dt/(F.f==='burst'?1.1:.8))}
   const e=m.ent<1?1-Math.pow(1-m.ent,3):1;if(m.dv&&m.dv.sw){swoopMove(m,dt);continue}if(m.dv){const d=m.dv;d.t+=dt;m.x=lerp(d.x0,d.tx,CL(d.t/1.6,0,1))+Math.sin(d.t*5)*30*u;m.y=d.y0+d.t*d.t*150*u+d.t*60*u;if(m.y>H+30*u){m.dv=null;m.ent=0;m.dl=.4;m.ex=m.tx;m.ey=-40*u}continue}
   m.x=lerp(m.ex,m.tx,e);m.y=lerp(m.ey,m.ty,e)}
  if(F.f==='ghost')for(const m of alive){m.a=.25+.75*(.5+.5*Math.sin(F.t*1.6+m.sx*.03))}}

 /* ---- Galaga swoops (Ki 12:33 PM Oct 19: 'I want them to swoop down occasionally') ----
    every ~3-5 s one monster leaves formation, loops out, arcs down at Chucky's spot, then flies back up into its slot.
    Touching Chucky = the existing dive hit rule (a heart). A little faster each wave. */
 const SWOK={grid:1,chev:1,check:1,split:1,ring:1,burst:1,ghost:1};
 function bz(a,b,c,d,k){const q=1-k;return q*q*q*a+3*q*q*k*b+3*q*k*k*c+k*k*k*d}
 function swSpd(){return 1+.06*(Math.min(lv,10)-1)}
 function swoopStart(){if(!P||st!=='play')return;const live=mons.filter(m=>m.dv&&m.dv.sw).length;if(live>=(lv>=6?2:1))return;
  const c=[];for(const F of forms){if(!SWOK[F.f]||(F.f==='ghost'&&F.def.dive))continue;for(const m of F.mons){if(m.dead||m.dv||m.ent<1||m.a<.5||m.hp>1)continue;if(m.x<24*u||m.x>W-24*u||m.y>H*.5)continue;c.push(m)}}
  if(!c.length)return;const m=c[Math.random()*c.length|0],side=m.x<W/2?-1:1,sp=swSpd();
  m.dv={sw:1,t:0,x0:m.x,y0:m.y,side,px:CL(P.x,30*u,W-30*u),yb:feet()-Math.min(70*u,H*.11)*PSZ*.45,T1:1.55/sp,T2:1.45/sp};tone(620,.28,'triangle',.03,200)}
 function swoopMove(m,dt){const d=m.dv;d.t+=dt;const s=d.side,u2=u;
  if(d.t<d.T1){const k=d.t/d.T1;/* loop up-and-out, then dive at where Chucky stood */
   m.x=bz(d.x0,d.x0+s*80*u2,d.px+s*90*u2,d.px,k);m.y=bz(d.y0,d.y0-70*u2,d.yb-170*u2,d.yb,k);d.hx=m.x;d.hy=m.y;return}
  const k=CL((d.t-d.T1)/d.T2,0,1),tx=m.tx==null?d.x0:m.tx,ty=m.ty==null?d.y0:m.ty;/* swing past and climb back into the slot */
  m.x=bz(d.px,d.px-s*110*u2,tx-s*60*u2,tx,k);m.y=bz(d.yb,d.yb+30*u2,ty+150*u2,ty,k);
  if(k>=1){m.dv=null;m.x=tx;m.y=ty}}
 /* ---- bosses ---- */
 function mkBoss(n){boss=null;ship=null;if(n===5)boss={x:W/2,y:H*.3,w:Math.min(170*u,W*.46),hp:40,max:40,hf:0,at:1.6,sum:7,tt:0};
  if(n===10){ship={x:W/2,y:120*u,w:Math.min(200*u,W*.52),hp:24,max:24,hf:0,beam:0,bt:5,tt:0};boss={x:W/2,y:H*.46,w:Math.min(190*u,W*.48),hp:44,max:44,hf:0,at:2,sum:99,tt:0,shield:1}}}
 function bossHP(){if(!boss&&!ship)return null;return Math.max(0,(boss?boss.hp:0))+Math.max(0,(ship?ship.hp:0))}
 function setup(n){lv=n;lt=0;phase=0;waves=0;shots=[];PUD=[];goo=[];mons=[];forms=[];splats=[];fw=[];bg=null;boss=null;ship=null;fireT=1.6;waveT=0;swT=R(2.5,4);const L=LV[n];
  if(L.boss)mkBoss(n);else form(L.A)}
 function fire(force){if(st!=='play')return;if(cool>0)return;const dbl=PU.d>0,fst=PU.f>0,cap=(dbl?2:1)*(fst?2:1);if(shots.length>=4*cap&&!force)return;if(shots.length>=5*cap)return;cool=(force?.17:.3)*(fst?.5:1);const o=hand();if(dbl){shots.push({x:o.x-7*u,y:o.y,vy:-560*u,t:0},{x:o.x+7*u,y:o.y,vy:-560*u,t:0})}else shots.push({x:o.x,y:o.y,vy:-560*u,t:0});tone(880,.07,'triangle',.03,1500)}
 function hand(){const ph=Math.min(70*u,H*.11)*PSZ,pw=ph*126/300;return{x:P.x-pw/2+pw*.06,y:feet()-ph*.8,ph,pw}}
 function hurt(){if(inv>0||window.NWEV4L.god)return;if(PU.s>0){PU.s=0;inv=1;shake=.3;pop('SHIELD BLOCKED IT!',W/2,H*.42,'#5ad8ff',22);burst(P.x,feet()-34*u,['#5ad8ff','#fff'],20,240);tone(1200,.12,'triangle',.05,500);return}lives--;inv=1.6;shake=.6;flash=.5;hurtT=.6;tone(110,.4,'sawtooth',.06,50);burst(P.x,feet()-30*u,['#ff2d3c','#fff','#39ff14'],26,260);if(lives<=0){st='over';api.gameOver(sc,(lv===11?'':'Wave '+lv+' · ')+NAMES[lv-1]+' · ')}}
 function kill(m){m.dead=1;const pts=[10,20,30][m.k%3]+(m.armor?20:0);sc+=pts;api.setScore(sc);splats.push({x:m.x,y:m.y,t:0,c:m.sp,s:(m.r*1.5),seed:Math.random()*99|0,img:m.tint,w:m.w||48*u});burst(m.x,m.y,[m.sp,'#eaffd0','#ffffff'],16,230,380);tone(260+m.k*90,.14,'square',.04,90);if(st==='play'&&Math.random()<.13)dropPU(m.x,m.y)}
 function advanceIfBoss(){}
 function update(dt){t+=dt;shake=Math.max(0,shake-dt*1.6);flash=Math.max(0,flash-dt*1.5);inv=Math.max(0,inv-dt);cool-=dt;hurtT=Math.max(0,hurtT-dt);if(hint>0)hint-=dt;
  if(st==='play'&&!(boss&&boss.hp>0&&!mons.length)){swT-=dt;if(swT<=0){swT=R(3,5)/swSpd();swoopStart()}}
  for(const p of parts){p.l+=dt;p.vy+=p.g*u*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}parts=parts.filter(p=>p.l<p.m);for(const s of splats)s.t+=dt;splats=splats.filter(s=>s.t<.9);for(const p of pops)p.l+=dt;pops=pops.filter(p=>p.l<p.m);
  for(const f of fw)f.t+=dt;fw=fw.filter(f=>f.t<1.6);if(LV[lv].sc==='fire'&&Math.random()<dt*2.6)fw.push({x:R(W*.1,W*.9),y:R(H*.08,H*.4),t:0,c:['#ff4a5a','#ffcf3a','#39ff14','#7fd4ff','#c47bff'][Math.random()*5|0]});
  if(st!=='play')return;
  lt+=dt/kitSpeed(lv);const L=LV[lv];
  /* move Chucky: stick / keys / swipe anywhere */let mv=(keys.r?1:0)-(keys.l?1:0);if(touchX!=null){const d=touchX-P.x;mv=Math.abs(d)<4*u?0:CL(d/(24*u),-1,1)}P.x=CL(P.x+mv*290*u*dt,16*u,W-16*u);P.mv=mv;
  auto-=dt;if(auto<=0){auto=PU.f>0?.17:.34;fire(false)}
  /* p6 power-ups: timers, falling prizes, catch */for(const k in PU)PU[k]=Math.max(0,PU[k]-dt);{const cph=Math.min(70*u,H*.11)*PSZ,cpw=cph*126/300,cfy=feet();for(const d of PUD){d.t+=dt;d.y+=d.vy*dt;if(Math.abs(d.x-P.x)<cpw*.6+14*u&&d.y>cfy-cph-12*u&&d.y<cfy+8*u){d.y=H+99;getPU(d.k)}}PUD=PUD.filter(d=>d.y<H+30*u)}
  /* mid-level switch-up */if(!L.boss&&phase===0&&lt>=30){phase=1;pop('SWITCH-UP!',W/2,H*.3,'#ffcf3a',30);pop(L.sw,W/2,H*.36,'#fff',16);form(L.B,true);tone(300,.3,'square',.04,600)}
  for(const F of forms)place(F,dt);
  /* bosses */
  if(boss&&boss.hp>0){const b=boss;b.tt+=dt;b.hf=Math.max(0,b.hf-dt*4);const enr=b.hp<b.max*.5;b.x=W/2+Math.sin(b.tt*(enr?.95:.7))*(W/2-b.w*.45);b.y=(lv===10?H*.46:H*.3)+Math.sin(b.tt*1.4)*16*u;b.at-=dt;
   if(b.at<=0&&!(b.shield&&ship&&ship.hp>0&&Math.random()<.4)){b.at=enr?1.1:1.6;const k=enr?5:3;for(let i=0;i<k;i++){const a=Math.PI/2+(i-(k-1)/2)*.28;goo.push({x:b.x,y:b.y+b.w*.4,vx:Math.cos(a)*150*u,vy:Math.sin(a)*170*u,r:6*u,big:1})}tone(160,.2,'sawtooth',.04,90)}
   b.sum-=dt;if(b.sum<=0){b.sum=9;form({f:'grid',rows:1,cols:5},true)}}
  if(ship&&ship.hp>0){const s=ship;s.tt+=dt;s.hf=Math.max(0,s.hf-dt*4);s.x=W/2+Math.sin(s.tt*.6+1)*(W/2-s.w*.45);s.bt-=dt;if(s.bt<=0){s.bt=6;s.beam=1.4;const F=form({f:'dive',rows:1,cols:3},true);F.mons.forEach((m,i)=>{m.ex=s.x+(i-1)*20*u;m.ey=s.y+20*u})}s.beam=Math.max(0,s.beam-dt)}
  if(boss&&boss.shield&&ship&&ship.hp<=0&&boss.shield){boss.shield=0;pop('SHIELD DOWN!',W/2,H*.3,'#39ff14',26)}
  /* shots */for(const s of shots){s.y+=s.vy*dt;s.t+=dt}
  for(const s of shots){if(s.y<-20)continue;
   if(ship&&ship.hp>0&&Math.abs(s.x-ship.x)<ship.w*.48&&Math.abs(s.y-ship.y)<ship.w*.13){s.y=-99;ship.hp--;ship.hf=.3;sc+=5;api.setScore(sc);burst(s.x,s.y+4*u,['#39ff14','#fff','#cfd8e0'],10,200);tone(700,.05,'square',.03,400);if(ship.hp<=0){sc+=600;api.setScore(sc);shake=1;burst(ship.x,ship.y,['#39ff14','#ffcf3a','#fff','#cfd8e0'],70,420);pop('MOTHERSHIP DOWN!',W/2,H*.22,'#39ff14',26);tone(90,.8,'sawtooth',.06,40)}continue}
   if(boss&&boss.hp>0){const bh=boss.w*1.1,dx=(s.x-boss.x)/(boss.w*.42),dy=(s.y-boss.y)/(bh*.42);if(dx*dx+dy*dy<1){s.y=-99;if(boss.shield){burst(s.x,s.y,['#7fd4ff','#fff'],6,160);tone(1200,.04,'square',.02);continue}boss.hp--;boss.hf=.3;sc+=5;api.setScore(sc);burst(s.x,s.y,[ '#39ff14','#c6ff8a','#fff'],10,200);tone(420,.06,'square',.03,200);
    if(boss.hp<=0){sc+=1000;api.setScore(sc);shake=1.2;flash=.4;for(let i=0;i<4;i++)splats.push({x:boss.x+R(-40,40)*u,y:boss.y+R(-40,40)*u,t:-i*.12,c:'#39ff14',s:40*u,seed:i*7});burst(boss.x,boss.y,['#39ff14','#ffcf3a','#fff','#c47bff'],90,460);pop('BOSSED UP!',W/2,H*.3,'#ffcf3a',40);lives=Math.min(5,lives+1);mons.forEach(m=>{if(!m.dead)kill(m)});goo=[];tone(80,1,'sawtooth',.07,30)}continue}}
   for(const m of mons){if(m.dead||m.ent<1&&!m.dv||m.a<.45)continue;if(Math.abs(s.x-m.x)<m.r+6*u&&Math.abs(s.y-m.y)<m.r+8*u){s.y=-99;m.hp--;if(m.hp<=0)kill(m);else{m.w=Math.min(50*u,(W-40*u)/6.4*.9);m.r=19*u;burst(m.x,m.y,['#5fd23a','#eaffd0','#fff'],14,200);tone(900,.04,'square',.02)}break}}}
  shots=shots.filter(s=>s.y>-20);
  mons=mons.filter(m=>!m.dead);forms.forEach(F=>F.mons=F.mons.filter(m=>!m.dead));forms=forms.filter(F=>F.mons.length);
  /* enemy slime drops */fireT-=dt;if(fireT<=0&&mons.length){fireT=1/(L.fire*(phase?1.3:1))*R(.7,1.3);const ready=mons.filter(m=>m.ent>=1&&!m.dv&&m.a>.5);if(ready.length){const m=ready[Math.random()*ready.length|0],aim=(L.sc==='booths'||L.sc==='side'||lv>=8)?CL((P.x-m.x)*.5,-80*u,80*u):0;goo.push({x:m.x,y:m.y+14*u,vx:aim,vy:(150+6*lv)*u,r:5*u})}}
  for(const g of goo){g.x+=g.vx*dt;g.y+=g.vy*dt;if(g.big)g.vy+=40*u*dt}goo=goo.filter(g=>g.y<H+20&&g.x>-20&&g.x<W+20);
  const ph=Math.min(70*u,H*.11)*PSZ,fy=feet();
  if(inv<=0){for(const g of goo){if(Math.abs(g.x-P.x)<12*u+g.r&&g.y>fy-ph+6*u&&g.y<fy){g.y=H+99;hurt();break}}
   for(const m of mons){if(m.dv&&Math.abs(m.x-P.x)<20*u&&Math.abs(m.y-(fy-ph/2))<ph/2){m.dead=1;splats.push({x:m.x,y:m.y,t:0,c:m.sp,s:20*u,seed:3});hurt();break}}}
  if(st!=='play')return;
  /* reached the midway: lose a heart, shove them back up */const lim=gyF()-34*u;for(const F of forms){if(F.mons.some(m=>!m.dv&&m.ent>=1&&m.y>lim)){F.top-=150*u;if(F.cy)F.cy-=0;pop('THEY HIT THE MIDWAY!',W/2,H*.45,'#ff5a5a',20);hurt();break}}
  /* wave cleared -> the next formation marches in */if(!L.boss&&!mons.length){waveT+=dt;if(waveT>.9){waveT=0;waves++;sc+=100;api.setScore(sc);pop('WAVE CLEARED +100',W/2,H*.3,'#39ff14',24);burst(W/2,H*.3,['#39ff14','#ffcf3a','#fff'],36,300);const d=phase?L.B:L.A;form(d.f==='ring'||d.f==='train'||d.f==='burst'?d:Object.assign({},d,{rows:Math.min(5,(d.rows||3)+(waves>1?1:0))}))}}
  if(L.boss&&!mons.length&&(boss&&boss.hp>0)&&forms.length===0){}
 }

 function drawMon(x,m){/* r4 (Ki 6:17 PM Oct 19: "I want the EA monsters… stronger: make him bigger, more slime, another detail other than the damn circle"): the real EA Monster cut-out at its real colours, no glow ring; rows alternate facing; armored = bigger, heavy glossy slime drips + glowing red eyes */
  const w=m.w||50*u,h=w*300/270,bob=Math.sin(t*5+m.ph)*2.5*u,sq=1+Math.sin(t*10+m.ph)*.05,fl=(m.k%2===1)?-1:1,big=m.armor&&m.hp>1;const im=mon(m.tint);x.save();x.translate(m.x,m.y+bob);if(m.dv)x.rotate(Math.sin(m.dv.t*5)*.3);x.globalAlpha=m.a;
  /* soft contact shadow (depth, not a ring) */x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(0,h*.52,w*.34,h*.07,0,0,TAU);x.fill();
  x.save();x.scale(fl/sq,sq);if(ok(im)||im.getContext)x.drawImage(im,-w/2,-h/2,w,h);
  /* glossy slime drips off the jaw (more + longer on the strong ones) */const nd=big?5:2,dc=x.createLinearGradient(0,h*.3,0,h*.75);dc.addColorStop(0,'#2f8f1c');dc.addColorStop(.5,'#5fd23a');dc.addColorStop(1,'#1f6a12');
  for(let i=0;i<nd;i++){const dx=(nd===1?0:(i/(nd-1)-.5))*w*(big?.62:.42),ph=(t*.9+m.ph+i*.37)%1,dl=(big?10:6)*u+ph*(big?16:9)*u,dw=(big?2.6:1.9)*u,y0=h*.36;x.fillStyle=dc;x.beginPath();x.moveTo(dx-dw*1.3,y0);x.quadraticCurveTo(dx-dw,y0+dl*.6,dx-dw*.8,y0+dl);x.arc(dx,y0+dl,dw*.95,Math.PI,0,true);x.quadraticCurveTo(dx+dw,y0+dl*.6,dx+dw*1.3,y0);x.closePath();x.fill();x.fillStyle='rgba(235,255,220,.7)';x.beginPath();x.ellipse(dx-dw*.35,y0+dl-dw*.3,dw*.28,dw*.5,0,0,TAU);x.fill()}
  if(big){/* glowing red eyes, pulsing */const pu=.65+.35*Math.sin(t*7+m.ph);x.globalCompositeOperation='lighter';glow(x,w*(.648-.5),h*(.267-.5),w*.2,'rgba(255,40,20,.85)',pu);glow(x,w*(.278-.5),h*(.35-.5),w*.15,'rgba(255,40,20,.75)',pu);x.globalCompositeOperation='source-over';
   /* wet slime sheen over the head */const sg=x.createLinearGradient(-w*.4,-h*.5,w*.2,h*.1);sg.addColorStop(0,'rgba(255,255,255,.28)');sg.addColorStop(.35,'rgba(255,255,255,0)');x.fillStyle=sg;x.beginPath();x.ellipse(-w*.08,-h*.18,w*.34,h*.26,-.4,0,TAU);x.fill()}
  x.restore();x.restore()}
 function drawSplat(x,s){const k=CL(s.t/.9,0,1);if(s.t<0)return;const a=1-k;x.save();x.translate(s.x,s.y+k*10*u);x.globalAlpha=a;
  if(s.img!==undefined&&s.t<.16){const im=mon(s.img),sc2=1+s.t*3;x.save();x.globalAlpha=a*(1-s.t/.16);if(im&&(ok(im)||im.getContext))x.drawImage(im,-s.w*sc2/2,-s.w*1.1*sc2/2,s.w*sc2,s.w*1.1*sc2);x.restore()}
  const r=rng(s.seed+1),R0=s.s*(.6+k*.7);x.globalCompositeOperation='lighter';glow(x,0,0,R0*2,s.c==='#39ff14'?'rgba(57,255,20,.5)':s.c==='#ffcf3a'?'rgba(255,207,58,.5)':'rgba(196,123,255,.5)',a);x.globalCompositeOperation='source-over';
  const g=x.createRadialGradient(-R0*.3,-R0*.3,1,0,0,R0*1.2);g.addColorStop(0,'#eaffd0');g.addColorStop(.35,s.c);g.addColorStop(1,'rgba(10,60,10,.9)');x.fillStyle=g;x.beginPath();const N=10;for(let i=0;i<=N;i++){const an=i/N*TAU,rr2=R0*(.7+r()*.5);const X=Math.cos(an)*rr2,Y=Math.sin(an)*rr2*.8;i?x.lineTo(X,Y):x.moveTo(X,Y)}x.closePath();x.fill();
  for(let i=0;i<6;i++){const an=r()*TAU,d=R0*(1.1+r()*.9+k*.8);x.beginPath();x.arc(Math.cos(an)*d,Math.sin(an)*d*.8,R0*(.12+r()*.12),0,TAU);x.fill()}
  x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.ellipse(-R0*.3,-R0*.3,R0*.22,R0*.12,-.5,0,TAU);x.fill();x.restore()}
 function drawBoss(x,b,big){const w=b.w,h=w*300/270,enr=b.hp<b.max*.5;x.save();x.translate(b.x+(b.hf?Math.sin(t*90)*3*u:0),b.y);const sq=1+Math.sin(t*3)*.04;x.scale(1/sq,sq);
  x.globalCompositeOperation='lighter';glow(x,0,0,w*1.05,enr?'rgba(255,40,40,.45)':'rgba(57,255,20,.4)',.8+.2*Math.sin(t*4));x.globalCompositeOperation='source-over';
  x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(0,h*.5,w*.38,h*.06,0,0,TAU);x.fill();
  const im=enr?mon('#ff4a3a'):mon(null);if(ok(im)||im.getContext)x.drawImage(im,-w/2,-h/2,w,h);
  if(b.hf>0){x.globalAlpha=b.hf*2;x.globalCompositeOperation='lighter';glow(x,0,0,w*.6,'rgba(255,255,255,.6)');x.globalCompositeOperation='source-over';x.globalAlpha=1}
  /* slime drips off the boss */x.fillStyle='rgba(57,255,20,.85)';for(let i=0;i<5;i++){const dx=(i-2)*w*.14,dl=(8+((t*30+i*13)%26))*u;x.beginPath();x.moveTo(dx-3*u,h*.36);x.lineTo(dx-2*u,h*.36+dl);x.arc(dx,h*.36+dl,2.6*u,Math.PI,0,true);x.lineTo(dx+3*u,h*.36);x.fill()}
  if(b.shield){x.globalCompositeOperation='lighter';x.strokeStyle=`rgba(127,212,255,${.55+.25*Math.sin(t*6)})`;x.lineWidth=3*u;x.beginPath();x.ellipse(0,0,w*.6,h*.55,0,0,TAU);x.stroke();glow(x,0,0,w*.65,'rgba(80,170,255,.18)');x.globalCompositeOperation='source-over'}
  x.restore()}
 function bar(x,Y,label,v,max,col){const bw=W*.72,X=(W-bw)/2,k=CL(v/max,0,1);x.save();x.font=`${11*u}px ${UI}`;x.textAlign='center';x.textBaseline='bottom';x.lineWidth=3;x.strokeStyle='rgba(0,0,0,.8)';x.strokeText(label,W/2,Y-2*u);x.fillStyle='#fff';x.fillText(label,W/2,Y-2*u);
  x.fillStyle='rgba(0,0,0,.65)';rr(x,X-2*u,Y-1*u,bw+4*u,11*u,5*u);x.fill();x.strokeStyle='#d9a441';x.lineWidth=1.2*u;x.stroke();const g=x.createLinearGradient(0,Y,0,Y+9*u);g.addColorStop(0,'#fff6b0');g.addColorStop(.4,col);g.addColorStop(1,'#3a0a04');x.fillStyle=g;if(k>0){rr(x,X,Y+1*u,Math.max(6*u,bw*k),7*u,3.5*u);x.fill()}x.restore()}
 function drawChucky(x){const ph=Math.min(70*u,H*.11)*PSZ,pw=ph*126/300,fy=feet(),X=P.x,neon=LV[lv].neon;x.save();
  x.globalCompositeOperation='lighter';glow(x,X,fy,pw*1.6,'rgba(57,255,20,.35)',.8);x.globalCompositeOperation='source-over';x.fillStyle='rgba(0,0,0,.55)';x.beginPath();x.ellipse(X,fy,pw*.7,4*u,0,0,TAU);x.fill();
  x.strokeStyle=neon;x.lineWidth=1.5*u;x.globalAlpha=.7;x.beginPath();x.ellipse(X,fy,pw*.95,5.5*u,0,0,TAU);x.stroke();x.globalAlpha=1;
  if(!(inv>0&&(t*14|0)%2)){const im=img(RUN);const lean=(P.mv||0)*.06,step=Math.abs(P.mv||0)>.2?Math.abs(Math.sin(t*12))*2*u:0;x.save();x.translate(X,fy-step);x.rotate(lean);if(ok(im))x.drawImage(im,-pw/2,-ph,pw,ph);x.restore()}
  /* the slime orb charging in his raised hand */const o=hand(),ch=CL(1-auto/.34,0,1),rO=(3.5+2.5*ch)*u;x.globalCompositeOperation='lighter';glow(x,o.x,o.y,rO*4,'rgba(255,200,40,.75)',.7+.3*Math.sin(t*18));x.globalCompositeOperation='source-over';
  const og=x.createRadialGradient(o.x-rO*.3,o.y-rO*.3,.5,o.x,o.y,rO);og.addColorStop(0,'#fffbe6');og.addColorStop(.5,'#ffd84a');og.addColorStop(1,'#a86a00');x.fillStyle=og;x.beginPath();x.arc(o.x,o.y,rO,0,TAU);x.fill();x.restore()}
 function drawScene(x){const L=LV[lv],S=L.sc,hz=H*.8;/* Ki 12:46 PM: real cover backdrop only, no drawn carnival signs; drifting ground fog */
  x.save();for(let i=0;i<3;i++){const fx=((t*(9+i*5)*u+i*W*.55)%(W*1.7))-W*.35,fy=hz+(i*.06+.02)*H,g=x.createRadialGradient(fx,fy,4,fx,fy,W*.5);g.addColorStop(0,'rgba(190,200,215,.16)');g.addColorStop(1,'rgba(190,200,215,0)');x.fillStyle=g;x.fillRect(fx-W*.55,fy-W*.18,W*1.1,W*.36)}x.restore();
  if(S==='fire'){x.save();x.globalCompositeOperation='lighter';for(const f of fw){const k=f.t/1.6,rad=(24+Math.sqrt(k)*80)*u;for(let i=0;i<22;i++){const a=i/22*TAU,X=f.x+Math.cos(a)*rad,Y=f.y+Math.sin(a)*rad+k*k*30*u;glow(x,X,Y,(4-k*2.5)*u+2*u,f.c,1-k);x.fillStyle='#fff';x.globalAlpha=1-k;x.fillRect(X-1*u,Y-1*u,1.6*u,1.6*u);x.globalAlpha=1}}x.restore();}
 }
 function draw(x){if(!bg||bg.w!==W||bg.h!==H||(!bgFull&&['inv-bg-real.webp','inv-sign-real.webp',MON].every(n=>ok(img(n))))){bg=bake(lv,W,H,u);bgFull=['inv-bg-real.webp','inv-sign-real.webp',MON].every(n=>ok(img(n)))}
  x.save();if(shake>0){const a=shake*shake*12*u;x.translate(Math.sin(t*91)*a,Math.cos(t*73)*a)}
  x.drawImage(bg,0,0,W,H);drawScene(x);
  if(ship&&ship.hp>0){if(ship.beam>0){x.save();x.globalCompositeOperation='lighter';const g=x.createLinearGradient(0,ship.y,0,ship.y+H*.3);g.addColorStop(0,'rgba(120,255,120,.4)');g.addColorStop(1,'rgba(120,255,120,0)');x.fillStyle=g;x.beginPath();x.moveTo(ship.x-14*u,ship.y+8*u);x.lineTo(ship.x+14*u,ship.y+8*u);x.lineTo(ship.x+50*u,ship.y+H*.3);x.lineTo(ship.x-50*u,ship.y+H*.3);x.closePath();x.fill();x.restore()}mothership(x,ship.x,ship.y,ship.w,t,u,ship.hf)}
  if(boss&&boss.hp>0)drawBoss(x,boss);
  for(const m of mons)drawMon(x,m);for(const s of splats)drawSplat(x,s);
  /* Ki 12:47 PM: he shoots GOLD BEAMS */x.save();x.globalCompositeOperation='lighter';x.lineCap='round';for(const s of shots){glow(x,s.x,s.y,14*u,'rgba(255,200,40,.8)');glow(x,s.x,s.y+14*u,10*u,'rgba(255,170,20,.45)');x.strokeStyle='rgba(255,190,40,.55)';x.lineWidth=9*u;x.beginPath();x.moveTo(s.x,s.y-6*u);x.lineTo(s.x,s.y+22*u);x.stroke()}x.globalCompositeOperation='source-over';for(const s of shots){const g=x.createLinearGradient(0,s.y-8*u,0,s.y+24*u);g.addColorStop(0,'#fffbe6');g.addColorStop(.35,'#ffd84a');g.addColorStop(1,'rgba(200,130,0,0)');x.strokeStyle=g;x.lineWidth=4.5*u;x.beginPath();x.moveTo(s.x,s.y-7*u);x.lineTo(s.x,s.y+22*u);x.stroke();x.strokeStyle='#fffdf0';x.lineWidth=1.8*u;x.beginPath();x.moveTo(s.x,s.y-6*u);x.lineTo(s.x,s.y+10*u);x.stroke()}x.lineCap='butt';
  for(const g of goo){x.globalCompositeOperation='lighter';glow(x,g.x,g.y,(g.big?16:11)*u,'rgba(57,255,20,.55)');x.globalCompositeOperation='source-over';const r=g.r*(g.big?1.3:1),gr=x.createRadialGradient(g.x-r*.3,g.y-r*.2,.5,g.x,g.y,r*1.3);gr.addColorStop(0,'#eaffd0');gr.addColorStop(.5,'#5dff2a');gr.addColorStop(1,'#0f6a06');const UPS=window.NWUP&&NWUP.get('slimedrop');if(UPS){/* iconup (Ki 7:22 AM Oct 20): real glossy slime drop sprite, same spot/size/hitbox */const sh=r*4,sw=sh*UPS.naturalWidth/UPS.naturalHeight;x.drawImage(UPS,g.x-sw/2,g.y+r*1.1-sh,sw,sh);continue}x.fillStyle=gr;/* Ki 12:47 PM: the monsters shoot GREEN SLIME */x.beginPath();x.moveTo(g.x,g.y-r*2.2);x.quadraticCurveTo(g.x+r*1.1,g.y-r*.2,g.x,g.y+r);x.quadraticCurveTo(g.x-r*1.1,g.y-r*.2,g.x,g.y-r*2.2);x.fill();x.fillStyle='rgba(93,255,42,.55)';x.beginPath();x.arc(g.x+r*.15,g.y-r*3,r*.35,0,TAU);x.arc(g.x-r*.1,g.y-r*3.9,r*.22,0,TAU);x.fill();x.fillStyle='rgba(255,255,255,.7)';x.beginPath();x.arc(g.x-r*.3,g.y-r*.3,r*.25,0,TAU);x.fill()}x.restore();
  /* p6 falling prizes */for(const d of PUD){const T=PUT[d.k],bob=Math.sin(d.t*6)*2*u,r=16*u;x.globalCompositeOperation='lighter';glow(x,d.x,d.y+bob,r*2.3,T.g,.75+.25*Math.sin(d.t*9));x.globalCompositeOperation='source-over';x.save();x.translate(d.x,d.y+bob);x.rotate(Math.sin(d.t*3)*.18);x.drawImage(puIcon(d.k),-r*1.25,-r*1.25,r*2.5,r*2.5);x.restore();x.save();x.font=`${10*u}px ${UI}`;x.textAlign='center';x.textBaseline='top';x.lineWidth=3;x.strokeStyle='rgba(0,0,0,.85)';x.strokeText(T.n,d.x,d.y+bob+r+3*u);x.fillStyle=T.c;x.fillText(T.n,d.x,d.y+bob+r+3*u);x.restore()}
  if(P)drawChucky(x);
  if(P&&PU.s>0){const cph=Math.min(70*u,H*.11)*PSZ,cy=feet()-cph*.5,rx=cph*.52,ry=cph*.62,blink=PU.s<2&&(t*8|0)%2;if(!blink){x.save();x.globalCompositeOperation='lighter';glow(x,P.x,cy,ry*1.3,'rgba(90,216,255,.35)',.6);x.globalCompositeOperation='source-over';x.strokeStyle='rgba(140,230,255,.9)';x.lineWidth=2.5*u;x.beginPath();x.ellipse(P.x,cy,rx,ry,0,0,TAU);x.stroke();x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=1*u;x.beginPath();x.ellipse(P.x,cy,rx,ry,0,t*3,t*3+1.2);x.stroke();x.restore()}}
  x.save();x.globalCompositeOperation='lighter';for(const p of parts){x.globalAlpha=1-p.l/p.m;x.fillStyle=p.c;x.fillRect(p.x-p.s/2,p.y-p.s/2,p.s,p.s)}x.restore();
  x.restore();
  if(flash>0){x.fillStyle=`rgba(255,40,60,${flash*.35})`;x.fillRect(0,0,W,H)}
  /* HUD: score · wave · hearts (top-left) and boss bars */x.save();x.font=`${15*u}px ${UI}`;x.textAlign='left';x.textBaseline='middle';x.lineWidth=4;x.strokeStyle='rgba(0,0,0,.75)';const hs=(lv===11?'HAUNTED CARNIVAL':'WAVE '+lv+'  ·  '+NAMES[lv-1].replace('BOSS · ',''));x.strokeText(hs,12*u,20*u);x.fillStyle='#ffe6b0';x.fillText(hs,12*u,20*u);
  x.textAlign='right';x.fillStyle='#ff3a4a';(function(n,rx,cy){const s=6.5*u;x.lineWidth=2*u;x.lineJoin='round';for(let k=0;k<n;k++){const cx=rx-s*1.3-k*s*2.6;x.beginPath();x.moveTo(cx,cy+s*.95);x.bezierCurveTo(cx-s*1.7,cy-s*.15,cx-s*.75,cy-s*1.35,cx,cy-s*.45);x.bezierCurveTo(cx+s*.75,cy-s*1.35,cx+s*1.7,cy-s*.15,cx,cy+s*.95);x.closePath();x.stroke();x.fill()}})(Math.max(0,lives),W-12*u,14*u);x.restore();
  /* p6 active power-up timers (top-right, under the hearts) */{let py=32*u;for(const k of ['d','f','s']){if(PU[k]<=0)continue;const T=PUT[k],bw=58*u,bx=W-12*u-bw,ic=16*u;x.drawImage(puIcon(k),bx-ic-4*u,py-ic/2,ic,ic);x.fillStyle='rgba(0,0,0,.6)';rr(x,bx,py-3.5*u,bw,7*u,3.5*u);x.fill();x.fillStyle=T.c;rr(x,bx,py-3.5*u,Math.max(3*u,bw*PU[k]/PUDUR),7*u,3.5*u);x.fill();py+=19*u}}
  let by=46*u;if(ship&&ship.hp>0){bar(x,by,BOSSES[1],ship.hp,ship.max,'#7fd4ff');by+=24*u}if(boss&&boss.hp>0)bar(x,by,lv===10?'GIANT EA MONSTER'+(boss.shield?' · SHIELDED':''):BOSSES[0],boss.hp,boss.max,boss.hp<boss.max*.5?'#ff3a2a':'#39ff14');
  for(const p of pops){const k=p.l/p.m,a=k<.12?k/.12:k>.7?(1-k)/.3:1;x.save();x.globalAlpha=Math.max(0,a);x.font=`${p.sz*u}px ${UI}`;x.textAlign='center';x.textBaseline='middle';x.lineWidth=5;x.strokeStyle='rgba(0,0,0,.85)';x.strokeText(p.txt,p.x,p.y-k*16*u,W-20*u);x.fillStyle=p.col;x.fillText(p.txt,p.x,p.y-k*16*u,W-20*u);x.restore()}
  if(st==='wait'){x.save();x.font=`${17*u}px ${UI}`;x.textAlign='center';x.lineWidth=5;x.strokeStyle='rgba(0,0,0,.85)';const m1='SWIPE ANYWHERE OR USE THE STICK';x.strokeText(m1,W/2,H*.5,W-20*u);x.fillStyle='#fff';x.fillText(m1,W/2,H*.5,W-20*u);x.font=`${13*u}px ${UI}`;const m2='CHUCKY THROWS SLIME ON HIS OWN · ★ / TAP THROWS FASTER';x.strokeText(m2,W/2,H*.5+22*u,W-20*u);x.fillStyle='#c6ff8a';x.fillText(m2,W/2,H*.5+22*u,W-20*u);x.restore()}}
 window.NWEV4L={god:0,drop:k=>{if(P)dropPU(P.x+R(-60,60)*u,H*.35,k)},give:k=>{if(P)getPU(k||'d')},pu:()=>({active:Object.assign({},PU),falling:PUD.map(d=>[d.k,Math.round(d.x),Math.round(d.y)]),px:P?Math.round(P.x):0,shots:shots.length}),skip:s=>{lt+=s},kill:()=>{if(ship)ship.hp=0;if(boss)boss.hp=0},state:()=>({lt,phase,lv,st,lives,sc,swoops:mons.filter(m=>!m.dead&&m.dv&&m.dv.sw).map(m=>[Math.round(m.x),Math.round(m.y),Math.round(m.dv.t*100)/100]),tints:[...new Set(mons.map(m=>String(m.tint)))].join(',')})};
 return{names:NAMES,bosses:BOSSES,lvName:n=>NAMES[(n|0)-1]||'',bossName:n=>n===5?BOSSES[0]:n===10?BOSSES[1]:'BOSS',
  setLevel:n=>{setup(n|0||1);if(P)P.x=W/2;inv=1.2},
  resize:(w,h)=>{W=w;H=h;u=Math.min(w/360,h/640);bg=null;bgFull=false;if(P)P.x=CL(P.x,16*u,W-16*u)},
  reset:()=>{sc=0;lives=3;st='wait';t=0;inv=0;cool=0;auto=.5;PUD=[];PU={d:0,f:0,s:0};keys={};touchX=null;parts=[];pops=[];P={x:W/2,mv:0};setup(1);api.setScore(0)},
  begin:()=>{st='play';hint=3},
  input:(d,on)=>{if(on===false){keys[d]=false;return}keys[d]=true;if(d==='u'||d==='c')fire(true)},release:d=>{keys[d]=false},
  action:()=>fire(true),tap:()=>fire(true),
  ptouch:(X,Y,ph)=>{if(ph==='u'){touchX=null;return}touchX=X;if(ph==='d')fire(true)},
  update,draw,score:()=>sc,running:()=>st==='play',
  state:()=>({kind:KEY,state:st,score:sc,level:lv,wave:lv,lives,bots:mons.length,bossHP:bossHP(),phase,lt:Math.round(lt*10)/10,x:P?P.x:0,shots:shots.length,forms:forms.map(f=>f.f).join(','),swoops:mons.filter(m=>!m.dead&&m.dv&&m.dv.sw).length,tints:[...new Set(mons.map(m=>m.tint))].join(',')})}};
window.NW_EV4L_V=4;if(window.NWLevelKit)NWLevelKit.apply()})();
