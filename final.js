/* final.js · Nudy FINAL PUSH (Ki voice note 4:01 PM Oct 18 2026). Websites by Ki. Revert = drop this <script>.
   1) THEN / NOW: his real 2018 FADER shot beside his 2025 Spotify photo. No caption, just the years.
   2) The snake, said without saying it: the snake-loc medallion from the real Just Doin Me cover + his own words (The FADER, 2019).
   3) Just Doin Me first: a door from the home countdown straight into the Just Doin Me world. */
(()=>{
const NOWPIC=window.NW_NOWPIC||{src:"img/p/tn-now-x24.webp?v=1",w:400,h:400,alt:"Young Nudy laughing, grillz and 4L chain",pos:"50% 30%",yr:"2024",s:"@PDE_YOUNGNUDY on X",u:"https://x.com/PDE_YOUNGNUDY"}; /* bp3: Ki's NOW pick (12:05 AM Oct 19) */
function thenNow(){return `<section id="thennow" aria-label="Young Nudy, then and now">
 <div class="tn">
  <figure class="tn-f tn-then"><div class="tn-pic tn-photo" style="aspect-ratio:4/5"><img src="img/p/tn-then.webp?v=2" width="480" height="600" alt="Young Nudy in 2017" loading="lazy" decoding="async"></div><figcaption>THEN <span>\u00b7 2017</span></figcaption></figure>
  <figure class="tn-f tn-now"><div class="tn-pic tn-photo" style="aspect-ratio:4/5"><img src="${NOWPIC.src}" width="${NOWPIC.w}" height="${NOWPIC.h}" alt="${NOWPIC.alt}" style="object-position:${NOWPIC.pos}" loading="lazy" decoding="async"></div><figcaption>NOW <span>\u00b7 ${NOWPIC.yr}</span></figcaption><p class="tn-cr">${NOWPIC.u?`<a href="${NOWPIC.u}" target="_blank" rel="noopener">Source: ${NOWPIC.s} \u2197</a>`:NOWPIC.s}</p></figure>
 </div>
</section>`}
function snake(id){return `<section class="snk" id="${id}" aria-label="Young Nudy, in his words">
 <div class="snk-med"><img src="img/jdm-medallion.webp?v=1" width="360" height="360" alt="The snake-loc medallion from the Just Doin Me cover" loading="lazy" decoding="async"></div>
 <blockquote class="snk-q"><p>\u201cI just let it come how it come.\u201d</p><cite><a href="https://www.thefader.com/2019/06/27/young-nudy-slimerre-kid-cudi-pissy-pamper-atlanta-interview" target="_blank" rel="noopener">Young Nudy \u00b7 The FADER, 2019</a></cite></blockquote>
</section>`}
function cousins(){return `<section id="cousins" aria-label="Young Nudy and his cousin 21 Savage">
 <h2 class="sec cz-h">COUSINS 🩸</h2>
 <div class="cz">
  <figure><img src="img/p/cuz-1.webp?v=1" width="388" height="515" alt="Young Nudy and his cousin 21 Savage, early days" loading="lazy" decoding="async"><figcaption>Nudy &amp; 21</figcaption></figure>
  <figure><img src="img/p/cuz-2.webp?v=1" width="387" height="516" alt="Young Nudy and 21 Savage, Step Brothers edit" loading="lazy" decoding="async"><figcaption>Step Brothers 😂</figcaption></figure>
  <figure class="cz-song"><a class="cz-play" href="https://music.youtube.com/watch?v=seppD-MuFvQ" data-yt="seppD-MuFvQ" data-yt-t="STEPBROTHERS" target="_blank" rel="noopener"><img src="img/p/cuz-sb.webp?v=1" width="640" height="360" alt="STEPBROTHERS music video" loading="lazy" decoding="async"><span class="cz-pb" aria-hidden="true">\u25b6</span></a><figcaption><b>STEPBROTHERS</b> 21 Savage ft. Young Nudy \u00b7 video \u00b7 the Nudy World intro song</figcaption></figure>
  <figure class="cz-ig cz-ig-reel"><a href="https://www.instagram.com/reel/DV42Pk6jR_5/" target="_blank" rel="noopener"><img src="img/feed/DV42Pk6jR_5-c.webp?v=1" width="226" height="226" alt="Young Nudy on a car roof, from his own Instagram reel (@youngnudy), March 2026" loading="lazy" decoding="async"></a><figcaption><a href="https://www.instagram.com/reel/DV42Pk6jR_5/" target="_blank" rel="noopener"><svg class="cz-igg" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="12" r="4.3" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="17.6" cy="6.4" r="1.4" fill="currentColor"/></svg> his reel \u00b7 @youngnudy \u00b7 watch on Instagram \u2197</a></figcaption></figure>
  <figure class="cz-ig"><a href="https://www.instagram.com/p/DSKxFjQDamB/" target="_blank" rel="noopener"><img src="img/p/cuz-car.webp?v=1" width="400" height="400" alt="Ya Dig cover art, from Young Nudy's Instagram post" loading="lazy" decoding="async"></a><figcaption><a href="https://www.instagram.com/p/DSKxFjQDamB/" target="_blank" rel="noopener">Ya Dig cover art \u00b7 his post \u2197</a></figcaption></figure>
 </div>
</section>`}
const DROPS=[
 {c:'drop-whodatis',t:'Who Dat Is',a:'Young Nudy \u00b7 video',y:'Oct 9, 2026',v:'https://music.youtube.com/watch?v=1HJHoB8JGwA',yt:'1HJHoB8JGwA',w:1,s:'https://open.spotify.com/track/5JfeDWN5DQTM0sWWt4fuQm',am:'https://music.apple.com/us/album/who-dat-is/6820234612?i=6820234617'},
 {c:'drop-maxpayne',t:'Max Payne',a:'Enphamus ft. Young Nudy',y:'2026',v:'https://music.youtube.com/watch?v=xXwPOpi58BQ',s:'https://open.spotify.com/track/4wcB0hfse716EJV75lx0ja',am:'https://music.apple.com/us/album/max-payne/1876663670?i=1876663972'},
 {c:'drop-notgangsta',t:'That\u2019s Not Gangsta',a:'Young Nudy',y:'2025',v:'https://music.youtube.com/watch?v=9h4QeaErX1I',s:'https://open.spotify.com/track/2Q6k2SuwcxITI0LgtHzE9Y',am:'https://music.apple.com/us/album/thats-not-gangsta/1793840007?i=1793840008'}];
/* Ki 2:23 PM Oct 19: tap the photo to play on YouTube, no buttons, just the platform logos. Every link checked against the official release. */
const DRI={yt:['YouTube','<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path fill="#FF0000" d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>'],
 am:['Apple Music','<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><defs><linearGradient id="dr-amg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FA586A"/><stop offset="1" stop-color="#FA233B"/></linearGradient></defs><path fill="url(#dr-amg)" d="M23.994 6.124a9.23 9.23 0 00-.24-2.19c-.317-1.31-1.062-2.31-2.18-3.043a5.022 5.022 0 00-1.877-.726 10.496 10.496 0 00-1.564-.15c-.04-.003-.083-.01-.124-.013H5.986c-.152.01-.303.017-.455.026-.747.043-1.49.123-2.193.4-1.336.53-2.3 1.452-2.865 2.78-.192.448-.292.925-.363 1.408-.056.392-.088.785-.1 1.18 0 .032-.007.062-.01.093v12.223c.01.14.017.283.027.424.05.815.154 1.624.497 2.373.65 1.42 1.738 2.353 3.234 2.801.42.127.856.187 1.293.228.555.053 1.11.06 1.667.06h11.03a12.5 12.5 0 001.57-.1c.822-.106 1.596-.35 2.295-.81a5.046 5.046 0 001.88-2.207c.186-.42.293-.87.37-1.324.113-.675.138-1.358.137-2.04-.002-3.8 0-7.595-.003-11.393zm-6.423 3.99v5.712c0 .417-.058.827-.244 1.206-.29.59-.76.962-1.388 1.14-.35.1-.706.157-1.07.173-.95.045-1.773-.6-1.943-1.536a1.88 1.88 0 011.038-2.022c.323-.16.67-.25 1.018-.324.378-.082.758-.153 1.134-.24.274-.063.457-.23.51-.516a.904.904 0 00.02-.193c0-1.815 0-3.63-.002-5.443a.725.725 0 00-.026-.185c-.04-.15-.15-.243-.304-.234-.16.01-.318.035-.475.066-.76.15-1.52.303-2.28.456l-2.325.47-1.374.278c-.016.003-.032.01-.048.013-.277.077-.377.203-.39.49-.002.042 0 .086 0 .13-.002 2.602 0 5.204-.003 7.805 0 .42-.047.836-.215 1.227-.278.64-.77 1.04-1.434 1.233-.35.1-.71.16-1.075.172-.96.036-1.755-.6-1.92-1.544-.14-.812.23-1.685 1.154-2.075.357-.15.73-.232 1.108-.31.287-.06.575-.116.86-.177.383-.083.583-.323.6-.714v-.15c0-2.96 0-5.922.002-8.882 0-.123.013-.25.042-.37.07-.285.273-.448.546-.518.255-.066.515-.112.774-.165.733-.15 1.466-.296 2.2-.444l2.27-.46c.67-.134 1.34-.27 2.01-.403.22-.043.442-.088.663-.106.31-.025.523.17.554.482.008.073.012.148.012.223.002 1.91.002 3.822 0 5.732z"/></svg>'],
 s:['Spotify','<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" focusable="false"><path fill="#1ED760" d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>']};
function drIcons(d){return ['yt','am','s'].map(k=>{const u=k==='yt'?d.v:d[k];if(!u)return'';const[n,svg]=DRI[k];return `<a class="dr-i dr-i-${k}" href="${u}" target="_blank" rel="noopener" role="listitem" aria-label="${d.t} on ${n}" title="${n}">${svg}</a>`}).join('')}
function drops(){return `<section id="drops" aria-label="Latest drops">
 <h2 class="sec cz-h">LATEST DROPS</h2>
 <div class="dr">${DROPS.map(d=>`<div class="dr-c${d.w?' dr-w':''}"><a class="dr-p" href="${d.v}"${d.yt?` data-yt="${d.yt}" data-yt-t="${d.t}"`:''} target="_blank" rel="noopener" aria-label="Play ${d.t} on YouTube">${d.txt?`<div class="dr-tt" role="img" aria-label="${d.t}"><b>${d.t.toUpperCase()}</b><i>${d.a}</i></div>`:`<img src="img/p/${d.c}.webp?v=1" width="640" height="${d.w?360:640}" alt="${d.t} ${d.w?'music video':'cover art'}" loading="lazy" decoding="async">`}<span class="dr-pl" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="#fff"/></svg></span></a><b>${d.t}</b><small>${d.a} \u00b7 ${d.y}</small><span class="dr-s" role="list" aria-label="Listen to ${d.t}">${drIcons(d)}</span></div>`).join('')}</div>
</section>`}
function jdmCover(){document.querySelectorAll('.count').forEach(c=>{if(c.querySelector('.jdm-ofc'))return;const h=c.querySelector('.jdm-h3');if(!h)return;
 h.insertAdjacentHTML('afterend',`<figure class="jdm-ofc"><img src="img/p/jdm-cover.webp?v=1" width="560" height="560" alt="Just Doin Me album cover" decoding="async"><figcaption>Just Doin Me \u00b7 Oct 28, 2026</figcaption></figure>`);
 const p=c.querySelector('p');if(p&&!p.querySelector('.wdi'))p.insertAdjacentHTML('beforeend',' <a class="btn wdi" href="https://music.youtube.com/watch?v=1HJHoB8JGwA" data-yt="1HJHoB8JGwA" data-yt-t="Who Dat Is" target="_blank" rel="noopener">\u25b6 Who Dat Is</a>')})}
/* in-site video player (next pass, Oct 18 2026): "▶ Who Dat Is", the Who Dat Is drop and the STEPBROTHERS tile play the official video right here; the background music pauses first. The link stays as the fallback. */
let vb=null;
function vclose(){if(!vb)return;vb.hidden=true;vb.querySelector('.nwv-f').innerHTML='';document.documentElement.style.overflow=''}
function vopen(id,t){try{window.NWSoundStop&&NWSoundStop()}catch(_){}
 if(!vb){vb=document.createElement('div');vb.className='nwv';vb.hidden=true;vb.setAttribute('role','dialog');vb.setAttribute('aria-label','Video');vb.innerHTML='<button class="nwv-x" aria-label="Close video">\u00d7</button><div class="nwv-f"></div><p class="nwv-t"></p>';document.body.appendChild(vb);
  vb.addEventListener('click',e=>{if(e.target===vb||e.target.closest('.nwv-x'))vclose()});addEventListener('keydown',e=>{if(e.key==='Escape')vclose()});addEventListener('hashchange',vclose)}
 vb.querySelector('.nwv-f').innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0&modestbranding=1" title="${String(t||'Video').replace(/[<>&"]/g,'')}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
 vb.querySelector('.nwv-t').textContent=(t||'')+' \u00b7 video';vb.hidden=false;document.documentElement.style.overflow='hidden'}
document.addEventListener('click',e=>{const a=e.target.closest('a[data-yt]');if(!a)return;e.preventDefault();e.stopPropagation();vopen(a.dataset.yt,a.dataset.ytT)},true);
window.NWVid=vopen;
function run(){
  jdmCover();
  const app=document.getElementById('app');if(!app)return;
  const cd=document.getElementById('countdown');
  if(cd&&!document.getElementById('snk-home')){cd.insertAdjacentHTML('afterend',snake('snk-home'))}
  if(cd&&!cd.querySelector('.jdm-go')){const p=cd.querySelector('.count p');if(p)p.insertAdjacentHTML('beforeend',' <a class="btn jdm-go" href="#/world/just-doin-me">Enter the Just Doin Me world \u2192</a>')}
  const tl=document.getElementById('timeline');
  if(tl&&!document.getElementById('thennow'))tl.insertAdjacentHTML('beforebegin',thenNow());
  const sh=document.getElementById('snk-home');
  if(sh&&!document.getElementById('drops'))sh.insertAdjacentHTML('afterend',drops());
  const ar=document.getElementById('arcade');
  if(ar&&!document.getElementById('arc-nudy')){const h=ar.querySelector('h2');if(h)h.insertAdjacentHTML('afterend','<figure id="arc-nudy"><img src="img/p/arcade-nudy.webp?v=1" width="554" height="554" alt="Young Nudy in a neon arcade" loading="lazy" decoding="async"></figure>')}
  const gl=document.getElementById('gallery');
  if(gl&&!document.getElementById('cousins'))gl.insertAdjacentHTML('afterend',cousins());
  const jw=app.querySelector('.world.era-just-doin-me');
  if(jw&&!document.getElementById('snk-jdm')){const c=jw.querySelector('#count');const sec=c&&c.closest('section');if(sec)sec.insertAdjacentHTML('afterend',snake('snk-jdm'))}
}
let q=0;const kick=()=>{if(!q)q=requestAnimationFrame(()=>{q=0;run()})};
new MutationObserver(kick).observe(document.getElementById('app')||document.body,{childList:true,subtree:false});
addEventListener('hashchange',()=>setTimeout(run,60));
if(document.readyState!=='loading')setTimeout(run,0);else addEventListener('DOMContentLoaded',run);
setTimeout(run,600);setTimeout(run,1600);
})();
