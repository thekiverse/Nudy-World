/* nw-nnmig.js (Ki 6:25 PM Oct 23 2026: "Add to NudyWorld.COM" - @mshannahkang's IG video announcing
   Nudy's Nightmare: The Villain & Vixen Ball, Oct 28, posted the same day). Real Instagram post, link card with
   the real thumbnail, credited to its creator; opens the real reel on Instagram (no embed script, keeps the page
   light). Placed inside the existing event card (.nnm), after the Wed Oct 28 detail grid. Websites by Ki. */
(()=>{
const URL_='https://www.instagram.com/reel/De2NL5auacD/';
const HURL='https://www.instagram.com/mshannahkang/';
function build(){
  const d=document.createElement('div');d.className='nnm-ig';
  d.innerHTML='<a class="nnm-igp" href="'+URL_+'" target="_blank" rel="noopener" aria-label="Watch on Instagram: party video by at mshannahkang">'+
   '<img src="img/nnm-ig-mshannahkang.webp?v=1" width="380" height="675" loading="lazy" decoding="async" alt="Instagram video by @mshannahkang announcing Nudy’s Nightmare: The Villain &amp; Vixen Ball, Oct 28"><span class="nnm-igplay">▶</span><span class="nnm-igtag">WATCH ON INSTAGRAM</span></a>'+
   '<p class="nnm-igcred">Posted by <a href="'+HURL+'" target="_blank" rel="noopener">@mshannahkang</a></p>';
  return d;
}
function place(){
  document.querySelectorAll('.nnm').forEach(nnm=>{
    if(nnm.querySelector('.nnm-ig'))return;
    nnm.appendChild(build());
  });
}
function start(){
  place();
  if('MutationObserver' in window){
    let q=0;
    new MutationObserver(()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;place()})}).observe(document.getElementById('app')||document.body,{childList:true,subtree:true});
  }
  window.addEventListener('hashchange',()=>setTimeout(place,0));
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
