/* nw-gamecount.js — one true arcade count (Websites by Ki pass, Oct 22 2026): all game loaders register into
window.NWGAMES; this reads that object instead of a hand-typed number, so the lead line never goes stale again. */
(function(){
function fix(){
  var ld=document.querySelector('#arcade .lead');
  if(!ld) return;
  var n=Object.keys(window.NWGAMES||{}).length;
  if(!n) return;
  var want=n+' games, built for thumbs. Your best scores save on this phone.';
  if(ld.textContent===want) return; /* no-op guard: never write the same value twice, or the observer below re-fires on its own write */
  ld.textContent=want;
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);else fix();
function observe(){
  var app=document.getElementById('app');
  if(!app)return;
  new MutationObserver(fix).observe(app,{childList:true,subtree:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',observe);else observe();
window.addEventListener('hashchange',function(){setTimeout(fix,0)});
})();
