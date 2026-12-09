/* fix543.js · Ki 5:43 PM + 5:48 PM Oct 19 2026: "make ALL the green on the site this shiny green like the slime — expensive slime."
   1) Remaps every flat neon/lime green in the site's own stylesheets (and inline styles) to the deep glossy green of the logo's real slime.
   2) Tags lime buttons/chips (wet slime body), lime titles/wordmarks (glossy slime fill) and lime outlines (deep slime edge) — styles in fix543.css.
   3) Calmer slime transition: the pour is repainted with one row of larger REAL drips (the logo's own caps, img/slime-real.webp) over a smooth deep wet body.
   Logo image untouched; games untouched. Revert = drop this <script> + fix543.css. Websites by Ki. */
(()=>{
const HEX=/#(7cff3a|39ff14|5cff2e|b6ff7a|9dff6a|d8ff7a|76ff03|6cff3a|8cff4a|4dff1a)\b/ig;
const RGB=/rgba?\(\s*(124,\s*255,\s*58|57,\s*255,\s*20|92,\s*255,\s*46|182,\s*255,\s*122|157,\s*255,\s*106|216,\s*255,\s*122)\s*(?:,\s*([\d.]+)\s*)?\)/g;
const ANY=/#(7cff3a|39ff14|5cff2e|b6ff7a|9dff6a|d8ff7a|76ff03|6cff3a|8cff4a|4dff1a)\b|rgba?\(\s*(124,\s*255,\s*58|57,\s*255,\s*20|92,\s*255,\s*46|182,\s*255,\s*122|157,\s*255,\s*106|216,\s*255,\s*122)/i;
const T='138, 214, 58',B='78, 168, 26',G='84, 178, 28',F='47, 140, 8';
const GLOSS='radial-gradient(120% 62% at 50% -8%, rgba(255,255,255,.62) 0, rgba(255,255,255,.16) 52%, rgba(255,255,255,0) 54%), linear-gradient(180deg, #a8ee4c 0%, #62c21e 28%, #2f8c08 60%, #145c02 86%, #0b4300 100%)';
function sw(v,base,glow){v=v.replace(HEX,()=> 'rgb('+base+')');return v.replace(RGB,(m,c,a)=>a!=null?'rgba('+(glow||base)+', '+(+a*(glow?.85:1)).toFixed(3)+')':'rgb('+base+')')}
function fix(st){if(!st)return;for(let i=st.length-1;i>=0;i--){const n=st[i],v=st.getPropertyValue(n);if(!v||!ANY.test(v))continue;const pr=st.getPropertyPriority(n);let nv;
 if(/shadow|filter/.test(n))nv=sw(v,G,G);
 else if(/border|outline/.test(n))nv=sw(v,B);
 else if(n==='background-color')nv=sw(v,F);
 else if(n==='background-image'){nv=/gradient/.test(v)&&/(#(7cff3a|39ff14|5cff2e|d8ff7a|b6ff7a)\b|rgb\((124|57|92|216|182),\s*255)/i.test(v)&&!/radial-gradient\([^)]*transparent/i.test(v)?GLOSS:sw(v,G,G)}
 else nv=sw(v,T);
 if(nv!==v)try{st.setProperty(n,nv,pr)}catch(e){}}}
function walk(rules){for(const r of rules){try{if(r.style)fix(r.style);if(r.cssRules&&!(r instanceof CSSKeyframeRule))walk(r.cssRules)}catch(e){}}}
const done=new WeakSet();
function sheets(){for(const s of document.styleSheets){if(done.has(s))continue;let rs;try{rs=s.cssRules}catch(e){continue}if(!rs)continue;if(s.href&&/fix543/.test(s.href)){done.add(s);continue}walk(rs);done.add(s)}}
const lum=c=>{const m=c.match(/[\d.]+/g);if(!m)return 1;const[r,g,b]=m.map(Number);return(.2126*r+.7152*g+.0722*b)/255};
const isSlime=c=>/rgba?\((138, 214, 58|47, 140, 8|84, 178, 28|78, 168, 26)/.test(c);
function tag(root){
 for(const e of (root||document).querySelectorAll('[style]')){const s=e.getAttribute('style');if(s&&ANY.test(s))fix(e.style)}
 const els=(root||document).querySelectorAll('a,button,span,b,i,em,h1,h2,h3,h4,p,strong,label,div.chip,summary,figcaption');
 for(const e of els){if(e.dataset.g543)continue;if(e.closest('.gover,#gover,canvas,svg,.nudyland,[class*="nland"],.era-ea-monster .play-row'))continue;/* f807: keep EA Monster play-row looking as it did while it looped (gloss never stuck there) */const cs=getComputedStyle(e);
  const bgS=isSlime(cs.backgroundColor)&&!/rgba\([^)]*,\s*0\.[0-4]/.test(cs.backgroundColor)||/a8ee4c/.test(cs.backgroundImage)||/rgb\(168, 238, 76\)/.test(cs.backgroundImage);
  if(bgS&&(e.tagName==='A'||e.tagName==='BUTTON'||/chip|btn|pill|badge|go|cta|join|npk|all/.test(e.className||''))){e.classList.add('nw-gloss-b');if(lum(cs.color)<.35)e.classList.add('nw-gloss-w');e.dataset.g543='b';continue}
  const fs=parseFloat(cs.fontSize)||0,txt=(e.textContent||'').trim();
  if(isSlime(cs.color)&&fs>=17&&txt&&cs.backgroundImage==='none'&&!/rgba?\((?!0, 0, 0, 0)/.test(cs.backgroundColor)&&!e.querySelector('img')&&(/^H[1-4]$/.test(e.tagName)||/brand|title|sec|dfont|ti\b|kick|l1|kit-h|head/.test(e.className||'')||fs>=22)){e.classList.add('nw-gloss-t');e.dataset.g543='t';continue}
  if(isSlime(cs.borderTopColor)&&parseFloat(cs.borderTopWidth)>=1&&(e.tagName==='A'||e.tagName==='BUTTON')){e.classList.add('nw-gloss-o');e.dataset.g543='o'}
 }}
let q=0;let pass=function(){clearTimeout(q);q=0;sheets();tag()};
function soon(){if(q)return;q=setTimeout(()=>{const g=document.getElementById('gover');if(g&&getComputedStyle(g).display!=='none'&&g.offsetHeight){q=0;return}/* perf (Ki 6:47 AM Oct 20): no full-page style scan while an arcade game is open, it froze the game about once a second */if(document.querySelector('.cl-ov.on,#gover.on')){q=0;return}pass()},250)}
sheets();
document.addEventListener('DOMContentLoaded',soon);window.addEventListener('load',()=>{pass();setTimeout(pass,1200)});
const mo=new MutationObserver(ms=>{for(const m of ms){if(m.type==='childList'&&m.addedNodes.length){for(const n of m.addedNodes)if(n.nodeName==='LINK'||n.nodeName==='STYLE'){n.addEventListener('load',soon)}soon();break}}});mo.observe(document.head,{childList:true});const st=()=>{const a=document.getElementById('app');if(a)mo.observe(a,{childList:true,subtree:true})};if(document.getElementById('app'))st();else document.addEventListener('DOMContentLoaded',st);
window.addEventListener('hashchange',()=>setTimeout(pass,60));

/* 4) Ki 5:43 PM: "Social pack… move it down to the bottom. You forgot to move one": every world's Social Pack sits at the bottom of the world, not the top */
function packs(){document.querySelectorAll('article.world .wkit:not([data-m543])').forEach(k=>{const w=k.closest('.wrap');if(!w)return;k.dataset.m543='1';w.appendChild(k)})}
const _p=pass;pass=function(){packs();_p()};setInterval(()=>{if(document.querySelector('article.world .wkit:not([data-m543])'))packs()},400);

/* 5) glossy highlight masked to the EA Monster title lettering */
function eaGloss(){const im=document.querySelector('.era-ea-monster .w-title img.t-title');if(!im)return;const h=im.parentElement;if(h.querySelector('.g543-gl'))return;if(getComputedStyle(h).position==='static')h.style.position='relative';const i=document.createElement('i');i.className='g543-gl';i.setAttribute('aria-hidden','true');const u='url("'+(im.currentSrc||im.getAttribute('src')).replace(/"/g,'%22')+'")';i.style.webkitMaskImage=u;i.style.maskImage=u;h.appendChild(i)}
const _p2=pass;pass=function(){try{eaGloss()}catch(e){}_p2()};

/* 7) Sunflower Seeds icon = real sunflower + real seed */
function ssIcon(){document.querySelectorAll('canvas.tart-eg[data-eg="sseeds"]').forEach(cv=>{const im=document.createElement('img');im.className='tart tart-eg g543-ssic';im.src='img/g543/ss-icon.webp?v=1';im.alt='';im.width=128;im.height=128;im.decoding='async';cv.replaceWith(im)})}
const _p3=pass;pass=function(){try{ssIcon()}catch(e){}_p3()};setInterval(()=>{if(document.querySelector('canvas.tart-eg[data-eg="sseeds"]'))ssIcon()},500);

/* 3) calmer pour: same real slime, one row of bigger drips, smooth wet body */
const IM=new Image();IM.src='img/slime-real.webp';const SP={O:[0,0,147,128],R:[149,0,147,79],D:[298,0,167,139],W:[722,0,86,151],L:[810,0,51,144]},K=Object.keys(SP);let cache=null,ck='';
function cap(k,fade){const[sx,sy,w,h]=SP[k],c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(IM,sx,sy,w,h,0,0,w,h);
 x.globalCompositeOperation='destination-in';const g=x.createLinearGradient(0,0,0,h*fade);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'#000');x.fillStyle=g;x.fillRect(0,0,w,h);
 const gs=x.createLinearGradient(0,0,w,0);gs.addColorStop(0,'rgba(0,0,0,0)');gs.addColorStop(.08,'#000');gs.addColorStop(.92,'#000');gs.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gs;x.fillRect(0,0,w,h);return c}
function paint(cv){const W=innerWidth,H=innerHeight,d=Math.min(devicePixelRatio||1,2),s=Math.max(1,Math.min(1.45,W/300)),top=Math.round(26*s),Bt=top+H+Math.round(20*s);
 const k=W+'x'+H+'x'+cv.width+'x'+cv.height;
 if(ck!==k){ck=k;cache=document.createElement('canvas');cache.width=cv.width;cache.height=cv.height;const x=cache.getContext('2d');x.scale(d,d);
  const f0=top+10*s,f1=Bt-20*s,lg=x.createLinearGradient(0,f0,0,f1);lg.addColorStop(0,'rgba(10,66,2,0)');lg.addColorStop(.05,'#0c4a03');lg.addColorStop(.55,'#06380a');lg.addColorStop(.96,'#145c02');lg.addColorStop(1,'rgba(20,92,2,0)');
  x.save();x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=18;x.shadowOffsetY=8;x.fillStyle=lg;x.fillRect(0,f0,W,f1-f0);x.restore();
  /* soft wet sheen: two wide vertical highlights, like light on a sheet of slime */
  for(const[cx,wd,a]of[[.28,.22,.10],[.72,.14,.07]]){const g=x.createLinearGradient(W*(cx-wd/2),0,W*(cx+wd/2),0);g.addColorStop(0,'rgba(190,255,140,0)');g.addColorStop(.5,'rgba(190,255,140,'+a+')');g.addColorStop(1,'rgba(190,255,140,0)');x.fillStyle=g;x.fillRect(0,f0,W,f1-f0)}
  if(IM.complete&&IM.naturalWidth){const S2=s*1.35,seq=['D','O','W','R','L','O','D','W'];let X=-20*S2,i=0;
   while(X<W){const kk=seq[i++%seq.length],[, ,w,h]=SP[kk],c=cap(kk,.3),dw=w*S2,dh=h*S2,flip=i%2===0;x.save();x.translate(X+(flip?dw:0),Bt-60*s);if(flip)x.scale(-1,1);x.drawImage(c,0,0,dw,dh);x.restore();X+=dw*.78}}
 }
 const x=cv.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv.width,cv.height);x.drawImage(cache,0,0)}
new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeName==='CANVAS'&&n.classList.contains('g-slime'))try{paint(n)}catch(e){}}).observe(document.body||document.documentElement,{childList:true});

/* 6) Ki 5:43 PM: "Why is there green slime on this game [The Stack]? Take it off": the shared LEVEL card is silver/gold in the Stack, no slime drips */
(()=>{const gv=document.getElementById('gover');if(!gv)return;let t=0;
 const fixLv=()=>{t=0;const ti=document.getElementById('gtitle');const on=!!ti&&/stack/i.test(ti.textContent||'');gv.classList.toggle('g543-stack',on);if(!on)return;
  gv.querySelectorAll('.nwlv-o,.nwlv-o *,.nwlv-fx,.nwlv-sel,.nwlv-sel *').forEach(e=>{if(e.dataset.s543)return;e.dataset.s543='1';e.style.setProperty('--c','#e3e7ee');e.style.setProperty('--g','rgba(214,190,110,.45)');if(e.classList.contains('nwlv-drip'))e.style.display='none'})};
 new MutationObserver(()=>{if(!t)t=requestAnimationFrame(fixLv)}).observe(gv,{childList:true,subtree:true,characterData:true})})();
})();
