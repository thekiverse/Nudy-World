/* owner #9 Oct 19 2026 (Ki 6:19 "No snake by game"): each world's PLAY row shows that world's own games, no Snake. */
window.NW_WG={slimeball:['snake','hop','runner'],'nudy-land':['nland','snake'],slimerre:['sseeds','sstack','snake'],anyways:['eightball','snake'],'dr-ev4l':['ev4l','snake'],'rich-shooter':['rshoot','snake'],'ea-monster':['aorbit','whack','snake'],gumbo:['gumbo','jdm','snake'],'slimerre-2':['sslide','runner','snake'],paradise:['pdive','snake'],'just-doin-me':['jdmcd','snake'],'faded-in-the-booth':['booth','snake']};

(()=>{
const D = window.NW, E = D.eras, $ = (s,r=document)=>r.querySelector(s);
const app = $('#app');
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bySlug = Object.fromEntries(E.map(e=>[e.slug,e]));
const B = e => ''; /* Oct 16 2026: art copied into this site so the kit canvases stay same-origin */
const TV='?v=10';
const TXT={gumbo:1,'just-doin-me':1}; /* Ki 1:37 AM Oct 16: original Gumbo title; Just Doin Me in readable title case */
const JDMT='<img class="jdm-cov" src="img/jdm-title-cover.webp?v=1" width="555" height="296" alt="Just Doin Me" decoding="async" loading="lazy">'; /* KV-503 #6/22: the real cover lettering, cut from the album art */
const TI=(slug,k,alt,cls='')=>`<img class="tart-img t-${k} ${cls}" src="img/t/${slug}-${k}.webp${TV}" alt="${esc(alt)}" loading="lazy" decoding="async">`;
window.NWTI=TI;
const TARGET = Date.parse('2026-10-28T04:00:00Z'); // Oct 28 2026 12:00 AM ET (EDT)
let tick = null;
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),1600)}
window.NWtoast = toast;
function best(k){return +(localStorage.getItem('nw-best-'+k)||0)}
window.NWbest = best;

const GAMES = window.NWGAMES = {
 snake:{t:'Slime Snake',ic:'<canvas class="tart" data-art="snake" width="128" height="128"></canvas>',d:'Eat up. Don\u2019t hit yourself.',bg:'linear-gradient(140deg,#0f3b0f,#39ff14)'},
 runner:{t:'Zone 6 Runner',ic:'<canvas class="tart" data-art="ice" width="128" height="128"></canvas>',d:'Stack the bags. Dodge the police.',bg:'linear-gradient(140deg,#1a1a40,#ff3b1f)'},
 whack:{t:'Whack-a-Monster',ic:'<canvas class="tart" data-art="monster" width="128" height="128"></canvas>',d:'Smack the monster.',bg:'linear-gradient(140deg,#041204,#138a00)'},
 gumbo:{t:'Gumbo Drop',ic:'<canvas class="tart" data-art="gumbo" width="128" height="128"></canvas>',d:'Catch the food. Dodge the roaches.',bg:'linear-gradient(140deg,#6e0b0b,#d2ad72)'},
 guess:{t:'Guess the Era',ic:'<canvas class="tart" data-art="disc" width="128" height="128"></canvas>',d:'Which era is it?',bg:'linear-gradient(140deg,#063b3d,#0fa3a3)'},
 bar:{t:'Finish the Bar',ic:'<canvas class="tart" data-art="mic" width="128" height="128"></canvas>',d:'Pick the next line.',bg:'linear-gradient(140deg,#2a0606,#b3121a)'},
 chase:{t:'Nightmare Maze',ic:'<canvas class="tart" data-art="maze" width="128" height="128"></canvas>',d:'Grab the ice. Flip the police.',bg:'linear-gradient(140deg,#041a06,#0f5c12)'},
 hop:{t:'Slimeball Hop',ic:'<canvas class="tart" data-art="slither" width="128" height="128"></canvas>',d:'Cross the traffic. Don\u2019t fall in.',bg:'linear-gradient(140deg,#1d0f2e,#0b4d22)'}
};
window.NWGAMES = GAMES;

function ribbon(){
  /* Just Doin Me is out (Oct 28 2026) — no pre-save state left, ribbon always reads OUT NOW (Ki, 2:06 AM Oct 29: no pre-add/pre-save wording anywhere) */
  const items = ['<b>JUST DOIN ME</b> OUT NOW','YOUNG NUDY','NUDY WORLD'];
  const s = items.map(i=>`<span>${i}</span>`).join('');
  return `<div class="ribbon" role="note" aria-label="Just Doin Me 10.28"><div class="track" aria-hidden="true">${s+s+s+s}</div></div>`;
}
function countdown(){
  return `<div class="count" id="count"><div class="k">YOUNG NUDY · NEW ALBUM</div><h3 class="jdm-h3">${JDMT}</h3>
  <div class="clock" id="clock" aria-live="off"><div><b data-u="d">--</b><small>days</small></div><div><b data-u="h">--</b><small>hrs</small></div><div><b data-u="m">--</b><small>min</small></div><div><b data-u="s">--</b><small>sec</small></div></div>
  <div class="k" id="cdl">DROPS WED OCT 28 · 12:00 AM ET</div><p style="margin:14px 0 0"><a class="btn w" href="https://youngnudy.lnk.to/justdoinme" target="_blank" rel="noopener">Stream Just Doin Me — out now</a></p></div>`;
}
function nightmare(){
  /* Ki 11:42 PM Oct 28 2026: "take out the information about the Halloween party because that's today and it's going, it's leaving" -- Nudy's Nightmare (Oct 28 Villains & Vixens Ball) flyer retired. Function kept (3 call sites: home #extras, app.js just-doin-me world section, era.js e2-nm section) so nothing else has to change; it now renders nothing. */
  return '';
}
window.NWnightmare=nightmare;
function runClock(){
  clearInterval(tick);
  const f=()=>{const c=$('#clock'); if(!c){clearInterval(tick);return}
    /* perf (Ki 6:47 AM Oct 20): while an arcade game covers the page the hidden clock waits, so its ticks stop waking every page script mid-game */if(document.querySelector('.cl-ov.on,#gover.on'))return;
    let ms=TARGET-Date.now();
    if(ms<=0){c.innerHTML='<div style="padding:10px 18px"><b>OUT NOW</b><small>stream it</small></div>';$('#cdl').textContent='JUST DOIN ME IS OUT';clearInterval(tick);return}
    const d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5),m=Math.floor(ms%36e5/6e4),s=Math.floor(ms%6e4/1e3);
    const put=(u,v)=>{const e=c.querySelector('[data-u='+u+']');v=String(v);if(e&&e.textContent!==v)e.textContent=v};put('d',d);put('h',String(h).padStart(2,'0'));put('m',String(m).padStart(2,'0'));put('s',String(s).padStart(2,'0'));};
  f(); tick=setInterval(f,1000);
}
function gameTile(k,era){const g=GAMES[k];const b=best(k+(era?'-'+era:''));
  return `<button class="gtile" style="background:${g.bg}" data-game="${k}" ${era?`data-era="${era}"`:''}><span class="ic" aria-hidden="true">${g.ic}</span><b>${g.t}</b><small>${g.d}</small>${b?`<span class="best">BEST ${b}</span>`:''}</button>`}

function home(){
  document.title='NUDY WORLD · every Young Nudy era, one world';
  document.body.style.background='#000';delete document.documentElement.dataset.era;
  app.innerHTML = `${ribbon()}
  <header class="hero">
   <h1 style="margin:0"><img class="logo" src="img/nudy-world-logo.webp?v=17" width="1200" height="851" alt="NUDY WORLD logo: dripping slime letters with a horror doll on top" fetchpriority="high"></h1>
   <p class="tag">Every era. Every world. <em>One Slimeball.</em></p>
  </header>
  <div class="wrap">
   <section id="countdown" aria-label="Countdown to Just Doin Me">${countdown()}</section>
   <section id="worlds"><h2 class="sec hart">${TI('home','pick','Pick a world')}</h2><p class="lead">Every album got its own world.</p>
    <div class="worlds">${E.map(e=>`<a class="wcard ${e.slug==='just-doin-me'?'new':''}" href="#/world/${e.slug}" style="--c-bg:${e.pal.bg};--c-ink:${e.pal.ink};--c-acc:${e.slug==='anyways'?'#0d0d0d':e.pal.acc};--c-font:'${e.font}'"><span class="yr">${esc(e.years)}</span><img src="img/thumb-${e.slug}.webp" width="240" height="240" loading="lazy" alt="${esc(e.sub)} cover"><span class="lbl">${e.slug==='just-doin-me'?`<b class="ti jdmt">${JDMT}</b>`:TXT[e.slug]?`<b>${esc(e.title)}</b>`:`<b class="ti">${TI(e.slug,'title',e.title,'lz')}</b>`}<small>${esc(e.kind)}</small></span></a>`).join('')}</div></section>
   <section id="arcade"><h2 class="sec hart">${TI('home','arcade','The arcade')}</h2><p class="lead">Eight games, built for thumbs. Your best scores save on this phone.</p>
    <div class="arcade">${Object.keys(GAMES).map(k=>gameTile(k)).join('')}</div></section>
   <section id="extras" aria-label="Nudy's Nightmare, fans and radio"><div class="xrow">${window.NWFan?NWFan.heroCta():''}<a class="radiocta" href="#/music">NUDY RADIO · search any song</a></div>${nightmare()}</section>
   ${window.NWFan?NWFan.wallTeaser():''}
   ${window.NWGal?NWGal.section():''}
   <section id="links"><h2 class="sec hart">${TI('home','links','Nudy Links')}</h2><p class="lead">Go straight to the source.</p>
    <div class="links">${D.links.map(([t,u])=>`<a ${/Pre-save|out now/i.test(t)?'class="hot"':''} href="${u}" target="_blank" rel="noopener">${esc(t)}</a>`).join('')}</div></section>
   ${window.NWKit?NWKit.section():''}
  </div>`;
  runClock();
}

function vidCard(v){return `<div class="vid"><button data-yt="${v.id}" aria-label="Play ${esc(v.title)}" style="background-image:url(https://i.ytimg.com/vi/${v.id}/hqdefault.jpg)"></button><span class="vt">${esc(v.title)}</span></div>`}

function world(slug){
  const e=bySlug[slug]; if(!e) return home();
  const i=E.indexOf(e), prev=E[(i-1+E.length)%E.length], next=E[(i+1)%E.length];
  document.title=`${e.title} · NUDY WORLD`;
  document.body.style.background=e.pal.bg;document.documentElement.dataset.era=e.slug;document.documentElement.style.setProperty('--era-bg',e.pal.bg);document.documentElement.style.setProperty('--era-bg2',e.pal.bg2);document.documentElement.style.setProperty('--era-acc',e.slug==='anyways'?'#0d0d0d':e.pal.acc);document.documentElement.style.setProperty('--era-ink',e.pal.ink);
  const st=`--bg:${e.pal.bg};--bg2:${e.pal.bg2};--ink:${e.pal.ink};--acc:${e.pal.acc};--acc2:${e.pal.acc2};--font:'${e.font}'`;
  const minis=(e.extra||[]).length?`<div class="minis"><figure><img src="${B(e)}img/cover-${e.slug}.webp" loading="lazy" alt="Slimeball cover"><figcaption>Slimeball · 2016</figcaption></figure><figure><img src="${B(e)}img/cover-slimeball-2.webp" loading="lazy" alt="Slimeball 2 cover"><figcaption>Slimeball 2 · 2017</figcaption></figure><figure><img src="${B(e)}img/cover-slimeball-3.webp" loading="lazy" alt="Slimeball 3 cover"><figcaption>Slimeball 3 · 2018</figcaption></figure></div>`:'';
  app.innerHTML = `${ribbon()}<article class="world era-${e.slug} tex-${e.tex} ${e.light?'light':''}" style="${st}">
   ${e.slug==='gumbo'?'<div class="gtable" aria-hidden="true"></div>':''}
   <a class="back" href="#/">← All worlds</a>
   <header class="w-hero"><span class="chip">${esc(e.kind)} · ${esc(e.years)}</span>
    <img class="w-logo" src="${B(e)}img/logo-${e.slug}.webp?v=2" width="1080" height="720" alt="NUDY WORLD · ${esc(e.title)} era logo">
    ${e.slug==='just-doin-me'?`<h1 class="w-title ti jdm-h1" tabindex="-1">${JDMT}</h1>`:`<h1 class="w-title ${TXT[e.slug]?'dfont':'ti'}" tabindex="-1">${TXT[e.slug]?esc(e.title):TI(e.slug,'title',e.title)}</h1>`}${e.sub.toLowerCase().replace(/[^a-z0-9]/g,'')!==e.title.toLowerCase().replace(/[^a-z0-9]/g,'')?`<div class="w-sub">${esc(e.sub)}</div>`:''}${e.quote?`<blockquote class="w-quote"><p>“${esc(e.quote.q)}”</p><cite>— Young Nudy · <a href="${e.quote.u}" target="_blank" rel="noopener">${esc(e.quote.s)}</a></cite></blockquote>`:''}</header>
   <div class="wrap">
    ${e.slug==='just-doin-me'?`<section class="w-sec">${countdown()}${nightmare()}</section>`:''}
    <section class="w-sec"><div class="cover-row"><div><img class="cover" src="${B(e)}img/cover-${e.slug}.webp" width="800" height="800" loading="lazy" alt="${esc(e.sub)} album cover">${minis}</div>
     <div><h3 class="dfont">The facts</h3><ul class="facts">${e.facts.map(f=>`<li>${esc(f.t)}<br><a href="${f.u}" target="_blank" rel="noopener">Source: ${esc(f.s)}</a></li>`).join('')}</ul></div></div></section>
    <section class="w-sec"><h3 class="dfont">Key tracks</h3><p class="vhint" style="display:block">Tap a track to play it.</p><div class="tracks">${e.tracks.map(t=>`<button type="button" class="ktrk" data-track="${esc(t)}" data-era="${e.slug}"><i aria-hidden="true"></i>${esc(t)}</button>`).join('')}</div></section>
    <section class="w-sec"><h3 class="dfont">Play this world</h3><div class="play-row">
      
      ${(NW_WG[e.slug]||e.games).filter(g=>GAMES[g]).map(g=>`<button class="wgame" data-game="${g}" data-era="${e.slug}"><span class="ic" aria-hidden="true">${GAMES[g].ic}</span><span><b class="dfont">${GAMES[g].t}</b><small>${GAMES[g].d}</small></span></button>`).join('')}
    </div></section>
    ${e.videos.length?`<section class="w-sec"><h3 class="dfont">Watch</h3>${e.videos.length>1?`<p class="vhint">${e.videos.length} videos · swipe →</p>`:''}<div class="vids">${e.videos.map(vidCard).join('')}</div></section>`:''}
    <nav class="pn" aria-label="More worlds"><a href="#/world/${prev.slug}"><img src="img/thumb-${prev.slug}.webp" alt="">← ${esc(prev.title)}</a><a class="nx" href="#/world/${next.slug}"><img src="img/thumb-${next.slug}.webp" alt="">${esc(next.title)} →</a></nav>
   </div></article>`;
  if(e.slug==='just-doin-me') runClock(); else clearInterval(tick);
  prefetchTracks(e); markTrack();
}


/* Key tracks become the soundtrack (Ki, Oct 16 2026): official YouTube audio through the hidden player */
const TRK={};
const nrm=s=>String(s).toLowerCase().replace(/young\s*nudy\s*[-–:]?\s*/,'').replace(/\((feat|ft)[^)]*\)|\[[^\]]*\]|\b(feat|ft)\..*$/g,'').replace(/\(.*?\)/g,'').replace(/[^a-z0-9]/g,'');
function trackLocal(e,t){const n=nrm(t);if(!n)return null;const v=(e.videos||[]).find(v=>nrm(v.title).startsWith(n));return v?v.id:null}
function trackFetch(e,t){const k=e.slug+'|'+t;if(TRK[k])return Promise.resolve(TRK[k]);
  const loc=trackLocal(e,t);if(loc){TRK[k]=loc;try{sessionStorage.setItem('nwtrk|'+k,loc)}catch(_){}return Promise.resolve(loc)} /* verified id already on file (Ki, Oct 29: use YouTube Music as the ID source, not a live guess) */
  let c=null;try{c=sessionStorage.getItem('nwtrk|'+k)}catch(_){} if(c){TRK[k]=c;return Promise.resolve(c)}
  const n=nrm(t);
  return fetch('/api/yt?q='+encodeURIComponent('Young Nudy '+t.replace(/\(.*?\)/g,'').trim())).then(r=>r.json()).then(d=>{const its=(d.items||[]).filter(x=>/young ?nudy/i.test(x.channel||''));
    const it=its.find(x=>nrm(x.title).startsWith(n))||its.find(x=>nrm(x.title).includes(n));if(it){TRK[k]=it.id;try{sessionStorage.setItem('nwtrk|'+k,it.id)}catch(_){}}return TRK[k]||null}).catch(()=>null)}
function prefetchTracks(e){e.tracks.forEach((t,i)=>{const k=e.slug+'|'+t;const id=trackLocal(e,t);if(id){TRK[k]=id;return}setTimeout(()=>trackFetch(e,t),300*i)})}
window.NWtrack={get:(slug,t)=>TRK[slug+'|'+t],fetch:(slug,t)=>trackFetch(bySlug[slug],t)};
function markTrack(){const cur=window.NWSound&&NWSound.trackKey;document.querySelectorAll('.ktrk').forEach(b=>b.classList.toggle('on',cur===b.dataset.era+'|'+b.dataset.track))}
window.NWmarkTrack=markTrack;
document.addEventListener('click',ev=>{
  const b=ev.target.closest('.ktrk');
  if(b){const e=bySlug[b.dataset.era],t=b.dataset.track,k=e.slug+'|'+t,id=TRK[k];
    if(id){window.NWPlayTrack&&NWPlayTrack(id,t,k);markTrack();return}
    b.classList.add('wait');trackFetch(e,t).then(id=>{b.classList.remove('wait');if(id){NWPlayTrack(id,t,k);markTrack()}else toast('That one isn\u2019t on his YouTube')});return}
  const tg=ev.target.closest('.tracks-toggle');
  if(tg){const ex=tg.previousElementSibling;if(ex&&ex.classList.contains('tracks-extra')){const open=ex.hasAttribute('hidden');const total=tg.dataset.total||'';if(open){ex.removeAttribute('hidden');tg.textContent='Show fewer tracks ▴';tg.setAttribute('aria-expanded','true')}else{ex.setAttribute('hidden','');tg.textContent='Show all '+total+' tracks ▾';tg.setAttribute('aria-expanded','false')}}return}
  const h=ev.target.closest('.w-title');
  if(h){h.classList.remove('pop');void h.offsetWidth;h.classList.add('pop');
    if(h.closest('.era-rich-shooter')||h.closest('.era-faded-in-the-booth')){const r=h.getBoundingClientRect();for(let i=0;i<14;i++){const s=document.createElement('i');s.className='spark';const a=Math.random()*Math.PI*2,d=60+Math.random()*110;
      s.style.left=(r.width*(.15+Math.random()*.7))+'px';s.style.top=(r.height*(.2+Math.random()*.6))+'px';s.style.setProperty('--dx',Math.cos(a)*d+'px');s.style.setProperty('--dy',Math.sin(a)*d*.6+'px');s.style.animationDelay=(Math.random()*.15)+'s';h.appendChild(s);setTimeout(()=>s.remove(),1300)}}}
});

/* ---------- events ---------- */
document.addEventListener('click',ev=>{
  const t=ev.target.closest('[data-yt],[data-game],[data-copy]'); if(!t) return;
  if(t.dataset.yt){const id=t.dataset.yt;const f=document.createElement('iframe');f.src=`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.title=t.getAttribute('aria-label');t.parentNode.replaceChild(f,t);return}
  if(t.dataset.game){window.NWGame.open(t.dataset.game,t.dataset.era||null);return}
  if(t.dataset.copy){const s=t.dataset.copy;(navigator.clipboard?navigator.clipboard.writeText(s):Promise.reject()).then(()=>toast('Caption copied'),()=>{const ta=document.createElement('textarea');ta.value=s;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();toast('Caption copied')});}
});
function route(){
  window.NWGame && window.NWGame.close(true);
  const h=location.hash; if(!/^#\/world\//.test(h)){delete document.documentElement.dataset.era} /* Oct 17: music/fan pages never keep the last era's logo */ if(window.NWFan&&window.NWFan.route(h)) return; if(/^#\/fav/.test(h)&&window.NWFav){NWFav.render(app);window.scrollTo(0,0);return} if(/^#\/?music/.test(h)&&window.NWMusic){NWMusic.render(app);return} if(/^#\/(features|collabs)/.test(h)&&window.NWBP){NWBP.features(app);return} const em=h.match(/^#\/era\/([\w-]+)/); if(em){location.replace('#/world/'+em[1]);return}
  const m=h.match(/^#\/world\/([\w-]+)/);
  if(m) { world(m[1]); window.scrollTo(0,0); }
  else { home(); const g=h.match(/^#\/play\/(\w+)/); if(g) setTimeout(()=>window.NWGame.open(g[1],null),50);
    const sec=h.match(/^#(worlds|arcade|links|countdown|fans)$/); if(sec){ setTimeout(()=>document.getElementById(sec[1])?.scrollIntoView(),30) } else window.scrollTo(0,0); }
}
window.addEventListener('message',m=>{const d=m.data;if(d&&d.nwkit&&d.h){const f=document.querySelector('.kitframe');if(!f)return;const want=Math.min(1400,Math.max(200,Math.ceil(d.h)+2)),cur=f.getBoundingClientRect().height;if(Math.abs(want-cur)>6)f.style.height=want+'px'}});
window.addEventListener('hashchange',route); route();
})();
