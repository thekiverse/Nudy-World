/* NUDY WORLD: ZONE 6 RUNNER v3 (round 4 re-art, Oct 19 2026). Ki: "Better graphics", "actually 10 separate levels", "Longer levels".
KEEPS the runner's own cut-out (img/nudy-run.webp, scale only, face untouched) in the red bandana, the run / double-jump / duck feel, money-bag collecting,
scoring and the save keys (nw-best-zrun, nw-lv-zrun via the level kit). NEW: a real East Atlanta painted world cut from the site's own Sli'merre art —
the Atlanta skyline and the YOUNG NUDY gas station (img/zr-skyline.webp, img/zr-gas.webp from img/sl2-scene.webp), the "Welcome to EAST ATLANTA" sign and the motel
(img/zr-sign.webp, img/zr-motel.webp from img/sl-scene.webp), the painted night sky (img/zr-sky.webp from img/sl-sky3.webp; dusk = img/sl2-sky.webp), painted asphalt and
brick (img/zr-road.webp, img/zr-paint.webp). Storefronts, shotgun houses and apartment blocks are drawn over that real paint texture, shaded, with lit windows, neon,
streetlights and a wet-road sheen. 10 named spots + haunted L11; real bosses at 5 (the Paddy Wagon) and 10 (Ghetto Bird + SWAT truck) with HP bars: you break them
by making them crash into the barricades you jump, and by grabbing cash bags. 3 lives a run. Cops are cartoon, no guns ever. Canvas + Web Audio. Websites by Ki. */
(()=>{
if(!window.Classics||!Classics._eng)return;
const ENG=Classics._eng,rr=Classics.util.rr,FONT="Creepster,'Permanent Marker',Impact,sans-serif",HF="Anton,Impact,sans-serif",TAU=Math.PI*2,R=(a,b)=>a+Math.random()*(b-a),KEY='zrun',CL=(v,a,b)=>v<a?a:v>b?b:v;
const DPR=()=>Math.min(2,window.devicePixelRatio||1),SC=1.32;
/* sound: tiny synth, respects the arcade sound toggle (muted by default) */
let AC=null,QUIET=false;const sndOn=()=>{try{return localStorage.getItem('cl-snd')!=='0'}catch(e){return true}};
function ac(){try{if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)()}if(AC.state==='suspended')AC.resume()}catch(e){}return AC}
function tone(f,d,ty,v,f2,dl){if(QUIET||!sndOn())return;const c=ac();if(!c)return;try{const t=c.currentTime+(dl||0),o=c.createOscillator(),g=c.createGain();o.type=ty||'square';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v||.05,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d+.02)}catch(e){}}
function noise(d,v,fq,dl){if(QUIET||!sndOn())return;const c=ac();if(!c)return;try{const t=c.currentTime+(dl||0),n=Math.floor(c.sampleRate*d),b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);const s=c.createBufferSource();s.buffer=b;const fl=c.createBiquadFilter();fl.type='lowpass';fl.frequency.value=fq||900;const g=c.createGain();g.gain.value=v||.12;s.connect(fl);fl.connect(g);g.connect(c.destination);s.start(t)}catch(e){}}
const SFX={jump:()=>tone(300,.16,'square',.035,640),slide:()=>noise(.22,.1,700),
 gulp:n=>{tone(1320+Math.min(n,8)*60,.07,'triangle',.05);tone(1760+Math.min(n,8)*60,.16,'triangle',.05,null,.07);noise(.05,.06,4000)},
 siren:()=>{for(let i=0;i<6;i++)tone(i%2?620:880,.17,'square',.03,null,i*.17);noise(.4,.16,350)},
 hurt:()=>{tone(220,.25,'sawtooth',.05,90);for(let i=0;i<3;i++)tone(i%2?620:880,.14,'square',.025,null,.1+i*.14)},
 crash:()=>{noise(.5,.22,500);tone(120,.4,'sawtooth',.05,40)},sw:()=>{tone(520,.12,'triangle',.04,1040);tone(780,.2,'triangle',.04,1560,.1)}};
/* ---------- images (all real site art; see header) ---------- */
const IM={};function img(n){let i=IM[n];if(!i){i=IM[n]=new Image();i.decoding='async';i.src='img/'+n}return i}
const ok=i=>i&&i.complete&&i.naturalWidth>0;
/* bp4v (Ki 4:47 "make him a lil smaller"): Nudy drawn + hit at 80% so he stands cop height; scale only */
const PSC=.8;
const A={run:'nudy-run.webp?v=1',sky:'zr-sky.webp',dusk:'sl2-sky.webp',line:'zr-skyline.webp',sign:'zr-sign.webp',gas:'zr-gas.webp',motel:'zr-motel.webp',road:'zr-road.webp',paint:'zr-paint.webp'};
Object.values(A).forEach(img);['paradise','ev4l','nland','jdm','sl1'].forEach(n=>img('r4/zr-'+n+'.webp'));const NR=img(A.run);
function cv(w,h,k){const d=DPR()*(k||1),c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w*d));c.height=Math.max(1,Math.ceil(h*d));const x=c.getContext('2d');x.scale(d,d);c.w=w;c.h=h;return[c,x]}
/* grade a canvas region: multiply by a colour, keep the alpha */
function gradeOn(x,w,h,col,a){if(!col||!a)return;const c=x.canvas,t=document.createElement('canvas');t.width=c.width;t.height=c.height;t.getContext('2d').drawImage(c,0,0);x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='multiply';x.globalAlpha=a;x.fillStyle=col;x.fillRect(0,0,c.width,c.height);x.globalAlpha=1;x.globalCompositeOperation='destination-in';x.drawImage(t,0,0);x.restore()}
/* a tinted, tileable texture pattern from a real paint tile */
const PAT={};function texPat(x,name,col,a,sc){const k=name+col+a+sc;if(PAT[k])return PAT[k];const im=img(A[name]);if(!ok(im))return null;const w=im.naturalWidth*sc,h=im.naturalHeight*sc,[c,cx]=cv(w,h);cx.drawImage(im,0,0,w,h);gradeOn(cx,w,h,col,a);const d=DPR(),p=x.createPattern(c,'repeat');if(p&&p.setTransform&&window.DOMMatrix)p.setTransform(new DOMMatrix([1/d,0,0,1/d,0,0]));PAT[k]=p;return p}
function glow(x,X,Y,r,col,a){const g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,col.replace('A',a));g.addColorStop(1,col.replace('A',0));x.fillStyle=g;x.fillRect(X-r,Y-r,r*2,r*2)}
function monster(x,r,t,ph,o){o=o||{};if(!NR.complete||!NR.naturalWidth)return runnerOld(x,r,t,ph,o);const sl=o.sl,air=o.air,hg=r*3.25,wd=hg*NR.naturalWidth/NR.naturalHeight,bob=air?0:Math.abs(Math.sin(ph))*r*.13;
 x.save();x.fillStyle='rgba(0,0,0,.4)';x.beginPath();x.ellipse(0,0,wd*.45,r*.12,0,0,TAU);x.fill();
 if(sl)x.scale(1.06,.62);x.translate(0,-bob);x.rotate(air?.1:.06+Math.sin(ph*2)*.02);
 const fl=Math.sin(t*18)*r*.1,by=-hg*.42,bx=-wd*.28;x.fillStyle='#d4111b';x.beginPath();x.moveTo(bx,by);x.quadraticCurveTo(bx-r*.5,by-r*.15+fl,bx-r*.85,by+r*.05+fl);x.lineTo(bx-r*.7,by+r*.22+fl);x.quadraticCurveTo(bx-r*.35,by+r*.1,bx,by+r*.12);x.fill();
 x.fillStyle='#9e0c14';x.beginPath();x.moveTo(bx,by+r*.06);x.quadraticCurveTo(bx-r*.4,by+r*.3-fl,bx-r*.7,by+r*.45-fl);x.lineTo(bx-r*.5,by+r*.55-fl);x.quadraticCurveTo(bx-r*.25,by+r*.3,bx,by+r*.16);x.fill();
 x.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<3;i++){x.beginPath();x.arc(bx-r*(.25+i*.18),by+r*(.05+i*.03)+fl*.5,r*.03,0,TAU);x.fill()}
 x.drawImage(NR,-wd/2,-hg,wd,hg);x.restore()}
function runnerOld(x,r,t,ph,o){o=o||{};const sl=o.sl,air=o.air,k=r/30;
 x.save();x.scale(k,k);if(sl){x.translate(0,0);x.scale(1.08,.66)}
 const sw=Math.sin(ph),cw=Math.cos(ph);
 const leg=(front)=>{const a=front?ph:ph+Math.PI,hip=[front?3:-2,-30];let kx,ky,fx,fy;
  if(air){kx=hip[0]+(front?12:-4);ky=-20;fx=hip[0]+(front?6:-14);fy=-8}else{kx=hip[0]+Math.sin(a)*9+4;ky=-16;fx=hip[0]+Math.sin(a)*15;fy=-Math.max(0,Math.cos(a))*7}
  x.strokeStyle=front?'#1c1f2b':'#10121b';x.lineWidth=8;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(hip[0],hip[1]);x.lineTo(kx,ky);x.lineTo(fx,fy-3);x.stroke();
  x.fillStyle='#f4f4f4';rr(x,fx-5,fy-6,14,6,3);x.fill();x.fillStyle='#d4111b';x.fillRect(fx-4,fy-1.5,12,2)};
 const arm=(front)=>{const a=front?ph+Math.PI:ph,sx=front?4:-1;const ex=sx+Math.sin(a)*8,hx=sx+Math.sin(a)*14+3;
  x.strokeStyle=front?'#2a1a10':'#1d120b';x.lineWidth=5.5;x.lineCap='round';x.beginPath();x.moveTo(sx,-50);x.lineTo(ex,-40);x.lineTo(hx,-33+Math.cos(a)*2);x.stroke()};
 x.fillStyle='rgba(0,0,0,.4)';x.beginPath();x.ellipse(0,0,16,3.5,0,0,TAU);x.fill();
 leg(false);arm(false);
 /* torso: black tee with red trim + gold chain */
 x.fillStyle='#0d0d10';rr(x,-8,-56,18,28,6);x.fill();x.fillStyle='#d4111b';x.fillRect(-8,-31,18,3);
 x.strokeStyle='#ffcf3a';x.lineWidth=1.6;x.beginPath();x.arc(2,-55,6.5,0.25,Math.PI-.25);x.stroke();x.fillStyle='#ffcf3a';x.beginPath();x.arc(2,-48.5,1.8,0,TAU);x.fill();
 leg(true);
 /* head silhouette + dreads */
 x.fillStyle='#2a1a10';x.beginPath();x.ellipse(3,-64,7.5,8.5,0,0,TAU);x.fill();
 x.strokeStyle='#120a05';x.lineWidth=2.6;x.lineCap='round';for(let i=0;i<6;i++){const sx=-3+i*1.5,fl=Math.sin(t*14+i)*2;x.beginPath();x.moveTo(sx,-70+i*.6);x.quadraticCurveTo(sx-6,-62+fl,sx-9-i*.6,-52+fl);x.stroke()}
 /* red bandana tied round the head, tails flapping */
 x.fillStyle='#d4111b';x.beginPath();x.moveTo(-5,-71);x.quadraticCurveTo(3,-77,11,-70);x.lineTo(11,-66);x.quadraticCurveTo(3,-71,-5,-66);x.closePath();x.fill();
 x.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<4;i++){x.beginPath();x.arc(-2+i*3.6,-69.5+Math.abs(i-1.5)*.6,.8,0,TAU);x.fill()}
 const fl=Math.sin(t*18)*3;x.fillStyle='#b30d16';x.beginPath();x.moveTo(-5,-69);x.quadraticCurveTo(-13,-72+fl,-19,-66+fl);x.lineTo(-16,-64+fl);x.quadraticCurveTo(-10,-67,-5,-66);x.fill();
 x.beginPath();x.moveTo(-5,-68);x.quadraticCurveTo(-11,-64-fl,-17,-60-fl);x.lineTo(-14,-58-fl);x.quadraticCurveTo(-9,-62,-5,-66);x.fill();
 arm(true);
 x.restore()}
/* ---------- loot: burlap cash bags, banded cash, gold bars, diamonds ---------- */
/* perf (Ki 6:47 AM Oct 20 "game glitching running slow"): each loot kind's still body (bag, cash, diamond, gold bars) is drawn once into a small canvas at the on-screen pixel scale and stamped every frame; the glow, the bob, the diamond twinkle and the gold shine stay live. Same drawing, far fewer canvas ops per frame. */
let LB=0;const LCV={};let LCN=0;
/* rp2 (Ki 7:36 PM Oct 20 "all money should match in all games"): bags = the one real money bag, cash = Ki's real cash stack */
const ZMI={bag:(()=>{const i=new Image();i.src='img/up2/bag.webp?v=1';return i})(),cash:(()=>{const i=new Image();i.src='img/r4/cash-stack.webp';return i})()},zmOk=k=>{const i=ZMI[k];return i&&i.complete&&i.naturalWidth>0};
function lootC(x,k){let sc=1;try{const m=x.getTransform();sc=Math.hypot(m.a,m.b)}catch(e){return null}if(!(sc>0)||sc>12)return null;sc=Math.round(sc*50)/50;const key=k+'|'+sc;let c=LCV[key];if(c)return c;try{if(document.fonts&&document.fonts.check&&!document.fonts.check('bold 16px Anton'))return null}catch(e){}if(++LCN>48){for(const q in LCV)delete LCV[q];LCN=1}const n=Math.ceil(52*sc);c=document.createElement('canvas');c.width=n;c.height=n;const cx=c.getContext('2d');cx.setTransform(n/52,0,0,n/52,26*n/52,26*n/52);LB=1;try{loot(cx,{k,h:40,y:20,x:0,ph:0},0)}catch(e){}LB=0;LCV[key]=c;return c}
function loot(x,p,t){const s=p.h/40,cy=p.y-p.h*.5+Math.sin(t*4+p.ph)*3*s;x.save();x.translate(p.x,cy);x.scale(s,s);
 if(!LB){x.globalCompositeOperation='lighter';glow(x,0,0,30,p.k==='dia'?'rgba(120,240,255,A)':'rgba(255,200,60,A)',.28+.1*Math.sin(t*5+p.ph));x.globalCompositeOperation='source-over';if(zmOk(p.k)){const i=ZMI[p.k],r=i.naturalWidth/i.naturalHeight,d=p.k==='bag'?46:50,w=r>=1?d:d*r,h=r>=1?d/r:d;x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(1,h/2-2,w*.38,3,0,0,TAU);x.fill();x.drawImage(i,-w/2,-h/2,w,h);x.restore();return}const ck=lootC(x,p.k);if(ck){x.drawImage(ck,-26,-26,52,52);if(p.k==='dia'){const tw=Math.max(0,Math.sin(t*6+p.ph));x.fillStyle='#fff';x.globalAlpha=tw;x.beginPath();x.moveTo(10,-16);x.lineTo(11,-12);x.lineTo(15,-11);x.lineTo(11,-10);x.lineTo(10,-6);x.lineTo(9,-10);x.lineTo(5,-11);x.lineTo(9,-12);x.fill();x.globalAlpha=1}else if(p.k!=='bag'&&p.k!=='cash'){const sh=((t*1.3+p.ph)%2)/2;x.save();x.beginPath();x.rect(-22,-12,44,24);x.clip();x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.moveTo(-24+sh*48,12);x.lineTo(-19+sh*48,-12);x.lineTo(-15+sh*48,-12);x.lineTo(-20+sh*48,12);x.fill();x.restore()}x.restore();return}}
 if(p.k==='bag'){/* burlap sack */x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(2,17,14,3,0,0,TAU);x.fill();
  const g=x.createLinearGradient(-16,-10,16,16);g.addColorStop(0,'#e6c98e');g.addColorStop(.45,'#c49a55');g.addColorStop(1,'#6e4c22');x.fillStyle=g;
  x.beginPath();x.moveTo(-5,-10);x.bezierCurveTo(-19,-4,-19,15,-6,17);x.lineTo(6,17);x.bezierCurveTo(19,15,19,-4,5,-10);x.closePath();x.fill();
  x.strokeStyle='rgba(90,60,25,.5)';x.lineWidth=.7;for(let i=-12;i<=12;i+=3){x.beginPath();x.moveTo(i,-6);x.quadraticCurveTo(i*1.1,5,i*.8,16);x.stroke()}
  x.setLineDash([2,2]);x.strokeStyle='rgba(70,45,15,.8)';x.beginPath();x.moveTo(-13,8);x.quadraticCurveTo(0,11,13,8);x.stroke();x.setLineDash([]);
  const hl=x.createRadialGradient(-6,0,1,-6,0,10);hl.addColorStop(0,'rgba(255,240,200,.55)');hl.addColorStop(1,'rgba(255,240,200,0)');x.fillStyle=hl;x.fillRect(-16,-10,20,20);
  /* gathered neck + rope tie */x.fillStyle='#b88a45';x.beginPath();x.moveTo(-5,-10);x.lineTo(-9,-18);x.lineTo(-3,-15);x.lineTo(0,-20);x.lineTo(3,-15);x.lineTo(9,-18);x.lineTo(5,-10);x.closePath();x.fill();
  x.fillStyle='#5a3a16';rr(x,-7,-12.5,14,4,2);x.fill();x.strokeStyle='#d9b26a';x.lineWidth=.8;for(let i=-6;i<6;i+=2){x.beginPath();x.moveTo(i,-12.5);x.lineTo(i+1.6,-8.5);x.stroke()}
  x.fillStyle='rgba(20,60,25,.9)';x.font="bold 16px Anton,Impact,sans-serif";x.textAlign='center';x.textBaseline='middle';x.fillText('$',.5,4.5);x.fillStyle='#1d7a35';x.fillText('$',0,4);x.textBaseline='alphabetic'}
 else if(p.k==='cash'){/* banded stack */x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(1,13,17,3,0,0,TAU);x.fill();
  for(let i=2;i>=0;i--){const y=i*-5;const g=x.createLinearGradient(0,y-7,0,y+7);g.addColorStop(0,'#bfe3a6');g.addColorStop(1,'#4f8a3c');x.fillStyle=g;x.beginPath();x.moveTo(-16,y-2);x.lineTo(-10,y-8);x.lineTo(18,y-8);x.lineTo(12,y-2);x.lineTo(12,y+5);x.lineTo(-16,y+5);x.closePath();x.fill();
   x.fillStyle='#2f5e26';x.fillRect(-16,y+3,28,2);x.fillStyle='rgba(255,255,255,.25)';x.fillRect(-14,y-1,24,1)}
  x.fillStyle='#f3e7c4';x.fillRect(-4,-17,6,22);x.fillStyle='#c9a24a';x.fillRect(-4,-17,6,2);x.fillStyle='#7a5a1a';x.font='bold 5px Anton,Impact,sans-serif';x.textAlign='center';x.fillText('$',-1,-4)}
 else if(p.k==='dia'){x.fillStyle='#bff9ff';x.beginPath();x.moveTo(-14,-5);x.lineTo(-8,-12);x.lineTo(8,-12);x.lineTo(14,-5);x.lineTo(0,14);x.closePath();x.fill();
  x.fillStyle='#5fd8f0';x.beginPath();x.moveTo(-14,-5);x.lineTo(14,-5);x.lineTo(0,14);x.closePath();x.fill();x.fillStyle='#2fb6d6';x.beginPath();x.moveTo(0,-5);x.lineTo(14,-5);x.lineTo(0,14);x.closePath();x.fill();
  x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=1;x.beginPath();x.moveTo(-8,-12);x.lineTo(-4,-5);x.lineTo(0,14);x.moveTo(8,-12);x.lineTo(4,-5);x.lineTo(0,14);x.moveTo(0,-12);x.lineTo(-4,-5);x.moveTo(0,-12);x.lineTo(4,-5);x.stroke();
  if(!LB){const tw=Math.max(0,Math.sin(t*6+p.ph));x.fillStyle='#fff';x.globalAlpha=tw;x.beginPath();x.moveTo(10,-16);x.lineTo(11,-12);x.lineTo(15,-11);x.lineTo(11,-10);x.lineTo(10,-6);x.lineTo(9,-10);x.lineTo(5,-11);x.lineTo(9,-12);x.fill();x.globalAlpha=1}}
 else{/* gold bars, stacked */x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(0,12,19,3,0,0,TAU);x.fill();
  const bar=(X,Y)=>{const g=x.createLinearGradient(0,Y-6,0,Y+6);g.addColorStop(0,'#fff0a0');g.addColorStop(.5,'#e8b322');g.addColorStop(1,'#8a5a08');x.fillStyle=g;x.beginPath();x.moveTo(X-11,Y+6);x.lineTo(X-7,Y-5);x.lineTo(X+7,Y-5);x.lineTo(X+11,Y+6);x.closePath();x.fill();x.fillStyle='#ffe27a';x.beginPath();x.moveTo(X-7,Y-5);x.lineTo(X+7,Y-5);x.lineTo(X+5,Y-2);x.lineTo(X-5,Y-2);x.fill()};
  bar(-10,6);bar(10,6);bar(0,-5);if(!LB){const sh=((t*1.3+p.ph)%2)/2;x.save();x.beginPath();x.rect(-22,-12,44,24);x.clip();x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.moveTo(-24+sh*48,12);x.lineTo(-19+sh*48,-12);x.lineTo(-15+sh*48,-12);x.lineTo(-20+sh*48,12);x.fill();x.restore()}}
 x.restore()}
function person(x,X,Y,h,p,t){const s=h/60,run=Math.sin(t*12+p.ph);x.save();x.translate(X,Y);if(p.flip)x.scale(-1,1);x.scale(s,s);
 x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(0,0,14,3,0,0,TAU);x.fill();
 const body='#140c1c';x.strokeStyle='#22182e';x.lineCap='round';x.lineWidth=6;
 x.beginPath();x.moveTo(-1,-26);x.lineTo(-1+run*7,-13);x.lineTo(-2+run*9,0);x.moveTo(1,-26);x.lineTo(1-run*7,-13);x.lineTo(2-run*9,0);x.stroke();
 x.fillStyle='#f4f4f4';x.fillRect(-6+run*9,-2,8,3);x.fillRect(-2-run*9,-2,8,3);
 x.lineWidth=5;x.beginPath();x.strokeStyle=p.c;x.moveTo(-6,-44);x.lineTo(-12,-56+run*3);x.moveTo(6,-44);x.lineTo(12,-56-run*3);x.stroke();
 x.fillStyle=p.c;rr(x,-9,-48,18,24,6);x.fill();x.fillStyle='rgba(0,0,0,.35)';rr(x,-9,-36,18,12,5);x.fill();x.fillStyle=body;
 x.beginPath();x.arc(0,-53,7.5,0,TAU);x.fill();
 if(p.hair===1){x.beginPath();x.arc(0,-58,9,0,TAU);x.fill()}
 else if(p.hair===2){x.lineWidth=2.6;x.strokeStyle=body;for(let k=-3;k<=3;k++){x.beginPath();x.moveTo(k*2.2,-58);x.quadraticCurveTo(k*3.2+run*2,-50,k*3+run*3,-42);x.stroke()}}
 else if(p.hair===3){x.beginPath();x.arc(0,-55,8,Math.PI,0);x.fill();x.fillRect(-12,-56,10,3)}
 else{x.beginPath();x.arc(0,-53,9.5,Math.PI*.9,Math.PI*2.1);x.lineTo(7,-46);x.lineTo(-7,-46);x.fill()}
 x.strokeStyle='rgba(124,255,58,.55)';x.lineWidth=1.4;x.beginPath();x.arc(0,-53,8.5,-1.2,1.1);x.stroke();x.restore()}

/* ---------- police: shaded cartoon cops (hands up "STOP", NO guns ever) ---------- */
function cop(x,X,Y,h,t,ph,face){const s=h/100,c1=Math.sin(t*10+ph),c2=Math.cos(t*10+ph);x.save();x.translate(X,Y);x.scale(face===1?s:-s,s);
 x.fillStyle='rgba(0,0,0,.4)';x.beginPath();x.ellipse(0,0,17,3.4,0,0,TAU);x.fill();
 const skin='#7a4a2c',skinHi='#9a6440';
 const leg=(a,back)=>{const hipX=back?-2:2,hipY=-46,kx=hipX+Math.sin(a)*9,ky=-23+Math.max(0,-Math.cos(a))*2,fx=hipX+Math.sin(a)*15,fy=-Math.max(0,Math.cos(a+.6))*5;
  x.strokeStyle=back?'#0b1330':'#14204a';x.lineCap='round';x.lineJoin='round';x.lineWidth=8.5;x.beginPath();x.moveTo(hipX,hipY);x.lineTo(kx,ky);x.lineTo(fx,fy-4);x.stroke();
  x.strokeStyle=back?'rgba(200,170,60,.35)':'rgba(230,190,70,.7)';x.lineWidth=1.2;x.beginPath();x.moveTo(hipX+3,hipY+2);x.lineTo(kx+3,ky);x.lineTo(fx+2.5,fy-5);x.stroke();
  x.fillStyle='#050507';x.beginPath();x.moveTo(fx-4,fy-6);x.lineTo(fx+9,fy-4);x.quadraticCurveTo(fx+11,fy,fx+8,fy);x.lineTo(fx-5,fy);x.closePath();x.fill();x.fillStyle='rgba(255,255,255,.35)';x.fillRect(fx+2,fy-4.5,4,1)};
 const arm=(a,back)=>{const sx=back?-6:6,sy=-74,ex=sx+Math.sin(a)*7,ey=-60,hx=sx+Math.sin(a)*12+2,hy=-48+Math.cos(a)*2;x.strokeStyle=back?'#4a6aa8':'#6a8ac8';x.lineCap='round';x.lineWidth=6.5;x.beginPath();x.moveTo(sx,sy);x.lineTo(ex,ey);x.stroke();x.strokeStyle=back?'#3a5590':'#5a7ab8';x.lineWidth=5.5;x.beginPath();x.moveTo(ex,ey);x.lineTo(hx,hy);x.stroke();x.fillStyle=back?'#5a3820':skin;x.beginPath();x.arc(hx,hy+1,3,0,TAU);x.fill()};
 leg(t*10+ph+Math.PI,1);arm(t*10+ph,1);
 /* torso: light-blue uniform shirt, shaded, badge, name tag, patch, tie, duty belt (no holster, no gun) */
 let g=x.createLinearGradient(-11,0,12,0);g.addColorStop(0,'#5a7ab8');g.addColorStop(.55,'#86a4dc');g.addColorStop(1,'#3a5590');x.fillStyle=g;x.beginPath();x.moveTo(-10,-46);x.lineTo(-12,-72);x.quadraticCurveTo(-11,-78,-5,-79);x.lineTo(6,-79);x.quadraticCurveTo(12,-78,12,-72);x.lineTo(10,-46);x.closePath();x.fill();
 x.fillStyle='#16224f';x.beginPath();x.moveTo(-1,-79);x.lineTo(2,-79);x.lineTo(2.5,-60);x.lineTo(.5,-57);x.lineTo(-1.5,-60);x.closePath();x.fill();
 x.fillStyle='#e8eef8';x.beginPath();x.moveTo(-4,-79);x.lineTo(.5,-74);x.lineTo(-1,-79);x.fill();x.beginPath();x.moveTo(5,-79);x.lineTo(.5,-74);x.lineTo(2,-79);x.fill();
 x.strokeStyle='rgba(20,30,70,.45)';x.lineWidth=.8;rr(x,3.5,-71,6,5,1);x.stroke();rr(x,-8.5,-71,6,5,1);x.stroke();
 x.fillStyle='#ffd23f';x.beginPath();x.moveTo(6.5,-72);x.lineTo(9.5,-71);x.lineTo(9.3,-67);x.lineTo(6.5,-65);x.lineTo(3.7,-67);x.lineTo(3.5,-71);x.closePath();x.fill();x.fillStyle='#b8860b';x.beginPath();x.arc(6.5,-68.5,1,0,TAU);x.fill();
 x.fillStyle='#e9e2c8';x.fillRect(-8,-66,6,1.8);x.fillStyle='#16224f';x.beginPath();x.arc(-10.5,-75,2.4,0,TAU);x.fill();x.fillStyle='#ffd23f';x.beginPath();x.arc(-10.5,-75,1,0,TAU);x.fill();
 x.fillStyle='#08090c';x.fillRect(-11,-49,22,4.5);x.fillStyle='#c9a227';x.fillRect(-1.5,-48.5,3.5,3.5);x.fillStyle='#14161c';rr(x,-10,-50,4.5,6,1);x.fill();rr(x,6,-50,4,6,1);x.fill();
 const b=(t*6+ph|0)%2;x.fillStyle=b?'#ff2d3c':'#2d7bff';x.beginPath();x.arc(-7.5,-51,1,0,TAU);x.fill();
 x.fillStyle='#0d1530';x.fillRect(-10,-45.5,20,3);
 leg(t*10+ph,0);
 /* neck + head (shaded, no face detail) + 8-point police cap */
 x.fillStyle='#5a3820';x.fillRect(-2.5,-83,5.5,5);const hg=x.createRadialGradient(2,-90,1,1,-89,8.5);hg.addColorStop(0,skinHi);hg.addColorStop(1,'#3e2414');x.fillStyle=hg;x.beginPath();x.ellipse(1,-89,6.6,7.8,0,0,TAU);x.fill();
 x.fillStyle='#5a3820';x.beginPath();x.ellipse(-4.6,-88.5,1.6,2.4,0,0,TAU);x.fill();x.fillStyle='#120a06';x.fillRect(-5.5,-93,2.5,4);
 x.fillStyle='rgba(0,0,0,.4)';x.beginPath();x.ellipse(2,-92.5,6.5,1.6,0,0,TAU);x.fill();
 g=x.createLinearGradient(0,-102,0,-94);g.addColorStop(0,'#2a3a7a');g.addColorStop(1,'#0e1640');x.fillStyle=g;x.beginPath();x.moveTo(-7,-94.5);x.lineTo(-9,-100);x.quadraticCurveTo(1,-105,11,-100.5);x.lineTo(8.5,-94.5);x.closePath();x.fill();
 x.fillStyle='#05070f';x.fillRect(-6.5,-95.5,15,2.2);x.beginPath();x.moveTo(1,-94.5);x.lineTo(12,-93.5);x.quadraticCurveTo(12.5,-92.4,10,-92.3);x.lineTo(1,-93);x.closePath();x.fill();x.fillStyle='rgba(255,255,255,.25)';x.fillRect(2,-94.3,8,.6);
 x.fillStyle='#ffd23f';x.beginPath();x.moveTo(1.5,-101);x.lineTo(3.5,-99.5);x.lineTo(1.5,-97);x.lineTo(-.5,-99.5);x.closePath();x.fill();
 arm(t*10+ph+Math.PI,0);
 x.restore()}
function lightBar(x,X,Y,w,t,a){const on=(t*7|0)%2;for(const[cx,col,lit]of[[X-w*.25,'255,40,60',on],[X+w*.25,'40,120,255',!on]]){if(lit){const g=x.createRadialGradient(cx,Y,0,cx,Y,w*1.1);g.addColorStop(0,`rgba(${col},${.55*a})`);g.addColorStop(1,`rgba(${col},0)`);x.fillStyle=g;x.fillRect(cx-w*1.1,Y-w*1.1,w*2.2,w*2.2)}x.fillStyle=`rgba(${col},${lit?1:.35})`;rr(x,cx-w*.22,Y-w*.05,w*.44,w*.12,w*.04);x.fill()}}

/* cop car: shaded body, glass reflections, rims, light bar that throws red/blue on the road */
function car(x,o,G,t,u){const w=o.w,h=o.h,X=o.x,Y=G;x.save();
 const on=(t*7|0)%2;x.globalCompositeOperation='lighter';x.fillStyle=on?'rgba(255,40,60,.22)':'rgba(40,110,255,.22)';x.beginPath();x.ellipse(X+w*.55,Y+4*u,w*.9,10*u,0,0,TAU);x.fill();
 const bm=x.createLinearGradient(X,0,X-w*.7,0);bm.addColorStop(0,'rgba(255,240,180,.28)');bm.addColorStop(1,'rgba(255,240,180,0)');x.fillStyle=bm;x.beginPath();x.moveTo(X+w*.02,Y-h*.45);x.lineTo(X-w*.7,Y-h*.75);x.lineTo(X-w*.7,Y+h*.05);x.lineTo(X+w*.02,Y-h*.32);x.fill();x.globalCompositeOperation='source-over';
 x.fillStyle='rgba(0,0,0,.5)';x.beginPath();x.ellipse(X+w/2,Y,w*.56,5*u,0,0,TAU);x.fill();
 const body=()=>{x.beginPath();x.moveTo(X,Y-h*.2);x.quadraticCurveTo(X,Y-h*.58,X+w*.06,Y-h*.6);x.lineTo(X+w*.27,Y-h*.66);x.quadraticCurveTo(X+w*.34,Y-h*.98,X+w*.42,Y-h);x.lineTo(X+w*.76,Y-h);x.quadraticCurveTo(X+w*.84,Y-h*.96,X+w*.9,Y-h*.64);x.lineTo(X+w*.99,Y-h*.56);x.quadraticCurveTo(X+w,Y-h*.3,X+w,Y-h*.2);x.closePath()};
 let g=x.createLinearGradient(0,Y-h,0,Y);g.addColorStop(0,'#2a3156');g.addColorStop(.5,'#0d1022');g.addColorStop(1,'#04050c');x.fillStyle=g;body();x.fill();
 x.save();body();x.clip();g=x.createLinearGradient(0,Y-h*.58,0,Y-h*.32);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#b9c0d6');x.fillStyle=g;x.fillRect(X+w*.2,Y-h*.58,w*.62,h*.26);
 x.fillStyle='#1b2a66';x.fillRect(X,Y-h*.62,w,h*.04);x.fillStyle='rgba(255,255,255,.18)';x.fillRect(X,Y-h*.64,w,h*.02);x.restore();
 x.fillStyle='#1b2a66';x.font=`${Math.round(h*.16)}px ${HF}`;x.textAlign='center';x.textBaseline='middle';x.fillText('POLICE',X+w*.51,Y-h*.45);x.textBaseline='alphabetic';
 x.strokeStyle='rgba(0,0,0,.45)';x.lineWidth=1;x.beginPath();x.moveTo(X+w*.52,Y-h*.62);x.lineTo(X+w*.52,Y-h*.2);x.stroke();
 for(const[a1,a2,b1,b2]of[[.43,.56,.56,.33],[.6,.75,.84,.6]]){g=x.createLinearGradient(X+w*a1,Y-h*.95,X+w*a2,Y-h*.68);g.addColorStop(0,'rgba(190,215,255,.75)');g.addColorStop(.5,'rgba(60,80,130,.6)');g.addColorStop(1,'rgba(20,25,50,.8)');x.fillStyle=g;x.beginPath();x.moveTo(X+w*a1,Y-h*.94);x.lineTo(X+w*a2,Y-h*.94);x.lineTo(X+w*b1,Y-h*.68);x.lineTo(X+w*b2,Y-h*.68);x.closePath();x.fill()}
 x.fillStyle='#fff6c8';rr(x,X+w*.005,Y-h*.52,w*.04,h*.1,2*u);x.fill();x.fillStyle='#ff2d3c';rr(x,X+w*.955,Y-h*.52,w*.04,h*.1,2*u);x.fill();
 for(const k of[.2,.8]){const cx=X+w*k,cy=Y-h*.18;x.fillStyle='#000';x.beginPath();x.arc(cx,cy,h*.24,Math.PI,0);x.fill();x.fillStyle='#07070b';x.beginPath();x.arc(cx,cy,h*.2,0,TAU);x.fill();const rg=x.createRadialGradient(cx-h*.03,cy-h*.03,1,cx,cy,h*.11);rg.addColorStop(0,'#e8ecf6');rg.addColorStop(1,'#5a6078');x.fillStyle=rg;x.beginPath();x.arc(cx,cy,h*.11,0,TAU);x.fill();x.fillStyle='#2a2e3e';x.beginPath();x.arc(cx,cy,h*.035,0,TAU);x.fill()}
 lightBar(x,X+w*.59,Y-h*1.04,w*.42,t,1);x.restore()}
function barricade(x,o,G,t,u){const X=o.x,w=o.w,h=o.h;x.save();x.fillStyle='rgba(0,0,0,.4)';x.beginPath();x.ellipse(X+w/2,G,w*.6,4*u,0,0,TAU);x.fill();
 for(const px of[X+w*.08,X+w*.86]){const g=x.createLinearGradient(px,0,px+w*.06,0);g.addColorStop(0,'#3a3a44');g.addColorStop(1,'#0b0b14');x.fillStyle=g;x.fillRect(px,G-h,w*.06,h);x.fillStyle='#222';x.fillRect(px-w*.05,G-3*u,w*.16,3*u)}
 for(let k=0;k<2;k++){const yy=G-h+k*h*.36;x.save();x.beginPath();x.rect(X,yy,w,h*.24);x.clip();x.fillStyle='#f4f4f4';x.fillRect(X,yy,w,h*.24);x.fillStyle='#ff6a1a';for(let s=-1;s<8;s++){x.beginPath();x.moveTo(X+s*w/6,yy+h*.24);x.lineTo(X+s*w/6+w/12,yy+h*.24);x.lineTo(X+s*w/6+w/12+h*.24,yy);x.lineTo(X+s*w/6+h*.24,yy);x.fill()}const sg=x.createLinearGradient(0,yy,0,yy+h*.24);sg.addColorStop(0,'rgba(255,255,255,.35)');sg.addColorStop(1,'rgba(0,0,0,.35)');x.fillStyle=sg;x.fillRect(X,yy,w,h*.24);x.restore()}
 const on=(t*5|0)%2;x.fillStyle=on?'#ffb21f':'#7a4a00';x.beginPath();x.arc(X+w*.11,G-h-4*u,4*u,0,TAU);x.fill();if(on){x.globalCompositeOperation='lighter';glow(x,X+w*.11,G-h-4*u,24*u,'rgba(255,178,31,A)',.5);x.globalCompositeOperation='source-over'}
 x.restore()}
function cones(x,o,G,t,u){const n=o.n||3;for(let i=0;i<n;i++){const cx=o.x+o.w*(i+.5)/n,h=o.h*(i%2?.85:1),bw=o.w/n*.8;x.save();x.fillStyle='rgba(0,0,0,.4)';x.beginPath();x.ellipse(cx,G,bw*.6,3*u,0,0,TAU);x.fill();
 x.fillStyle='#1a1a1a';rr(x,cx-bw/2,G-4*u,bw,4*u,1.5*u);x.fill();const g=x.createLinearGradient(cx-bw/3,0,cx+bw/3,0);g.addColorStop(0,'#ffb060');g.addColorStop(.45,'#ff6a10');g.addColorStop(1,'#a83200');x.fillStyle=g;x.beginPath();x.moveTo(cx-bw*.38,G-4*u);x.lineTo(cx-bw*.08,G-h);x.lineTo(cx+bw*.08,G-h);x.lineTo(cx+bw*.38,G-4*u);x.closePath();x.fill();
 x.fillStyle='rgba(240,245,255,.92)';for(const k of[.35,.62]){const y=G-h*k,hw=bw*(.38-.3*k)+bw*.02;x.fillRect(cx-hw,y-2.6*u,hw*2,5.2*u*(1-k*.4))}x.restore()}}
function crates(x,o,G,t,u){const n=o.n||2,s=o.w/ (o.cols||1);x.save();x.fillStyle='rgba(0,0,0,.4)';x.beginPath();x.ellipse(o.x+o.w/2,G,o.w*.6,4*u,0,0,TAU);x.fill();
 for(let c=0;c<(o.cols||1);c++)for(let i=0;i<n-(c?1:0);i++){const X=o.x+c*s,Y=G-(i+1)*s*.82,col=(i+c)%2?['#c41d2a','#7a0e16']:['#1d58c4','#0e2a7a'];const g=x.createLinearGradient(X,Y,X+s,Y+s);g.addColorStop(0,col[0]);g.addColorStop(1,col[1]);x.fillStyle=g;rr(x,X+1,Y,s-2,s*.82,2*u);x.fill();
  x.fillStyle='rgba(0,0,0,.5)';for(let a=0;a<3;a++)for(let b=0;b<2;b++)rr(x,X+s*(.14+a*.26),Y+s*(.14+b*.32),s*.18,s*.2,1.5*u),x.fill();x.fillStyle='rgba(255,255,255,.22)';x.fillRect(X+2,Y+1,s-4,1.5*u)}x.restore()}
/* f798 (Ki 12:28 AM Oct 20): real street objects instead of the red/blue crates + barrels. */
const ST_DIM={bench:[84,42,[[.03,.97,.9]]],hydrant:[30,46,[[.12,.88,.95]]],cone1:[26,34,[[.18,.82,.92]]],manhole:[80,34,[[.03,.97,.88]]],trash:[36,52,[[.08,.92,.96]]],tires:[46,40,[[.04,.96,.96]]],bags:[54,30,[[.06,.94,.9]]],cart:[112,80,[[.02,.57,.58],[.62,.96,.96]]]};
const ST_W={bench:2,hydrant:2,cone1:1,manhole:2,trash:2,tires:1,bags:1,cart:2};let stBag=[],stLast='';
function stPick(){if(!stBag.length){for(const k in ST_W)for(let i=0;i<ST_W[k];i++)stBag.push(k);for(let i=stBag.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[stBag[i],stBag[j]]=[stBag[j],stBag[i]]}}let i=stBag.findIndex(k=>k!==stLast);if(i<0)i=0;const k=stBag.splice(i,1)[0];stLast=k;return k}
function stShadow(x,cx,G,rx,u){x.fillStyle='rgba(0,0,0,.42)';x.beginPath();x.ellipse(cx,G,rx,3.5*u,0,0,TAU);x.fill()}
function street(x,o,G,t,u){const X=o.x,w=o.w,h=o.h,s=o.s;x.save();let g;
 if(s==='bench'){stShadow(x,X+w/2,G,w*.56,u);
  const iron='#17231c',wood=(y,hh)=>{g=x.createLinearGradient(0,y,0,y+hh);g.addColorStop(0,'#c48a4c');g.addColorStop(.5,'#9a6432');g.addColorStop(1,'#5e3a1c');x.fillStyle=g;rr(x,X+w*.02,y,w*.96,hh,1.5*u);x.fill();x.fillStyle='rgba(255,230,190,.28)';x.fillRect(X+w*.03,y+.6*u,w*.94,1*u)};
  for(const lx of[X+w*.1,X+w*.84]){x.fillStyle=iron;x.fillRect(lx,G-h*.52,w*.06,h*.52);x.fillRect(lx-w*.02,G-2.5*u,w*.1,2.5*u);x.fillRect(lx+w*.01,G-h*.98,w*.04,h*.5);x.fillStyle='rgba(120,160,130,.35)';x.fillRect(lx,G-h*.52,1.2*u,h*.5)}
  wood(G-h*.98,h*.15);wood(G-h*.77,h*.15);
  x.fillStyle=iron;for(const lx of[X+w*.06,X+w*.86])rr(x,lx,G-h*.6,w*.1,3*u,1.5*u),x.fill();
  wood(G-h*.56,h*.12);g=x.createLinearGradient(0,G-h*.44,0,G-h*.38);g.addColorStop(0,'#6a4422');g.addColorStop(1,'#3a2410');x.fillStyle=g;x.fillRect(X+w*.03,G-h*.44,w*.94,h*.07);
  x.fillStyle='rgba(0,0,0,.35)';for(const k of[.25,.5,.75])x.fillRect(X+w*k,G-h*.98,1*u,h*.6)}
 else if(s==='hydrant'){const cx=X+w/2,bw=w*.56;stShadow(x,cx,G,w*.55,u);
  const red=(a,b)=>{g=x.createLinearGradient(a,0,b,0);g.addColorStop(0,'#7a0c10');g.addColorStop(.3,'#e8323a');g.addColorStop(.45,'#ff8a80');g.addColorStop(.6,'#d41e26');g.addColorStop(1,'#5a080c');return g};
  x.fillStyle=red(cx-w*.46,cx+w*.46);rr(x,cx-w*.46,G-5*u,w*.92,5*u,1.5*u);x.fill();
  x.fillStyle=red(cx-bw/2,cx+bw/2);x.fillRect(cx-bw/2,G-h*.72,bw,h*.68);
  x.fillStyle=red(cx-w*.4,cx+w*.4);rr(x,cx-w*.4,G-h*.76,w*.8,h*.07,1.5*u);x.fill();
  x.beginPath();x.ellipse(cx,G-h*.76,bw/2,h*.17,0,Math.PI,0);x.fill();
  g=x.createLinearGradient(cx-w*.1,0,cx+w*.1,0);g.addColorStop(0,'#6a6e78');g.addColorStop(.4,'#e6e9ee');g.addColorStop(1,'#4a4e58');x.fillStyle=g;rr(x,cx-w*.1,G-h*.99,w*.2,h*.09,1*u);x.fill();
  for(const sd of[-1,1]){x.fillStyle=red(cx+sd*bw/2-(sd<0?w*.17:0),cx+sd*bw/2+(sd>0?w*.17:0));x.fillRect(sd<0?cx-bw/2-w*.15:cx+bw/2,G-h*.56,w*.15,h*.13);g=x.createLinearGradient(0,G-h*.58,0,G-h*.41);g.addColorStop(0,'#e6e9ee');g.addColorStop(1,'#6a6e78');x.fillStyle=g;rr(x,sd<0?cx-bw/2-w*.2:cx+bw/2+w*.12,G-h*.58,w*.08,h*.17,1*u);x.fill()}
  x.fillStyle='#b8141c';x.beginPath();x.arc(cx,G-h*.42,w*.15,0,TAU);x.fill();x.fillStyle=g;x.beginPath();x.arc(cx,G-h*.42,w*.1,0,TAU);x.fill();
  x.fillStyle='rgba(0,0,0,.28)';x.fillRect(cx-bw/2,G-h*.22,bw,1.5*u);x.fillStyle='rgba(255,255,255,.3)';x.fillRect(cx-bw*.22,G-h*.7,1.6*u,h*.6)}
 else if(s==='cone1'){cones(x,{x:X,w:w,h:h,n:1},G,t,u)}
 else if(s==='manhole'){stShadow(x,X+w*.5,G,w*.55,u);
  cones(x,{x:X,w:w*.2,h:h*.82,n:1},G,t,u);
  const hx=X+w*.42,hw=w*.22;x.fillStyle='#6a6e74';x.beginPath();x.ellipse(hx,G-1*u,hw+2.5*u,5.5*u,0,0,TAU);x.fill();x.fillStyle='#050506';x.beginPath();x.ellipse(hx,G-1*u,hw,4*u,0,0,TAU);x.fill();
  x.strokeStyle='rgba(170,170,180,.55)';x.lineWidth=1.2*u;for(const k of[-.45,.45]){x.beginPath();x.moveTo(hx+hw*k,G-3*u);x.lineTo(hx+hw*k,G+2*u);x.stroke()}x.beginPath();x.moveTo(hx-hw*.45,G-.5*u);x.lineTo(hx+hw*.45,G-.5*u);x.stroke();
  for(let i=0;i<4;i++){const p=((t*.5+i/4)%1),sy=G-4*u-p*h*1.3,sr=(3+p*8)*u;x.fillStyle=`rgba(225,228,235,${(.2*(1-p)*Math.min(1,p*5)).toFixed(3)})`;x.beginPath();x.arc(hx+Math.sin(t*2+i*2)*4*u+(i-1)*4*u,sy,sr,0,TAU);x.fill()}
  const cx=X+w*.82,cr=h*.48;g=x.createRadialGradient(cx-cr*.3,G-cr*1.3,1,cx,G-cr,cr*1.1);g.addColorStop(0,'#7c7a78');g.addColorStop(1,'#26262a');x.fillStyle=g;x.beginPath();x.ellipse(cx,G-cr,cr*.42,cr,0,0,TAU);x.fill();
  x.strokeStyle='#121214';x.lineWidth=1.5*u;x.stroke();x.save();x.beginPath();x.ellipse(cx,G-cr,cr*.34,cr*.88,0,0,TAU);x.clip();x.strokeStyle='rgba(0,0,0,.5)';x.lineWidth=1.2*u;for(let k=-3;k<=3;k++){x.beginPath();x.moveTo(cx-cr,G-cr+k*cr*.25);x.lineTo(cx+cr,G-cr+k*cr*.25);x.stroke();x.beginPath();x.moveTo(cx+k*cr*.11,G-cr*2);x.lineTo(cx+k*cr*.11,G);x.stroke()}x.restore();
  x.fillStyle='rgba(255,255,255,.18)';x.beginPath();x.ellipse(cx-cr*.15,G-cr*1.45,cr*.08,cr*.3,0,0,TAU);x.fill()}
 else if(s==='trash'){const cx=X+w/2,bw=w*.82;stShadow(x,cx,G,w*.55,u);
  g=x.createLinearGradient(cx-bw/2,0,cx+bw/2,0);g.addColorStop(0,'#10241a');g.addColorStop(.35,'#3f7a52');g.addColorStop(.55,'#2c5a3c');g.addColorStop(1,'#0c1a12');x.fillStyle=g;rr(x,cx-bw/2,G-h*.8,bw,h*.8,2*u);x.fill();
  x.fillStyle='rgba(0,0,0,.4)';for(let i=1;i<6;i++)x.fillRect(cx-bw/2+i*bw/6,G-h*.72,1.2*u,h*.64);
  x.fillStyle='#16301f';for(const k of[.76,.1])x.fillRect(cx-bw/2-1*u,G-h*k,bw+2*u,3*u);
  x.fillStyle='#f2efe6';x.beginPath();x.moveTo(cx-bw*.3,G-h*.86);x.lineTo(cx-bw*.12,G-h*1.02);x.lineTo(cx+bw*.02,G-h*.88);x.fill();x.fillStyle='#d9a441';rr(x,cx+bw*.08,G-h*.98,bw*.16,h*.14,1*u);x.fill();
  g=x.createLinearGradient(cx-bw/2,0,cx+bw/2,0);g.addColorStop(0,'#14281c');g.addColorStop(.4,'#4a8a5e');g.addColorStop(1,'#0e1e14');x.fillStyle=g;x.beginPath();x.ellipse(cx,G-h*.8,bw*.56,h*.1,0,Math.PI,0);x.fill();rr(x,cx-bw*.56,G-h*.82,bw*1.12,3.5*u,1.5*u);x.fill();
  x.fillStyle='#050806';rr(x,cx-bw*.28,G-h*.86,bw*.56,2.5*u,1*u);x.fill();x.fillStyle='rgba(255,255,255,.22)';x.fillRect(cx-bw*.2,G-h*.7,1.6*u,h*.55)}
 else if(s==='tires'){const cx=X+w/2,n=3,th=h/n;stShadow(x,cx,G,w*.55,u);
  for(let i=0;i<n;i++){const y=G-(i+1)*th,dx=(i===1?2:i===2?-1.5:0)*u;g=x.createLinearGradient(0,y,0,y+th);g.addColorStop(0,'#3a3a3e');g.addColorStop(.5,'#141416');g.addColorStop(1,'#050506');x.fillStyle=g;rr(x,X+dx,y+1*u,w,th-1*u,th*.45);x.fill();
   x.strokeStyle='rgba(120,120,130,.4)';x.lineWidth=1*u;for(let k=1;k<9;k++){const tx=X+dx+k*w/9;x.beginPath();x.moveTo(tx-2*u,y+th*.25);x.lineTo(tx+2*u,y+th*.5);x.lineTo(tx-2*u,y+th*.75);x.stroke()}}
  const ty=G-h;x.fillStyle='#2a2a2e';x.beginPath();x.ellipse(cx-1.5*u,ty+1.5*u,w*.5,th*.32,0,0,TAU);x.fill();x.fillStyle='#050506';x.beginPath();x.ellipse(cx-1.5*u,ty+1.5*u,w*.26,th*.18,0,0,TAU);x.fill()}
 else if(s==='bags'){stShadow(x,X+w/2,G,w*.56,u);
  const bag=(cx,by,bw,bh,ph)=>{g=x.createRadialGradient(cx-bw*.2,by-bh*.6,1,cx,by-bh*.4,bw*.7);g.addColorStop(0,'#4a4a56');g.addColorStop(.5,'#1b1b22');g.addColorStop(1,'#08080b');x.fillStyle=g;x.beginPath();x.moveTo(cx-bw*.5,by);x.bezierCurveTo(cx-bw*.62,by-bh*.6,cx-bw*.3,by-bh*.92,cx-bw*.08,by-bh*.9);x.lineTo(cx-bw*.14,by-bh*1.1);x.lineTo(cx+bw*.02,by-bh*1.0);x.lineTo(cx+bw*.16,by-bh*1.12);x.lineTo(cx+bw*.1,by-bh*.9);x.bezierCurveTo(cx+bw*.34,by-bh*.9,cx+bw*.62,by-bh*.6,cx+bw*.5,by);x.closePath();x.fill();
   x.strokeStyle='rgba(200,205,225,.35)';x.lineWidth=1.2*u;x.beginPath();x.moveTo(cx-bw*.3,by-bh*.25);x.quadraticCurveTo(cx-bw*.36,by-bh*.6,cx-bw*.12,by-bh*.8);x.stroke();x.beginPath();x.moveTo(cx+bw*.12,by-bh*.2);x.lineTo(cx+bw*.2,by-bh*.55);x.stroke()};
  bag(X+w*.27,G,w*.5,h*.86);bag(X+w*.72,G,w*.5,h*.78);bag(X+w*.5,G+1*u,w*.46,h*.92)}
 else if(s==='cart'){const cw=w*.58;stShadow(x,X+w*.48,G,w*.52,u);
  const wy=G-3.2*u;x.fillStyle='#111';for(const k of[.14,.84]){x.beginPath();x.arc(X+cw*k,wy,3.2*u,0,TAU);x.fill()}x.fillStyle='#777';for(const k of[.14,.84]){x.beginPath();x.arc(X+cw*k,wy,1.2*u,0,TAU);x.fill()}
  const bt=G-h*.58,bb=G-h*.22;
  x.fillStyle='#6a3a2a';x.beginPath();x.ellipse(X+w*.1,bt-h*.06,w*.08,h*.07,0,0,TAU);x.fill();x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=1*u;x.beginPath();x.ellipse(X+w*.1,bt-h*.06,w*.04,h*.035,0,0,TAU);x.stroke();x.fillStyle='#3a5a3a';rr(x,X+w*.2,bt-h*.12,w*.13,h*.14,2*u);x.fill();
  g=x.createLinearGradient(0,bt-h*.2,0,bt);g.addColorStop(0,'#2a2a30');g.addColorStop(1,'#0e0e12');x.fillStyle=g;x.beginPath();x.ellipse(X+cw*.62,bt+1*u,cw*.24,h*.12,0,Math.PI,0);x.fill();
  x.fillStyle='#b88a52';rr(x,X+cw*.12,bt-h*.1,cw*.2,h*.16,1*u);x.fill();x.fillStyle='#d7d2c4';rr(x,X+cw*.36,bt-h*.06,cw*.12,h*.1,1*u);x.fill();
  x.strokeStyle='#c4cad4';x.lineWidth=1.6*u;x.beginPath();x.moveTo(X+cw*.02,bt);x.lineTo(X+cw*.98,bt);x.lineTo(X+cw*.9,bb);x.lineTo(X+cw*.14,bb);x.closePath();x.stroke();
  x.lineWidth=.8*u;x.strokeStyle='rgba(196,202,212,.7)';for(let k=1;k<9;k++){const f=k/9;x.beginPath();x.moveTo(X+cw*(.02+.96*f),bt);x.lineTo(X+cw*(.14+.76*f),bb);x.stroke()}for(let k=1;k<4;k++){const f=k/4,yy=bt+(bb-bt)*f;x.beginPath();x.moveTo(X+cw*(.02+.12*f),yy);x.lineTo(X+cw*(.98-.08*f),yy);x.stroke()}
  x.lineWidth=1.6*u;x.strokeStyle='#9aa0aa';x.beginPath();x.moveTo(X+cw*.14,bb);x.lineTo(X+cw*.1,G-3.2*u);x.moveTo(X+cw*.86,bb);x.lineTo(X+cw*.86,G-3.2*u);x.moveTo(X+cw*.1,G-5*u);x.lineTo(X+cw*.9,G-5*u);x.moveTo(X+cw*.98,bt);x.lineTo(X+cw*1.06,bt-h*.06);x.stroke();
  x.strokeStyle='#202020';x.lineWidth=2.4*u;x.beginPath();x.moveTo(X+cw*1.03,bt-h*.06);x.lineTo(X+cw*1.1,bt-h*.06);x.stroke();
  /* the man pushing it: cartoon, warm coat, beanie, grey beard; slow shuffle */
  const mx=X+w*.8,H=h,sw=Math.sin(t*3.2+o.ph)*.5,skin='#7a4a2c',hx=X+cw*1.08,hy=bt-h*.06;
  x.lineCap='round';x.strokeStyle='#2a2a34';x.lineWidth=H*.085;for(const d of[sw,-sw]){x.beginPath();x.moveTo(mx,G-H*.42);x.lineTo(mx+d*H*.12,G-H*.03);x.stroke()}
  x.fillStyle='#1a1410';for(const d of[sw,-sw]){rr(x,mx+d*H*.12-H*.08,G-H*.05,H*.13,H*.05,1.5*u);x.fill()}
  g=x.createLinearGradient(mx-H*.16,0,mx+H*.16,0);g.addColorStop(0,'#3e2c1a');g.addColorStop(.45,'#7a5a34');g.addColorStop(1,'#2e2012');x.fillStyle=g;x.beginPath();x.moveTo(mx-H*.11,G-H*.76);x.quadraticCurveTo(mx-H*.17,G-H*.5,mx-H*.15,G-H*.33);x.lineTo(mx+H*.15,G-H*.33);x.quadraticCurveTo(mx+H*.16,G-H*.55,mx+H*.1,G-H*.76);x.closePath();x.fill();
  x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=1*u;x.beginPath();x.moveTo(mx-H*.01,G-H*.72);x.lineTo(mx-H*.02,G-H*.35);x.stroke();x.fillStyle='#8a2a22';x.fillRect(mx-H*.11,G-H*.78,H*.21,H*.05);
  x.strokeStyle='#5e4228';x.lineWidth=H*.07;x.beginPath();x.moveTo(mx-H*.04,G-H*.7);x.quadraticCurveTo(mx-H*.18,G-H*.6,hx+2*u,hy);x.stroke();x.fillStyle=skin;x.beginPath();x.arc(hx+1.5*u,hy,H*.035,0,TAU);x.fill();
  const hdx=mx-H*.05,hdy=G-H*.87;x.fillStyle=skin;x.beginPath();x.arc(hdx,hdy,H*.085,0,TAU);x.fill();
  x.beginPath();x.moveTo(hdx-H*.08,hdy-H*.01);x.lineTo(hdx-H*.11,hdy+H*.02);x.lineTo(hdx-H*.075,hdy+H*.03);x.fill();x.fillStyle='#8f8a82';x.beginPath();x.moveTo(hdx-H*.075,hdy+H*.035);x.quadraticCurveTo(hdx-H*.07,hdy+H*.13,hdx+H*.0,hdy+H*.115);x.quadraticCurveTo(hdx+H*.06,hdy+H*.09,hdx+H*.065,hdy+H*.025);x.quadraticCurveTo(hdx+H*.0,hdy+H*.06,hdx-H*.075,hdy+H*.035);x.fill();x.fillStyle='#5a3420';x.fillRect(hdx-H*.06,hdy+H*.045,H*.03,H*.012);
  x.fillStyle='#111';x.beginPath();x.arc(hdx-H*.045,hdy-H*.015,H*.012,0,TAU);x.fill();
  x.fillStyle='#4a5a2a';x.beginPath();x.arc(hdx,hdy-H*.03,H*.09,Math.PI,0);x.fill();x.fillStyle='#3a4820';x.fillRect(hdx-H*.095,hdy-H*.035,H*.19,H*.03);x.beginPath();x.arc(hdx+H*.01,hdy-H*.13,H*.025,0,TAU);x.fill();
  x.lineCap='butt'}
 x.restore()}
function cans(x,o,G,t,u){const n=o.n||2;for(let i=0;i<n;i++){const w=o.w/n*.9,X=o.x+i*o.w/n,h=o.h*(i%2?.92:1);x.save();x.fillStyle='rgba(0,0,0,.4)';x.beginPath();x.ellipse(X+w/2,G,w*.6,3*u,0,0,TAU);x.fill();
 const g=x.createLinearGradient(X,0,X+w,0);g.addColorStop(0,'#5a6070');g.addColorStop(.35,'#c9ced8');g.addColorStop(.6,'#7a808e');g.addColorStop(1,'#2a2e38');x.fillStyle=g;x.fillRect(X,G-h,w,h);
 x.fillStyle='rgba(0,0,0,.25)';for(const k of[.25,.55,.85])x.fillRect(X,G-h*k,w,1.5*u);x.fillStyle=g;rr(x,X-2*u,G-h-4*u,w+4*u,5*u,2*u);x.fill();x.fillStyle='#3a3e48';rr(x,X+w*.35,G-h-7*u,w*.3,3*u,1.5*u);x.fill();x.restore()}}
function barrel(x,o,G,t,u){const n=o.n||1;for(let i=0;i<n;i++){const w=o.w/n*.92,X=o.x+i*o.w/n,h=o.h;x.save();x.fillStyle='rgba(0,0,0,.4)';x.beginPath();x.ellipse(X+w/2,G,w*.6,3*u,0,0,TAU);x.fill();
 const cl=i%2?['#3a7bd5','#123a7a']:['#d53a2a','#7a1a10'];const g=x.createLinearGradient(X,0,X+w,0);g.addColorStop(0,cl[1]);g.addColorStop(.35,cl[0]);g.addColorStop(.55,'#ffffff33');g.addColorStop(.6,cl[0]);g.addColorStop(1,cl[1]);x.fillStyle=g;rr(x,X,G-h,w,h,4*u);x.fill();
 x.fillStyle='rgba(0,0,0,.35)';for(const k of[.3,.7])x.fillRect(X,G-h*k-1.5*u,w,3*u);x.fillStyle='rgba(255,255,255,.18)';x.fillRect(X+w*.25,G-h+3*u,w*.08,h-6*u);x.restore()}}
function pump(x,o,G,t,u){const X=o.x,w=o.w,h=o.h;x.save();x.fillStyle='rgba(0,0,0,.45)';x.beginPath();x.ellipse(X+w/2,G,w*.7,5*u,0,0,TAU);x.fill();
 let g=x.createLinearGradient(0,G-10*u,0,G);g.addColorStop(0,'#bfc3c8');g.addColorStop(1,'#6a6e74');x.fillStyle=g;rr(x,X-6*u,G-10*u,w+12*u,10*u,2*u);x.fill();x.fillStyle='#ffcf3a';x.fillRect(X-6*u,G-10*u,w+12*u,2*u);
 g=x.createLinearGradient(X,0,X+w,0);g.addColorStop(0,'#f2f2f2');g.addColorStop(.7,'#c8ccd4');g.addColorStop(1,'#8a8e98');x.fillStyle=g;rr(x,X,G-h,w,h-10*u,5*u);x.fill();
 x.fillStyle='#d4111b';x.fillRect(X,G-h+h*.16,w,h*.1);x.fillStyle='#0a1a12';rr(x,X+w*.15,G-h+h*.32,w*.7,h*.18,2*u);x.fill();x.fillStyle='#57ff8a';x.font=`${Math.round(h*.1)}px ${HF}`;x.textAlign='center';x.fillText('$'+(3+((o.x/u|0)%9)/10).toFixed(2),X+w/2,G-h+h*.46);
 x.strokeStyle='#111';x.lineWidth=3*u;x.beginPath();x.moveTo(X+w,G-h*.6);x.quadraticCurveTo(X+w+12*u,G-h*.4,X+w+4*u,G-h*.25);x.stroke();x.fillStyle='#222';rr(x,X+w,G-h*.3,8*u,12*u,2*u);x.fill();
 x.globalCompositeOperation='lighter';glow(x,X+w/2,G-h*.4,w*.9,'rgba(120,255,160,A)',.15);x.globalCompositeOperation='source-over';x.restore()}
function fence(x,o,G,t,u){const X=o.x,w=o.w,h=o.h,n=Math.max(4,Math.round(w/(9*u)));x.save();x.fillStyle='rgba(0,0,0,.4)';x.beginPath();x.ellipse(X+w/2,G,w*.6,4*u,0,0,TAU);x.fill();
 for(let i=0;i<n;i++){const px=X+i*w/n,pw=w/n-1.5*u,ph=h-((i*7)%3)*2*u;const g=x.createLinearGradient(px,0,px+pw,0);g.addColorStop(0,'#8a6a48');g.addColorStop(.5,'#6a4c30');g.addColorStop(1,'#3e2a18');x.fillStyle=g;x.beginPath();x.moveTo(px,G);x.lineTo(px,G-ph+3*u);x.lineTo(px+pw/2,G-ph);x.lineTo(px+pw,G-ph+3*u);x.lineTo(px+pw,G);x.fill();x.fillStyle='rgba(0,0,0,.25)';x.fillRect(px+pw*.4,G-ph*.8,1,ph*.5)}
 x.fillStyle='#4a321e';x.fillRect(X,G-h*.75,w,4*u);x.fillRect(X,G-h*.3,w,4*u);x.fillStyle='#e9e2c8';rr(x,X+w*.3,G-h*.62,w*.4,h*.2,2*u);x.fill();x.fillStyle='#b01818';x.font=`${Math.round(h*.09)}px ${HF}`;x.textAlign='center';x.fillText('NO TRESPASSING',X+w/2,G-h*.48,w*.36);x.restore()}
function acUnit(x,o,G,t,u){const X=o.x,w=o.w,h=o.h;x.save();x.fillStyle='rgba(0,0,0,.45)';x.beginPath();x.ellipse(X+w/2,G,w*.6,4*u,0,0,TAU);x.fill();
 let g=x.createLinearGradient(X,0,X+w,0);g.addColorStop(0,'#9aa0aa');g.addColorStop(.5,'#d4d8de');g.addColorStop(1,'#5a606a');x.fillStyle=g;rr(x,X,G-h,w,h,3*u);x.fill();x.fillStyle='rgba(0,0,0,.35)';for(let i=0;i<6;i++)x.fillRect(X+4*u,G-h+6*u+i*(h-14*u)/6,w*.42,1.5*u);
 const cx=X+w*.72,cy=G-h*.5,r=Math.min(w*.22,h*.36);x.fillStyle='#2a2e36';x.beginPath();x.arc(cx,cy,r,0,TAU);x.fill();x.save();x.translate(cx,cy);x.rotate(t*14);x.fillStyle='#8a909a';for(let i=0;i<3;i++){x.rotate(TAU/3);x.beginPath();x.ellipse(r*.45,0,r*.45,r*.16,0,0,TAU);x.fill()}x.restore();x.strokeStyle='#6a707a';x.lineWidth=1.2*u;x.beginPath();x.arc(cx,cy,r,0,TAU);x.stroke();x.restore()}
function pumpkin(x,X,Y,r,t,ph){x.save();x.translate(X,Y);x.fillStyle='rgba(0,0,0,.4)';x.beginPath();x.ellipse(0,r*.9,r*1.1,r*.2,0,0,TAU);x.fill();
 for(const k of[-.55,.55,0]){const g=x.createRadialGradient(k*r-r*.2,-r*.2,1,k*r,0,r*.9);g.addColorStop(0,'#ffb347');g.addColorStop(1,'#b24a00');x.fillStyle=g;x.beginPath();x.ellipse(k*r,0,r*.62,r*.9,0,0,TAU);x.fill()}
 x.fillStyle='#3d5a1a';rr(x,-r*.12,-r*1.15,r*.24,r*.35,r*.08);x.fill();const fl=.75+.25*Math.sin(t*12+ph);x.fillStyle=`rgba(255,${200*fl|0},40,1)`;
 x.beginPath();x.moveTo(-r*.5,-r*.25);x.lineTo(-r*.2,-r*.25);x.lineTo(-r*.35,-r*.5);x.fill();x.beginPath();x.moveTo(r*.5,-r*.25);x.lineTo(r*.2,-r*.25);x.lineTo(r*.35,-r*.5);x.fill();
 x.beginPath();x.moveTo(-r*.55,r*.15);for(let i=0;i<=6;i++)x.lineTo(-r*.55+i*r*.18,r*.15+(i%2?r*.18:0));x.lineTo(r*.5,r*.35);x.quadraticCurveTo(0,r*.6,-r*.5,r*.35);x.fill();
 x.globalCompositeOperation='lighter';glow(x,0,0,r*2.2,'rgba(255,140,30,A)',.25*fl);x.restore()}
function drones(x,o,G,t,u0){const n=o.n,u=u0*1.4;for(let i=0;i<n;i++){const cx=o.x+o.w/2+Math.sin(t*3+i)*3*u,cy=G-o.lo-10*u-i*34*u+Math.sin(t*5+i*1.7)*3*u;x.save();x.translate(cx,cy);
  x.fillStyle='#0d1022';rr(x,-18*u,-7*u,36*u,14*u,6*u);x.fill();x.strokeStyle='rgba(125,180,255,.6)';x.lineWidth=1.2*u;x.stroke();
  x.strokeStyle='#2a3150';x.lineWidth=2*u;x.beginPath();x.moveTo(-18*u,-4*u);x.lineTo(-26*u,-10*u);x.moveTo(18*u,-4*u);x.lineTo(26*u,-10*u);x.stroke();
  x.fillStyle='rgba(200,220,255,.55)';const sp=Math.abs(Math.sin(t*40+i));x.fillRect(-34*u,-12*u,16*u*sp+2*u,2*u);x.fillRect(18*u,-12*u,16*u*sp+2*u,2*u);
  lightBar(x,0,-8*u,22*u,t+i*.3,.8);x.restore()}
 const by=G-o.lo+2*u0,g=x.createLinearGradient(0,by,0,G);g.addColorStop(0,'rgba(200,225,255,.22)');g.addColorStop(1,'rgba(200,225,255,0)');x.fillStyle=g;x.beginPath();x.moveTo(o.x+o.w*.4,by);x.lineTo(o.x+o.w*.6,by);x.lineTo(o.x+o.w*.9,G);x.lineTo(o.x+o.w*.1,G);x.closePath();x.fill()}

/* ---------- bosses (cartoon, no weapons) ---------- */
function wagon(x,X,G,w,h,t,hit,swat){x.save();const on=(t*7|0)%2;
 x.globalCompositeOperation='lighter';const bm=x.createLinearGradient(X+w,0,X+w+w*.9,0);bm.addColorStop(0,'rgba(255,240,190,.32)');bm.addColorStop(1,'rgba(255,240,190,0)');x.fillStyle=bm;x.beginPath();x.moveTo(X+w*.98,G-h*.42);x.lineTo(X+w*1.9,G-h*.8);x.lineTo(X+w*1.9,G+h*.1);x.lineTo(X+w*.98,G-h*.3);x.fill();
 x.fillStyle=on?'rgba(255,40,60,.25)':'rgba(40,110,255,.25)';x.beginPath();x.ellipse(X+w*.5,G+6,w*.8,14,0,0,TAU);x.fill();x.globalCompositeOperation='source-over';
 x.fillStyle='rgba(0,0,0,.55)';x.beginPath();x.ellipse(X+w*.5,G,w*.56,7,0,0,TAU);x.fill();
 if(hit>0)x.translate(Math.sin(t*90)*3,0);
 const box=()=>{x.beginPath();x.moveTo(X,G-h*.18);x.lineTo(X,G-h);x.lineTo(X+w*.66,G-h);x.lineTo(X+w*.7,G-h*.96);x.lineTo(X+w*.8,G-h*.62);x.lineTo(X+w*.97,G-h*.55);x.quadraticCurveTo(X+w,G-h*.35,X+w,G-h*.18);x.closePath()};
 let g=x.createLinearGradient(0,G-h,0,G);if(swat){g.addColorStop(0,'#3a3e46');g.addColorStop(.5,'#16181e');g.addColorStop(1,'#050607')}else{g.addColorStop(0,'#f4f6fb');g.addColorStop(.55,'#c3c9d8');g.addColorStop(1,'#59607a')}x.fillStyle=g;box();x.fill();
 x.save();box();x.clip();if(!swat){x.fillStyle='#14214f';x.fillRect(X,G-h*.5,w,h*.1);x.fillStyle='#2d4bd0';x.fillRect(X,G-h*.4,w,h*.03)}else{x.fillStyle='rgba(255,255,255,.06)';for(let i=0;i<7;i++)x.fillRect(X+i*w*.1,G-h,1.5,h);x.fillStyle='#0a0b0d';for(let i=0;i<12;i++){x.beginPath();x.arc(X+w*.04+i*w*.055,G-h*.9,1.6,0,TAU);x.fill();x.beginPath();x.arc(X+w*.04+i*w*.055,G-h*.3,1.6,0,TAU);x.fill()}}
 x.fillStyle=hit>0?'rgba(255,255,255,.5)':'rgba(0,0,0,0)';x.fillRect(X,G-h,w,h);x.restore();
 x.fillStyle=swat?'#e9e2c8':'#14214f';x.font=`${Math.round(h*.2)}px ${HF}`;x.textAlign='center';x.textBaseline='middle';x.fillText(swat?'S.W.A.T.':'POLICE',X+w*.34,G-h*.7);x.textBaseline='alphabetic';
 if(!swat){x.fillStyle='rgba(20,30,60,.7)';for(let i=0;i<3;i++)rr(x,X+w*(.06+i*.18),G-h*.92,w*.12,h*.12,2),x.fill()}
 g=x.createLinearGradient(X+w*.7,G-h*.95,X+w*.8,G-h*.62);g.addColorStop(0,'rgba(190,215,255,.8)');g.addColorStop(1,'rgba(20,25,50,.9)');x.fillStyle=g;x.beginPath();x.moveTo(X+w*.705,G-h*.92);x.lineTo(X+w*.775,G-h*.64);x.lineTo(X+w*.71,G-h*.64);x.closePath();x.fill();
 x.fillStyle='#fff6c8';rr(x,X+w*.955,G-h*.5,w*.04,h*.1,2);x.fill();x.fillStyle='#1a1a1a';rr(x,X+w*.9,G-h*.3,w*.1,h*.1,2);x.fill();
 for(const k of[.18,.8]){const cx=X+w*k,cy=G-h*.16,rw=h*.19;x.fillStyle='#07070b';x.beginPath();x.arc(cx,cy,rw,0,TAU);x.fill();const rg=x.createRadialGradient(cx-2,cy-2,1,cx,cy,rw*.55);rg.addColorStop(0,'#e8ecf6');rg.addColorStop(1,'#4a5068');x.fillStyle=rg;x.beginPath();x.arc(cx,cy,rw*.55,0,TAU);x.fill();x.save();x.translate(cx,cy);x.rotate(t*12);x.fillStyle='#2a2e3e';for(let i=0;i<5;i++){x.rotate(TAU/5);x.fillRect(-1,0,2,rw*.5)}x.restore()}
 lightBar(x,X+w*.36,G-h*1.03,w*.4,t,1);x.restore()}
function chopper(x,X,Y,s,t,hit,beamX,G){x.save();
 /* spotlight cone onto the street */const sx=X-s*.2,sy=Y+s*.25;x.globalCompositeOperation='lighter';const g=x.createLinearGradient(0,sy,0,G);g.addColorStop(0,'rgba(220,235,255,.05)');g.addColorStop(1,'rgba(220,235,255,.3)');x.fillStyle=g;x.beginPath();x.moveTo(sx-4,sy);x.lineTo(sx+4,sy);x.lineTo(beamX+s*.75,G+8);x.lineTo(beamX-s*.75,G+8);x.closePath();x.fill();
 x.fillStyle='rgba(235,245,255,.35)';x.beginPath();x.ellipse(beamX,G+2,s*.8,s*.12,0,0,TAU);x.fill();x.globalCompositeOperation='source-over';
 x.translate(X,Y);if(hit>0)x.rotate(Math.sin(t*60)*.06);x.rotate(-.08);
 x.fillStyle='#14161c';x.beginPath();x.moveTo(s*.3,-s*.05);x.lineTo(s*1.25,-s*.14);x.lineTo(s*1.3,-s*.3);x.lineTo(s*1.38,-s*.3);x.lineTo(s*1.36,s*.02);x.lineTo(s*.3,s*.12);x.fill();
 let bg=x.createLinearGradient(0,-s*.35,0,s*.35);bg.addColorStop(0,'#3a4256');bg.addColorStop(.5,'#151a26');bg.addColorStop(1,'#07090f');x.fillStyle=bg;x.beginPath();x.ellipse(0,0,s*.55,s*.32,0,0,TAU);x.fill();
 bg=x.createLinearGradient(-s*.5,-s*.25,-s*.1,s*.1);bg.addColorStop(0,'rgba(170,210,255,.85)');bg.addColorStop(1,'rgba(30,50,90,.9)');x.fillStyle=bg;x.beginPath();x.ellipse(-s*.25,-s*.04,s*.27,s*.2,0,Math.PI*.95,Math.PI*2.05);x.fill();
 x.fillStyle='#e9e2c8';x.font=`${Math.round(s*.16)}px ${HF}`;x.textAlign='center';x.fillText('POLICE',s*.16,s*.12);
 x.strokeStyle='#0a0b0f';x.lineWidth=s*.04;x.beginPath();x.moveTo(-s*.35,s*.42);x.lineTo(s*.4,s*.42);x.moveTo(-s*.2,s*.3);x.lineTo(-s*.25,s*.42);x.moveTo(s*.2,s*.3);x.lineTo(s*.25,s*.42);x.stroke();
 x.fillStyle='#0a0b0f';x.fillRect(-s*.04,-s*.42,s*.08,s*.12);const sp=Math.abs(Math.sin(t*50));x.fillStyle='rgba(30,34,44,.55)';x.beginPath();x.ellipse(0,-s*.43,s*(.9+.15*sp),s*.035,0,0,TAU);x.fill();
 const on=(t*6|0)%2;x.fillStyle=on?'#ff2d3c':'#2d7bff';x.beginPath();x.arc(s*1.3,-s*.3,s*.035,0,TAU);x.fill();x.fillStyle='#fff9d8';x.beginPath();x.arc(-s*.2,s*.26,s*.06,0,TAU);x.fill();
 if(hit>0){x.fillStyle='rgba(255,255,255,.4)';x.beginPath();x.ellipse(0,0,s*.55,s*.32,0,0,TAU);x.fill()}x.restore()}
/* ---------- the world: real East Atlanta paint + drawn storefronts ---------- */
const SIGNS=['CORNER STORE','FOOD MART','WINGS','LIQUOR','BEAUTY SUPPLY','CHECKS CASHED','ZONE 6','TIRES','BARBER','FISH','PAWN','CELL PHONES','LEMON PEPPER'];
function shopPiece(L,i){const w=R(132,170),h=R(98,124),[c,x]=cv(w,h+6,SC),lights=[];const wall=L.walls[i%L.walls.length];
 const pat=texPat(x,'paint',wall,.85,.9);x.fillStyle=pat||wall;x.fillRect(0,6,w,h);x.strokeStyle='rgba(0,0,0,.2)';x.lineWidth=.7;for(let y=10,r2=0;y<h+6;y+=4.5,r2++){x.beginPath();x.moveTo(0,y);x.lineTo(w,y);x.stroke();for(let xx=(r2%2)*5.5;xx<w;xx+=11){x.beginPath();x.moveTo(xx,y-4.5);x.lineTo(xx,y);x.stroke()}}
 let g=x.createLinearGradient(0,6,0,h+6);g.addColorStop(0,'rgba(0,0,0,.35)');g.addColorStop(.3,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.45)');x.fillStyle=g;x.fillRect(0,6,w,h);
 g=x.createLinearGradient(w-10,0,w,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.5)');x.fillStyle=g;x.fillRect(w-10,6,10,h);
 x.fillStyle='rgba(0,0,0,.55)';x.fillRect(-2,2,w+4,8);x.fillStyle='rgba(255,255,255,.18)';x.fillRect(-2,2,w+4,1.2);
 if(i%3===0){x.fillStyle='#5c6068';rr(x,w*.62,-6,w*.22,10,1.5);x.fill();x.fillStyle='#2a2d33';x.fillRect(w*.64,-4,w*.18,1.2)}
 const sy=16,sh=20;x.fillStyle='#0b0710';rr(x,w*.08,sy,w*.84,sh,3);x.fill();x.strokeStyle='rgba(255,255,255,.12)';x.lineWidth=1;x.stroke();
 const word=SIGNS[(i*5+L.seed)%SIGNS.length],nc=L.neon[i%L.neon.length];
 const ay=sy+sh+8,stripe=L.awn[i%L.awn.length];for(let s=0;s<8;s++){x.fillStyle=s%2?stripe:'#efe6d6';x.beginPath();x.moveTo(w*.04+s*w*.115,ay);x.lineTo(w*.04+(s+1)*w*.115,ay);x.lineTo(w*.04+(s+1)*w*.115,ay+12);x.quadraticCurveTo(w*.04+(s+.5)*w*.115,ay+17,w*.04+s*w*.115,ay+12);x.closePath();x.fill()}
 g=x.createLinearGradient(0,ay,0,ay+16);g.addColorStop(0,'rgba(255,255,255,.15)');g.addColorStop(1,'rgba(0,0,0,.35)');x.fillStyle=g;x.fillRect(w*.04,ay,w*.92,16);
 const wy=ay+20,wx=w*.07,ww=w*.56,wh=h+6-wy-6;x.fillStyle='#1a1008';x.fillRect(wx-2,wy-2,ww+4,wh+4);
 const lit=L.shopLit;g=x.createLinearGradient(0,wy,0,wy+wh);g.addColorStop(0,lit[0]);g.addColorStop(1,lit[1]);x.fillStyle=g;x.fillRect(wx,wy,ww,wh);
 for(let r=0;r<3;r++){const yy=wy+6+r*(wh-8)/3;x.fillStyle='rgba(60,30,10,.55)';x.fillRect(wx+2,yy+(wh-8)/3-3,ww-4,2);for(let k=0;k<9;k++){x.fillStyle=['#d33','#3a6','#36c','#fc3','#e7e','#fff'][(k+r*2+i)%6];x.globalAlpha=.75;x.fillRect(wx+4+k*(ww-8)/9,yy+((k+r)%2)*2,(ww-8)/9-2,(wh-8)/3-6-((k+r)%2)*2)}x.globalAlpha=1}
 x.fillStyle='rgba(20,12,6,.9)';x.fillRect(wx+ww/2-1,wy,2,wh);x.fillStyle='rgba(255,255,255,.12)';x.beginPath();x.moveTo(wx+ww*.15,wy);x.lineTo(wx+ww*.35,wy);x.lineTo(wx+ww*.05,wy+wh);x.lineTo(wx,wy+wh);x.lineTo(wx,wy+wh*.6);x.fill();
 if(L.bars){x.strokeStyle='rgba(20,20,24,.8)';x.lineWidth=1.4;for(let k=1;k<10;k++){x.beginPath();x.moveTo(wx+k*ww/10,wy);x.lineTo(wx+k*ww/10,wy+wh);x.stroke()}}
 const dx=w*.7,dw=w*.2;x.fillStyle='#120a06';x.fillRect(dx-2,wy-2,dw+4,wh+4);g=x.createLinearGradient(0,wy,0,wy+wh);g.addColorStop(0,lit[0]);g.addColorStop(1,'#2a160a');x.fillStyle=g;x.globalAlpha=.8;x.fillRect(dx,wy,dw,wh);x.globalAlpha=1;x.fillStyle='#c9a227';x.fillRect(dx+3,wy+wh*.5,3,6);
 gradeOn(x,w,h+6,L.grade,L.gradeA);
 x.save();x.globalCompositeOperation='lighter';glow(x,wx+ww/2,wy+wh/2,ww*.75,'rgba(255,200,120,A)',.22);x.restore();
 x.font=`${Math.round(13.5)}px ${HF}`;x.textAlign='center';x.textBaseline='middle';x.shadowColor=nc;x.shadowBlur=10;x.fillStyle='#fff';x.fillText(word,w/2,sy+sh/2+.5,w*.78);x.shadowBlur=4;x.fillStyle=nc;x.globalAlpha=.6;x.fillText(word,w/2,sy+sh/2+.5,w*.78);x.globalAlpha=1;x.shadowBlur=0;
 lights.push({x:wx+ww/2,col:lit[0]},{x:w/2,col:nc});return{c,w,h:h+6,lights}}
function housePiece(L,i){const w=R(108,132),bh=R(62,74),rh=R(30,38),h=bh+rh,[c,x]=cv(w+8,h+4,SC),lights=[];const sid=L.siding[i%L.siding.length];const ox=4;
 const pat=texPat(x,'paint',sid,.75,.7);x.fillStyle=pat||sid;x.fillRect(ox,rh,w,bh);x.fillStyle='rgba(0,0,0,.18)';for(let y=rh+4;y<h;y+=5)x.fillRect(ox,y,w,1);
 let g=x.createLinearGradient(0,rh,0,h);g.addColorStop(0,'rgba(0,0,0,.4)');g.addColorStop(1,'rgba(0,0,0,.25)');x.fillStyle=g;x.fillRect(ox,rh,w,bh);
 g=x.createLinearGradient(0,0,0,rh);g.addColorStop(0,'#3a3440');g.addColorStop(1,'#16121c');x.fillStyle=g;x.beginPath();x.moveTo(0,rh+2);x.lineTo(ox+w/2,0);x.lineTo(w+8,rh+2);x.closePath();x.fill();
 x.save();x.clip();x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=1;for(let y=4;y<rh;y+=4){x.beginPath();x.moveTo(0,y);x.lineTo(w+8,y);x.stroke()}x.restore();x.fillStyle='rgba(255,255,255,.12)';x.beginPath();x.moveTo(0,rh+2);x.lineTo(ox+w/2,0);x.lineTo(ox+w/2,2);x.lineTo(2,rh+2);x.fill();
 /* porch roof + posts + steps */const py=rh+bh*.32;x.fillStyle='#1c1620';x.fillRect(ox-3,py-4,w+6,5);for(const k of[.04,.5,.94]){x.fillStyle='#d9d2c4';x.fillRect(ox+w*k-1.5,py,3,h-py-6)}x.fillStyle='#4a4048';x.fillRect(ox,h-6,w,6);x.fillStyle='#5a5058';x.fillRect(ox+w*.4,h-3,w*.2,3);
 x.fillStyle='rgba(0,0,0,.35)';x.fillRect(ox,py+1,w,6);
 const win=[[.1,.3],[.62,.3]];const tv=(i+L.seed)%3===0;win.forEach(([a,b],k)=>{const wx=ox+w*a,wy=py+10,ww=w*b,wh=bh*.4;x.fillStyle='#120c08';x.fillRect(wx-2,wy-2,ww+4,wh+4);const lt=(k+i)%4!==3;g=x.createLinearGradient(0,wy,0,wy+wh);if(lt&&tv&&k){g.addColorStop(0,'#8ab4ff');g.addColorStop(1,'#2a3a8a')}else if(lt){g.addColorStop(0,'#ffd08a');g.addColorStop(1,'#a8541a')}else{g.addColorStop(0,'#1a1824');g.addColorStop(1,'#0a0a10')}x.fillStyle=g;x.fillRect(wx,wy,ww,wh);x.fillStyle='rgba(20,12,6,.9)';x.fillRect(wx+ww/2-1,wy,2,wh);x.fillRect(wx,wy+wh/2-1,ww,2);if(lt)lights.push({x:wx+ww/2,col:tv&&k?'#8ab4ff':'#ffc070'})});
 const dx=ox+w*.44,dw=w*.13;x.fillStyle='#2a1610';x.fillRect(dx,py+8,dw,h-py-14);x.fillStyle='#c9a227';x.fillRect(dx+dw-4,py+8+(h-py-14)/2,2,3);
 if(L.halloween){x.fillStyle='#ff8a1a';}
 gradeOn(x,w+8,h+4,L.grade,L.gradeA);
 x.save();x.globalCompositeOperation='lighter';glow(x,dx+dw/2,py+4,26,'rgba(255,210,140,A)',.55);x.fillStyle='#fff3c8';x.beginPath();x.arc(dx+dw/2,py+4,1.8,0,TAU);x.fill();x.restore();
 win.forEach(([a,b],k)=>{if((k+i)%4!==3){x.save();x.globalCompositeOperation='lighter';glow(x,ox+w*(a+b/2),py+10+bh*.2,w*.22,tv&&k?'rgba(120,160,255,A)':'rgba(255,190,110,A)',.25);x.restore()}});
 lights.push({x:dx+dw/2,col:'#ffd8a0'});return{c,w:w+8,h:h+4,lights}}
function aptPiece(L,i){const w=R(120,150),h=R(140,172),[c,x]=cv(w+14,h+30,SC),lights=[],ox=0,oy=30;const br=L.brick[i%L.brick.length];
 const pat=texPat(x,'paint',br,.8,.6);x.fillStyle=pat||br;x.fillRect(ox,oy,w,h);x.strokeStyle='rgba(0,0,0,.22)';x.lineWidth=.8;for(let y=oy+4,r=0;y<oy+h;y+=4,r++){x.beginPath();x.moveTo(ox,y);x.lineTo(ox+w,y);x.stroke();for(let xx=(r%2)*5;xx<w;xx+=10){x.beginPath();x.moveTo(ox+xx,y-4);x.lineTo(ox+xx,y);x.stroke()}}
 let g=x.createLinearGradient(0,oy,0,oy+h);g.addColorStop(0,'rgba(0,0,0,.25)');g.addColorStop(1,'rgba(0,0,0,.5)');x.fillStyle=g;x.fillRect(ox,oy,w,h);x.fillStyle='rgba(0,0,0,.55)';x.fillRect(ox-2,oy-4,w+4,6);
 const cols=3,rows=Math.floor((h-30)/32),gw=w/cols;for(let r=0;r<rows;r++)for(let k=0;k<cols;k++){const wx=ox+k*gw+gw*.22,wy=oy+12+r*32,ww=gw*.56,wh=19,s=(r*7+k*3+i*5+L.seed)%9,lt=s<5,cool=s===4||s===2;x.fillStyle='#0c0806';x.fillRect(wx-2,wy-2,ww+4,wh+5);g=x.createLinearGradient(0,wy,0,wy+wh);if(lt){g.addColorStop(0,cool?'#9fc2ff':'#ffd59a');g.addColorStop(1,cool?'#30458a':'#9a4c18')}else{g.addColorStop(0,'#1c1a26');g.addColorStop(1,'#09090e')}x.fillStyle=g;x.fillRect(wx,wy,ww,wh);x.fillStyle='rgba(15,10,6,.85)';x.fillRect(wx+ww/2-.8,wy,1.6,wh);x.fillStyle='rgba(200,200,210,.35)';x.fillRect(wx-2,wy+wh+1,ww+4,2);if(lt&&s%2)x.fillStyle='rgba(0,0,0,.25)',x.fillRect(wx,wy,ww*.3,wh)}
 /* fire escape */const fx=ox+w-26;for(let r=1;r<rows;r++){const y=oy+12+r*32-6;x.fillStyle='#0d0d12';x.fillRect(fx-4,y,30,2.5);x.strokeStyle='#14141a';x.lineWidth=1.2;for(let k=0;k<6;k++){x.beginPath();x.moveTo(fx-4+k*6,y);x.lineTo(fx-4+k*6,y-9);x.stroke()}x.beginPath();x.moveTo(fx-4,y-9);x.lineTo(fx+26,y-9);x.stroke();x.beginPath();x.moveTo(fx+2,y);x.lineTo(fx+18,y+26);x.stroke()}
 const door=ox+w*.36;x.fillStyle='#160c08';x.fillRect(door,oy+h-26,w*.2,26);g=x.createLinearGradient(0,oy+h-24,0,oy+h);g.addColorStop(0,'#ffcf8a');g.addColorStop(1,'#6a3410');x.fillStyle=g;x.fillRect(door+2,oy+h-24,w*.2-4,24);
 if(i%2===0){/* rooftop water tower */const tx=ox+w*.2,tw=26;x.fillStyle='#1a1410';for(const k of[0,tw-3])x.fillRect(tx+k,oy-10,3,10);g=x.createLinearGradient(tx,0,tx+tw,0);g.addColorStop(0,'#6a4a2e');g.addColorStop(.5,'#9a7048');g.addColorStop(1,'#3a2614');x.fillStyle=g;x.fillRect(tx,oy-28,tw,19);x.fillStyle='#2a1a10';x.beginPath();x.moveTo(tx-2,oy-28);x.lineTo(tx+tw/2,oy-30-6);x.lineTo(tx+tw+2,oy-28);x.fill();x.fillStyle='rgba(0,0,0,.3)';for(let k=0;k<3;k++)x.fillRect(tx,oy-24+k*6,tw,1)}
 gradeOn(x,w+14,h+30,L.grade,L.gradeA);
 x.save();x.globalCompositeOperation='lighter';glow(x,door+w*.1,oy+h-14,30,'rgba(255,200,130,A)',.4);x.restore();lights.push({x:door+w*.1,col:'#ffc070'},{x:w*.3,col:'#ffd59a'});return{c,w:w+14,h:h+30,lights}}
function realPiece(L,k){const im=img(A[k]);if(!ok(im))return null;let h=k==='motel'?128:k==='gas'?92:60,w=h*im.naturalWidth/im.naturalHeight;const post=k==='sign'?34:0,[c,x]=cv(w,h+post,SC),lights=[];
 if(post){for(const px of[w*.18,w*.78]){const g=x.createLinearGradient(px,0,px+6,0);g.addColorStop(0,'#5a4a3a');g.addColorStop(1,'#1a120a');x.fillStyle=g;x.fillRect(px,h-4,6,post+4)}}
 x.drawImage(im,0,0,w,h);gradeOn(x,w,h+post,L.realGrade,L.realA,()=>{x.drawImage(im,0,0,w,h);if(post)for(const px of[w*.18,w*.78])x.fillRect(px,h-4,6,post+4)});
 if(k==='gas'){x.save();x.globalCompositeOperation='lighter';glow(x,w*.32,h*.62,w*.3,'rgba(255,230,170,A)',.35);glow(x,w*.8,h*.35,w*.25,'rgba(255,250,220,A)',.25);x.restore();lights.push({x:w*.3,col:'#ffe6a0'},{x:w*.8,col:'#ffffff'})}
 if(k==='sign'){x.save();x.globalCompositeOperation='lighter';glow(x,w*.5,h*.4,w*.5,'rgba(255,240,200,A)',.18);x.restore();lights.push({x:w*.5,col:'#fff0c8'})}
 if(k==='motel'){x.save();x.globalCompositeOperation='lighter';glow(x,w*.55,h*.55,w*.35,'rgba(255,200,120,A)',.2);x.restore();lights.push({x:w*.5,col:'#ffc070'})}
 return{c,w,h:h+post,lights,real:k}}

/* ---------- the 10 spots + haunted 11 ---------- */
const NAMES=['GLENWOOD AVE','THE CORNER STORE','MORELAND AVE','CANDLER RD','BOSS CHASE: MORELAND','FLAT SHOALS RD','THE BP GAS STATION','THE KIRKWOOD STRIP','THE BRIDGE + ROOFTOPS','BOSS CHASE: DOWNTOWN','HAUNTED ZONE 6'];
const BOSSES=['THE PADDY WAGON','GHETTO BIRD + SWAT TRUCK'];
const base={walls:['#b0503a','#c8a070','#5a8a8a','#8a5ab0'],siding:['#e8d8b8','#9ac0c8','#e0a8a0','#c8d8a0'],brick:['#a04a32','#8a5a3a','#6a3a2a'],awn:['#c41d2a','#1d6a3a','#1d3a9a'],neon:['#ff3a6a','#39ff14','#ffd23f','#3ad8ff'],shopLit:['#ffe2a8','#c06a28'],
 lamp:'255,190,110',sky:'night',skyG:'#26306a',skyA:.75,line:'#8a90c8',lineA:.55,grade:'#7a86c8',gradeA:.55,realGrade:'#6a76b8',realA:.72,road:'#3a3a52',roadA:.8,walk:'#8a8aa0',haze:'rgba(120,90,200,A)',
 loot:{bag:5,cash:3,bar:2,dia:1},air:.35,gap:[330,520],build:['shop','house','apt','shop','motel','house']};
const LVS=[null,
 {sky:'dusk',skyG:'#9a6a9a',skyA:.3,skyB:'dusk',line:'#3a2a6a',lineA:.75,grade:'#c09ac8',gradeA:.3,realGrade:'#c8a0c0',realA:.18,road:'#6a5a7a',walk:'#b8a8b8',haze:'rgba(255,150,80,A)',
  build:['shop','house','motel','shop','house','apt','sign'],A:{opp:3,cop:2,bar:2},B:{cop:2,car:3,bar:1,opp:2},sw:'NIGHT FALLS · COP CARS ROLLING'},
 {nt:['#081a2a','#3a8a9a'],build:['shop','shop','apt','shop','shop','house'],bars:1,neon:['#ff3a8a','#3ad8ff','#39ff14'],A:{opp:3,crates:3,cans:2},B:{opp:2,crates:2,cop:3,cans:1},air:.6,sw:'STORE CLOSING · CASH UP HIGH'},
 {sky:'art:paradise',build:['sign','shop','house','motel','apt','shop'],skyG:'#2a2a70',A:{car:3,cones:3,opp:1},B:{car2:2,cones:2,cop:2},sw:'DOUBLE PARKED · DOUBLE JUMP'},
 {sky:'art:ev4l',nt:['#101820','#6a7a88'],rain:1,skyG:'#1c3050',grade:'#6a8ab0',road:'#2a3448',walk:'#6a7a90',build:['shop','motel','apt','shop','house'],A:{cop:2,bar:2,drone:2,cans:1},B:{drone:3,car:2,opp:2},sw:'DRONES OVERHEAD · DUCK'},
 {sky:'dusk',nt:['#200810','#9a3a5a'],boss:1,skyG:'#3a1a3a',grade:'#9a7ab0',build:['sign','shop','apt','motel','shop'],A:{bar:4,cones:2,crates:2},B:{bar:4,cones:3,crates:2},sw:'IT IS GAINING · JUMP THE RAM'},
 {sky:'art:nland',nt:['#0a1410','#5a7a5a'],fog:1,skyG:'#2a1a40',grade:'#8a7ab0',walls:['#6a5a4a'],build:['house','house','house','apt','house'],A:{opp:3,fence:2,cans:1},B:{opp:3,drone:2,fence:2,cop:1},sw:'FOG ROLLS IN · DRONES LOW'},
 {sky:'dusk',skyG:'#c07a6a',skyA:.32,skyB:'night',line:'#4a2a4a',lineA:.75,grade:'#d0a8b0',gradeA:.28,realGrade:'#d8b0b8',realA:.12,road:'#5a4a5a',walk:'#a898a0',haze:'rgba(255,170,90,A)',build:['gas','shop','gas','apt','shop'],A:{barrel:3,car:2,cop:1},B:{pump:2,barrel:2,cop:2,car:1},sw:'PUMPS IN THE WAY · JUMP HIGH'},
 {sky:'art:jdm',nt:['#200a30','#c05aaa'],skyG:'#3a1a5a',grade:'#a07ac8',strings:1,neon:['#ff3a8a','#c03aff','#3ad8ff','#ffd23f'],build:['shop','shop','shop','apt','shop'],A:{opp:2,cop:2,car:1,drone:1},B:{cop:4,opp:2,drone:2},sw:'THE STRIP IS HOT · COPS RUNNING'},
 {sky:'art:sl1',nt:['#050a20','#4a6ab0'],bridge:1,skyG:'#1a2050',build:['apt','apt','shop','apt'],A:{car:3,cones:2,bar:1},B:{pit:3,ac:3,drone:1},sw:'UP ON THE ROOFTOPS · MIND THE GAPS',gap:[360,540]},
 {sky:'dusk',nt:['#100818','#6a3a7a'],boss:2,skyG:'#101a3a',grade:'#7a8ac0',build:['apt','shop','apt','sign','shop'],A:{bar:4,cones:2,crates:2,cans:1},B:{bar:4,cones:3,crates:3},sw:'LIGHTS ON YOU · KEEP MOVING'},
 {sky:'art:ev4l',nt:['#1a0530','#e0702a'],halloween:1,skyG:'#3a1060',skyA:.8,line:'#5a2a7a',grade:'#a070b0',gradeA:.6,realGrade:'#b080a0',realA:.5,road:'#3a2a40',walk:'#7a6a7a',haze:'rgba(255,120,30,A)',neon:['#ff8a1a','#c03aff'],awn:['#ff6a00','#2a0a3a'],shopLit:['#ffb050','#8a2a0a'],
  build:['house','house','shop','house','motel'],A:{pk:3,opp:2,cop:1},B:{pk:3,drone:2,opp:2},sw:'THE DEAD ARE OUT',lamp:'255,140,40'}];
function cfg(n){const L=Object.assign({},base,LVS[n]||LVS[1]);L.seed=n*3;L.n=n;return L}
function pick(m){let s=0;for(const k in m)s+=m[k];let r=Math.random()*s;for(const k in m){r-=m[k];if(r<=0)return k}return Object.keys(m)[0]}
const kitSpeed=n=>n===11?1.6:Math.min(1.6,1+(n-1)*.055+((n===5||n===10)?.1:0));
/* ---------- engine (plugs into the arcade's Classics shell + the level kit) ---------- */
ENG[KEY]=(c,api)=>{let W=360,H=640,u=1,r=34,state,sc,dist,speed,pl,obs,peeps,fx,t=0,nextO,nextP,combo,comboT,eaten,cash,shake,flash,caughtT,lives,inv,lv=1,L=cfg(1),lt=0,sw=0,swK=0,boss=null,scene=null,dirty=true,pieces=[],pool=[],pi=0,lamps=[],rainP=[],cpK=0,cpN=0,inRs=0;
 const FX=()=>{const P=[];return{P,burst(X,Y,cols,n,sp){for(let i=0;i<n;i++){const a=R(0,TAU),v=R(.3,1)*sp;P.push({x:X,y:Y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:0,m:R(.4,.8),c:cols[i%cols.length],r:R(2,4.5)})}if(P.length>260)P.splice(0,P.length-260)},pop(X,Y,txt,c,sz){P.push({x:X,y:Y,vx:0,vy:-70,l:0,m:1,c,txt,sz})},
  step(dt){for(let i=P.length-1;i>=0;i--){const p=P[i];p.l+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(!p.txt)p.vy+=300*dt;if(p.l>p.m)P.splice(i,1)}},
  draw(x){P.forEach(p=>{x.globalAlpha=Math.max(0,1-p.l/p.m);if(p.txt){x.fillStyle=p.c;x.font=`${Math.round(p.sz*u)}px ${HF}`;x.textAlign='center';x.lineWidth=3*u;x.strokeStyle='rgba(0,0,0,.8)';x.strokeText(p.txt,p.x,p.y,W*.9);x.fillText(p.txt,p.x,p.y,W*.9)}else{x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,p.r*u,0,TAU);x.fill()}});x.globalAlpha=1}}};
 const GY=()=>H*.8,GB=()=>GY()-13*u;
 function resize(w,h){W=w;H=h;u=Math.min(w/360,h/640);r=Math.round(38*u);dirty=true}
 const assetsOk=()=>[A.sky,A.dusk,A.line,A.paint,A.road].every(k=>ok(img(k)));
 /* pre-render the level's sky, skyline strip and a pool of building pieces */
 function artSky(n){const h=GY(),im=img('r4/zr-'+n+'.webp');if(!ok(im)){if(!im._zr){im._zr=1;im.addEventListener('load',()=>{dirty=true})}return null}const mir=n!=='nland',hs=h*.66,s=Math.max(W*(mir?.5:1)/im.naturalWidth,hs/im.naturalHeight),iw=im.naturalWidth*s,ih=im.naturalHeight*s,cw=iw*(mir?2:1);const nt=L.nt||['#14143c','#7864aa'],[c,x]=cv(cw,h);x.fillStyle=nt[0];x.fillRect(0,0,cw,h);x.drawImage(im,0,0,iw,ih);if(mir){x.save();x.translate(cw,0);x.scale(-1,1);x.drawImage(im,0,0,iw,ih);x.restore()}const f=x.createLinearGradient(0,ih*.72,0,ih);f.addColorStop(0,'rgba(0,0,0,0)');f.addColorStop(1,nt[0]);x.fillStyle=f;x.fillRect(0,ih*.72-1,cw,ih*.28+2);x.fillStyle=nt[0];x.fillRect(0,ih,cw,h-ih);x.save();x.globalCompositeOperation='multiply';const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,nt[0]);g.addColorStop(1,nt[1]);x.globalAlpha=n==='sl1'?.58:.34;x.fillStyle=g;x.fillRect(0,0,cw,h);x.restore();c.cw=cw;return c}
 /* r768 (Ki 9:10 PM Oct 19: "you need to be using this album cover, Sli'merre 2, on the Zone 6 Runner... use the Sli'merre background"): every spot's sky is the real Sli'merre 2 cover (official pixels, never edited),
 dimmed so play reads; phone = cover-fit, laptop = the whole square contained with a soft blurred fill; each spot keeps its own tint so the settings still change. Built once per level into a cached canvas, not scrolled. */
 function coverSky(dark){const ZB=['zrun-bg-s2.webp','zrun-bg-downtown.webp','zrun-bg-gasstrip.webp','zrun-bg-overpass.webp','zrun-bg-block.webp','zrun-bg-rooftops.webp'],h=GY(),im=img(ZB[((lv||1)-1)%ZB.length]);/* r774: Nudy-free backdrop built from the Sli'merre 2 cover (Ki 9:35 PM) */if(!ok(im)){if(!im._zr){im._zr=1;im.addEventListener('load',()=>{dirty=true})}return null}const [c,x]=cv(W,h),iw0=im.naturalWidth,ih0=im.naturalHeight,nt=L.nt||['#14143c','#7864aa'];x.fillStyle='#07030c';x.fillRect(0,0,W,h);
  if(W/h>1.05*iw0/ih0){let s=Math.max(W/iw0,h/ih0)*1.04;x.save();x.globalAlpha=.5;try{x.filter='blur(14px)'}catch(e){}x.drawImage(im,(W-iw0*s)/2,(h-ih0*s)/2,iw0*s,ih0*s);x.restore();try{x.filter='none'}catch(e){}s=h/ih0;const iw=iw0*s;x.drawImage(im,(W-iw)/2,0,iw,h);const e=x.createLinearGradient(0,0,W,0);e.addColorStop(0,'rgba(7,3,12,.55)');e.addColorStop((W-iw)/2/W,'rgba(7,3,12,0)');e.addColorStop(1-(W-iw)/2/W,'rgba(7,3,12,0)');e.addColorStop(1,'rgba(7,3,12,.55)');x.fillStyle=e;x.fillRect(0,0,W,h)}
  else{const s=Math.max(W/iw0,h/ih0),iw=iw0*s,ih=ih0*s;x.drawImage(im,(W-iw)/2,(h-ih)*.35,iw,ih)}
  x.save();x.globalCompositeOperation='multiply';const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,nt[0]);g.addColorStop(1,nt[1]);x.globalAlpha=L.halloween?.5:.22;x.fillStyle=g;x.fillRect(0,0,W,h);x.restore();
  x.fillStyle=`rgba(5,2,10,${dark?.46:.3})`;x.fillRect(0,0,W,h);const f=x.createLinearGradient(0,h*.55,0,h);f.addColorStop(0,'rgba(5,2,10,0)');f.addColorStop(1,'rgba(5,2,10,.55)');x.fillStyle=f;x.fillRect(0,h*.55,W,h*.45);c.cw=W;c.fixed=1;return c}
 function skyCanvas(kind,col,a){if(kind&&kind.indexOf('art:')===0){const ac=artSky(kind.slice(4));if(ac)return ac;kind='night'}const h=GY(),im=img(kind==='dusk'?A.dusk:A.sky);let iw=W,ih=h,y=0;if(ok(im)){const s=Math.max(W/im.naturalWidth,h/im.naturalHeight)*(kind==='dusk'?1.15:1.35);iw=im.naturalWidth*s;ih=im.naturalHeight*s;y=kind==='dusk'?h-ih:-(ih-h)*(.1+(L.n%5)*.17)}
  const [c,x]=cv(iw*2,h);if(ok(im)){x.drawImage(im,0,y,iw,ih);x.save();x.translate(iw*2,0);x.scale(-1,1);x.drawImage(im,0,y,iw,ih);x.restore()}
  gradeOn(x,iw*2,h,col,a);if(kind!=='dusk'){x.save();x.globalCompositeOperation='multiply';const g=x.createLinearGradient(0,0,0,h);const nt=L.nt||['#14143c','#7864aa'];g.addColorStop(0,nt[0]);g.addColorStop(1,nt[1]);x.globalAlpha=.62;x.fillStyle=g;x.fillRect(0,0,iw*2,h);x.restore();
   x.fillStyle='#fff';for(let i=0;i<70;i++){x.globalAlpha=R(.25,.8);x.fillRect(Math.random()*iw*2,Math.random()*h*.5,R(.6,1.5),R(.6,1.5))}x.globalAlpha=1}else{x.save();x.globalCompositeOperation='multiply';const g2=x.createLinearGradient(0,0,0,h);g2.addColorStop(0,'rgba(60,40,110,1)');g2.addColorStop(.6,'rgba(200,170,210,1)');g2.addColorStop(1,'rgba(255,255,255,1)');x.globalAlpha=.6;x.fillStyle=g2;x.fillRect(0,0,iw*2,h);x.restore()}
  c.cw=iw*2;return c}
 function lineCanvas(){const im=img(A.line);if(!ok(im))return null;const hh=(L.bridge?270:300)*u,ww=hh*im.naturalWidth/im.naturalHeight,[c,x]=cv(ww*2,hh);x.drawImage(im,0,0,ww,hh);x.save();x.translate(ww*2,0);x.scale(-1,1);x.drawImage(im,0,0,ww,hh);x.restore();
  gradeOn(x,ww*2,hh,L.line,L.lineA,()=>{x.drawImage(im,0,0,ww,hh);x.save();x.translate(ww*2,0);x.scale(-1,1);x.drawImage(im,0,0,ww,hh);x.restore()});
  x.save();x.globalCompositeOperation='source-atop';for(let i=0;i<260;i++){const px=Math.random()*ww*2,py=hh*R(.12,.9);x.fillStyle=Math.random()<.7?'rgba(255,214,140,.9)':'rgba(170,210,255,.85)';x.fillRect(px,py,1.3*u,1.6*u)}x.restore();c.cw=ww*2;c.ch=hh;return c}
 function build(){if(!W||!assetsOk())return;const cs=window.NW_ZR_COVER===false?null:coverSky(0);scene={sky:cs||skyCanvas(L.sky,L.skyG,L.skyA),skyB:L.skyB?(cs?coverSky(1):skyCanvas(L.skyB,base.skyG,base.skyA)):null,line:lineCanvas()};
  pool=[];const list=L.build.length?L.build:[];list.forEach((k,i)=>{let p=null;try{p=k==='shop'?shopPiece(L,i):k==='house'?housePiece(L,i):k==='apt'?aptPiece(L,i):realPiece(L,k)}catch(e){p=null}if(p)pool.push(p)});
  pieces=[];pi=0;if(pool.length){let X=-20*u;while(X<W*1.6){const p=pool[pi++%pool.length];pieces.push({p,x:X});X+=p.w*u*SC+R(4,22)*u}}
  lamps=[];for(let X=W*.15;X<W*1.6;X+=R(230,300)*u)lamps.push(X);dirty=false}
 function setLevel(n){lv=n|0||1;L=cfg(lv);cpK=0;cpN=0;if(pl)pl.x=(lv===5||lv===10)?W*.44:W*.34;lt=0;sw=0;swK=0;dirty=true;boss=null;if(L.boss){const w=(L.boss===2?196:182)*u,h=(L.boss===2?120:112)*u;boss={kind:L.boss,w,h,front:-60*u,rest:W*.3,hp:L.boss===2?56:40,max:L.boss===2?56:40,cool:3.5,ph:0,phT:0,hit:0,dead:0,beam:W*.5,spot:0}}
  /* r768 checkpoints (Ki: "why after every time they die, they go to the rooftop?"): a run that ends comes back at the last checkpoint passed in that spot, not the spot's start */
  let C=window.NW_ZR_CP;if(C&&state==='play'&&lv===C.lv+1)C=window.NW_ZR_CP=null;if(C&&C.lv===lv){lt=C.lt;sw=C.sw;swK=sw?1:0;if(sw&&L.bridge)L.roof=1;dist=C.dist;cpK=C.k;cpN=C.i;if(boss&&C.bhp!=null)boss.hp=C.bhp;if(C.sc!=null){sc=C.sc;cash=C.cash;try{api.setScore(sc)}catch(e){}}if(fx&&!inRs)fx.pop(W/2,H*.42,'BACK AT THE CHECKPOINT','#ffe27a',18)}
  if(state==='play'||state==='wait'){obs=obs||[];peeps=peeps||[]}}
 function reset(){state='wait';sc=0;dist=0;speed=280*u;t=0;combo=0;comboT=0;eaten=0;cash=0;shake=0;flash=0;caughtT=0;lives=3;inv=0;fx=FX();obs=[];peeps=[];nextO=W*1.1;nextP=R(150,240)*u;rainP=[];
  pl={x:W*.34,y:GY(),vy:0,on:true,slide:0,chomp:0,f:0};inRs=1;setLevel(lv);inRs=0;spawnPeeps(pl.x+240*u);api.setScore(sc||0)}
 function begin(){state='play'}
 function jump(){if(state!=='play')return;if(pl.on){pl.vy=-860*u;pl.on=false;pl.jumps=1;pl.slide=0;SFX.jump();fx.burst(pl.x,GY(),['#ffcf3a','#d4111b'],6,90)}else if((pl.jumps||1)<2){pl.vy=-760*u;pl.jumps=2;SFX.jump();fx.burst(pl.x,pl.y-r*.4,['#ffcf3a','#ffffff','#d4111b'],12,140);fx.pop(pl.x,pl.y-r*2.4,'DOUBLE JUMP','#ffe27a',13)}}
 function duck(){if(state!=='play')return;if(!pl.on)pl.vy=Math.max(pl.vy,1100*u);if(pl.slide<=0)SFX.slide();pl.slide=.85}
 function input(d){if(d==='u')jump();else if(d==='d')duck()}function release(){}function action(){jump()}function tap(){jump()}
 const DIM={opp:[34,80],cop:[36,92],car:[104,56],car2:[214,56],bar:[60,52],cones:[60,30],crates:[64,50],cans:[48,40],barrel:[54,46],pump:[38,92],fence:[72,58],ac:[60,46],pit:[96,0],pk:[40,36],drone:[72,0]};
 function spawnObs(){const m=sw?(L.B||L.A):L.A;let k=pick(m);if(k==='drone'&&dist<300)k='bar';const d=DIM[k]||[50,50];const o={k,w:d[0]*u,h:d[1]*u,x:W+20*u,ph:R(0,6)};
  if(k==='opp'){o.v=R(60,120)*u;o.hair=(Math.random()*4)|0}else if(k==='cop'){o.v=R(40,90)*u*(lv===8&&sw?1.6:1)}else if(k==='drone'){o.lo=64*u;o.n=3}else if(k==='cones')o.n=3;else if(k==='crates'||k==='cans'||k==='barrel'){const sk=stPick(),sd=ST_DIM[sk];o.k='street';o.s=sk;o.w=sd[0]*u;o.h=sd[1]*u;o.hbs=sd[2]}else if(k==='pit')o.w=R(80,112)*u;
  obs.push(o);const g=L.gap||base.gap;nextO=R(g[0],g[1])*u*(boss?.85:1)+speed*.45+(k==='car2'||k==='pit'?60*u:o.s==='cart'?36*u:0)}
 function spawnPeeps(x0){const G=GY(),air=Math.random()<(L.air||.35)&&dist>300,n=air?3:(Math.random()<.5?4:3),grp={};
  for(let i=0;i<n;i++){const k=i===n-1&&Math.random()<.3?'dia':pick(L.loot||base.loot),ex=(x0||W+40*u)+i*44*u,lift=air?(78+Math.sin(i/(Math.max(1,n-1))*Math.PI)*46)*u:0;
   const p={k,x:ex,y:G-lift,h:40*u,ph:R(0,6),v:0,got:0,grp};if(obs.some(o=>o.k!=='pit'&&Math.abs(o.x-p.x)<o.w+30*u))continue;if(!air&&obs.some(o=>o.k==='pit'&&p.x>o.x-10*u&&p.x<o.x+o.w+10*u))p.y=G-90*u;peeps.push(p)}nextP=R(220,360)*u}
 function hitbox(){const sl=pl.slide>0&&pl.on;const q=r*PSC,top=sl?q*1.1:q*1.95;return{l:pl.x-q*.42,rt:pl.x+q*.45,t:pl.y-top,b:pl.y-q*.12}}
 function hurt(why){if(inv>0||state!=='play'||window.NW_ZRUN_GOD)return false;lives--;inv=1.6;shake=.45;flash=.35;combo=0;SFX.hurt();fx.burst(pl.x,pl.y-r,['#ff2d3c','#2d7bff','#fff'],18,200);fx.pop(pl.x,pl.y-r*3.1,lives>0?(lives===1?'LAST LIFE!':lives+' LIVES LEFT'):'CAUGHT','#ff6a6a',16);if(lives<=0){caught();return true}return true}
 function caught(){state='caught';caughtT=0;shake=.5;flash=.6;SFX.siren();fx.burst(pl.x,pl.y-r,['#ff2d3c','#2d7bff','#fff'],26,240)}
 function bossDmg(n,why,X,Y){if(!boss||boss.dead)return;boss.hp=Math.max(0,boss.hp-n);boss.hit=.3;shake=Math.max(shake,.3);fx.burst(X,Y,['#ffcf3a','#ffffff','#ff6a1a'],16,220);fx.pop(X,Y-20*u,why+' -'+n,'#ffcf3a',15);if(boss.hp<=0){boss.dead=1;SFX.crash();fx.pop(W/2,H*.32,boss.kind===2?'SHUT DOWN!':'WAGON WRECKED!','#39ff14',28);sc+=2500;fx.burst(boss.front-boss.w*.4,GY()-boss.h*.5,['#888','#bbb','#ffcf3a'],40,260)}}
 function update(dt){t+=dt;fx.step(dt);shake=Math.max(0,shake-dt);flash=Math.max(0,flash-dt*2);pl.chomp=Math.max(0,pl.chomp-dt);inv=Math.max(0,inv-dt);
  if(state==='wait'){pl.f+=dt*9;return}
  if(state==='caught'){caughtT+=dt;pl.f+=dt*2;if(caughtT>1.1){state='dead';api.gameOver(score(),'Stacked $'+cash.toLocaleString()+'. ')}return}
  if(state!=='play')return;
  if(window.NW_ZRUN_SW&&!sw)lt=1e4;lt+=dt;const half=((lv===5||lv===10)?75:62)*kitSpeed(lv)/2;if(!sw&&lv!==11&&lt>half){sw=1;SFX.sw();fx.pop(W/2,H*.3,L.sw||'SWITCH-UP','#ffe27a',19);if(L.bridge)L.roof=1}if(lv===11&&!sw&&lt>40){sw=1;fx.pop(W/2,H*.3,L.sw,'#ff9a2e',19)}if(sw)swK=Math.min(1,swK+dt/3);
   {const kt=lt/kitSpeed(lv),du=lv===11?1e9:(lv===5||lv===10)?75:62,marks=lv===11?[30,60,90,120,150,180]:[du*.25,du*.5,du*.75];if(cpN<marks.length&&kt>=marks[cpN]){cpN++;cpK=kt;window.NW_ZR_CP={lv,i:cpN,k:kt,lt,sw,dist,sc,cash,bhp:boss&&!boss.dead?boss.hp:null};fx.pop(W/2,H*.22,'CHECKPOINT','#ffffff',17);fx.burst(pl.x,pl.y-r*2,['#ffffff','#111111','#ffcf3a'],14,160)}}
  speed=(280+11*(lv-1))*u+Math.min(60*u,lt*.9*u);const dx=speed*dt;dist+=dx/u;pl.f+=dt*(9+speed/(60*u));
  pieces.forEach(h=>{h.x-=dx*.5});if(pieces.length&&pieces[0].x+pieces[0].p.w*u*SC<-10*u){pieces.shift()}if(pool.length){let last=pieces[pieces.length-1];while(!last||last.x+last.p.w*u*SC<W*1.4){const p=pool[pi++%pool.length],X=last?last.x+last.p.w*u*SC+R(4,22)*u:0;last={p,x:X};pieces.push(last)}}
  lamps=lamps.map(X=>X-dx);if(lamps.length&&lamps[0]<-40*u)lamps.shift();while(lamps.length<6){lamps.push((lamps.length?lamps[lamps.length-1]:W)+R(230,300)*u)}
  nextO-=dx;nextP-=dx;if(nextO<=0)spawnObs();if(nextP<=0)spawnPeeps();
  obs.forEach(o=>{o.x-=dx+(o.k==='cop'||o.k==='opp'?o.v*dt:0)});peeps.forEach(p=>{p.x-=dx-p.v*dt});
  const G=GY();
  /* bosses */if(boss){boss.hit=Math.max(0,boss.hit-dt);const B=boss;if(B.dead){B.front-=dt*260*u;}else{B.rest=pl.x-r*1.35;if(B.front<B.rest&&B.ph===0)B.front=Math.min(B.rest,B.front+dt*120*u);
    if(B.kind===2){B.beam=W*.5+Math.sin(t*.9)*W*.42;const inL=Math.abs(B.beam-pl.x)<r*1.1;B.spot=inL?B.spot+dt:Math.max(0,B.spot-dt);if(B.spot>.7&&B.ph===0&&B.cool>.6)B.cool=.6}
    B.cool-=dt;if(B.ph===0&&B.cool<=0){B.ph=1;B.phT=0}
    if(B.ph===1){B.phT+=dt;if(B.phT>.55){B.ph=2;B.phT=0;SFX.siren()}}else if(B.ph===2){B.phT+=dt;B.front+=dt*620*u;if(B.front>pl.x+r*.8||B.phT>.5){B.ph=3;B.phT=0}}else if(B.ph===3){B.phT+=dt;B.front-=dt*(B.front>pl.x-r*.4?700:300)*u;if(B.front<=B.rest){B.front=B.rest;B.ph=0;B.cool=R(3.2,5)}}
    if(B.ph===2&&B.front>pl.x-r*.35&&pl.y>G-55*u)hurt('ram');
    for(const o of obs){if(o.crash||o.passedBoss)continue;if(o.k==='bar'&&o.x<B.front-10*u&&o.x+o.w>B.front-60*u){o.crash=1;bossDmg(2,'CRASH',B.front,G-B.h*.5);SFX.crash()}}
    obs=obs.filter(o=>!o.crash)}}
  obs=obs.filter(o=>o.x+o.w>-60*u);peeps=peeps.filter(p=>p.x>-40*u&&!p.got);
  pl.vy+=2700*u*dt;pl.y+=pl.vy*dt;let overPit=null;for(const o of obs)if(o.k==='pit'&&pl.x>o.x+10*u&&pl.x<o.x+o.w-10*u)overPit=o;
  if(pl.y>=G&&!overPit){if(!pl.on)fx.burst(pl.x,G,['#ffcf3a'],5,70);pl.y=G;pl.vy=0;pl.on=true;pl.jumps=0}else if(pl.y>=G&&overPit){pl.on=false;if(pl.y>G+70*u){if(!overPit.fell){overPit.fell=1;if(!hurt('fell')&&window.NW_ZRUN_GOD){} }pl.y=G;pl.vy=-900*u;pl.jumps=1;fx.pop(pl.x,G-r*3,'SPRING BACK!','#ffe27a',14)}}
  pl.slide=Math.max(0,pl.slide-dt);
  comboT=Math.max(0,comboT-dt);if(comboT<=0)combo=0;
  if(lv===4||L.rain){for(let i=0;i<3;i++)rainP.push({x:R(0,W*1.2),y:-10,v:R(700,900)*u});rainP.forEach(p=>{p.y+=p.v*dt;p.x-=p.v*.18*dt});rainP=rainP.filter(p=>p.y<H)}
  const hb=hitbox(),sh=6*u;
  for(const o of obs){if(o.k==='pit')continue;if(o.hbs){if(!o.hitMe)for(const b of o.hbs){const q={l:o.x+o.w*b[0],rt:o.x+o.w*b[1],t:G-o.h*b[2],b:G};if(hb.rt-sh>q.l&&hb.l+sh<q.rt&&hb.b-sh>q.t&&hb.t+sh<q.b){o.hitMe=1;if(hurt(o.k)&&state!=='play')return;break}}continue}let ob;if(o.k==='drone')ob={l:o.x+8*u,rt:o.x+o.w-8*u,t:G-o.lo-200*u,b:G-o.lo};else if(o.k==='car'||o.k==='car2')ob={l:o.x+6*u,rt:o.x+o.w-6*u,t:G-o.h*.92,b:G};else if(o.k==='cop'||o.k==='opp')ob={l:o.x-o.w*.4,rt:o.x+o.w*.4,t:G-o.h*.95,b:G};else ob={l:o.x+3*u,rt:o.x+o.w-3*u,t:G-o.h,b:G};
   if(!o.hitMe&&hb.rt-sh>ob.l&&hb.l+sh<ob.rt&&hb.b-sh>ob.t&&hb.t+sh<ob.b){o.hitMe=1;if(hurt(o.k)&&state!=='play')return}
   if(!o.passed&&o.x+o.w<pl.x-r){o.passed=1;if(!o.hitMe){sc+=25;fx.pop(pl.x,pl.y-r*2.7,'DODGED','#2ee6ff',14)}}}
  const mouthX=pl.x+r*.2,mouthY=pl.y-r*1.2;
  peeps.forEach(p=>{const py=p.y-p.h*.5;if(!p.got&&Math.abs(p.x-mouthX)<r*1.1&&Math.abs(py-mouthY)<r*1.4){p.got=1;eaten++;const val=p.k==='dia'?500:p.k==='bar'?250:p.k==='cash'?150:100;cash+=val;combo=comboT>0?combo+1:1;comboT=.9;const pts=val*Math.min(combo,8)/5|0;sc+=pts;pl.chomp=.3;SFX.gulp(combo);
   fx.burst(p.x,py,[p.k==='dia'?'#7ff6ff':'#ffcf3a','#ffffff','#0b7a2a'],12,170);fx.pop(p.x,py-p.h*.7,'+$'+val,p.k==='dia'?'#bff9ff':'#ffe27a',17);if(boss&&!boss.dead&&p.k==='bag'&&!p.grp.done){p.grp.done=1;bossDmg(1,'MAKE IT RAIN',boss.front-20*u,G-boss.h*.8)}
   if(combo>1){for(let i=fx.P.length-1;i>=0;i--)if(fx.P[i].cb)fx.P.splice(i,1);fx.pop(pl.x+r*.3,pl.y-r*3.2,'COMBO x'+Math.min(combo,8),'#ffcf3a',20);fx.P[fx.P.length-1].cb=1}}});
  api.setScore(score())}
 function score(){return Math.floor(dist/10)+sc}

 function drawSky(x){const G=GY();if(!scene||!scene.sky){const g=x.createLinearGradient(0,0,0,G);g.addColorStop(0,'#0a0820');g.addColorStop(1,'#3a1a4a');x.fillStyle=g;x.fillRect(0,0,W,G);return}
  const tile=(cnv,a)=>{if(!cnv)return;const cw=cnv.cw,off=cnv.fixed?0:(dist*u*.03)%cw,d=DPR();x.globalAlpha=a;for(let X=-off;X<W;X+=cw)x.drawImage(cnv,X,0,cw,G);x.globalAlpha=1};
  tile(scene.sky,1);if(scene.skyB&&swK>0)tile(scene.skyB,swK);
  x.save();x.globalCompositeOperation='lighter';const hz=(L.sky==='dusk'&&swK<1)?L.haze:base.haze;glow(x,W*.72,G*.55,W*.75,hz,.18*(L.sky==='dusk'?1-swK*.6:1));
  if(L.sky!=='dusk'||swK>.5){const mx=W*.8,my=G*.16;glow(x,mx,my,40*u,'rgba(255,245,220,A)',.35);x.fillStyle='rgba(255,248,230,.95)';x.beginPath();x.arc(mx,my,9*u,0,TAU);x.fill()}x.restore()}
 function drawLine(x){const c=scene&&scene.line;if(!c)return;const G=GY(),cw=c.cw,ch=c.ch,y=(L.bridge&&!L.roof?G-ch*.92:L.roof?G-ch*.55:GB()-ch-14*u),off=(dist*u*.12)%cw;for(let X=-off;X<W;X+=cw)x.drawImage(c,X,y,cw,ch);
  x.save();x.globalCompositeOperation='lighter';const g=x.createLinearGradient(0,y+ch*.4,0,y+ch);g.addColorStop(0,'rgba(255,170,90,0)');g.addColorStop(1,L.halloween?'rgba(255,110,30,.22)':'rgba(255,170,110,.14)');x.fillStyle=g;x.fillRect(0,y+ch*.4,W,ch*.6);x.restore()}
 function drawBridge(x){const G=GY(),sp=70*u,off=(dist*u)%sp,ty=G-124*u,by=G-14*u;x.save();
  const beam=(x1,y1,x2,y2,w)=>{const a=Math.atan2(y2-y1,x2-x1),l=Math.hypot(x2-x1,y2-y1);x.save();x.translate(x1,y1);x.rotate(a);const g=x.createLinearGradient(0,-w/2,0,w/2);g.addColorStop(0,'#5a6488');g.addColorStop(.45,'#2a3150');g.addColorStop(1,'#11152a');x.fillStyle=g;x.fillRect(0,-w/2,l,w);x.fillStyle='rgba(0,0,0,.5)';for(let k=6*u;k<l;k+=12*u){x.beginPath();x.arc(k,0,1*u,0,TAU);x.fill()}x.restore()};
  for(let X=-off-sp;X<W+sp;X+=sp){beam(X,by,X+sp/2,ty,7*u);beam(X+sp/2,ty,X+sp,by,7*u);beam(X+sp/2,ty,X+sp/2,by,5*u)}
  beam(-10,ty,W+10,ty,11*u);beam(-10,by,W+10,by,9*u);
  x.globalCompositeOperation='lighter';for(let X=-off-sp;X<W+sp;X+=sp){glow(x,X+sp/2,ty-7*u,18*u,'rgba(255,210,140,A)',.55);x.fillStyle='rgba(255,235,190,1)';x.fillRect(X+sp/2-1.5*u,ty-9*u,3*u,3*u)}x.restore()}
 function drawPieces(x){const B=L.roof?GY()+70*u:GB();if(L.bridge&&!L.roof)return;pieces.forEach(h=>{const p=h.p;if(h.x>W||h.x+p.w*u*SC<0)return;x.drawImage(p.c,h.x,B-p.h*u*SC,p.w*u*SC,p.h*u*SC)})}
 function drawLamp(x,X){const G=GY(),B=GB(),top=B-150*u,col=L.lamp||base.lamp;x.save();
  const g=x.createLinearGradient(X-2*u,0,X+3*u,0);g.addColorStop(0,'#3a3a44');g.addColorStop(1,'#0b0b12');x.fillStyle=g;x.fillRect(X-2*u,top,4.5*u,B-top+6*u);x.fillStyle='#0b0b12';x.fillRect(X-4*u,B,9*u,6*u);
  x.strokeStyle='#1a1a22';x.lineWidth=3*u;x.beginPath();x.moveTo(X,top+4*u);x.quadraticCurveTo(X+4*u,top-8*u,X+22*u,top-6*u);x.stroke();x.fillStyle='#22222a';rr(x,X+16*u,top-9*u,16*u,6*u,2*u);x.fill();
  x.globalCompositeOperation='lighter';const cg=x.createLinearGradient(0,top,0,G+8*u);cg.addColorStop(0,`rgba(${col},.32)`);cg.addColorStop(1,`rgba(${col},0.04)`);x.fillStyle=cg;x.beginPath();x.moveTo(X+18*u,top-4*u);x.lineTo(X+30*u,top-4*u);x.lineTo(X+70*u,G+6*u);x.lineTo(X-20*u,G+6*u);x.closePath();x.fill();
  glow(x,X+24*u,top-3*u,26*u,`rgba(${col},A)`,.8);x.fillStyle=`rgba(${col},1)`;x.fillRect(X+18*u,top-4*u,12*u,2.5*u);x.save();x.translate(X+25*u,G-4*u);x.scale(1,.16);glow(x,0,0,60*u,`rgba(${col},A)`,.3);x.restore();x.restore()}
 function drawGround(x){const G=GY(),B=GB(),off=dist*u;x.save();
  if(L.roof){const p=texPat(x,'road','#9a94a8',.85,.8);x.save();x.translate(-(off%96),0);x.fillStyle=p||'#3a3440';x.fillRect(0,G-2*u,W+100,H-G+2*u);x.restore();let g=x.createLinearGradient(0,G,0,H);g.addColorStop(0,'rgba(0,0,0,.1)');g.addColorStop(1,'rgba(0,0,0,.65)');x.fillStyle=g;x.fillRect(0,G,W,H-G);
   x.fillStyle='#4a3a3a';x.fillRect(0,G-6*u,W,7*u);x.fillStyle='rgba(255,255,255,.16)';x.fillRect(0,G-6*u,W,1.2*u);x.restore();return}
  /* sidewalk */let p=texPat(x,'road',L.walk||base.walk,.9,.6);x.save();x.translate(-(off%72),0);x.fillStyle=p||'#555';x.fillRect(0,B,W+80,G-B+1);x.restore();x.fillStyle='rgba(0,0,0,.28)';for(let X=-(off%(44*u));X<W;X+=44*u)x.fillRect(X,B,1.2*u,G-B);
  let g=x.createLinearGradient(0,B,0,G);g.addColorStop(0,'rgba(0,0,0,.35)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,B,W,G-B);
  /* curb */g=x.createLinearGradient(0,G,0,G+5*u);g.addColorStop(0,'#b8b4c0');g.addColorStop(1,'#4a4652');x.fillStyle=g;x.fillRect(0,G,W,5*u);
  /* street */p=texPat(x,'road',L.road||base.road,.85,.5);x.save();x.translate(-(off%60),0);x.fillStyle=p||'#222';x.fillRect(0,G+5*u,W+70,H-G);x.restore();
  g=x.createLinearGradient(0,G+5*u,0,H);g.addColorStop(0,'rgba(0,0,0,.25)');g.addColorStop(1,'rgba(0,0,0,.55)');x.fillStyle=g;x.fillRect(0,G+5*u,W,H-G);
  const ly=G+(H-G)*.55,doff=off%(64*u);x.fillStyle='rgba(255,207,58,.7)';for(let X=-doff;X<W;X+=64*u)x.fillRect(X,ly,32*u,3*u);
  /* wet-road sheen: reflections of lamps, windows and neon */x.globalCompositeOperation='lighter';const wet=L.rain?1.6:1;
  const refl=(X,col,a,wd)=>{x.save();x.translate(X,G+6*u);x.scale(1,7);const rg=x.createRadialGradient(0,0,0,0,0,wd);rg.addColorStop(0,hexA(col,a));rg.addColorStop(1,hexA(col,0));x.fillStyle=rg;x.fillRect(-wd,0,wd*2,wd);x.restore()};
  lamps.forEach(X=>refl(X+24*u,'rgb('+(L.lamp||base.lamp)+')',.2*wet,10*u));
  pieces.forEach(h=>{if(h.x>W||h.x+h.p.w*u*SC<0)return;h.p.lights.forEach(l=>refl(h.x+l.x*u*SC,l.col,.12*wet,7*u))});x.restore()}
 function hexA(h,a){if(h.startsWith('rgb(')){return h.replace('rgb(','rgba(').replace(')',','+a+')')}if(h[0]!=='#')return h;const n=parseInt(h.slice(1),16);return`rgba(${n>>16&255},${n>>8&255},${n&255},${a})`}
 function drawPit(x,o){const G=GY();x.save();const g=x.createLinearGradient(0,G-6*u,0,H);g.addColorStop(0,'#05030a');g.addColorStop(1,'#000');x.fillStyle=g;x.fillRect(o.x,G-6*u,o.w,H-G+6*u);
  for(let i=0;i<8;i++){x.fillStyle=i%3?'rgba(255,200,120,.7)':'rgba(140,190,255,.6)';x.fillRect(o.x+((i*37)%(o.w/u|0))*u,H-((i*23)%40+8)*u,2*u,2*u)}
  for(const e of[o.x,o.x+o.w-8*u]){const eg=x.createLinearGradient(e,0,e+8*u,0);eg.addColorStop(0,'#5a4a4a');eg.addColorStop(1,'#2a1e1e');x.fillStyle=eg;x.fillRect(e,G-6*u,8*u,H-G+6*u)}x.restore()}
 function drawObs(x,o,tt){const G=GY();if(o.k==='car')car(x,o,G,tt,u);else if(o.k==='car2'){car(x,{x:o.x,w:o.w*.49,h:o.h},G,tt,u);car(x,{x:o.x+o.w*.51,w:o.w*.49,h:o.h},G,tt+.3,u)}else if(o.k==='bar')barricade(x,o,G,tt,u);else if(o.k==='cones')cones(x,o,G,tt,u);else if(o.k==='street')street(x,o,G,tt,u);else if(o.k==='crates')crates(x,{x:o.x,w:o.w,n:2,cols:2},G,tt,u);else if(o.k==='cans')cans(x,o,G,tt,u);else if(o.k==='barrel')barrel(x,o,G,tt,u);else if(o.k==='pump')pump(x,o,G,tt,u);else if(o.k==='fence')fence(x,o,G,tt,u);else if(o.k==='ac')acUnit(x,o,G,tt,u);
  else if(o.k==='pk')pumpkin(x,o.x+o.w/2,G-o.h*.45,o.h*.5,tt,o.ph);else if(o.k==='drone')drones(x,o,G,tt,u);else if(o.k==='opp'){if(!o.pp)o.pp={flip:true,ph:o.ph,c:['#151515','#2a2a33','#5a1a1a','#1d2a4a'][o.hair%4],hair:o.hair};(window.NWPerson||person)(x,o.x,G,o.h,o.pp,tt)}else if(o.k==='cop')cop(x,o.x,G,o.h,tt,o.ph,0)}
 function drawMonster(x,tt){const sl=pl.slide>0&&pl.on,air=!pl.on,ch=pl.chomp>0?Math.sin(pl.chomp/.3*Math.PI):0;
  if(inv>0&&((tt*14|0)%2))x.globalAlpha=.45;x.save();x.translate(pl.x,pl.y);x.fillStyle='rgba(0,0,0,.45)';x.beginPath();x.ellipse(0,0,r*PSC*.9,r*PSC*.16,0,0,TAU);x.fill();
  const bob=pl.on&&!sl?Math.abs(Math.sin(pl.f*.9))*r*.08:0;x.translate(0,-bob);if(state==='caught')x.rotate(Math.sin(tt*30)*.08);else if(air)x.rotate(Math.max(-.2,Math.min(.2,pl.vy/4000)));
  monster(x,r*PSC,tt,pl.f*.9,{mo:Math.max(ch,state==='wait'?.25+.2*Math.sin(tt*4):0),sl,air});x.restore();x.globalAlpha=1}
 function drawBoss(x,tt){const B=boss,G=GY();if(!B)return;if(B.kind===2){const cx=W*.62+Math.sin(tt*.6)*W*.12,cy=H*.17+Math.sin(tt*1.3)*8*u;chopper(x,cx,cy,64*u,tt,B.hit,B.beam,G)}
  const X=B.front-B.w;if(B.front>-10*u){x.save();if(B.dead){x.translate(B.front-B.w/2,G);x.rotate(-.06);x.translate(-(B.front-B.w/2),-G)}wagon(x,X,G,B.w,B.h,tt,B.hit,B.kind===2);x.restore()}
  if(B.ph===1&&!B.dead&&(tt*8|0)%2){x.save();x.font=`${Math.round(30*u)}px ${HF}`;x.textAlign='center';x.fillStyle='#ffcf3a';x.lineWidth=4*u;x.strokeStyle='#000';x.strokeText('!',Math.max(16*u,B.front-20*u),G-B.h-14*u);x.fillText('!',Math.max(16*u,B.front-20*u),G-B.h-14*u);x.restore()}
  if(B.dead){x.save();for(let i=0;i<5;i++){const sx=B.front-B.w*.2+i*6*u,sy=G-B.h-((tt*40+i*20)%60)*u;x.fillStyle=`rgba(120,120,130,${.35-i*.05})`;x.beginPath();x.arc(sx,sy,(10+i*3)*u,0,TAU);x.fill()}x.restore()}}
 function bossBar(x){const B=boss;if(!B)return;const bw=W*.62,X=(W-bw)/2,Y=48*u,k=B.hp/B.max;x.save();x.font=`${11*u}px ${HF}`;x.textAlign='center';x.textBaseline='bottom';x.lineWidth=3*u;x.strokeStyle='#000';const nm=BOSSES[B.kind-1]+(B.dead?' · BROKEN':' · '+B.hp+' HP');x.strokeText(nm,W/2,Y-3*u,W*.8);x.fillStyle='#fff';x.fillText(nm,W/2,Y-3*u,W*.8);
  x.fillStyle='rgba(0,0,0,.75)';rr(x,X-2*u,Y-2*u,bw+4*u,12*u,6*u);x.fill();const g=x.createLinearGradient(X,0,X+bw,0);g.addColorStop(0,'#ff2a2a');g.addColorStop(.5,'#ff8a1a');g.addColorStop(1,'#ffd23f');x.fillStyle=g;if(k>0){rr(x,X,Y,Math.max(8*u,bw*k),8*u,4*u);x.fill()}x.fillStyle='rgba(255,255,255,.3)';x.fillRect(X+3*u,Y+1*u,Math.max(0,bw*k-6*u),2*u);
  x.textBaseline='top';x.font=`${9*u}px ${HF}`;x.fillStyle='rgba(255,255,255,.8)';x.fillText('JUMP THE BARRICADES SO IT CRASHES · GRAB CASH BAGS',W/2,Y+12*u,W*.9);x.restore()}
 function weather(x,tt){const G=GY();if(L.rain||lv===4){x.save();x.strokeStyle='rgba(180,210,255,.35)';x.lineWidth=1.1*u;x.beginPath();rainP.forEach(p=>{x.moveTo(p.x,p.y);x.lineTo(p.x-3*u,p.y+14*u)});x.stroke();x.restore()}
  if(L.fog){x.save();const k=.5+swK*.5;for(let i=0;i<3;i++){const fy=G-30*u+i*26*u,fxp=((tt*(14+i*6)*u+i*W*.4)%(W*1.6))-W*.3,g=x.createRadialGradient(fxp,fy,4,fxp,fy,W*.6);g.addColorStop(0,`rgba(190,180,230,${.22*k})`);g.addColorStop(1,'rgba(190,180,230,0)');x.fillStyle=g;x.fillRect(fxp-W*.6,fy-W*.3,W*1.2,W*.6)}x.restore()}
  if(L.strings){x.save();const off=(dist*u*.5)%(80*u),y0=GB()-128*u;x.strokeStyle='rgba(20,10,30,.8)';x.lineWidth=1*u;for(let X=-off-80*u;X<W+80*u;X+=80*u){x.beginPath();x.moveTo(X,y0);x.quadraticCurveTo(X+40*u,y0+18*u,X+80*u,y0);x.stroke();for(let i=1;i<8;i++){const bx=X+i*10*u,by=y0+Math.sin(i/8*Math.PI)*12.5*u;const cl=['255,90,170','255,214,90','90,220,255','190,90,255'][(((i+(X/u|0))%4)+4)%4];x.globalCompositeOperation='lighter';glow(x,bx,by,7*u,`rgba(${cl},A)`,.6);x.fillStyle=`rgba(${cl},1)`;x.fillRect(bx-1*u,by-1*u,2*u,2*u);x.globalCompositeOperation='source-over'}}x.restore()}}
 function draw(x,tt){if(dirty)build();x.save();if(shake>0)x.translate(R(-6,6)*shake,R(-6,6)*shake);const G=GY();
  drawSky(x);drawLine(x);if(L.bridge&&!L.roof)drawBridge(x);drawPieces(x);
  drawGround(x);if(!L.roof)lamps.forEach(X=>drawLamp(x,X));
  obs.forEach(o=>{if(o.k==='pit')drawPit(x,o)});
  if(lv===11){for(let i=0;i<4;i++){const X=((i*140*u-dist*u)%(560*u)+560*u)%(560*u)-40*u;pumpkin(x,X,GB()+2*u,9*u,tt,i)}}
  peeps.forEach(p=>loot(x,p,tt));
  obs.forEach(o=>{if(o.k!=='pit')drawObs(x,o,tt)});
  if(boss)drawBoss(x,tt);
  else if(state!=='wait'){/* the police chasing him from behind */const gap=state==='caught'?Math.max(0,1-caughtT*1.5):1;for(const[k,dxk,ph]of[[0,1.9,0],[1,3.0,1.7]]){const cx=pl.x-r*dxk*gap-(k?0:Math.sin(tt*2)*r*.15);cop(x,cx,G,96*u,tt*1.25,ph,1)}x.save();x.globalCompositeOperation='lighter';const lx=pl.x-r*4.6*gap,on=(tt*7|0)%2;glow(x,lx,G-60*u,90*u,on?'rgba(255,40,60,A)':'rgba(40,110,255,A)',.4);x.restore()}
  drawMonster(x,tt);weather(x,tt);fx.draw(x);
  if(state==='caught'){const on=(tt*8|0)%2;x.fillStyle=on?'rgba(255,40,60,.22)':'rgba(40,110,255,.22)';x.fillRect(0,0,W,H);x.font=`${Math.round(58*u)}px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.shadowColor=on?'#ff2d3c':'#2d7bff';x.shadowBlur=24*u;x.fillText('CAUGHT',W/2,H*.38);x.shadowBlur=0;x.textBaseline='alphabetic'}
  /* HUD */const hg=x.createLinearGradient(0,0,0,36*u);hg.addColorStop(0,'rgba(0,0,0,.6)');hg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=hg;x.fillRect(0,0,W,36*u);x.font=`${Math.round(15*u)}px ${HF}`;x.textAlign='left';x.lineWidth=3*u;x.strokeStyle='rgba(0,0,0,.7)';x.strokeText('$'+cash.toLocaleString(),12*u,23*u);x.fillStyle='#ffe27a';x.fillText('$'+cash.toLocaleString(),12*u,23*u);
  for(let i=0;i<3;i++){const hx=W/2-22*u+i*22*u,hy=18*u,on=i<lives;x.save();x.translate(hx,hy);x.scale(u,u);const UPH=window.NWUP&&NWUP.get('heart');if(UPH){/* iconup (Ki 7:22 AM Oct 20): real glossy heart sprite, same spot/size; lost lives stay faded */x.globalAlpha=on?1:.22;x.drawImage(UPH,-8.5,-8.6,17,15.2);x.globalAlpha=1;x.restore();continue}x.fillStyle=on?'#ff2d55':'rgba(255,255,255,.18)';x.beginPath();x.moveTo(0,6);x.bezierCurveTo(-11,-2,-6,-11,0,-5);x.bezierCurveTo(6,-11,11,-2,0,6);x.fill();if(on){x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.arc(-3.5,-4,1.6,0,TAU);x.fill()}x.restore()}
  x.textAlign='right';x.strokeText(combo>1?'COMBO x'+Math.min(combo,8):Math.floor(dist/10)+' M',W-12*u,23*u);x.fillStyle=combo>1?'#ffcf3a':'#ff8a8a';x.fillText(combo>1?'COMBO x'+Math.min(combo,8):Math.floor(dist/10)+' M',W-12*u,23*u);
  if(boss)bossBar(x);
  if(state==='wait'){x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,0,W,H)}
  if(flash>0){x.fillStyle=`rgba(255,255,255,${flash*.6})`;x.fillRect(0,0,W,H)}x.restore()}
 const Gm={resize,reset,begin,input,release,action,tap,update,draw,score,setLevel,cpK:()=>cpK,running:()=>state==='play',
  lvName:n=>NAMES[(n|0)-1]||'',bossName:n=>n===5?BOSSES[0]:n===10?BOSSES[1]:'',
  state:()=>({kind:KEY,cash,state,lives,lv,spot:NAMES[lv-1],sw,roof:!!L.roof,spd:Math.round(speed),dist:Math.floor(dist),sc,eaten,combo,y:Math.round(pl.y),on:pl.on,slide:pl.slide>0,
   bossHP:boss?boss.hp:undefined,bossMax:boss?boss.max:undefined,obs:obs.map(o=>({k:o.k,x:Math.round(o.x-pl.x),w:Math.round(o.w)})),peeps:peeps.map(p=>Math.round(p.x-pl.x))})};
 if(c&&c.key===KEY)ZRUN.g=Gm;return Gm};
const CFG={key:KEY,lsKey:'nw-best-'+KEY,era:'slimerre-2',title:'Zone 6 Runner',font:FONT,acc:'#ffcf3a',bg:'#0b0410',padAction:true,endTitle:'Zone 6 Runner',again:'RUN IT BACK',tapGuard:450,/* f805: its own title + RUN IT BACK on the game over, no Sli'merre 2 logo / Slide wording */
 stick:{ball:'#d4111b',hi:'#ff8a8a',deep:'#4a0004',rim:'#ffcf3a',plate:'#12061e'},
 tag:'Stack the bags. Dodge the police.',
 how:[['','He runs on his own. Run into cash bags, banded cash, gold bars and diamonds to stack your cash. Grab them fast for a COMBO.'],['','JUMP over opps, cops, cop cars, barricades and gaps: hit JUMP, tap the screen or push the stick up. Tap again in the air to DOUBLE JUMP. Pull the stick down to duck under police drones.'],['','You get 3 lives a run. Every spot switches it up halfway. Bosses at 5 and 10: jump the barricades so the wagon crashes into them, and grab cash bags to break it.']],
 onclose:()=>{const b=+(localStorage.getItem('nw-best-'+KEY)||0);document.querySelectorAll('.gtile[data-game="runner"],.wgame[data-game="runner"]').forEach(l=>{if(!b)return;let s=l.querySelector('.best');if(!s){s=document.createElement('span');s.className='best';l.appendChild(s)}s.textContent='BEST '+b})}};
function openRun(){Classics.open(KEY,CFG);const b=document.querySelector('#cl-pad button.c');if(b){b.innerHTML='JUMP';b.setAttribute('aria-label','Jump');b.style.font="20px "+HF;b.style.letterSpacing='.04em'}}
/* the Zone 6 Runner tile + world buttons open this game */
window.NWC=Object.assign(window.NWC||{},{runner:openRun,[KEY]:openRun});
const D='Stack the bags. Dodge the police.';
try{if(window.NWGAMES&&NWGAMES.runner)NWGAMES.runner.d=D}catch(e){}
function ensure(){document.querySelectorAll('[data-game="runner"] small').forEach(s=>{if(s.textContent!==D)s.textContent=D});
 /* r768: the Zone 6 Runner card uses the Sli'merre 2 cover (Ki 9:10 PM Oct 19) */
 document.querySelectorAll('.gtile[data-game="runner"],.wgame[data-game="runner"]').forEach(t=>{if((t.getAttribute('style')||'').indexOf('slimerre-2')>=0)return;const bg="#050505 url(img/cover-slimerre-2.webp) center 30%/cover no-repeat";t.dataset.tcbg=bg;t.style.setProperty('background',bg,'important');const b=t.querySelector('.tc-badge');if(b)b.src='img/thumb-slimerre-2.webp'})}
/* r768: fresh copies of the games whose pop text changed to BOSSED UP! */
try{window.NGV=Object.assign(window.NGV||{},{ev4l:'r768',flap:'rp2',pdive:'rp2',sslide:'si1',jdm:'r768',catch:'si1',rshoot:'rp2'})}catch(e){}
/* r768: no site slime drips on or around the game screen (Ki: "I still see slime on this side") */
try{const st=document.createElement('style');st.textContent='.cl-end .cl-ttlw{font-family:'+FONT.replace(/'/g,'"')+';font-size:clamp(24px,7.4vw,32px);line-height:1;letter-spacing:.04em;text-transform:uppercase;color:#fff;margin:0 auto 6px;text-shadow:0 2px 0 rgba(0,0,0,.7),0 0 14px #ffcf3a,0 0 26px rgba(255,207,58,.55)}#cl-ov .k761,#cl-ov .d716,#cl-ov .k765,.cl-ov .k761,.cl-ov .d716,#cl-msg .k761,#cl-msg .d716{display:none!important}';document.head.appendChild(st)}catch(e){}
let tq=0;new MutationObserver(()=>{if(!tq)tq=requestAnimationFrame(()=>{tq=0;ensure()})}).observe(document.getElementById('app')||document.body,{childList:true,subtree:true});
ensure();
const ZRUN=window.NW_ZRUN={cfg:CFG,g:null,open:openRun,art:monster};
if(window.NWLevelKit&&NWLevelKit.apply)try{NWLevelKit.apply()}catch(e){}
})();
