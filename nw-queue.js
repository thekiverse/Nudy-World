/* nw-queue.js · NUDY WORLD (Ki, 9:28 AM Oct 30 2026 voice note): "why when I go [to the] Nudy collaboration it do the pop-out videos? It should be playing, it should change the playlist... add a little button on the music playlist that shows you what's coming next on the queue, the next 10 songs... It should just change to that song just like the buttons do."
   1) Collab covers (#/collabs, #/features) play in the site's main music player through window.NWPlayTrack, like the world track chips. No video lightbox; the song is slotted right after the current one and the shuffle carries on after it (nw-extra.js).
   2) An "Up Next" button on the floating player opens the next 10 songs of the real shuffle (window.NWQueue); tap one to play it now.
   Websites by Ki. Revert = drop this tag + nw-queue.css and restore nw-extra.js / col.js from the backup. */
(function(){'use strict';
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var SEL='.colw .col-c[data-yt],.bp-feat a[data-yt]';
function txt(el,s){var n=el.querySelector(s);return n?n.textContent.replace(/\s+/g,' ').trim():''}
function playCard(a){var id=a.getAttribute('data-yt');if(!id||!window.NWPlayTrack)return false;
 var t=txt(a,'.col-t')||txt(a,'b')||String(a.getAttribute('data-yt-t')||'').split(' \u00b7 ')[0];
 var w=txt(a,'.col-w')||String(a.getAttribute('data-yt-t')||'').split(' \u00b7 ').slice(1).join(' \u00b7 ');
 window.NWPlayTrack(id,t,'col|'+id,w);
 try{localStorage.setItem('nw-plays',(parseInt(localStorage.getItem('nw-plays')||'0',10)||0)+1)}catch(_){}
 mark();try{window.NWtoast&&window.NWtoast('\u25b6 '+t+' \u00b7 now playing')}catch(_){}
 render();return true}
function mark(){var st=window.NWSound||{};var cur=st.stopped?'':st.curId;
 var cs=document.querySelectorAll(SEL);for(var i=0;i<cs.length;i++){cs[i].classList.toggle('nwq-on',cs[i].getAttribute('data-yt')===cur)}}
function onTap(e){if(e.type==='keydown'&&e.key!=='Enter'&&e.key!==' ')return;
 var t=e.target;if(!t||!t.closest||t.closest('[data-vlu]'))return;
 var a=t.closest(SEL);if(!a)return;
 e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();playCard(a)}
addEventListener('click',onTap,true);addEventListener('keydown',onTap,true);

/* ---------- Up Next ---------- */
var LIST='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6.5h11M4 11.5h11M4 16.5h7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M15.5 14v6l5-3z" fill="currentColor"/></svg>';
var root=null,btn=null,pan=null,open=false,lastKey='';
function setup(){root=document.querySelector('.nwp');if(!root||root.querySelector('.nwp-q'))return !!root;
 var bar=root.querySelector('.nwp-bar'),mute=root.querySelector('.nwp-mute');if(!bar)return false;
 btn=document.createElement('button');btn.type='button';btn.className='nwp-b nwp-q';btn.setAttribute('aria-label','Up next: the next 10 songs');btn.setAttribute('aria-expanded','false');btn.innerHTML=LIST;
 bar.insertBefore(btn,mute||null);
 pan=document.createElement('div');pan.className='nwq';pan.hidden=true;pan.setAttribute('role','dialog');pan.setAttribute('aria-label','Up next');
 root.appendChild(pan);
 btn.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();setOpen(!open)});
 pan.addEventListener('click',function(e){e.stopPropagation();
  if(e.target.closest('.nwq-x')){setOpen(false);return}
  var li=e.target.closest('[data-qid]');if(!li||!window.NWQueue)return;
  window.NWQueue.play(li.getAttribute('data-qid'),li.getAttribute('data-qt'),li.getAttribute('data-qa'));lastKey='';render();mark()});
 return true}
function setOpen(v){open=!!v;if(!pan)return;pan.hidden=!open;btn.setAttribute('aria-expanded',open?'true':'false');btn.classList.toggle('on',open);root.classList.toggle('nwq-open',open);if(open){lastKey='';render()}}
function render(){if(!open||!pan||!window.NWQueue)return;var Q=window.NWQueue,cur=Q.current(),nx=Q.upNext(10);
 var key=cur.id+'|'+nx.map(function(x){return x.id}).join(',');if(key===lastKey)return;lastKey=key;
 pan.innerHTML='<div class="nwq-h"><b>UP NEXT</b><button type="button" class="nwq-x" aria-label="Close up next"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button></div>'+
  '<div class="nwq-now"><span class="nwq-k">NOW PLAYING</span><b>'+esc(cur.t)+'</b>'+(cur.a?'<small>'+esc(cur.a)+'</small>':'')+'</div>'+
  '<ol class="nwq-l">'+nx.map(function(x,i){return '<li><button type="button" data-qid="'+esc(x.id)+'" data-qt="'+esc(x.t)+'" data-qa="'+esc(x.a||'')+'" aria-label="Play '+esc(x.t)+' now"><i>'+(i+1)+'</i><span><b>'+esc(x.t)+'</b>'+(x.a?'<small>'+esc(x.a)+'</small>':'')+'</span></button></li>'}).join('')+'</ol>'+
  '<p class="nwq-f">Shuffling the whole catalog, features included. Tap a song to play it now.</p>'}
function tick(){if(!btn&&!setup())return;if(open&&root&&!root.classList.contains('is-open'))setOpen(false);render();mark()}
setInterval(tick,1000);
if(document.readyState!=='loading')setTimeout(tick,0);else document.addEventListener('DOMContentLoaded',tick);
window.NWUpNext={open:function(){setup();if(root&&!root.classList.contains('is-open')){var f=root.querySelector('.nwp-fab');f&&f.click()}setOpen(true)},close:function(){setOpen(false)}};
})();
