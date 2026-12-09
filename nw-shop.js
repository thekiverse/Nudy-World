/* nw-shop.js v2 · Oct 19 2026 12:30 PM (Ki voice notes 12:21 + 12:22: "I want the actual merch on the page… click it, it take you straight to the listing… its own section on the home screen" · "put the merch a little bit further down… cut out the background… it's just a shirt laying on the page").
   OFFICIAL MERCH section on home (lower-middle: after the era timeline, before the arcade), #/shop page, nav SHOP → #/shop, footer link kept in index.html.
   Shirt photos: the official store's own product images (shopyoungnudy.com/products.json), background cut out. No prices. */
(()=>{'use strict';const U='https://shopyoungnudy.com/';const V='5';
const P=[['slimerre-2-tee','Sli\u2019merre 2 Tee'],['slimeball-face-tee','Slimeball Face Tee'],['paradise-album-tee','Paradise Album Tee']];
const app=document.getElementById('app');const $=(s,r=document)=>r.querySelector(s);
const item=(p,i,big)=>`<article class="nwm-it" style="--r:${[-3,2.5,-1.5][i%3]}deg">
 <a class="nwm-shirt" href="${U}products/${p[0]}" target="_blank" rel="noopener" aria-label="${p[1]}: open the listing (new tab)"><img src="img/shop/${p[0]==='paradise-album-tee'?'paradise-album-tee-cut2.webp?v=1':p[0]+'-cut.webp?v='+V}" alt="${p[1]}, Young Nudy merch" width="800" height="610" ${big?'':'loading="lazy" '}decoding="async"></a>
 <h3 class="nwm-n">${p[1]}</h3>
 <a class="nwm-go" href="${U}products/${p[0]}" target="_blank" rel="noopener">SHOP THIS <span aria-hidden="true">\u2197</span></a></article>`;
const sec=()=>`<section class="nwm" id="merch" aria-label="Young Nudy merch">
 <p class="nwm-k">FROM YOUNG NUDY\u2019S STORE</p><h2 class="nwm-h">NUDY <span>MERCH</span></h2>
 <div class="nwm-row">${P.map((p,i)=>item(p,i)).join('')}</div>
 <p class="nwm-all"><a href="#/shop">SEE ALL MERCH</a></p></section>`;
function page(){document.title='MERCH · NUDY WORLD';delete document.documentElement.dataset.era;
 app.innerHTML=`<div class="nwm-page"><a class="nwm-back" href="#">\u2190 NUDY WORLD</a>
 <section class="nwm nwm-big" aria-label="Young Nudy merch"><p class="nwm-k">FROM YOUNG NUDY\u2019S STORE</p><h1 class="nwm-h">NUDY <span>MERCH</span></h1>
 <p class="nwm-sub">Tap a shirt to go straight to its listing.</p>
 <div class="nwm-grid">${P.map((p,i)=>item(p,i,true)).join('')}</div>
 <p class="nwm-store"><a href="${U}" target="_blank" rel="noopener">Open the store <span aria-hidden="true">\u2197</span></a></p>
 <p class="nwm-note">Unofficial fan page.</p></section></div>`;
 window.scrollTo(0,0)}
function route(h){if(/^#\/shop\/?$/.test(h)){page();return true}return false}
function hook(){const F=window.NWFan;if(F&&!F._nwm){const o=F.route;F.route=h=>route(h)||(o?o(h):false);F._nwm=1;return true}return false}
if(!hook())addEventListener('DOMContentLoaded',hook);
addEventListener('hashchange',()=>{if(/^#\/shop\/?$/.test(location.hash)&&!$('.nwm-page',app))setTimeout(()=>{if(/^#\/shop\/?$/.test(location.hash)&&!$('.nwm-page',app))page()},0)});
function nav(){const n=$('.bar nav');if(!n)return;let a=n.querySelector('.nwshop-nav');
 if(!a){a=document.createElement('a');a.className='nwshop-nav';a.textContent='SHOP';const j=$('.bar .navjoin');(j&&j.parentNode===n)?n.insertBefore(a,j):n.appendChild(a)}
 if(a.getAttribute('href')!=='#/shop'){a.href='#/shop';a.removeAttribute('target');a.removeAttribute('rel')}}
function home(){if(!app||$('#merch',app))return;const old=$('#app > .nwshop');if(old)old.remove();
 /* Ki 12:22: not at the top: after the era timeline (main era content), before the arcade */
 const t=$('#timeline',app);if(t){t.insertAdjacentHTML('afterend',sec());return}
 const a=$('#arcade',app);if(a)a.insertAdjacentHTML('beforebegin',sec())}
let q=0;function tick(){if(q)return;q=requestAnimationFrame(()=>{q=0;nav();if(!/^#\/(shop|world|era|play|fav|music|features|collabs|pde)/.test(location.hash))home()})}
if(app)new MutationObserver(tick).observe(app,{childList:true,subtree:true});tick();setTimeout(tick,800);
if(/^#\/shop\/?$/.test(location.hash)){hook();page();setTimeout(()=>{if(/^#\/shop\/?$/.test(location.hash)&&!$('.nwm-page',app))page()},400)}
})();
