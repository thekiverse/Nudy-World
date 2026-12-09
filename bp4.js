/* bp4.js · NUDY WORLD bp4 (Ki, Oct 19 2026, 12:10–12:26 AM). Loaded last. Revert = drop this tag + bp4.css.
   1) Key-track chips: every chip plays (YouTube id or iTunes preview from NW4.ch, else the site's search), started inside the tap; the "isn't on his YouTube" toast is gone.
   2) Round icon (iHeartRadio artist photo) leads the world-icons row under the logo.
   3) Pull-quotes: centred, balanced, never one word alone on the last line.
   4) NUDY RADIO header rebuilt as a station sign (ON AIR light, ZONE 6 FM dial, EQ bars, now-playing marquee); TV room + arcade headers get the same bar. */
(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const app=$('#app');if(!app)return;
const X=window.NW4||{ch:{}};const CH=X.ch||{};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- 0) never the "isn't on his YouTube" toast ---------- */
(function(){const o=window.NWtoast;if(typeof o!=='function'||o._bp4)return;const w=function(t){if(/on his YouTube/i.test(String(t)))return;return o.apply(this,arguments)};w._bp4=1;window.NWtoast=w})();

/* ---------- 1) key-track chips ---------- */
let AU=null,auKey=null;
function stopAU(){if(AU){try{AU.pause()}catch(e){}AU=null;auKey=null;$$('.ktrk.bp4-au').forEach(b=>b.classList.remove('bp4-au','on'))}}
function mark(){try{window.NWmarkTrack&&NWmarkTrack()}catch(e){}}
function playYT(id,t,k){stopAU();if(window.NWPlayTrack){NWPlayTrack(id,t,k);mark();return true}window.NWVid?NWVid(id,t):window.open('https://music.youtube.com/watch?v='+id,'_blank','noopener');return true}
function playAU(url,t,k,b){try{window.NWSoundStop&&NWSoundStop()}catch(e){}
 if(AU&&auKey===k){stopAU();return}stopAU();AU=new Audio(url);AU.preload='auto';auKey=k;const p=AU.play();if(p&&p.catch)p.catch(()=>{});
 $$('.ktrk.on').forEach(x=>x.classList.remove('on'));b.classList.add('on','bp4-au');AU.addEventListener('ended',stopAU);
 try{window.NWtoast&&NWtoast('\u25b6 '+t+' \u00b7 30-sec preview')}catch(e){}}
function fallback(b,slug,t,k){b.classList.add('wait');const q='Young Nudy '+t.replace(/\(.*?\)/g,'').trim();
 fetch('/api/yt?q='+encodeURIComponent(q)).then(r=>r.json()).then(d=>{b.classList.remove('wait');const its=d.items||[];const n=s=>String(s).toLowerCase().replace(/young\s*nudy\s*[-–:]?\s*/,'').replace(/\(.*?\)|\[.*?\]/g,'').replace(/[^a-z0-9]/g,'');const nt=n(t);
  const it=its.find(x=>n(x.title).includes(nt))||its[0];if(it){CH[k]={y:it.id};playYT(it.id,t,k)}else{window.open('https://music.youtube.com/search?q='+encodeURIComponent(q),'_blank','noopener')}}).catch(()=>{b.classList.remove('wait');window.open('https://music.youtube.com/search?q='+encodeURIComponent(q),'_blank','noopener')})}
/* local-id lookup (Ki, Oct 29 2026, 2:06 AM): check the verified video already on file in NW.eras
   (YouTube Music IDs, each one embed-tested) BEFORE any live /api/yt guess -- this is the actual
   click handler that wins (capture phase + stopImmediatePropagation), so the fix has to live here,
   not just in app.js's own trackFetch. */
function localId(slug,t){
 try{
  const e=(window.NW&&window.NW.eras||[]).find(x=>x.slug===slug);if(!e)return null;
  const nrm=s=>String(s).toLowerCase().replace(/young\s*nudy\s*[-–:]?\s*/,'').replace(/\((feat|ft)[^)]*\)|\[[^\]]*\]|\b(feat|ft)\..*$/g,'').replace(/\(.*?\)/g,'').replace(/[^a-z0-9]/g,'');
  const n=nrm(t);if(!n)return null;const v=(e.videos||[]).find(v=>nrm(v.title).startsWith(n));
  return v?v.id:null;
 }catch(_e){return null}
}
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('.ktrk');if(!b)return;
 const slug=b.dataset.era,t=b.dataset.track;if(!slug||!t)return;const k=slug+'|'+t;
 let have=null;try{have=window.NWtrack&&NWtrack.get(slug,t)}catch(e){}
 const m=CH[k];ev.stopImmediatePropagation();ev.preventDefault();
 if(m&&m.y)return void playYT(m.y,t,k);
 if(have)return void playYT(have,t,k);
 const loc=localId(slug,t);if(loc)return void playYT(loc,t,k);
 if(m&&m.a)return void playAU(m.a,t,k,b);
 fallback(b,slug,t,k)},true);

/* ---------- 2) round icon in the world-icons row ---------- */
function icon(){const row=$('#nw3-emb');if(!row||$('.emb-me',row))return;
 row.insertAdjacentHTML('afterbegin','<a href="#gallery" class="emb-me" aria-label="Young Nudy, see the gallery"><img src="img/p/nudy-icon.webp?v=1" alt="Young Nudy" width="256" height="256" decoding="async"><small>NUDY</small></a>')}

/* ---------- 3) pull-quotes: no lonely last word ---------- */
function quotes(){$$('#app blockquote p, #app .snk-q p, #app .bp-q p, #app .itw-q, #app .q-text').forEach(p=>{if(p.dataset.nb)return;p.dataset.nb=1;
 const w=p.lastChild;if(w&&w.nodeType===3){w.textContent=w.textContent.replace(/\s+(\S+\s*)$/,'\u00a0$1')}})}

/* ---------- 4) NUDY RADIO station sign ---------- */
function radio(){const h=$('#app header.mban');if(!h||h.dataset.bp4)return;h.dataset.bp4=1;h.classList.add('rad');
 const bars='<i></i>'.repeat(18);
 h.innerHTML=`<div class="rad-box" aria-label="Nudy Radio">
  <div class="rad-top"><span class="rad-onair" aria-hidden="true"><i></i>ON AIR</span><span class="rad-freq rad-pde"><img src="img/pdew/pde-logo.webp" alt="PDE · Paradise East Records" width="560" height="517" decoding="async"></span></div>
  <div class="rad-body"><span class="rad-spk" aria-hidden="true"></span>
   <div class="rad-mid"><img class="rad-mon" src="img/ea-mon-body.webp" alt="" width="270" height="300" decoding="async"><h1>NUDY <em>RADIO</em></h1>
    <div class="rad-dial" aria-hidden="true"><span>88</span><span>92</span><span>96</span><span>100</span><span>104</span><span>108</span><i class="rad-ndl"></i></div></div>
   <span class="rad-spk" aria-hidden="true"></span></div>
  <div class="rad-eq" aria-hidden="true">${bars}</div>
  <div class="rad-np"><span class="rad-npk">NOW PLAYING</span><div class="rad-mq"><b id="rad-t">Tap any song below</b></div></div>
 </div><p class="rad-sub">The Slimeball music room</p>`;
 tick()}
let lastT='';
function tick(){const h=$('#app header.rad');if(!h)return;const n=$('#now');let t=n?n.textContent.replace(/^\s*(Up first|Now playing|Playing)\s*/i,'').trim():'';
 const on=!!(window.NWSound&&NWSound.playing)||!!(AU&&!AU.paused)||!!$('#screen iframe');h.classList.toggle('on',on);
 if(t&&t!==lastT){lastT=t;const b=$('#rad-t');if(b){b.textContent=t;const mq=b.parentElement;mq.classList.toggle('run',b.scrollWidth>mq.clientWidth-4)}}}
setInterval(tick,1000);

/* ---------- 4b) room headers: TV + arcade ---------- */
function rooms(){const tv=$('#app .tv-h');if(tv&&!tv.dataset.bp4){tv.dataset.bp4=1;tv.classList.add('bp4-tvh');
  tv.insertAdjacentHTML('afterbegin','<span class="tvh-ant" aria-hidden="true"><i></i><i></i></span>');
  const t=$('.nw3-t',tv);if(t)t.insertAdjacentHTML('afterend','<span class="tvh-led" aria-hidden="true"><i></i>CH 6 \u00b7 LIVE</span>')}
 /* arcade marquee removed (Ki 2:22 AM Oct 19: "Horrible change back"): the arcade title is the plain cut lettering again, as before bp4 */}

function run(){icon();quotes();radio();rooms()}
new MutationObserver(run).observe(app,{childList:true,subtree:false});run();
addEventListener('hashchange',()=>setTimeout(run,60));
})();

/* ---------- arcade count from the tiles (13 now) ---------- */
(function(){const words=['Zero','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen','Twenty'];
 function cnt(){const a=document.querySelector('#arcade');if(!a)return;const n=a.querySelectorAll('.arcade .gtile').length;const p=a.querySelector('p.lead');if(!p||!n)return;const w=words[n]||String(n);
  const t=p.textContent.replace(/^\s*(\w+|\d+)\s+games/i,w+' games');if(t!==p.textContent)p.textContent=t}
 new MutationObserver(()=>setTimeout(cnt,30)).observe(document.getElementById('app'),{childList:true,subtree:true});setTimeout(cnt,300);setTimeout(cnt,1500)})();

/* JDM bandana fade: toggle once past the hero */
(function(){let on=false;const f=()=>{const d=!!document.querySelector('#app .world.tex-bandana')&&scrollY>520;if(d!==on){on=d;document.documentElement.classList.toggle('bp4-deep',d)}};addEventListener('scroll',f,{passive:true});addEventListener('hashchange',()=>setTimeout(f,80));setInterval(f,1500)})();
