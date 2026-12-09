/* nw-volume.js (Ki 11:58 AM Nov 4 2026: "a volume button on the player so you can turn the volume up and down").
A volume row in the open music player, right under the seek slider (nw-seek.js): a speaker button (tap = mute / sound on) and a volume slider (44px touch area).
The level is remembered on the phone (localStorage nwVol) and scales every volume the site music asks for (the radio's fades and setVolume(100) calls included),
on the site radio (NWPlayer.state().S) and on a song playing in the NUDY RADIO room (NWMusicNow().yt).
iPhone/iPad: Safari ignores volume set by a web page (only mute works), so there it shows the speaker (mute) plus one small line: use your phone's volume buttons. Websites by Ki. */
(function(){'use strict';if(window.NWVolume)return;
var KEY='nwVol',UA=navigator.userAgent||'';
var IOS=/iP(hone|od|ad)/.test(UA)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
var lvl=100;if(!IOS){try{var sv=localStorage.getItem(KEY);if(sv!==null&&sv!==''&&!isNaN(+sv))lvl=Math.max(0,Math.min(100,Math.round(+sv)))}catch(_){}}
var I={on:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.6 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
 low:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
 off:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'};
function room(){try{return window.NWMusicNow&&NWMusicNow()}catch(_){return null}}
function radio(){try{var p=window.NWPlayer,st=p&&p.state&&p.state();return st||null}catch(_){return null}}
function wrap(p){if(!p||typeof p.setVolume!=='function'||p.__nwVolRaw)return;var raw=p.setVolume,req=100;
 try{var g=p.getVolume&&p.getVolume();if(typeof g==='number'&&g>=0)req=g}catch(_){}
 p.__nwVolRaw=function(v){try{return raw.call(p,v)}catch(_){}};p.__nwReq=req;
 p.setVolume=function(v){v=Math.max(0,Math.min(100,+v||0));p.__nwReq=v;return p.__nwVolRaw(IOS?v:Math.round(v*lvl/100))};
 apply(p)}
function apply(p){if(IOS||!p||!p.__nwVolRaw)return;p.__nwVolRaw(Math.round((p.__nwReq==null?100:p.__nwReq)*lvl/100))}
function players(){var a=[],st=radio(),r=room();if(st&&st.S)a.push(st.S);if(r&&r.yt)a.push(r.yt);return a}
function muted(){var r=room();if(r&&r.yt){try{return !!r.yt.isMuted()}catch(_){return false}}var st=radio();return !!(st&&st.muted)}
function setMute(want){var r=room();if(r&&r.yt){try{if(want)r.yt.mute();else r.yt.unMute()}catch(_){}return}
 var st=radio();if(st&&!!st.muted!==!!want){try{window.NWPlayer.mute()}catch(_){}}}
function setLevel(v,save){lvl=Math.max(0,Math.min(100,Math.round(v)));players().forEach(function(p){wrap(p);apply(p)});if(save){try{localStorage.setItem(KEY,String(lvl))}catch(_){}}paint()}
var root=null,box,btn,trk,fill,knob,pct,drag=false,pid=null,lastIcon='';
function build(){root=document.querySelector('.nwp');if(!root)return false;box=root.querySelector('.nwp-vol');if(box)return true;
 box=document.createElement('div');box.className='nwp-vol'+(IOS?' is-ios':'');box.setAttribute('role','group');box.setAttribute('aria-label','Volume');
 box.innerHTML='<button type="button" class="nwp-vb" aria-label="Mute"></button>'+(IOS?'<span class="nwp-vn">Use your phone\'s volume buttons</span>':
  '<div class="nwp-vt" role="slider" tabindex="0" aria-label="Volume" aria-valuemin="0" aria-valuemax="100" aria-valuenow="100"><div class="nwp-vr"><div class="nwp-vf"></div></div><div class="nwp-vk"></div></div><span class="nwp-vp">100</span>');
 place();btn=box.querySelector('.nwp-vb');trk=box.querySelector('.nwp-vt');fill=box.querySelector('.nwp-vf');knob=box.querySelector('.nwp-vk');pct=box.querySelector('.nwp-vp');
 box.addEventListener('click',function(e){e.stopPropagation()});
 btn.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();
  if(muted())setMute(false);else if(!IOS&&lvl===0){setLevel(60,true);setMute(false)}else setMute(true);setTimeout(paint,60);window.NWPlayerPaint&&setTimeout(NWPlayerPaint,80)});
 if(trk){function frac(e){var r=trk.getBoundingClientRect();return Math.max(0,Math.min(1,(e.clientX-r.left)/Math.max(1,r.width)))}
  trk.addEventListener('pointerdown',function(e){e.preventDefault();e.stopPropagation();drag=true;pid=e.pointerId;try{trk.setPointerCapture(e.pointerId)}catch(_){}box.classList.add('drag');setLevel(frac(e)*100,false)});
  trk.addEventListener('pointermove',function(e){if(!drag||e.pointerId!==pid)return;e.preventDefault();setLevel(frac(e)*100,false)});
  function end(e){if(!drag||(e&&e.pointerId!==pid))return;drag=false;pid=null;box.classList.remove('drag');setLevel(lvl,true);if(lvl>0&&muted())setMute(false);setTimeout(paint,60);window.NWPlayerPaint&&setTimeout(NWPlayerPaint,80)}
  trk.addEventListener('pointerup',end);trk.addEventListener('pointercancel',end);trk.addEventListener('lostpointercapture',end);
  trk.addEventListener('keydown',function(e){var k=(e.key==='ArrowRight'||e.key==='ArrowUp')?10:(e.key==='ArrowLeft'||e.key==='ArrowDown')?-10:0;if(k){e.preventDefault();setLevel(lvl+k,true);if(lvl>0&&muted())setMute(false)}})}
 return true}
function place(){var seek=root.querySelector('.nwp-seek'),bar=root.querySelector('.nwp-bar');
 if(seek){if(seek.nextSibling!==box)root.insertBefore(box,seek.nextSibling)}else if(bar&&box.nextSibling!==bar)root.insertBefore(box,bar)}
function paint(){if(!box)return;var m=muted(),ic=(m||(!IOS&&lvl===0))?'off':(IOS||lvl>=50?'on':'low');
 if(ic!==lastIcon){lastIcon=ic;btn.innerHTML=I[ic]}btn.setAttribute('aria-label',m?'Sound on':'Mute');btn.setAttribute('aria-pressed',m?'true':'false');box.classList.toggle('is-muted',m);
 if(trk){var f=(m?0:lvl)/100;fill.style.width=(f*100)+'%';knob.style.left=(lvl)+'%';pct.textContent=m?'MUTE':String(lvl);trk.setAttribute('aria-valuenow',String(lvl));trk.setAttribute('aria-valuetext',m?'muted':lvl+' percent')}}
function tick(){if(!root||!box||!box.isConnected){root=null;box=null;if(!build())return}place();players().forEach(wrap);if(!drag)paint()}
window.NWVolume={level:function(){return lvl},set:function(v){setLevel(v,true)},ios:IOS,tick:tick};
setInterval(tick,300);tick();
})();
