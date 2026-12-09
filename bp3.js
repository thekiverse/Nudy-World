/* bp3.js · NUDY WORLD (Oct 19 2026): Join sign-up (#/join), TV room (#/tv), Latest from Nudy (#/latest), PDE room (#/pde), site-wide search,
   Halloween mode (auto-off Nov 1 2026 00:00 ET), era emblem row, rooms strip, visit beacon. Websites by Ki. */
const PGI={ig:'<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#fff" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" fill="#fff" stroke="none"/></svg>',x:'<svg viewBox="0 0 24 24" width="30" height="30" fill="#fff"><path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z"/></svg>',tt:'<svg viewBox="0 0 24 24" width="32" height="32" fill="#fff"><path d="M16.6 3c.4 2.2 1.8 3.6 4 3.9v3.2c-1.5 0-2.8-.4-4-1.2v6.4c0 3.4-2.6 5.7-5.7 5.7S5.2 18.7 5.2 15.5s2.6-5.8 5.9-5.6v3.3c-1.5-.3-2.8.8-2.8 2.3 0 1.3 1.1 2.4 2.5 2.4 1.5 0 2.6-1 2.6-2.9V3h3.2z"/></svg>'};
document.head.insertAdjacentHTML('beforeend','<style id="pg-ic-css">.pg-ic{display:flex;flex-wrap:wrap;justify-content:center;gap:18px 26px;margin:6px auto 0;max-width:640px}.pg-ic a{display:flex;flex-direction:column;align-items:center;gap:6px;background:none;border:0;padding:4px;text-decoration:none;color:#fff;-webkit-tap-highlight-color:transparent;min-width:84px}.pg-ic i{display:flex;align-items:center;justify-content:center;width:44px;height:44px}.pg-ic i img{width:40px;height:40px;object-fit:contain}.pg-ic b{font-size:12px;font-weight:700;letter-spacing:.02em;opacity:.92;word-break:break-all;text-align:center}</style>');

(()=>{'use strict';
const D=window.NW3||{tv:[],yt:[],ig:[],soc:[]},$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const app=$('#app');if(!app)return;
const toast=t=>{try{window.NWtoast?NWtoast(t):0}catch(e){}};
const LS={g:k=>{try{return localStorage.getItem(k)}catch(e){return null}},s:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};

/* ---------- HALLOWEEN MODE: on until Nov 1 2026 00:00 ET (04:00 UTC), unless overridden (?halloween=1|0 or FORCE) ---------- */
const FORCE=null; /* set true/false to override by hand */
const qs=new URLSearchParams(location.search);
let HAL=Date.now()<Date.parse('2026-11-01T04:00:00Z');
if(qs.has('halloween'))LS.s('nw-hal',qs.get('halloween')==='0'?'0':'1');
if(LS.g('nw-hal')==='0')HAL=false;else if(LS.g('nw-hal')==='1')HAL=true;
if(FORCE!==null)HAL=FORCE;
window.NWHAL=HAL;document.documentElement.classList.toggle('nw-hal',HAL);
if(HAL){const fx=document.createElement('div');fx.className='hal-fx';fx.setAttribute('aria-hidden','true');fx.innerHTML='<i class="fog f1"></i><i class="fog f2"></i>'+'<b class="bat"></b>'.repeat(6);document.body.appendChild(fx)}

/* ---------- icons ---------- */
const PLAY='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>';
const SRCH='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.6-4.6"/></svg>';

/* ---------- top bar: TV / Latest / PDE links + search button ---------- */
function bar(){const nav=$('.bar nav');if(!nav||nav.dataset.bp3)return;nav.dataset.bp3=1;
 const mk=(h,t,c)=>{const a=document.createElement('a');a.href=h;a.textContent=t;if(c)a.className=c;return a};
 const ref=nav.querySelector('a[href="#worlds"]');
 nav.insertBefore(mk('#/tv','TV','nw3-tv'),ref);nav.insertBefore(mk('#/latest','Latest'),ref);nav.insertBefore(mk('#/pde','PDE'),ref);
 const b=document.createElement('button');b.type='button';b.className='nw3-sbtn';b.setAttribute('aria-label','Search Nudy World');b.innerHTML=SRCH+'<span>Search</span>';
 const bar=$('.bar'),join=$('#navjoin');bar.insertBefore(b,join||null);b.addEventListener('click',e=>{e.stopPropagation();openSearch()})}

/* ---------- page shell ---------- */
function shell(cls,html,title){document.title=title+' · NUDY WORLD';delete document.documentElement.dataset.era;app.innerHTML=`<div class="nw3 ${cls}">${html}</div>`;window.scrollTo(0,0)}
const back='<a class="nw3-back" href="#/">← NUDY WORLD</a>';

/* ---------- JOIN NUDY WORLD (#/join) ---------- */
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const SMS_TEXT='Text me Nudy World updates. Msg & data rates may apply. Reply STOP to opt out.';
function joinPage(){
 shell('nw3-join',`${back}
 <header class="nw3-h"><p class="nw3-k">FREE · TAKES 20 SECONDS</p><h1 class="nw3-t">JOIN <span>NUDY WORLD</span></h1><p class="nw3-sub">Be first to know about drops, videos and Nudy World events. Just Doin Me lands 10.28.</p></header>
 <form id="nw3f" class="nw3-card" novalidate>
  <label class="nw3-l" for="j-name">Name</label><input id="j-name" name="name" maxlength="60" autocomplete="name" placeholder="Your name" required>
  <label class="nw3-l" for="j-phone">Phone</label><input id="j-phone" name="phone" type="tel" inputmode="tel" maxlength="20" autocomplete="tel" placeholder="(404) 555-0123" required>
  <label class="nw3-l" for="j-email">Email</label><input id="j-email" name="email" type="email" inputmode="email" maxlength="120" autocomplete="email" autocapitalize="none" spellcheck="false" placeholder="you@gmail.com" required>
  <label class="nw3-l" for="j-soc">Instagram / TikTok <small>optional</small></label>
  <div class="nw3-soc"><div class="nw3-seg" role="radiogroup" aria-label="Which app"><button type="button" role="radio" aria-checked="true" data-k="ig" class="on">IG</button><button type="button" role="radio" aria-checked="false" data-k="tiktok">TikTok</button></div><div class="nw3-at"><span>@</span><input id="j-soc" name="social" maxlength="40" autocapitalize="none" spellcheck="false" placeholder="yourhandle"></div></div>
  <div class="nw3-two"><div><label class="nw3-l" for="j-bm">Birthday month <small>optional</small></label><select id="j-bm" name="bmonth"><option value="">Pick a month</option>${MONTHS.map(m=>`<option>${m}</option>`).join('')}</select></div>
  <div><label class="nw3-l" for="j-city">City <small>optional</small></label><input id="j-city" name="city" maxlength="60" autocomplete="address-level2" placeholder="East Atlanta"></div></div>
  <label class="nw3-ck"><input type="checkbox" id="j-sms" name="sms"><span>${esc(SMS_TEXT)}</span></label>
  <label class="nw3-ck"><input type="checkbox" id="j-em" name="emailok"><span>Email me updates.</span></label>
  <input class="nw3-hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
  <p class="nw3-priv">We only use your info to send Nudy World updates. We never sell it. Unofficial fan page, not affiliated with Young Nudy or his label.</p>
  <p class="nw3-err" id="j-err" role="alert"></p>
  <button class="nw3-go" id="j-go" type="submit">JOIN NUDY WORLD</button>
 </form>`,'Join');
 let kind='ig';$('.nw3-seg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;kind=b.dataset.k;$$('.nw3-seg button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-checked',x===b?'true':'false')})});
 const f=$('#nw3f'),err=$('#j-err'),go=$('#j-go');
 f.addEventListener('submit',async e=>{e.preventDefault();err.textContent='';$$('.nw3-bad',f).forEach(x=>x.classList.remove('nw3-bad'));
  const v={name:f.name.value.trim(),phone:f.phone.value.trim(),email:f.email.value.trim(),social:f.social.value.trim(),social_kind:kind,bmonth:f.bmonth.value,city:f.city.value.trim(),sms:f.sms.checked,emailok:f.emailok.checked,website:f.website.value,src:qs.get('src')||(location.hash.includes('qr')?'qr':'site')};
  const bad=(id,msg)=>{const el=$('#'+id);el&&el.classList.add('nw3-bad');el&&el.focus();err.textContent=msg};
  if(v.name.length<2)return bad('j-name','Put your name in.');
  const dg=v.phone.replace(/\D/g,'');if(dg.length<10||dg.length>15)return bad('j-phone','That phone number doesn\u2019t look right. Use 10 digits, like 404 555 0123.');
  if(!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v.email))return bad('j-email','That email doesn\u2019t look right.');
  go.disabled=true;go.textContent='JOINING…';
  let j=null;try{const ctl=new AbortController();const tm=setTimeout(()=>ctl.abort(),12000);const r=await fetch('/api/signup',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(v),signal:ctl.signal});clearTimeout(tm);j=await r.json().catch(()=>null)}catch(_){j=null}
  go.disabled=false;go.textContent='JOIN NUDY WORLD';
  if(!j){err.textContent='Couldn\u2019t reach the list. Check your signal and tap Join again.';return}
  if(!j.ok){if(j.field)bad('j-'+({name:'name',phone:'phone',email:'email'}[j.field]||'name'),j.error);else err.textContent=j.error||'Something went wrong. Tap Join again.';return}
  LS.s('nw-joined','1');thanks(v.name.split(' ')[0],j.dup)});
}
function thanks(first,dup){
 shell('nw3-join',`${back}<div class="nw3-card nw3-thx"><div class="nw3-burst" aria-hidden="true"></div><p class="nw3-k">${dup?'ALREADY ON THE LIST':'YOU\u2019RE IN'}</p><h1 class="nw3-t">${dup?'WELCOME BACK':'WELCOME TO'}<span>${dup?esc(first||'SLIME').toUpperCase():'NUDY WORLD'}</span></h1>
 <p class="nw3-sub">${dup?'You\u2019re already signed up. We\u2019ll keep you posted.':'Thanks'+(first?', '+esc(first):'')+'. You\u2019ll hear about the drops first.'}</p>
 <div class="nw3-acts"><a class="nw3-go" href="#/card">Make my Slime fan card</a><a class="nw3-ghost" href="#/tv">Open the TV room</a><a class="nw3-ghost" href="#arcade">Play the games</a><a class="nw3-ghost" href="#/">Enter Nudy World</a></div></div>`,'You\u2019re in');
}

/* ---------- TV ROOM (#/tv) · v2 (owner #8, Oct 19 2026): NUDY WORLD TV — poster shelves, working channel changer, Nudy's Picks ---------- */
const SHELVES=[['nudy','Nudy\u2019s Picks','In his own words: \u201cI don\u2019t really watch too many movies, unless they got some Marvel\u2026 Superman, Batman.\u201d He still watches Dragon Ball Z, and says Chucky reminds him of himself. Sources under each pick.'],['new','New Releases','The biggest movies of 2025 and 2026.'],['hal','Nudy\u2019s Halloween','Scary-season picks for October nights.'],['box','Box Office Hits','The ones the whole world went to see.'],['scary','Scary Movies','Horror, thrillers and horror comedies.'],['cls','Classic Black Movies','The ones your auntie quotes at the cookout.'],['atl','Old-School Atlanta','Set or shot right here in the A.'],['com','Classic Comedy','Put it on and let it ride.'],['old','All-Time Classics','Everybody has to see these once.'],['street','Street Classics','Crime and hood classics.']];
const watchUrl=f=>'https://framextv.xyz/'+(f.k==='tv'?'tv':'movie')+'/'+f.id;
const thumb=f=>f.p||('https://img.youtube.com/vi/'+f.yt+'/hqdefault.jpg');
function tvItems(){return D.tv.map(f=>HAL||f.r!=='hal'?f:Object.assign({},f,{r:'scary'}))}
function tvCard(f){return `<li class="tv2c" id="tv-${f.s}"><button type="button" class="tv2p" data-tvyt="${f.yt}" data-t="${esc(f.t)}" aria-label="Play the ${esc(f.t)} ${f.clip?'clip':'trailer'}"><img src="${thumb(f)}" alt="${esc(f.t)} (${f.y}) poster" width="300" height="450" loading="lazy" decoding="async"><i class="tv2pl">${PLAY}</i></button>
 <h3>${esc(f.t)}</h3><p class="tv2y">${f.y}${f.k==='tv'?' · Series':''}</p>${f.why?`<p class="tv2why">${esc(f.why)} <a href="${esc(f.su)}" target="_blank" rel="noopener">${esc(f.src)} ↗</a></p>`:''}</li>`}
let TVCH=0,TVSH=[],TVIT=[];
function tvFeat(i){const s=TVSH[i];if(!s)return null;const pool=TVIT.filter(f=>f.r===s[0]);const d=new Date(),doy=Math.floor((d-new Date(d.getFullYear(),0,0))/864e5);return pool[(doy+i)%pool.length]}
function tvScreen(){const s=TVSH[TVCH],f=tvFeat(TVCH),box=$('#tv2scr');if(!s||!f||!box)return;
 box.classList.remove('sw');void box.offsetWidth;box.classList.add('sw');clearTimeout(box._sw);box._sw=setTimeout(()=>box.classList.remove('sw'),420);
 box.innerHTML=`<span class="tv2osd" aria-hidden="true">CH ${String(TVCH+1).padStart(2,'0')}</span><div class="tv2bg" style="background-image:url('${thumb(f)}')"></div><div class="tv2in"><button type="button" class="tv2fp" data-tvyt="${f.yt}" data-t="${esc(f.t)}" aria-label="Play the ${esc(f.t)} trailer"><img src="${thumb(f)}" alt="${esc(f.t)} poster" width="300" height="450"><i class="tv2pl">${PLAY}</i></button>
 <div class="tv2tx"><p class="tv2on"><i></i>ON NOW</p><p class="tv2cn">${esc(s[1])}</p><h2>${esc(f.t)}</h2><p class="tv2y">${f.y}${f.k==='tv'?' · Series':''} · ${esc(f.tag)}</p><p class="tv2d">${esc(f.d)}</p>
 <div class="tv2a"></div></div></div>`;
 $$('.tv2chips a').forEach((a,k)=>{a.classList.toggle('on',k===TVCH);if(k===TVCH)try{a.parentNode.scrollTo({left:a.offsetLeft-a.parentNode.clientWidth/2+a.offsetWidth/2,behavior:'smooth'})}catch(e){}});
 const n=$('#tv2num');if(n)n.textContent=String(TVCH+1).padStart(2,'0')}
function tvPage(sub){
 TVIT=tvItems();TVSH=SHELVES.filter(s=>TVIT.some(f=>f.r===s[0]));
 const si=TVSH.findIndex(s=>s[0]===sub);TVCH=si>=0?si:Math.max(0,TVSH.findIndex(s=>s[0]==='nudy'));
 shell('nw3-tv',`${back}<header class="nw3-h tv2-h"><p class="nw3-k">NUDY WORLD</p><h1 class="tv2-t">NUDY WORLD <span>TV</span></h1><p class="nw3-sub">${TVIT.length} movies on ${TVSH.length} channels. Tap any poster to watch the trailer. The little logos show where it streams.</p></header>
 <form class="tv2search" id="tv2search" role="search" aria-label="Search any movie"><input type="search" id="tv2sq" placeholder="Search any movie…" enterkeyhint="search" autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="Search any movie"><button type="submit" aria-label="Search">${SRCH}</button></form>
 <section class="tv2set" aria-label="Now playing"><div class="tv2frame"><div class="tv2scr" id="tv2scr" aria-live="polite"></div><div class="tv2chin" aria-hidden="true"><b>NUDY WORLD</b><i></i></div></div>
 <div class="tv2rem"><button type="button" class="tv2ch" data-tvch="-1" aria-label="Previous channel">‹ CH</button><span class="tv2num"><small>CHANNEL</small><b id="tv2num">01</b></span><button type="button" class="tv2ch" data-tvch="1" aria-label="Next channel">CH ›</button></div></section>
 <nav class="tv2chips" aria-label="Channels">${TVSH.map((s,k)=>`<a href="#/tv/${s[0]}" data-tvgo="${k}"><small>${String(k+1).padStart(2,'0')}</small>${esc(s[1])}</a>`).join('')}</nav>
 ${TVSH.map(s=>`<section class="tv2shelf" id="shelf-${s[0]}"><div class="tv2sh"><h2>${esc(s[1])}<small>${TVIT.filter(f=>f.r===s[0]).length}</small></h2><p>${esc(s[2])}</p></div><ul class="tv2row">${TVIT.filter(f=>f.r===s[0]).map(tvCard).join('')}</ul></section>`).join('')}
 <p class="nw3-note">Nudy\u2019s Picks quote his own interviews, linked under each pick. Streaming logos are from JustWatch (US) and open that service\u2019s own page; a subscription may be needed. Nudy World doesn\u2019t host or stream movies. Fan page, not affiliated with any studio or with Young Nudy.</p>`,'TV Room');
 tvScreen();
 if(sub){const card=$('#tv-'+sub),sl=$('#shelf-'+sub);const el=card||(si>=0?null:sl);if(el)setTimeout(()=>{el.scrollIntoView({block:'center'});if(card){card.classList.add('glow');card.parentNode.scrollLeft=card.offsetLeft-16;setTimeout(()=>card.classList.remove('glow'),2600)}},60)}
}
document.addEventListener('click',e=>{const c=e.target.closest('[data-tvch]');if(c){e.preventDefault();TVCH=(TVCH+(+c.dataset.tvch)+TVSH.length)%TVSH.length;tvScreen();return}
 const g=e.target.closest('[data-tvgo]');if(g){e.preventDefault();TVCH=+g.dataset.tvgo;tvScreen();const sl=$('#shelf-'+TVSH[TVCH][0]);if(sl)sl.scrollIntoView({behavior:'smooth',block:'start'})}});
/* TV movie search → frameXTV, link out only, new tab (Ki 1:46 PM Oct 26: search bar at the top of the TV screen) */
document.addEventListener('submit',e=>{if(e.target&&e.target.id==='tv2search'){e.preventDefault();const inp=$('#tv2sq');const v=((inp&&inp.value)||'').trim();if(!v)return;window.open('https://framextv.xyz/search?q='+encodeURIComponent(v),'_blank','noopener');if(inp)try{inp.blur()}catch(err){}}});
/* trailer overlay */
function trailer(id,t){closeTr();try{window.NWSoundStop&&NWSoundStop()}catch(e){}
 const o=document.createElement('div');o.className='tvx';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',t+' trailer');
 o.innerHTML=`<div class="tvx-in"><div class="tvx-bar"><b>${esc(t)}</b><button type="button" class="tvx-x" aria-label="Close trailer">✕</button></div><div class="tvx-v"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&playsinline=1&rel=0&modestbranding=1" title="${esc(t)} trailer" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div></div>`;
 document.body.appendChild(o);document.body.classList.add('tvx-on');o.addEventListener('click',e=>{if(e.target===o||e.target.closest('.tvx-x'))closeTr()});$('.tvx-x',o).focus()}
function closeTr(){const o=$('.tvx');if(o){o.remove();document.body.classList.remove('tvx-on')}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-tvyt]');if(b){e.preventDefault();trailer(b.dataset.tvyt,b.dataset.t||'Trailer')}});
addEventListener('keydown',e=>{if(e.key==='Escape'){closeTr();closeSearch()}});

/* ---------- LATEST FROM NUDY (#/latest) ---------- */
function socialsBar(){return `<div class="nw3-socs">${D.soc.map(s=>`<a href="${esc(s.u)}" target="_blank" rel="noopener"><b>${esc(s.n)}</b><small>${esc(s.h)}</small></a>`).join('')}</div>`}
function latestPage(){
 shell('nw3-latest',`${back}<header class="nw3-h"><p class="nw3-k">STRAIGHT FROM HIS PAGES</p><h1 class="nw3-t">LATEST <span>FROM NUDY</span></h1><p class="nw3-sub">His newest posts and uploads. Every tile opens the original post.</p></header>
 ${socialsBar()}
 <section class="lt-sec"><h2 class="lt-h">On Instagram <a href="https://www.instagram.com/youngnudy/" target="_blank" rel="noopener">@youngnudy ↗</a></h2>
 <ul class="lt-ig">${D.ig.map(g=>`<li><a href="${esc(g.u)}" target="_blank" rel="noopener"><span class="lt-im"><img src="${esc(g.img)}" alt="Young Nudy Instagram ${esc(g.t)}, ${esc(g.d)}" width="${g.w}" height="${g.h}" loading="lazy" decoding="async"></span><span class="lt-ty">${g.t==='reel'?'▶ REEL':'POST'} · ${fmtD(g.d)}</span><span class="lt-c">${esc(g.c)}</span></a></li>`).join('')}</ul></section>
 <section class="lt-sec"><h2 class="lt-h">On YouTube <a href="https://www.youtube.com/channel/UCQUsq24C0yX_ezzQYj2IjXw" target="_blank" rel="noopener">Young Nudy ↗</a></h2>
 <ul class="lt-yt">${D.yt.map(v=>`<li><button type="button" class="lt-v" data-tvyt="${v.id}" data-t="${esc(v.t)}"><span class="lt-im"><img src="https://img.youtube.com/vi/${v.id}/hqdefault.jpg" alt="" width="480" height="360" loading="lazy" decoding="async"><i>${PLAY}</i></span><b>${esc(v.t)}</b><small>${fmtD(v.d)}</small></button><a class="lt-yl" href="https://music.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">Watch now ↗</a></li>`).join('')}</ul></section>
 <p class="nw3-note">Posts are Young Nudy\u2019s own, linked to the originals. Unofficial fan page, not affiliated with Young Nudy or his label.</p>`,'Latest from Nudy')}
function fmtD(s){try{const d=new Date(s+'T12:00:00');return d.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}catch(e){return s}}

/* ---------- PDE ROOM (#/pde) ---------- */
function pdePage(){const P=D.pde;{const st=document.documentElement.style;[...st].filter(n=>n.startsWith('--era')).forEach(n=>st.removeProperty(n));document.body.style.background='#000';}
 shell('nw3-pde',`${back}<header class="nw3-h pde-h"><p class="nw3-k">PARADISE EAST</p><h1 class="nw3-t">P<span>D</span>E</h1><p class="nw3-sub">Paradise East: the East Atlanta crew Nudy reps. Tied to his PARADISE era.</p></header>
 ${P&&P.about&&P.about.length?(()=>{const V=[{y:'PDE',i:'img/pdew/t-neck-pde-v5.webp',c:1,t:'<b>PDE = Paradise East.</b> Labels: Paradise East, RCA, Same Plate.'},{y:'2018',i:'img/pde779-sb3.webp',t:'Before <b>Slimeball 3</b>: four-album deal with Paradise East, RCA, Same Plate.'},{y:'2017',i:'img/cover-slimeball-2.webp',t:'<b>Slimeball 2</b> drops on the Paradise East label.'},{y:'2015',i:'img/pdew/pde-logo.webp',c:1,t:'<b>PDE Records</b> established, opening doors for artists like Young Nudy.'},{y:'2023',i:'img/pde779-gumbo.webp',t:'PDE Records lists <b>GUMBO</b> as a Paradise East release.'},{y:'2025',i:'img/cover-paradise.webp',t:'<b>PARADISE</b>: “The title is inspired by where he reps: PDE.”'},{y:'2018',i:'img/pdew/young-nudy.webp',p:1,t:'Complex calls Nudy “<b>the PDE representative</b>.”'},{y:'NOW',i:'img/pdew/young-nudy-now2.webp',p:1,t:'PDE in his handles: <a href="https://x.com/PDE_YOUNGNUDY" target="_blank" rel="noopener"><b>@PDE_YOUNGNUDY</b></a> on X, <a href="https://www.tiktok.com/@pde_youngnudy" target="_blank" rel="noopener"><b>@pde_youngnudy</b></a> on TikTok.'}];const O=[0,3,2,1,6,4,5,7].filter(k=>P.about[k]&&V[k]);return `<section class="pde-sec pde-sec779"><h2 class="lt-h">What PDE is</h2><ol class="pde-tl">${O.map(k=>{const a=P.about[k],v=V[k];return `<li><span class="pt-im${v.c?' pt-c':''}${v.p?' pt-p':''}${v.r?' pt-r':''}"><img src="${v.i}" alt="" loading="lazy" decoding="async" width="480" height="480"><b class="pt-y">${v.y}</b></span><p class="pt-tx">${v.t}</p><a class="pt-src" href="${esc(a.source)}" target="_blank" rel="noopener" aria-label="Source">source</a></li>`}).join('')}</ol></section>`})():''}
 ${P&&P.accounts&&P.accounts.length?`<section class="pde-sec"><h2 class="lt-h">His pages</h2><div class="pg-ic">${P.accounts.map(s=>{const u=s.url,ic=/instagram/.test(u)?PGI.ig:/x\.com|twitter/.test(u)?PGI.x:/tiktok/.test(u)?PGI.tt:'<img src="img/pdew/pde-logo.webp" alt="" width="40" height="40">';return `<a href="${esc(u)}" target="_blank" rel="noopener"><i>${ic}</i><b>${esc(s.handle||s.name)}</b></a>`}).join('')}</div></section>`:''}
 ${P&&P.videos&&P.videos.length?`<section class="pde-sec"><h2 class="lt-h">PDE on screen</h2><ul class="lt-yt">${P.videos.map(v=>`<li><button type="button" class="lt-v" data-tvyt="${esc(v.id)}" data-t="${esc(v.title)}"><span class="lt-im"><img src="https://img.youtube.com/vi/${esc(v.id)}/hqdefault.jpg" alt="" width="480" height="360" loading="lazy"><i>${PLAY}</i></span><b>${esc(v.title)}</b><small>${esc(v.channel||'')}</small></button></li>`).join('')}</ul></section>`:''}
 ${P&&P.roster?`<section class="pde-sec"><h2 class="lt-h">On the PDE Records roster <a href="${esc(P.roster.source)}" target="_blank" rel="noopener">Source ↗</a></h2><div class="pde-ros"><p><b>Artists</b> ${P.roster.artists.map(esc).join(' · ')}</p><p><b>Producers</b> ${P.roster.producers.map(esc).join(' · ')}</p></div></section>`:''}
 <section class="pde-sec pde-door"><a class="nw3-go" href="#/world/paradise">Enter the PARADISE world</a></section>
 <p class="nw3-note">Only verified pages are linked here. Unofficial fan page, not affiliated with Young Nudy, Paradise East or any label.</p>`,'PDE')}

/* ---------- SEARCH ---------- */
let IDX=null;
function buildIdx(){if(IDX)return IDX;const I=[],add=(type,title,sub,go,extra)=>I.push({type,title,sub:sub||'',go,k:(title+' '+(sub||'')+' '+(extra||'')).toLowerCase()});
 const N=window.NW||{},B=window.NWBP_DATA||{},G=window.NWGAMES||{};
 [['#/','Home','Nudy World'],['#/join','Join Nudy World','Sign up for updates'],['#/tv','TV Room','Movies by genre'],['#/latest','Latest from Nudy','His newest posts'],['#/pde','PDE','Paradise East'],['#/pde-world','PDE World','Roster, producers, label videos, PDE facts'],['#/music','Music room','Every song + radio'],['#/features','Collabs & features','21 x Nudy + features'],['#arcade','Arcade','All the games'],['#/fans','Fan wall','Fans + streaks'],['#/card','Make a Slime fan card','Your fan number'],['#/favorites','Favorites','Your hearts']].forEach(p=>add('PAGE',p[1],p[2],p[0]));
 (N.eras||[]).forEach(e=>{add('ERA',e.title,e.years||e.sub||'','#/world/'+e.slug,(e.blurb||'')+' '+(e.kind||''));(e.tracks||[]).forEach(t=>add('SONG',t,e.title,'#/world/'+e.slug+'?song='+encodeURIComponent(t)));(e.videos||[]).forEach(v=>add('VIDEO',v.title,e.title,{yt:v.id,t:v.title}))});
 Object.keys(G).forEach(k=>add('GAME',G[k].t,G[k].d,{game:k}));
 (B.ints||[]).forEach(v=>add('INTERVIEW',v.t,(v.o||'')+(v.d?' · '+v.d.slice(0,4):''),{yt:v.id,t:v.t}));
 (B.feat||[]).forEach(v=>add('FEATURE',v.t,v.c+(v.y?' · '+v.y:''),{yt:v.id,t:v.t}));
 (B.t21||[]).forEach(v=>add('FEATURE',v.t,v.c,{yt:v.id,t:v.t}));
 (B.wall||[]).forEach(v=>add('FAN WALL','\u201c'+v.q+'\u201d',v.s||'',{yt:v.v,t:v.s||'Fan pick'}));
 tvItems().forEach(f=>add('MOVIE',f.t,f.y+' · '+(SHELVES.find(s=>s[0]===f.r)||['',''])[1],'#/tv/'+f.s,f.tag+' '+f.d));
 D.yt.forEach(v=>add('VIDEO',v.t,'Latest on YouTube',{yt:v.id,t:v.t}));
 return IDX=I}
function openSearch(){closeSearch();const o=document.createElement('div');o.className='nws';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Search Nudy World');
 o.innerHTML=`<div class="nws-in"><div class="nws-top">${SRCH}<input id="nws-q" type="search" placeholder="Search songs, eras, games, movies…" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="search"><button type="button" class="nws-x" aria-label="Close search">✕</button></div>
 <div class="nws-chips">${['Halloween','Paradise','EA Monster','21 Savage','Gumbo','ATL','Friday','Snake'].map(c=>`<button type="button" data-q="${c}">${c}</button>`).join('')}</div><ul class="nws-r" id="nws-r" role="listbox"></ul></div>`;
 document.body.appendChild(o);document.body.classList.add('nws-on');const q=$('#nws-q',o),R=$('#nws-r',o);let sel=0,cur=[];
 const draw=()=>{const s=q.value.trim().toLowerCase();if(!s){R.innerHTML='<li class="nws-e">Type anything: a song, an era, a game, a movie, an interview.</li>';cur=[];return}
  const w=s.split(/\s+/);cur=buildIdx().map(x=>{let sc=0;for(const t of w){const i=x.k.indexOf(t);if(i<0)return null;sc+=i===0?3:(x.k[i-1]===' '?2:1)}if(x.title.toLowerCase().startsWith(s))sc+=5;return [sc,x]}).filter(Boolean).sort((a,b)=>b[0]-a[0]).slice(0,40).map(a=>a[1]);sel=0;
  R.innerHTML=cur.length?cur.map((x,i)=>`<li role="option" aria-selected="${i===0}" data-i="${i}"><span class="nws-t">${esc(x.type)}</span><b>${esc(x.title)}</b><small>${esc(x.sub)}</small></li>`).join(''):`<li class="nws-e">Nothing for “${esc(q.value)}”. Try a song or era name.</li>`};
 const pick=i=>{const x=cur[i];if(!x)return;closeSearch();const g=x.go;
  if(typeof g==='string'){if(g.startsWith('#/world/')&&g.includes('?song=')){const [h,sq]=g.split('?song=');location.hash=h;setTimeout(()=>findSong(decodeURIComponent(sq)),500)}else if(location.hash===g){window.dispatchEvent(new HashChangeEvent('hashchange'))}else location.hash=g}
  else if(g.game){if(window.NWGame)NWGame.open(g.game,null)}else if(g.yt){trailer(g.yt,g.t)}};
 q.addEventListener('input',draw);R.addEventListener('click',e=>{const li=e.target.closest('[data-i]');if(li)pick(+li.dataset.i)});
 q.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();pick(sel)}else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();sel=Math.max(0,Math.min(cur.length-1,sel+(e.key==='ArrowDown'?1:-1)));$$('li',R).forEach((l,i)=>l.setAttribute('aria-selected',i===sel));const l=$$('li',R)[sel];l&&l.scrollIntoView({block:'nearest'})}});
 $('.nws-chips',o).addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(b){q.value=b.dataset.q;draw();q.focus()}});
 o.addEventListener('click',e=>{if(e.target===o||e.target.closest('.nws-x'))closeSearch()});draw();setTimeout(()=>q.focus(),30)}
function closeSearch(){const o=$('.nws');if(o){o.remove();document.body.classList.remove('nws-on')}}
function findSong(t){const all=$$('#app li,#app button,#app .trk,#app [data-track]');const el=all.find(e=>e.textContent.trim().toLowerCase().startsWith(t.toLowerCase()));if(el){el.scrollIntoView({block:'center'});el.classList.add('nw3-glow');setTimeout(()=>el.classList.remove('nw3-glow'),2600)}}
addEventListener('keydown',e=>{if(e.key==='/'&&!/input|textarea|select/i.test((document.activeElement||{}).tagName||'')){e.preventDefault();openSearch()}});

/* ---------- HOME additions: era emblems under the logo, JOIN block, rooms strip ---------- */
function home(){const hero=$('#app header.hero');if(!hero||$('#nw3-emb'))return;
 const E=(window.NW&&NW.eras)||[];
 hero.insertAdjacentHTML('afterend',`<nav class="nw3-emb" id="nw3-emb" aria-label="Pick a world"><a href="#arcade" class="emb-snk" aria-label="The Nudy World arcade"><canvas class="tart" data-art="snake" width="96" height="96"></canvas><small>ARCADE</small></a><a href="#/world/ea-monster" class="emb-ea" aria-label="EA Monster world"><img src="img/ea-mon-body.webp" alt="" width="270" height="300" loading="lazy"><small>EA MONSTER</small></a>${E.map(e=>`<a href="#/world/${e.slug}" aria-label="${esc(e.title)} world"><img src="img/thumb-${e.slug}.webp" alt="" width="120" height="120" loading="lazy" decoding="async"><small>${esc(e.title)}</small></a>`).join('')}</nav>`);
 const drops=$('#drops');const joined=LS.g('nw-joined')==='1';
 const jb=`<section class="nw3-jblk" id="join-blk"><div><p class="nw3-k">${joined?'YOU\u2019RE ON THE LIST':'FREE · 20 SECONDS'}</p><h2>${joined?'WELCOME TO <span>NUDY WORLD</span>':'JOIN <span>NUDY WORLD</span>'}</h2><p>${joined?'Make your Slime fan card and get a number.':'First to know about drops, videos and Nudy World events.'}</p></div><a class="nw3-go" href="${joined?'#/card':'#/join'}">${joined?'Make my fan card':'Join now'}</a></section>`;
 (drops||$('#countdown')||hero).insertAdjacentHTML(drops?'beforebegin':'afterend',jb);
 const arc=$('#arcade');const rooms=`<section class="nw3-rooms" id="rooms"><a href="#/tv" class="rm rm-tv"><b>TV ROOM</b><small>${HAL?'Nudy\u2019s Halloween shelf is up':'Movies by genre'}</small></a><a href="#/latest" class="rm rm-lt"${(()=>{const g=((window.NW3&&NW3.ig)||[]).slice().sort((a,b)=>a.d<b.d?1:-1)[0];return g?` style="--lt:url(${g.img})"`:''})()}><b>LATEST</b><small>His newest posts</small></a><a href="#/pde" class="rm rm-pde"><b>PDE</b><small>Paradise East</small></a><a href="#/features" class="rm rm-ft"><b>COLLABS</b><small>21 x Nudy + features</small></a></section>`;
 if(arc)arc.insertAdjacentHTML('afterend',rooms);
}


/* ---------- interviews: never the same video twice in one list (Ki, Oct 18) ---------- */
function dedupeVids(){const seen=new Map();$$('#app [data-yt],#app [data-v]').forEach(el=>{const id=el.dataset.yt||el.dataset.v;if(!id||!/^[\w-]{11}$/.test(id))return;const box=el.closest('ul,ol,.bp-car,.bp-ints,.vids,.watch,section')||document;const k=(box.id||box.className||'x')+'|'+id;const li=el.closest('li,.bp-int,.vcard')||el;if(seen.has(k)&&seen.get(k)!==li){li.style.display='none'}else seen.set(k,li)})}

/* ---------- router ---------- */
function myRoute(h){if(h==='#/join'||/^#\/join\?/.test(h)||h==='#/qr')return joinPage(),true;
 const m=h.match(/^#\/tv(?:\/([\w-]+))?$/);if(m)return tvPage(m[1]),true;
 if(h==='#/latest')return latestPage(),true;if(h==='#/pde')return pdePage(),true;return false}
function hook(){const F=window.NWFan;if(F&&!F._bp3){const o=F.route;F.route=h=>myRoute(h)||o(h);F._bp3=1;return true}if(!F&&!window._nw3r){window.NWFan={route:myRoute,heroCta:()=>'',wallTeaser:()=>'',sync:()=>{}};window._nw3r=1;return true}return false}
hook();bar();
new MutationObserver(()=>{home();bar();dedupeVids()}).observe(app,{childList:true});
dedupeVids();
if(myRoute.length&&/^#\/(join|tv|latest|pde|qr)/.test(location.hash))myRoute(location.hash);else home();

/* ---------- private visit log (one per page load; no IPs; skipped for test browsers) ---------- */
try{if(!navigator.webdriver&&location.hostname!=='localhost'&&!/nw\.local/.test(location.hostname)){const body=JSON.stringify({r:(location.hash||'/').slice(0,80),ref:document.referrer||''});
 const send=()=>{try{fetch('/api/v',{method:'POST',headers:{'content-type':'application/json'},body,keepalive:true}).catch(()=>{})}catch(e){}};('requestIdleCallback' in window)?requestIdleCallback(send,{timeout:4000}):setTimeout(send,1500)}}catch(e){}
})();
