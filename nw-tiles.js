/* nw-tiles.js · bp5b (Ki 4:16 AM Oct 19 2026: "Better game covers"). Every arcade tile becomes a cover: the era's real album art full-bleed, the game's hero cut-out large in front (whole figure, never cropped), the era's real cover as a round badge, and a clean legible title. Replaces the drawn clip-art icons. Websites by Ki. */
(()=>{
/* bp5i (Ki 1:09 PM Oct 19: "Why tf u got Chucky every even if he not on that particular game"): a game's card shows a character cut-out ONLY when that game really draws that sprite. Chucky (nudy-run) stays on the games he is in: Zone 6 Runner, Zone 6 Lick, Ev4l Invaders, Nudy Land Coaster, Paradise Dive, Rich Shooter (don't-shoot decoy). Slime Flap shows the real EA Monster it flies. Every other card is its own cover art, clean (hero null). */
const M={earun:['ea-monster','ea-mon-body'],lick:['slimeball','nudy-run'],snake:['nudy-land',null],runner:['slimeball','nudy-run'],whack:['ea-monster',null],gumbo:['gumbo',null],guess:['anyways',null],bar:['faded-in-the-booth',null],chase:['dr-ev4l','ea-mon-body'],hop:['slimeball',null],flap:['ea-monster','ea-mon-body'],ev4l:['dr-ev4l','nudy-run'],booth:['faded-in-the-booth',null],nland:['nudy-land','nudy-run'],sstack:['slimerre',null],aorbit:['ea-monster','ea-mon-body'],rshoot:['rich-shooter',null],sslide:['slimerre-2','nudy-run'],pdive:['paradise',null],jdm:['gumbo',null],pool:['anyways',null],jdmquiz:['anyways',null]};
const EXT={};const HV={'ea-mon-body':'?v=1'};/* bp5f perf: nudy-pop is webp now; cover backgrounds load only when the tile is near the screen */
const IO='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;IO.unobserve(t);if(t.dataset.tcbg)t.style.setProperty('background',t.dataset.tcbg,'important')}),{rootMargin:'900px 0px'}):null;
const css=`.gtile.tc{position:relative!important;overflow:hidden!important;padding:150px 10px 12px!important;justify-content:flex-end!important;min-height:236px!important;isolation:isolate}
.gtile.tc::before{content:"";position:absolute;inset:0;z-index:0;background:linear-gradient(180deg,rgba(0,0,0,.05) 0%,rgba(0,0,0,.18) 40%,rgba(0,0,0,.78) 66%,rgba(0,0,0,.94) 100%);pointer-events:none}
.gtile.tc .ic{display:none!important}
.gtile.tc .tc-hero{position:absolute;z-index:1;top:8px;right:6px;height:136px;width:auto;max-width:66%;object-fit:contain;object-position:right bottom;filter:drop-shadow(0 6px 10px rgba(0,0,0,.7)) drop-shadow(0 0 14px rgba(0,0,0,.35));pointer-events:none}
.gtile.tc .tc-hero.wide{height:124px;top:14px;max-width:78%}
.gtile.tc .tc-badge{position:absolute;z-index:2;top:8px;left:8px;width:38px;height:38px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 2px #f3cf5a,0 4px 10px rgba(0,0,0,.6);pointer-events:none}
.gtile.tc b{z-index:3!important;font-family:Anton,var(--ui,sans-serif)!important;text-transform:uppercase;letter-spacing:.02em!important;font-size:clamp(18px,5.4vw,22px)!important;text-shadow:0 2px 0 #000,0 0 10px rgba(0,0,0,.9)!important}
.gtile.tc small{z-index:3!important;background:none!important;padding:0!important;font-size:12px!important;line-height:1.25!important;color:#e9e9e9!important;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden!important}
.gtile.tc .best{z-index:3!important}
.gtile.tc.tc-ea::before{background:linear-gradient(180deg,rgba(0,0,0,.45) 0%,rgba(0,0,0,.5) 40%,rgba(0,0,0,.82) 66%,rgba(0,0,0,.95) 100%)}
.gtile.tc.tc-ea .tc-hero{filter:drop-shadow(0 0 3px #000) drop-shadow(0 0 16px rgba(57,255,20,.55))}`;
const st=document.createElement('style');st.id='nw-tiles-css';st.textContent=css;document.head.appendChild(st);
function deco(t){const k=t.dataset.game,m=M[k];if(!m||t.classList.contains('tc'))return;t.classList.add('tc');
 const BG={sslide:'cover-slimerre-2.webp',rshoot:'tc-rshoot.webp',lick:'cover-slimeball.webp'};/* r4 (Ki 6:39): Zone 6 Lick's card = its own real corner-store front, not the EA Monster cover */const POS={sslide:'center 0/cover',pdive:'center 8px/100% auto'};/* r4 (Ki 6:33): the PARADISE lettering at the top of the cover shows whole *//* sslide: the cover's own painted sunset (no smoke); rshoot: a gun-free crop of the real cover */
 const bgv=`#050505 url(img/${BG[k]||'cover-'+m[0]+'.webp'}) ${POS[k]||'center 30%/cover'} no-repeat`;if(IO){t.style.setProperty('background','#050505','important');t.dataset.tcbg=bgv;IO.observe(t)}else t.style.setProperty('background',bgv,'important');if(m[1]&&m[1].indexOf('ea-mon')===0)t.classList.add('tc-ea');if(!m[1])t.classList.add('tc-clean');
 const h=m[1],w=!!h&&h.indexOf('ea-mon')===0;
 t.insertAdjacentHTML('afterbegin',`${h?`<img class="tc-hero${w?' wide':''}" src="img/${h}.${EXT[h]||'webp'}${HV[h]||''}" alt="" aria-hidden="true" decoding="async" loading="lazy">`:''}<img class="tc-badge" src="img/${m[0]==='slimeball'?'cover-slimeball':'thumb-'+m[0]}.webp" alt="" aria-hidden="true" decoding="async" loading="lazy">`)}
function run(){document.querySelectorAll('.gtile[data-game]:not(.tc)').forEach(deco)}
new MutationObserver(()=>run()).observe(document.documentElement,{childList:true,subtree:true});run();
})();
