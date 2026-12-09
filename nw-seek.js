/* nw-seek.js (Ki 11:13 AM Nov 4 2026: "I need a slider bar on the music player for Nudy's World").
A seek slider for the site music player (nw-player.js): elapsed time, a draggable bar (big 44px touch area), total time. It sits right above the open player pill,
and a thin progress line runs along the bottom of the always-on mini bar. Works on the site radio (YouTube player via NWPlayer.state().S) and on a song playing in the
NUDY RADIO room (NWMusicNow). Song order, radio logic and the opener are untouched. Websites by Ki. */
(function(){'use strict';if(window.NWSeek)return;
function fmt(s){s=Math.max(0,Math.floor(s||0));var m=Math.floor(s/60),r=s%60;return m+':'+(r<10?'0':'')+r}
function src(){var room=null;try{room=window.NWMusicNow&&NWMusicNow()}catch(_){}
 if(room&&room.d>0)return{t:room.t,d:room.d,seek:room.seek};
 var p=window.NWPlayer,st=p&&p.state&&p.state(),S=st&&st.S;if(!S||!st.sr||!S.getDuration)return null;
 var d=0,t=0;try{d=S.getDuration()||0;t=S.getCurrentTime()||0}catch(_){return null}if(!(d>0))return null;
 return{t:t,d:d,seek:function(s){try{S.seekTo(s,true);if(!st.playing&&!st.userPaused&&!st.stopped)S.playVideo()}catch(_){}}}}
var root=null,box,trk,fill,knob,tE,tD,line,drag=false,dragF=0,lastSrc=null,pid=null;
function build(){root=document.querySelector('.nwp');if(!root)return false;if(root.querySelector('.nwp-seek'))return true;
 box=document.createElement('div');box.className='nwp-seek';box.setAttribute('role','group');box.setAttribute('aria-label','Song position');
 box.innerHTML='<span class="nwp-se">0:00</span><div class="nwp-st" role="slider" tabindex="0" aria-label="Seek" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div class="nwp-sr"><div class="nwp-sf"></div></div><div class="nwp-sk"></div></div><span class="nwp-sd">0:00</span>';
 var bar=root.querySelector('.nwp-bar');root.insertBefore(box,bar);
 trk=box.querySelector('.nwp-st');fill=box.querySelector('.nwp-sf');knob=box.querySelector('.nwp-sk');tE=box.querySelector('.nwp-se');tD=box.querySelector('.nwp-sd');
 var mini=root.querySelector('.nwp-mini');if(mini&&!mini.querySelector('.nwp-ml')){line=document.createElement('i');line.className='nwp-ml';line.setAttribute('aria-hidden','true');mini.appendChild(line)}else line=mini&&mini.querySelector('.nwp-ml');
 function frac(e){var r=trk.getBoundingClientRect();return Math.max(0,Math.min(1,(e.clientX-r.left)/Math.max(1,r.width)))}
 trk.addEventListener('pointerdown',function(e){var s=src();if(!s)return;e.preventDefault();e.stopPropagation();drag=true;pid=e.pointerId;lastSrc=s;try{trk.setPointerCapture(e.pointerId)}catch(_){}dragF=frac(e);box.classList.add('drag');show(dragF*s.d,s.d)});
 trk.addEventListener('pointermove',function(e){if(!drag||e.pointerId!==pid)return;e.preventDefault();dragF=frac(e);show(dragF*lastSrc.d,lastSrc.d)});
 function end(e,commit){if(!drag||(e&&e.pointerId!==pid))return;drag=false;pid=null;box.classList.remove('drag');if(commit&&lastSrc)lastSrc.seek(dragF*lastSrc.d);setTimeout(tick,120)}
 trk.addEventListener('pointerup',function(e){end(e,true)});trk.addEventListener('pointercancel',function(e){end(e,true)});trk.addEventListener('lostpointercapture',function(e){end(e,true)});
 box.addEventListener('click',function(e){e.stopPropagation()});
 trk.addEventListener('keydown',function(e){var s=src();if(!s)return;var k=e.key==='ArrowRight'?5:e.key==='ArrowLeft'?-5:0;if(k){e.preventDefault();s.seek(Math.max(0,Math.min(s.d-1,s.t+k)));setTimeout(tick,150)}});
 return true}
function show(t,d){var f=d>0?Math.max(0,Math.min(1,t/d)):0;fill.style.width=(f*100)+'%';knob.style.left=(f*100)+'%';tE.textContent=fmt(t);tD.textContent=d>0?fmt(d):'0:00';trk.setAttribute('aria-valuenow',String(Math.round(f*100)));trk.setAttribute('aria-valuetext',fmt(t)+' of '+fmt(d));if(line)line.style.transform='scaleX('+f+')'}
function tick(){if(!root&&!build())return;if(!box||!box.isConnected){root=null;if(!build())return}
 var s=src();root.classList.toggle('has-seek',!!s);if(drag)return;if(!s){show(0,0);return}show(s.t,s.d)}
window.NWSeek={tick:tick};
setInterval(tick,250);tick();
})();
