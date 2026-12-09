/* nw-player.js: Nudy World floating music player (Ki 4:38 AM Oct 20 2026: "Player controls").
   A small round button in the bottom-left corner; tap it and it opens into a pill with previous, play/pause, next, the song title and mute.
   Tap outside or the x to close it. Drives the site music in nw-extra.js through window.NWPlayer. Websites by Ki. */
(function(){'use strict';
var I={
 play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>',
 pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="5.5" width="4" height="13" rx="1" fill="currentColor"/><rect x="13.5" y="5.5" width="4" height="13" rx="1" fill="currentColor"/></svg>',
 prev:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="6" width="2.6" height="12" rx="1" fill="currentColor"/><path d="M19 6v12L9 12z" fill="currentColor"/></svg>',
 next:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="16.4" y="6" width="2.6" height="12" rx="1" fill="currentColor"/><path d="M5 6v12l10-6z" fill="currentColor"/></svg>',
 on:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.6 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
 off:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
 x:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
 eq:'<span class="nwp-eq" aria-hidden="true"><i></i><i></i><i></i></span>'
};
var root=document.createElement('div');root.className='nwp';root.hidden=true;
root.innerHTML='<button type="button" class="nwp-fab" aria-label="Music player" aria-expanded="false"></button>'+
 /* r1102 (Ki 2:38 PM Nov 2 2026: "like the radio at a bar"): always-on mini now-playing bar: play/pause + the song's name; tap the name for the full player */
 '<div class="nwp-mini" role="group" aria-label="Now playing"><button type="button" class="nwp-mp" aria-label="Play"></button><button type="button" class="nwp-mn" aria-label="Open music player" aria-expanded="false">'+I.eq+'<span class="nwp-mnt"></span></button></div>'+
 '<div class="nwp-bar" role="group" aria-label="Music player">'+
 '<button type="button" class="nwp-b nwp-prev" aria-label="Previous song">'+I.prev+'</button>'+
 '<button type="button" class="nwp-b nwp-play" aria-label="Play"></button>'+
 '<button type="button" class="nwp-b nwp-next" aria-label="Next song">'+I.next+'</button>'+
 '<div class="nwp-t"><span></span></div>'+
 '<button type="button" class="nwp-b nwp-mute" aria-label="Mute"></button>'+
 '<button type="button" class="nwp-b nwp-x" aria-label="Close player">'+I.x+'</button></div>';
document.body.appendChild(root);
var mPlay=root.querySelector('.nwp-mp'),mName=root.querySelector('.nwp-mn'),mT=root.querySelector('.nwp-mnt'),lastMP='',lastMT='';
var fab=root.querySelector('.nwp-fab'),bar=root.querySelector('.nwp-bar'),bPlay=root.querySelector('.nwp-play'),bMute=root.querySelector('.nwp-mute'),tBox=root.querySelector('.nwp-t'),tSpan=tBox.querySelector('span');
var open=false,lastTitle='',lastFab='',lastPlay='',lastMute='';
function clean(t){t=String(t||'').replace(/\s*[\(\[][^\)\]]*[\)\]]/g,'').replace(/\bofficial\b/ig,'').replace(/\b(music video|lyric video|visualizer)\b/ig,'').replace(/\s*[-|·]\s*$/,'').replace(/\s{2,}/g,' ').trim();return t||'NUDY RADIO'}
function P(){return window.NWPlayer}
function S(){var p=P();return p&&p.state?p.state():null}
function marquee(){tBox.classList.remove('run');tSpan.style.removeProperty('--d');var over=tSpan.scrollWidth-tBox.clientWidth;if(open&&over>4){tSpan.style.setProperty('--d',(-over-6)+'px');tSpan.style.animationDuration=Math.max(5,over/22+3)+'s';tBox.classList.add('run')}}
function paint(){var st=S();if(!st)return;
 var playing=!!(st.playing&&!st.stopped);
 root.hidden=false;/* r1102: the mini bar is always there (the intro and the open menu still hide it in CSS) */
 root.classList.toggle('is-open',open);root.classList.toggle('is-playing',playing);root.classList.toggle('is-muted',!!st.muted);
 fab.setAttribute('aria-expanded',open?'true':'false');
 var f=st.muted?'off':(playing?'eq':'play');if(f!==lastFab){lastFab=f;fab.innerHTML=I[f]}
 var pl=playing?'pause':'play';if(pl!==lastPlay){lastPlay=pl;bPlay.innerHTML=I[pl];bPlay.setAttribute('aria-label',playing?'Pause':'Play')}
 var m=st.muted?'off':'on';if(m!==lastMute){lastMute=m;bMute.innerHTML=I[m];bMute.setAttribute('aria-label',st.muted?'Sound on':'Mute')}
 mName.setAttribute('aria-expanded',open?'true':'false');
 var room=null;try{room=window.NWMusicNow&&NWMusicNow()}catch(_){room=null}/* a song playing in the NUDY RADIO room's own player */
 var mpl=room?(room.playing?'pause':'play'):pl;if(room)root.classList.toggle('is-playing',room.playing);
 if(mpl!==lastMP){lastMP=mpl;mPlay.innerHTML=I[mpl];mPlay.setAttribute('aria-label',mpl==='pause'?'Pause':'Play')}
 var mt=room?clean(room.title).toUpperCase():(st.want||playing?clean(P().title()).toUpperCase():'NUDY RADIO');if(mt!==lastMT){lastMT=mt;mT.textContent=mt;mName.setAttribute('title',mt)}
 var t=clean(P().title()).toUpperCase();if(t!==lastTitle){lastTitle=t;tSpan.textContent=t;tBox.setAttribute('title',t);if(open)setTimeout(marquee,30)}
}
window.NWPlayerPaint=paint;
function setOpen(v){open=!!v;paint();if(open)setTimeout(marquee,30);else tBox.classList.remove('run')}
function on(el,fn){el.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();fn();paint()})}
on(fab,function(){setOpen(true)});
on(mName,function(){setOpen(true)});
on(mPlay,function(){var room=null;try{room=window.NWMusicNow&&NWMusicNow()}catch(_){}if(room){room.toggle();setTimeout(paint,250);return}P()&&P().toggle()});
on(root.querySelector('.nwp-x'),function(){setOpen(false)});
on(bPlay,function(){P()&&P().toggle()});
on(bMute,function(){P()&&P().mute()});
on(root.querySelector('.nwp-prev'),function(){P()&&P().prev()});
on(root.querySelector('.nwp-next'),function(){P()&&P().next()});
/* tap anywhere outside the open pill closes it (the tap still does its own thing) */
document.addEventListener('pointerdown',function(e){if(open&&!(e.target.closest&&e.target.closest('.nwp')))setOpen(false)},true);
addEventListener('keydown',function(e){if(open&&e.key==='Escape')setOpen(false)});
addEventListener('resize',function(){if(open)marquee()});
setInterval(paint,1000);paint();
})();
