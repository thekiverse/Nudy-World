/* NUDY WORLD: EA MONSTER RUN (Oct 16 2026). Ki's idea (voice note 3:24 PM): "the EA monster running, and instead of collecting coins
he eating the people... he dodging the police." Nudy's EA Monster (green slime, red bandana, glowing eyes, big jaw) runs East Atlanta / Zone 6
at night. People and police are detailed cartoon characters from nw-people.js (round 4; no guns, no gore). All canvas, Web Audio synth only. Websites by Ki. */
(()=>{
if(!window.Classics||!Classics._eng)return;
const ENG=Classics._eng,rr=Classics.util.rr,FONT="Creepster,'Permanent Marker',Impact,sans-serif",HF="Anton,Impact,sans-serif",TAU=Math.PI*2,R=(a,b)=>a+Math.random()*(b-a),KEY='earun';
/* sound: tiny synth, respects the arcade sound toggle */
let AC=null,QUIET=false;const sndOn=()=>{try{return localStorage.getItem('cl-snd')!=='0'}catch(e){return true}};
function ac(){try{if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)()}if(AC.state==='suspended')AC.resume()}catch(e){}return AC}
function tone(f,d,ty,v,f2,dl){if(QUIET||!sndOn())return;const c=ac();if(!c)return;try{const t=c.currentTime+(dl||0),o=c.createOscillator(),g=c.createGain();o.type=ty||'square';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v||.05,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d+.02)}catch(e){}}
function noise(d,v,fq,dl){if(QUIET||!sndOn())return;const c=ac();if(!c)return;try{const t=c.currentTime+(dl||0),n=Math.floor(c.sampleRate*d),b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);const s=c.createBufferSource();s.buffer=b;const fl=c.createBiquadFilter();fl.type='lowpass';fl.frequency.value=fq||900;const g=c.createGain();g.gain.value=v||.12;s.connect(fl);fl.connect(g);g.connect(c.destination);s.start(t)}catch(e){}}
const SFX={jump:()=>tone(300,.16,'square',.035,640),slide:()=>noise(.22,.1,700),
 gulp:n=>{tone(140,.18,'sawtooth',.05,55);noise(.09,.14,500);tone(420+Math.min(n,8)*80,.09,'triangle',.05,null,.08)},
 siren:()=>{for(let i=0;i<6;i++)tone(i%2?620:880,.17,'square',.03,null,i*.17);noise(.4,.16,350)}};
/* KV-505 (Ki 8:08 PM Oct 17: "why can't it be the real EA Monster... I want the real monster"): the monster is now the REAL EA Monster cut out of the album cover (img/ea-mon-pop.webp, no redraw), on running slime legs. The drawn cartoon below is only a fallback while the picture loads. */
const MIMG=new Image();MIMG.decoding='async';MIMG.src='img/ea-mon-body.webp?v=1';
function realMon(x,r,t,ph,o){const mo=o.mo||0,sl=o.sl,air=o.air;x.save();
 /* Ki 10:15 PM Oct 17: no legs, he slides on just the body */
 const H=r*2.45,Wd=H*MIMG.naturalWidth/MIMG.naturalHeight;x.translate(0,sl?-r*.42:-r*.66);
 if(sl)x.scale(1.2,.62);else{x.rotate(.06+(air?-.08:Math.sin(t*2.2)*.012));x.scale(1+mo*.1,1-mo*.12)}
 x.drawImage(MIMG,-Wd*.5,-H*.78,Wd,H);
 /* living slime drips off the chin */x.fillStyle='#39d80c';for(let i=0;i<3;i++){const dx=-r*.4+i*r*.38,dl=r*(.12+.12*Math.sin(t*3+i*2.1));x.beginPath();x.moveTo(dx-r*.06,H*.2);x.quadraticCurveTo(dx-r*.06,H*.22+dl,dx,H*.24+dl);x.quadraticCurveTo(dx+r*.06,H*.22+dl,dx+r*.06,H*.2);x.fill()}
 x.restore()}
/* ---------- the EA Monster: Nudy's green slime monster in the red bandana, side-on, running ---------- */
function monster(x,r,t,ph,o){o=o||{};if(MIMG.complete&&MIMG.naturalWidth&&!o.cartoon)return realMon(x,r,t,ph,o);const mo=o.mo||0,sl=o.sl,air=o.air;
 x.save();
 /* legs: stubby slime legs, run cycle */
 const legs=(front)=>{const s=front?0:Math.PI,a=ph+s,hx=front?r*.22:-r*.18,fx=hx+(air?(front?r*.3:-r*.25):Math.sin(a)*r*.48),fy=air?-r*.12:-Math.max(0,Math.cos(a))*r*.3;
  x.strokeStyle='#042a00';x.lineWidth=r*.42;x.lineCap='round';x.beginPath();x.moveTo(hx,-r*.62);x.quadraticCurveTo((hx+fx)/2+r*.1,(-r*.62+fy)/2,fx,fy-r*.12);x.stroke();
  x.strokeStyle=front?'#1fae05':'#0d6e00';x.lineWidth=r*.32;x.lineCap='round';x.beginPath();x.moveTo(hx,-r*.62);x.quadraticCurveTo((hx+fx)/2+r*.1,(-r*.62+fy)/2,fx,fy-r*.12);x.stroke();
  x.fillStyle='#042a00';x.beginPath();x.ellipse(fx+r*.08,fy-r*.06,r*.28,r*.16,0,0,TAU);x.fill();x.fillStyle=front?'#2bc40a':'#0f7a00';x.beginPath();x.ellipse(fx+r*.08,fy-r*.07,r*.24,r*.12,0,0,TAU);x.fill();x.strokeStyle='#e8ffd8';x.lineWidth=r*.04;for(let k=0;k<3;k++){x.beginPath();x.moveTo(fx+r*(.2+k*.04),fy-r*.12+k*r*.04);x.lineTo(fx+r*(.34+k*.03),fy-r*.1+k*r*.05);x.stroke()}};
 
 x.translate(0,sl?-r*.4:-r*.8);if(sl)x.scale(1.18,.7);x.rotate(sl?.05:.1);
 /* arms */const arm=(front)=>{const sw=air?-.7:Math.sin(ph+(front?Math.PI:0))*.75,ax=front?r*.28:-r*.05,ay=front?r*.5:r*.4;x.save();x.translate(ax,ay);x.rotate(sw*.55-.15);
  const pth=()=>{x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(r*.42,r*.18,r*.5,r*.5)};x.lineCap='round';x.strokeStyle='#042a00';x.lineWidth=r*.2;pth();x.stroke();x.strokeStyle=front?'#3ad414':'#118200';x.lineWidth=r*.13;pth();x.stroke();
  x.strokeStyle='#f2ffe0';x.lineWidth=r*.05;for(let k=-1;k<=1;k++){x.beginPath();x.moveTo(r*.5,r*.52);x.lineTo(r*.62+k*r*.02,r*.6+k*r*.09);x.stroke()}x.restore()};
 arm(false);
 /* horns */x.fillStyle='#032400';x.beginPath();x.moveTo(-r*.55,-r*.6);x.quadraticCurveTo(-r*.95,-r*1.1,-r*.62,-r*1.38);x.quadraticCurveTo(-r*.6,-r*.98,-r*.18,-r*.8);x.moveTo(r*.45,-r*.66);x.quadraticCurveTo(r*.72,-r*1.2,r*.42,-r*1.42);x.quadraticCurveTo(r*.44,-r*1.0,r*.12,-r*.84);x.fill();x.strokeStyle='rgba(176,107,255,.7)';x.lineWidth=r*.04;x.beginPath();x.moveTo(-r*.7,-r*1.05);x.quadraticCurveTo(-r*.72,-r*1.25,-r*.62,-r*1.36);x.moveTo(r*.58,-r*1.1);x.quadraticCurveTo(r*.56,-r*1.3,r*.43,-r*1.4);x.stroke();
 /* goo body */const gb=x.createRadialGradient(-r*.25,-r*.45,r*.08,0,0,r*1.15);gb.addColorStop(0,'#e4ffb8');gb.addColorStop(.35,'#6cf02a');gb.addColorStop(.8,'#17a000');gb.addColorStop(1,'#063d00');
 x.fillStyle=gb;x.shadowColor='#39ff14';x.shadowBlur=r*.5;x.beginPath();
 for(let i=0;i<=40;i++){const a=i/40*TAU;let k=.92+.05*Math.sin(a*5+t*5);const s=Math.sin(a);if(s>.25)k+=.14*Math.max(0,Math.sin(a*9+t*2.5))*s;const px=Math.cos(a)*r*k*1.05,py=s*r*k*.95;i?x.lineTo(px,py):x.moveTo(px,py)}
 x.closePath();x.fill();x.shadowBlur=0;
 /* purple rim light + slime spots (Slimeball purple) */x.save();x.clip();x.strokeStyle='rgba(176,107,255,.85)';x.lineWidth=r*.12;x.beginPath();x.arc(r*.06,0,r*1.0,Math.PI*.62,Math.PI*1.42);x.stroke();
 x.fillStyle='rgba(120,40,200,.45)';for(const[sx,sy,sr]of[[-r*.55,r*.12,.12],[-r*.3,-r*.62,.08],[-r*.72,-r*.25,.07]]){x.beginPath();x.arc(sx,sy,r*sr,0,TAU);x.fill()}x.restore();
 /* drips */x.fillStyle='#17a000';for(let i=0;i<3;i++){const dx=-r*.45+i*r*.32,dl=r*(.16+.12*Math.sin(t*3+i*2.1));x.beginPath();x.moveTo(dx-r*.07,r*.8);x.quadraticCurveTo(dx-r*.07,r*.84+dl,dx,r*.88+dl);x.quadraticCurveTo(dx+r*.07,r*.84+dl,dx+r*.07,r*.8);x.fill()}
 x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.ellipse(-r*.36,-r*.5,r*.2,r*.1,-.6,0,TAU);x.fill();x.beginPath();x.arc(-r*.12,-r*.68,r*.05,0,TAU);x.fill();
 /* glowing eyes, looking ahead */for(const ex of[r*.12,r*.56]){x.save();x.shadowColor='#ff2020';x.shadowBlur=r*.45;x.fillStyle='#fff7a0';x.beginPath();x.ellipse(ex,-r*.32,r*.18,r*.16,0,0,TAU);x.fill();x.restore();
  x.strokeStyle='#032400';x.lineWidth=r*.05;x.beginPath();x.ellipse(ex,-r*.32,r*.18,r*.16,0,0,TAU);x.stroke();x.fillStyle='#d40000';x.beginPath();x.ellipse(ex+r*.06,-r*.31,r*.055,r*.12,0,0,TAU);x.fill();
  x.strokeStyle='#032400';x.lineWidth=r*.09;x.lineCap='round';x.beginPath();x.moveTo(ex-r*.2,-r*.5);x.lineTo(ex+r*.18,-r*.44);x.stroke()}
 /* big jaw: opens wide on every chomp */const m=Math.max(.18,mo),jx=r*.34,jy=r*.06,jw=r*.5,jh=r*.08+r*.42*m;
 x.fillStyle='#1a0000';x.beginPath();x.ellipse(jx,jy+jh*.35,jw,jh*.75,0,0,TAU);x.fill();x.fillStyle='#ff4060';x.beginPath();x.ellipse(jx,jy+jh*.8,jw*.5,jh*.22,0,0,TAU);x.fill();
 x.fillStyle='#fff';for(let i=0;i<7;i++){const tx=jx-jw*.85+i*jw*.27;x.beginPath();x.moveTo(tx,jy-jh*.38);x.lineTo(tx+r*.08,jy-jh*.38);x.lineTo(tx+r*.04,jy-jh*.38+r*.13);x.fill();
  x.beginPath();x.moveTo(tx+r*.02,jy+jh*1.05);x.lineTo(tx+r*.1,jy+jh*1.05);x.lineTo(tx+r*.06,jy+jh*1.05-r*.11);x.fill()}
 /* red bandana + tails flying behind */x.fillStyle='#d10f1d';x.beginPath();x.moveTo(-r*.9,r*.34);x.quadraticCurveTo(0,r*.56,r*.9,r*.34);x.lineTo(r*.84,r*.6);x.quadraticCurveTo(0,r*.8,-r*.84,r*.6);x.closePath();x.fill();
 x.beginPath();x.moveTo(-r*.76,r*.42);x.lineTo(-r*1.22,r*.22+Math.sin(t*12)*r*.08);x.lineTo(-r*1.1,r*.52);x.closePath();x.moveTo(-r*.76,r*.5);x.lineTo(-r*1.16,r*.76+Math.sin(t*12+1)*r*.08);x.lineTo(-r*.92,r*.7);x.closePath();x.fill();
 x.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<7;i++){const px=-r*.62+i*r*.2,py=r*(.5+.07*Math.cos(i*1.3));x.beginPath();x.ellipse(px,py,r*.045,r*.025,i,0,TAU);x.fill()}
 arm(true);
 x.restore();
 }
/* ---------- people (silhouettes, no faces) ---------- */
const HOOD=['#ff2d55','#ffcf3a','#2ee6ff','#b06bff','#ff9f45','#f2f2f2','#39ff14'];
const SKIN=['#5a3825','#7a4a2c','#8d5a3b','#a8704a','#c68c5e','#3e2618','#e0ac85'],PANTS=['#1d2a4a','#2b2b33','#3b4a6b','#5a4632','#1a1a1a'],SHOE=['#f4f4f4','#ff2d55','#111','#ffcf3a','#2ee6ff'];
function person(x,X,Y,h,p,t){/* KV-505 (Ki: "why the people look like this... no detail"): shaded clothes, real hands, sneakers, hair, scared faces */
 const s=h/60,run=Math.sin(t*12+p.ph),run2=Math.cos(t*12+p.ph);if(p.sk===undefined){p.sk=SKIN[(Math.random()*SKIN.length)|0];p.pa=PANTS[(Math.random()*PANTS.length)|0];p.sh=SHOE[(Math.random()*SHOE.length)|0];p.top=Math.random()<.6?'hood':'tee'}
 x.save();x.translate(X,Y);if(p.flip)x.scale(-1,1);x.scale(s,s);x.lineCap='round';x.lineJoin='round';
 x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(0,0,14,3,0,0,TAU);x.fill();
 const legP=(k)=>{const a=k*run,kx=a*7,fx=a*10,fy=-Math.max(0,-k*run2)*4;x.strokeStyle='rgba(0,0,0,.55)';x.lineWidth=7.4;x.beginPath();x.moveTo(k*1.5,-27);x.lineTo(kx+k,-14);x.lineTo(fx,-3+fy);x.stroke();x.strokeStyle=p.pa;x.lineWidth=6;x.beginPath();x.moveTo(k*1.5,-27);x.lineTo(kx+k,-14);x.lineTo(fx,-3+fy);x.stroke();
  x.strokeStyle='rgba(255,255,255,.14)';x.lineWidth=1.2;x.beginPath();x.moveTo(k*1.5+1.5,-26);x.lineTo(kx+k+1.5,-14);x.stroke();
  x.fillStyle='#111';rr(x,fx-4,-4+fy,10,4.4,2);x.fill();x.fillStyle=p.sh;rr(x,fx-4,-4.6+fy,10,3.2,1.6);x.fill();x.fillStyle='#fff';x.fillRect(fx-4,-1.6+fy,10,1.4)};
 legP(-1);
 const armP=(k)=>{const a=-k*run,ex=a*6,hx=a*9+3;x.strokeStyle='rgba(0,0,0,.5)';x.lineWidth=5.6;x.beginPath();x.moveTo(k*4,-45);x.lineTo(ex+k*2,-36);x.lineTo(hx,-30);x.stroke();x.strokeStyle=p.top==='tee'?p.sk:p.c;x.lineWidth=4.4;x.beginPath();x.moveTo(k*4,-45);x.lineTo(ex+k*2,-36);x.lineTo(hx,-30);x.stroke();
  if(p.top==='tee'){x.strokeStyle=p.c;x.lineWidth=5;x.beginPath();x.moveTo(k*4,-45);x.lineTo(k*4+(ex+k*2-k*4)*.35,-41.5);x.stroke()}x.fillStyle=p.sk;x.beginPath();x.arc(hx,-30,2.4,0,TAU);x.fill()};
 armP(-1);
 /* torso: hoodie or tee with shading, pocket, strings */const tg=x.createLinearGradient(-9,0,9,0);tg.addColorStop(0,p.c);tg.addColorStop(1,'rgba(0,0,0,.0)');x.fillStyle=p.c;rr(x,-9,-49,18,24,6);x.fill();x.fillStyle='rgba(0,0,0,.28)';rr(x,1,-49,8,24,5);x.fill();x.fillStyle='rgba(255,255,255,.18)';rr(x,-8,-48,5,20,3);x.fill();
 x.fillStyle=p.pa;rr(x,-9,-29,18,5,2);x.fill();x.fillStyle='#3a2a12';x.fillRect(-9,-29.5,18,1.4);
 if(p.top==='hood'){x.fillStyle='rgba(0,0,0,.22)';rr(x,-6,-36,12,6,2);x.fill();x.strokeStyle='#f4f4f4';x.lineWidth=.9;x.beginPath();x.moveTo(-2,-47);x.lineTo(-2.5,-41);x.moveTo(2,-47);x.lineTo(2.5,-41);x.stroke()}
 else{x.fillStyle='rgba(255,255,255,.75)';x.font='bold 6px Anton,Impact,sans-serif';x.textAlign='center';x.fillText(['ATL','404','Z6','EA'][p.hair%4],0,-37)}
 /* neck + head */x.fillStyle=p.sk;x.fillRect(-2.2,-51,4.4,4);const hg=x.createRadialGradient(-2,-56,1,0,-53,8.5);hg.addColorStop(0,'rgba(255,255,255,.25)');hg.addColorStop(1,'rgba(0,0,0,.15)');
 x.beginPath();x.ellipse(0,-55,6.4,7.4,0,0,TAU);x.fillStyle=p.sk;x.fill();x.fillStyle=hg;x.fill();x.fillStyle=p.sk;x.beginPath();x.ellipse(-6.2,-55,1.5,2.2,0,0,TAU);x.fill();
 /* scared face, looking back at the monster */x.fillStyle='#fff';x.beginPath();x.ellipse(-2.6,-56,1.7,2,0,0,TAU);x.ellipse(2.4,-56,1.7,2,0,0,TAU);x.fill();x.fillStyle='#120a06';x.beginPath();x.arc(-3.2,-55.6,.95,0,TAU);x.arc(1.8,-55.6,.95,0,TAU);x.fill();
 x.strokeStyle='rgba(30,15,8,.9)';x.lineWidth=.9;x.beginPath();x.moveTo(-4.2,-59);x.lineTo(-1.4,-58.4);x.moveTo(1,-58.4);x.lineTo(3.8,-59);x.stroke();x.fillStyle='#3a0d0d';x.beginPath();x.ellipse(-.4,-51.6,1.5,1.9,0,0,TAU);x.fill();
 /* hair */const hc='#120a06';x.fillStyle=hc;x.strokeStyle=hc;
 if(p.hair===1){x.beginPath();x.arc(0,-59.5,8.2,Math.PI*.95,Math.PI*2.05);x.fill();x.beginPath();x.arc(-5.5,-57,4,0,TAU);x.arc(5.5,-57,4,0,TAU);x.fill()}
 else if(p.hair===2){x.beginPath();x.arc(0,-57,6.8,Math.PI,0);x.fill();x.lineWidth=2.2;for(let k=-3;k<=3;k++){x.beginPath();x.moveTo(k*1.9,-61);x.quadraticCurveTo(k*2.8+run*2,-52,k*2.6+run*3,-44);x.stroke()}}
 else if(p.hair===3){x.fillStyle=p.c;x.beginPath();x.arc(0,-57.5,7,Math.PI,0);x.fill();x.fillRect(-12,-58.2,9,2.4);x.fillStyle='rgba(255,255,255,.3)';x.fillRect(-1,-64,2,2)}
 else if(p.hair===4){x.beginPath();x.arc(0,-57.5,6.8,Math.PI*1.05,Math.PI*1.95);x.lineTo(5,-58);x.lineTo(-5,-58);x.fill();for(let k=-2;k<=2;k++){x.beginPath();x.moveTo(k*2.6,-61);x.lineTo(k*2.6,-63.4);x.lineWidth=1.4;x.stroke()}}
 else{x.beginPath();x.arc(0,-57,6.8,Math.PI*1.02,Math.PI*1.98);x.lineTo(4,-58.6);x.lineTo(-4,-58.6);x.fill()}
 legP(1);armP(1);
 x.restore()}
/* round 4: the shared detailed crowd lives in nw-people.js; this old drawing stays as the fallback */const NWP=window.NWPerson&&window.NWPerson._v2?window.NWPerson:person;window.NWPerson=NWP;
/* ---------- police ---------- */
function cop(x,X,Y,h,t,ph){const s=h/62,run=Math.sin(t*11+ph);x.save();x.translate(X,Y);x.scale(-s,s);
 x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(0,0,14,3,0,0,TAU);x.fill();x.strokeStyle='#05070f';x.lineCap='round';x.lineWidth=6.5;
 x.beginPath();x.moveTo(-2,-26);x.lineTo(-2+run*8,-13);x.lineTo(-3+run*10,0);x.moveTo(2,-26);x.lineTo(2-run*8,-13);x.lineTo(3-run*10,0);x.stroke();
 x.lineWidth=5;x.beginPath();x.moveTo(6,-44);x.lineTo(16,-38);x.moveTo(-6,-44);x.lineTo(-10-run*4,-30);x.stroke();
 x.fillStyle='#0b1230';rr(x,-10,-49,20,25,5);x.fill();x.fillStyle='#05070f';x.beginPath();x.arc(0,-55,7.5,0,TAU);x.fill();
 x.fillStyle='#16224f';x.fillRect(-9,-64,18,5);x.fillRect(-11,-60,22,2.6);x.fillStyle='#ffd23f';x.fillRect(-2,-63,4,3);x.fillRect(3,-44,3.5,4);
 const b=(t*6|0)%2;x.fillStyle=b?'#ff2d3c':'#2d7bff';x.beginPath();x.arc(-6,-44,2,0,TAU);x.fill();
 x.strokeStyle='rgba(125,180,255,.7)';x.lineWidth=1.4;rr(x,-10,-49,20,25,5);x.stroke();x.restore()}
/* round 4 (Ki 4:43 AM "Better police on monster run"): the same detailed officer as Zone 6 Lick (nw-people.js): navy uniform, badge, cap, duty belt, radio,
a flashlight swept at the monster with a real beam on the street. Empty hands otherwise, no guns. Hitbox unchanged (o.w, o.h). */
function copNW(x,o,G,t){const L=NWCop(x,o.x,G,o.h,{t,ph:o.ph,flip:1,light:1,walk:t*11+o.ph,run:1});if(!L)return;const u=o.h/84,sw=Math.sin(t*2.2+o.ph)*.08,len=150*u,a=Math.PI+.16+sw,ex=L.x+Math.cos(a)*len,ey=L.y+Math.sin(a)*len,hw=34*u;
 x.save();x.globalCompositeOperation='lighter';const g=x.createLinearGradient(L.x,L.y,ex,ey);g.addColorStop(0,'rgba(255,250,225,.55)');g.addColorStop(.6,'rgba(255,240,200,.14)');g.addColorStop(1,'rgba(255,240,200,0)');x.fillStyle=g;x.beginPath();x.moveTo(L.x,L.y-1.5*u);x.lineTo(ex,Math.min(G,ey-hw*.4));x.lineTo(ex,Math.min(G+4*u,ey+hw));x.lineTo(L.x,L.y+1.5*u);x.closePath();x.fill();
 const pg=x.createRadialGradient(ex+30*u,G,0,ex+30*u,G,60*u);pg.addColorStop(0,'rgba(255,245,210,.32)');pg.addColorStop(1,'rgba(255,245,210,0)');x.fillStyle=pg;x.beginPath();x.ellipse(ex+30*u,G+2*u,60*u,9*u,0,0,Math.PI*2);x.fill();x.restore()}
function lightBar(x,X,Y,w,t,a){const on=(t*7|0)%2;for(const[cx,col,lit]of[[X-w*.25,'255,40,60',on],[X+w*.25,'40,120,255',!on]]){if(lit){const g=x.createRadialGradient(cx,Y,0,cx,Y,w*1.1);g.addColorStop(0,`rgba(${col},${.55*a})`);g.addColorStop(1,`rgba(${col},0)`);x.fillStyle=g;x.fillRect(cx-w*1.1,Y-w*1.1,w*2.2,w*2.2)}x.fillStyle=`rgba(${col},${lit?1:.35})`;rr(x,cx-w*.22,Y-w*.05,w*.44,w*.12,w*.04);x.fill()}}
function car(x,o,G,t,u){const w=o.w,h=o.h,X=o.x,Y=G;x.save();
 x.fillStyle='rgba(0,0,0,.45)';x.beginPath();x.ellipse(X+w/2,Y,w*.55,5*u,0,0,TAU);x.fill();
 x.fillStyle='#0d1022';x.beginPath();x.moveTo(X,Y-h*.2);x.lineTo(X+w*.04,Y-h*.62);x.lineTo(X+w*.26,Y-h*.66);x.lineTo(X+w*.38,Y-h);x.lineTo(X+w*.78,Y-h);x.lineTo(X+w*.9,Y-h*.64);x.lineTo(X+w,Y-h*.56);x.lineTo(X+w,Y-h*.2);x.closePath();x.fill();
 x.fillStyle='#e9ecf6';x.fillRect(X+w*.05,Y-h*.56,w*.9,h*.18);x.fillStyle='#1b2a66';x.fillRect(X+w*.05,Y-h*.47,w*.9,h*.05);
 x.fillStyle='#1b2a66';x.font=`${Math.round(h*.15)}px ${HF}`;x.textAlign='center';x.textBaseline='middle';x.fillText('POLICE',X+w*.5,Y-h*.3);x.textBaseline='alphabetic';
 x.fillStyle='rgba(160,200,255,.35)';x.beginPath();x.moveTo(X+w*.41,Y-h*.93);x.lineTo(X+w*.56,Y-h*.93);x.lineTo(X+w*.56,Y-h*.68);x.lineTo(X+w*.31,Y-h*.68);x.closePath();x.fill();x.beginPath();x.moveTo(X+w*.6,Y-h*.93);x.lineTo(X+w*.76,Y-h*.93);x.lineTo(X+w*.85,Y-h*.68);x.lineTo(X+w*.6,Y-h*.68);x.closePath();x.fill();
 x.fillStyle='#ffe9a8';x.fillRect(X+w*.005,Y-h*.5,w*.03,h*.12);x.fillStyle='#ff2d3c';x.fillRect(X+w*.965,Y-h*.5,w*.03,h*.12);
 for(const k of[.22,.8]){x.fillStyle='#05050a';x.beginPath();x.arc(X+w*k,Y-h*.18,h*.2,0,TAU);x.fill();x.fillStyle='#8a90a6';x.beginPath();x.arc(X+w*k,Y-h*.18,h*.09,0,TAU);x.fill()}
 lightBar(x,X+w*.58,Y-h*1.04,w*.42,t,1);x.restore()}
function barricade(x,o,G,t,u){const X=o.x,w=o.w,h=o.h;x.save();
 x.fillStyle='#0b0b14';x.fillRect(X+w*.08,G-h,w*.06,h);x.fillRect(X+w*.86,G-h,w*.06,h);
 for(let k=0;k<2;k++){const yy=G-h+k*h*.36;x.save();x.beginPath();x.rect(X,yy,w,h*.24);x.clip();x.fillStyle='#f4f4f4';x.fillRect(X,yy,w,h*.24);x.fillStyle='#ff6a1a';for(let s=-1;s<8;s++){x.beginPath();x.moveTo(X+s*w/6,yy+h*.24);x.lineTo(X+s*w/6+w/12,yy+h*.24);x.lineTo(X+s*w/6+w/12+h*.24,yy);x.lineTo(X+s*w/6+h*.24,yy);x.fill()}x.restore()}
 const on=(t*5|0)%2;x.fillStyle=on?'#ffb21f':'#7a4a00';x.beginPath();x.arc(X+w*.11,G-h-4*u,4*u,0,TAU);x.fill();if(on){const g=x.createRadialGradient(X+w*.11,G-h-4*u,0,X+w*.11,G-h-4*u,22*u);g.addColorStop(0,'rgba(255,178,31,.5)');g.addColorStop(1,'rgba(255,178,31,0)');x.fillStyle=g;x.fillRect(X+w*.11-22*u,G-h-26*u,44*u,44*u)}
 x.restore()}
function drones(x,o,G,t,u0){const n=o.n,u=u0*1.4;for(let i=0;i<n;i++){const cx=o.x+o.w/2+Math.sin(t*3+i)*3*u,cy=G-o.lo-10*u-i*34*u+Math.sin(t*5+i*1.7)*3*u;x.save();x.translate(cx,cy);
  x.fillStyle='#0d1022';rr(x,-18*u,-7*u,36*u,14*u,6*u);x.fill();x.strokeStyle='rgba(125,180,255,.6)';x.lineWidth=1.2*u;x.stroke();
  x.strokeStyle='#2a3150';x.lineWidth=2*u;x.beginPath();x.moveTo(-18*u,-4*u);x.lineTo(-26*u,-10*u);x.moveTo(18*u,-4*u);x.lineTo(26*u,-10*u);x.stroke();
  x.fillStyle='rgba(200,220,255,.55)';const sp=Math.abs(Math.sin(t*40+i));x.fillRect(-34*u,-12*u,16*u*sp+2*u,2*u);x.fillRect(18*u,-12*u,16*u*sp+2*u,2*u);
  lightBar(x,0,-8*u,22*u,t+i*.3,.8);x.restore()}
 const by=G-o.lo+2*u0,g=x.createLinearGradient(0,by,0,G);g.addColorStop(0,'rgba(200,225,255,.22)');g.addColorStop(1,'rgba(200,225,255,0)');x.fillStyle=g;x.beginPath();x.moveTo(o.x+o.w*.4,by);x.lineTo(o.x+o.w*.6,by);x.lineTo(o.x+o.w*.9,G);x.lineTo(o.x+o.w*.1,G);x.closePath();x.fill()}
/* ---------- engine (plugs into the arcade's Classics shell) ---------- */
/* ---------- round 4 storefronts (Ki 3:47 AM "More detailed"): brick from the real site photo img/fl-brick.webp, cornice, neon sign with real lettering,
striped awning, lit display window with shelves, door, AC unit, drainpipe; shotgun houses with siding, gable shingles, porch, posts, rail, lit windows.
Each building is drawn once into an offscreen canvas (cached), so the scroll stays at 60 fps. ---------- */
const BRICK=new Image();BRICK.src='img/fl-brick.webp';
const SHOPS=[['CORNER STORE','#ff3b5c','#d10f1d','#f4f4f4','store'],['WINGS','#ffcf3a','#d14a0f','#ffd98a','wings'],['BEAUTY SUPPLY','#ff7ad9','#7a1d6e','#ffd1f1','beauty'],['PAWN','#5ad1ff','#123d7a','#f4f4f4','pawn'],['CHECK CASHING','#7cff3a','#1d5a12','#e8ffd9','cash'],['LAUNDROMAT','#7ad9ff','#0f4a6e','#e0f6ff','laund'],['EAST ATL','#b06bff','#3a1466','#efe0ff','store'],['ZONE 6','#39ff14','#14520a','#e2ffd4','store']];
const HOUSEC=['#3e5a52','#4a4a66','#6b5a3a','#5a2a34','#3a4a5e','#5e5a4e'];
const SCACHE=new Map();
function shopArt(s,u,HF){const isStore=s.k%3!==2,dpr=Math.min(2,window.devicePixelRatio||1),fok=!document.fonts||document.fonts.check('12px Anton')?1:0,bok=BRICK.complete&&BRICK.naturalWidth?1:0;
 const key=s.k+'|'+Math.round(s.w)+'|'+Math.round(s.h)+'|'+u.toFixed(3)+'|'+fok+bok+dpr;let e=SCACHE.get(s.k);if(e&&e.key===key)return e;
 const w=s.w,h=s.h,pad=14*u,roof=isStore?10*u:34*u,cw=w+pad*2,ch=h+roof+pad;const cv=document.createElement('canvas');cv.width=Math.ceil(cw*dpr);cv.height=Math.ceil(ch*dpr);const x=cv.getContext('2d');x.scale(dpr,dpr);x.translate(pad,roof);
 const rect=(X,Y,W,H,f)=>{x.fillStyle=f;x.fillRect(X,Y,W,H)};const R=(n)=>{const v=Math.sin((s.k*13.7+n)*91.3)*4317.1;return v-Math.floor(v)};
 const win=(X,Y,W,H,lit,warm,kind)=>{rect(X-1.4*u,Y-1.4*u,W+2.8*u,H+2.8*u,'#d9cfc0');rect(X-1.4*u,Y+H+.4*u,W+2.8*u,2*u,'#8a8070');/* frame + sill */
  if(lit){const g=x.createLinearGradient(0,Y,0,Y+H);g.addColorStop(0,warm?'#ffd98a':'#c9b6ff');g.addColorStop(1,warm?'#e08a3a':'#6a4ad1');x.fillStyle=g;x.fillRect(X,Y,W,H)}else rect(X,Y,W,H,'#0d0a14');
  if(kind==='blinds'){x.fillStyle=lit?'rgba(120,70,30,.45)':'rgba(255,255,255,.06)';for(let yy=Y+1.2*u;yy<Y+H*.55;yy+=2.2*u)x.fillRect(X,yy,W,1*u)}
  else if(kind==='curtain'){x.fillStyle=lit?'rgba(170,40,60,.75)':'rgba(80,20,40,.6)';x.beginPath();x.moveTo(X,Y);x.lineTo(X+W*.32,Y);x.quadraticCurveTo(X+W*.12,Y+H*.5,X+W*.22,Y+H);x.lineTo(X,Y+H);x.fill();x.beginPath();x.moveTo(X+W,Y);x.lineTo(X+W*.68,Y);x.quadraticCurveTo(X+W*.88,Y+H*.5,X+W*.78,Y+H);x.lineTo(X+W,Y+H);x.fill()}
  rect(X+W/2-.6*u,Y,1.2*u,H,'#cfc4b4');rect(X,Y+H/2-.6*u,W,1.2*u,'#cfc4b4');x.fillStyle='rgba(255,255,255,.12)';x.beginPath();x.moveTo(X,Y);x.lineTo(X+W*.4,Y);x.lineTo(X,Y+H*.6);x.fill()};
 if(isStore){const S=SHOPS[(s.k-Math.floor((s.k+1)/3))%SHOPS.length],[txt,neon,awA,awB,kind]=S;
  /* brick wall */if(bok){const pc=document.createElement('canvas'),bs=.42*u;pc.width=Math.max(8,Math.round(249*bs*dpr));pc.height=Math.max(4,Math.round(100*bs*dpr));pc.getContext('2d').drawImage(BRICK,0,0,pc.width,pc.height);const pat=x.createPattern(pc,'repeat');x.save();x.scale(1/dpr,1/dpr);x.fillStyle=pat;x.fillRect(0,0,w*dpr,h*dpr);x.restore()}
  else{rect(0,0,w,h,'#6a3a2a');x.fillStyle='rgba(0,0,0,.35)';for(let yy=0,r=0;yy<h;yy+=5*u,r++){x.fillRect(0,yy,w,.8*u);for(let xx=(r%2)*6*u;xx<w;xx+=12*u)x.fillRect(xx,yy,.8*u,5*u)}}
  rect(0,0,w,h,'rgba(20,6,30,.52)');/* night grade */const sideG=x.createLinearGradient(0,0,w,0);sideG.addColorStop(0,'rgba(0,0,0,.35)');sideG.addColorStop(.25,'rgba(0,0,0,0)');sideG.addColorStop(1,'rgba(0,0,0,.25)');x.fillStyle=sideG;x.fillRect(0,0,w,h);
  /* cornice + dentils + slime rim */rect(-3*u,-6*u,w+6*u,6*u,'#8d8478');rect(-3*u,-6*u,w+6*u,1.6*u,'#b8afa2');rect(-3*u,-.8*u,w+6*u,.8*u,'#4a443c');for(let xx=1*u;xx<w;xx+=4*u)rect(xx,0,2*u,1.8*u,'#6e665c');rect(-3*u,-6.4*u,w+6*u,1.2*u,'rgba(124,255,58,.35)');
  const upper=h>92*u;let sy=6*u;
  if(upper){/* second floor windows */const n=Math.max(2,Math.round(w/(34*u))),ww=Math.min(18*u,w/n*.5);for(let i=0;i<n;i++){const X=w*(i+.5)/n-ww/2;win(X,6*u,ww,16*u,R(i)>.35,R(i+9)>.4,'blinds')}sy=30*u}
  /* sign board */const sh=15*u,sx=w*.07,sw=w*.86;x.fillStyle='#0b0812';x.fillRect(sx,sy,sw,sh);x.strokeStyle='#3a3344';x.lineWidth=1.2*u;x.strokeRect(sx,sy,sw,sh);
  for(let xx=sx+3*u;xx<sx+sw-1*u;xx+=5*u){x.fillStyle=neon;x.globalAlpha=.55;x.beginPath();x.arc(xx,sy+1.6*u,.6*u,0,Math.PI*2);x.arc(xx,sy+sh-1.6*u,.6*u,0,Math.PI*2);x.fill();x.globalAlpha=1}
  let fs=11*u;x.font=`${fs}px ${HF}`;while(x.measureText(txt).width>sw*.88&&fs>6*u){fs-=.5*u;x.font=`${fs}px ${HF}`}x.textAlign='center';x.textBaseline='middle';x.shadowColor=neon;x.shadowBlur=9*u;x.fillStyle=neon;x.fillText(txt,w/2,sy+sh/2+.6*u);x.shadowBlur=3*u;x.fillStyle='#fff';x.globalAlpha=.75;x.fillText(txt,w/2,sy+sh/2+.6*u);x.globalAlpha=1;x.shadowBlur=0;x.textBaseline='alphabetic';
  /* awning */const ay=sy+sh+3*u,ah=9*u,ax=w*.04,aw=w*.92;x.save();x.beginPath();x.moveTo(ax+2*u,ay);x.lineTo(ax+aw-2*u,ay);x.lineTo(ax+aw+2*u,ay+ah);x.lineTo(ax-2*u,ay+ah);x.closePath();x.clip();const nst=Math.max(6,Math.round(aw/(7*u)));for(let i=0;i<nst+2;i++){x.fillStyle=i%2?awB:awA;x.fillRect(ax-2*u+i*(aw+4*u)/nst,ay,(aw+4*u)/nst+.5,ah)}x.fillStyle='rgba(0,0,0,.28)';x.fillRect(ax-2*u,ay,aw+4*u,ah*.35);x.fillStyle='rgba(255,255,255,.12)';x.fillRect(ax-2*u,ay+ah*.55,aw+4*u,ah*.2);x.restore();
  for(let i=0;i<nst;i++){x.fillStyle=i%2?awB:awA;x.beginPath();x.arc(ax-2*u+(i+.5)*(aw+4*u)/nst,ay+ah,(aw+4*u)/nst/2,0,Math.PI);x.fill()}x.fillStyle='rgba(0,0,0,.35)';x.fillRect(ax,ay+ah+3*u,aw,1.6*u);
  /* display window + door */const wy=ay+ah+5*u,wh=h-wy-6*u,dw=Math.min(18*u,w*.17),dx=w*.72,wx=w*.08,ww2=dx-wx-6*u;
  if(wh>8*u){rect(wx-2*u,wy-2*u,ww2+4*u,wh+4*u,'#2a2630');const g=x.createLinearGradient(0,wy,0,wy+wh);g.addColorStop(0,'#fff0c4');g.addColorStop(1,'#f0a24a');x.fillStyle=g;x.fillRect(wx,wy,ww2,wh);
   /* what's inside */x.save();x.beginPath();x.rect(wx,wy,ww2,wh);x.clip();
   if(kind==='laund'){for(let i=0;i<Math.floor(ww2/(11*u));i++){const cx=wx+6*u+i*11*u,cy=wy+wh*.62;rect(cx-5*u,cy-6*u,10*u,12*u,'#e8ecef');x.fillStyle='#46525c';x.beginPath();x.arc(cx,cy,3.6*u,0,Math.PI*2);x.fill();x.fillStyle='#7ad9ff';x.beginPath();x.arc(cx,cy,2.6*u,0,Math.PI*2);x.fill()}}
   else if(kind==='beauty'){for(let i=0;i<Math.floor(ww2/(9*u));i++){const cx=wx+5*u+i*9*u,cy=wy+wh*.45;x.fillStyle='#e6d6c8';x.beginPath();x.ellipse(cx,cy,2.6*u,3.4*u,0,0,Math.PI*2);x.fill();x.fillStyle=['#120a06','#7a1d6e','#c8963c','#d10f1d'][i%4];x.beginPath();x.ellipse(cx,cy-1*u,3.6*u,4*u,0,Math.PI,0);x.fill();x.fillRect(cx-3.6*u,cy-1*u,1.6*u,6*u);x.fillRect(cx+2*u,cy-1*u,1.6*u,6*u);rect(cx-1*u,cy+3.4*u,2*u,4*u,'#8a7a6a')}}
   else if(kind==='pawn'){x.fillStyle='#3a2a1a';x.beginPath();x.ellipse(wx+ww2*.2,wy+wh*.62,4*u,5*u,0,0,Math.PI*2);x.fill();rect(wx+ww2*.2-.8*u,wy+wh*.12,1.6*u,wh*.45,'#3a2a1a');rect(wx+ww2*.45,wy+wh*.35,12*u,9*u,'#222');rect(wx+ww2*.45+1*u,wy+wh*.35+1*u,10*u,7*u,'#5ad1ff');x.fillStyle='#ffcf3a';x.font=`${7*u}px ${HF}`;x.textAlign='center';x.fillText('GOLD',wx+ww2*.82,wy+wh*.55);x.fillText('$',wx+ww2*.82,wy+wh*.85)}
   else if(kind==='wings'){rect(wx+3*u,wy+3*u,ww2-6*u,wh*.42,'#1a1210');x.fillStyle='#ffcf3a';x.font=`${5.4*u}px ${HF}`;x.textAlign='left';['6 PC   $7','10 PC $11','LEMON PEPPER'].forEach((m,i)=>{if(wy+5*u+i*6*u<wy+wh*.42)x.fillText(m,wx+5*u,wy+8*u+i*6*u)});rect(wx,wy+wh*.72,ww2,wh*.28,'#c86a2a')}
   else if(kind==='cash'){x.fillStyle='#1d5a12';x.font=`${8*u}px ${HF}`;x.textAlign='center';x.fillText('CASH',wx+ww2/2,wy+wh*.42);x.font=`${5*u}px ${HF}`;x.fillText('CHECKS · PAY BILLS',wx+ww2/2,wy+wh*.66)}
   else{for(let r=0;r<3;r++){const yy=wy+wh*(.3+r*.27);rect(wx,yy,ww2,1.2*u,'#8a5a2a');for(let i=0;i<ww2/(4*u);i++)if(R(i+r*9)>.25)rect(wx+1*u+i*4*u,yy-3.4*u,2.6*u,3.4*u,['#d10f1d','#2ee6ff','#ffcf3a','#39ff14','#f4f4f4','#ff7ad9'][(i+r)%6])}}
   x.restore();rect(wx+ww2/2-.8*u,wy,1.6*u,wh,'#2a2630');x.fillStyle='rgba(255,255,255,.18)';x.beginPath();x.moveTo(wx,wy);x.lineTo(wx+ww2*.35,wy);x.lineTo(wx+ww2*.1,wy+wh);x.lineTo(wx,wy+wh);x.fill();
   /* little neon OPEN / ATM signs */x.font=`${5*u}px ${HF}`;x.textAlign='center';x.shadowColor='#ff2d55';x.shadowBlur=5*u;x.fillStyle='#ff6a80';x.fillText(kind==='cash'?'ATM':'OPEN',wx+ww2*.75,wy+6*u);x.shadowBlur=0;
   /* half-down security gate on some */if(R(5)>.6){x.fillStyle='rgba(60,60,70,.75)';x.fillRect(wx,wy,ww2,wh*.32);x.fillStyle='rgba(20,20,26,.8)';for(let yy=wy;yy<wy+wh*.32;yy+=2*u)x.fillRect(wx,yy,ww2,.7*u)}
   /* door */rect(dx-1.6*u,wy-2*u,dw+3.2*u,h-wy+2*u,'#2a2630');const dg=x.createLinearGradient(0,wy,0,h);dg.addColorStop(0,'#ffe4a8');dg.addColorStop(1,'#c87a3a');x.fillStyle=dg;x.fillRect(dx,wy,dw,h-wy-1*u);rect(dx+dw*.1,wy+(h-wy)*.55,dw*.8,1.2*u,'#2a2630');rect(dx+dw*.78,wy+(h-wy)*.45,1.2*u,4*u,'#c9ced6');x.fillStyle='rgba(255,255,255,.2)';x.fillRect(dx+1*u,wy+1*u,dw*.3,(h-wy)*.5)}
  /* AC unit + drainpipe + wall lamp */const acx=w*.84,acy=Math.max(sy+sh+2*u,wy-11*u);if(acy+9*u<h-4*u&&!upper){}rect(w-4*u,-2*u,2.2*u,h,'#5a5650');for(let yy=8*u;yy<h;yy+=18*u)rect(w-4.8*u,yy,3.8*u,1.2*u,'#3a3630');rect(w-5.2*u,h-3*u,4.4*u,3*u,'#5a5650');
  if(upper){const ax2=w*.12;rect(ax2,24*u,11*u,7*u,'#c9ced6');x.fillStyle='#7a8088';for(let yy=25.5*u;yy<30*u;yy+=1.5*u)x.fillRect(ax2+1*u,yy,9*u,.6*u);rect(ax2+1.4*u,31*u,1*u,4*u,'#3a3630')}
  const lx=w*.72+Math.min(18*u,w*.17)/2;x.save();x.globalCompositeOperation='lighter';const lg=x.createRadialGradient(lx,ay+ah+5*u,0,lx,ay+ah+5*u,22*u);lg.addColorStop(0,'rgba(255,220,150,.45)');lg.addColorStop(1,'rgba(255,220,150,0)');x.fillStyle=lg;x.fillRect(lx-22*u,ay,44*u,44*u);x.restore();
  rect(-2*u,h-2*u,w+4*u,2*u,'#3a3440')}
 else{/* shotgun house */const col=HOUSEC[s.k%HOUSEC.length],R2=R(3);
  /* gable roof with shingles */x.fillStyle='#1d1820';x.beginPath();x.moveTo(-6*u,0);x.lineTo(w/2,-30*u);x.lineTo(w+6*u,0);x.closePath();x.fill();x.save();x.clip();x.strokeStyle='rgba(255,255,255,.08)';x.lineWidth=.8*u;for(let yy=-30*u;yy<0;yy+=3*u){x.beginPath();x.moveTo(-6*u,yy);x.lineTo(w+6*u,yy);x.stroke();for(let xx=((yy/3/u)%2)*3*u;xx<w+6*u;xx+=6*u){x.beginPath();x.moveTo(xx,yy);x.lineTo(xx,yy+3*u);x.stroke()}}x.restore();
  x.strokeStyle='#d9cfc0';x.lineWidth=2*u;x.beginPath();x.moveTo(-6*u,0);x.lineTo(w/2,-30*u);x.lineTo(w+6*u,0);x.stroke();x.strokeStyle='rgba(124,255,58,.3)';x.lineWidth=1*u;x.stroke();
  /* gable vent */x.fillStyle='#2a2430';x.beginPath();x.moveTo(w/2-6*u,-8*u);x.lineTo(w/2,-16*u);x.lineTo(w/2+6*u,-8*u);x.closePath();x.fill();x.strokeStyle='#d9cfc0';x.lineWidth=.8*u;x.stroke();
  if(R2>.5){rect(w*.72,-24*u,6*u,14*u,'#5a3a2a');rect(w*.72-1*u,-25*u,8*u,2*u,'#3a2a1e')}
  /* siding */rect(0,0,w,h,col);x.fillStyle='rgba(0,0,0,.28)';for(let yy=2.6*u;yy<h;yy+=3.2*u)x.fillRect(0,yy,w,.8*u);x.fillStyle='rgba(255,255,255,.07)';for(let yy=0;yy<h;yy+=3.2*u)x.fillRect(0,yy,w,.6*u);rect(0,0,w,h,'rgba(16,6,28,.45)');rect(0,0,2*u,h,'#d9cfc0');rect(w-2*u,0,2*u,h,'#d9cfc0');
  /* porch roof, posts, rail, steps */const py=h-34*u;rect(-4*u,py-3*u,w+8*u,4*u,'#d9cfc0');rect(-4*u,py+1*u,w+8*u,1.4*u,'rgba(0,0,0,.35)');
  /* windows + door */const dw=14*u,dx=w*.5-dw/2;win(w*.12,py+6*u,w*.22,16*u,R(1)>.3,true,R(2)>.5?'curtain':'blinds');win(w*.66,py+6*u,w*.22,16*u,R(4)>.45,R(6)>.3,'blinds');
  if(R(7)>.45){rect(w*.66+w*.03,py+15*u,w*.16,6*u,'#c9ced6');x.fillStyle='#7a8088';for(let xx=w*.66+w*.04;xx<w*.66+w*.18;xx+=1.4*u)x.fillRect(xx,py+16*u,.6*u,4*u)}
  rect(dx-1.4*u,py+3*u,dw+2.8*u,h-py-7*u,'#d9cfc0');rect(dx,py+4.4*u,dw,h-py-8.4*u,'#5a1a22');rect(dx+2*u,py+6*u,dw-4*u,8*u,R(8)>.4?'#ffd98a':'#1a1420');rect(dx+dw-3.4*u,py+17*u,1.4*u,1.4*u,'#ffcf3a');
  x.save();x.globalCompositeOperation='lighter';const lg=x.createRadialGradient(dx+dw+4*u,py+5*u,0,dx+dw+4*u,py+5*u,20*u);lg.addColorStop(0,'rgba(255,214,140,.55)');lg.addColorStop(1,'rgba(255,214,140,0)');x.fillStyle=lg;x.fillRect(dx-20*u,py-15*u,dw+48*u,40*u);x.restore();rect(dx+dw+3*u,py+3*u,2*u,3*u,'#fff2c8');
  for(const X of[0,w*.33,w*.67-2*u,w-3*u])rect(X,py+1*u,3*u,h-py-5*u,'#e6dccb');
  rect(0,h-14*u,dx-2*u,1.4*u,'#e6dccb');rect(dx+dw+2*u,h-14*u,w-dx-dw-2*u,1.4*u,'#e6dccb');for(let X=2*u;X<w;X+=3.4*u){if(X>dx-2*u&&X<dx+dw+2*u)continue;rect(X,h-13*u,1*u,9*u,'#cfc4b4')}
  rect(-4*u,h-5*u,w+8*u,5*u,'#4a4048');rect(-4*u,h-5*u,w+8*u,1*u,'#6a6068');rect(dx-3*u,h-3*u,dw+6*u,3*u,'#5a5058');rect(dx-5*u,h-1.6*u,dw+10*u,1.6*u,'#6a6068')}
 e={key,cv,ox:pad,oy:roof,w:cw,h:ch};SCACHE.set(s.k,e);return e}
ENG[KEY]=(c,api)=>{let W=360,H=640,u=1,r=30,state,sc,dist,speed,pl,obs,peeps,fx,t=0,nextO,nextP,combo,comboT,eaten,shake,flash,caughtT,shops,trail;
 const FX=()=>{const P=[];return{P,burst(X,Y,cols,n,sp){for(let i=0;i<n;i++){const a=R(0,TAU),v=R(.3,1)*sp;P.push({x:X,y:Y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:0,m:R(.4,.8),c:cols[i%cols.length],r:R(2,4.5)})}},pop(X,Y,txt,c,sz){P.push({x:X,y:Y,vx:0,vy:-70,l:0,m:1,c,txt,sz})},
  step(dt){for(let i=P.length-1;i>=0;i--){const p=P[i];p.l+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(!p.txt)p.vy+=300*dt;if(p.l>p.m)P.splice(i,1)}},
  draw(x){P.forEach(p=>{x.globalAlpha=Math.max(0,1-p.l/p.m);if(p.txt){x.fillStyle=p.c;x.font=`${Math.round(p.sz*u)}px ${HF}`;x.textAlign='center';x.shadowColor='#000';x.shadowBlur=6;x.fillText(p.txt,p.x,p.y);x.shadowBlur=0}else{x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,p.r*u,0,TAU);x.fill()}});x.globalAlpha=1}}};
 const GY=()=>H*.8;
 function resize(w,h){W=w;H=h;u=Math.min(w/360,h/640);r=Math.round(34*u)}
 function town(){shops=[];let X=W*.1,i=0;while(X<W*2.6){const w=(110+(i*37%3)*22)*u,h=(70+(i*53%4)*16)*u;shops.push({x:X,w,h,k:i});X+=w+(26+(i*29%3)*20)*u;i++}}
 function reset(){state='wait';sc=0;dist=0;speed=270*u;t=0;combo=0;comboT=0;eaten=0;shake=0;flash=0;caughtT=0;fx=FX();obs=[];peeps=[];trail=[];nextO=W*1.1;nextP=R(150,240)*u;
  pl={x:W*.26,y:GY(),vy:0,on:true,slide:0,chomp:0,f:0};town();spawnPeeps(pl.x+260*u);api.setScore(0)} /* KV-503 #9 (Ki, Oct 17 2026): people right away, shorter gaps */
 function begin(){state='play'}
 function jump(){if(state!=='play')return;if(pl.on){pl.vy=-1050*u;pl.on=false;pl.slide=0;SFX.jump();fx.burst(pl.x,GY(),['#39ff14','#b06bff'],6,90)}}
 function duck(){if(state!=='play')return;if(!pl.on)pl.vy=Math.max(pl.vy,1100*u);if(pl.slide<=0)SFX.slide();pl.slide=.85}
 function input(d){if(d==='u')jump();else if(d==='d')duck()}function release(){}function action(){jump()}function tap(){jump()}
 function spawnObs(){const k=Math.min(1,dist/14000),roll=Math.random();let o;
  if(roll<.38)o={k:'car',w:104*u,h:56*u};else if(roll<.6)o={k:'bar',w:60*u,h:52*u};else if(roll<.8&&dist>900)o={k:'drone',w:72*u,lo:64*u,n:3};else o={k:'cop',w:36*u,h:84*u,ph:R(0,6),v:R(40,90)*u};
  o.x=W+20*u;obs.push(o);nextO=R(340,560-120*k)*u+speed*.5}
 function spawnPeeps(x0){const n=Math.random()<.5?3:Math.random()<.6?4:2,G=GY();for(let i=0;i<n;i++){const p={x:(x0||W+40*u)+i*50*u,y:G,h:R(56,66)*u,c:HOOD[(Math.random()*HOOD.length)|0],hair:(Math.random()*5)|0,ph:R(0,6),v:R(20,55)*u,flip:Math.random()<.2,got:0};
  if(obs.some(o=>Math.abs(o.x-p.x)<o.w+30*u))continue;peeps.push(p)}nextP=R(230,390)*u}
 function hitbox(){const sl=pl.slide>0&&pl.on;const top=sl?r*1.2:r*1.85;return{l:pl.x-r*.6,rt:pl.x+r*.62,t:pl.y-top,b:pl.y-r*.12}}
 function caught(){if(state!=='play'||window.NWGOD)return;/* NWGOD: test hook only */state='caught';caughtT=0;shake=.5;flash=.6;SFX.siren();fx.burst(pl.x,pl.y-r,['#ff2d3c','#2d7bff','#fff'],26,240)}
 function update(dt){t+=dt;fx.step(dt);shake=Math.max(0,shake-dt);flash=Math.max(0,flash-dt*2);pl.chomp=Math.max(0,pl.chomp-dt);
  if(state==='wait'){pl.f+=dt*9;return}
  if(state==='caught'){caughtT+=dt;pl.f+=dt*2;if(caughtT>1.1){state='dead';api.gameOver(score(),'Ate '+eaten+(eaten===1?' person. ':' people. '))}return}
  if(state!=='play')return;
  speed=Math.min(640*u,270*u+dist*.02*u);const dx=speed*dt;dist+=dx/u;pl.f+=dt*(9+speed/(60*u));
  shops.forEach(h=>{h.x-=dx*.5;if(h.x+h.w<0){const m=Math.max(...shops.map(o=>o.x+o.w));h.x=m+(26+(h.k*29%3)*20)*u}});
  if(pl.on&&Math.random()<dt*6)trail.push({x:pl.x-r*.3,w:R(10,22)*u,l:0});trail.forEach(s=>{s.x-=dx;s.l+=dt});trail=trail.filter(s=>s.x>-30*u&&s.l<2.5);
  nextO-=dx;nextP-=dx;if(nextO<=0)spawnObs();if(nextP<=0)spawnPeeps();
  obs.forEach(o=>{o.x-=dx+(o.k==='cop'?o.v*dt:0)});peeps.forEach(p=>{p.x-=dx-p.v*dt});
  obs=obs.filter(o=>o.x+o.w>-40*u);peeps=peeps.filter(p=>p.x>-40*u&&!p.got);
  const G=GY();pl.vy+=2400*u*dt;pl.y+=pl.vy*dt;if(pl.y>=G){if(!pl.on)fx.burst(pl.x,G,['#39ff14'],5,70);pl.y=G;pl.vy=0;pl.on=true}pl.slide=Math.max(0,pl.slide-dt);
  comboT=Math.max(0,comboT-dt);if(comboT<=0)combo=0;
  const hb=hitbox(),sh=6*u;
  for(const o of obs){let ob;if(o.k==='drone')ob={l:o.x+8*u,rt:o.x+o.w-8*u,t:G-o.lo-200*u,b:G-o.lo};else if(o.k==='car')ob={l:o.x+6*u,rt:o.x+o.w-6*u,t:G-o.h*.92,b:G};else if(o.k==='cop')ob={l:o.x-o.w*.4,rt:o.x+o.w*.4,t:G-o.h*.95,b:G};else ob={l:o.x+3*u,rt:o.x+o.w-3*u,t:G-o.h,b:G};
   if(hb.rt-sh>ob.l&&hb.l+sh<ob.rt&&hb.b-sh>ob.t&&hb.t+sh<ob.b){caught();return}
   if(!o.passed&&o.x+o.w<pl.x-r){o.passed=1;sc+=25;fx.pop(pl.x,pl.y-r*2.7,'DODGED','#2ee6ff',14)}}
  const mouthX=pl.x+r*.4,mouthY=pl.y-r*.75;
  peeps.forEach(p=>{const py=p.y-p.h*.5;if(!p.got&&Math.abs(p.x-mouthX)<r*1.1&&Math.abs(py-mouthY)<r*1.3){p.got=1;eaten++;combo=comboT>0?combo+1:1;comboT=.9;const pts=100*Math.min(combo,8);sc+=pts;pl.chomp=.3;SFX.gulp(combo);
   fx.burst(p.x,py,[p.c,'#39ff14','#ffffff'],12,170);fx.pop(p.x,py-p.h*.7,'+'+pts,'#d8ffc0',17);if(combo>1){for(let i=fx.P.length-1;i>=0;i--)if(fx.P[i].cb)fx.P.splice(i,1);fx.pop(pl.x+r*.3,pl.y-r*3.2,'COMBO x'+Math.min(combo,8),'#ffcf3a',20);fx.P[fx.P.length-1].cb=1}}});
  api.setScore(score())}
 function score(){return Math.floor(dist/10)+sc}
 function drawBG(x,tt){const G=GY();const g=x.createLinearGradient(0,0,0,G);g.addColorStop(0,'#030b06');g.addColorStop(.55,'#160a2a');g.addColorStop(1,'#3a0f3a');x.fillStyle=g;x.fillRect(0,0,W,H);
  const d=dist*u;if(window.NWRunBG){try{NWRunBG.back(x,W,H,G,d,tt*1000)}catch(e){}}
  /* Zone 6 corner stores + shotgun houses (round 4: detailed, cached art) */shops.forEach(s=>{if(s.x>W+20*u||s.x+s.w<-20*u)return;const a=shopArt(s,u,HF);x.drawImage(a.cv,s.x-a.ox,G-s.h-a.oy,a.w,a.h)});
  if(window.NWRunBG){try{NWRunBG.front(x,W,H,G,d+W*31,tt*1000)}catch(e){}}
  /* street */x.fillStyle='#121014';x.fillRect(0,G,W,H-G);x.fillStyle='#2a2a2a';x.fillRect(0,G,W,4*u);
  const off=(dist*u)%(60*u);x.fillStyle='rgba(255,207,58,.6)';for(let X=-off;X<W;X+=60*u)x.fillRect(X,G+(H-G)*.5,30*u,3*u);
  /* slime trail */trail.forEach(s=>{x.globalAlpha=Math.max(0,.75-s.l*.3);x.fillStyle='#39ff14';x.beginPath();x.ellipse(s.x,G+3*u,s.w,3*u,0,0,TAU);x.fill()});x.globalAlpha=1;
  /* green slime glow from below */const pg=x.createRadialGradient(W*.3,G,10*u,W*.3,G,W*.8);pg.addColorStop(0,'rgba(57,255,20,.14)');pg.addColorStop(1,'rgba(57,255,20,0)');x.fillStyle=pg;x.fillRect(0,0,W,H)}
 function drawMonster(x,tt){const sl=pl.slide>0&&pl.on,air=!pl.on,ch=pl.chomp>0?Math.sin(pl.chomp/.3*Math.PI):0;
  x.save();x.translate(pl.x,pl.y);x.fillStyle='rgba(0,0,0,.45)';x.beginPath();x.ellipse(0,0,r*.9,r*.16,0,0,TAU);x.fill();
  /* Ki 10:15 PM Oct 17: no legs, he glides on a slime slick */if(pl.on){x.fillStyle='rgba(57,255,20,.5)';x.beginPath();x.ellipse(0,-r*.03,r*.95,r*.13,0,0,TAU);x.fill();x.fillStyle='rgba(190,255,160,.45)';x.beginPath();x.ellipse(r*.15,-r*.06,r*.45,r*.05,0,0,TAU);x.fill()}
  const bob=pl.on&&!sl?(1+Math.sin(tt*3))*r*.03:0;x.translate(0,-bob);if(state==='caught')x.rotate(Math.sin(tt*30)*.08);else if(air)x.rotate(Math.max(-.2,Math.min(.2,pl.vy/4000)));
  monster(x,r,tt,pl.f*.9,{mo:Math.max(ch,state==='wait'?.25+.2*Math.sin(tt*4):0),sl,air});x.restore()}
 function draw(x,tt){x.save();if(shake>0)x.translate(R(-6,6)*shake,R(-6,6)*shake);const G=GY();drawBG(x,tt);
  peeps.forEach(p=>NWP(x,p.x,p.y,p.h,p,tt));
  obs.forEach(o=>{if(o.k==='car')car(x,o,G,tt,u);else if(o.k==='bar')barricade(x,o,G,tt,u);else if(o.k==='drone')drones(x,o,G,tt,u);else if(window.NWCop&&NWCop._v2)copNW(x,o,G,tt);else cop(x,o.x,G,o.h,tt,o.ph)});
  drawMonster(x,tt);fx.draw(x);
  if(state==='caught'){const on=(tt*8|0)%2;x.fillStyle=on?'rgba(255,40,60,.22)':'rgba(40,110,255,.22)';x.fillRect(0,0,W,H);x.font=`${Math.round(58*u)}px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.shadowColor=on?'#ff2d3c':'#2d7bff';x.shadowBlur=24*u;x.fillText('CAUGHT',W/2,H*.38);x.shadowBlur=0;x.textBaseline='alphabetic'}
  x.fillStyle='rgba(0,0,0,.4)';x.fillRect(0,0,W,34*u);x.font=`${Math.round(14*u)}px ${HF}`;x.textAlign='left';x.fillStyle='rgba(255,255,255,.9)';x.fillText('EATEN '+eaten,12*u,23*u);x.textAlign='right';x.fillStyle=combo>1?'#ffcf3a':'#39ff14';x.fillText(combo>1?'COMBO x'+Math.min(combo,8):Math.floor(dist/10)+' M',W-12*u,23*u);
  if(state==='wait'){x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,0,W,H)}
  if(flash>0){x.fillStyle=`rgba(255,255,255,${flash*.6})`;x.fillRect(0,0,W,H)}x.restore()}
 const Gm={resize,reset,begin,input,release,action,tap,update,draw,score,running:()=>state==='play',
  state:()=>({kind:KEY,state,spd:Math.round(speed),dist:Math.floor(dist),sc,eaten,combo,y:Math.round(pl.y),on:pl.on,slide:pl.slide>0,obs:obs.map(o=>({k:o.k,x:Math.round(o.x-pl.x),w:Math.round(o.w)})),peeps:peeps.map(p=>Math.round(p.x-pl.x))})};
 if(c&&c.key===KEY)EARUN.g=Gm;return Gm};
const CFG={key:KEY,lsKey:'nw-best-'+KEY,title:'EA Monster Run',font:FONT,acc:'#39ff14',bg:'#030b06',padAction:true,
 stick:{ball:'#39ff14',hi:'#d8ffc0',deep:'#063a00',rim:'#b06bff',plate:'#12061e'},
 tag:'Run, jump, eat. Don\u2019t get caught.',
 how:[['','The EA Monster runs on its own. Run into people to eat them. Chain bites fast for a COMBO.'],['','JUMP over cop cars, cops and barricades: hit JUMP, tap the screen or push the stick up.'],['','Pull the stick down to duck under the police drones. Get caught and it is over. It keeps getting faster.']],
 onclose:()=>{const b=+(localStorage.getItem('nw-best-'+KEY)||0);document.querySelectorAll('.gtile[data-game="'+KEY+'"]').forEach(l=>{if(!b)return;let s=l.querySelector('.best');if(!s){s=document.createElement('span');s.className='best';l.appendChild(s)}s.textContent='BEST '+b})}};
function openRun(){Classics.open(KEY,CFG);const b=document.querySelector('#cl-pad button.c');if(b){b.innerHTML='JUMP';b.setAttribute('aria-label','Jump');b.style.font="20px "+HF;b.style.letterSpacing='.04em'}}
window.NWC=Object.assign(window.NWC||{},{[KEY]:openRun});
/* ---------- arcade tile + EA Monster world button ---------- */
const TILE={t:'EA Monster Run',ic:'<canvas class="tart tart-ea" data-on="1" width="128" height="128"></canvas>',d:'Run, jump, eat. Don\u2019t get caught.',bg:'linear-gradient(140deg,#041204,#5a1a8c)'};
const GM=window.NWGAMES;if(GM)GM[KEY]=TILE;
try{const e=(window.NW&&NW.eras||[]).find(e=>e.slug==='ea-monster');if(e&&!e.games.includes(KEY))e.games.push(KEY)}catch(e){}
function paintTile(cv,tt){const x=cv.getContext('2d'),S=cv.width;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,S,S);x.save();x.translate(S*.5,S*.9);monster(x,S*.27,tt,tt*8,{mo:.25+.25*Math.sin(tt*5)});x.restore()}
const best=()=>+(localStorage.getItem('nw-best-'+KEY)||0);
function tileHTML(){const b=best();return `<button class="gtile" style="background:${TILE.bg}" data-game="${KEY}"><span class="ic" aria-hidden="true">${TILE.ic}</span><b>${TILE.t}</b><small>${TILE.d}</small>${b?`<span class="best">BEST ${b}</span>`:''}</button>`}
function ensure(){const ar=document.querySelector('#arcade .arcade');if(ar){if(!ar.querySelector('[data-game="'+KEY+'"]'))ar.insertAdjacentHTML('afterbegin',tileHTML());else{const t=ar.querySelector('[data-game="'+KEY+'"]');if(ar.firstElementChild!==t)ar.insertBefore(t,ar.firstElementChild)}
  const ld=document.querySelector('#arcade .lead');if(ld&&/Eight games/.test(ld.textContent))ld.textContent=ld.textContent.replace('Eight games','Nine games')}
 if(/^#\/world\/ea-monster/.test(location.hash)&&!(window.NW_WG&&NW_WG['ea-monster'])){/* f807: nw-eragames.js owns world play-rows listed in NW_WG; adding here fought its rebuild (~55x/s loop) */const pr=document.querySelector('.play-row');if(pr&&!pr.querySelector('[data-game="'+KEY+'"]'))pr.insertAdjacentHTML('beforeend',`<button class="wgame" data-game="${KEY}" data-era="ea-monster"><span class="ic" aria-hidden="true">${TILE.ic}</span><span><b class="dfont">${TILE.t}</b><small>${TILE.d}</small></span></button>`)}
 document.querySelectorAll('canvas.tart-ea:not([data-ea])').forEach(cv=>{cv.dataset.ea=1;paintTile(cv,0)})}
let tq=0;new MutationObserver(()=>{if(!tq)tq=requestAnimationFrame(()=>{tq=0;ensure()})}).observe(document.getElementById('app')||document.body,{childList:true,subtree:true});
ensure();
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
setInterval(()=>{if(rm||document.hidden||Classics.isOpen())return;const tt=performance.now()/1000;document.querySelectorAll('canvas.tart-ea').forEach(cv=>{const b=cv.getBoundingClientRect();if(b.bottom>0&&b.top<innerHeight)paintTile(cv,tt)})},70);
const EARUN=window.NW_EARUN={cfg:CFG,g:null,open:openRun,art:monster};
})();
