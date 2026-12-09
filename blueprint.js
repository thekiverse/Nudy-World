/* blueprint.js · Nudy World BLUEPRINT BUILD (Ki, 5:33 + 5:43 PM Oct 18 2026). Websites by Ki.
   Era packs (videos, interviews, photos, fan words) at the bottom of every world, the Slimeball trilogy tabs,
   the Features & Collabs room (#/features), the interview carousel + fan wall on home.
   Revert = drop the bp-data.js / blueprint.js / blueprint.css tags. Data: bp-data.js (sources: files/nudy-world/discography-audit.md). */
(()=>{
const D=window.NWBP_DATA, NW=window.NW; if(!D||!NW) return;
/* bp4v (Ki 4:30 "Too many duplicates"): one clip per outlet/sit-down, newest first; never the Akademiks "awkward" clip */
const BADI=/akademiks|awkward|jail|arrest|bodycam/i, PREF={'djsmallzeyes':'kTVfwtnEtuU'};
const uq=L=>{const by=new Map();(L||[]).forEach(v=>{if(!v||BADI.test((v.o||'')+' '+(v.t||'')))return;const k=String(v.o||v.id).toLowerCase().replace(/[^a-z0-9]/g,'');const c=by.get(k);
 if(!c||(PREF[k]?v.id===PREF[k]:(v.d||'')>(c.d||'')))by.set(k,v)});return [...by.values()].sort((a,b)=>String(b.d||'').localeCompare(String(a.d||'')))};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const fd=d=>{if(!d)return'';const p=String(d).split('-');if(p.length===1)return p[0];return MON[+p[1]-1]+(p[2]?' '+(+p[2])+',':'')+' '+p[0]};
const VIEWMORE='https://www.youtube.com/results?search_query=young+nudy+interview';
/* label fixes, before the first render: era singles are not album tracks (Apple Music) */
NW.eras.forEach(e=>{const p=D.eras[e.slug];if(p&&p.sg){e.videos=(e.videos||[]).filter(v=>p.sg.ids.indexOf(v.id)<0);e.tracks=(e.tracks||[]).filter(t=>p.sg.names.indexOf(t)<0)}});
const th=id=>`https://i.ytimg.com/vi/${id}/mqdefault.jpg`;
const NOTH=D.noth||[];
const vt=(v,sub)=>`<a class="bp-v" href="https://music.youtube.com/watch?v=${v.id}" data-yt="${v.id}" data-yt-t="${esc(v.t)}" target="_blank" rel="noopener">${NOTH.indexOf(v.id)>=0?`<span class="bp-th bp-tt"><em>${esc(String(v.t).split(' \u00b7 ')[0])}</em><i aria-hidden="true">\u25b6</i></span>`:`<span class="bp-th"><img src="${th(v.id)}" width="320" height="180" alt="" loading="lazy" decoding="async"><i aria-hidden="true">\u25b6</i></span>`}<b>${esc(v.t)}</b><small>${esc(sub)}</small></a>`;
const iv=x=>vt({id:x.id,t:x.t},`${x.o} \u00b7 ${fd(x.d)}`);
const quote=f=>`<blockquote class="bp-q"><p>\u201c${esc(f.q)}\u201d</p><cite>YouTube comment \u00b7 on \u201c${esc(f.s)}\u201d</cite></blockquote>`;
function pack(e){const p=D.eras[e.slug];if(!p)return'';
 const vids=p.v.map(v=>vt(v,`${v.c} \u00b7 ${fd(v.d)}`)).join('');
 const sg=p.sg?`<h4 class="bp-h">Era singles</h4><p class="bp-note">${esc(p.sg.note)}</p><div class="bp-row">${p.sg.ids.map((id,i)=>vt({id:id,t:p.sg.names[i]},'Young Nudy \u00b7 video')).join('')}</div>`:'';
 const pi=uq(p.i);const ints=pi.length?`<div class="bp-row">${pi.map(iv).join('')}</div>`:'';
 const reads=p.p.length?`<div class="bp-reads">${p.p.map(r=>`<a href="${r.u}" target="_blank" rel="noopener"><b>${esc(r.t)}</b><small>${esc(r.o)} \u00b7 ${fd(r.d)} \u00b7 Read \u2197</small></a>`).join('')}</div>`:'';
 const intBlock=`<h4 class="bp-h">Interviews</h4>${ints}${reads}${!ints&&!reads?'<p class="bp-note">No sit-down from this stretch yet.</p>':''}<a class="bp-more" href="${VIEWMORE}" target="_blank" rel="noopener">More Nudy interviews \u2197</a>`;
 const ph=p.ph.length?`<h4 class="bp-h">Photos from the era</h4><div class="bp-ph">${p.ph.map(x=>`<figure><img src="${x.src}" width="${x.w}" height="${x.h}" alt="Young Nudy, ${esc(x.s)}, ${fd(x.d)}" loading="lazy" decoding="async"><figcaption>${esc(x.s)} \u00b7 ${fd(x.d)} <a href="${x.u}" target="_blank" rel="noopener">Source \u2197</a></figcaption></figure>`).join('')}</div>`:'';
 const fans=p.f.length?`<h4 class="bp-h">What fans said</h4><div class="bp-fans">${p.f.map(quote).join('')}</div>`:'';
 return `<section class="w-sec bp-pack" id="bp-pack" aria-label="${esc(e.title)} era pack"><h3 class="dfont">Era pack</h3><p class="bp-sub">The ${esc(e.title)} era \u00b7 ${esc(p.win)}</p>
  <h4 class="bp-h">Videos from the era</h4><div class="bp-row">${vids}</div>${sg}${intBlock}${ph}${fans}
  <a class="bp-door-s" href="#/features">Every feature &amp; collab \u2192</a></section>`}
function trilogy(){const T=D.tri,P=D.pre;
 const panel=(t,i)=>`<div class="bp-tp" role="tabpanel" id="bp-tp-${i}" aria-labelledby="bp-tb-${i}"${i?' hidden':''}>
  <img class="bp-tc" src="${t.img}" width="1000" height="1000" alt="${esc(t.n)} cover" loading="lazy" decoding="async">
  <div><h4 class="bp-tn">${esc(t.n)}</h4><p class="bp-tm">${esc(t.y)} \u00b7 ${esc(t.lbl)}</p>
  <p class="bp-tf">${esc(t.fact)} <a href="${t.fu}" target="_blank" rel="noopener">Source: ${esc(t.fs)}</a></p>
  <p class="bp-tk">Key tracks</p><div class="bp-chips">${t.tr.map(([id,n])=>`<a href="https://music.youtube.com/watch?v=${id}" data-yt="${id}" data-yt-t="${esc(n)}" target="_blank" rel="noopener">\u25b6 ${esc(n)}</a>`).join('')}</div>
  <a class="btn bp-apple" href="${t.apple}" target="_blank" rel="noopener">Listen on Apple Music \u2197</a></div></div>`;
 return `<section class="w-sec bp-tri" id="bp-tri" aria-label="The Slimeball trilogy"><h3 class="dfont">The trilogy</h3>
  <div class="bp-tabs" role="tablist">${T.map((t,i)=>`<button type="button" role="tab" id="bp-tb-${i}" aria-controls="bp-tp-${i}" aria-selected="${i?'false':'true'}">${esc(t.n)}</button>`).join('')}</div>
  ${T.map(panel).join('')}
  <a class="bp-pre" href="${P.u}" target="_blank" rel="noopener"><span class="bp-pre-k">Prequel \u00b7 ${esc(P.y)}</span><b>${esc(P.n)}</b><small>${esc(P.by)}</small><span class="bp-pre-f">${esc(P.fact)}</span><span class="bp-pre-l">Listen on his SoundCloud \u2197</span></a></section>`}
function homeBits(){return `<section id="bp-door" aria-label="Features and collabs"><a class="bp-door" href="#/features"><span class="bp-door-k">The whole catalog, in one place</span><b>FEATURES &amp; COLLABS</b><small>21 \u00d7 Nudy shelf \u00b7 ${D.feat.length} features \u00b7 every one plays right here</small><span class="bp-door-a" aria-hidden="true">\u2192</span></a></section>
 <section id="bp-int" aria-label="Interviews"><h2 class="sec cz-h">INTERVIEWS</h2><p class="lead">Real sit-downs. Swipe through.</p>
  <div class="bp-car-w"><button type="button" class="bp-arr bp-l" aria-label="Scroll interviews left">\u2039</button><div class="bp-car" tabindex="0">${uq(D.ints).map(iv).join('')}</div><button type="button" class="bp-arr bp-r" aria-label="Scroll interviews right">\u203a</button></div>
  <a class="btn bp-vm" href="${VIEWMORE}" target="_blank" rel="noopener">View More \u2197</a></section>
 <section id="bp-wall" aria-label="Fan wall"><h2 class="sec cz-h">FAN WALL</h2><p class="lead">What real fans said under his videos.</p>
  <div class="bp-wall">${D.wall.map(quote).join('')}</div><button type="button" class="btn bp-wall-more">Show all ${D.wall.length}</button></section>`}
function features(app){document.title='FEATURES & COLLABS \u00b7 NUDY WORLD';document.body.style.background='#000';delete document.documentElement.dataset.era;
 const t=x=>vt({id:x.id,t:x.t},`${x.c} \u00b7 ${x.y}`), f=x=>vt({id:x.id,t:x.t},`${x.c} \u00b7 ${x.al} \u00b7 ${x.y}`);
 app.innerHTML=`<article class="bp-feat"><div class="wrap"><a class="back" href="#/">\u2190 All worlds</a>
  <h1 class="bp-fh">FEATURES &amp; COLLABS</h1><p class="lead">You never have to leave the world. Every song he\u2019s on, from the cousins to the features. Tap a cover and it plays.</p>
  <section aria-label="21 Savage and Young Nudy"><h2 class="sec cz-h">21 \u00d7 NUDY</h2><p class="bp-note">Cousins on record since 2015. No joint album yet.</p><div class="bp-grid">${D.t21.map(t).join('')}</div></section>
  <section aria-label="Features"><h2 class="sec cz-h">ON OTHER PEOPLE\u2019S RECORDS</h2><div class="bp-grid">${D.feat.map(f).join('')}</div></section>
  <p class="bp-note">Verified uploads only: artist, label or Topic channels (Air It Out premiered on WorldStarHipHop). Unreleased songs stay off this site.</p></div></article>`;
 window.scrollTo(0,0)}
window.NWBP={features:features};
function run(){const app=document.getElementById('app');if(!app)return;
 const w=app.querySelector('article.world');
 if(w&&!w.querySelector('#bp-pack')){const slug=(w.className.match(/era-([\w-]+)/)||[])[1];const e=NW.eras.find(x=>x.slug===slug);
  if(e){const pn=w.querySelector('nav.pn');const html=pack(e);if(pn)pn.insertAdjacentHTML('beforebegin',html);else (w.querySelector('.wrap')||w).insertAdjacentHTML('beforeend',html);
   const p=D.eras[slug];
   if(p&&p.sg)w.querySelectorAll('.ktrk').forEach(b=>{if(p.sg.names.indexOf(b.dataset.track)>=0)b.remove()});
   if(slug==='slimeball'&&!w.querySelector('#bp-tri')){const first=w.querySelector('.wrap > .w-sec');if(first)first.insertAdjacentHTML('afterend',trilogy())}}}
 const links=document.getElementById('links');
 if(links&&!document.getElementById('bp-int'))links.insertAdjacentHTML('beforebegin',homeBits());
}
document.addEventListener('click',ev=>{
 const tb=ev.target.closest('.bp-tabs [role=tab]');if(tb){const s=tb.closest('.bp-tri');s.querySelectorAll('[role=tab]').forEach(b=>b.setAttribute('aria-selected',b===tb?'true':'false'));s.querySelectorAll('.bp-tp').forEach(p=>p.hidden=p.id!==tb.getAttribute('aria-controls'));return}
 const ar=ev.target.closest('.bp-arr');if(ar){const c=ar.parentNode.querySelector('.bp-car');c.scrollBy({left:(ar.classList.contains('bp-l')?-1:1)*c.clientWidth*.85,behavior:'smooth'});return}
 const wm=ev.target.closest('.bp-wall-more');if(wm){const wl=wm.previousElementSibling;const open=wl.classList.toggle('open');wm.textContent=open?'Show less':'Show all '+D.wall.length}
});
let q=0;const kick=()=>{if(!q)q=requestAnimationFrame(()=>{q=0;run()})};
const app=document.getElementById('app');if(app)new MutationObserver(kick).observe(app,{childList:true});
kick();
})();
