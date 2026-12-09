/* fix776p (Ki 10:03 PM Oct 19 2026): every world gets its own Social Pack = SQUARE post (top) + STORY/REEL 9:16 (below), each world's own title art;
   home pack = NUDY WORLD + the official Nudy's Nightmare flyer with the tickets line; the old home pack (the NUDY WORLD / COME TO MY WORLD flyer)
   now lives under Just Doin Me. Static files in img/p776/ (webp to show, jpg to download/share). Websites by Ki. */
(()=>{
const N={home:'NUDY WORLD','nudy-land':'NUDY LAND',slimerre:"SLI'MERRE",slimeball:'SLIMEBALL',anyways:'ANYWAYS','slimerre-2':"SLI'MERRE 2",'ea-monster':'EA MONSTER','rich-shooter':'RICH SHOOTER',gumbo:'GUMBO',paradise:'PARADISE','dr-ev4l':'DR. EV4L','just-doin-me':'JUST DOIN ME','faded-in-the-booth':'FADED IN THE BOOTH'};
const V='?v=9',D='img/p776/';
const f=(m,k)=>D+(m==='home'?'home-'+(k==='sq'?'sq':'reel'):(k==='sq'?'sq-':'reel-')+m)+'-cmw';/* s788: Ki 11:07 PM — every pack lettered NUDY WORLD / album / COME TO MY WORLD */
function html(m){const n=N[m];return `<h2 class="sec kit-h">${n} social pack</h2><div class="p776">
<figure class="p776-f p776-sq"><img src="${f(m,'sq')}.webp${V}" width="1080" height="1080" loading="lazy" decoding="async" alt="${n} square post"><figcaption>Square post</figcaption><button type="button" data-p776="sq">Download square post</button></figure>
<figure class="p776-f p776-rl"><img src="${f(m,'rl')}.webp${V}" width="1080" height="1920" loading="lazy" decoding="async" alt="${n} story / reel"><figcaption>Story / Reel</figcaption><button type="button" data-p776="rl">Download story / reel</button></figure></div>`}
function fill(sec,m){if(!sec||sec.dataset.p776===m)return;sec.dataset.p776=m;sec.setAttribute('aria-label',N[m]+' social pack');sec.innerHTML=html(m)}
function eraOf(a){return [...a.classList].map(c=>c.indexOf('era-')===0?c.slice(4):'').find(s=>N[s]&&s!=='home')}
function run(){
 const k=document.getElementById('kit');if(k)fill(k,'home');
 const a=document.querySelector('article.world');if(!a)return;const m=eraOf(a);if(!m)return;
 let s=a.querySelector('.wkit');
 if(!s){const w=a.querySelector('.wrap');if(!w)return;s=document.createElement('section');s.className='wkit';s.dataset.m543='1';w.appendChild(s)}
 fill(s,m)}
let t=0;const q=()=>{clearTimeout(t);t=setTimeout(run,80)};
const app=document.getElementById('app');if(app)new MutationObserver(q).observe(app,{childList:true,subtree:true});
addEventListener('hashchange',q);q();
function save(file,url){try{if(navigator.canShare&&navigator.share&&navigator.canShare({files:[file]})){navigator.share({files:[file]}).catch(e=>{if(!e||e.name!=='AbortError')dl(url,file.name)});return}}catch(_){}
 dl(URL.createObjectURL(file),file.name)}
function dl(u,name){const a=document.createElement('a');a.href=u;a.download=name;a.rel='noopener';document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),500)}
document.addEventListener('click',async ev=>{const b=ev.target.closest('[data-p776]');if(!b||b.tagName!=='BUTTON')return;const sec=b.closest('[data-p776]:not(button)');if(!sec)return;
 ev.preventDefault();ev.stopPropagation();const m=sec.dataset.p776,k=b.dataset.p776,url=f(m,k)+'.jpg'+V,name='nudy-world-'+(m==='home'?'':m+'-')+(k==='sq'?'square-post':'story-reel')+'.jpg';
 b.classList.add('busy');try{const r=await fetch(url);if(!r.ok)throw 0;const bl=await r.blob();save(new File([bl],name,{type:'image/jpeg'}),url)}catch(_){dl(url,name)}b.classList.remove('busy')},true);
})();
