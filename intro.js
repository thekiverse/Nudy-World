/* NUDY WORLD v3 intro: once per session (sessionStorage), skippable, ?nointro / ?intro */
(()=>{
const root=document.documentElement;if(!root.classList.contains('intro-on'))return;
const $=s=>document.querySelector(s),el=$('#intro'),cv=$('#introfx'),x=cv.getContext('2d');
try{sessionStorage.setItem('nw-intro','1')}catch(_){}
const R=(a,b)=>a+Math.random()*(b-a),G='124,255,58';
/* daily: countdown + world of the day */
const T=Date.parse('2026-10-28T04:00:00Z'),now=Date.now();
const et=new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York'}).format(new Date());
const dayN=Math.floor(Date.parse(et+'T00:00:00Z')/864e5);
const E=(window.NW&&NW.eras)||[];const W=E.length?E[dayN%E.length]:null;
const days=Math.ceil((T-now)/864e5);
const LINES=['SLIMEBALL SEASON NEVER ENDED','EVERY ERA. EVERY WORLD.','ICED OUT. SLIMED UP.','WELCOME TO THE SLIME SIDE','EVERYBODY ON NUDY','ZONE 6 STAND UP','STAY SLIMY'];
const line=LINES[((dayN%LINES.length)+LINES.length)%LINES.length];
$('#iline').innerHTML=(now<T?`<b>${days}</b> ${days===1?'DAY':'DAYS'} TO JUST DOIN ME`:`JUST DOIN ME <b>OUT NOW</b>`)+`<small>${line}</small>`;
const iday=$('#iday');if(W){iday.href='#/world/'+W.slug;iday.textContent='WORLD OF THE DAY: '+W.title+' ›'}else iday.remove();
/* kicker typed */
const K='EAST ATLANTA · ZONE 6 · NUDY WORLD';let ki=0;setTimeout(function ty(){$('#ikick').textContent=K.slice(0,++ki);if(ki<K.length)setTimeout(ty,34)},350);
/* canvas fx: slime drips, ice sparkle, glitch bars, shards, shockwave */
let w=0,h=0,dpr=1,raf=0,t0=0,start=performance.now(),melt=0,slammed=false;
function size(){dpr=Math.min(2,devicePixelRatio||1);w=innerWidth;h=innerHeight;cv.width=w*dpr;cv.height=h*dpr;x.setTransform(dpr,0,0,dpr,0,0)}
size();addEventListener('resize',size);
const drips=[];const ND=innerWidth<720?3:5;for(let i=0;i<ND;i++){drips.push({x:(i+R(.25,.75))/ND,wd:R(12,17),len:0,max:R(80,160),v:R(.3,.5),d:R(300,2200)})}/*e777 Ki 10:03: thin teardrops, 80–160px falls, no fat circles*//*f633 Ki 7:06: few drips, form→stretch→fall→reform; deep logo green. f716 Ki 7:16: a little slimier — thicker, wetter, glossier, same count*/
const drops=[],stars=[],shards=[];let ring=null,bars=[];
for(let i=0;i<46;i++)stars.push({x:R(0,1),y:R(0,1),r:R(.6,2.4),p:R(0,6.3),s:R(.6,1.6)});
function slam(){slammed=true;ring={r:20,a:1};
  for(let i=0;i<70;i++){const a=R(0,6.283),v=R(4,15);shards.push({x:w/2,y:h*.47,vx:Math.cos(a)*v,vy:Math.sin(a)*v-3,l:R(6,16),a,rot:R(-.3,.3),life:R(40,80),c:Math.random()<.55?'#eaffff':Math.random()<.5?'#9ff3ff':'#7cff3a'})}
  for(let i=0;i<12;i++)bars.push({y:R(0,h),hh:R(1,9),c:Math.random()<.5?'rgba(255,23,68,.38)':'rgba(0,255,224,.32)',life:R(3,8),dx:R(-40,40)});
  el.classList.add('shake');setTimeout(()=>el.classList.remove('shake'),450);if(navigator.vibrate)try{navigator.vibrate(30)}catch(_){}}
function frame(t){raf=requestAnimationFrame(frame);const dt=Math.min(3,(t-(t0||t))/16.7);t0=t;const el_t=t-start;x.clearRect(0,0,w,h);
  // boot glitch (first 1.1s)
  if(el_t<1100&&Math.random()<.5)bars.push({y:R(0,h),hh:R(2,18),c:Math.random()<.5?`rgba(${G},.35)`:'rgba(255,23,68,.3)',life:R(2,5),dx:R(-30,30)});
  for(let i=bars.length-1;i>=0;i--){const b=bars[i];x.fillStyle=b.c;x.fillRect(b.dx,b.y,w,b.hh);b.life-=dt;if(b.life<=0)bars.splice(i,1)}
  // ice sparkle
  for(const s of stars){const a=Math.max(0,Math.sin(t/500*s.s+s.p));if(a<.05)continue;const px=s.x*w,py=s.y*h;x.fillStyle=`rgba(220,250,255,${a*.9})`;x.beginPath();x.arc(px,py,s.r*.7,0,7);x.fill();if(s.r>1.6){const L=s.r*4*a;x.fillRect(px-L,py-.5,L*2,1);x.fillRect(px-.5,py-L,1,L*2)}}
  // shockwave
  if(ring){x.strokeStyle=`rgba(${G},${ring.a})`;x.lineWidth=6*ring.a+1;x.beginPath();x.arc(w/2,h*.47,ring.r,0,7);x.stroke();x.strokeStyle=`rgba(220,255,255,${ring.a*.6})`;x.lineWidth=2;x.beginPath();x.arc(w/2,h*.47,ring.r*.8,0,7);x.stroke();ring.r+=18*dt;ring.a-=.03*dt;if(ring.a<=0)ring=null}
  // shards
  for(let i=shards.length-1;i>=0;i--){const s=shards[i];s.vy+=.22*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.a+=s.rot*dt;s.life-=dt;x.save();x.translate(s.x,s.y);x.rotate(s.a);x.globalAlpha=Math.min(1,s.life/25);x.fillStyle=s.c;x.beginPath();x.moveTo(0,-s.l/2);x.lineTo(s.l/5,0);x.lineTo(0,s.l/2);x.lineTo(-s.l/5,0);x.fill();x.restore();if(s.life<=0)shards.splice(i,1)}
  // slime band + drips from the top
  const band=29+melt*h*.02;
  const g=x.createLinearGradient(0,0,0,band+h*.16);g.addColorStop(0,'#073300');g.addColorStop(.16,'#145c02');g.addColorStop(.5,'#2a8507');g.addColorStop(1,'#46a311');x.fillStyle=g;
  x.beginPath();x.moveTo(0,0);x.lineTo(w,0);x.lineTo(w,band);for(let px=w;px>=0;px-=20)x.lineTo(px,band+Math.sin(px/37)*3+Math.sin(px/13)*1.2);x.closePath();x.fill();x.strokeStyle='rgba(4,36,0,.55)';x.lineWidth=2;x.beginPath();for(let px=w;px>=0;px-=20)x.lineTo(px,band+Math.sin(px/37)*3+Math.sin(px/13)*1.2);x.stroke();x.strokeStyle='rgba(200,255,150,.28)';x.lineWidth=1.4;x.beginPath();for(let px=w;px>=0;px-=20)x.lineTo(px,band-4+Math.sin(px/37)*3+Math.sin(px/13)*1.2);x.stroke();
  x.fillStyle='rgba(255,255,255,.3)';x.fillRect(0,5,w,2.5);x.fillStyle='rgba(255,255,255,.1)';x.fillRect(0,9,w,6);x.fillStyle='rgba(235,255,200,.5)';for(let px=w*.06;px<w;px+=w*.21)x.fillRect(px,5.5,w*.05,1.4);
  for(const d of drips){if(el_t<d.d)continue;const target=d.max*(1+melt*4);/*e777: thin neck → teardrop bulb (no round blobs)*/
    if(d.len<target){d.len+=d.v*dt*(.35+d.len/target*1.6)*(1+melt*10)}
    else{drops.push({x:d.x*w,y:band+d.len,v:.6,r:2.4+2.6,y0:band+d.len});d.len=0;d.d=el_t+R(1400,3600);continue}
    const k=Math.min(1,d.len/target),px=d.x*w,ww=d.wd,top=band-2,bw=2.2+2.8*k,y=band+d.len,sw=Math.max(1.1,ww*(.15-.05*k)),sh=Math.min(d.len*.4,ww*.9),ne=Math.max(top+sh,y-bw*3.4);
    x.fillStyle=g;x.beginPath();x.moveTo(px-ww*1.1,top);x.quadraticCurveTo(px-sw,top,px-sw,top+sh);x.lineTo(px-sw,ne);x.bezierCurveTo(px-sw,y-bw*1.7,px-bw,y-bw*1.15,px-bw,y);x.arc(px,y,bw,Math.PI,0,true);x.bezierCurveTo(px+bw,y-bw*1.15,px+sw,y-bw*1.7,px+sw,ne);x.lineTo(px+sw,top+sh);x.quadraticCurveTo(px+sw,top,px+ww*1.1,top);x.closePath();x.fill();x.strokeStyle='rgba(4,36,0,.5)';x.lineWidth=.8;x.stroke();
    x.fillStyle='rgba(225,255,190,.45)';x.fillRect(px-sw*.5,top+sh,Math.max(.7,sw*.4),Math.max(0,ne-top-sh));x.fillStyle='rgba(255,255,255,.7)';x.beginPath();x.ellipse(px-bw*.4,y-bw*.2,bw*.18,bw*.42,-.2,0,7);x.fill()}
  for(let i=drops.length-1;i>=0;i--){const d=drops[i];d.v+=.32*dt;d.y+=d.v*dt;const r=d.r,st=Math.min(1.5,1+d.v*.03),fy=d.y-d.y0,al=fy<110?1:Math.max(0,1-(fy-110)/70);if(al<=0||d.y>h+20){drops.splice(i,1);continue}
    x.globalAlpha=al;const dg=x.createLinearGradient(d.x-r,0,d.x+r,0);dg.addColorStop(0,'#0a3d00');dg.addColorStop(.35,'#3f9c12');dg.addColorStop(.6,'#2a8507');dg.addColorStop(1,'#0a3d00');x.fillStyle=dg;
    const tp=d.y-r*3.6*st;x.beginPath();x.moveTo(d.x,tp);x.bezierCurveTo(d.x+r*.2,d.y-r*2*st,d.x+r,d.y-r*1.2*st,d.x+r,d.y);x.arc(d.x,d.y,r,0,Math.PI,false);x.bezierCurveTo(d.x-r,d.y-r*1.2*st,d.x-r*.2,d.y-r*2*st,d.x,tp);x.closePath();x.fill();
    x.fillStyle='rgba(255,255,255,.6)';x.beginPath();x.ellipse(d.x-r*.38,d.y-r*.3,r*.17,r*.42,-.2,0,7);x.fill();x.globalAlpha=1}
  if(melt){x.fillStyle=`rgba(29,99,3,${Math.min(.9,melt*.9)})`;x.fillRect(0,0,w,h);melt=Math.min(1,melt+.045*dt)}
}
raf=requestAnimationFrame(frame);
const ts=[setTimeout(slam,1480),setTimeout(()=>$('#ilogow').classList.add('set'),1900)];
/* periodic glitch on the logo */
const gi=setInterval(()=>{const lg=$('#ilogow');if(!slammed)return;lg.classList.remove('gl');void lg.offsetWidth;lg.classList.add('gl');for(let i=0;i<5;i++)bars.push({y:R(h*.25,h*.7),hh:R(2,14),c:Math.random()<.5?'rgba(255,23,68,.4)':'rgba(0,255,224,.4)',life:R(3,7),dx:R(-30,30)})},2600);
/* enter sound: synthesized hit (sub boom + slime splat + ice chime), only after a tap */
function hit(){try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const a=new A(),n=a.currentTime,o=a.createOscillator(),og=a.createGain();
  o.type='sine';o.frequency.setValueAtTime(130,n);o.frequency.exponentialRampToValueAtTime(38,n+.55);og.gain.setValueAtTime(.0001,n);og.gain.exponentialRampToValueAtTime(.8,n+.02);og.gain.exponentialRampToValueAtTime(.0001,n+.7);o.connect(og).connect(a.destination);o.start(n);o.stop(n+.75);
  const b=a.createBuffer(1,a.sampleRate*.35,a.sampleRate),c=b.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=(Math.random()*2-1)*Math.pow(1-i/c.length,2);
  const ns=a.createBufferSource(),f=a.createBiquadFilter(),ng=a.createGain();ns.buffer=b;f.type='lowpass';f.frequency.setValueAtTime(2400,n);f.frequency.exponentialRampToValueAtTime(240,n+.3);ng.gain.value=.35;ns.connect(f).connect(ng).connect(a.destination);ns.start(n);
  [2093,3136,4186].forEach((fr,i)=>{const t=a.createOscillator(),tg=a.createGain(),s=n+.06+i*.05;t.type='triangle';t.frequency.value=fr;tg.gain.setValueAtTime(.0001,s);tg.gain.exponentialRampToValueAtTime(.12,s+.01);tg.gain.exponentialRampToValueAtTime(.0001,s+.6);t.connect(tg).connect(a.destination);t.start(s);t.stop(s+.65)});
  setTimeout(()=>a.close&&a.close(),1500)}catch(_){}}
let done=false;
function end(sound,hash){if(done)return;done=true;if(sound)hit();ts.forEach(clearTimeout);clearInterval(gi);melt=.01;el.classList.add('out');
  if(hash&&location.hash!==hash)location.hash=hash;
  setTimeout(()=>{cancelAnimationFrame(raf);root.classList.remove('intro-on');el.classList.remove('out');el.setAttribute('aria-hidden','true');removeEventListener('resize',size);const m=document.getElementById('app');if(m&&!hash)try{m.focus({preventScroll:true})}catch(_){}},760)}
window.NWintroEnd=end;
$('#iskip').addEventListener('click',e=>{e.stopPropagation();end(false)});
$('#itap').addEventListener('click',e=>{e.stopPropagation();end(true)});
iday.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();end(true,iday.getAttribute('href'))});
el.addEventListener('click',()=>end(true));
addEventListener('keydown',e=>{if(e.key==='Escape'||e.key==='Enter')end(e.key==='Enter')});
setTimeout(()=>{try{$('#itap').focus({preventScroll:true})}catch(_){}},3000);
})();
