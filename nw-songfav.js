/* SONG FAVORITES (Ki, Nov 8 2026 6:48 PM: "favorite songs... a whole song favorite section... go back into a song specifically... play that one song and then go right [into] the rotating"). Websites by Ki.
   Heart on the always-on mini player (the song playing now) and on every Up Next row. Saved on this phone (localStorage nwSongFavs).
   #/favorites gets "MY SONGS" on top: tap a song = it plays now, then the normal shuffle carries on after it (NWPlayTrack slots it into the rotation).
   Revert: remove the nw-songfav.js/.css tags from index.html. */
(function(){'use strict';
var KEY='nwSongFavs';
function get(){try{var v=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(v)?v:[]}catch(e){return[]}}
function set(v){try{localStorage.setItem(KEY,JSON.stringify(v))}catch(e){}}
function has(id){return get().some(function(x){return x.id===id})}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function toast(t){if(window.NWtoast){try{NWtoast(t);return}catch(_){}}var el=document.getElementById('toast');if(!el)return;el.textContent=t;el.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(function(){el.classList.remove('on')},1600)}
function cur(){try{var c=window.NWQueue&&NWQueue.current();if(c&&c.id)return c}catch(_){}var s=window.NWSound||{};return s.curId&&!s.stopped?{id:s.curId,t:s.track||'',a:''}:null}
function toggle(it){if(!it||!it.id)return;var f=get(),i=-1;f.forEach(function(x,n){if(x.id===it.id)i=n});
 if(i>=0){f.splice(i,1);set(f);toast('Removed from My Songs')}else{f.unshift({id:it.id,t:it.t||'Song',a:it.a||''});set(f);toast('\u2665 Saved to My Songs')}
 paintAll();if(/^#\/fav/.test(location.hash)){var app=document.getElementById('app');app&&window.NWFav&&NWFav.render(app)}}
function paint(h,on){h.classList.toggle('on',!!on);h.setAttribute('aria-pressed',on?'true':'false');h.setAttribute('aria-label',on?'Remove song from My Songs':'Save song to My Songs')}
var mh=null;
function mini(){var m=document.querySelector('.nwp-mini');if(!m)return;if(!mh||!m.contains(mh)){mh=document.createElement('button');mh.type='button';mh.className='nwsf-h nwsf-mini';mh.textContent='\u2665';m.appendChild(mh)}
 var c=cur();mh.hidden=!c;if(c){mh.dataset.id=c.id;paint(mh,has(c.id))}}
function rows(){var ls=document.querySelectorAll('.nwq-l li');for(var i=0;i<ls.length;i++){var li=ls[i],b=li.querySelector('[data-qid]');if(!b)continue;var h=li.querySelector('.nwsf-h');
 if(!h){h=document.createElement('button');h.type='button';h.className='nwsf-h nwsf-row';h.textContent='\u2665';li.appendChild(h)}
 h.dataset.id=b.getAttribute('data-qid');h.dataset.t=b.getAttribute('data-qt')||'';h.dataset.a=b.getAttribute('data-qa')||'';paint(h,has(h.dataset.id))}}
function paintAll(){mini();rows();var hs=document.querySelectorAll('.nwsf-list .nwsf-h');for(var i=0;i<hs.length;i++)paint(hs[i],has(hs[i].dataset.id))}
function onTap(e){var t=e.target;if(!t||!t.closest)return;var h=t.closest('.nwsf-h');
 if(h){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
  if(h.classList.contains('nwsf-mini')){toggle(cur())}else toggle({id:h.dataset.id,t:h.dataset.t,a:h.dataset.a});return}
 var p=t.closest('.nwsf-play');if(p){e.preventDefault();e.stopPropagation();var id=p.dataset.id,tt=p.dataset.t,a=p.dataset.a;
  if(window.NWPlayTrack){NWPlayTrack(id,tt,'fav|'+id,a);toast('\u25b6 '+tt+' \u00b7 then the shuffle keeps going')}
  try{localStorage.setItem('nw-plays',(parseInt(localStorage.getItem('nw-plays')||'0',10)||0)+1)}catch(_){}}}
addEventListener('click',onTap,true);
function section(){var f=get();
 var h='<section class="nwsf"><h3 class="nwfh3">\u2665 My Songs'+(f.length?' <small>('+f.length+')</small>':'')+'</h3>';
 if(!f.length)h+='<p class="nwsf-e">Tap the \u2665 on the music player (or on any Up Next song) and it lands here.</p>';
 else h+='<p class="nwsf-e">Tap a song: it plays now, then the radio keeps rotating.</p><ol class="nwsf-list">'+f.map(function(x){return '<li><button type="button" class="nwsf-play" data-id="'+esc(x.id)+'" data-t="'+esc(x.t)+'" data-a="'+esc(x.a)+'"><img src="https://i.ytimg.com/vi/'+esc(x.id)+'/default.jpg" alt="" width="56" height="42" loading="lazy"><span><b>'+esc(x.t)+'</b>'+(x.a?'<small>'+esc(x.a)+'</small>':'')+'</span><i aria-hidden="true">\u25b6</i></button><button type="button" class="nwsf-h on" data-id="'+esc(x.id)+'" data-t="'+esc(x.t)+'" data-a="'+esc(x.a)+'" aria-pressed="true" aria-label="Remove song from My Songs">\u2665</button></li>'}).join('')+'</ol>';
 return h+'</section>'}
function wrap(){if(!window.NWFav||NWFav._sf)return !!(window.NWFav);var orig=NWFav.render;
 NWFav.render=function(app){orig(app);try{var s=app.querySelector('.nwfav section');if(!s)return;var n=get().length;var e=s.querySelector('.nwfempty');if(e&&n)e.remove();
  var lead=s.querySelector('.lead');if(lead)lead.textContent='Tap the heart on any song, world or video and it lands here. Saved on this phone only.';
  var d=document.createElement('div');d.innerHTML=section();(lead||s.firstChild).insertAdjacentElement('afterend',d.firstChild)}catch(_){}};NWFav._sf=1;
 if(/^#\/fav/.test(location.hash)){var app=document.getElementById('app');app&&NWFav.render(app)}return true}
function tick(){wrap();paintAll()}
setInterval(tick,1000);if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',tick);else tick();
window.NWSongFav={get:get,toggle:toggle};
})();
