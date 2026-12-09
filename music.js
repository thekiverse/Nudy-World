(function(){'use strict';
/* NUDY RADIO: Nudy World's music room (Websites by Ki, Oct 15 2026). Big YouTube search on top (via /api/yt), chips, borderless player, his songs below as Featured. */
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var CH=[['Young Nudy','Young Nudy official music video'],['EA Monster','Young Nudy EA Monster'],['Slimeball','Young Nudy Slimeball'],['Atlanta Trap','Atlanta trap music video'],['Nudy x 21 Savage','Young Nudy 21 Savage']];
/* Oct 17 2026 (Ki 7:25 AM): music room works like Touched By Tee's: YouTube / YouTube Music / Apple Music switch + paste-your-playlist box */
var CHS={yt:CH,ytm:[['Young Nudy','Young Nudy'],['Slimeball','Young Nudy Slimeball'],['21 Savage','21 Savage'],["Pi'erre Bourne","Pi'erre Bourne"],['Gucci Mane','Gucci Mane']],am:[['Young Nudy','Young Nudy','898005271'],['Just Doin Me','Young Nudy Just Doin Me','6820234612'],['21 Savage','21 Savage','894820464'],["Pi'erre Bourne","Pi'erre Bourne",'920962158'],['Future','Future','128050210'],['Gucci Mane','Gucci Mane','62374520']]};
var AMID={};CHS.am.forEach(function(c){AMID[c[1].toLowerCase()]=c[2];AMID[c[0].toLowerCase()]=c[2]});AMID['nudy']='898005271';
var IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
var HINTS={yt:'Searches all of YouTube. Tap a song to play it here.',ytm:'Searches YouTube Music songs. They play here; tap "Open in YouTube Music" to keep going in the app.',am:'Searches Apple Music. Signed in to Apple Music in this browser? Full songs play. If not, Apple plays a preview.'};
var SRC='ytm',LABEL={yt:'YouTube',ytm:'YouTube Music',am:'Apple Music'};
function feat(){var out=[{id:'hA3iQ7VKIgc',t:'SUPER SLIME',a:'NEW · YOUNG NUDY'},{id:'zKXlofZKbfQ',t:'Passion Fruit',a:'YOUNG NUDY'},{id:'i6C9GXbXpPU',t:'CHAINS ON',a:'YOUNG NUDY'}];(window.NW&&NW.eras||[]).forEach(function(e){(e.videos||[]).forEach(function(v){out.push({id:v.id,t:v.title,a:e.title})})});(window.NW&&NW.singles||[]).forEach(function(v){out.push({id:v.id,t:v.title,a:'SINGLES & FEATURES'})});return out}
var list=[],cur=null;
var mp=null,pool=null;
function nextTrack(){var p=pool||list;if(!cur||!p.length)return;var i=-1;for(var k=0;k<p.length;k++)if(p[k].id===cur.id){i=k;break}play(p[(i+1)%p.length],false,p)}
/* auto-advance (Ki 2:03 AM Oct 16 2026): when a song ends or will not play, the next one starts on its own */
function play(t,scroll,from){var s=document.getElementById('screen');if(!s)return;s.className='mscreen';cur=t;if(from)pool=from;openApp((SRC==='ytm'?'https://music.youtube.com/watch?v=':'https://www.youtube.com/watch?v=')+t.id,SRC==='ytm'?'YouTube Music':'YouTube');
 try{window.NWSoundStop&&NWSoundStop()}catch(_){}
 try{mp&&mp.destroy&&mp.destroy()}catch(_){}mp=null;
 if(window.YT&&YT.Player){s.innerHTML='<div id="mrp"></div>';
  mp=new YT.Player('mrp',{width:'100%',height:'100%',host:'https://www.youtube-nocookie.com',videoId:t.id,playerVars:{autoplay:1,playsinline:1,rel:0,origin:location.origin},
   events:{onReady:function(e){try{e.target.playVideo()}catch(_){}},onStateChange:function(e){if(e.data===0)nextTrack()},onError:function(){setTimeout(nextTrack,800)}}});
  var fr=s.querySelector('iframe');if(fr)fr.setAttribute('allow','autoplay; encrypted-media; picture-in-picture; fullscreen');}
 else s.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+t.id+'?autoplay=1&playsinline=1&rel=0" title="'+esc(t.t)+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
 var n=document.getElementById('now');if(n)n.innerHTML='<b>Now playing</b> '+esc(t.t);
 [].forEach.call(document.querySelectorAll('.mr .trk'),function(b){b.classList.toggle('on',b.getAttribute('data-id')===t.id)});
 if(scroll!==false){var st=document.getElementById('stage');if(st&&st.scrollIntoView)st.scrollIntoView({behavior:'smooth',block:'start'})}}

function stopAll(){try{window.NWSoundStop&&NWSoundStop()}catch(_){}try{mp&&mp.destroy&&mp.destroy()}catch(_){}mp=null;cur=null}
function openApp(href,txt){var a=document.getElementById('mopen');if(!a)return;if(!href){a.hidden=true;return}a.href=href;a.textContent='Open in '+txt;a.hidden=false}
function setNow(lbl,t){var n=document.getElementById('now');if(n)n.innerHTML='<b>'+esc(lbl)+'</b> '+esc(t)}
function playList(id,list,title,ytm){var s=document.getElementById('screen');if(!s)return;stopAll();s.className='mscreen';
 s.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+(id?encodeURIComponent(id)+'?':'videoseries?list='+encodeURIComponent(list)+'&')+(id&&list?'list='+encodeURIComponent(list)+'&':'')+'autoplay=1&playsinline=1&rel=0" title="'+esc(title)+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
 setNow(list&&!id?'Your playlist':'Now playing',title);
 openApp((ytm?'https://music.youtube.com/':'https://www.youtube.com/')+(id?'watch?v='+id+(list?'&list='+list:''):'playlist?list='+list),ytm?'YouTube Music':'YouTube');
 [].forEach.call(document.querySelectorAll('.mr .trk'),function(b){b.classList.remove('on')});
 var st=document.getElementById('stage');if(st&&st.scrollIntoView)st.scrollIntoView({behavior:'smooth',block:'start'})}
function playAM(url,title){var s=document.getElementById('screen');if(!s)return;var u;try{u=new URL(url)}catch(_){return false}
 var song=u.searchParams.has('i')||/\/song\//.test(u.pathname);var open=new URL(u.toString());open.hostname='music.apple.com';u.hostname='embed.music.apple.com';
 stopAll();s.className='mscreen am'+(song?' song':'');
 s.innerHTML='<iframe src="'+esc(u.toString())+'" title="'+esc(title||'Apple Music player')+'" allow="autoplay *; encrypted-media *; clipboard-write" sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"></iframe>';
 setNow(song?'Now playing':'Your playlist',title||'Apple Music');openApp(open.toString(),'Apple Music');
 [].forEach.call(document.querySelectorAll('.mr .trk'),function(b){b.classList.remove('on')});
 var st=document.getElementById('stage');if(st&&st.scrollIntoView)st.scrollIntoView({behavior:'smooth',block:'start'});return true}
function playLink(raw){raw=String(raw||'').trim();var m=raw.match(/https?:\/\/\S+/);if(m)raw=m[0];if(!raw)return false;var u;try{u=new URL(/^https?:/i.test(raw)?raw:'https://'+raw)}catch(_){return false}
 var h=u.hostname.replace(/^(www|m)\./,'');
 if(h==='music.apple.com'||h==='embed.music.apple.com'||h==='itunes.apple.com'||h==='geo.music.apple.com'){if(!/\/(playlist|album|song|station|music-video)\//.test(u.pathname))return false;return playAM(u.toString(),/\/playlist\//.test(u.pathname)?'Apple Music playlist':/\/album\//.test(u.pathname)&&!u.searchParams.has('i')?'Apple Music album':'Apple Music song')}
 var id='',list=u.searchParams.get('list')||'';
 if(h==='youtu.be')id=u.pathname.slice(1).split('/')[0];
 else if(/(^|\.)youtube\.com$|youtube-nocookie\.com$/.test(h)){id=u.searchParams.get('v')||'';var mm=u.pathname.match(/\/(shorts|embed|live)\/([\w-]{6,})/);if(mm&&mm[2]!=='videoseries')id=mm[2]}
 else return false;
 if(!/^[\w-]{6,}$/.test(id))id='';if(list&&!/^[\w-]{10,}$/.test(list))list='';
 if(!id&&!list)return false;var ytm=/^music\./.test(h);
 playList(id,list,list&&!id?(ytm?'YouTube Music playlist':'YouTube playlist'):(ytm?'YouTube Music song':'YouTube video'),ytm);return true}
function amrow(t,i){return '<button type="button" class="trk am" data-am="'+i+'"><img loading="lazy" alt="" src="'+esc(t.art)+'"><span><b>'+esc(t.t)+'</b><small>'+esc(t.a)+' · Apple Music</small></span><i aria-hidden="true">▶</i></button>'}
function row(t,src){return '<button type="button" class="trk" data-src="'+src+'" data-id="'+esc(t.id)+'"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/'+esc(t.id)+'/mqdefault.jpg"><span><b>'+esc(t.t)+'</b><small>'+esc(t.a)+'</small></span><i aria-hidden="true">▶</i></button>'}
var found=[];
function render(app){
 document.title='NUDY RADIO · search any song · NUDY WORLD';document.body.style.background='#000';
 list=feat();var first=list[0]||{id:'7QQ2PV0Ig38',t:'Yeah Yeah',a:'SLIMEBALL'};
 app.innerHTML='<div class="mr">'+
 '<div class="wrap">'+
 '<div class="mblock" id="mblock">'+'<header class="mban"><span class="msn" aria-hidden="true"></span><h1>NUDY <em>RADIO</em></h1><p>The Slimeball music room · Zone 6</p></header>'+'<section id="stage" class="mstage" aria-label="Player"><div id="screen" class="mscreen"><button type="button" class="mposter" data-id="'+first.id+'" style="background-image:url(https://i.ytimg.com/vi/'+first.id+'/hqdefault.jpg)" aria-label="Play '+esc(first.t)+'"><span>▶</span></button></div>'+
 '<div class="mnow"><p id="now"><b>Up first</b> '+esc(first.t)+'</p><a class="mopen" id="mopen" target="_blank" rel="noopener" hidden>Open</a><button type="button" class="mtv" id="mtv">⛶ Full screen</button></div></section>'+'</div>'+
 '<section class="msearch" aria-label="Search music"><h2>Search any song</h2>'+
 '<div class="msrc" id="msrc" role="tablist" aria-label="Where to search"><button type="button" data-s="yt" role="tab">YouTube</button><button type="button" class="on" data-s="ytm" role="tab">YouTube Music</button><button type="button" data-s="am" role="tab">Apple Music</button></div>'+
 '<form class="msf" role="search"><input id="mq" type="search" placeholder="Search YouTube Music…" enterkeyhint="search" aria-label="Search any song" autocomplete="off"><button type="submit" aria-label="Search"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg></button></form>'+
 '<p class="mhint msh" id="msh">'+HINTS.ytm+'</p>'+
 '<div class="mchips" id="mchips">'+CHS.ytm.map(function(c){return '<button type="button" class="mchip" data-q="'+esc(c[1])+'"'+(c[2]?' data-aid="'+c[2]+'"':'')+'>'+esc(c[0])+'</button>'}).join('')+'</div>'+
 '<div class="mres" id="mres" aria-live="polite"></div></section>'+
 '<section class="mpaste" aria-label="Play your playlist"><h2>Paste your playlist link</h2><p class="mhint">Copy the link to your playlist, album or song from YouTube, YouTube Music or Apple Music, paste it here, and it plays right on this page.</p>'+
 '<form class="mpf" id="mpf"><input id="mlink" type="url" inputmode="url" placeholder="Paste a YouTube or Apple Music link" enterkeyhint="go" aria-label="Paste your playlist link" autocomplete="off"><button type="submit">PLAY</button></form>'+
 '<p class="mpx" id="mpx" aria-live="polite"></p></section>'+
 '<section class="mfeat" aria-label="Featured"><h2 class="sec">Featured <span class="g">Nudy</span></h2><p class="lead">Every era. Tap to play.</p>'+
 '<div class="mlist" id="mfeat">'+list.slice(0,14).map(function(t){return row(t,'f')}).join('')+'</div>'+
 (list.length>14?'<button type="button" class="mmore" id="mmore">Show all '+list.length+' songs</button>':'')+'</section>'+
 '<p class="mback"><a href="#/">← Back to Nudy World</a></p></div></div>';
 var f=app.querySelector('.msf'),q=app.querySelector('#mq'),res=app.querySelector('#mres');
 var amFound=[];
 function setSrc(s2){SRC=s2;[].forEach.call(app.querySelectorAll('#msrc button'),function(b){var on=b.getAttribute('data-s')===s2;b.classList.toggle('on',on);b.setAttribute('aria-selected',on?'true':'false')});
  app.querySelector('#msh').textContent=HINTS[s2];app.querySelector('#mchips').innerHTML=CHS[s2].map(function(c){return '<button type="button" class="mchip" data-q="'+esc(c[1])+'"'+(c[2]?' data-aid="'+c[2]+'"':'')+'>'+esc(c[0])+'</button>'}).join('');res.innerHTML='';
  q.placeholder=s2==='am'?'Search Apple Music…':s2==='ytm'?'Search YouTube Music…':'Type any song or artist…'}
 function amSearch(s){var map=function(d){var seen={};return (d&&d.results||d&&d.items||[]).filter(function(x){return !x.wrapperType||x.wrapperType==='track'}).map(function(x){return{t:x.trackName||x.title,a:x.artistName||x.artist,art:(x.artworkUrl100||x.art||'').replace('100x100bb','200x200bb'),url:x.trackViewUrl||x.url}}).filter(function(x){if(!x.url||!x.t||/^Track \d+$/.test(x.t)||seen[x.t+x.a])return false;seen[x.t+x.a]=1;return true})};
  var ok=function(x){if(!x.length)throw 0;return x};
  var get=function(u){return fetch(u).then(function(r){return r.json()}).then(map).then(ok)};
  var aid=AMID[s.toLowerCase()];
  var look=function(){if(!aid)throw 0;return get('https://itunes.apple.com/lookup?entity=song&limit=25&country=us&id='+aid)};
  var direct=function(){return get('https://itunes.apple.com/search?media=music&entity=song&limit=15&country=us&term='+encodeURIComponent(s))};
  var api=function(){return get('/api/am?q='+encodeURIComponent(s))};
  if(aid)return look().catch(api);
  /* Apple sends iPhone/iPad browsers from its search to the Music app instead of answering, so iOS goes through the site's own search */
  if(IOS)return api();
  return direct().catch(function(){return direct()}).catch(api)}
 f.addEventListener('submit',function(e){e.preventDefault();var s=(q.value||'').trim();if(!s){q.focus();return}
  if(/^(https?:\/\/|www\.|youtu|music\.)/i.test(s)&&playLink(s)){try{q.blur()}catch(_){}return}
  var src=SRC;res.innerHTML='<p class="mhint">Searching '+LABEL[src]+'…</p>';
  if(src==='am'){amSearch(s).then(function(items){if(SRC!=='am')return;if(!items.length)throw 0;amFound=items;
    res.innerHTML='<p class="mhint">Tap a song to play it here</p><div class="mlist">'+items.map(amrow).join('')+'</div>';try{q.blur()}catch(_){}})
   .catch(function(){res.innerHTML='<p class="mhint">Apple Music search didn\'t answer just now. <a href="https://music.apple.com/us/search?term='+encodeURIComponent(s)+'" target="_blank" rel="noopener">Find it on Apple Music ↗</a>, tap Share, Copy Link, and paste it below. It plays right here.</p>'});return}
  var yq=function(x){return fetch('/api/yt?q='+encodeURIComponent(x)).then(function(r){return r.json()}).then(function(d){if(!d||!d.ok||!d.items||!d.items.length)throw 0;return d})};
  /* YouTube answers some short searches with nothing; one retry with "song" added usually finds it */
  (src==='ytm'?yq(s+' audio').catch(function(){return yq(s+' song')}):yq(s).catch(function(){return yq(s+' song')})).then(function(d){
   found=d.items.slice(0,10).map(function(x){return{id:x.id,t:x.title,a:(x.channel||'YouTube')+(x.length?' · '+x.length:'')}});
   res.innerHTML='<p class="mhint">Tap a song to play it here</p><div class="mlist">'+found.map(function(t){return row(t,'s')}).join('')+'</div>';
   try{q.blur()}catch(_){}
  }).catch(function(){res.innerHTML='<p class="mhint">Search is taking a break. <a href="https://www.youtube.com/results?search_query='+encodeURIComponent(s)+'" target="_blank" rel="noopener">Search it on YouTube ↗</a>, copy the link, and paste it below.</p>'})});
 var pf=app.querySelector('#mpf'),pl=app.querySelector('#mlink'),px=app.querySelector('#mpx');
 pf.addEventListener('submit',function(e){e.preventDefault();var v=(pl.value||'').trim();if(!v){pl.focus();return}
  if(playLink(v)){px.textContent='';try{pl.blur()}catch(_){}}else px.textContent='That link doesn\'t look like a YouTube, YouTube Music or Apple Music link. Copy it from the Share button and try again.'});
 pl.addEventListener('paste',function(){setTimeout(function(){var v=(pl.value||'').trim();if(v&&playLink(v)){px.textContent='';try{pl.blur()}catch(_){}}},60)});
 app.querySelector('.mr').addEventListener('click',function(e){
  var sb=e.target.closest('#msrc button');if(sb){setSrc(sb.getAttribute('data-s'));return}
  var ab=e.target.closest('.trk.am');if(ab){var x=amFound[+ab.getAttribute('data-am')];if(x){playAM(x.url,x.t+' · '+x.a);ab.classList.add('on')}return}
  var c=e.target.closest('.mchip');if(c){q.value=c.getAttribute('data-q');[].forEach.call(app.querySelectorAll('.mchip'),function(x){x.classList.toggle('on',x===c)});if(f.requestSubmit)f.requestSubmit();else f.dispatchEvent(new Event('submit',{cancelable:true}));return}
  var p=e.target.closest('.mposter');if(p){play(list[0]||first,false,list);return}
  var b=e.target.closest('.trk');if(b){var id=b.getAttribute('data-id'),pool=b.getAttribute('data-src')==='s'?found:list;for(var i=0;i<pool.length;i++)if(pool[i].id===id){play(pool[i],true,pool);break}return}
  if(e.target.id==='mmore'){document.getElementById('mfeat').innerHTML=list.map(function(t){return row(t,'f')}).join('');e.target.remove();return}
  if(e.target.id==='mtv'){var fr=document.querySelector('#screen iframe');if(!fr){play(list[0]||first,false);fr=document.querySelector('#screen iframe')}var el=document.getElementById('mblock')||document.getElementById('screen');if(el.classList.contains('fs')||document.fullscreenElement===el||document.webkitFullscreenElement===el){if(el.classList.contains('fs')){el.classList.remove('fs');document.body.classList.remove('c1lock')}else{(document.exitFullscreen||document.webkitExitFullscreen).call(document)}e.target.textContent='⛶ Full screen';return}var rq=!/iPhone|iPod/.test(navigator.userAgent)&&(el.requestFullscreen||el.webkitRequestFullscreen);var fb=function(){el.classList.add('fs');document.body.classList.add('c1lock')};e.target.textContent='✕ Exit full screen';if(rq){try{var pr=rq.call(el);if(pr&&pr.catch)pr.catch(fb)}catch(_){fb()}}else fb()}
 });
 window.scrollTo(0,0);
}
/* r1102 RADIO (Ki 2:38 PM Nov 2 2026: "If I pick a song on Nudy World, I want it playing like the radio at a bar, where I can play games while it plays"):
   a song picked in this room plays in the room's own video player while you're here; the moment you leave the room (menu, back link, arcade, browser back)
   it is handed to the site's always-on player (nw-extra.js) at the same second, so it keeps playing everywhere and the shuffle carries on after it.
   The hand-off runs inside the tap that leaves the room when there is one (phones only let sound start from a tap). Websites by Ki. */
function onMusic(h){return /^#\/?music\b/.test(h==null?location.hash:h)}
function handoff(why){if(!mp||!cur||!window.NWPlayTrack)return false;var stt=-1,t=0;try{stt=mp.getPlayerState()}catch(_){}
 if(stt!==1&&stt!==3)return false;try{t=mp.getCurrentTime()||0}catch(_){}
 var c=cur;try{mp.pauseVideo()}catch(_){}try{mp.destroy()}catch(_){}mp=null;cur=null;
 var lbl=String(c.t||'').replace(/^\s*young nudy\s*[-\u2013\u2014:]\s*/i,'');
 try{window.NWPlayTrack(c.id,lbl,null,c.a||'',t)}catch(_){}
 try{(window.NWRadioLog=window.NWRadioLog||[]).push(['handoff',why,c.id,Math.round(t)])}catch(_){}return true}
document.addEventListener('click',function(e){if(!onMusic()||!mp)return;var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href')||'';
 if(h.charAt(0)!=='#'||onMusic(h))return;handoff('tap')},true);
addEventListener('hashchange',function(){if(!onMusic())handoff('route')});
window.NWMusicHandoff=handoff;
/* the mini now-playing bar (nw-player.js) shows and drives this room's song while it is the one playing */
window.NWMusicNow=function(){if(!mp||!cur||!onMusic())return null;var stt=-1;try{stt=mp.getPlayerState()}catch(_){}return{title:String(cur.t||'').replace(/^\s*young nudy\s*[-\u2013\u2014:]\s*/i,''),playing:stt===1||stt===3,state:stt,t:(function(){try{return mp.getCurrentTime()}catch(_){return -1}})(),toggle:function(){try{if(mp.getPlayerState()===1)mp.pauseVideo();else mp.playVideo()}catch(_){}},d:(function(){try{return mp.getDuration()}catch(_){return 0}})(),seek:function(s){try{mp.seekTo(s,true)}catch(_){}}/* Nov 4 2026: seek slider (nw-seek.js) */,yt:mp/* Nov 4 2026: volume (nw-volume.js) */}};
document.addEventListener('fullscreenchange',function(){var b=document.getElementById('mtv');if(b&&!document.fullscreenElement)b.textContent='⛶ Full screen'});window.NWMusic={render:render};
})();
