/* fix745.js · Ki voice note 7:44 PM Oct 19 2026 (scoped; revert = drop this tag + fix745.css)
   TV room (#/tv): no PLAY NOW pill / green play dot on the picture (the picture itself opens the movie);
   one small line "Click the picture to play now" at the top; a SHUFFLE button (laptop: slim vertical button
   fixed on the side; phone: small button beside the channel changer) that opens a random movie from the room's
   own list exactly like tapping its picture. Music world: radio station badge = PDE logo (bp4.js). */
(function(){
const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
const IC='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function pool(){return $$('#app li.tv2c a.f633-go[href*="framextv"]')}
function shuffle(){const p=pool();if(!p.length)return;let i=Math.floor(Math.random()*p.length);
 if(p.length>1&&p[i].href===shuffle.last)i=(i+1)%p.length;shuffle.last=p[i].href;
 const li=p[i].closest('li.tv2c');if(li){li.classList.add('glow');setTimeout(()=>li.classList.remove('glow'),2600)}
 p[i].click()}
function tv(){const app=$('#app');if(!app)return;const set=$('.tv2set',app);
 const side=$('.f745-side');if(!set){if(side)side.remove();return}
 const sub=$('.tv2-h .nw3-sub',app);if(sub&&sub.dataset.f633&&!sub.dataset.f745){sub.dataset.f745=1;sub.innerHTML=sub.innerHTML.replace(/Tap any poster or PLAY NOW to watch the movie\.\s*/,'')}
 if(!$('.f745-hint',app))set.insertAdjacentHTML('beforebegin','<p class="f745-hint">Click the picture to play now</p>');
 const rem=$('.tv2rem',set);if(rem&&!$('.f745-shm',rem))rem.insertAdjacentHTML('beforeend',`<button type="button" class="tv2ch f745-shm" data-f745sh aria-label="Shuffle: play a random movie">${IC}<span>SHUFFLE</span></button>`);
 if(!side)document.body.insertAdjacentHTML('beforeend',`<button type="button" class="f745-side" data-f745sh aria-label="Shuffle: play a random movie">${IC}<span>SHUFFLE</span></button>`)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-f745sh]');if(b){e.preventDefault();shuffle()}});
let q=0;function run(){if(q)return;q=requestAnimationFrame(()=>{q=0;try{tv()}catch(e){}})}
function start(){const app=$('#app');if(app)new MutationObserver(run).observe(app,{childList:true,subtree:true});run()}
addEventListener('hashchange',()=>setTimeout(run,0));
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
window.NW745={shuffle};
})();
