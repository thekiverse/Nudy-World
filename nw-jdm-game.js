/* JUST DOIN ME — Name That Track mini-game (Websites by Ki, Oct 28 2026).
Additive only: registers into the existing arcade extensibility points (window.NWGAMES, window.NWC,
and the #arcade .arcade tile list — the same pattern nw-newgames.js / nw-eragames.js use), so the tile
shows up in the arcade grid and taps are tracked by nw-ev.js's existing [data-game] handler automatically.
Guess which real track sits at a given position/length on Just Doin Me — no invented lyrics, no invented
links; track titles + durations are the verified Apple Music / Spotify tracklist (Oct 28 2026).
Nov 4 2026 (Ki 11:24 AM: "Track 15" / "3:10" with no names, nobody knows how long a song runs, songs must PLAY): now NAME THAT TUNE
(game-library item): each round plays a real clip of the song (the album's own YouTube uploads, era.videos in data.js), you pick the TITLE,
the album cover sits on top, and after you answer you can play the full song on the site radio with its name showing. */
(function(){
'use strict';
var KEY='jdmquiz';
var TRACKS=[["Hits","4:10"],["Chicken Tender","3:10"],["Let Me Show You","3:10"],["Who Dat Is","4:11"],["Nonstop","2:27"],["Stars In My Car (feat. Fatt Smaxk)","3:13"],["Spinnin (feat. 21 Savage)","3:44"],["War","3:09"],["Spaghetti","2:19"],["FBGM","3:58"],["Broke Bitch","3:00"],["Ya Dig","2:53"],["Why Would I","3:50"],["Judy (feat. JID)","3:11"],["Vibe Out","3:49"],["Cream Pie","4:11"]];
var ROUNDS=8;
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function best(){return +(localStorage.getItem('nw-best-'+KEY)||0)}
function setBest(v){var b=best();if(v>b){try{localStorage.setItem('nw-best-'+KEY,v)}catch(_e){}return true}return false}

/* register with the arcade (same shape as nw-newgames.js) */
window.NWGAMES = window.NWGAMES || {};
window.NWGAMES[KEY] = {t:'Name That Track', ic:'<img src="img/cover-just-doin-me.webp" alt="Just Doin Me" style="width:100%;height:100%;object-fit:cover;border-radius:12px">', d:'Hear it. Name the song.', bg:'#3d090b url(img/wbg/just-doin-me.webp) center/cover'};
window.NWC = Object.assign(window.NWC||{}, {});
window.NWC[KEY] = function(){ open(); };

function tile(){
  var g=window.NWGAMES[KEY];
  var b=best();
  return '<button class="gtile" style="background:'+g.bg+'" data-game="'+KEY+'"><span class="ic" aria-hidden="true">'+g.ic+'</span><b>'+g.t+'</b><small>'+g.d+'</small>'+(b?'<span class="best">BEST '+b+'</span>':'')+'</button>';
}
function mountTile(){
  var grid=document.querySelector('#arcade .arcade');
  if(!grid) return;
  if(grid.querySelector('[data-game="'+KEY+'"]')) return;
  grid.insertAdjacentHTML('beforeend', tile());
}
function tick(){ mountTile(); }
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', tick); else tick();
new MutationObserver(tick).observe(document.getElementById('app')||document.body, {childList:true, subtree:true});

/* the quiz itself: hear a clip, name the song */
var VIDS={};(function(){try{var e=(window.NW&&window.NW.eras||[]).filter(function(x){return x.slug==='just-doin-me'})[0];(e&&e.videos||[]).forEach(function(v){VIDS[String(v.title).toLowerCase()]=v.id})}catch(_e){}})();
function vidOf(t){var k=String(t).replace(/\s*\(feat\.[^)]*\)/i,'').toLowerCase();if(!VIDS[k]){try{var e=(window.NW&&window.NW.eras||[]).filter(function(x){return x.slug==='just-doin-me'})[0];(e&&e.videos||[]).forEach(function(v){VIDS[String(v.title).toLowerCase()]=v.id})}catch(_e){}}return VIDS[k]||null}
var CLIP_AT=40,CLIP_LEN=12;
var ov=null, state=null, yp=null, ypReady=false, endT=0, loadT=0;
function build(){
  if(ov) return ov;
  ov=document.createElement('div');
  ov.className='jdmq-ov';
  ov.innerHTML='<div class="jdmq-hud"><span class="jdmq-t">NAME THAT TRACK</span><div class="jdmq-sc"><b id="jdmq-score">0</b><small>SCORE</small></div><button type="button" id="jdmq-close" aria-label="Close">\u2715</button></div>'+
   '<div class="jdmq-stage">'+
    '<div class="jdmq-cov" id="jdmq-cov"><img src="img/jdm-album-cover.webp" alt="Just Doin Me cover"></div>'+
    '<p class="jdmq-q" id="jdmq-q"></p>'+
    '<button type="button" class="jdmq-play" id="jdmq-play">\u25B6 Play clip</button>'+
    '<div class="jdmq-opts" id="jdmq-opts"></div>'+
    '<div class="jdmq-rev" id="jdmq-rev"></div>'+
    '<div id="jdmq-yt" class="jdmq-yt" aria-hidden="true"></div>'+
   '</div>'+
   '<div class="jdmq-msg" id="jdmq-end"><div class="jdmq-end"><div class="jdmq-cv" style="background-image:url(img/jdm-album-cover.webp)"></div><div class="jdmq-res" id="jdmq-res">NICE</div><div class="jdmq-scr" id="jdmq-final">0</div><div class="jdmq-why" id="jdmq-why"></div><button type="button" class="jdmq-go" id="jdmq-again">Play again</button><button type="button" class="jdmq-b2" id="jdmq-close2">Close</button></div></div>'+
   '';
  document.body.appendChild(ov);
  ov.querySelector('#jdmq-close').addEventListener('click', close);
  ov.querySelector('#jdmq-close2').addEventListener('click', close);
  ov.querySelector('#jdmq-again').addEventListener('click', function(){ start(); });
  ov.querySelector('#jdmq-play').addEventListener('click', playClip);
  document.addEventListener('keydown', function(e){ if(e.key==='Escape' && ov.classList.contains('on')) close(); });
  if(!document.getElementById('jdmq-css2')){var st=document.createElement('style');st.id='jdmq-css2';st.textContent=
   '.jdmq-ov .jdmq-cov{transition:transform .3s}.jdmq-ov .jdmq-cov.spin img{animation:jdmqSpin 6s linear infinite;border-radius:50%}@keyframes jdmqSpin{to{transform:rotate(360deg)}}'+
   '.jdmq-play{display:block;margin:6px auto 10px;min-height:48px;padding:0 26px;border:0;border-radius:999px;font:18px Anton,Impact,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#fff;background:linear-gradient(180deg,#e0262c,#8a0a10);box-shadow:0 0 18px rgba(224,38,44,.55),inset 0 1px 0 rgba(255,255,255,.35);cursor:pointer;touch-action:manipulation}'+
   '.jdmq-play[disabled]{opacity:.55}.jdmq-play.on{background:linear-gradient(180deg,#5a0a0e,#2a0306)}'+
   '.jdmq-rev{min-height:0;text-align:center;margin:8px auto 0;max-width:420px}.jdmq-rev .jr-t{font:16px Anton,Impact,sans-serif;letter-spacing:.04em;color:#fff;margin:0 0 8px}'+
   '.jdmq-rev .jr-row{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}.jdmq-rev button{min-height:44px;padding:0 16px;border-radius:999px;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.08);color:#fff;font:15px Anton,Impact,sans-serif;letter-spacing:.04em;text-transform:uppercase;cursor:pointer;touch-action:manipulation}'+
   '.jdmq-rev .jr-full{background:#e0262c;border-color:#e0262c}'+
   '.jdmq-yt{position:absolute;width:2px;height:2px;left:-9px;top:0;overflow:hidden;opacity:0;pointer-events:none}';
   document.head.appendChild(st)}
  return ov;
}
function ytOk(){return window.YT&&window.YT.Player}
function mkPlayer(id,cb){
  if(yp&&ypReady){try{yp.cueVideoById({videoId:id,startSeconds:CLIP_AT})}catch(_e){}cb&&cb();return}
  if(!ytOk()){var n=0;var w=setInterval(function(){if(ytOk()||++n>40){clearInterval(w);if(ytOk())mkPlayer(id,cb);else status('Clip could not load. Pick from the cover vibes.')}},250);return}
  var host=ov.querySelector('#jdmq-yt');host.innerHTML='<div id="jdmq-ytp"></div>';
  try{yp=new YT.Player('jdmq-ytp',{width:'2',height:'2',videoId:id,host:'https://www.youtube-nocookie.com',playerVars:{start:CLIP_AT,controls:0,disablekb:1,playsinline:1,rel:0,fs:0,iv_load_policy:3,modestbranding:1,origin:location.origin},
   events:{onReady:function(){ypReady=true;cb&&cb()},onError:function(){status('That clip would not play. Pick your best guess.')},
    onStateChange:function(e){try{if(window.NWRadio){if(e.data===1)NWRadio.clipStart();else if(e.data===2||e.data===0)NWRadio.clipEnd('jdmq-'+e.data)}}catch(_e){}
     var b=ov.querySelector('#jdmq-play'),cv=ov.querySelector('#jdmq-cov');
     if(e.data===1){b.classList.add('on');b.textContent='\u275A\u275A Playing';cv.classList.add('spin');clearTimeout(endT);endT=setTimeout(function chk(){try{if(yp.getCurrentTime()>=CLIP_AT+CLIP_LEN){yp.pauseVideo();return}}catch(_e){return}endT=setTimeout(chk,250)},250)}
     else if(e.data===2||e.data===0){b.classList.remove('on');b.textContent='\u25B6 Play it again';cv.classList.remove('spin');clearTimeout(endT)}}}})}catch(_e){status('Clip could not load.')}
}
function status(t){var b=ov.querySelector('#jdmq-play');if(b){b.textContent=t.length>22?'\u25B6 Play clip':b.textContent}var q=ov.querySelector('#jdmq-q');if(q&&t.length>22)q.setAttribute('data-note',t)}
function playClip(){if(!state||!yp||!ypReady)return;var b=ov.querySelector('#jdmq-play');if(b.classList.contains('on')){try{yp.pauseVideo()}catch(_e){}return}
  try{window.NWRadio&&NWRadio.clipStart()}catch(_e){}try{yp.seekTo(CLIP_AT,true);yp.unMute();yp.setVolume(100);yp.playVideo()}catch(_e){}}
function stopClip(){clearTimeout(endT);try{yp&&ypReady&&yp.pauseVideo()}catch(_e){}try{window.NWRadio&&NWRadio.clipEnd('jdmq-stop')}catch(_e){}var cv=ov&&ov.querySelector('#jdmq-cov');cv&&cv.classList.remove('spin')}
function open(){
  build();
  ov.classList.add('on');
  document.body.style.overflow='hidden';
  start();
}
function close(){
  if(!ov) return;
  stopClip();
  ov.classList.remove('on');
  document.body.style.overflow='';
  mountTile(); // refresh BEST badge if it changed
  var b=best();
  if(b){
    var t=document.querySelector('[data-game="'+KEY+'"]');
    if(t){ var s=t.querySelector('.best'); if(!s){s=document.createElement('span');s.className='best';t.appendChild(s)} s.textContent='BEST '+b; }
  }
}
function start(){
  var pool=TRACKS.map(function(_,i){return i}).filter(function(i){return !!vidOf(TRACKS[i][0])});
  state={round:0, score:0, order:shuffle(pool)};
  ov.querySelector('#jdmq-score').textContent='0';
  ov.querySelector('#jdmq-end').classList.remove('on');
  next();
}
function next(){
  stopClip();
  if(state.round>=Math.min(ROUNDS,state.order.length)){ return finish(); }
  var idx=state.order[state.round];
  var correct=TRACKS[idx];
  state.cur=correct;
  var decoyPool=TRACKS.filter(function(_,i){return i!==idx});
  var decoys=shuffle(decoyPool).slice(0,3);
  var opts=shuffle([correct].concat(decoys));
  ov.querySelector('#jdmq-q').innerHTML='Round <b>'+(state.round+1)+'</b> of '+Math.min(ROUNDS,state.order.length)+': which song is this?';
  ov.querySelector('#jdmq-rev').innerHTML='';
  var pb=ov.querySelector('#jdmq-play');pb.classList.remove('on');pb.textContent='\u25B6 Play clip';pb.style.display='';
  var wrap=ov.querySelector('#jdmq-opts');
  wrap.innerHTML='';
  opts.forEach(function(o){
    var b=document.createElement('button');
    b.type='button'; b.className='jdmq-opt';
    b.textContent=o[0];
    b.addEventListener('click', function(){ pick(b, o===correct, correct); });
    wrap.appendChild(b);
  });
  mkPlayer(vidOf(correct[0]));
}
function pick(btn, isRight, correct){
  if(state.picked===state.round)return;state.picked=state.round;
  stopClip();
  var opts=ov.querySelectorAll('.jdmq-opt');
  opts.forEach(function(b){ b.disabled=true; if(b.textContent===correct[0]) b.classList.add('right'); });
  if(!isRight) btn.classList.add('wrong');
  if(isRight){ state.score+=10; ov.querySelector('#jdmq-score').textContent=state.score; }
  state.round++;
  ov.querySelector('#jdmq-play').style.display='none';
  var id=vidOf(correct[0]),rev=ov.querySelector('#jdmq-rev');
  rev.innerHTML='<p class="jr-t">'+(isRight?'YES! ':'It was ')+'#'+(TRACKS.indexOf(correct)+1)+' '+esc(correct[0])+'</p><div class="jr-row">'+(id&&window.NWPlayTrack?'<button type="button" class="jr-full">\u25B6 Play full song</button>':'')+'<button type="button" class="jr-next">Next \u203A</button></div>';
  var f=rev.querySelector('.jr-full');if(f)f.addEventListener('click',function(){try{window.NWPlayTrack(id,correct[0],null,'Just Doin Me')}catch(_e){}f.textContent='\u266B Playing on the radio';f.disabled=true});
  rev.querySelector('.jr-next').addEventListener('click',next);
}
function finish(){
  stopClip();
  var n=Math.min(ROUNDS,state.order.length);
  var isBest=setBest(state.score);
  ov.querySelector('#jdmq-res').textContent = state.score>=n*10*0.75 ? 'SLIME CERTIFIED' : state.score>0 ? 'GOOD EAR' : 'RUN IT BACK';
  ov.querySelector('#jdmq-res').parentNode.classList.toggle('best', isBest);
  ov.querySelector('#jdmq-final').textContent=state.score+' / '+(n*10);
  ov.querySelector('#jdmq-why').textContent = isBest ? 'New best score!' : ('Best: '+best());
  ov.querySelector('#jdmq-end').classList.add('on');
}
})();
