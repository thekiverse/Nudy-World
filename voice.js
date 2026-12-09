window.VOICE={"title": "In His Words", "headHTML": "<h2 class=\"sec\">In His <span class=\"g\">Words</span></h2><p class=\"lead\">Nudy, straight up.</p>", "secClass": "itw-sec", "kicker": "EA Monster said it · real quotes", "accent": "#7dff3a", "accent2": "#d6ff8a", "ink": "#fff", "card": "rgba(125,255,58,.07)", "after": "#arcade|#countdown", "quotes": [{"q": "I really don't be chasing no attention and shit like that. I just let it come how it come.", "c": "The FADER interview, June 2019", "s": "https://www.thefader.com/2019/06/27/young-nudy-slimerre-kid-cudi-pissy-pamper-atlanta-interview", "sn": "The FADER", "v": "text found on the page"}, {"q": "I'm just on some full blown just rap shit. Staying busy, keep doing music shit.", "c": "The FADER, June 2019", "s": "https://www.thefader.com/2019/06/27/young-nudy-slimerre-kid-cudi-pissy-pamper-atlanta-interview", "sn": "The FADER", "v": "text found on the page"}, {"q": "Hackers man, them bitches on fire. For real, man. Don't hack me.", "c": "On his music leaking, The FADER, June 2019", "s": "https://www.thefader.com/2019/06/27/young-nudy-slimerre-kid-cudi-pissy-pamper-atlanta-interview", "sn": "The FADER", "v": "text found on the page"}, {"q": "I just be humble as hell type shit.", "c": "On finally making it, The FADER, June 2019", "s": "https://www.thefader.com/2019/06/27/young-nudy-slimerre-kid-cudi-pissy-pamper-atlanta-interview", "sn": "The FADER", "v": "text found on the page"}, {"q": "In my head I know that my career gonna go long.", "c": "The FADER, June 2019", "s": "https://www.thefader.com/2019/06/27/young-nudy-slimerre-kid-cudi-pissy-pamper-atlanta-interview", "sn": "The FADER", "v": "text found on the page"}], "says": ["SLIMEBALL 🐍", "EA MONSTER", "ZONE 6", "NUDY LAND", "LET IT COME HOW IT COME"], "clip": {"id": "LxgvFL56B8s", "title": "Young Nudy & Pi'erre Bourne Rate Paris, Cybertrucks, and Hot Honey", "channel": "Pitchfork"}, "clipLabel": "Hear it from Nudy", "searching": "Digging through the slime vault…", "welcomeBack": "Welcome back to Nudy Land, ", "joining": "SLIDING IN…", "joined": "YOU A SLIMEBALL NOW 🐍", "loading": "Loading, let it come how it come…", "over": ["Slimed out. Run it back.", "EA Monster don’t fold. Again.", "Zone 6 ain’t easy. Slide back in."], "best": "NEW BEST, SLIMEBALL 🐍", "again": "SLIDE BACK IN", "slimed": "Slimed out!"};
/* IN THEIR WORDS: real, sourced quotes + an official clip, injected on the home page. Websites by Ki. */
(function(){
'use strict';
var V=window.VOICE;if(!V||!V.quotes||!V.quotes.length)return;
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var A=V.accent||'#ff5fae',B=V.accent2||'#ffd27a',INK=V.ink||'#fff',CARD=V.card||'rgba(255,255,255,.06)';
var css='.itw{--itwA:'+A+';--itwB:'+B+';--itwI:'+INK+';--itwC:'+CARD+'}'+
'.itw .itw-card{position:relative;overflow:hidden;border-radius:22px;padding:30px 22px 18px;background:var(--itwC);border:1px solid color-mix(in srgb,var(--itwB) 38%,transparent);box-shadow:0 18px 50px rgba(0,0,0,.28);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);min-height:210px;touch-action:pan-y}'+
'.itw .itw-card:before{content:"\\201C";position:absolute;top:-28px;left:10px;font:700 140px/1 Georgia,"Times New Roman",serif;color:var(--itwA);opacity:.28;pointer-events:none}'+
'.itw .itw-kick{font:600 11px/1.2 system-ui,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:var(--itwB);margin:0 0 12px;opacity:.95}'+
'.itw .itw-q{font-size:clamp(22px,6.2vw,30px);line-height:1.22;font-weight:700;color:var(--itwI);margin:0 0 14px;transition:opacity .35s ease,transform .35s ease;overflow-wrap:anywhere}'+
'.itw .itw-q.out{opacity:0;transform:translateY(8px)}'+
'.itw .itw-src{font:500 13px/1.45 system-ui,sans-serif;color:var(--itwI);opacity:.78;margin:0;overflow-wrap:anywhere}'+
'.itw .itw-src a{color:var(--itwB);text-decoration:underline;text-underline-offset:3px}'+
'.itw .itw-nav{display:flex;align-items:center;gap:10px;margin-top:16px}'+
'.itw .itw-nav button{all:unset;cursor:pointer;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;border:1px solid color-mix(in srgb,var(--itwB) 50%,transparent);color:var(--itwI);font:700 18px/1 system-ui;flex:none}'+
'.itw .itw-nav button:focus-visible{outline:2px solid var(--itwB);outline-offset:2px}'+
'.itw .itw-dots{display:flex;flex-wrap:wrap;gap:6px;flex:1;justify-content:center}'+
'.itw .itw-dots i{width:7px;height:7px;border-radius:50%;background:var(--itwI);opacity:.25;transition:all .3s}'+
'.itw .itw-dots i.on{opacity:1;background:var(--itwA);width:20px;border-radius:6px}'+
'.itw .itw-says{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 0}'+
'.itw .itw-says span{font:700 12px/1 system-ui,sans-serif;letter-spacing:.06em;padding:9px 12px;border-radius:999px;border:1px solid color-mix(in srgb,var(--itwA) 55%,transparent);color:var(--itwI);background:color-mix(in srgb,var(--itwA) 14%,transparent)}'+
'.itw .itw-clip{margin-top:16px;border-radius:20px;overflow:hidden;background:var(--itwC);border:1px solid color-mix(in srgb,var(--itwB) 30%,transparent)}'+
'.itw .itw-clip .itw-v{position:relative;aspect-ratio:16/9;background:#000 center/cover no-repeat;cursor:pointer;display:block;width:100%;border:0;padding:0}'+
'.itw .itw-clip .itw-v:after{content:"\\25B6";position:absolute;left:50%;top:50%;width:62px;height:62px;margin:-31px 0 0 -31px;border-radius:50%;display:grid;place-items:center;font:700 22px/62px system-ui;text-align:center;color:#fff;background:color-mix(in srgb,var(--itwA) 85%,#000);box-shadow:0 8px 30px rgba(0,0,0,.45)}'+
'.itw .itw-clip iframe{display:block;width:100%;aspect-ratio:16/9;border:0}'+
'.itw .itw-clip .itw-ct{padding:12px 16px 14px;font:500 13px/1.4 system-ui,sans-serif;color:var(--itwI)}'+
'.itw .itw-clip .itw-ct b{display:block;font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:var(--itwB);margin-bottom:4px}'+
'.itw .itw-clip .itw-ct small{opacity:.7}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var idx=Math.floor(Date.now()/864e5)%V.quotes.length,timer=null;
function qHTML(i){var q=V.quotes[(i%V.quotes.length+V.quotes.length)%V.quotes.length];
 return '<p class="itw-q">\u201C'+esc(q.q)+'\u201D</p><p class="itw-src">'+esc(q.c)+(q.s?' \u00B7 <a href="'+esc(q.s)+'" target="_blank" rel="noopener">'+esc(q.sn||'Source')+' \u2197</a>':'')+'</p>'}
function dots(i){var n=V.quotes.length,k=(i%n+n)%n,o='';for(var j=0;j<n;j++)o+='<i class="'+(j===k?'on':'')+'"></i>';return o}
function build(){
 var s=document.createElement('section');s.className=(V.secClass||'sec')+' itw';s.setAttribute('aria-label',V.title||'In their words');
 var clip='';
 if(V.clip&&V.clip.id){clip='<div class="itw-clip"><button type="button" class="itw-v" aria-label="Play: '+esc(V.clip.title)+'" style="background-image:url(https://i.ytimg.com/vi/'+esc(V.clip.id)+'/hqdefault.jpg)"></button><div class="itw-ct"><b>'+esc(V.clipLabel||'Hear it from them')+'</b>'+esc(V.clip.title)+'<br><small>'+esc(V.clip.channel)+'</small></div></div>'}
 var says=(V.says&&V.says.length)?'<div class="itw-says" aria-label="Signature lines">'+V.says.map(function(x){return '<span>'+esc(x)+'</span>'}).join('')+'</div>':'';
 s.innerHTML=(V.headHTML||'<div class="sec-h"><h2>'+(V.titleHTML||esc(V.title||'In Their Words'))+'</h2></div>')+
 '<div class="itw-card" role="region" aria-roledescription="carousel"><p class="itw-kick">'+esc(V.kicker||'Real quotes \u00B7 sourced')+'</p><div class="itw-box" aria-live="polite">'+qHTML(idx)+'</div>'+
 '<div class="itw-nav"><button type="button" class="itw-p" aria-label="Previous quote">\u2039</button><div class="itw-dots">'+dots(idx)+'</div><button type="button" class="itw-n" aria-label="Next quote">\u203A</button></div>'+says+'</div>'+clip;
 var box=s.querySelector('.itw-box'),dt=s.querySelector('.itw-dots');
 function go(d){idx+=d;var q=box.querySelector('.itw-q');if(q)q.classList.add('out');setTimeout(function(){box.innerHTML=qHTML(idx);dt.innerHTML=dots(idx)},220)}
 function auto(){clearInterval(timer);timer=setInterval(function(){if(!s.isConnected){clearInterval(timer);return}if(!document.hidden)go(1)},7000)}
 s.querySelector('.itw-p').onclick=function(){go(-1);auto()};s.querySelector('.itw-n').onclick=function(){go(1);auto()};
 var card=s.querySelector('.itw-card'),x0=null;card.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
 card.addEventListener('touchend',function(e){if(x0==null)return;var dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>45){go(dx<0?1:-1);auto()}},{passive:true});
 var v=s.querySelector('.itw-v');if(v){var im=new Image();im.onerror=function(){v.style.backgroundImage='linear-gradient(135deg,'+A+','+B+')'};im.src='https://i.ytimg.com/vi/'+V.clip.id+'/hqdefault.jpg';
  v.onclick=function(){try{window.dispatchEvent(new CustomEvent('itw-clip-play'))}catch(e){}
   var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(V.clip.id)+'?autoplay=1&playsinline=1&rel=0'+(V.clip.start?'&start='+(V.clip.start|0):'');f.title=V.clip.title;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.setAttribute('allowfullscreen','');v.replaceWith(f)}}
 auto();return s}
function isHome(){var h=location.hash.replace(/^#\/?/,'').split('?')[0];return h===''||h==='home'}
function mount(){if(!isHome())return;var app=document.querySelector(V.mount||'#app');if(!app||app.querySelector('.itw'))return;
 var anchor=null,sel=(V.after||'').split('|');for(var i=0;i<sel.length&&!anchor;i++){if(sel[i])anchor=app.querySelector(sel[i])}
 var s=build();
 if(anchor)anchor.insertAdjacentElement(V.where||'afterend',s);else{var w=app.querySelector(V.wrap||'.wrap')||app;w.insertBefore(s,w.firstChild)}}
var pend=0;function sched(){if(pend)return;pend=setTimeout(function(){pend=0;mount()},60)}
window.addEventListener('hashchange',sched);
var app0=document.querySelector(V.mount||'#app');if(app0&&window.MutationObserver)new MutationObserver(sched).observe(app0,{childList:true});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',sched);else sched();
window.ITW={mount:mount,next:function(){idx++}};
})();
