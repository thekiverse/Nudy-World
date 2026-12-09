/* NUDY WORLD level UI for the DOM / games.js games (round 2, Oct 19 2026; Ki: "10 levels min", bosses at 5 and 10, saved progress).
NWLV gives Whack-a-Monster, Gumbo Drop, Guess the Era, Finish the Bar and Slime Snake the same look as the canvas level kit:
a slam-in LEVEL card with drips and a particle burst, a level-select grid of unlocked levels (localStorage nw-lv-<key>),
a level chip with a progress bar, a pass/fail panel, and an L11 HAUNTED tile while window.NWHAL is on (games that have one). Websites by Ki. */
(function(){if(window.NWLV)return;
const LS={g:k=>{try{return localStorage.getItem(k)}catch(e){return null}},s:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const BANDS=['ZONE 6 NIGHT','SLIME RAIN','RED ALERT','GOLD RUSH'],band=n=>BANDS[Math.min(3,Math.floor((n-1)/3))];
const isBoss=n=>n===5||n===10;
let css=0;function style(){if(css)return;css=1;const s=document.createElement('style');s.textContent=`
.nwlv-o{position:absolute;inset:0;z-index:30;display:flex;align-items:center;justify-content:center;pointer-events:none;overflow:hidden}
.nwlv-o.dim{background:rgba(0,0,0,.62)}
.nwlv-band{position:relative;width:100%;padding:16px 10px 18px;text-align:center;background:linear-gradient(#0e1a0e,#030503);border-top:4px solid var(--c);border-bottom:4px solid var(--c);box-shadow:0 0 40px var(--g),inset 0 0 30px rgba(0,0,0,.6);animation:nwlvIn .45s cubic-bezier(.2,1.5,.4,1) both}
.nwlv-o.hal .nwlv-band{background:linear-gradient(#3a1356,#12041f)}
.nwlv-band .t1{font:15px Anton,Impact,sans-serif;letter-spacing:1.5px;color:#fff;opacity:.92}
.nwlv-band .t2{font:clamp(34px,11vw,52px) Creepster,Anton,Impact,sans-serif;color:var(--c);line-height:1.05;margin:2px 0;-webkit-text-stroke:1.5px #000;text-shadow:0 0 18px var(--g),0 3px 0 #000;animation:nwlvSlam .55s cubic-bezier(.2,1.4,.4,1) both}
.nwlv-band .t0{display:inline-block;font:13px Anton,Impact,sans-serif;letter-spacing:3px;color:#000;background:#ffcf3a;padding:2px 10px;margin-bottom:4px;animation:nwlvBlink .5s steps(2) infinite}
.nwlv-band .tb{font:clamp(20px,6.4vw,28px) Anton,Impact,sans-serif;letter-spacing:1px;color:#fff;text-shadow:0 0 14px rgba(255,60,40,.9),0 2px 0 #000;margin:2px 0 4px}
.nwlv-o.boss .nwlv-band{background:linear-gradient(#2a0606,#070101);padding-top:26px;padding-bottom:26px}
.nwlv-o.boss .nwlv-band::before,.nwlv-o.boss .nwlv-band::after{content:'';position:absolute;left:0;right:0;height:12px;background:repeating-linear-gradient(-45deg,#ffcf3a 0 12px,#111 12px 24px);background-size:34px 12px;animation:nwlvHaz .6s linear infinite}
.nwlv-o.boss .nwlv-band::before{top:4px}.nwlv-o.boss .nwlv-band::after{bottom:4px}
@keyframes nwlvBlink{50%{opacity:.25}}
@keyframes nwlvHaz{to{background-position:34px 0}}
@media (prefers-reduced-motion:reduce){.nwlv-band,.nwlv-band .t2,.nwlv-band .t0,.nwlv-o.boss .nwlv-band::before,.nwlv-o.boss .nwlv-band::after{animation:none}}
.nwlv-band .t3{font:12.5px Anton,Impact,sans-serif;letter-spacing:1px;color:rgba(255,255,255,.85)}
.nwlv-drip{position:absolute;top:100%;width:9px;background:var(--c);border-radius:0 0 6px 6px;animation:nwlvDrip 1.1s ease-out both}
@keyframes nwlvIn{from{transform:translateX(-110%)}to{transform:none}}
@keyframes nwlvSlam{0%{transform:scale(3);opacity:0}60%{transform:scale(.92);opacity:1}100%{transform:scale(1)}}
@keyframes nwlvDrip{from{height:0}to{height:var(--h)}}
@keyframes nwlvShake{0%,100%{transform:none}20%{transform:translate(-6px,3px)}40%{transform:translate(5px,-4px)}60%{transform:translate(-4px,-2px)}80%{transform:translate(3px,4px)}}
.nwlv-shake{animation:nwlvShake .35s linear}
.nwlv-out{transition:opacity .3s;opacity:0}
.nwlv-sel{position:absolute;inset:0;z-index:31;overflow:auto;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:14px 12px;background:radial-gradient(ellipse at 50% 12%,rgba(57,255,20,.22),transparent 60%),linear-gradient(#07120a,#020403)}
.nwlv-sel h4{margin:0;font:clamp(26px,8vw,34px) Creepster,Anton,sans-serif;color:#39ff14;text-shadow:0 0 14px rgba(57,255,20,.6);text-align:center;line-height:1.05}
.nwlv-sel p{margin:0;font:14px Anton,sans-serif;letter-spacing:1px;color:#fff}
.nwlv-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;width:min(340px,92%)}
.nwlv-b{position:relative;aspect-ratio:1/.92;min-height:54px;border-radius:12px;border:2px solid #39ff14;background:#0d1f10;color:#fff;font:26px Anton,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;cursor:pointer;box-shadow:0 0 12px rgba(57,255,20,.25);-webkit-tap-highlight-color:transparent;padding:0}
.nwlv-b small{font:9.5px Anton,sans-serif;letter-spacing:.5px;color:#9dff6a;max-width:94%;overflow:hidden;white-space:nowrap}
.nwlv-b.boss{border-color:#ffcf3a;box-shadow:0 0 12px rgba(255,207,58,.35)}.nwlv-b.boss small{color:#ffcf3a}
.nwlv-b.hal{border-color:#ff9a2e;background:#2a0f3d;box-shadow:0 0 14px rgba(255,140,30,.45)}.nwlv-b.hal small{color:#ffb347}
.nwlv-b:disabled{border-color:#333;background:#121212;color:#444;box-shadow:none;cursor:default}.nwlv-b:disabled small{color:#444}
.nwlv-b:not(:disabled):active{transform:scale(.94)}
.nwlv-pk{width:30px;height:24px}
.nwlv-chip{position:absolute;left:50%;top:6px;transform:translateX(-50%);z-index:20;display:flex;align-items:center;gap:6px;pointer-events:none;font:12px Anton,sans-serif;letter-spacing:.6px;color:#fff}
.nwlv-chip b{font-weight:400;background:rgba(0,0,0,.7);border:1.5px solid var(--c,#39ff14);border-radius:10px;padding:2px 9px;white-space:nowrap}
.nwlv-chip i{display:block;width:min(120px,30vw);height:7px;border-radius:4px;background:rgba(0,0,0,.7);overflow:hidden}
.nwlv-chip i s{display:block;height:100%;width:0;background:var(--c,#39ff14);box-shadow:0 0 8px var(--c,#39ff14);transition:width .25s}
.nwlv-p{position:absolute;inset:0;z-index:32;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.7);padding:16px}
.nwlv-p>div{width:min(330px,94%);text-align:center;background:linear-gradient(#0e1a0e,#030503);border:2px solid var(--c,#39ff14);border-radius:16px;padding:16px 14px;box-shadow:0 0 28px var(--g,rgba(57,255,20,.35));animation:nwlvSlam .45s cubic-bezier(.2,1.4,.4,1) both}
.nwlv-p h4{margin:0 0 6px;font:clamp(26px,8vw,34px) Creepster,Anton,sans-serif;color:var(--c,#39ff14);line-height:1.05}
.nwlv-p p{margin:0 0 12px;color:#e8ffe0;font-size:15px;line-height:1.35}
.nwlv-p .row{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
.nwlv-p button{min-height:44px;padding:8px 14px;border-radius:12px;border:0;font:16px Anton,sans-serif;letter-spacing:.5px;cursor:pointer;background:var(--c,#39ff14);color:#000}
.nwlv-p button.alt{background:#1b2a1b;color:#fff;border:1.5px solid #3c5a3c}
.nwlv-fx{position:absolute;inset:0;z-index:29;pointer-events:none;width:100%;height:100%}
.nwlv-boss{box-shadow:inset 0 0 0 2px #ffcf3a,0 0 22px rgba(255,90,40,.45)!important;border-radius:14px}
@media (prefers-reduced-motion:reduce){.nwlv-band,.nwlv-band .t2,.nwlv-p>div{animation:none}}
`;document.head.appendChild(s)}
function pos(Z){if(getComputedStyle(Z).position==='static')Z.style.position='relative'}
const pumpSVG='<svg class="nwlv-pk" viewBox="0 0 30 24"><defs><radialGradient id="nwlvpg" cx=".5" cy=".4"><stop offset="0" stop-color="#ffb347"/><stop offset="1" stop-color="#a24a08"/></radialGradient></defs><ellipse cx="9" cy="14" rx="7" ry="9" fill="url(#nwlvpg)"/><ellipse cx="21" cy="14" rx="7" ry="9" fill="url(#nwlvpg)"/><ellipse cx="15" cy="14" rx="8" ry="9.5" fill="url(#nwlvpg)"/><rect x="14" y="2" width="2.6" height="5" fill="#3d6b1e"/><path d="M9 11l3 0-1.5-3zM18 11l3 0-1.5-3zM9 16q6 5 12 0q-6 2.5-12 0z" fill="#ffe27a"/></svg>';
function col(o){return o.haunted?['#ff9a2e','rgba(255,140,30,.45)']:o.boss?['#ffcf3a','rgba(255,207,58,.4)']:[o.acc||'#39ff14',o.glow||'rgba(57,255,20,.35)']}
function burst(Z,cols,n){pos(Z);const c=document.createElement('canvas');c.className='nwlv-fx';Z.appendChild(c);const r=Z.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);c.width=r.width*d;c.height=r.height*d;const x=c.getContext('2d');x.scale(d,d);
 const P=[];for(let i=0;i<(n||46);i++){const a=Math.random()*6.283,v=120+Math.random()*320;P.push({x:r.width/2,y:r.height*.45,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,l:0,m:.6+Math.random()*.6,c:cols[i%cols.length],s:2+Math.random()*3.5})}
 let t0=performance.now(),lt=t0;(function f(t){const dt=Math.min(.05,(t-lt)/1e3);lt=t;x.clearRect(0,0,r.width,r.height);x.globalCompositeOperation='lighter';let alive=0;for(const p of P){p.l+=dt;if(p.l>p.m)continue;alive++;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=380*dt;x.globalAlpha=1-p.l/p.m;x.fillStyle=p.c;x.fillRect(p.x-p.s/2,p.y-p.s/2,p.s,p.s)}if(alive&&t-t0<1600)requestAnimationFrame(f);else c.remove()})(t0)}
function shake(Z){Z.classList.remove('nwlv-shake');void Z.offsetWidth;Z.classList.add('nwlv-shake');setTimeout(()=>Z.classList.remove('nwlv-shake'),400)}
/* LEVEL card: o={title,n,boss,haunted,sub,acc,glow,ms}; cb when it has gone */
const TK={'whack-a-monster':'whack','gumbo drop':'gumbo','guess the era':'guess','finish the bar':'bar','slime snake':'snake'};
function card(Z,o,cb){style();pos(Z);const[c,g]=col(o);const el=document.createElement('div');el.className='nwlv-o dim'+(o.haunted?' hal':'')+(o.boss?' boss':'');el.style.setProperty('--c',c);el.style.setProperty('--g',g);
 const F=window.NWFIRE,key=o.key||TK[String(o.title||'').toLowerCase()]||'';
 const nm=o.haunted?'HAUNTED BONUS':o.boss?'BOSS LEVEL '+o.n:'LEVEL '+o.n;
 const sub=o.sub||(o.haunted?'FOG, BATS AND PUMPKINS':o.boss?'BOSS ROUND. BRING IT':band(o.n)+(o.n>1?' · FASTER':''));
 const where=F&&!o.boss&&!o.haunted?' · '+F.place(o.n):'';
 let dr='';for(let i=0;i<9;i++)dr+=`<span class="nwlv-drip" style="left:${(i+.5)/9*100}%;--h:${8+(i*37%5)*6}px;animation-delay:${.25+i*.03}s"></span>`;
 el.innerHTML=`<div class="nwlv-band">${o.boss?'<div class="t0">WARNING · BOSS INCOMING</div>':''}<div class="t1">${(o.title||'').toUpperCase()}${where}</div><div class="t2">${nm}</div>${o.boss&&F?`<div class="tb">${F.bossName(key,o.n)}</div>`:''}<div class="t3">${sub}</div>${dr}</div>`;Z.appendChild(el);
 if(F){F.haunt(Z,!!o.haunted);F.sfx(o.haunted?'haunt':o.boss?'boss':'lvl')}
 if(o.boss&&!o.ms)o={...o,ms:2600};
 setTimeout(()=>{shake(Z);if(!window.NWLOW)burst(Z,[c,'#fff','#ffcf3a'],40)},330);
 const ms=o.ms||(o.n===1&&!o.boss&&!o.haunted?1000:1700);/* Ki Nov 4: opening LEVEL 1 card is short and sits at the top */setTimeout(()=>el.classList.add('nwlv-out'),ms-300);setTimeout(()=>{el.remove();cb&&cb()},ms);return el}
const unl=k=>Math.max(1,Math.min(10,+(LS.g('nw-lv-'+k)||1)));
function save(k,n){if(n>unl(k))LS.s('nw-lv-'+k,String(Math.min(10,n)))}
/* level select: o={key,title,haunted(bool: game has an L11)}; cb(n). Skips straight to level 1 when nothing is unlocked yet */
function select(Z,o,cb){style();pos(Z);const un=unl(o.key),hal=!!(o.haunted&&window.NWHAL);if(un<=1&&!(hal&&un>=10)){cb(1);return null}
 const el=document.createElement('div');el.className='nwlv-sel';let h='';for(let n=1;n<=10;n++){const on=n<=un;h+=`<button class="nwlv-b${isBoss(n)?' boss':''}" data-n="${n}" ${on?'':'disabled'}>${n}<small>${on?(isBoss(n)?'BOSS':band(n)):'LOCKED'}</small></button>`}
 if(hal){const on=un>=10;h+=`<button class="nwlv-b hal" data-n="11" ${on?'':'disabled'}>${on?pumpSVG:'11'}<small>${on?'HAUNTED':'BEAT L10'}</small></button>`}
 el.innerHTML=`<h4>${(o.title||'').toUpperCase()}</h4><p>PICK A LEVEL</p><div class="nwlv-grid">${h}</div>`;Z.appendChild(el);
 el.addEventListener('click',e=>{const b=e.target.closest('.nwlv-b');if(!b||b.disabled)return;e.stopPropagation();el.remove();cb(+b.dataset.n)});
 const f=el.querySelector('.nwlv-b:not(:disabled):last-of-type')||el.querySelector('.nwlv-b');f&&f.focus({preventScroll:true});return el}
/* chip: returns {set(n,k,opts)} where k = 0..1 progress */
function chip(Z,o){style();pos(Z);const el=document.createElement('div');el.className='nwlv-chip';el.innerHTML='<b></b><i><s></s></i>';Z.appendChild(el);const b=el.querySelector('b'),s=el.querySelector('s');
 return{el,set(n,k,txt){const hal=n===11,bs=isBoss(n),c=hal?'#ff9a2e':bs?'#ffcf3a':(o&&o.acc)||'#39ff14';/* perf (Ki 6:47 AM Oct 20): the level chip is set every frame; touch the page only when its colour, words or bar width actually change */const t2=txt||(hal?'HAUNTED BONUS':(bs?'BOSS ':'LV ')+n+'/10'),w2=Math.round(Math.max(0,Math.min(1,k||0))*100)+'%';if(el._c!==c){el._c=c;el.style.setProperty('--c',c)}if(b.textContent!==t2)b.textContent=t2;if(s._w!==w2){s._w=w2;s.style.width=w2}},hide(v){el.style.display=v?'none':''},remove(){el.remove()}}}
/* panel: o={title,text,win,buttons:[[label,cb,alt]]} */
function panel(Z,o){style();pos(Z);const[c,g]=o.win?['#39ff14','rgba(57,255,20,.4)']:o.boss?['#ffcf3a','rgba(255,207,58,.4)']:['#ff4b3a','rgba(255,70,50,.4)'];const el=document.createElement('div');el.className='nwlv-p';el.style.setProperty('--c',o.c||c);el.style.setProperty('--g',g);
 el.innerHTML=`<div><h4>${o.title}</h4><p>${o.text}</p><div class="row">${o.buttons.map((b,i)=>`<button class="${b[2]?'alt':''}" data-i="${i}">${b[0]}</button>`).join('')}</div></div>`;Z.appendChild(el);
 el.addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(!b)return;e.stopPropagation();el.remove();o.buttons[+b.dataset.i][1]()});const f=el.querySelector('button');f&&f.focus({preventScroll:true});if(o.win&&!window.NWLOW)burst(Z,['#39ff14','#ffcf3a','#fff'],60);return el}
window.NWLV={card,select,chip,panel,burst,shake,unl,save,isBoss,band,pumpSVG};
})();
