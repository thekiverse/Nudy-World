/* NUDY WORLD era pages #/era/<slug> (Oct 15 2026, Ki 8:33 PM: "I wanted it to look like if every album had came to life, what that page would look like").
   Every layer is the real official cover: a full-bleed blurred bed, pieces of the cover floating at different depths with slow parallax, the sharp cover itself, the era's own palette and lettering. Just Doin Me also gets the snakes/paisley/cherubs cut from its cover. No drawn art. */
(()=>{
const D=window.NW;if(!D)return;const E=D.eras;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function rng(seed){let h=2166136261;for(const c of seed)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^(h>>>15),2246822507);h=Math.imul(h^(h>>>13),3266489909);h^=h>>>16;return(h>>>0)/4294967296}}
const yt=t=>'https://www.youtube.com/results?search_query='+encodeURIComponent('Young Nudy '+t);
let raf=0,frags=[];
function onScroll(){if(raf)return;raf=requestAnimationFrame(()=>{raf=0;const y=scrollY;for(const f of frags)f.el.style.transform=`translate3d(0,${(-y*f.d).toFixed(1)}px,0) rotate(${f.r}deg)`;const c=document.querySelector('.e2-cover');if(c)c.style.setProperty('--sy',Math.min(1,y/500).toFixed(3))})}
function render(app,slug){
  const e=E.find(x=>x.slug===slug);if(!e)return false;
  const i=E.indexOf(e),prev=E[(i-1+E.length)%E.length],next=E[(i+1)%E.length];
  const cov=`${e.base||''}img/cover-${e.slug}.webp`;
  document.title=`${e.title} · NUDY WORLD`;document.body.style.background=e.pal.bg;
  const R=rng(e.slug);const n=e.slug==='just-doin-me'?5:8;let fr='';frags=[];
  for(let k=0;k<n;k++){const side=k%2?R()*16+70:R()*16-8,top=k*(118/n)+R()*8-4,w=R()*22+20,d=+(R()*.5+.12).toFixed(2),r=+(R()*16-8).toFixed(1),bs=Math.round(R()*160+240),bx=Math.round(R()*100),by=Math.round(R()*100),near=d>.42;
    fr+=`<i class="e2-frag ${near?'near':'far'}" data-k="${k}" style="left:${side.toFixed(1)}%;top:${top.toFixed(1)}%;width:${w.toFixed(1)}vw;background-image:url(${cov});background-size:${bs}%;background-position:${bx}% ${by}%;animation-delay:${(-R()*9).toFixed(1)}s"></i>`;frags.push({d,r})}
  const title=[...e.title].map((c,k)=>c===' '?' ':`<span style="animation-delay:${(.35+k*.045).toFixed(2)}s">${esc(c)}</span>`).join('');
  const st=`--bg:${e.pal.bg};--bg2:${e.pal.bg2};--ink:${e.pal.ink};--acc:${e.pal.acc};--acc2:${e.pal.acc2};--font:'${e.font}'`;
  app.innerHTML=`<article class="era2 e2-${e.slug} ${e.light?'light':''}" style="${st}">
   <div class="e2-stage" aria-hidden="true"><div class="e2-bed" style="background-image:url(${cov})"></div>${e.slug==='just-doin-me'?'<div class="e2-band"></div>':''}${fr}<div class="e2-shade"></div></div>
   <div class="e2-in">
   <a class="e2-back" href="#worlds">← All eras</a>
   <header class="e2-hero">
    <div class="e2-kick">${esc(e.kind)} · ${esc(e.years)}</div>
    <figure class="e2-cover"><img src="${cov}" width="800" height="800" alt="${esc(e.sub)}: cover art" fetchpriority="high"><i class="e2-sheen"></i></figure>
    <h1 class="e2-title">${title}</h1>
    <p class="e2-sub">${esc(e.sub)}</p>
    <p class="e2-blurb">${esc(e.blurb)}</p>
   </header>
   ${e.slug==='just-doin-me'&&window.NWnightmare?`<section class="e2-sec e2-nm">${NWnightmare()}</section>`:''}<section class="e2-sec"><h2>Run it back</h2><p class="e2-hint">${e.slug==='just-doin-me'?'Tap a song to play it right here.':'Tap a song to find it on YouTube.'}</p><div class="e2-chips">${e.slug==='just-doin-me'?e.tracks.map(t=>`<button type="button" class="e2-chip ktrk" data-track="${esc(t)}" data-era="${e.slug}">${esc(t)}</button>`).join(''):e.tracks.map(t=>`<a class="e2-chip" href="${yt(t)}" target="_blank" rel="noopener">${esc(t)}</a>`).join('')}</div></section>
   <section class="e2-sec"><h2>That time</h2><div class="e2-facts">${e.facts.map(f=>`<div class="e2-fact"><p>${esc(f.t)}</p><a href="${f.u}" target="_blank" rel="noopener">Source: ${esc(f.s)}</a></div>`).join('')}</div></section>
   <section class="e2-sec e2-go"><a class="e2-enter" href="#/world/${e.slug}">Videos + games<span>→</span></a></section>
   <nav class="e2-pn" aria-label="More eras"><a href="#/era/${prev.slug}"><img src="img/thumb-${prev.slug}.webp" alt="">${esc(prev.title)}</a><a href="#/era/${next.slug}"><img src="img/thumb-${next.slug}.webp" alt="">${esc(next.title)}</a></nav>
   </div></article>`;
  const els=app.querySelectorAll('.e2-frag');els.forEach((el,k)=>frags[k].el=el);
  removeEventListener('scroll',onScroll);addEventListener('scroll',onScroll,{passive:true});onScroll();
  return true;
}
window.NWEra={render};
})();
