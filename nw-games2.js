/* NW games pass 4 (Ki 1:37 AM Oct 16 2026; round 2 Oct 19: all four games get 10 levels, boss rounds at 5 and 10, level select and saved progress through NWLV in nw-lvui.js): Whack-a-Monster with clear rules + a real diamond, Gumbo Drop with a real pot on a detailed kitchen table, Guess the Era mixed (covers, dates, facts, real song clips with a skip on timeout), Finish the Bar with whole real lines. Drawn art only, no emoji. Websites by Ki. */
(function(){
const TAU=Math.PI*2;
let css=false;function style(){if(css)return;css=true;const s=document.createElement('style');s.textContent=`
.wk{display:flex;flex-direction:column;align-items:center;gap:10px;width:100%;padding:8px 10px 14px;min-height:calc(100dvh - 60px);border-radius:14px 14px 0 0;background-color:#000;background-image:linear-gradient(180deg,rgba(0,0,0,.64),rgba(0,0,0,.5) 38%,rgba(0,0,0,.5) 70%,rgba(0,0,0,.68)),var(--wkbg,none);background-size:cover;background-position:center bottom;transition:background-image .3s}
.wk-rules{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px;width:min(420px,96vw)}
.wk-r{display:flex;align-items:center;gap:6px;background:#0d140d;border:2px solid #2b5a1f;border-radius:14px;padding:6px 8px;color:#fff;font-family:Anton,var(--ui),sans-serif;line-height:1}
.wk-r svg{flex:none}.wk-r b{font-weight:400;font-size:15px;letter-spacing:.5px}.wk-r small{display:block;font-size:13px;margin-top:3px;color:#9f9}
.wk-r.no{border-color:#4aa3ff;background:#07121d}.wk-r.no small{color:#ff6b6b}
.wk-time{font-family:Anton,sans-serif;font-size:30px;color:#ff2d3a;min-width:44px;text-align:center;text-shadow:0 0 10px rgba(255,45,58,.6)}
.wk-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;width:min(420px,94vw)}
.wk-h{position:relative;aspect-ratio:1/1.05;border:0;padding:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
.wk-pit{position:absolute;left:4%;right:4%;bottom:4%;height:34%;border-radius:50%;background:radial-gradient(ellipse at 50% 40%,#000 0 52%,#14200f 60%,#3b2a17 72%,#5a4024 84%,#2a1c0d 100%);box-shadow:0 6px 10px rgba(0,0,0,.6)}
.wk-win{position:absolute;left:0;right:0;top:0;bottom:21%;overflow:hidden;border-radius:0 0 46% 46%/0 0 22% 22%}
.wk-pop{position:absolute;left:8%;right:8%;bottom:0;height:92%;transform:translateY(105%);transition:transform .13s ease-out}
.wk-h.up .wk-pop{transform:translateY(8%)}
.wk-pop svg{width:100%;height:100%;display:block;filter:drop-shadow(0 4px 6px rgba(0,0,0,.5))}
.wk-pop .wk-d{display:none}.wk-h.dia .wk-pop .wk-d{display:block}.wk-h.dia .wk-pop .wk-m{display:none}
.wk-lip{position:absolute;left:4%;right:4%;bottom:4%;height:17%;border-radius:0 0 50% 50%/0 0 100% 100%;background:linear-gradient(#4a3420,#24170a);box-shadow:inset 0 3px 0 rgba(255,255,255,.08)}
.wk-h.hit .wk-pop{filter:brightness(1.8)}
.wk-f{position:absolute;left:50%;top:10%;transform:translateX(-50%);font-family:Anton,sans-serif;font-size:26px;pointer-events:none;animation:wkf .7s ease-out forwards;text-shadow:0 2px 0 #000}
.wk-f.p{color:#7cff3a}.wk-f.m{color:#ff3b3b}
@keyframes wkf{to{transform:translate(-50%,-40px);opacity:0}}
.wk-goal{display:flex;align-items:center;gap:8px;width:min(420px,94vw);font:13px Anton,sans-serif;letter-spacing:.6px;color:#fff}.wk-goal b{font-weight:400;white-space:nowrap}.wk-goal i{flex:1;height:9px;border-radius:5px;background:#0d140d;border:1px solid #2b5a1f;overflow:hidden}.wk-goal s{display:block;height:100%;width:0;background:linear-gradient(90deg,#1fae00,#39ff14);box-shadow:0 0 10px #39ff14;transition:width .2s}.wk-goal.done s{background:linear-gradient(90deg,#d8a100,#ffcf3a)}.wk-goal.done #wtg{color:#ffcf3a}
.wk-bossy .wk-pit{box-shadow:0 0 16px rgba(255,60,40,.55),0 6px 10px rgba(0,0,0,.6)}.wk-bossy #wlv{color:#ffcf3a}
.wk-note{color:#cfc;font-size:13.5px;margin:0;text-align:center}.wk-kb{display:block;color:#8a8;font-size:12px;margin-top:3px}@media (pointer:coarse){.wk-kb{display:none}}
.wk,.wk-h{touch-action:manipulation;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.wk-h img{pointer-events:none;-webkit-user-drag:none}
.gq{width:min(520px,100%);padding:12px 14px 16px;display:flex;flex-direction:column;gap:10px;max-height:100%;overflow:hidden}
.gq .qn{font-family:var(--ui);letter-spacing:2px;color:#9a9a9a;font-size:12.5px;display:flex;justify-content:space-between}
.gq .qkind{display:inline-block;background:var(--gacc,#7cff3a);color:#000;font-family:var(--ui);font-size:12px;letter-spacing:1px;padding:3px 10px;border-radius:999px;align-self:flex-start}
.gq .gqq{font-family:var(--ui);font-size:clamp(22px,6.4vw,30px);line-height:1.12;color:#fff}
.gq .crop{width:min(270px,62vw);margin:0 auto}
.gq .qopts button{min-height:58px;font-size:15px;line-height:1.2}
.gq .bar-l{font-size:clamp(21px,6vw,27px);line-height:1.25;color:#fff;font-weight:800;border-left:5px solid var(--gacc,#ff3b3b);padding:6px 0 6px 12px;background:rgba(255,255,255,.04);border-radius:0 12px 12px 0}
.gq .bar-l small{display:block;font-size:12.5px;font-weight:400;letter-spacing:1px;color:#aaa;margin-top:6px;font-family:var(--ui)}
.gq .bar-o{display:grid;grid-template-columns:1fr;gap:8px}
.gq .bar-o button{min-height:50px;border-radius:12px;border:2px solid #333;background:#141414;color:#fff;font-weight:700;font-size:15px;padding:8px 12px;text-align:left;line-height:1.25}
.gq .bar-o button.ok{background:#1f7a1f;border-color:#7cff3a}.gq .bar-o button.no{background:#7a1f1f;border-color:#ff4a4a}
.gq .src{font-size:11.5px;color:#888;text-align:center}.gq .src a{color:#aaa}
.gq .clip{position:relative;width:min(300px,78vw);aspect-ratio:16/9;margin:0 auto;border-radius:14px;overflow:hidden;background:#000;border:3px solid var(--gacc,#0fa3a3)}
.gq .clip iframe,.gq .clip>div{position:absolute;inset:0;width:100%;height:100%;border:0}
.gq .clip .cov{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;background:radial-gradient(circle at 50% 50%,#1b1b1b 0 18%,#050505 19% 21%,#151515 22% 30%,#060606 31% 33%,#141414 34% 42%,#050505 43%);color:#fff;z-index:2}
.gq .clip .cov .lbl{width:22%;aspect-ratio:1;border-radius:50%;background:var(--gacc,#0fa3a3);box-shadow:0 0 0 3px #000 inset}
.gq .clip.spin .cov .lbl{animation:gqspin 1.2s linear infinite}
@keyframes gqspin{to{transform:rotate(360deg)}}
.gq .clip .cov b{font-family:var(--ui);font-weight:400;letter-spacing:1px;font-size:13px;background:rgba(0,0,0,.6);padding:2px 8px;border-radius:8px}
.gq .row{display:flex;gap:8px;justify-content:center}
.gq .row .btn{min-height:44px}.gq .btn[disabled]{opacity:.45}
`;document.head.appendChild(s)}

/* ---------- drawn sprites (SVG) ---------- */
let defsDone=false;function defs(){if(defsDone)return'';defsDone=true;return`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<radialGradient id="wkg" cx="38%" cy="30%" r="75%"><stop offset="0" stop-color="#e6ffd2"/><stop offset=".28" stop-color="#7cff3a"/><stop offset=".7" stop-color="#1fa806"/><stop offset="1" stop-color="#0a4400"/></radialGradient>
<linearGradient id="wkb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff4a4a"/><stop offset="1" stop-color="#7a0006"/></linearGradient>
<radialGradient id="wke" cx="45%" cy="40%" r="60%"><stop offset="0" stop-color="#fff2a0"/><stop offset=".35" stop-color="#ff3b1f"/><stop offset="1" stop-color="#5a0000"/></radialGradient>
<linearGradient id="wkd1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f2fdff"/><stop offset=".5" stop-color="#8fe3ff"/><stop offset="1" stop-color="#2a8fd6"/></linearGradient>
<linearGradient id="wkd2" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9f3ff"/><stop offset="1" stop-color="#1d6fb8"/></linearGradient>
<radialGradient id="wkdg" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="rgba(160,230,255,.75)"/><stop offset="1" stop-color="rgba(160,230,255,0)"/></radialGradient>
</defs></svg>`}
function MON(sz){return`<img class="wk-m" src="img/ea-mon-pop.webp?v=1" ${sz?`width="${sz}" height="${sz}"`:'width="135" height="150"'} alt="" draggable="false" aria-hidden="true">`}
/* Nudy decoy: one swappable file, img/nudy-pop.png (placeholder until Ki sends his photo) */
function DIA(sz){return`<img class="wk-d" src="img/nudy-pop.png?v=2" ${sz?`width="${sz}" height="${sz}"`:'width="135" height="150"'} alt="" draggable="false" aria-hidden="true">`}

/* ---------- WHACK-A-MONSTER ---------- */
/* bp5h: every level plays on its own Zone 6 backdrop (img/wk/wk-<n>.webp), built from the site's real painted art pieces + the real EA Monster cover on the boss rounds */
function whack(h){style();const{Q,D,N,Z,I,H,J,O,nt}=h;Q.textContent="Whack-a-Monster";D.style.setProperty("--gacc","#39ff14");N.hidden=true;
 const t=document.createElement('div');t.className='wk';
 t.innerHTML=defs()+`<div class="wk-rules"><div class="wk-r ok">${MON(44)}<span><b>SMACK THE MONSTER</b><small>+1 each</small></span></div><div class="wk-time" id="wtime">30</div><div class="wk-r no">${DIA(40)}<span><b>DON'T HIT NUDY</b><small>&minus;3 each</small></span></div></div>
 <div class="wk-grid">${Array.from({length:9},(_,i)=>`<button class="wk-h" data-h="${i}" aria-label="hole ${i+1}"><span class="wk-pit"></span><span class="wk-win"><span class="wk-pop">${MON()}${DIA()}</span></span><span class="wk-lip"></span></button>`).join('')}</div>
 <div class="wk-goal"><b id="wlv">LEVEL 1</b><i><s id="wbar"></s></i><b id="wtg">0 / 6</b></div>
 <p class="wk-note">Whack the monster. Don't hit Nudy! <span class="wk-kb">Laptop: keys 1-9 or Q W E / A S D / Z X C</span></p>`;
 Z.appendChild(t);const holes=[...t.querySelectorAll('.wk-h')];let sc=0,left=30,on=false,tm=[],iv,pops=0;
 const float=(el,txt,cls)=>{const f=document.createElement('span');f.className='wk-f '+cls;f.textContent=txt;el.appendChild(f);setTimeout(()=>f.remove(),720)};
 /* KV-505 (Ki 8:08 PM Oct 17: "when I hit the monsters... it was glitching"): one timer per hole, no reuse of a hole while it is still sinking (no monster/Nudy swap mid-animation), one hit per pop, generous touch hitbox, keys 1-9 / QWE-ASD-ZXC on laptop */
 const now=()=>performance.now();const FINE617=!!(window.matchMedia&&matchMedia('(hover:hover) and (pointer:fine)').matches);/* r4: laptop mouse = longer stay, bigger hitbox, a click that lands as the monster starts sinking still counts (Ki: "I gotta double click") */
 function down(d){clearTimeout(d._t);d.classList.remove('up');d._dn=now()}
 /* round 2: 10 levels (Ki: "10 levels min"). Each level is a timed round with a hit target; pops get faster and Nudy shows up more. Boss levels 5 and 10: monsters pop in pairs. */
 const LVN=[6,8,10,12,15,14,16,18,20,24,26],LVP=n=>({n,boss:n===5||n===10,dur:n===5||n===10?30:25,target:LVN[n-1],gap:Math.max(240,720-n*42),stay:Math.max(470,1150-n*62),dia:.16+n*.016});let P=LVP(1),tot=0,lv=1;
 function one(){const free=holes.filter(d=>!d.classList.contains('up')&&now()-(d._dn||0)>260);if(!free.length)return;const d=nt(free);pops++;const dia=pops===3||pops===7||(pops>7&&Math.random()<P.dia);d.classList.toggle('dia',dia);d.dataset.dia=dia?1:'';d.classList.remove('hit');d._hit=0;void d.offsetWidth;d.classList.add('up');const el=P.dur-left,stay=(Math.max(420,P.stay-el*8)+(dia?350:0))*(FINE617?1.4:1);clearTimeout(d._t);d._t=setTimeout(()=>down(d),stay)}
 function pop(){if(!on)return;one();if(P.boss&&Math.random()<.65)one();tm.push(setTimeout(pop,Math.max(220,P.gap-(P.dur-left)*6)*O(.75,1.2)))}
 function whackHole(d){if(!d||!on||(!d.classList.contains('up')&&!(now()-(d._dn||0)<420))||d._hit)return;d._hit=1;d.classList.add('hit');const dia=!!d.dataset.dia;sc=Math.max(0,sc+(dia?-3:1));I(tot+sc);goal();float(d,dia?'-3':'+1',dia?'m':'p');navigator.vibrate&&navigator.vibrate(dia?90:18);clearTimeout(d._t);d._t=setTimeout(()=>down(d),140)}
 function pick(e){let d=e.target.closest&&e.target.closest('.wk-h');if(d&&(d.classList.contains('up')||now()-(d._dn||0)<420)&&!d._hit)return d;let best=null,bd=1e9;for(const h of holes){if((!h.classList.contains('up')&&!(now()-(h._dn||0)<420))||h._hit)continue;const r=h.getBoundingClientRect(),pad=FINE617?32:14;if(e.clientX<r.left-pad||e.clientX>r.right+pad||e.clientY<r.top-pad||e.clientY>r.bottom+pad)continue;const dd=Math.hypot(e.clientX-(r.left+r.right)/2,e.clientY-(r.top+r.bottom)/2);if(dd<bd){bd=dd;best=h}}return best||d}
 t.addEventListener('pointerdown',e=>{if(!on)return;e.preventDefault();whackHole(pick(e))});
 t.addEventListener('click',e=>{if(e.target.closest('.wk-h'))e.preventDefault()});
 t.addEventListener('contextmenu',e=>e.preventDefault());
 const KM={1:6,2:7,3:8,4:3,5:4,6:5,7:0,8:1,9:2,q:0,w:1,e:2,a:3,s:4,d:5,z:6,x:7,c:8};
 const onKey=e=>{if(!on||!t.isConnected)return;const k=KM[e.key&&e.key.toLowerCase()];if(k===undefined)return;e.preventDefault();whackHole(holes[k])};document.addEventListener('keydown',onKey);
 const $=s=>t.querySelector(s);function goal(){$('#wlv').textContent=(P.boss?'BOSS ':'LEVEL ')+lv;$('#wtg').textContent=sc+' / '+P.target;$('#wbar').style.width=Math.min(100,sc/P.target*100)+'%';t.querySelector('.wk-goal').classList.toggle('done',sc>=P.target)}
 function go(n){lv=n;P=LVP(n);t.style.setProperty('--wkbg','url(img/r4/wk-ea-'+((n-1)%5+1)+'.webp?v=1)');if(n<11){const im=new Image();im.src='img/r4/wk-ea-'+(n%5+1)+'.webp?v=1'}/* r4 (Ki 6:17 PM: "what album is this game based on"): every level plays over the real EA Monster cover, a different part of it each level */sc=0;left=P.dur;$('#wtime').textContent=left;t.classList.toggle('nwlv-boss',P.boss);t.classList.toggle('wk-bossy',P.boss);goal();NWLV.card(Z,{title:'Whack-a-Monster',n,boss:P.boss,haunted:n===11,sub:P.boss?'MONSTERS POP IN PAIRS · HIT '+P.target:'HIT '+P.target+' IN '+P.dur+' SECONDS'},start)}
 function pickLv(){NWLV.select(Z,{key:'whack',haunted:1,title:'Whack-a-Monster'},n=>{tot=0;I(0);go(n)})}
 function start(){if(!t.isConnected)return;pops=0;on=true;$('#wtime').textContent=left;pop();clearInterval(iv);iv=setInterval(()=>{left--;$('#wtime').textContent=left;if(left<=0)end()},1000)}
 function end(){on=false;clearInterval(iv);tm.forEach(clearTimeout);tm=[];holes.forEach(down);
  if(sc>=P.target){tot+=sc;I(tot);NWLV.save('whack',lv+1);if(lv<10||(lv===10&&window.NWHAL)){go(lv+1);return}const b=J('whack',tot);NWLV.panel(Z,{win:1,title:lv===11?'Haunted bonus cleared!':'All 10 cleared!',text:`Both boss rounds down. ${tot} points${b?' \u2014 new best!':''}`,buttons:[['Play again',()=>{tot=0;I(0);go(1)}],['Levels',pickLv,1]]});return}
  const b=J('whack',tot+sc);NWLV.panel(Z,{boss:P.boss,title:'Time!',text:`${sc} of ${P.target} on ${P.boss?'boss ':''}level ${lv}. Total ${tot+sc}${b?' \u2014 new best!':''}`,buttons:[['Retry level '+lv,()=>{I(tot);go(lv)}],['Levels',pickLv,1]]})}
 H('Whack-a-Monster','Smack the monster. Don\u2019t hit Nudy.','Start',pickLv);
 return()=>{on=false;clearInterval(iv);tm.forEach(clearTimeout);holes.forEach(d=>clearTimeout(d._t));document.removeEventListener('keydown',onKey)}}

/* ---------- GUMBO DROP: kitchen table + real pot ---------- */
function rrect(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function paisley(x,cx,cy,s,rot,ink){x.save();x.translate(cx,cy);x.rotate(rot);x.strokeStyle=ink;x.fillStyle=ink;x.lineWidth=Math.max(1,s*.08);
 x.beginPath();x.moveTo(0,-s);x.bezierCurveTo(s*.9,-s*.6,s*.9,s*.7,0,s*.75);x.bezierCurveTo(-s*.75,s*.75,-s*.8,-s*.1,-s*.15,-s*.25);x.bezierCurveTo(s*.2,-s*.35,s*.15,-s*.75,0,-s);x.stroke();
 x.beginPath();x.arc(s*.05,s*.25,s*.25,0,TAU);x.stroke();x.beginPath();x.arc(s*.05,s*.25,s*.08,0,TAU);x.fill();
 for(let i=0;i<6;i++){const a=-1.2+i*.5;x.beginPath();x.arc(Math.cos(a)*s*.95,Math.sin(a)*s*.95+s*.05,s*.07,0,TAU);x.fill()}x.restore()}
const GP=new Image();GP.decoding='async';GP.src='img/gumbo-props.webp?v=1';const GPC={"snake": [0, 0, 420, 191], "pancakes": [422, 0, 170, 104], "peaches": [594, 0, 165, 112], "shrimp": [761, 0, 140, 99], "money": [0, 193, 150, 89], "pepper": [152, 193, 110, 92], "wine": [264, 193, 60, 189]};
function kitchen(w,h,tableY){const c=document.createElement('canvas');const dpr=Math.min(window.devicePixelRatio||1,2);c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);const x=c.getContext('2d');x.scale(dpr,dpr);
 /* tiled wall */x.fillStyle='#d9c7a6';x.fillRect(0,0,w,tableY);const tw=38,th=19;for(let r=0;r*th<tableY;r++){const off=(r%2)*tw/2;for(let k=-1;k*tw<w+tw;k++){const X=k*tw+off,Y=r*th;const g=x.createLinearGradient(0,Y,0,Y+th);g.addColorStop(0,'#f3e8d2');g.addColorStop(1,'#d8c6a4');x.fillStyle=g;rrect(x,X+1,Y+1,tw-2,th-2,3);x.fill();x.fillStyle='rgba(255,255,255,.35)';x.fillRect(X+4,Y+3,tw-14,2)}}
 /* warm light + vignette */let g=x.createRadialGradient(w*.5,-h*.05,10,w*.5,0,h*.9);g.addColorStop(0,'rgba(255,214,150,.35)');g.addColorStop(1,'rgba(40,20,5,.55)');x.fillStyle=g;x.fillRect(0,0,w,tableY);
 /* utensil rail */const ry=h*.07;x.fillStyle='#8a8f96';x.fillRect(w*.08,ry,w*.84,5);x.fillStyle='#5b6067';x.fillRect(w*.08,ry+5,w*.84,2);
 const ut=[['ladle',.18],['whisk',.32],['spoon',.46],['spatula',.6],['ladle',.74],['spoon',.86]];ut.forEach(([k,p])=>{const X=w*p;x.strokeStyle='#4b4f55';x.lineWidth=1.5;x.beginPath();x.moveTo(X,ry+3);x.lineTo(X,ry+12);x.stroke();
  const L=h*.11;const mg=x.createLinearGradient(X-6,0,X+6,0);mg.addColorStop(0,'#6c7178');mg.addColorStop(.5,'#e3e6ea');mg.addColorStop(1,'#70757c');x.fillStyle=mg;x.strokeStyle=mg;
  if(k==='spoon'){x.fillStyle=k==='spoon'?'#9a6a3a':mg;x.fillRect(X-2,ry+12,4,L);x.beginPath();x.ellipse(X,ry+12+L+8,7,11,0,0,TAU);x.fill()}
  else if(k==='ladle'){x.fillRect(X-2,ry+12,4,L);x.beginPath();x.arc(X,ry+12+L+6,10,0,Math.PI);x.fill()}
  else if(k==='whisk'){x.fillStyle='#2b2b2b';x.fillRect(X-3,ry+12,6,L*.45);x.lineWidth=1.2;for(let i=-3;i<=3;i++){x.beginPath();x.moveTo(X,ry+12+L*.45);x.quadraticCurveTo(X+i*4,ry+12+L*.9,X,ry+12+L*1.15);x.stroke()}}
  else{x.fillStyle='#2b2b2b';x.fillRect(X-2,ry+12,4,L*.6);x.fillStyle=mg;rrect(x,X-8,ry+12+L*.6,16,22,3);x.fill()}});
 /* spice shelf */const sy=h*.3;x.fillStyle='rgba(0,0,0,.25)';x.fillRect(w*.04,sy+10,w*.92,8);const wg=x.createLinearGradient(0,sy,0,sy+10);wg.addColorStop(0,'#9b6a3d');wg.addColorStop(1,'#5e3b1c');x.fillStyle=wg;x.fillRect(w*.04,sy,w*.92,10);
 const jars=[['CAJUN','#b5381f'],['FILÉ','#6c7a2c'],['BAY LEAF','#5b7a3a'],['CAYENNE','#c2401c'],['THYME','#7a8a4a'],['PAPRIKA','#a3281c'],['SALT','#e8e2d4']];const jw=Math.min(38,(w*.86)/jars.length-6);jars.forEach(([lab,col],i)=>{const X=w*.07+i*(jw+6),H=jw*1.35,Y=sy-H;
  const gg=x.createLinearGradient(X,0,X+jw,0);gg.addColorStop(0,'rgba(255,255,255,.25)');gg.addColorStop(.3,'rgba(255,255,255,.08)');gg.addColorStop(1,'rgba(0,0,0,.25)');x.fillStyle=col;rrect(x,X,Y+6,jw,H-6,5);x.fill();x.fillStyle=gg;rrect(x,X,Y+6,jw,H-6,5);x.fill();
  x.fillStyle='#2a2a2a';rrect(x,X+2,Y,jw-4,8,2);x.fill();x.fillStyle='#f4ead2';x.fillRect(X+3,Y+H*.42,jw-6,H*.3);x.fillStyle='#3a1a0a';x.font=`700 ${Math.max(6,jw*.2)}px Arial,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(lab,X+jw/2,Y+H*.57,jw-7)});
 /* string of dried red peppers hanging right */for(let i=0;i<6;i++){const X=w*.9+Math.sin(i)*3,Y=h*.36+i*14;x.fillStyle=i%2?'#b3121a':'#d4241a';x.beginPath();x.ellipse(X,Y,5,9,.3,0,TAU);x.fill();x.fillStyle='#3b6d1f';x.fillRect(X-1,Y-11,2,4)}
 /* table edge + red bandana tablecloth */const ty=tableY;const tg=x.createLinearGradient(0,ty,0,h);tg.addColorStop(0,'#c8141c');tg.addColorStop(.4,'#a50f17');tg.addColorStop(1,'#5e050a');x.fillStyle=tg;x.fillRect(0,ty,w,h-ty);
 x.save();x.beginPath();x.rect(0,ty,w,h-ty);x.clip();for(let r=0;r<8;r++)for(let k=0;k<Math.ceil(w/58)+2;k++){const X=k*58+(r%2)*29-10,Y=ty+12+r*38;paisley(x,X,Y,13,(k+r)%3*.8+.3,'rgba(255,255,255,.75)');x.fillStyle='rgba(0,0,0,.5)';x.beginPath();x.arc(X+28,Y+18,3,0,TAU);x.fill()}
 for(let k=0;k<w;k+=10){x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.arc(k,ty+5,1.6,0,TAU);x.fill()}x.restore();
 /* fold shading */for(let k=0;k<5;k++){const X=w*(.1+k*.2);const fg=x.createLinearGradient(X-20,0,X+20,0);fg.addColorStop(0,'rgba(0,0,0,0)');fg.addColorStop(.5,'rgba(0,0,0,.18)');fg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=fg;x.fillRect(X-20,ty,40,h-ty)}
 x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,ty,w,4);x.fillStyle='rgba(255,255,255,.12)';x.fillRect(0,ty+4,w,2);
 /* KV-503 #13/19: the table matches the GUMBO cover (snake, pancakes, peaches, shrimp, money, peppers, wine), cut from the real album art */
 if(GP.complete&&GP.naturalWidth){const by=ty+8,TH=h-ty,sc=Math.min(1,w/760),dp=(k,cx,cy,ww,sq)=>{const[a1,b1,c1,d1]=GPC[k],hh=ww*d1/c1*(sq||1);x.save();x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(cx,cy+hh*.42,ww*.46,Math.max(4,hh*.16),0,0,TAU);x.fill();x.drawImage(GP,a1,b1,c1,d1,cx-ww/2,cy-hh/2,ww,hh);x.restore()};
  dp('snake',w*.5,by+TH*.42,Math.min(w*.5,430),.55);
  dp('pancakes',w*.2,by+TH*.3,Math.min(w*.2,170)*1,.62);dp('peaches',w*.8,by+TH*.3,Math.min(w*.2,165),.62);
  dp('money',w*.08,by+TH*.62,Math.min(w*.16,140),.6);dp('shrimp',w*.92,by+TH*.62,Math.min(w*.15,130),.6);
  if(w>560){dp('pepper',w*.68,by+TH*.66,Math.min(w*.1,100),.62);dp('pancakes',w*.32,by+TH*.7,Math.min(w*.11,110),.62)}
  const wh=TH*.86,[a2,b2,c2,d2]=GPC.wine,ww2=wh*c2/d2;x.drawImage(GP,a2,b2,c2,d2,w*(w>560?.155:.3)-ww2/2,ty+TH*.08,ww2,wh);
  return c}
 /* props on the cloth: cutting board with sausage, bowl of rice, hot sauce */const by=ty+16;
 x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(w*.12,by+26,w*.1,8,0,0,TAU);x.fill();const bg2=x.createLinearGradient(0,by,0,by+20);bg2.addColorStop(0,'#d9a066');bg2.addColorStop(1,'#9a6332');x.fillStyle=bg2;rrect(x,w*.03,by+4,w*.18,18,5);x.fill();for(let i=0;i<4;i++){x.fillStyle='#7a1e14';x.beginPath();x.ellipse(w*.06+i*w*.035,by+11,6,4,0,0,TAU);x.fill();x.fillStyle='#d98a7a';x.beginPath();x.ellipse(w*.06+i*w*.035,by+10,4,2.5,0,0,TAU);x.fill()}
 x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(w*.88,by+28,w*.08,7,0,0,TAU);x.fill();const bw=x.createLinearGradient(w*.81,0,w*.95,0);bw.addColorStop(0,'#e9e4da');bw.addColorStop(.5,'#ffffff');bw.addColorStop(1,'#bdb6a8');x.fillStyle=bw;x.beginPath();x.moveTo(w*.81,by+8);x.quadraticCurveTo(w*.88,by+34,w*.95,by+8);x.closePath();x.fill();x.fillStyle='#f7f3ea';x.beginPath();x.ellipse(w*.88,by+8,w*.07,6,0,0,TAU);x.fill();x.fillStyle='rgba(200,190,170,.7)';for(let i=0;i<14;i++){x.beginPath();x.ellipse(w*.835+Math.random()*w*.09,by+5+Math.random()*5,1.6,.9,Math.random()*3,0,TAU);x.fill()}
 x.fillStyle='#9e1b12';rrect(x,w*.76,by-24,10,32,3);x.fill();x.fillStyle='#e8d9b0';x.fillRect(w*.76+1,by-14,8,10);x.fillStyle='#f4f4f4';x.fillRect(w*.76+3,by-30,4,7);
 return c}
function pot(x,S,E,PW,t,caught){const ph=PW*.42;
 /* shadow */x.fillStyle='rgba(0,0,0,.4)';x.beginPath();x.ellipse(S,E+ph+6,PW*.56,10,0,0,TAU);x.fill();
 /* handles */for(const s of[-1,1]){const hx=S+s*(PW/2+2);x.strokeStyle='#1d1e21';x.lineWidth=7;x.beginPath();x.moveTo(hx,E+10);x.quadraticCurveTo(hx+s*20,E+12,hx+s*20,E+24);x.quadraticCurveTo(hx+s*20,E+34,hx,E+34);x.stroke();x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=1.5;x.beginPath();x.moveTo(hx+s*4,E+13);x.quadraticCurveTo(hx+s*17,E+15,hx+s*17,E+24);x.stroke();x.fillStyle='#9aa0a7';for(const yy of[E+12,E+32]){x.beginPath();x.arc(hx-s*3,yy,2.4,0,TAU);x.fill()}}
 /* body (brushed steel) */const bg=x.createLinearGradient(S-PW/2,0,S+PW/2,0);bg.addColorStop(0,'#2a2c30');bg.addColorStop(.12,'#5c6067');bg.addColorStop(.3,'#cfd3d8');bg.addColorStop(.42,'#f2f4f6');bg.addColorStop(.58,'#9a9fa6');bg.addColorStop(.85,'#4a4e54');bg.addColorStop(1,'#1f2124');x.fillStyle=bg;
 x.beginPath();x.moveTo(S-PW/2,E);x.lineTo(S-PW/2+4,E+ph);x.ellipse(S,E+ph,PW/2-4,PW*.07,0,Math.PI,0,true);x.lineTo(S+PW/2,E);x.closePath();x.fill();
 x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=1;for(let i=1;i<14;i++){const yy=E+ph*i/14;x.beginPath();x.moveTo(S-PW/2+2,yy);x.lineTo(S+PW/2-2,yy);x.stroke()}
 x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=2;x.beginPath();x.ellipse(S,E+ph*.22,PW/2-1,PW*.06,0,0,Math.PI);x.stroke();x.strokeStyle='rgba(255,255,255,.4)';x.lineWidth=1;x.beginPath();x.ellipse(S,E+ph*.22+2,PW/2-1,PW*.06,0,0,Math.PI);x.stroke();
 /* gumbo surface */const rw=PW/2,rh=PW*.13;x.save();x.beginPath();x.ellipse(S,E,rw-4,rh-3,0,0,TAU);x.clip();const sg=x.createRadialGradient(S-rw*.2,E-rh*.3,2,S,E,rw);sg.addColorStop(0,'#a35a1e');sg.addColorStop(.55,'#7a3d12');sg.addColorStop(1,'#3e1d06');x.fillStyle=sg;x.fillRect(S-rw,E-rh,rw*2,rh*2);
 x.fillStyle='rgba(255,190,90,.25)';x.beginPath();x.ellipse(S-rw*.3,E-rh*.35,rw*.35,rh*.22,-.1,0,TAU);x.fill();
 const bits=Math.min(18,6+caught);for(let i=0;i<bits;i++){const a=i*2.39996,rr=Math.sqrt((i+.5)/bits)*.82,bx=S+Math.cos(a)*rw*rr,by=E+Math.sin(a)*rh*rr*.9+Math.sin(t/400+i)*1.2;const k=i%4;
  if(k===0){x.strokeStyle='#ff8a5c';x.lineWidth=4;x.lineCap='round';x.beginPath();x.arc(bx,by,5,.4,4.4);x.stroke();x.strokeStyle='#fff0e0';x.lineWidth=1;x.beginPath();x.arc(bx,by,5,1,2.2);x.stroke()}
  else if(k===1){x.fillStyle='#6b1a10';x.beginPath();x.ellipse(bx,by,6,3.6,0,0,TAU);x.fill();x.fillStyle='#c97a68';x.beginPath();x.ellipse(bx,by-.5,4.2,2.2,0,0,TAU);x.fill();x.fillStyle='#fff';x.fillRect(bx-1,by-1,1.5,1.2)}
  else if(k===2){x.fillStyle='#3d7a22';x.beginPath();x.ellipse(bx,by,4.5,3,0,0,TAU);x.fill();x.fillStyle='#b8d68a';x.beginPath();x.ellipse(bx,by,2.4,1.5,0,0,TAU);x.fill()}
  else{x.fillStyle='#5aa83a';x.fillRect(bx-2,by-1,4,2)}}
 for(let i=0;i<5;i++){const p=(t/900+i*.37)%1;x.strokeStyle=`rgba(255,220,170,${.5*(1-p)})`;x.lineWidth=1;x.beginPath();x.arc(S-rw*.6+i*rw*.3,E+Math.sin(i)*rh*.3,1+p*4,0,TAU);x.stroke()}x.restore();
 /* rim */const rg=x.createLinearGradient(S-rw,0,S+rw,0);rg.addColorStop(0,'#3a3d42');rg.addColorStop(.35,'#f5f7f9');rg.addColorStop(.6,'#9ea3aa');rg.addColorStop(1,'#2c2e32');x.strokeStyle=rg;x.lineWidth=5;x.beginPath();x.ellipse(S,E,rw-2,rh-1,0,0,TAU);x.stroke();x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=1;x.beginPath();x.ellipse(S,E-1,rw-3,rh-2,0,Math.PI*1.1,Math.PI*1.6);x.stroke();
 /* steam */for(let i=0;i<3;i++){const p=((t/1600)+i/3)%1;x.strokeStyle=`rgba(255,255,255,${.32*(1-p)})`;x.lineWidth=6-p*3;x.lineCap='round';x.beginPath();const sx=S-rw*.4+i*rw*.4;for(let j=0;j<12;j++){const yy=E-8-j*5-p*30;x.lineTo(sx+Math.sin(j*.6+t/500+i)*6,yy)}x.stroke()}}
function shrimpArt(x,S,t){/* KV-505: detailed boiled Gulf shrimp (curled body, 6 shell segments, tail fan, legs, feelers, eye, wet gloss) */x.save();const r=S*.5;x.lineCap='round';x.lineJoin='round';
 x.strokeStyle='rgba(140,30,10,.9)';x.lineWidth=Math.max(1,r*.04);x.beginPath();x.moveTo(r*.55,-r*.35);x.quadraticCurveTo(r*1.1,-r*1.05,r*.2,-r*1.15);x.moveTo(r*.5,-r*.28);x.quadraticCurveTo(r*1.25,-r*.7,r*1.05,-r*1.2);x.stroke();
 x.strokeStyle='#e0603a';x.lineWidth=Math.max(1,r*.05);for(let i=0;i<5;i++){const a=-.2+i*.42,px=Math.cos(a)*r*.25,py=Math.sin(a)*r*.25+r*.05;x.beginPath();x.moveTo(px,py);x.lineTo(px-r*.12,py+r*.22);x.stroke()}
 const seg=[[.45,-.18,.36],[.25,-.42,.36],[-.08,-.5,.34],[-.38,-.38,.31],[-.55,-.08,.27],[-.5,.2,.22]];
 for(let i=seg.length-1;i>=0;i--){const[a,b,c]=seg[i],g=x.createRadialGradient(a*r-c*r*.3,b*r-c*r*.4,1,a*r,b*r,c*r*1.05);g.addColorStop(0,'#ffe2c6');g.addColorStop(.35,'#ff9a6a');g.addColorStop(.8,'#e5532f');g.addColorStop(1,'#a8301a');x.fillStyle=g;x.beginPath();x.arc(a*r,b*r,c*r,0,Math.PI*2);x.fill();
  x.strokeStyle='rgba(255,240,225,.75)';x.lineWidth=Math.max(1,r*.05);x.beginPath();x.arc(a*r,b*r,c*r*.92,-2.3,-.9);x.stroke();x.strokeStyle='rgba(150,35,15,.55)';x.lineWidth=Math.max(1,r*.03);x.beginPath();x.arc(a*r,b*r,c*r,.4,1.9);x.stroke()}
 /* tail fan */x.fillStyle='#d8432a';x.beginPath();x.moveTo(-r*.5,r*.32);x.lineTo(-r*.92,r*.62);x.lineTo(-r*.6,r*.5);x.lineTo(-r*.55,r*.82);x.lineTo(-r*.38,r*.5);x.lineTo(-r*.15,r*.72);x.lineTo(-r*.3,r*.34);x.closePath();x.fill();x.strokeStyle='#ffb48a';x.lineWidth=Math.max(1,r*.025);x.stroke();
 /* head + eye */const hg=x.createRadialGradient(r*.55,-r*.2,1,r*.6,-r*.1,r*.4);hg.addColorStop(0,'#ffcaa4');hg.addColorStop(1,'#d9502c');x.fillStyle=hg;x.beginPath();x.ellipse(r*.62,-r*.08,r*.34,r*.27,.5,0,Math.PI*2);x.fill();
 x.fillStyle='#1a0a05';x.beginPath();x.arc(r*.72,-r*.22,r*.07,0,Math.PI*2);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(r*.74,-r*.24,r*.025,0,Math.PI*2);x.fill();
 /* cajun seasoning flecks + wet gloss */x.fillStyle='rgba(120,20,0,.6)';for(let i=0;i<14;i++){const a=i*2.4,d=r*(.15+(i%5)*.09);x.fillRect(Math.cos(a)*d-r*.1,Math.sin(a)*d-r*.2,r*.04,r*.04)}
 x.fillStyle='rgba(255,255,255,.6)';x.beginPath();x.ellipse(r*.05,-r*.62,r*.2,r*.05,-.2,0,Math.PI*2);x.fill();x.restore()}
function gumbo(h){const{Q,D,N,Z,I,H,J,O,nt,st,ft,R}=h;Q.textContent="Gumbo Drop";D.style.setProperty("--gacc","#d2ad72");N.hidden=false;
 const{c:t,x:l,w:i,h:n}=st();const good=["\u{1F364}","\u{1F980}","\u{1F32D}","\u{1FAD1}","\u{1F9C5}","\u{1F357}","\u{1F33D}","\u{1F345}","\u{1FADB}","\u{1F990}"],bad=["\u{1FAB3}"];
 let s,r,a,g,on,d,c,stop,streak,caught,fx=[],lv=1,lvC=0,ch=null;
 /* round 2: 10 levels. Catch the number shown to clear a level; it falls faster each level. Boss levels 5 and 10: more roaches, faster drops. A cleared level gives a life back (max 3). */
 const NEED=[8,10,12,14,16,16,18,20,22,26,28],BOSS=()=>lv===5||lv===10,BASE=()=>n*.26*(1+(lv-1)*.07)*(BOSS()?1.12:1);const PW=Math.min(150,i*.36),M=Math.min(54,Math.max(38,i*.11)),tableY=n-118,E=n-96;const BG=kitchen(i,n,tableY);
 function reset(){s={x:i/2};r=[];fx=[];a=0;g=3;d=.5;c=BASE();streak=0;caught=0;lvC=0;I(0)}
 function hud(){if(!ch){ch=NWLV.chip(Z,{acc:'#ffb347'});ch.el.style.top='44px'}ch.set(lv,lvC/NEED[lv-1],(lv===11?'HAUNTED · ':(BOSS()?'BOSS ':'LV ')+lv+'/10 · ')+lvC+'/'+NEED[lv-1])}
 function go(n2){lv=n2;r=[];d=.8;c=BASE();lvC=0;on=false;hud();NWLV.card(Z,{title:'Gumbo Drop',n:lv,boss:BOSS(),haunted:lv===11,acc:'#ffb347',glow:'rgba(255,170,70,.4)',sub:BOSS()?'ROACH RUSH · CATCH '+NEED[lv-1]:'CATCH '+NEED[lv-1]+' · FASTER DROPS'},()=>{on=true})}
 function pickLv(){NWLV.select(Z,{key:'gumbo',haunted:1,title:'Gumbo Drop'},n2=>{reset();go(n2)})}
 function clearLv(){on=false;NWLV.save('gumbo',lv+1);g=Math.min(3,g+1);if(lv<10||(lv===10&&window.NWHAL)){go(lv+1);return}const b=J('gumbo',a);NWLV.panel(Z,{win:1,title:lv===11?'Haunted pot cleared!':'Pot of the year!',text:`All 10 levels cooked. ${a} points${b?' \u2014 new best!':''}`,buttons:[['Cook again',()=>{reset();go(1)}],['Levels',pickLv,1]]})}
 function upd(T){if(!on)return;c+=T*n*.008;d-=T;if(d<=0){const B=Math.random()<(BOSS()?.3:.15+lv*.008);r.push({x:O(M,i-M),y:-M,ch:nt(B?bad:good),b:B,v:c*O(.85,1.2)});d=O(.5,.95)*Math.max(.42,1-(lv-1)*.045-lvC/80)}
  for(const S of r){S.y+=S.v*T;if(!S.done&&S.y>E-14&&S.y<E+24&&Math.abs(S.x-s.x)<PW/2-4){S.done=true;splash(S.x,E-6,S.b);if(S.b){g--;streak=0;navigator.vibrate&&navigator.vibrate(90);if(g<=0)return over()}else{streak++;caught++;lvC++;a+=(S.ch==="\u{1F980}"?3:1)+(streak>=5?1:0);navigator.vibrate&&navigator.vibrate(10)}I(a);hud();if(lvC>=NEED[lv-1])return clearLv()}}
  r=r.filter(S=>!S.done&&S.y<n+M)}
 function splash(X,Y,bad){/* KV-505: the drop lands IN the gumbo: roux droplets, a ring and a steam puff */const n=bad?10:16;for(let k=0;k<n;k++){const a=Math.PI*(1.05+Math.random()*.9),v=O(90,240);fx.push({x:X+O(-12,12),y:Y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:O(.45,.8),c:bad?'#3a2410':(k%3?'#b4521c':'#e08a3a'),r:O(2.5,5)})}fx.push({ring:1,x:X,y:Y+4,l:.45,m:.45});if(!bad)fx.push({steam:1,x:X,y:Y-10,l:.9,m:.9})}
 function fxDraw(T){for(const f of fx){f.l-=T;if(f.ring){const k=1-f.l/f.m;l.strokeStyle=`rgba(255,220,170,${f.l/f.m*.8})`;l.lineWidth=3;l.beginPath();l.ellipse(f.x,f.y,PW*.12+k*PW*.3,6+k*8,0,0,Math.PI*2);l.stroke();continue}
  if(f.steam){const k=1-f.l/f.m;l.fillStyle=`rgba(255,255,255,${f.l/f.m*.35})`;for(let q=0;q<3;q++){l.beginPath();l.arc(f.x+(q-1)*14+Math.sin(k*6+q)*6,f.y-k*60-q*8,10+k*14,0,Math.PI*2);l.fill()}continue}
  f.vy+=520*T;f.x+=f.vx*T;f.y+=f.vy*T;l.fillStyle=f.c;l.globalAlpha=Math.max(0,Math.min(1,f.l*2));l.beginPath();l.ellipse(f.x,f.y,f.r,f.r*1.25,0,0,Math.PI*2);l.fill();l.globalAlpha=1}fx=fx.filter(f=>f.l>0)}
 function over(){on=false;const b=J('gumbo',a);NWLV.panel(Z,{boss:BOSS(),title:'Pot\u2019s spoiled!',text:`Level ${lv}: ${lvC} of ${NEED[lv-1]}. ${a} points in the pot${b?' \u2014 new best!':''}`,buttons:[['Retry level '+lv,()=>{const k=lv;reset();go(k)}],['Levels',pickLv,1]]})}
 let LT=0;function draw(T){const dt=LT?Math.min(.05,(T-LT)/1000):0;LT=T;l.drawImage(BG,0,0,i,n);for(const v of r){const k=Math.max(0,Math.min(1,v.y/E));l.fillStyle=`rgba(40,10,0,${.12+k*.25})`;l.beginPath();l.ellipse(v.x,tableY+14,M*(.18+k*.3),M*(.05+k*.08),0,0,Math.PI*2);l.fill();l.save();l.translate(v.x,v.y);l.rotate(Math.sin(T/300+v.x)*.3);if(!v.b){l.fillStyle='rgba(255,230,190,.06)';l.beginPath();l.ellipse(0,-M*.5,M*.16,M*.42,0,0,Math.PI*2);l.fill()}if(v.ch==='\u{1F364}'||v.ch==='\u{1F990}')shrimpArt(l,M*1.15,T);else R(l,v.ch,0,0,M);l.restore()}pot(l,s.x,E,PW,T,caught);fxDraw(dt);
  for(let v=0;v<Math.max(0,g);v++)R(l,"\u2764",22+v*28,24,26);l.fillStyle='rgba(0,0,0,.55)';rrect(l,i-126,10,116,26,8);l.fill();l.fillStyle='#ffe2b0';l.font='15px Anton,sans-serif';l.textAlign='center';l.textBaseline='middle';l.fillText('CRAB = +3  ROACH = -1 LIFE',i-68,23,108)}
 const clamp=v=>Math.max(PW/2,Math.min(i-PW/2,v));const U=e=>{const b=t.getBoundingClientRect();s.x=clamp(e.clientX-b.left)};let GH=0,GX=null;
 const GD=e=>{const it=h.it();if(!it||!(it.mag>0))return;const k=e.detail;GH=k==='l'?-1:k==='r'?1:0},GU=()=>{GH=0},GP=e=>{if(e.target.closest('.as-stick'))return;GX=e.clientX},GM=e=>{if(GX==null)return;s.x=clamp(s.x+(e.clientX-GX)*1.6);GX=e.clientX},GE=()=>{GX=null};
 N.addEventListener('stickdir',GD);N.addEventListener('stickup',GU);N.addEventListener('pointerdown',GP);N.addEventListener('pointermove',GM);N.addEventListener('pointerup',GE);N.addEventListener('pointercancel',GE);t.addEventListener('pointerdown',U);t.addEventListener('pointermove',U);
 const P=e=>{if(e.key==='ArrowLeft')s.x=clamp(s.x-30);if(e.key==='ArrowRight')s.x=clamp(s.x+30)};window.addEventListener('keydown',P);reset();
 stop=ft((T,Tm)=>{const it=h.it();if(GH)s.x=clamp(s.x+GH*T*i*(.55+.95*(it?it.mag:1)));upd(T);draw(Tm)});
 H('Gumbo Drop','10 levels, boss pots at 5 and 10. Slide the pot with the stick or your thumb and catch the number shown to clear each level. Crab is +3. A roach costs you a life.','Start cooking',pickLv);
 return()=>{stop();ch&&ch.remove();window.removeEventListener('keydown',P);N.removeEventListener('stickdir',GD);N.removeEventListener('stickup',GU);N.removeEventListener('pointerdown',GP);N.removeEventListener('pointermove',GM);N.removeEventListener('pointerup',GE);N.removeEventListener('pointercancel',GE)}}

/* ---------- GUESS THE ERA (mixed) ---------- */
const clean=s=>String(s).replace(/\s*[\(\[][^\)\]]*(official|video|audio|visualizer|lyric)[^\)\]]*[\)\]]/ig,'').replace(/\s+ft\..*$/i,'').trim();
const solo=v=>!/feat|ft\.|\bwith\b/i.test(v.title);
function ytReady(cb,ms){if(window.YT&&YT.Player)return cb(true);const t0=Date.now();const iv=setInterval(()=>{if(window.YT&&YT.Player){clearInterval(iv);cb(true)}else if(Date.now()-t0>ms){clearInterval(iv);cb(false)}},150);if(!document.querySelector('script[src*="youtube.com/iframe_api"]')){const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.async=true;document.head.appendChild(s)}}
function guess(h){style();const{Q,D,N,Z,G,I,H,J,at,ot,lt}=h;Q.textContent="Guess the Era";D.style.setProperty("--gacc","#0fa3a3");N.hidden=true;
 /* m785 (Ki 10:48 PM): no longer stops the site music; nw-gamemusic.js dips it under the clip */const box=document.createElement('div');box.className='gq';Z.appendChild(box);let qs,k,pts=0,player=null,timers=[];
 const eras=lt.eras.filter(e=>e.slug!=='just-doin-me'),byTitle=Object.fromEntries(lt.eras.map(e=>[e.title.toLowerCase().replace(/[^a-z0-9]/g,''),e]));
 const clear=()=>{timers.forEach(clearTimeout);timers=[];if(player){try{player.destroy()}catch(_){}player=null;try{window.NWRadio&&NWRadio.clipEnd('clear')}catch(_){}}};
 /* round 2: 10 levels of 5 questions (pass with 3 right). Levels 1-2 are covers and years, facts join at 3, song clips at 6. Boss rounds at 5 and 10: 7 questions, everything mixed, 5 right to pass. */
 let lv=1,right=0;const BOSS=()=>lv===5||lv===10,QN=()=>BOSS()||lv===11?7:5,PASS=()=>BOSS()||lv===11?5:3;
 function build(){const P=[];P.push(ot(eras).map(e=>({k:'cover',e})));P.push(ot(eras.filter(e=>/^\d{4}$/.test(e.years))).map(e=>({k:'year',e})));
  if(lv>=3||BOSS())P.push(ot((lt.facts||[]).filter(f=>byTitle[f.a.toLowerCase().replace(/[^a-z0-9]/g,'')])).map(f=>({k:'fact',f,e:byTitle[f.a.toLowerCase().replace(/[^a-z0-9]/g,'')]})));
  if(lv>=6||BOSS()){const vids=[];eras.forEach(e=>(e.videos||[]).filter(solo).forEach(v=>vids.push({e,v})));P.push(ot(vids).map(o=>({k:'clip',e:o.e,v:o.v,pool:vids})))}
  const out=[],pools=ot(P.filter(p=>p.length));let i=0,g=0;while(out.length<QN()&&g++<200){const p=pools[i++%pools.length];if(p.length)out.push(p.shift())}return ot(out)}
 function startGame(){clear();qs=build();k=0;right=0;box.classList.toggle('nwlv-boss',BOSS());next()}
 function go(n){lv=n;clear();box.innerHTML='';NWLV.card(Z,{title:'Guess the Era',n,boss:BOSS(),haunted:n===11,acc:'#2ee6e6',glow:'rgba(46,230,230,.4)',sub:BOSS()?'BOSS ROUND · '+PASS()+' OF '+QN()+' TO PASS':(lv<3?'COVERS + DATES':lv<6?'FACTS JOIN IN':'SONG CLIPS JOIN IN')+' · '+PASS()+' OF '+QN()},startGame)}
 function pickLv(){NWLV.select(Z,{key:'guess',haunted:1,title:'Guess the Era'},n=>{pts=0;I(0);go(n)})}
 function head(kind){return`<div class="qn"><span>${lv===11?'HAUNTED':BOSS()?'BOSS':'LV '+lv} \u00b7 ${k+1} / ${qs.length}</span><span>${pts} PTS</span></div><span class="qkind">${kind}</span>`}
 function opts(right,others){const all=ot([right,...ot(others.filter(o=>o.e!==right.e)).slice(0,3)]);return all}
 function choose(btns,ok,el,gain){btns.forEach(b=>{b.disabled=true;if(b.dataset.ok)b.classList.add('ok')});if(!ok)el.classList.add('no');else{right++;pts+=gain;I(pts)}clear();const n=document.createElement('button');n.className='btn';n.style.alignSelf='center';n.textContent=k+1>=qs.length?'Finish level':'Next';n.onclick=()=>{k++;next()};box.appendChild(n)}
 function eraOpts(right,list){const pool=ot((list||eras).filter(e=>e!==right)).slice(0,3);return ot([right,...pool])}
 function wire(right,gain,after){const btns=[...box.querySelectorAll('.qopts button')];btns.forEach(b=>b.onclick=()=>{after&&after();choose(btns,!!b.dataset.ok,b,typeof gain==='function'?gain():gain)})}
 function next(){clear();if(k>=qs.length)return done();const q=qs[k];
  if(q.k==='cover'){let z=0;const pos=`${at(15,85)}% ${at(15,85)}%`;box.innerHTML=head('ZOOMED-IN COVER')+`<div class="gqq">Whose cover is this a piece of?</div><div class="crop" id="crop" role="img" aria-label="Zoomed-in piece of an album cover" style="background-image:url(${q.e.base||''}img/cover-${q.e.slug}.webp);background-size:420%;background-position:${pos}"></div><div class="row"><button class="btn ghost" id="zout" style="color:#fff">Zoom out (-1 pt)</button></div><div class="qopts">${eraOpts(q.e).map(e=>`<button ${e===q.e?'data-ok="1"':''}>${e.title}</button>`).join('')}</div>`;
   box.querySelector('#zout').onclick=()=>{z=Math.min(2,z+1);const c=box.querySelector('#crop');c.style.backgroundSize=z===1?'230%':'100%';if(z===2){c.style.backgroundPosition='center';box.querySelector('#zout').disabled=true}};
   wire(q.e,()=>3-z,()=>{const c=box.querySelector('#crop');c.style.backgroundSize='100%';c.style.backgroundPosition='center';const zb=box.querySelector('#zout');zb&&zb.remove()});return}
  if(q.k==='year'){const list=eras.filter(e=>/^\d{4}$/.test(e.years)&&e.years!==q.e.years);const seen=new Set([q.e.years]);const others=ot(list).filter(e=>!seen.has(e.years)&&seen.add(e.years)).slice(0,3);
   box.innerHTML=head('DATES')+`<div class="gqq">Which one came out in ${q.e.years}?</div><div class="qopts">${ot([q.e,...others]).map(e=>`<button ${e===q.e?'data-ok="1"':''}>${e.title}</button>`).join('')}</div>`;wire(q.e,2);return}
  if(q.k==='fact'){box.innerHTML=head('FACTS')+`<div class="gqq">${q.f.q}</div><div class="qopts">${eraOpts(q.e).map(e=>`<button ${e===q.e?'data-ok="1"':''}>${e.title}</button>`).join('')}</div><div class="src">Source: <a href="${q.f.src}" target="_blank" rel="noopener">${(q.f.src.split('/')[2]||'').replace(/^www\./,'')}</a></div>`;wire(q.e,2);return}
  if(q.k==='clip'){const right={t:clean(q.v.title),ok:1};const pool=ot(q.pool.filter(o=>clean(o.v.title).toLowerCase()!==right.t.toLowerCase()).map(o=>clean(o.v.title))).filter((t,i,a)=>a.indexOf(t)===i).slice(0,3);
   box.innerHTML=head('NAME THAT SONG')+`<div class="gqq">Play the clip. Which Nudy song is it?</div><div class="clip" id="clip"><div id="ytc"></div><div class="cov"><span class="lbl"></span><b id="cst">Loading clip</b></div></div><div class="row"><button class="btn" id="cplay" disabled>Play clip</button><button class="btn ghost" id="cskip" style="color:#fff">Skip</button></div><div class="qopts">${ot([right,...pool.map(t=>({t}))]).map(o=>`<button ${o.ok?'data-ok="1"':''}>${o.t}</button>`).join('')}</div>`;
   const cst=box.querySelector('#cst'),cp=box.querySelector('#cplay'),clip=box.querySelector('#clip');let ready=false,playing=false;const st0=45;
   const skip=(why)=>{if(box.querySelector('.qopts button[disabled]'))return;cst.textContent=why;clear();timers.push(setTimeout(()=>{k++;next()},1100))};
   box.querySelector('#cskip').onclick=()=>skip('Skipped');
   timers.push(setTimeout(()=>{if(!ready)skip('Clip did not load, next one')},14000));/* KV-505: slow phones get 14 s to load, not 6 */
   let endT=0,armed=false;const arm=()=>{clearTimeout(endT);endT=setTimeout(function chk(){try{const ct=player.getCurrentTime();if(ct>=st0+12){player.pauseVideo();return}}catch(_){return}endT=setTimeout(chk,250)},250);timers.push(endT)};
   ytReady(ok=>{if(!ok||!box.isConnected)return;try{player=new YT.Player(box.querySelector('#ytc'),{width:300,height:169,videoId:q.v.id,playerVars:{start:st0,controls:0,disablekb:1,modestbranding:1,playsinline:1,rel:0,fs:0,iv_load_policy:3},
    events:{onReady:()=>{ready=true;cst.textContent='Tap Play clip';cp.disabled=false},onError:()=>skip('Clip did not load, next one'),onStateChange:e=>{/* r1102: the trivia clip pauses the site radio and hands it back when it stops (nw-gamemusic.js NWRadio) */try{if(window.NWRadio){if(e.data===1)NWRadio.clipStart();else if(e.data===2||e.data===0)NWRadio.clipEnd('clip-'+e.data)}}catch(_){}if(e.data===1){playing=true;clip.classList.add('spin');cst.textContent='Playing';if(!armed){armed=true;arm()}}else if(e.data===3){cst.textContent='Loading'}else if(e.data===2||e.data===0){armed=false;clearTimeout(endT);clip.classList.remove('spin');cst.textContent='Tap Play clip to hear it again'}}}})}catch(_){skip('Clip did not load, next one')}},12000);
   cp.onclick=()=>{if(!player||!ready)return;/* r1102 (Ki 2:38 PM Nov 2): the clip is the one time the site music pauses; it comes back at the same second when the clip stops */if(cp._busy)return;cp._busy=1;setTimeout(()=>cp._busy=0,600);playing=false;armed=false;clearTimeout(endT);try{window.NWRadio&&NWRadio.clipStart()}catch(_){}try{player.seekTo(st0,true);player.playVideo()}catch(_){}cst.textContent='Starting';timers.push(setTimeout(()=>{if(!playing&&box.isConnected&&cst)cst.textContent='Tap Play clip again'},9000))};/* KV-505 (Ki: 'when some music was playing it kept skipping'): one clip timer that counts real play time (buffering no longer eats it), no auto-skip while it buffers, double taps ignored */
   wire(right,3,()=>{try{player&&player.pauseVideo()}catch(_){}const tt=box.querySelector('#cst');if(tt)tt.textContent=right.t+' \u00b7 '+q.e.title});return}}
 function done(){clear();box.innerHTML='';box.classList.remove('nwlv-boss');if(right>=PASS()){NWLV.save('guess',lv+1);if(lv<10||(lv===10&&window.NWHAL)){go(lv+1);return}const b=J('guess',pts);NWLV.panel(Z,{win:1,title:lv===11?'Haunted era expert!':'Era expert!',text:`All 10 levels. ${pts} points${b?' \u2014 new best!':''}`,buttons:[['Play again',()=>{pts=0;I(0);go(1)}],['Levels',pickLv,1]]});return}
  const b=J('guess',pts);NWLV.panel(Z,{boss:BOSS(),title:'So close',text:`${right} of ${qs.length} right on ${BOSS()?'boss ':''}level ${lv}. You need ${PASS()}. ${pts} points${b?' \u2014 new best!':''}`,buttons:[['Retry level '+lv,()=>go(lv)],['Levels',pickLv,1]]})}
 H('Guess the Era','Which era is it? Get 3 of 5 to level up.','Start',pickLv);
 return()=>clear()}

/* ---------- FINISH THE BAR (whole real lines) ---------- */
function bar(h){style();const{Q,D,N,Z,I,H,J,ot}=h;Q.textContent="Finish the Bar";D.style.setProperty("--gacc","#ff3b3b");N.hidden=true;
 const box=document.createElement('div');box.className='gq';Z.appendChild(box);let L,k,pts=0,streak,tm,lv=1,right=0;
 /* round 2: 10 levels of 5 bars (3 right to pass). Levels 1-2 ask what comes next, 3-4 add what came before, 6-7 add which song, 8+ add which album. Boss rounds at 5 and 10: 7 bars, every kind, 5 right to pass. */
 const BOSS=()=>lv===5||lv===10,QN=()=>BOSS()||lv===11?7:5,PASS=()=>BOSS()||lv===11?5:3,KINDS=()=>BOSS()||lv>=8?'npsa':lv>=6?'nps':lv>=3?'np':'n';
 /* KV-505 (Ki 8:08 PM Oct 17: "not the same order every time... 10 different generated bars"): every real line on the site now makes 4 kinds of question
    (what comes NEXT, what came BEFORE, which SONG, which ALBUM) = 44 questions; each game deals 10 at random, mixed, and skips the ones you just played. No new lyrics. */
 const alb=b=>b.album.replace(/ per .*/,''),uniq=a=>a.filter((v,i)=>a.indexOf(v)===i);
 function pool(){const B=h.lt.bars||[],out=[];B.forEach((b,bi)=>{const others=B.filter(o=>o!==b);
   out.push({id:'n'+bi,b,kind:'WHAT COMES NEXT?',show:b.setup,ans:b.answer,opts:b.wrong.filter(w=>w!==b.answer).slice(0,3)});
   out.push({id:'p'+bi,b,kind:'WHAT CAME BEFORE?',show:b.answer,ans:b.setup,opts:ot(others.map(o=>o.setup)).slice(0,3)});
   const songs=uniq(others.map(o=>o.song.replace(/ \(feat.*$/,'')).filter(s=>s!==b.song.replace(/ \(feat.*$/,'')));out.push({id:'s'+bi,b,kind:'WHICH SONG?',show:b.setup+' / '+b.answer,ans:b.song.replace(/ \(feat.*$/,''),opts:ot(songs).slice(0,3),hide:1});
   const al=uniq(others.map(alb).filter(a=>a!==alb(b)));if(al.length>=3)out.push({id:'a'+bi,b,kind:'WHICH ALBUM?',show:b.setup+' / '+b.answer,ans:alb(b),opts:ot(al).slice(0,3),hide:1})});return out}
 function deal(){const KS=KINDS();let P=ot(pool().filter(q=>KS.includes(q.id[0])));let last=[];try{last=JSON.parse(localStorage.getItem('nw-bar-last')||'[]')}catch(_){}
  const fresh=P.filter(q=>!last.includes(q.id)),old=P.filter(q=>last.includes(q.id));const pick=[],used={};
  for(const q of fresh.concat(old)){if(pick.length>=QN())break;const bk=q.id.slice(1);if((used[bk]||0)>=1&&pick.length<Math.min(QN(),(h.lt.bars||[]).length))continue;used[bk]=(used[bk]||0)+1;pick.push(q)}
  for(const q of fresh.concat(old)){if(pick.length>=QN())break;if(!pick.includes(q))pick.push(q)}
  try{localStorage.setItem('nw-bar-last',JSON.stringify(last.concat(pick.map(q=>q.id)).slice(-20)))}catch(_){}return ot(pick)}
 function startGame(){L=deal();k=0;right=0;streak=0;box.classList.toggle('nwlv-boss',BOSS());next()}
 function go(n){lv=n;clearTimeout(tm);box.innerHTML='';NWLV.card(Z,{title:'Finish the Bar',n,boss:BOSS(),haunted:n===11,acc:'#ff4b4b',glow:'rgba(255,75,75,.4)',sub:BOSS()?'BOSS ROUND · '+PASS()+' OF '+QN()+' TO PASS':({n:'WHAT COMES NEXT?',np:'+ WHAT CAME BEFORE?',nps:'+ WHICH SONG?',npsa:'+ WHICH ALBUM?'})[KINDS()]+' · '+PASS()+' OF '+QN()},startGame)}
 function pickLv(){NWLV.select(Z,{key:'bar',haunted:1,title:'Finish the Bar'},n=>{pts=0;I(0);go(n)})}
 function next(){clearTimeout(tm);if(k>=L.length)return done();const q=L[k],b=q.b;const all=ot([{t:q.ans,ok:1},...q.opts.filter(w=>w!==q.ans).map(t=>({t}))]);
  box.innerHTML=`<div class="qn"><span>${lv===11?'HAUNTED':BOSS()?'BOSS':'LV '+lv} \u00b7 BAR ${k+1} / ${L.length}${streak>=2?' \u00b7 '+streak+' STREAK':''}</span><span>${pts} PTS</span></div><span class="qkind">${q.kind}</span><div class="bar-l">\u201c${q.show}\u201d<small>${q.hide?'YOUNG NUDY':b.song.toUpperCase()+' \u00b7 '+alb(b).toUpperCase()}</small></div><div class="bar-o">${all.map(o=>`<button ${o.ok?'data-ok="1"':''}>${o.t}</button>`).join('')}</div><div class="src">Lyrics as printed on <a href="${b.src}" target="_blank" rel="noopener">Genius</a></div>`;
  const btns=[...box.querySelectorAll('.bar-o button')];btns.forEach(x=>x.onclick=()=>{const ok=!!x.dataset.ok;btns.forEach(y=>{y.disabled=true;if(y.dataset.ok)y.classList.add('ok')});if(ok){right++;streak++;pts+=1+(streak>=3?1:0);I(pts)}else{streak=0;x.classList.add('no')}
   if(q.hide){const s=box.querySelector('.bar-l small');if(s)s.textContent=b.song.toUpperCase()+' \u00b7 '+alb(b).toUpperCase()}tm=setTimeout(()=>{k++;next()},ok?1100:2000)})}
 function done(){box.innerHTML='';box.classList.remove('nwlv-boss');if(right>=PASS()){NWLV.save('bar',lv+1);if(lv<10||(lv===10&&window.NWHAL)){go(lv+1);return}const b=J('bar',pts);NWLV.panel(Z,{win:1,title:lv===11?'Haunted Slimeball!':'Certified Slimeball',text:`All 10 levels. ${pts} points${b?' \u2014 new best!':''}`,buttons:[['Play again',()=>{pts=0;I(0);go(1)}],['Levels',pickLv,1]]});return}
  const b=J('bar',pts);NWLV.panel(Z,{boss:BOSS(),title:'Keep streaming',text:`${right} of ${L.length} on ${BOSS()?'boss ':''}level ${lv}. You need ${PASS()}. ${pts} points${b?' \u2014 new best!':''}`,buttons:[['Retry level '+lv,()=>go(lv)],['Levels',pickLv,1]]})}
 H('Finish the Bar','Pick the next line. Get 3 of 5 to level up.','Start',pickLv);
 return()=>clearTimeout(tm)}

window.NWG2={whack,gumbo,guess,bar};
})();
