/* ff.js · NUDY WORLD · FAN FAVORITES + UNDERGROUND ARCHIVE on every era page (Ki 12:55 + 12:59 AM Oct 19 2026: "research and source the good stuff the fans will love"; "old won't be as quality but it can still be gold because it's underground").
   Data: window.NWFF (ff-data.js, from the fan-favorites research: every YouTube id oEmbed-checked, every quote/print source opened, every photo credited + dated).
   Old photos are shown as vintage on purpose: film grain, tape label, date stamp, never upscaled past their real size. Revert = drop ff-data.js + ff.js + ff.css. */
(function(){
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const app=$('#app');if(!app)return;
const PLAY='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>';
const KL={freestyle:'FREESTYLE',live:'LIVE',studio:'STUDIO',vlog:'VLOG',bts:'BEHIND THE SCENES'};
const MON=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
const stamp=d=>{const m=String(d||'').match(/^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?/);if(!m)return esc(d||'');return (m[2]?MON[+m[2]-1]+' ':'')+(m[3]?(+m[3])+' ':'')+"'"+m[1].slice(2)};
const host=u=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch(e){return ''}};
const yt=(x,cls,extra)=>`<a class="${cls}" href="https://music.youtube.com/watch?v=${esc(x.id)}${x.ts?'&t='+esc(x.ts):''}" data-yt="${esc(x.id)}" data-yt-t="${esc(x.t||'')}"><span class="ff-th"><img src="https://i.ytimg.com/vi/${esc(x.id)}/hqdefault.jpg" alt="" width="480" height="360" loading="lazy" decoding="async"><i class="ff-pl">${PLAY}</i>${extra||''}</span>`;
function build(slug){const E=((window.NWFF||{}).eras||{})[slug];if(!E)return null;
 const faves=E.faves||[],live=E.live||[],quotes=E.quotes||[],lyr=E.lyrics||[],ph=E.photos||[];
 if(!faves.length&&!live.length&&!quotes.length&&!lyr.length&&!ph.length)return null;
 const s=document.createElement('div');s.className='ff-wrap';s.dataset.ff=slug;let h='';
 if(faves.length||live.length||quotes.length||lyr.length){
  h+=`<section class="w-sec ff-sec"><h3>Fan favorites</h3><p class="ff-k">What the fans keep running back.</p>`;
  if(faves.length)h+=`<div class="ff-row">${faves.map(x=>`<article class="ff-fav">${yt(x,'ff-v','<b class="ff-badge">FAN FAVE</b>'+(x.unofficial?'<b class="ff-badge ff-unof">UNOFFICIAL UPLOAD</b>':''))}<b class="ff-t">${esc(x.t)}</b><small>${esc([x.c,String(x.d||'').slice(0,4)].filter(Boolean).join(' \u00b7 '))}</small></a>${x.unofficial?`<p class="ff-note">This plays from ${esc(x.c)}'s upload of the mixtape track.</p>`:''}${x.why?`<p class="ff-why">${esc(x.why)}${x.why_src?` <a href="${esc(x.why_src)}" target="_blank" rel="noopener" class="ff-src">${esc(host(x.why_src))} \u2197</a>`:''}</p>`:''}</article>`).join('')}</div>`;
  if(live.length)h+=`<h4 class="ff-h4">Freestyles, live + studio</h4><div class="ff-row ff-live">${live.map(x=>`<article class="ff-fav">${yt(x,'ff-v',`<b class="ff-badge ff-kb">${esc(KL[x.k]||'CLIP')}</b>${x.fan?'<b class="ff-badge ff-fan">FAN FOOTAGE</b>':''}`)}<b class="ff-t">${esc(x.t)}</b><small>${esc([x.fan?'Fan footage by '+x.c:x.c,stamp(x.d)].filter(Boolean).join(' \u00b7 '))}</small></a></article>`).join('')}</div>`;
  if(quotes.length)h+=`<h4 class="ff-h4">In his words</h4><div class="ff-qs">${quotes.map(q=>`<figure class="ff-q"><blockquote>\u201c${esc(q.q)}\u201d</blockquote>${q.note?`<p class="ff-qn">${esc(q.note)}</p>`:''}<figcaption>${esc(q.o||'')}${q.d?' \u00b7 '+esc(stamp(q.d)):''} ${q.id?`<a href="https://music.youtube.com/watch?v=${esc(q.id)}${q.ts?'&t='+esc(q.ts):''}" data-yt="${esc(q.id)}" data-yt-t="${esc(q.o||'Interview')}" class="ff-src">\u25b6 watch</a>`:''}${q.u?` <a href="${esc(q.u)}" target="_blank" rel="noopener" class="ff-src">source \u2197</a>`:''}</figcaption></figure>`).join('')}</div>`;
  if(lyr.length)h+=`<h4 class="ff-h4">Bars fans quote</h4><ul class="ff-lyr">${lyr.map(l=>`<li><span>${esc(l.l)}</span><small>${esc(l.s||'')}${l.u?` \u00b7 <a href="${esc(l.u)}" target="_blank" rel="noopener" class="ff-src">via Genius \u2197</a>`:''}</small></li>`).join('')}</ul>`;
  h+=`</section>`}
 if(ph.length){h+=`<section class="w-sec ff-sec ff-arch"><h3><span class="ff-tape">UNDERGROUND ARCHIVE</span></h3><p class="ff-k">Old, raw and real.</p><div class="ff-grid">${ph.map((p,i)=>`<figure class="ff-ph" style="--r:${(i%2?1:-1)*(0.6+(i%3)*0.5)}deg;--mw:${Math.max(160,Math.min(+p.w||400,520))}px"><a href="${esc(p.u)}" target="_blank" rel="noopener" class="ff-pa"><img src="${esc(p.src)}" alt="Young Nudy, ${esc(stamp(p.d))}" width="${+p.w||400}" height="${+p.h||300}" loading="lazy" decoding="async"><span class="ff-grain" aria-hidden="true"></span><span class="ff-date">${esc(stamp(p.d))}</span></a><figcaption>${esc(p.s||host(p.u))} \u00b7 <a href="${esc(p.u)}" target="_blank" rel="noopener" class="ff-src">source \u2197</a></figcaption></figure>`).join('')}</div></section>`}
 s.innerHTML=h;return s}
function place(){const m=location.hash.match(/^#\/world\/([a-z0-9-]+)/);if(!m)return;const w=$('.world',app);if(!w||$('.ff-wrap',w))return;
 const el=build(m[1]);if(!el)return;const pack=$('.bp-pack',w);if(pack)pack.parentNode.insertBefore(el,pack);else{const secs=w.querySelectorAll('.w-sec');const last=secs[secs.length-1];if(last)last.parentNode.insertBefore(el,last.nextSibling);else return}}
let q=0;new MutationObserver(()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;place()})}).observe(app,{childList:true,subtree:true});
window.addEventListener('hashchange',()=>setTimeout(place,60));setTimeout(place,300);
})();
