/* fix519.js · Ki 5:05 PM Oct 19 2026: "when you click the button, it play the song on the site, not go to YouTube."
   Every play button / photo / round logo that pointed off-site now plays right here:
   YouTube video links (photo, YouTube circle, "Source" video links) -> the site's own video player (NWVid);
   Apple Music song/album circles -> Apple's own player embedded on the page; Spotify track/album circles -> Spotify's own player embedded on the page.
   Channel/artist profile links (footer "Links") and games are left alone. Websites by Ki. Revert = drop this <script> + fix519.css. */
(()=>{
const YT=/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/;
const ytId=u=>{const m=String(u||'').match(YT);return m?m[1]:null};
const amE=u=>{const m=String(u||'').match(/^https:\/\/music\.apple\.com\/([a-z]{2}\/(?:album|song|playlist)\/.+)$/);return m?'https://embed.music.apple.com/'+m[1]:null};
const spE=u=>{const m=String(u||'').match(/^https:\/\/open\.spotify\.com\/(?:intl-[\w-]+\/)?(track|album|playlist)\/([A-Za-z0-9]+)/);return m?'https://open.spotify.com/embed/'+m[1]+'/'+m[2]+'?utm_source=generator':null};
const esc=s=>String(s||'').replace(/[<>&"]/g,'');
function nameOf(el){let t=el.dataset.ytT||el.dataset.t||el.getAttribute('aria-label')||el.getAttribute('title')||el.textContent||'';
 return t.replace(/^\s*Play\s+/i,'').replace(/\s+on\s+(YouTube|Apple Music|Spotify)\s*$/i,'').replace(/\s*\((plays the video|opens[^)]*)\)\s*$/i,'').replace(/\s*\u2197\s*$/,'').trim()}
let ov=null;
function close(){if(!ov||ov.hidden)return;ov.hidden=true;ov.querySelector('.nwv-f').innerHTML='';document.documentElement.style.overflow=''}
function openAud(src,t,k){try{window.NWSoundStop&&NWSoundStop()}catch(_){}
 if(!ov){ov=document.createElement('div');ov.className='nwv nwv-aud';ov.hidden=true;ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Music player');
  ov.innerHTML='<button class="nwv-x" aria-label="Close player">\u00d7</button><div class="nwv-f"></div><p class="nwv-t"></p>';document.body.appendChild(ov);
  ov.addEventListener('click',e=>{if(e.target===ov||e.target.closest('.nwv-x'))close()});addEventListener('keydown',e=>{if(e.key==='Escape')close()});addEventListener('hashchange',close)}
 ov.dataset.k=k;ov.querySelector('.nwv-f').innerHTML='<iframe src="'+src+'" title="'+esc(t||'Player')+'" allow="autoplay *; encrypted-media *; clipboard-write; fullscreen *" loading="eager"></iframe>';
 ov.querySelector('.nwv-t').textContent=(t?t+' \u00b7 ':'')+(k==='am'?'Apple Music':'Spotify');ov.hidden=false;document.documentElement.style.overflow='hidden'}
function playYT(id,t){if(window.NWVid){window.NWVid(id,t);return}openAud('https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&playsinline=1&rel=0',t,'yt')}
function go(e){if(e.type==='keydown'&&e.key!=='Enter'&&e.key!==' ')return;const t=e.target;if(!t||!t.closest||t.closest('#gover,.nwv'))return;
 const el=t.closest('[data-vlu],a[href]');if(!el)return;const u=el.dataset.vlu||el.getAttribute('href')||'';if(!/^https?:/.test(u))return;
 const id=el.dataset.yt||ytId(u);let a=null,k='';
 if(!id){a=amE(u);k='am';if(!a){a=spE(u);k='sp'}if(!a)return}
 e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
 if(id)playYT(id,nameOf(el));else openAud(a,nameOf(el),k)}
addEventListener('click',go,true);addEventListener('keydown',go,true);
window.NWPlayHere=u=>{const id=ytId(u);if(id)return playYT(id,''),true;const a=amE(u)||spE(u);if(a){openAud(a,'',amE(u)?'am':'sp');return true}return false};
})();

/* fix519 · Ki 5:22 PM Oct 19: "add arrows" — every horizontal slider (album covers, collabs, heavy hitters, videos, fan faves) gets click arrows
   for laptops; swipe still works on phones. Arrows hide at the ends. Games untouched. */
(()=>{
const SEL='#app .g-hl, #app .col-heroes, #app .col-strip, #app .vids, #app .ff-row, #app .bp-row';
const SVG=d=>`<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="${d?'M9 5l7 7-7 7':'M15 5l-7 7 7 7'}" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function place(el){const A=el._arw;if(!A)return;const par=el.parentElement;if(!par)return;
 const can=el.scrollWidth>el.clientWidth+8;const top=el.offsetTop+el.offsetHeight/2;
 const l=el.offsetLeft,r=par.clientWidth-(el.offsetLeft+el.offsetWidth);
 A[0].style.top=A[1].style.top=top+'px';A[0].style.left=Math.max(2,l+4)+'px';A[1].style.right=Math.max(2,r+4)+'px';
 const sl=el.scrollLeft,max=el.scrollWidth-el.clientWidth-2;
 A[0].classList.toggle('off',!can||sl<=2);A[1].classList.toggle('off',!can||sl>=max)}
function arm(el){if(el.closest('#gover'))return;if(el._arw&&el._arw[0].isConnected){place(el);return}
 const par=el.parentElement;if(!par)return;if(getComputedStyle(par).position==='static')par.style.position='relative';
 const mk=d=>{const b=document.createElement('button');b.type='button';b.className='nwarw '+(d?'nwarw-r':'nwarw-l');b.setAttribute('aria-label',d?'Scroll right':'Scroll left');b.innerHTML=SVG(d);
  b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();el.scrollBy({left:(d?1:-1)*Math.max(160,el.clientWidth*.82),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});return b};
 const A=[mk(0),mk(1)];el._arw=A;el.after(A[0],A[1]);el.addEventListener('scroll',()=>place(el),{passive:true});place(el)}
function run(){document.querySelectorAll(SEL).forEach(el=>{try{arm(el)}catch(e){}})}
let k=0;const kick=()=>{if(!k)k=requestAnimationFrame(()=>{k=0;run()})};
const tgt=document.getElementById('app')||document.body;new MutationObserver(kick).observe(tgt,{childList:true,subtree:true});
addEventListener('resize',kick);addEventListener('load',kick);addEventListener('hashchange',()=>setTimeout(run,120));
setTimeout(run,600);setTimeout(run,1800);setTimeout(run,4000);
})();
