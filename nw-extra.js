/* NUDY WORLD sound (Oct 15 2026, Ki 8:38 PM): "When Nudy World start up, I want to hear Chucky laughing. I do not want to see the video... once you enter, one of Nudy's songs automatically start... Child's Play... as soon as you hit the button."
   Audio only: two official YouTube players kept in the page but invisible (1px, opacity .01, no pointer events, never display:none).
   Laugh: "Chucky's Laughter Reel | Chucky Official" (CHUCKY Official) cQMzwiBJyY0, 19s-24s.
   Song (changed Oct 18 2026, Ki 5:26 + 5:28 PM: "instead of Child Play, let it come in on Stepbrothers... when Nudy talking... every time"):
   "21 Savage - STEPBROTHERS ft Young Nudy (Official Music Video)" (21 Savage channel) seppD-MuFvQ, entering at 23.4 s, 0.3 s before Nudy's spoken intro line
   "I mean, at the end of the day, the world always has snitches and rats and fake shit..." (the official audio O103NP2BZE8 has no spoken intro, so the video is used).
   Browsers only allow sound after a tap: the laugh is tried on load (desktop may allow it) and always fires on the ENTER tap; the song starts in that same tap and rises in as the laugh ends. */
(()=>{
const LAUGH={id:'cQMzwiBJyY0',start:19,end:24.3};
const STEPBROS={id:'seppD-MuFvQ',start:23.4,label:'STEPBROTHERS'};
/* Ki 7:34 PM Oct 23 2026: "every time this music come on, everybody shuffle through their music. It should not play the same song every time." The opener picks a random real track, never repeating the immediately-previous opener (localStorage). Everything downstream still reads SONG.id/.label/.start unchanged.
   CHANGED Ki 11:42 PM Oct 28 2026 (voice note): "I need it to be playing when the website first come on... start it on one of his songs on his new album so you can shuffle through the new album when somebody enter the world." The opener pool is now ONLY the Just Doin Me album's real YouTube videos (shuffled, never the same one twice in a row) instead of every era -- everything downstream (auto-advance/next/prev via plist(), which still spans every era including this album) is untouched, per her "keep checking that stuff." */
function nwOpenerPool(){const eras=(window.NW&&NW.eras)||[];const jdm=eras.find(e=>e.slug==='just-doin-me');/* Ki, 6:02 AM Oct 29 2026: the 3-song-only opener rule was wrong -- "I hear only Who Dat Is / Ya Dig / Broke Bitch every time". New rule: EVERY open-tap picks a random one of ALL 16 Just Doin Me tracks (no repeat of the previous visit's opener, below), then the catalog-wide shuffle in plist() carries on from there. */const v=[];(jdm&&jdm.videos||[]).forEach(x=>{v.push({id:x.id,start:0,label:String(x.title).replace(/\s*[\(\[].*$/,'')})});return v.length?v:[STEPBROS]}
function nwPickOpener(){const pool=nwOpenerPool();if(pool.length<2)return pool[0]||STEPBROS;let last=null;try{last=localStorage.getItem('nw-last-opener')}catch(_){}let choices=pool.filter(p=>p.id!==last);if(!choices.length)choices=pool;const pick=choices[Math.floor(Math.random()*choices.length)];try{localStorage.setItem('nw-last-opener',pick.id)}catch(_){}return pick}
const SONG=nwPickOpener();
const hasIntro=document.documentElement.classList.contains('intro-on');
const box=document.createElement('div');box.id='nwsnd';box.setAttribute('aria-hidden','true');
box.style.cssText='position:fixed;left:0;bottom:0;width:2px;height:2px;overflow:hidden;opacity:.01;pointer-events:none;z-index:-1';
box.innerHTML='<div id="nwsnd-l"></div><div id="nwsnd-s"></div>';document.body.appendChild(box);
const pill=document.createElement('button');pill.type='button';pill.className='nwsnd-pill';pill.hidden=true;
const ICON_ON='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.6 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const ICON_OFF='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
document.body.appendChild(pill);
const NWLOG=window.NWSoundLog=[];const T0=Date.now();function nwlog(m){try{NWLOG.push([Date.now()-T0,m]);if(NWLOG.length>80)NWLOG.shift()}catch(_){}}
const st={api:false,L:null,S:null,lr:false,sr:false,laughed:false,want:false,muted:false,playing:false,stopped:false};
window.NWSound=st;
function paint(){pill.hidden=!(st.want&&!st.stopped);pill.innerHTML=(st.muted?ICON_OFF+'<span>SOUND OFF</span>':ICON_ON+'<span>'+String(st.track||SONG.label).toUpperCase().replace(/[<>&]/g,'')+'</span>');pill.setAttribute('aria-label',st.muted?'Turn sound on':'Mute music');pill.classList.toggle('off',st.muted);try{window.NWPlayerPaint&&NWPlayerPaint()}catch(_){}}
pill.addEventListener('click',e=>{e.stopPropagation();st.muted=!st.muted;try{if(st.muted){st.S&&st.S.mute();st.L&&st.L.mute();LA.muted=true;if(WA.g)WA.g.gain.value=0}else{st.S&&st.S.unMute();if(!st.playing&&st.S){st.S.playVideo()}}}catch(_){};paint()});
/* the laugh plays over the start of the song (Ki 6:01 + 6:05 AM Oct 20 2026: it cut off on first open; "let it overlap... he can start laughing while the song playing"). iPhone Safari lets only one YouTube player make sound at a time, so the song's player paused the laugh's player in the ENTER tap; and the 19-24 s window ended mid-laugh. The laugh is now the same clip from the same Chucky video, 19-26.5 s (its natural end), as a small audio file played straight from the tap, which iPhone mixes with the song. The YouTube laugh stays only as a fallback. */
const LA=new Audio('snd/chucky-laugh2.mp3?v=1');LA.preload='auto';LA.setAttribute('playsinline','');LA.addEventListener('playing',()=>{st.laughed=true});
/* iPhone fix (Ki 6:11 AM Oct 20 2026, screen recording: song heard, no laugh): iPhone Safari stops a plain audio element when the YouTube song starts in the same tap. The laugh now plays through Web Audio, which iPhone mixes with the song: the clip is fetched and decoded on load, and the ENTER tap resumes the audio engine and starts it before the song. The audio element and the YouTube laugh stay as fallbacks. */
const WA={c:null,b:null,s:null,g:null,ab:null,dec:false,want:false};
try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(_){}
try{const AC=window.AudioContext||window.webkitAudioContext;if(AC)WA.c=new AC()}catch(_){WA.c=null}
window.NWLaughWA=WA;
function waDecode(){if(WA.b||WA.dec||!WA.ab||!WA.c)return;WA.dec=true;const ok=b=>{if(WA.b)return;WA.b=b;if(WA.want)waStart()},bad=()=>{WA.dec=false};try{const p=WA.c.decodeAudioData(WA.ab.slice(0),ok,bad);if(p&&p.then)p.then(ok,bad)}catch(_){WA.dec=false}}
if(WA.c){try{fetch('snd/chucky-laugh2.mp3?v=1').then(r=>r.arrayBuffer()).then(ab=>{WA.ab=ab;waDecode()}).catch(()=>{})}catch(_){}
  try{WA.c.addEventListener('statechange',()=>{nwlog('ctx:'+WA.c.state);if(WA.s&&!WA.done&&WA.c.state!=='running'&&WA.c.state!=='closed'){try{WA.c.resume()}catch(_){}}})}catch(_){}}
function waStart(){if(st.laughed||WA.s||!WA.c||!WA.b)return false;try{const s=WA.c.createBufferSource();s.buffer=WA.b;const g=WA.c.createGain();g.gain.value=st.muted?0:1;s.connect(g);g.connect(WA.c.destination);s.onended=()=>{WA.done=true;nwlog('laugh.wa.ended');songGuard('laugh-ended')};s.start(0);WA.s=s;WA.g=g;WA.startedAt=Date.now();st.laughed=true;st.laughVia='webaudio';nwlog('laugh.wa.start ctx='+WA.c.state);return true}catch(_){return false}}
function htmlLaugh(tap){if(st.laughed||(st.laughTry&&!tap))return false;st.laughTry=true;try{LA.muted=!!st.muted;LA.currentTime=0;const p=LA.play();if(p&&p.then)p.then(()=>{st.laughed=true},()=>{st.laughTry=false;if(tap&&!st.laughed&&laugh())st.laughed=true})}catch(_){st.laughTry=false;return false}return true}
function playLaugh(tap){if(st.laughed)return false;
  if(tap&&WA.c){try{WA.want=true;const r=WA.c.resume&&WA.c.resume();if(r&&r.catch)r.catch(()=>{});
    const u=WA.c.createBufferSource();u.buffer=WA.c.createBuffer(1,1,22050);u.connect(WA.c.destination);u.start(0);
    if(!waStart())waDecode();
    const chk=k=>setTimeout(()=>{if(WA.done)return;if(WA.c.state!=='running'&&WA.c.state!=='closed'){try{WA.c.resume()}catch(_){}}if(k<12)chk(k+1)},500);chk(0);
    return true}catch(_){}}
  return htmlLaugh(tap)}
function laugh(){if(!st.L||!st.lr||st.laughed)return false;try{st.L.unMute();st.L.setVolume(100);st.L.seekTo(LAUGH.start,true);st.L.playVideo();setTimeout(()=>{try{st.L.pauseVideo()}catch(_){}},Math.round((LAUGH.end-LAUGH.start)*1000)+400);return true}catch(_){return false}}
function song(fadeIn){st.want=true;st.stopped=false;paint();if(!st.S||!st.sr)return;try{st.S.unMute();if(st.muted)st.S.mute();
  if(fadeIn){st.S.setVolume(12);let v=12;const t=setInterval(()=>{v+=8;try{st.S.setVolume(Math.min(100,v))}catch(_){};if(v>=100)clearInterval(t)},260)}else st.S.setVolume(100);
  if(!st.introSeeked&&(!st.curId||st.curId===SONG.id)){st.introSeeked=true;st.curId=SONG.id;st.track=SONG.label;paint();st.S.seekTo(SONG.start,true)}
  nwlog('song.playVideo');st.S.playVideo();st.songAt=Date.now()}catch(_){}}
/* r1102 (Ki 2:38 PM Nov 2 2026: "like the radio at a bar"): optional 5th arg = start second, so a song handed over from the NUDY RADIO room's video keeps going from the same spot */
window.NWPlayTrack=function(id,label,key,sub,start){try{qSlot(id,label,sub)}catch(_){}st.curId=id;st.introSeeked=true;st.userPaused=false;st.want=true;st.stopped=false;st.muted=false;st.track=label;st.trackKey=key;st.clipHold=false;paint();const ss=(typeof start==='number'&&start>1)?Math.floor(start):0;
  if(!st.S||!st.sr){st.pendingTrack=id;st.pendingStart=ss;return}
  try{st.S.unMute();st.S.setVolume(100);st.S.loadVideoById(ss?{videoId:id,startSeconds:ss}:{videoId:id});st.S.playVideo()}catch(_){}};
window.NWSoundStop=function(){st.stopped=true;st.trackKey=null;window.NWmarkTrack&&setTimeout(NWmarkTrack,0);try{st.S&&st.S.pauseVideo();st.L&&st.L.pauseVideo();LA.pause();if(WA.s&&!WA.done)WA.s.stop()}catch(_){};paint()};
function enterTap(){st.want=true;st.entered=Date.now();nwlog('enter.tap sr='+st.sr);const willLaugh=!st.laughed;
  /* Ki 6:38 AM Oct 20 2026 recording: the song must start in the tap itself, before the laugh (iPhone only lets the YouTube player sound when play is called straight from the tap); the laugh then runs over it through Web Audio */
  song(willLaugh);playLaugh(true);paint();setTimeout(()=>songGuard('enter+1.2s'),1200);setTimeout(()=>songGuard('enter+3s'),3000)}
/* if the song is meant to be playing right after ENTER but is not (blocked or paused by the phone), ask again; the player was unlocked by the tap */
function songGuard(why){if(!st.want||st.stopped||st.userPaused||st.playing||!st.S||!st.sr||st.muted)return;if(st.entered&&Date.now()-st.entered>20000)return;nwlog('song.retry '+why);try{st.S.playVideo()}catch(_){}}
/* last resort on a phone that still refused: the next touch anywhere starts it from inside that touch */
function songRescue(e){if(e&&e.target&&e.target.closest&&e.target.closest('[data-yt],[data-id],.mtv,.mposter,.nwp,.nwsnd-pill,#iskip'))return;if(!st.entered||!st.want||st.stopped||st.userPaused||st.playing||!st.S||!st.sr||st.muted)return;nwlog('song.rescue touch');try{st.S.playVideo()}catch(_){}try{if(WA.c&&WA.c.state!=='running'&&!WA.done)WA.c.resume()}catch(_){}}
addEventListener('touchend',songRescue,{capture:true,passive:true});addEventListener('click',songRescue,true);
/* auto-advance (Ki 2:03 AM Oct 16 2026): when a song ends or fails, the next one plays on its own. STEPBROTHERS (intro song) first, then every era's official videos shuffled. */
let PL=null;const NWAL={'slimeball':'Slimeball','nudy-land':'Nudy Land','slimerre':"Sli'merre",'faded-in-the-booth':'Faded in the Booth','anyways':'Anyways','dr-ev4l':'Dr. Ev4l','rich-shooter':'Rich Shooter','ea-monster':'EA Monster','gumbo':'Gumbo','slimerre-2':"Sli'merre 2",'paradise':'Paradise','just-doin-me':'Just Doin Me'};function nwFt(t){const m=String(t).match(/\b(?:feat\.?|ft\.?|featuring)\s+([^\)\]]+)/i);return m?m[1].replace(/\s+$/,''):''}
/* e1030 (Ki 9:37 AM Oct 30 2026 voice note: "I wanted him in the shuffle and everything... none of his features shuffle"): every collab/feature with an official playable ID (window.NWCOL.collabs + NWBP_DATA.feat) joins the full-catalog shuffle itself, deduped by ID, spread at random positions after the current song; Up Next reads the same list. */let PLC=false;function nwColItems(){const out=[],N='young nudy';const C=(window.NWCOL&&NWCOL.collabs)||[];C.forEach(c=>{if(!c||!c.id)return;const ar=(c.artists||[]).filter(a=>String(a).toLowerCase()!==N);const al=(!c.al||/^single$/i.test(c.al))?'Single':c.al;const who=c.role==='feature'?(ar.join(', ')+' ft. Young Nudy'):(ar.length?'feat. '+ar.join(', '):'Young Nudy');out.push({id:c.id,t:String(c.t||'').replace(/\s+(?:feat\.?|ft\.?)\s.*$/i,''),a:who+' \u00b7 '+al,col:1})});const F=(window.NWBP_DATA&&NWBP_DATA.feat)||[];F.forEach(f=>{if(f&&f.id)out.push({id:f.id,t:String(f.t||''),a:String(f.c||'')+(f.al?' \u00b7 '+f.al:''),col:1})});return out}function nwColMerge(){if(PLC||!PL||!window.NWCOL)return;PLC=true;const have=new Set(PL.map(x=>x.id));const add=nwColItems().filter(x=>!have.has(x.id)&&have.add(x.id));for(let i=add.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[add[i],add[j]]=[add[j],add[i]]}const ci=Math.max(0,PL.findIndex(x=>x.id===(st.curId||SONG.id)));add.forEach(it=>{const lo=ci+1,pos=lo+Math.floor(Math.random()*(PL.length-lo+1));PL.splice(pos,0,it)});window.NWShuffleInfo={total:PL.length,collabsAdded:add.length}}function plist(){if(PL){nwColMerge();return PL}const v=[];(window.NW&&NW.eras||[]).forEach(e=>(e.videos||[]).forEach(x=>{const f=nwFt(x.title);v.push({id:x.id,t:String(x.title).replace(/\s*[\(\[].*$/,'').replace(/\s+(?:feat\.?|ft\.?)\s.*$/i,''),a:(f?'feat. '+f+' \u00b7 ':'')+(NWAL[e.slug]||String(e.title||''))})}));(window.NW&&NW.singles||[]).forEach(x=>{const f=nwFt(x.title);v.push({id:x.id,t:String(x.title).replace(/\s*[\(\[].*$/,'').replace(/\s+(?:feat\.?|ft\.?)\s.*$/i,''),a:(f?'feat. '+f+' \u00b7 ':'')+'Single'})});for(let i=v.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[v[i],v[j]]=[v[j],v[i]]}const seen=new Set([SONG.id]);const op=v.find(x=>x.id===SONG.id);PL=[{id:SONG.id,t:SONG.label,a:op?op.a:'Just Doin Me'}].concat(v.filter(x=>!seen.has(x.id)&&seen.add(x.id)));nwColMerge();return PL}
/* collab + queue fix (Ki 9:28 AM Oct 30 2026 voice note: collab songs popped out a video and broke the rotation; "it should just change to that song just like the buttons do" + "a little button... that shows you what's coming next on the queue, the next 10 songs").
   Any song tapped anywhere (era chips, collab covers, the Up Next list) is moved to right after the current song and played; the shuffle carries on from where it was after it. A collab that is not in the shuffle is slotted in the same way. */
function qCur(){const p=plist();return p.findIndex(x=>x.id===(st.curId||SONG.id))}
function qSlot(id,label,sub){const p=plist();if(id===(st.curId||SONG.id))return;const j=p.findIndex(x=>x.id===id);const it=j>=0?p.splice(j,1)[0]:{id:id,t:String(label||'').replace(/\s*[\(\[].*$/,''),a:sub||''};if(j<0&&sub)it.a=sub;const ci=qCur();p.splice(ci<0?0:ci+1,0,it)}
window.NWQueue={upNext:function(n){const p=plist();const i=qCur();const out=[];for(let k=1;k<=(n||10)&&k<p.length;k++)out.push(Object.assign({},p[((i<0?0:i)+k)%p.length]));return out},
 current:function(){const p=plist();const i=qCur();return i>=0?Object.assign({},p[i]):{id:st.curId||SONG.id,t:st.track||SONG.label,a:''}},
 play:function(id,label,sub,key){window.NWPlayTrack(id,label,key||null,sub)}};
function nextSong(){if(st.stopped||!st.S)return;const p=plist();const i=p.findIndex(x=>x.id===(st.curId||SONG.id));const n=p[(i+1)%p.length];st.curId=n.id;st.track=n.t;st.trackKey=null;st.want=true;paint();window.NWmarkTrack&&NWmarkTrack();try{st.S.loadVideoById({videoId:n.id});if(st.muted)st.S.mute()}catch(_){}}
window.NWNextSong=nextSong;
/* real player controls (Ki 4:38 AM Oct 20 2026: "Player controls"): prev / play-pause / next / mute for the floating player (nw-player.js) */
function jump(d){if(!st.S)return;const p=plist();const i=p.findIndex(x=>x.id===(st.curId||SONG.id));const n=p[((i<0?0:i+d)%p.length+p.length)%p.length];st.stopped=false;st.userPaused=false;st.curId=n.id;st.track=n.t;st.trackKey=null;st.want=true;st.introSeeked=true;paint();window.NWmarkTrack&&NWmarkTrack();if(!st.sr){st.pendingTrack=n.id;st.pendingStart=0;return}try{st.S.unMute();if(st.muted)st.S.mute();st.S.setVolume(100);st.S.loadVideoById({videoId:n.id});st.S.playVideo()}catch(_){}}
window.NWPlayer={
 next:function(){jump(1)},prev:function(){jump(-1)},
 toggle:function(){if(st.playing&&!st.stopped){st.userPaused=true;try{st.S.pauseVideo()}catch(_){}}else{st.userPaused=false;st.stopped=false;if(!st.want||!st.S||!st.sr){song(true)}else{st.want=true;try{st.S.unMute();if(st.muted)st.S.mute();st.S.playVideo()}catch(_){}}}paint()},
 mute:function(){st.muted=!st.muted;try{if(st.muted){st.S&&st.S.mute();st.L&&st.L.mute();LA.muted=true;if(WA.g)WA.g.gain.value=0}else{st.S&&st.S.unMute();if(!st.playing&&st.S&&!st.userPaused&&!st.stopped)st.S.playVideo()}}catch(_){};paint()},
 title:function(){return String(st.track||SONG.label)},
 state:function(){return st}};
function makePlayers(){
  const common={width:'2',height:'2',host:'https://www.youtube-nocookie.com',playerVars:{playsinline:1,controls:0,disablekb:1,rel:0,fs:0,iv_load_policy:3,modestbranding:1,origin:location.origin}};
  st.L=new YT.Player('nwsnd-l',Object.assign({},common,{videoId:LAUGH.id,playerVars:Object.assign({},common.playerVars,{start:LAUGH.start,end:Math.floor(LAUGH.end)}),events:{
    onReady:()=>{st.lr=true;if(st.pendingEnter)enterTap()},
    onStateChange:e=>{if(e.data===1)st.laughed=true;}}}));
  st.S=new YT.Player('nwsnd-s',Object.assign({},common,{videoId:SONG.id,playerVars:Object.assign({},common.playerVars,{start:Math.floor(SONG.start)}),events:{
    onReady:()=>{st.sr=true;if(st.pendingTrack){const id=st.pendingTrack,ps=st.pendingStart||0;st.pendingTrack=null;st.pendingStart=0;try{st.S.unMute();st.S.loadVideoById(ps?{videoId:id,startSeconds:ps}:{videoId:id})}catch(_){}}else if(st.want&&!st.stopped)song(false)},
    onStateChange:e=>{st.playing=(e.data===1);nwlog('song.state '+e.data);if(e.data===1)st.userPaused=false;if(e.data===2&&!st.userPaused&&!st.stopped)setTimeout(()=>songGuard('paused'),300);try{window.NWPlayerPaint&&NWPlayerPaint()}catch(_){};if(e.data===0)nextSong()},onError:()=>{if(st.want)setTimeout(nextSong,700)}}}));
}
window.onYouTubeIframeAPIReady=(prev=>function(){try{prev&&prev()}catch(_){};makePlayers()})(window.onYouTubeIframeAPIReady);
/* (the on-load laugh attempt is gone: on Ki's iPhone it played before ENTER and then the song could not start in the tap; the laugh now starts only in the ENTER tap, under the song) */
const sc=document.createElement('script');sc.src='https://www.youtube.com/iframe_api';sc.async=true;document.head.appendChild(sc);
/* the ENTER tap (anywhere on the intro except SKIP) */
const intro=document.getElementById('intro');
if(intro&&hasIntro){intro.addEventListener('click',e=>{if(e.target.closest('#iskip'))return;enterTap()},true);
  addEventListener('keydown',e=>{if(e.key==='Enter'&&document.documentElement.classList.contains('intro-on')){enterTap()}},true)}
/* no intro this visit: the music starts on the first touch anywhere (Ki, Oct 16 12:25 AM: no separate play button) */
let firstTouch=false;
function anyTouch(e){if(firstTouch||document.documentElement.classList.contains('intro-on'))return;if(e.target.closest&&e.target.closest('[data-yt],[data-id],.mtv,.mposter,.nwsnd-pill,.nwp,.ktrk,#intro'))return;firstTouch=true;if(st.want||st.stopped)return;if(st.sr){st.want=true;song(true);paint()}else st.want=true}
addEventListener('pointerdown',anyTouch,true);addEventListener('touchstart',anyTouch,{capture:true,passive:true});addEventListener('keydown',e=>anyTouch({target:e.target}),true);
/* the song stops when any other player starts: videos, the music room, quotes */
document.addEventListener('click',e=>{if(e.target.closest('#intro,.nwsnd-pill,.nwp'))return;if(e.target.closest('[data-yt],[data-id],.mtv,.mposter'))window.NWSoundStop()},true);
addEventListener('hashchange',()=>{if(/^#\/?music/.test(location.hash)&&st.playing){/* keep playing until they press play there */}});
paint();
/* hide the pill while a game is open (its close button lives top-right) */
const gv=document.getElementById('gover');setInterval(()=>{const on=gv&&getComputedStyle(gv).display!=='none'&&getComputedStyle(gv).visibility!=='hidden';document.documentElement.classList.toggle('nw-gaming',!!on)},700);
})();
/* no emoji as decoration (Ki, Oct 15 2026): strip pictographs from page text written by any module, outside the game overlay and form fields */
(()=>{const RX=/(?:[\u{1F000}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{2B50}\u{2B55}\u{1F1E6}-\u{1F1FF}][\u{FE0F}\u{200D}\u{1F3FB}-\u{1F3FF}]*)+\s?/gu;
 const KEEP=/[\u2713\u2717\u2715\u2726\u2605\u2665\u266A\u25B2\u25BC\u25C0\u25B6]/;
 function clean(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;if(!p||p.closest('#gover,textarea,script,style,.gstage'))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT}});
  let n;while(n=w.nextNode()){const t=n.nodeValue;if(!t)continue;const r=t.replace(RX,m=>KEEP.test(m)?m:'');if(r!==t)n.nodeValue=r}}
 const go=()=>{try{clean(document.body)}catch(_){}};go();
 let q=0;new MutationObserver(()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;go()})}).observe(document.body,{childList:true,subtree:true,characterData:false});})();
