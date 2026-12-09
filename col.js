/* fix519 (Ki 5:22 PM Oct 19): ALL chip first; an artist shows every song with them (any year); a year shows every song that year (any artist). */
/* col.js · NUDY WORLD · COLLABS showpiece (#/collabs) — Ki 1:00 AM Oct 19 2026 "Collab page turn up". Websites by Ki.
   Data: window.NWCOL (verified by the collabs helper: official uploads, covers, artist photos) when present, else the site's own verified lists (NWBP_DATA.t21 + feat).
   Every card plays in the site's main music player (nw-queue.js, Ki 9:28 AM Oct 30 2026: no pop-out video, the rotation keeps going after it). Revert = drop this tag + col.css. */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const app=$('#app');if(!app)return;
const PLAY='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>';
const ERAS=[['slimeball','Slimeball',2015,2018],['slimerre',"Sli'merre",2019,2019],['anyways','Anyways',2020,2020],['dr-ev4l','Dr. Ev4l + Rich Shooter',2021,2021],['ea-monster','EA Monster',2022,2022],['gumbo','Gumbo',2023,2023],['slimerre-2',"Sli'merre 2",2024,2024],['paradise','Paradise',2025,2025],['just-doin-me','Just Doin Me',2026,2027]];
const NAMES={'slimeball':'Slimeball','nudy-land':'Nudy Land','slimerre':"Sli'merre",'faded-in-the-booth':'Faded in the Booth','anyways':'Anyways','dr-ev4l':'Dr. Ev4l','rich-shooter':'Rich Shooter','ea-monster':'EA Monster','gumbo':'Gumbo','slimerre-2':"Sli'merre 2",'paradise':'Paradise','just-doin-me':'Just Doin Me'};
const ORDER=Object.keys(NAMES);
const eraOf=y=>{y=parseInt(y,10)||0;const e=ERAS.find(e=>y>=e[2]&&y<=e[3]);return e?e[0]:''};
const SKIPA=/^(young nudy|dreamville|nudy)$/i;
function parseArtists(c){c=String(c||'').split(' · ')[0];return c.split(/\s+(?:ft\.|feat\.|featuring|x|×|&|with|and)\s+|,\s*/i).map(s=>s.trim()).filter(s=>s&&!SKIPA.test(s))}
let DATA=null;
function data(){if(DATA)return DATA;const C=window.NWCOL,B=window.NWBP_DATA||{};let list=[],arts={};
 if(C&&C.collabs&&C.collabs.length){list=C.collabs.map(x=>({id:x.id,t:x.t,a:(x.artists||[]).filter(n=>!SKIPA.test(n)),al:x.al||'',y:String(x.y||''),era:x.era||eraOf(x.y),cover:x.cover||'',hero:!!x.hero,role:x.role||'',tag:x.tag||'',card:x.card||''}));
  (C.artists||[]).forEach(a=>{arts[a.n]={n:a.n,img:a.img||''}})}
 else{const seen={};const HERO={'lIM1hejXzhw':1,'hJBAzPsLZ00':1,'lFN9jDziQ78':1,'seppD-MuFvQ':1,'RbHnJNmbXVI':1,'M46mdd02xfM':1};
  (B.t21||[]).concat(B.feat||[]).forEach(x=>{if(!x.id||seen[x.id]||(B.noth||[]).indexOf(x.id)>=0)return;seen[x.id]=1;const al=x.al||(String(x.c).split(' · ')[1]||'');list.push({id:x.id,t:x.t,a:parseArtists(x.c),al:al,y:String(x.y||''),era:eraOf(x.y),cover:'',hero:!!HERO[x.id]})})}
 list.forEach(x=>x.a.forEach(n=>{arts[n]=arts[n]||{n:n,img:''};arts[n].count=(arts[n].count||0)+1}));
 list.sort((p,q)=>String(q.y).localeCompare(String(p.y)));
 const al=Object.values(arts).filter(a=>a.count).sort((p,q)=>q.count-p.count||p.n.localeCompare(q.n));
 return DATA={list:list,arts:al}}
const NC=()=>!!(window.NWCOL&&window.NWCOL.collabs);const cov=x=>x.cover?x.cover:(NC()?'':'https://i.ytimg.com/vi/'+x.id+'/hqdefault.jpg');
const ini=n=>n.replace(/[^A-Za-z0-9 ]/g,'').split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase();
const hue=n=>{let h=0;for(const c of n)h=(h*31+c.charCodeAt(0))%360;return h};
const who=x=>x.a.length?'Young Nudy × '+x.a.join(', '):'Young Nudy';
function card(x,i,big){return `<a class="col-c${big?' col-hero':''}" role="button" tabindex="0" data-yt="${esc(x.id)}" data-yt-t="${esc(x.t+' · '+who(x))}" data-era="${esc(x.era)}" data-y="${esc(x.y)}" data-a="${esc(x.a.join('|'))}" style="--d:${Math.min(i,14)*45}ms">
 <span class="col-cv">${cov(x)?`<img src="${esc(cov(x))}" alt="" loading="${big||i<6?'eager':'lazy'}" decoding="async" width="480" height="${x.cover?480:360}"${x.cover?'':' class="col-yt"'}>`:x.card?`<span class="col-tc col-tc-${esc(x.card)}" aria-hidden="true"><i class="col-tcl">${esc(x.y)}</i><b>${esc(x.t)}</b><small>${esc(x.a.join(' \u00b7 '))}</small><em>${esc(x.al)}</em></span>`:`<span class="col-tc" style="--h:${hue(x.t)}"><b>${esc(x.t)}</b><small>${esc(x.a.join(' \u00b7 '))}</small><em>${esc(x.y)}</em></span>`}<i class="col-pl">${PLAY}</i>${big?`<b class="col-tag">${esc(x.tag||'HEAVY HITTER')}</b>`:''}</span>
 <span class="col-tx"><b class="col-t">${esc(x.t)}</b><span class="col-w">${esc(who(x))}</span><small>${esc([x.y,x.al].filter(Boolean).join(' · '))}</small></span></a>`}
function page(){const D=data();document.title='FEATURES & COLLABS · NUDY WORLD';delete document.documentElement.dataset.era;
 const heroes=D.list.filter(x=>x.hero).slice(0,8);
 const eras=[...new Set(D.list.map(x=>String(x.y||'')).filter(y=>/^\d{4}$/.test(y)))].sort((a,b)=>b.localeCompare(a)).map(y=>[y,y]);/* bp4v (Ki 4:33): YEAR chips, real release years */
 const strip=D.arts.map(a=>`<button type="button" class="col-av" data-a="${esc(a.n)}" aria-pressed="false" aria-label="Show songs with ${esc(a.n)}">${a.img?`<img src="${esc(a.img)}" alt="" width="120" height="120" loading="lazy" decoding="async">`:`<span class="col-mono" style="--h:${hue(a.n)}">${esc(ini(a.n))}</span>`}<b>${esc(a.n)}</b><small>${a.count} song${a.count>1?'s':''}</small></button>`).join('');
 app.innerHTML=`<div class="nw3 colw">
 <a class="nw3-back" href="#worlds">\u2190 ALL WORLDS</a>
 <header class="col-h"><div class="col-lock" aria-hidden="true"><span class="col-l1">NUDY</span><span class="col-x">\u00d7</span><span class="col-l2">THE<br>WORLD</span></div>
  <h1 class="col-h1">Features &amp; Collabs</h1>
  <p class="col-sub">Every verified song he\u2019s shared, from the cousins to the features. <b>${D.list.length} songs</b> \u00b7 <b>${D.arts.length} artists</b>. Tap a cover and it plays.</p></header>
 ${heroes.length?`<section class="col-sec"><h2 class="col-s">The heavy hitters</h2><div class="col-heroes" role="list">${heroes.map((x,i)=>card(x,i,1)).join('')}</div>${NC()?'<p class="col-cr">Chart peaks and certifications: Billboard and RIAA, via Wikipedia.</p>':''}</section>`:''}
 <section class="col-sec"><h2 class="col-s">Who\u2019s been on a Nudy song</h2><div class="col-strip"><button type="button" class="col-av col-all" data-a="" aria-pressed="true" aria-label="Show every song"><span class="col-mono col-mono-all">ALL</span><b>All</b><small>${D.list.length} songs</small></button>${strip}</div></section>
 <section class="col-sec" id="col-wall"><h2 class="col-s">Every collab</h2>
  <div class="col-f" role="group" aria-label="Filter by year"><button type="button" class="col-fb on" data-era="" aria-pressed="true">All</button>${eras.map(e=>`<button type="button" class="col-fb" data-era="${e[0]}" aria-pressed="false">${esc(e[1])}</button>`).join('')}</div>
  <p class="col-now" aria-live="polite"></p>
  <div class="col-wall">${D.list.map((x,i)=>card(x,i,0)).join('')}</div>
  <p class="col-empty" hidden>No songs with that pick yet.</p></section>
 <p class="nw3-note">Verified uploads only \u00b7 Unofficial fan page \u00b7 not affiliated with Young Nudy, PDE or his label.</p>
 </div>`;
 let fe='',fa='';const wall=$('.col-wall',app),now=$('.col-now',app);
 function apply(){let n=0;$$('.col-c',wall).forEach(c=>{const ok=(!fe||c.dataset.y===fe)&&(!fa||c.dataset.a.split('|').indexOf(fa)>=0);c.hidden=!ok;if(ok)n++});
  $('.col-empty',app).hidden=n>0;$$('.col-fb',app).forEach(b=>{const on=b.dataset.era===fe;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
  $$('.col-av',app).forEach(b=>{const on=b.dataset.a===fa;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
  now.textContent=(fa||fe)?`${n} song${n===1?'':'s'}${fa?' with '+fa:''}${fe?' \u00b7 '+fe:''}`:''}
 app.addEventListener('click',e=>{const b=e.target.closest('.col-fb,.col-av');if(!b||!app.contains(b))return;
  if(b.classList.contains('col-fb')){fe=b.dataset.era;fa=''}else{fa=fa===b.dataset.a?'':b.dataset.a;fe='';$('#col-wall',app).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})}apply()});
 window.scrollTo(0,0)}
function route(h){if(/^#\/(collabs|features)\/?$/.test(h)){page();return true}return false}
function hook(){const F=window.NWFan;if(F&&!F._col){const o=F.route;F.route=h=>route(h)||(o?o(h):false);F._col=1;return true}return false}
if(!hook())window.addEventListener('DOMContentLoaded',hook);
function chk(){if(/^#\/(collabs|features)\/?$/.test(location.hash)&&!$('.colw',app))page()}
window.addEventListener('hashchange',()=>setTimeout(chk,0));
new MutationObserver(()=>{if(/^#\/(collabs|features)\/?$/.test(location.hash)&&!$('.colw',app)&&app.childElementCount)setTimeout(chk,0)}).observe(app,{childList:true});
if(document.readyState!=='loading')setTimeout(chk,50);else document.addEventListener('DOMContentLoaded',()=>setTimeout(chk,50));
})();
