/* bp4g.js · NUDY WORLD · overnight pass, Oct 19 2026 (Websites by Ki)
   1) Ki 1:27 + 1:29 AM: the bubble row under the hero = PAGE SHORTCUTS (IG-highlights style). NUDY stays first, SNAKE is gone, EA Monster art = ARCADE.
   2) Ki 1:27 AM: FAN ICONS get their own row, "THE FAMILY": + JOIN, newest members from the fan club DB (/api/fans), glowing YOUR FACE HERE slots.
      Tap a fan = small card (@handle, member #, streak, top game score) from /api/fan/p/<handle>.
   3) #/underground: every underground archive photo in one vintage wall (data: NWFF from ff-data.js).
   Revert = drop this tag + bp4g.css. */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const app=$('#app');if(!app)return;
const SC=[
 ['#arcade','ARCADE','img/ea-mon-body.webp','emb-ea'],
 ['#worlds','ERAS','img/thumb-slimeball.webp'],
 ['#/music','MUSIC','img/thumb-nudy-land.webp'],
 ['#/collabs','COLLABS','img/thumb-slimerre.webp'],
 ['#/pde','PDE','img/pdew/pde-logo.webp','emb-pde'],
 ['#/tv','TV','img/thumb-anyways.webp'],
 ['#/fans','FAN CLUB','img/thumb-ea-monster.webp'],
 ['#/underground','UNDERGROUND','img/fanfaves/slimeball-u1.webp','emb-ug'],
 ['#/latest','LATEST','img/thumb-just-doin-me.webp'],
 ['#/favorites','SAVED','img/thumb-gumbo.webp']];
function shortcuts(){const row=$('#nw3-emb');if(!row||row.dataset.g)return;
 const me=$('.emb-me',row);const meH=me?me.outerHTML:'<a href="#gallery" class="emb-me" aria-label="Young Nudy, see the gallery"><img src="img/p/nudy-icon.webp?v=1" alt="Young Nudy" width="256" height="256" decoding="async"><small>NUDY</small></a>';
 row.dataset.g='1';row.setAttribute('aria-label','Shortcuts');row.classList.add('g-hl');
 row.innerHTML=meH+SC.map(s=>`<a href="${s[0]}" class="${s[3]||''}" aria-label="${esc(s[1])}"><img src="${s[2]}" alt="" width="120" height="120" loading="lazy" decoding="async"><small>${esc(s[1])}</small></a>`).join('');
 family(row)}
/* ---- THE FAMILY: fan icons ---- */
let FANS=null,fetching=0;
function avHtml(a){try{return window.NWFanAv?window.NWFanAv(a||'snake'):''}catch(e){return ''}}
function family(row){/* bp4w (Ki 4:57 AM Oct 19 "Remove from all sites"): THE FAMILY row is gone */const old=$('#g-fam');if(old)old.remove();return;if($('#g-fam'))return;
 row.insertAdjacentHTML('afterend',`<section class="g-fam" id="g-fam" aria-label="The family: fan club members"><h2 class="g-famh"><span>THE FAMILY</span><small id="g-famn"></small></h2><div class="g-famr" id="g-famr">${famRow([])}</div></section>`);
 if(FANS)paint();else if(!fetching){fetching=1;fetch('/api/fans',{cache:'no-store'}).then(r=>r.json()).then(j=>{FANS=(j&&j.ok&&j.newest)||[];FANS.count=j&&j.count;paint()}).catch(()=>{FANS=[];paint()})}}
function meH(){try{const m=JSON.parse(localStorage.getItem('nw-fan')||'null');return m&&m.key&&m.handle?m.handle:''}catch(e){return ''}}
/* Ki 3:45 AM Oct 19: no "YOUR FACE HERE" placeholders; JOIN (or EDIT ICON once you've joined) + real members; your own circle opens the icon picker */
function famRow(list){const me=meH();
 return (me?`<button type="button" class="g-fb g-join g-edit" aria-label="Edit your icon"><span class="g-ring" style="color:#7cff3a"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/></svg></span><small>EDIT ICON</small></button>`:`<a class="g-fb g-join" href="#/card"><span class="g-ring"><b>+</b></span><small>JOIN</small></a>`)+
  list.map(f=>`<button type="button" class="g-fb g-fan${f.handle===me?' g-me':''}" data-h="${esc(f.handle)}" aria-label="${f.handle===me?'Your icon: tap to change it':'Fan @'+esc(f.handle)+', member '+(+f.no||'')}"><span class="g-ring">${avHtml(f.avatar)}</span><small>@${esc(f.handle)}</small></button>`).join('')}
function paint(){const r=$('#g-famr');if(!r||!FANS)return;r.innerHTML=famRow(FANS.slice(0,24));const c=$('#g-famn');if(c&&FANS.count)c.textContent=FANS.count+(FANS.count===1?' member':' members')}
function pop(h,btn){closePop();const d=document.createElement('div');d.className='g-pop';d.setAttribute('role','dialog');d.setAttribute('aria-label','Fan card');
 d.innerHTML=`<div class="g-popc"><button type="button" class="g-x" aria-label="Close">✕</button><div class="g-pav">${avHtml((FANS||[]).find(f=>f.handle===h)?.avatar)}</div><b class="g-ph">@${esc(h)}</b><p class="g-pm">Loading…</p></div>`;
 document.body.appendChild(d);requestAnimationFrame(()=>d.classList.add('on'));
 fetch('/api/fan/p/'+encodeURIComponent(h),{cache:'no-store'}).then(r=>r.json()).then(j=>{const f=j&&j.fan;const m=$('.g-pm',d);if(!m)return;if(!f){m.textContent='Fan not found.';return}
  let top=null;Object.entries(f.scores||{}).forEach(([g,s])=>{s=+s||0;if(!top||s>top[1])top=[g,s]});
  m.outerHTML=`<p class="g-pn">${esc(f.name||'')}</p><dl class="g-pd"><div><dt>MEMBER</dt><dd>#${String(f.no).padStart(4,'0')}</dd></div><div><dt>STREAK</dt><dd>${+f.streak||0}🔥</dd></div><div><dt>TOP SCORE</dt><dd>${top?(+top[1]).toLocaleString()+'<small>'+esc(top[0].replace(/_/g,' '))+'</small>':'—'}</dd></div></dl><a class="g-pl" href="#/fan/${encodeURIComponent(f.handle)}">View profile →</a>`}).catch(()=>{const m=$('.g-pm',d);if(m)m.textContent='Could not load right now.'})}
window.addEventListener('nw-fan-av',e=>{const d=e.detail||{};if(FANS){const f=FANS.find(x=>x.handle===d.handle);if(f)f.avatar=d.avatar}paint()});
function closePop(){$$('.g-pop').forEach(p=>p.remove())}
document.addEventListener('click',e=>{const ed=e.target.closest('.g-edit,.g-me');if(ed&&window.NWFanEdit){e.preventDefault();window.NWFanEdit();return}const b=e.target.closest('.g-fan');if(b){e.preventDefault();pop(b.dataset.h,b);return}
 if(e.target.closest('.g-x')||e.target.classList.contains('g-pop')||e.target.closest('.g-pl'))setTimeout(closePop,0)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closePop()});
window.addEventListener('hashchange',closePop);
/* ---- #/underground ---- */
const ERAN={'slimeball':'Slimeball','nudy-land':'Nudy Land','faded-in-the-booth':'Faded in the Booth','slimerre':"Sli'merre",'anyways':'Anyways','dr-ev4l':'Dr. Ev4l','rich-shooter':'Rich Shooter','ea-monster':'EA Monster','gumbo':'Gumbo','slimerre-2':"Sli'merre 2",'paradise':'Paradise','just-doin-me':'Just Doin Me'};
const MON=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
const stamp=d=>{const m=String(d||'').match(/^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?/);if(!m)return esc(d||'');return (m[2]?MON[+m[2]-1]+' ':'')+(m[3]?(+m[3])+' ':'')+"'"+m[1].slice(2)};
const host=u=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch(e){return ''}};
function ug(){const E=(window.NWFF||{}).eras||{};const all=[];Object.keys(ERAN).forEach(k=>((E[k]||{}).photos||[]).forEach(p=>all.push({...p,era:k})));
 all.sort((a,b)=>String(a.d).localeCompare(String(b.d)));
 document.title='UNDERGROUND ARCHIVE · NUDY WORLD';delete document.documentElement.dataset.era;
 app.innerHTML=`<div class="nw3 g-ugp"><a class="nw3-back" href="#/">\u2190 HOME</a>
 <header class="g-ugh"><h1><span class="ff-tape">UNDERGROUND ARCHIVE</span></h1><p>${all.length} raw ones from the come-up to now. Old, grainy and real: shown at their true size, never upscaled, every one credited and dated.</p></header>
 <div class="ff-grid g-ugg">${all.map((p,i)=>`<figure class="ff-ph" style="--r:${(i%2?1:-1)*(0.6+(i%3)*0.5)}deg;--mw:${Math.max(160,Math.min(+p.w||400,520))}px"><a href="${esc(p.u)}" target="_blank" rel="noopener" class="ff-pa"><img src="${esc(p.src)}" alt="Young Nudy, ${esc(stamp(p.d))}" width="${+p.w||400}" height="${+p.h||300}" loading="lazy" decoding="async"><span class="ff-grain" aria-hidden="true"></span><span class="ff-date">${esc(stamp(p.d))}</span></a><figcaption><a class="g-uge" href="#/world/${p.era}">${esc(ERAN[p.era])} era \u2192</a><br>${esc(p.s||host(p.u))} \u00b7 <a href="${esc(p.u)}" target="_blank" rel="noopener" class="ff-src">source \u2197</a></figcaption></figure>`).join('')}</div>
 <p class="nw3-note">Unofficial fan page \u00b7 not affiliated with Young Nudy, PDE or his label.</p></div>`;
 window.scrollTo(0,0)}
function route(h){if(/^#\/underground\/?$/.test(h)){ug();return true}return false}
function hook(){const F=window.NWFan;if(F&&!F._g){const o=F.route;F.route=h=>route(h)||(o?o(h):false);F._g=1;return true}return false}
if(!hook())window.addEventListener('DOMContentLoaded',hook);
function chk(){if(/^#\/underground\/?$/.test(location.hash)&&!$('.g-ugp',app))ug();shortcuts()}
window.addEventListener('hashchange',()=>setTimeout(chk,0));
let q=0;new MutationObserver(()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;chk()})}).observe(app,{childList:true,subtree:false});
if(document.readyState!=='loading')setTimeout(chk,60);else document.addEventListener('DOMContentLoaded',()=>setTimeout(chk,60));
})();
