/* NUDY WORLD GAME FIRE (bp4j, Oct 19 2026). Ki 12:59 AM: "make sure the games are fireeeeeee".
One shared layer for every arcade game: a synth sound kit that is MUTED BY DEFAULT with a sound toggle (canvas games use the Classics speaker button,
the DOM games get one in their header), juice for the DOM games (tap sparks, +points pops, COMBO text, shake + red flash on a hit),
boss names for the BOSS intro cards, the Halloween bonus level 11 open through Nov 2 2026 (games only), and best scores synced to the member card
whenever a game closes or ends. No images, no samples. Reduced motion turns the shake/sparks off. Websites by Ki. */
(()=>{if(window.NWFIRE)return;
const LS={g:k=>{try{return localStorage.getItem(k)}catch(e){return null}},s:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
/* sound muted by default: everyone starts muted once; a fan who turns it on stays on (cl-snd is the shared key every game reads) */
if(LS.g('nw-snd-v')!=='1'){LS.s('cl-snd','0');LS.s('nw-snd-v','1')}
/* Halloween bonus levels (L11) stay open for the games through the end of Nov 2 2026, Eastern time. ?halloween=0 still turns it off */
const HEND=Date.parse('2026-11-03T05:00:00Z');if(LS.g('nw-hal')!=='0'&&Date.now()<HEND)window.NWHAL=true;
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const on=()=>LS.g('cl-snd')==='1';
let AC=null,M=null;function ac(){try{if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();M=AC.createGain();M.gain.value=.55;M.connect(AC.destination)}if(AC.state==='suspended')AC.resume()}catch(e){}return AC}
function tone(f,d,ty,v,f2,dl){if(!on())return;const c=ac();if(!c)return;try{const t=c.currentTime+(dl||0),o=c.createOscillator(),g=c.createGain();o.type=ty||'square';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(Math.max(30,f2),t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v||.05,t+.008);g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(g);g.connect(M);o.start(t);o.stop(t+d+.02)}catch(e){}}
function noise(d,v,fr,dl){if(!on())return;const c=ac();if(!c)return;try{const t=c.currentTime+(dl||0),n=Math.max(1,c.sampleRate*d|0),b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=b;f.type='lowpass';f.frequency.value=fr||1200;g.gain.value=v||.08;s.connect(f);f.connect(g);g.connect(M);s.start(t)}catch(e){}}
const SFX={
 hit:(k)=>{k=Math.min(12,k||1);const f=520*Math.pow(1.06,k);tone(f,.07,'square',.045,f*1.5);tone(f*2,.05,'triangle',.03,null,.03)},
 combo:(k)=>{[0,1,2].forEach(i=>tone(660*Math.pow(1.12,i+Math.min(8,k)),.09,'triangle',.05,null,i*.05))},
 ouch:()=>{tone(220,.22,'sawtooth',.06,70);noise(.18,.1,700)},
 lvl:()=>{[523,659,784,1046,1318].forEach((f,i)=>tone(f,.13,'square',.045,null,i*.07));tone(1046,.4,'triangle',.04,2093,.35)},
 boss:()=>{for(let i=0;i<3;i++){tone(330,.28,'sawtooth',.05,660,i*.34);tone(660,.2,'sawtooth',.035,330,i*.34+.17)}noise(.5,.06,400,.1)},
 down:()=>{noise(.6,.16,1600);[784,988,1175,1568,1976].forEach((f,i)=>tone(f,.16,'square',.05,null,.12+i*.07))},
 win:()=>{[523,659,784,1046,784,1046,1318].forEach((f,i)=>tone(f,.15,'square',.05,null,i*.09))},
 lose:()=>{tone(440,.25,'triangle',.05,330);tone(330,.35,'triangle',.05,196,.22)},
 haunt:()=>{tone(196,.9,'sine',.05,98);tone(233,.9,'sine',.04,117,.2);noise(.9,.04,500,.1)},
 tick:()=>tone(880,.04,'square',.03)};
function sfx(k,a){try{SFX[k]&&SFX[k](a)}catch(e){}}
/* boss names for the BOSS intro card (5 and 10) */
const BOSSN={earun:['FEEDING FRENZY','MIDNIGHT FRENZY'],zrun:['MONEY RUSH','THE BIG LICK'],maze:['LIGHTS + SIRENS','THE WHOLE PRECINCT'],hop:['RUSH HOUR','MIDNIGHT TRAFFIC'],
 flap:['THE DRIP GATES','THE SLIME WALL'],ev4l:["DR. EV4L'S ARMY","DR. EV4L'S FINAL WAVE"],booth:['THE DOUBLE-TIME DROP','THE ENCORE'],
 nland:['FIREWORKS GONE WRONG','THE GRAND FINALE'],sstack:['THE STORM','THE SUPERCELL'],aorbit:['THE INK ARM','THE INK ARM · ROUND 2'],rhoops:['THE MOVING HOOP','THE MOVING HOOP · ROUND 2'],
 sslide:['THE FLAME WALLS','THE FLAME WALLS · ROUND 2'],pdive:['THE JELLY KING','THE JELLY KING · ROUND 2'],jdm:['THE PAISLEY SPIN','THE PAISLEY SPIN · ROUND 2'],
 whack:['DOUBLE TROUBLE','THE MONSTER MOB'],gumbo:['ROACH RUSH','THE ROACH KING'],guess:['THE DAY-ONE TEST','THE OG FAN EXAM'],bar:['THE CYPHER','THE FINAL CYPHER'],snake:['THE BIG SLIME','THE SLIME KING'],
 lick:['THE VAULT DOOR','THE CHOPPER CHASE'],breakout:['THE SLIME WALL','THE SLIME FORT']};
const bossName=(k,n)=>{const b=BOSSN[k];return b?b[n===10?1:0]:'BOSS'};
/* one place per level: the LEVEL card names where you are in Zone 6 */
const PLACES=['BOULDERCREST RD','GRESHAM PARK','GLENWOOD AVE','FLAT SHOALS','BOSS','MORELAND AVE','CANDLER RD','EAST ATLANTA VILLAGE','I-20 AT MIDNIGHT','BOSS','HAUNTED ZONE 6'];
const place=n=>PLACES[Math.max(0,Math.min(10,n-1))];
/* sync best scores to the member card (fan.js reads nw-best-*) whenever a game closes or ends */
let syT=0;function sync(){clearTimeout(syT);syT=setTimeout(()=>{try{window.NWFan&&NWFan.sync&&NWFan.sync(false)}catch(e){}},400)}
addEventListener('arcade:close',sync);
/* ---------- DOM games (games.js overlay #gover / #gstage) ---------- */
let css=0;function style(){if(css)return;css=1;const s=document.createElement('style');s.textContent=`
#gsnd{position:absolute;top:10px;right:62px;width:44px;height:44px;border-radius:50%;border:1.5px solid rgba(255,255,255,.28);background:rgba(0,0,0,.55);color:#fff;display:flex;align-items:center;justify-content:center;z-index:5;cursor:pointer;padding:0}
#gsnd svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}
#gsnd.on{border-color:var(--gacc,#39ff14);color:var(--gacc,#39ff14);box-shadow:0 0 12px var(--gacc,#39ff14)}
.nwf-pop{position:absolute;z-index:40;pointer-events:none;font:22px Anton,Impact,sans-serif;color:#ffcf3a;-webkit-text-stroke:1px #000;text-shadow:0 0 10px rgba(255,200,60,.8),0 2px 0 #000;animation:nwfPop .8s ease-out forwards;white-space:nowrap;transform:translate(-50%,-50%)}
.nwf-combo{position:absolute;left:50%;top:22%;z-index:41;pointer-events:none;font:clamp(30px,10vw,46px) Creepster,Anton,Impact,sans-serif;color:#39ff14;-webkit-text-stroke:2px #000;text-shadow:0 0 18px rgba(57,255,20,.8),0 3px 0 #000;animation:nwfCombo .9s cubic-bezier(.2,1.5,.4,1) forwards;white-space:nowrap}
.nwf-spark{position:absolute;z-index:39;width:6px;height:6px;border-radius:2px;pointer-events:none;animation:nwfSpark .6s ease-out forwards}
.nwf-flash{position:absolute;inset:0;z-index:38;pointer-events:none;background:radial-gradient(ellipse at center,rgba(255,0,30,0) 40%,rgba(255,0,30,.55));animation:nwfFlash .45s ease-out forwards}
@keyframes nwfPop{0%{opacity:0;transform:translate(-50%,-30%) scale(.6)}20%{opacity:1;transform:translate(-50%,-60%) scale(1.15)}100%{opacity:0;transform:translate(-50%,-160%) scale(1)}}
@keyframes nwfCombo{0%{opacity:0;transform:translateX(-50%) scale(2.6) rotate(-6deg)}35%{opacity:1;transform:translateX(-50%) scale(.95) rotate(2deg)}70%{opacity:1;transform:translateX(-50%) scale(1)}100%{opacity:0;transform:translateX(-50%) translateY(-24px) scale(1)}}
@keyframes nwfSpark{to{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.3)}}
@keyframes nwfFlash{from{opacity:1}to{opacity:0}}
.nwf-haunt{position:absolute;inset:0;z-index:2;pointer-events:none;overflow:hidden;background:linear-gradient(rgba(58,10,90,.38),rgba(255,110,20,.16))}
.nwf-haunt .fog{position:absolute;left:-50%;width:200%;height:40%;background:radial-gradient(ellipse at center,rgba(210,180,255,.22),transparent 65%);animation:nwfFog 14s linear infinite}
.nwf-haunt .bat{position:absolute;width:34px;height:16px;animation:nwfBat 9s linear infinite}
.nwf-haunt .bat svg{width:100%;height:100%;animation:nwfFlap .25s ease-in-out infinite alternate}
.nwf-haunt .pk{position:absolute;bottom:8px;width:46px;height:42px;filter:drop-shadow(0 0 12px rgba(255,140,20,.8));animation:nwfFlick 1.6s ease-in-out infinite}
@keyframes nwfFog{from{transform:translateX(-25%)}to{transform:translateX(25%)}}
@keyframes nwfBat{from{transform:translateX(-60px)}to{transform:translateX(calc(100vw + 60px))}}
@keyframes nwfFlap{from{transform:scaleY(1)}to{transform:scaleY(.45)}}
@keyframes nwfFlick{0%,100%{opacity:1}50%{opacity:.78}}
.nwf-bg{position:absolute;inset:0;z-index:-1;pointer-events:none;overflow:hidden;background:radial-gradient(ellipse at 50% 120%,color-mix(in srgb,var(--gacc,#39ff14) 22%,transparent),transparent 60%),linear-gradient(#060a07,#020302)}
.nwf-bg i{position:absolute;width:70vmin;height:70vmin;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--gacc,#39ff14) 26%,transparent),transparent 65%);filter:blur(6px);animation:nwfBlob 18s ease-in-out infinite alternate}
.nwf-bg i:nth-child(2){animation-duration:23s;animation-delay:-6s;background:radial-gradient(circle,rgba(255,207,58,.14),transparent 65%)}
.nwf-bg i:nth-child(3){animation-duration:29s;animation-delay:-12s}
.nwf-bg b{position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 55%,rgba(0,0,0,.65))}
@keyframes nwfBlob{0%{transform:translate(-30%,-20%)}50%{transform:translate(60%,30%)}100%{transform:translate(10%,80%)}}
@media (prefers-reduced-motion:reduce){.nwf-bg i{animation:none}.nwf-spark,.nwf-flash{display:none}.nwf-haunt .bat,.nwf-haunt .fog{animation:none}}
`;document.head.appendChild(s)}
const IC={on:'<svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.6L12 18.5v-13L7.6 9.5H4z" fill="currentColor"/><path d="M15.6 9a4.2 4.2 0 0 1 0 6M18.2 6.6a7.8 7.8 0 0 1 0 10.8"/></svg>',off:'<svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.6L12 18.5v-13L7.6 9.5H4z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>'};
let lastX=null,lastY=null,prev=null,combo=0,cT=0,bound=0;
function Z(){return document.getElementById('gstage')}
function pop(txt,x,y,col){const z=Z();if(!z)return;style();const e=document.createElement('div');e.className='nwf-pop';e.textContent=txt;e.style.left=x+'px';e.style.top=y+'px';if(col)e.style.color=col;z.appendChild(e);setTimeout(()=>e.remove(),850)}
function sparks(x,y,cols,n){const z=Z();if(!z||RM()||window.NWLOW)return;style();for(let i=0;i<n;i++){const e=document.createElement('i'),a=Math.random()*6.283,v=30+Math.random()*70;e.className='nwf-spark';e.style.left=x+'px';e.style.top=y+'px';e.style.background=cols[i%cols.length];e.style.setProperty('--dx',Math.cos(a)*v+'px');e.style.setProperty('--dy',Math.sin(a)*v+'px');z.appendChild(e);setTimeout(()=>e.remove(),650)}}
function bigCombo(k){const z=Z();if(!z)return;style();z.querySelectorAll('.nwf-combo').forEach(e=>e.remove());const e=document.createElement('div');e.className='nwf-combo';e.textContent='COMBO x'+k;const acc=(document.getElementById('gover')||{style:{getPropertyValue:()=>''}}).style.getPropertyValue('--gacc').trim();if(acc)e.style.color=acc;z.appendChild(e);setTimeout(()=>e.remove(),950)}
function flash(){const z=Z();if(!z||RM())return;style();const e=document.createElement('div');e.className='nwf-flash';z.appendChild(e);setTimeout(()=>e.remove(),480);if(window.NWLV&&NWLV.shake)NWLV.shake(z);else{z.classList.remove('nwlv-shake');void z.offsetWidth;z.classList.add('nwlv-shake');setTimeout(()=>z.classList.remove('nwlv-shake'),400)}}
function onScore(v){if(prev===null||isNaN(v)){prev=v;return}const d=v-prev;prev=v;if(!d)return;const z=Z();if(!z)return;const r=z.getBoundingClientRect(),x=lastX!=null?lastX:r.width/2,y=lastY!=null?lastY:r.height*.4;
 if(d>0){const now=performance.now();combo=now-cT<1600?combo+1:1;cT=now;sfx('hit',combo);pop('+'+d,x,y-10);sparks(x,y,['#ffcf3a','#fff',(document.getElementById('gover')||{style:{getPropertyValue:()=>''}}).style.getPropertyValue('--gacc').trim()||'#39ff14'],10);if(combo>=3){bigCombo(combo);sfx('combo',combo)}}
 else{combo=0;sfx('ouch');pop(String(d),x,y-10,'#ff4b4b');flash()}}
function sndBtn(){const ov=document.getElementById('gover');if(!ov||document.getElementById('gsnd'))return;style();const b=document.createElement('button');b.id='gsnd';b.type='button';b.setAttribute('aria-label','Sound on or off');const paint=()=>{b.innerHTML=on()?IC.on:IC.off;b.classList.toggle('on',on());b.setAttribute('aria-pressed',on()?'true':'false')};paint();
 b.addEventListener('click',e=>{e.stopPropagation();LS.s('cl-snd',on()?'0':'1');paint();if(on()){ac();sfx('tick')}});const cl=document.getElementById('gclose');(cl&&cl.parentNode||ov).appendChild(b);
 if(cl){const cs=getComputedStyle(cl);if(cs.position==='absolute'){b.style.top=cs.top;b.style.right=(parseFloat(cs.right)||10)+cl.offsetWidth+8+'px'}else{b.style.position='static';b.style.marginRight='8px';cl.parentNode.insertBefore(b,cl)}}}
function bindDom(){if(bound)return;const sc=document.getElementById('gscore'),z=Z();if(!sc||!z)return;bound=1;sndBtn();
 new MutationObserver(()=>{const ov=document.getElementById('gover');if(ov&&ov.getAttribute('hidden')!=null)return;onScore(parseInt(String(sc.textContent).replace(/[^0-9-]/g,''),10))}).observe(sc,{childList:true,characterData:true,subtree:true});
 z.addEventListener('pointerdown',e=>{const r=z.getBoundingClientRect();lastX=e.clientX-r.left;lastY=e.clientY-r.top},true);
 const gc=document.getElementById('gclose');gc&&gc.addEventListener('click',()=>{prev=null;combo=0;haunt(Z(),false);sync()});
 /* a game ending on its panel (gmsg) counts too */
 new MutationObserver(m=>{for(const r of m)for(const n of r.addedNodes)if(n.nodeType===1&&(n.classList.contains('gmsg')||n.classList.contains('nwlv-panel'))){sync();const t=(n.textContent||'').toLowerCase();if(/clear|cleared|pass|expert|certified|year|win|champ/.test(t))sfx('win');else sfx('lose')}}).observe(z,{childList:true})}
function haunt(z,onn){if(!z)return;style();let h=z.querySelector(':scope>.nwf-haunt');if(!onn){h&&h.remove();return}if(h)return;if(getComputedStyle(z).position==='static')z.style.position='relative';h=document.createElement('div');h.className='nwf-haunt';
 const bat='<svg viewBox="0 0 40 18"><path d="M20 4c-2 0-3 2-3 2S13 0 6 1c3 2 3 5 1 7 4-1 7 1 8 4 1-2 3-3 5-3s4 1 5 3c1-3 4-5 8-4-2-2-2-5 1-7-7-1-11 5-11 5s-1-2-3-2z" fill="#14061c"/></svg>';
 const pk='<svg viewBox="0 0 46 42"><ellipse cx="13" cy="25" rx="10" ry="15" fill="#e8741c"/><ellipse cx="33" cy="25" rx="10" ry="15" fill="#e8741c"/><ellipse cx="23" cy="25" rx="12" ry="16" fill="#ff8f2a"/><rect x="21" y="4" width="4" height="7" rx="1" fill="#3d6b1e"/><path d="M14 20h6l-3-5zM26 20h6l-3-5zM13 29q10 8 20 0q-10 4-20 0z" fill="#ffe27a"/></svg>';
 h.innerHTML=`<div class="fog" style="top:12%"></div><div class="fog" style="top:55%;animation-duration:19s;animation-direction:reverse"></div><div class="bat" style="top:10%">${bat}</div><div class="bat" style="top:22%;animation-delay:-4s;animation-duration:11s">${bat}</div><div class="bat" style="top:34%;animation-delay:-7s">${bat}</div><div class="pk" style="left:6px">${pk}</div><div class="pk" style="right:6px;animation-delay:-.8s">${pk}</div>`;z.insertBefore(h,z.firstChild);sfx('haunt')}
function backdrop(k){const z=Z();if(!z)return;style();let b=z.querySelector(':scope>.nwf-bg');const want=/^(whack|guess|bar)$/.test(k||'');if(!want){b&&b.remove();return}if(b)return;z.style.isolation='isolate';if(getComputedStyle(z).position==='static')z.style.position='relative';b=document.createElement('div');b.className='nwf-bg';b.innerHTML='<i style="left:-10%;top:0"></i><i style="right:-20%;top:30%"></i><i style="left:20%;bottom:-20%"></i><b></b>';z.insertBefore(b,z.firstChild)}
function init(){if(LS.g('nw-hal')!=='0'&&Date.now()<HEND)window.NWHAL=true;bindDom()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
document.addEventListener('click',e=>{const tl=e.target.closest&&e.target.closest('.gtile');if(tl)setTimeout(()=>{bindDom();backdrop(tl.dataset.game);prev=null;combo=0;const sc=document.getElementById('gscore');if(sc)prev=parseInt(String(sc.textContent).replace(/[^0-9-]/g,''),10)||0;const b=document.getElementById('gsnd');if(b){b.innerHTML=on()?IC.on:IC.off;b.classList.toggle('on',on())}},60)},true);
window.NWFIRE={sfx,tone,on,bossName,place,sync,haunt,pop,sparks,bigCombo,flash,BOSSN,PLACES};
})();
