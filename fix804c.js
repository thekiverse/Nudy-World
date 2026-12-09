/* fix804c.js (Ki 12:59 AM Oct 20 2026): the Zone 6 Runner card on WORLD pages (Slimeball, Sli'merre 2) drops the full-card Sli'merre 2 background that nw-zrun.js paints on it, so its real cover shows in the icon square like every other card (fix804c.css). The arcade Runner tile keeps its Sli'merre 2 cover. Websites by Ki. */
(()=>{function fix(){document.querySelectorAll('.world .play-row .wgame[data-game="runner"]').forEach(b=>{if(b.style.getPropertyValue('background')){b.style.removeProperty('background');delete b.dataset.tcbg}})}
let q=0;new MutationObserver(()=>{if(q)return;q=1;requestAnimationFrame(()=>setTimeout(()=>{q=0;fix()},30))}).observe(document.documentElement,{childList:true,subtree:true});
setInterval(fix,700);fix();})();
