/* nw-reel (Ki 10:33 PM Oct 20 2026: "put the video of the new song coming out tomorrow … at the top, right above the flyer").
   Ki 12:34 PM Oct 21 2026: "replace the top video with this and let it play on the page" -> the reel is now Young Nudy's official
   "Broke Bitch" music video (YouTube _4h_qxgxpn8), embedded so it plays right here on the home page, directly above the Just Doin Me
   album flyer (#countdown). Like the reel it starts muted on its own; the sound button (or YouTube's own volume control) turns the sound on
   and pauses the site music the same way the site's video player does (window.NWSoundStop); nothing resumes on its own.
   Off screen it pauses (and goes back to muted if the sound was on). Websites by Ki. */
(()=>{
const ID='_4h_qxgxpn8',ORIGIN=/^https?:/.test(location.origin)?location.origin:'';
const SRC='https://www.youtube-nocookie.com/embed/'+ID+'?autoplay=1&mute=1&playsinline=1&rel=0&modestbranding=1&loop=1&playlist='+ID+'&enablejsapi=1'+(ORIGIN?'&origin='+encodeURIComponent(ORIGIN):'');
function build(){
  const s=document.createElement('section');s.className='nwreel nwreel-yt';s.id='nwreel';s.setAttribute('aria-label','Broke Bitch, official music video');
  s.innerHTML='<div class="nwreel-c"><div class="nwreel-f"><iframe title="Young Nudy - Broke Bitch (Official Music Video)" src="'+SRC+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen; clipboard-write; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" loading="eager"></iframe></div>'+
   '<div class="nwreel-bar"><div class="nwreel-t"><b>BROKE BITCH</b><small>OFFICIAL MUSIC VIDEO</small></div>'+
   '<button class="nwreel-snd" type="button" aria-pressed="false" aria-label="Tap for sound"><i>🔊</i><span>TAP FOR SOUND</span></button></div></div>';
  const f=s.querySelector('iframe'),b=s.querySelector('.nwreel-snd');
  let muted=true,state=-1,ready=false,user=false,fb=0;
  function cmd(fn,args){try{f.contentWindow&&f.contentWindow.postMessage(JSON.stringify({event:'command',func:fn,args:args||[],id:1,channel:'widget'}),'*')}catch(_){}}
  function listen(){try{f.contentWindow&&f.contentWindow.postMessage(JSON.stringify({event:'listening',id:1,channel:'widget'}),'*')}catch(_){}}
  function paint(){const on=!muted;b.setAttribute('aria-pressed',on?'true':'false');b.setAttribute('aria-label',on?'Mute':'Tap for sound');b.querySelector('i').textContent=on?'🔇':'🔊';b.querySelector('span').textContent=on?'MUTE':'TAP FOR SOUND'}
  f.addEventListener('load',()=>{listen();setTimeout(listen,600);setTimeout(listen,1800)});
  window.addEventListener('message',e=>{
    let h='';try{h=new URL(e.origin).hostname}catch(_){}
    if(e.source!==f.contentWindow||!/(^|\.)youtube(-nocookie)?\.com$/.test(h))return;
    let d=e.data;if(typeof d==='string'){try{d=JSON.parse(d)}catch(_){return}}if(!d)return;
    if(d.event==='onReady')ready=true;
    const i=d.info;if(!i||typeof i!=='object')return;ready=true;
    if(typeof i.muted==='boolean')muted=i.muted;if(typeof i.playerState==='number')state=i.playerState;
    if(!muted&&state===1){try{window.NWSoundStop&&window.NWSoundStop()}catch(_){};if(fb){clearTimeout(fb);fb=0}}
    paint()});
  b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();
    if(muted){user=true;try{window.NWSoundStop&&window.NWSoundStop()}catch(_){};cmd('unMute');cmd('setVolume',[100]);cmd('seekTo',[0,true]);cmd('playVideo');muted=false;paint();
      /* if the player could not take the sound from outside (some phones), reload it with sound so one tap on the video plays it */
      if(fb)clearTimeout(fb);fb=setTimeout(()=>{fb=0;if(!ready||state!==1){f.src=SRC.replace('&mute=1','');muted=false;paint()}},1600)}
    else{user=false;cmd('mute');muted=true;paint()}});
  if('IntersectionObserver' in window){new IntersectionObserver(es=>es.forEach(en=>{
    if(en.isIntersecting){if(state===2&&muted)cmd('playVideo')}
    else if(state===1){cmd('pauseVideo');if(!muted){cmd('mute');muted=true;user=false;paint()}}
  }),{threshold:.25}).observe(f)}
  return s;
}
function place(){
  const app=document.getElementById('app');if(!app)return;
  const cd=app.querySelector('#countdown');if(!cd||!cd.parentNode)return;
  const prev=cd.previousElementSibling;if(prev&&prev.classList&&prev.classList.contains('nwreel'))return;
  const old=app.querySelector('.nwreel');if(old)old.remove();
  cd.parentNode.insertBefore(build(),cd);
}
function start(){place();const app=document.getElementById('app');if(app&&'MutationObserver' in window){let q=0;new MutationObserver(()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;place()})}).observe(app,{childList:true,subtree:true})}window.addEventListener('hashchange',()=>setTimeout(place,0))}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
