/* bp4i.js · NUDY WORLD · motion pass, Oct 19 2026 (Ki 1:18 AM: "Animations games banners titles and all")
   1) Era titles: a light sweep glints across the cover's OWN cut lettering (masked to the letters; the art is never redrawn or recolored).
   2) Slime pour: the Chucky logo's REAL slime (img/slime-real.webp) pours over the screen and slides off when you jump into a world.
   3) Sections rise in as you scroll.
   All three switch off for prefers-reduced-motion. Revert = drop this tag + bp4i.css. */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const app=$('#app');if(!app)return;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function shine(){const t=$('.world .w-title.ti');if(!t||t.dataset.g)return;const img=$('img',t);if(!img)return;
 const src=img.currentSrc||img.getAttribute('src');if(!src)return;t.dataset.g='1';
 let host=img.parentElement.classList.contains('kvdw')?img.parentElement:null;
 if(!host){host=document.createElement('span');host.className='g-tw';img.parentNode.insertBefore(host,img);host.appendChild(img)}
 host.classList.add('g-host');const i=document.createElement('i');i.className='g-shine';i.setAttribute('aria-hidden','true');
 const u='url("'+src.replace(/"/g,'%22')+'")';i.style.webkitMaskImage=u;i.style.maskImage=u;host.appendChild(i)}
function reveal(){if(RM||!('IntersectionObserver' in window))return;const secs=$$('.world .w-sec:not([data-g])');if(!secs.length)return;
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('g-in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
 secs.forEach((s,k)=>{s.dataset.g='1';const r=s.getBoundingClientRect();if(r.top<innerHeight)return;s.classList.add('g-rv');io.observe(s)});
 setTimeout(()=>secs.forEach(s=>s.classList.add('g-in')),6000)}
let last=location.hash;
function wipe(){/* Ki 2:31 + 2:34 PM Oct 19: "do actual slime… it got to match the slime that's already on there… the slime on the Chucky is perfect" */if(RM)return;/* Ki 11:54 PM Oct 19: drips, not one big green page → fix790s.js */if(window.NW790drip&&window.NW790drip())return;SLIME.go()}
const SLIME=(()=>{/* REAL-SLIME POUR v2 (Ki 2:56 PM Oct 19: "no squiggly lines, no blocks and dots, I want to see detail"). Every visible piece of the sheet is REAL PIXELS cut from the
  Chucky logo's own glossy slime (img/nudy-world-logo.webp → img/slime-real.webp: the caps that hang off the O, R, D, W and top-row letters; nothing redrawn, nothing stretched:
  each cap is scaled evenly, never more in one axis than the other). The sheet is many staggered rows of those caps, each row a shade deeper than the bright leading edge,
  so the whole body is real wet slime, layered like a pour running over itself. A deep logo-green fill sits only underneath, so no page shows through the gaps.
  Painted once on canvas; then only CSS transforms move it: pours down (~250 ms), lands, slides off (~300 ms), leaving the same real drips hanging from the top.
  640 ms total, pointer-events:none, skipped for reduced motion. */
 const IM=new Image();IM.src='img/slime-real.webp';let S=null,R=null,key='';
 /* sprite rects in slime-real.webp: [x,y,w,h] */
 const SP={O:[0,0,147,128],R:[149,0,147,79],D:[298,0,167,139],T8:[467,0,157,115],T4:[626,0,94,103],W:[722,0,86,151],L:[810,0,51,144],T6:[863,0,84,93]},K=Object.keys(SP);
 const ok=()=>IM.complete&&IM.naturalWidth>0,rnd=s=>()=>(s=s*16807%2147483647)/2147483647;
 function cap(k,fade,side){/* one real cap; fade melts its cut top into the body, side melts the cut ends of its band */const[sx,sy,w,h]=SP[k],c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
  x.drawImage(IM,sx,sy,w,h,0,0,w,h);x.globalCompositeOperation='destination-in';
  if(fade){const g=x.createLinearGradient(0,0,0,h*fade);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'#000');x.fillStyle=g;x.fillRect(0,0,w,h)}
  if(side){const g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(side,'#000');g.addColorStop(1-side,'#000');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,w,h)}
  return c}
 function row(x,r,W,y,s,F,jit){/* real caps edge to edge along y (overlapping, some mirrored, even scale 0.8–1.1) */let X=-r()*40*s;const seq=K.slice().sort(()=>r()-.5);let i=0;
  while(X<W){const k=seq[i++%seq.length],[, , w,h]=SP[k],flip=r()<.45,sc=s*(.8+r()*.3),dw=w*sc,dh=h*sc,yy=y+(r()-.5)*jit*s;
   x.save();x.translate(X+(flip?dw:0),yy);if(flip)x.scale(-1,1);x.drawImage(F[k],0,0,dw,dh);x.restore();X+=dw*(.62+r()*.16)}}
 function build(){const W=innerWidth,H=innerHeight,d=Math.min(devicePixelRatio||1,2),s=Math.max(1,Math.min(1.45,W/300)),top=Math.round(26*s),B=top+H+Math.round(20*s),SH=B+Math.round(150*s),r=rnd(29);
  const c=document.createElement('canvas');c.className='g-slime';c.setAttribute('aria-hidden','true');c.width=Math.ceil(W*d);c.height=Math.ceil(SH*d);c.style.height=SH+'px';
  c.style.setProperty('--t',(-top)+'px');c.style.setProperty('--e',(H+8)+'px');const x=c.getContext('2d');x.scale(d,d);
  /* the deep fill under the caps, in the logo slime's own darkest greens, with its weight shadow on the page */
  const f0=top+14*s,f1=B-26*s;x.save();x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=20;x.shadowOffsetY=10;const lg=x.createLinearGradient(0,f0,0,f1);lg.addColorStop(0,'rgba(10,66,2,0)');lg.addColorStop(.04,'#0a4202');lg.addColorStop(.5,'#06350a');lg.addColorStop(.95,'#0f4d04');lg.addColorStop(1,'rgba(15,77,4,0)');
  x.fillStyle=lg;x.fillRect(0,f0,W,f1-f0);x.restore();
  if(ok()){const Ff={},Fl={},Fs={};K.forEach(k=>{Ff[k]=cap(k,.42,.1);Fl[k]=cap(k,.18,.06);Fs[k]=cap(k,0,.06)});
   const step=28*s,n=Math.ceil((B-top-40*s)/step);
   /* body: bottom row first, each row above laid over it, so every drip runs over the slime below it */
   for(let k=n;k>=1;k--){const y=top+k*step-20*s,hh=Math.ceil(170*s),bk=document.createElement('canvas');bk.width=Math.ceil(W*d);bk.height=Math.ceil(hh*d);const q=bk.getContext('2d');q.scale(d,d);
    row(q,r,W,10*s,s,Ff,22);const m=Math.abs(Math.sin(k*1.7))*.12,a=.18+.22*Math.sin(Math.PI*k/n)+m;q.globalCompositeOperation='source-atop';q.fillStyle='rgba(2,30,0,'+a.toFixed(3)+')';q.fillRect(0,0,W,hh);x.drawImage(bk,0,y-10*s,W,hh)}
   /* the leading edge: the logo's real caps + drips at full brightness, laid last so they hang free */
   row(x,r,W,B-56*s,s,Fl,10);
   /* the trailing edge on top: real caps with their own round tops, so the back of the pour is lumpy slime too */
   row(x,r,W,top-6*s,s*.9,Fs,8)}
  return c}
 function buildR(){/* what the pour leaves behind at the top: the same real drips, still hanging */const W=innerWidth,d=Math.min(devicePixelRatio||1,2),s=Math.max(.8,Math.min(1.2,W/420)),Hs=Math.round(160*s),r=rnd(7);
  const c=document.createElement('canvas');c.className='g-slime-r';c.setAttribute('aria-hidden','true');c.width=Math.ceil(W*d);c.height=Math.ceil(Hs*d);c.style.height=Hs+'px';const x=c.getContext('2d');x.scale(d,d);
  if(ok()){const F={};K.forEach(k=>F[k]=cap(k,0,.06));row(x,r,W,-4*s,s,F,6)}return c}
 function prep(){const k=innerWidth+'x'+innerHeight+(ok()?'i':'');if(k===key)return;key=k;S=build();R=buildR()}
 function go(){prep();for(const el of[S,R]){el.remove();el.style.animation='none';void el.offsetWidth;el.style.animation='';document.body.appendChild(el)}
  clearTimeout(go.t);go.t=setTimeout(()=>{S.remove();R.remove()},700)}
 const idle=window.requestIdleCallback||(f=>setTimeout(f,300));IM.onload=()=>idle(prep);setTimeout(()=>idle(prep),1500);
 return{go}})();
window.addEventListener('hashchange',()=>{const h=location.hash;if(/^#\/world\//.test(h)&&h!==last)wipe();last=h});
let q=0;new MutationObserver(()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;if(/^#\/world\//.test(location.hash)){shine();reveal()}})}).observe(app,{childList:true,subtree:true});
setTimeout(()=>{if(/^#\/world\//.test(location.hash)){shine();reveal()}},400);
})();
