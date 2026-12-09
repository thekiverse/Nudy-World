/* NUDY WORLD favorites (Phoebe fix, Oct 18 2026): heart any era world or video; saved on this phone (localStorage); listed at #/favorites */
(function(){
var KEY='nwFavs';
function get(){try{var v=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(v)?v:[]}catch(e){return[]}}
function set(v){try{localStorage.setItem(KEY,JSON.stringify(v))}catch(e){}}
function has(k){return get().some(function(x){return x.k===k})}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function toast(t){var el=document.getElementById('toast');if(!el)return;el.textContent=t;el.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(function(){el.classList.remove('on')},1600)}
function itemFrom(h){
  var c=h.closest('.wcard');
  if(c){var href=c.getAttribute('href')||'',slug=href.split('/').pop(),im=c.querySelector('img'),b=c.querySelector('.lbl b'),sm=c.querySelector('.lbl small');
    var t=(im&&im.getAttribute('alt')||'').replace(/ cover$/,'')||(b&&b.textContent)||slug;
    var cl=c.cloneNode(true);[].forEach.call(cl.querySelectorAll('.nwfh'),function(x){x.remove()});
    return {k:'w:'+slug,kind:'world',t:t,sub:sm?sm.textContent:'',img:'img/thumb-'+slug+'.webp',href:href,html:/^#\/world\/[\w-]+$/.test(href)?cl.outerHTML:''}}
  var v=h.closest('.vid');
  if(v){var bt=v.querySelector('[data-yt]'),vt=v.querySelector('.vt');if(!bt)return null;var id=bt.getAttribute('data-yt');
    return {k:'v:'+id,kind:'video',t:vt?vt.textContent:'Video',id:id}}
  return null}
function paint(h,on){h.classList.toggle('on',on);h.textContent='♥';h.setAttribute('aria-pressed',on?'true':'false');h.setAttribute('aria-label',on?'Remove from favorites':'Save to favorites')}
function addHearts(root){
  [].forEach.call((root||document).querySelectorAll('.wcard,.vid'),function(c){
    if(c.querySelector(':scope > .nwfh'))return;
    var h=document.createElement('span');h.className='nwfh';h.setAttribute('role','button');h.tabIndex=0;
    c.appendChild(h);var it=itemFrom(h);if(!it){h.remove();return}h.dataset.k=it.k;paint(h,has(it.k))})}
function toggle(h){var it=itemFrom(h);if(!it)return;var f=get(),i=-1;f.forEach(function(x,n){if(x.k===it.k)i=n});
  if(i>=0){f.splice(i,1);set(f);paint(h,false);toast('Removed from favorites')}else{f.unshift(it);set(f);paint(h,true);toast('Saved to favorites ♥')}
  if(/^#\/fav/.test(location.hash))render(document.getElementById('app'))}
document.addEventListener('click',function(e){var h=e.target.closest&&e.target.closest('.nwfh');if(!h)return;e.preventDefault();e.stopPropagation();toggle(h)},true);
document.addEventListener('keydown',function(e){var h=e.target.closest&&e.target.closest('.nwfh');if(h&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();toggle(h)}},true);
function render(app){
  var f=get(),w=f.filter(function(x){return x.kind==='world'}),v=f.filter(function(x){return x.kind==='video'});
  var html='<div class="wrap nwfav"><section><h2 class="sec">Favorites</h2><p class="lead">Tap the heart on any world or video and it lands here. Saved on this phone only.</p>';
  if(!f.length)html+='<div class="nwfempty"><p>Nothing saved yet.</p><a class="btn" href="#worlds">Pick a world</a> <a class="btn" href="#/music">Music</a></div>';
  if(w.length)html+='<h3 class="nwfh3">Worlds</h3><div class="worlds">'+w.map(function(x){return '<a class="wcard" href="'+esc(x.href)+'"><img src="'+esc(x.img)+'" width="240" height="240" loading="lazy" alt="'+esc(x.t)+' cover"><span class="lbl"><b>'+esc(x.t)+'</b><small>'+esc(x.sub)+'</small></span></a>'}).join('')+'</div>';
  if(v.length)html+='<h3 class="nwfh3">Videos</h3><div class="nwfvids">'+v.map(function(x){return '<div class="vid"><button data-yt="'+esc(x.id)+'" aria-label="Play '+esc(x.t)+'" style="background-image:url(https://i.ytimg.com/vi/'+esc(x.id)+'/hqdefault.jpg)"></button><span class="vt">'+esc(x.t)+'</span></div>'}).join('')+'</div>';
  html+='</section></div>';app.innerHTML=html;addHearts(app);document.title='Favorites · NUDY WORLD'}
window.NWFav={render:render,count:function(){return get().length}};
function boot(){var app=document.getElementById('app');if(!app)return;addHearts(app);new MutationObserver(function(){addHearts(app)}).observe(app,{childList:true,subtree:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
