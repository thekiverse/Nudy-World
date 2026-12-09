/* nw-hk-reel.js — Ki Oct 31 2026 3:24 PM WhatsApp: "add to site" (https://www.instagram.com/reel/DfKQb7-xg3j/).
   @mshannahkang's Halloween recap of Nudy's Nightmare (the Villain & Vixen Ball, Oct 28 2026): Young Nudy walks in
   as Darth Vader with his crew past the Nudy's Nightmare wall, JDM bandanas, the party. Caption: "Happy Halloween /
   Cop the Album 'Just Doin Me' @youngnudy". Self-hosted web copy (vid/nudy-nightmare-mshannahkang.mp4, 640x480 h264,
   69 s) so it plays right on the page; credited to its creator with a link to the post.
   Placed (1) first in the home Latest Drops row (#drops .dr) and (2) in the Just Doin Me era pack (#/world/just-doin-me),
   right under "Videos from the era". Playing it stops the site music (window.NWSoundStop), like the site's other videos.
   Only inserts its own nodes. Websites by Ki. */
(()=>{
const POST='https://www.instagram.com/reel/DfKQb7-xg3j/';
const SRC='vid/nudy-nightmare-mshannahkang.mp4?v=1',POSTER='vid/nudy-nightmare-mshannahkang-poster.webp?v=1';
function card(kind){
  const c=document.createElement('div');c.className='nwhk nwhk-'+kind+(kind==='drop'?' dr-c':'');c.setAttribute('data-nwhk',kind);
  c.innerHTML='<div class="nwhk-v"><video controls playsinline preload="none" poster="'+POSTER+'" width="640" height="480" '+
   'aria-label="Nudy\u2019s Nightmare Halloween party video by @mshannahkang"><source src="'+SRC+'" type="video/mp4"></video>'+
   '<span class="nwhk-badge">NEW</span></div>'+
   '<b class="nwhk-t">NUDY\u2019S NIGHTMARE \ud83d\udc7b HALLOWEEN 2026</b>'+
   '<small class="nwhk-s">Young Nudy pulls up as Darth Vader with the gang</small>'+
   '<a class="nwhk-fb" href="'+POST+'" target="_blank" rel="noopener">via @mshannahkang on Instagram \u2197</a>';
  const v=c.querySelector('video');
  v.addEventListener('play',()=>{
    try{window.NWSoundStop&&window.NWSoundStop()}catch(_){}
    document.querySelectorAll('.nwhk video').forEach(o=>{if(o!==v&&!o.paused)o.pause()});
  });
  return c;
}
function place(){
  const row=document.querySelector('#drops .dr');
  if(row&&!row.querySelector('[data-nwhk="drop"]'))row.insertBefore(card('drop'),row.firstChild);
  if(/^#\/world\/just-doin-me/.test(location.hash)){
    const pk=document.getElementById('bp-pack');
    if(pk&&!pk.querySelector('[data-nwhk="era"]')){
      const r=pk.querySelector('.bp-row');
      if(r)r.insertAdjacentElement('afterend',card('era'));
    }
  }
}
function start(){
  place();
  if('MutationObserver' in window){
    let q=0;
    new MutationObserver(()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;place()})}).observe(document.getElementById('app')||document.body,{childList:true,subtree:true});
  }
  addEventListener('hashchange',()=>setTimeout(place,0));
  // leaving the view pauses it
  addEventListener('hashchange',()=>document.querySelectorAll('.nwhk video').forEach(v=>{if(!document.contains(v)||!v.paused)try{v.pause()}catch(_){}}));
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
