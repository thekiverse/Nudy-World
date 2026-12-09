/* nw-gamemusic.js (Ki 12:48 PM Oct 19 2026 asked for the site music to pause in games; REVERSED by Ki 10:48 PM Oct 19 2026 voice note:
   "Can the music play while you play the game? Even if the game got noise, I still want the music to play... like the background.")
   v3 (m785): the site music is never paused when a game opens. If it was playing it keeps playing under the game's sound effects; if it was off it stays off (no autostart).
   v4 r1102 RADIO (Ki 2:38 PM Nov 2 2026: "If I pick a song on Nudy World, I want it playing like the radio at a bar, where I can play games while it plays.
   The only time the music should pause for a game is if they play a clip of a song for the trivia game."):
   - Guess the Era's "Name that song" clip (the trivia clip): the site song PAUSES the moment Play clip is tapped, and picks back up at the same second
     as soon as the clip stops (12 s cut, pause, answer, skip, next question, or closing the game).
   - Any other game that plays a song of its own (the Booth rhythm game) only dips the radio under it, as before.
   - If the phone itself pauses the radio while a game is open (iPhone lets one player sound at a time), the radio is started again once the game's own song is done
     or the game closes. A pause the fan made (player button) is always respected. Websites by Ki. */
(function(){let open=false,ducked=false;
const R={hold:false,saved:null,clipOn:false,since:0,ext:false,tries:0,log:[]};
function S(){return window.NWSound}
function lg(m){try{R.log.push([Date.now(),m]);if(R.log.length>40)R.log.shift()}catch(e){}}
function gameOpen(){const g=document.getElementById('gover');if(g&&g.classList.contains('on'))return true;try{if(window.Classics&&Classics.isOpen&&Classics.isOpen())return true}catch(e){}return false}
function gameSong(){/* a game's own song (not the trivia clip, which pauses instead): an <audio>/<video> playing inside a game overlay, or the Booth track */
 try{const ov=document.querySelectorAll('#gover.on, .cl-ov.on');for(const o of ov){for(const m of o.querySelectorAll('audio,video'))if(!m.paused&&!m.muted)return true}
  const ba=window.NWBOOTH&&NWBOOTH.audio;if(ba&&!ba.paused&&!ba.muted&&gameOpen())return true}catch(e){}return false}
function setVol(v){const st=S();try{st&&st.S&&st.S.setVolume&&st.S.setVolume(v)}catch(e){}}
function cur(){const st=S();let t=0;try{t=st.S.getCurrentTime()||0}catch(e){}return{id:st.curId,t}}
/* the trivia clip starts: pause the radio and remember where it was */
function clipStart(){const st=S();R.clipOn=true;R.since=Date.now();if(!st||R.hold)return;
 if(st.want&&!st.stopped&&!st.muted&&!st.userPaused&&st.S){R.saved=cur();R.hold=true;st.clipHold=true;st.userPaused=true;try{st.S.pauseVideo()}catch(e){}lg('pause@'+Math.round(R.saved.t))}}
/* the clip is over: the radio comes back at the same second */
function clipEnd(why){R.clipOn=false;const st=S();if(!R.hold||!st)return;R.hold=false;st.clipHold=false;
 if(st.stopped||!st.S){lg('noresume:'+why);return}/* the fan stopped it or picked a video meanwhile */
 if(!st.userPaused&&st.playing){lg('already:'+why);return}
 st.userPaused=false;const sv=R.saved;R.saved=null;
 try{if(sv&&sv.id===st.curId){const now=st.S.getCurrentTime();if(Math.abs((now||0)-sv.t)>2)st.S.seekTo(sv.t,true)}if(!st.muted)st.S.unMute();setVol(100);ducked=false;st.S.playVideo()}catch(e){}
 lg('resume:'+why);R.tries=0;setTimeout(()=>kick('clip-end+1s'),1000);setTimeout(()=>kick('clip-end+3s'),3000)}
function kick(why){const st=S();if(!st||!st.S||R.hold||st.stopped||st.userPaused||st.muted||!st.want||st.playing)return;if(gameSong())return;lg('kick:'+why);try{st.S.playVideo()}catch(e){}}
window.NWRadio={clipStart,clipEnd,state:()=>({hold:R.hold,clipOn:R.clipOn,saved:R.saved,ducked,open,ext:R.ext,log:R.log.slice(-12)})};
let wasPlaying=false,lastGame=false;
function tick(){const st=S();if(!st)return;const now=gameOpen();open=now;
 /* undo the old pause flag in case an earlier page state left it set */if(st.gamePaused){st.gamePaused=false}
 /* the fan pressed play during the clip: their call */
 if(R.hold&&st.playing&&!st.userPaused){R.hold=false;st.clipHold=false;R.saved=null;lg('fan-resumed')}
 /* the clip went away (question answered, level over, game closed) without telling us: resume; 20 s cap as a last guard (the clip is 12 s) */
 if(R.hold){const clipEl=document.querySelector('#gover.on #clip iframe, .cl-ov.on #clip iframe, #gover.on #ytc, .cl-ov.on #ytc');
  if(!now)clipEnd('game-closed');else if(!clipEl)clipEnd('clip-gone');else if(!R.clipOn&&Date.now()-R.since>1500)clipEnd('clip-stopped');else if(Date.now()-R.since>20000)clipEnd('cap')}
 const song=now&&gameSong();
 const duck=song&&st.playing&&!st.muted&&!st.stopped;
 if(duck&&!ducked){ducked=true;setVol(22)}else if(!duck&&ducked){ducked=false;setVol(100)}
 /* the phone paused the radio while a game was open (not the fan, not the clip): bring it back when nothing else is singing */
 if(now&&wasPlaying&&!st.playing&&!st.userPaused&&!st.stopped&&!st.muted&&!R.hold&&st.want){R.ext=true}
 if(R.ext&&(st.playing||st.stopped||st.userPaused||st.muted)){R.ext=false;R.tries=0}
 if(R.ext&&!song&&!R.hold&&R.tries<6&&(Date.now()-(R.lastKick||0))>1500){R.tries++;R.lastKick=Date.now();kick('interrupted')}
 if(lastGame&&!now&&R.ext){R.tries=0}
 wasPlaying=!!(st.playing&&!st.stopped);lastGame=now}
setInterval(tick,300);
window.NWGameMusic={state:()=>({open,ducked,hold:R.hold,playing:!!(window.NWSound&&NWSound.playing)})};
})();
