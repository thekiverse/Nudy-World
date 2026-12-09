/* fix633.js · Ki voice note 6:33 PM Oct 19 2026 (scoped; revert = drop this tag + fix633.css)
   1) TV room: PLAY NOW (and the poster) opens the movie itself on frameXTV (framextv.xyz/movie|tv/<TMDB id>, the site Ki gave) in a new tab;
      a small plain "Trailer" link sits under it and plays the trailer in the on-page overlay.
   2) Radio: EQ bars + speaker cones are still when nothing plays and move only while a song is playing. Song previews (<audio>) are read
      live through a WebAudio analyser; YouTube songs (cross-origin, no audio access) pulse only while the player reports PLAYING.
   3) Slime transition: about half the drips, shorter, same glossy deep green. */
(function(){'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* ---------- 1) TV: play the movie, trailer as a small link ---------- */
const TV=(window.NW3&&NW3.tv)||[],BS={},BY={};TV.forEach(f=>{BS[f.s]=f;BY[f.yt+'|'+f.t]=f;if(!BY[f.yt])BY[f.yt]=f});
const W=f=>'https://framextv.xyz/'+(f.k==='tv'?'tv':'movie')+'/'+f.id;
const PL='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>';
function toA(btn,f,label){const a=document.createElement('a');a.className=btn.className+' f633-go';a.href=W(f);a.target='_blank';a.rel='noopener';a.setAttribute('aria-label',label);a.innerHTML=btn.innerHTML;btn.replaceWith(a);return a}
function trLink(f){return `<button type="button" class="f633-tr" data-tvyt="${esc(f.yt)}" data-t="${esc(f.t)}">${f.clip?'Clip':'Trailer'}</button>`}
function tv(){const app=$('#app');if(!app||!$('.tv2set',app)&&!$('.tv2row',app))return;
 const sub=$('.tv2-h .nw3-sub',app);if(sub&&!sub.dataset.f633){sub.dataset.f633=1;sub.innerHTML=sub.innerHTML.replace(/Tap any poster to watch the trailer\./,'Tap any poster or PLAY NOW to watch the movie. The trailer link is under each one.')}
 $$('li.tv2c',app).forEach(li=>{if(li.dataset.f633)return;const f=BS[li.id.replace(/^tv-/,'')],b=$('button.tv2p',li);if(!f||!b||!f.id)return;li.dataset.f633=1;
  toA(b,f,'Watch '+f.t+' now');const y=$('.tv2y',li)||$('h3',li);if(y)y.insertAdjacentHTML('afterend',trLink(f))});
 const scr=$('#tv2scr',app);if(scr){const b=$('button.tv2fp',scr);if(b){const f=BY[b.dataset.tvyt+'|'+b.dataset.t]||BY[b.dataset.tvyt];if(f&&f.id){toA(b,f,'Watch '+f.t+' now');
  const a=$('.tv2a',scr)||$('.tv2tx',scr);if(a&&!$('.f633-acts',scr))a.insertAdjacentHTML('afterbegin',`<div class="f633-acts"><a class="f633-play" href="${W(f)}" target="_blank" rel="noopener">${PL}<span>PLAY NOW</span></a>${trLink(f)}</div>`)}}}}
/* ---------- 2) Radio: motion only while music plays ---------- */
const R={ctx:null,an:null,buf:null,cur:null,yt:new Map(),lv:new Float32Array(18),raf:0,last:0};
function ac(){if(R.ctx)return R.ctx;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;R.ctx=new AC();R.an=R.ctx.createAnalyser();R.an.fftSize=512;R.an.smoothingTimeConstant=.5;R.an.minDecibels=-85;R.an.maxDecibels=-8;R.an.connect(R.ctx.destination);R.buf=new Uint8Array(R.an.frequencyBinCount);return R.ctx}
const MP=HTMLMediaElement.prototype,op=MP.play;
MP.play=function(){try{hook(this)}catch(e){}return op.apply(this,arguments)};
function hook(el){if(!(el instanceof HTMLAudioElement))return;const src=el.src||'';if(!/^https:\/\/audio-ssl\.itunes\.apple\.com\//.test(src)&&!(src.startsWith(location.origin)&&/\.(m4a|mp3|aac|ogg)(\?|$)/.test(src)))return;
 const c=ac();if(!c)return;if(c.state==='suspended')c.resume().catch(()=>{});
 if(!el._n633){if(!src.startsWith(location.origin)&&el.crossOrigin!=='anonymous'){el.crossOrigin='anonymous';el.src=src}el._n633=c.createMediaElementSource(el);el._n633.connect(R.an)}
 R.cur=el;['playing','pause','ended'].forEach(ev=>{if(!el['_e'+ev]){el['_e'+ev]=1;el.addEventListener(ev,wake)}});wake()}
/* YouTube embeds in the music screen: ask them for their player state (state 1 = playing) */
function ytArm(fr){if(fr._y633)return;fr._y633=1;let s=fr.getAttribute('src')||'';if(!/youtube(-nocookie)?\.com\/embed\//.test(s))return;
 if(!/[?&]enablejsapi=1/.test(s)){s+=(s.includes('?')?'&':'?')+'enablejsapi=1&origin='+encodeURIComponent(location.origin);fr.setAttribute('src',s)}
 const st={state:-1,t:0,at:0};R.yt.set(fr,st);const hi=()=>{try{fr.contentWindow.postMessage(JSON.stringify({event:'listening',id:'f633',channel:'widget'}),'*')}catch(e){}};
 fr.addEventListener('load',()=>{hi();setTimeout(hi,600);setTimeout(hi,2000)})}
addEventListener('message',e=>{if(!/youtube(-nocookie)?\.com$/.test((e.origin||'').replace(/^https?:\/\//,'').split(':')[0]))return;let d=e.data;try{if(typeof d==='string')d=JSON.parse(d)}catch(_){return}if(!d||typeof d!=='object')return;
 for(const[fr,st]of R.yt)if(fr.contentWindow===e.source){const i=d.info||{};if(d.event==='onStateChange'&&typeof d.info==='number')st.state=d.info;if(typeof i.playerState==='number')st.state=i.playerState;if(typeof i.currentTime==='number'){st.t=i.currentTime;st.at=performance.now()}wake();break}});
function ytNow(){/* returns playback seconds of a playing YouTube song, or -1 */
 try{const S=window.NWSound;if(S&&S.playing&&!S.stopped&&!S.muted&&S.S&&S.S.getCurrentTime)return S.S.getCurrentTime()}catch(e){}
 for(const[fr,st]of R.yt){if(!fr.isConnected){R.yt.delete(fr);continue}if(st.state===1)return st.t+(performance.now()-st.at)/1000}return -1}
function auOn(){const a=R.cur;return !!(a&&a.isConnected!==undefined&&!a.paused&&!a.ended&&a.currentTime>0&&R.an)}
function hsh(n){n=Math.sin(n*127.1)*43758.5453;return n-Math.floor(n)}
function frame(){R.raf=0;const h=$('#app header.rad');if(!h)return;const bars=$$('.rad-eq i',h),n=bars.length||18;if(R.lv.length!==n)R.lv=new Float32Array(n);
 let tgt=new Float32Array(n),bass=0,on=false;
 if(auOn()){on=true;R.an.getByteFrequencyData(R.buf);const N=R.buf.length,sr=(R.ctx&&R.ctx.sampleRate)||44100,hz=sr/2/N;if(!R.avg||R.avg.length!==n+1){R.avg=new Float32Array(n+1).fill(.5);R.pk=new Float32Array(n+1).fill(.6)}
  /* each bar follows its own band relative to that band's recent level, so kicks, snares and hats read as movement instead of a pinned wall */
  for(let i=0;i<=n;i++){let v;if(i<n){const f0=40*Math.pow(16000/40,i/n),f1=40*Math.pow(16000/40,(i+1)/n);let a=Math.floor(f0/hz),b=Math.max(a+1,Math.ceil(f1/hz)),m=0,c=0;for(let k=a;k<b&&k<N;k++){m+=R.buf[k];c++}v=c?m/c/255:0}
   else{let m=0;for(let k=1;k<6;k++)m=Math.max(m,R.buf[k]);v=m/255}
   R.avg[i]+=(v-R.avg[i])*.04;R.pk[i]=Math.max(R.pk[i]+(R.avg[i]-R.pk[i])*.01,v);const lv=Math.max(0,Math.min(1,.38+.62*(v-R.avg[i])/Math.max(.035,R.pk[i]-R.avg[i])));
   if(i<n)tgt[i]=v<.02?0:Math.pow(lv,1.25)*(.55+.45*Math.min(1,v*1.4));else bass=Math.max(0,(lv-.4)/.6)}}
 else{const t=ytNow();if(t>=0){on=true;/* no audio access across origins: a trap-tempo pulse (kick on the beat, hats on 8ths), only while it plays */
  const bps=140/60,ph=(t*bps)%1,k=Math.exp(-ph*7),hh=Math.exp(-((t*bps*2)%1)*11),sn=(Math.floor(t*bps)%2===1)?Math.exp(-ph*9):0,step=Math.floor(t*bps*4);
  for(let i=0;i<n;i++){const x=i/(n-1),r=hsh(step*31+i*7.3);tgt[i]=Math.min(1,.12+k*(1-x)*.85+sn*Math.exp(-Math.pow((x-.45)/.18,2))*.7+hh*x*.55+r*.22)}bass=k}}
 for(let i=0;i<n;i++){const c=R.lv[i],g=on?tgt[i]:0;R.lv[i]=g>c?c+(g-c)*.6:c+(g-c)*.18;bars[i].style.height=(14+R.lv[i]*86).toFixed(1)+'%'}
 h.style.setProperty('--b633',on?bass.toFixed(3):'0');h.classList.toggle('p633',on);
 const live=on||R.lv.some(v=>v>.01);if(live)R.raf=requestAnimationFrame(frame);else bars.forEach(b=>b.style.height='')}
function wake(){if(!R.raf)R.raf=requestAnimationFrame(frame)}
setInterval(()=>{const h=$('#app header.rad');if(!h)return;$$('#screen iframe').forEach(ytArm);if(auOn()||ytNow()>=0)wake();else if(h.classList.contains('p633'))wake()},400);
/* ---------- 3) calmer slime pour: half the drips, shorter (repaints after fix543's painter) ---------- */
const IM=new Image();IM.src='img/slime-real.webp';const SP={O:[0,0,147,128],R:[149,0,147,79],D:[298,0,167,139],W:[722,0,86,151]};
function cap(k){const[sx,sy,w,h]=SP[k],c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(IM,sx,sy,w,h,0,0,w,h);
 x.globalCompositeOperation='destination-in';const g=x.createLinearGradient(0,0,0,h*.3);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'#000');x.fillStyle=g;x.fillRect(0,0,w,h);
 const gs=x.createLinearGradient(0,0,w,0);gs.addColorStop(0,'rgba(0,0,0,0)');gs.addColorStop(.1,'#000');gs.addColorStop(.9,'#000');gs.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gs;x.fillRect(0,0,w,h);return c}
let SC=null,SK='';
function pour(cv){const W=innerWidth,H=innerHeight,d=Math.min(devicePixelRatio||1,2),s=Math.max(1,Math.min(1.45,W/300)),top=Math.round(26*s),Bt=top+H+Math.round(20*s),k=W+'x'+H+'x'+cv.width+'x'+cv.height;
 if(SK!==k||!SC){SK=k;SC=document.createElement('canvas');SC.width=cv.width;SC.height=cv.height;const x=SC.getContext('2d');x.scale(d,d);
  const f0=top+10*s,f1=Bt-20*s,lg=x.createLinearGradient(0,f0,0,f1);lg.addColorStop(0,'rgba(10,66,2,0)');lg.addColorStop(.05,'#0c4a03');lg.addColorStop(.55,'#06380a');lg.addColorStop(.96,'#145c02');lg.addColorStop(1,'rgba(20,92,2,0)');
  x.save();x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=18;x.shadowOffsetY=8;x.fillStyle=lg;x.fillRect(0,f0,W,f1-f0);x.restore();
  for(const[cx,wd,a]of[[.28,.22,.10],[.72,.14,.07]]){const g=x.createLinearGradient(W*(cx-wd/2),0,W*(cx+wd/2),0);g.addColorStop(0,'rgba(190,255,140,0)');g.addColorStop(.5,'rgba(190,255,140,'+a+')');g.addColorStop(1,'rgba(190,255,140,0)');x.fillStyle=g;x.fillRect(0,f0,W,f1-f0)}
  if(IM.complete&&IM.naturalWidth){const S2=s*1.3,HS=.66,seq=['D','R','O','W','R','D'];let X=W*.06,i=0;
   while(X<W-20){const kk=seq[i++%seq.length],[, ,w,h]=SP[kk],c=cap(kk),dw=w*S2,dh=h*S2*HS,flip=i%2===0;x.save();x.translate(X+(flip?dw:0),Bt-54*s);if(flip)x.scale(-1,1);x.drawImage(c,0,0,dw,dh);x.restore();X+=dw*1.55+60*s*hsh(i)}}}
 const x=cv.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv.width,cv.height);x.drawImage(SC,0,0)}
window.NW633pour=pour;
new MutationObserver(ms=>{let t=false;for(const m of ms)for(const n of m.addedNodes){if(n.nodeName==='CANVAS'&&n.classList&&n.classList.contains('g-slime'))try{pour(n)}catch(e){}else if(n.nodeType===1)t=true}if(t)sched()}).observe(document.body||document.documentElement,{childList:true,subtree:true});

/* ---------- Ki 6:39 PM: cards + titles ---------- */
const TIPS=[[3,87,0],[16.2,77,1.3],[21.5,78,2.4],[42.6,93,.6],[51.6,85,3.1],[76.8,71,1.8],[87.8,95,.2],[96.4,82,2.8]];/* drip tips of the ARCADE lettering, % of the image */
function gloss(im){const h=im.parentElement;if(!h||h.querySelector('.g543-gl'))return;if(getComputedStyle(h).position==='static')h.style.position='relative';const i=document.createElement('i');i.className='g543-gl';i.setAttribute('aria-hidden','true');const u='url("'+(im.currentSrc||im.getAttribute('src')).replace(/"/g,'%22')+'")';i.style.webkitMaskImage=u;i.style.maskImage=u;h.appendChild(i)}
function f639(){const app=$('#app');if(!app)return;
 /* 1) EA Monster titles: the expensive glossy slime */
 $$('img[src*="ea-monster-title"]',app).forEach(im=>{if(im.dataset.f639)return;im.dataset.f639=1;im.classList.add('f639-eat');im.classList.remove('lz');if(!/ea-monster-title-gloss/.test(im.getAttribute('src')||''))im.src='img/t/ea-monster-title-gloss.webp?v=1';});
 $$('h1,h2,h3,h4,b,strong,span,p,a',app).forEach(e=>{if(e.dataset.f639g||e.children.length>2)return;const t=(e.textContent||'').trim();if(!/^EA MONSTER\b/i.test(t)||t.length>40)return;e.dataset.f639g=1;
  const c=getComputedStyle(e).color.match(/\d+/g);if(c&&+c[1]>140&&+c[0]<190&&+c[2]<140)e.classList.add('nw-gloss-t')});
 /* 3) Paradise card title in the cover's own sky blue */
 const pt=$('.wcard[href="#/world/paradise"] img.t-title',app);if(pt&&!pt.dataset.f639){pt.dataset.f639=1;pt.src='img/t/paradise-title-blue.webp?v=1';pt.classList.remove('lz')}
 /* 4) ANYWAYS: the label takes the same height as its neighbours' labels, so the card is the same size as every other card */
 const an=$('.wcard[href="#/world/anyways"]',app);if(an){const nb=$('.wcard[href="#/world/slimerre"] .lbl',app)||$('.wcard:not([href="#/world/anyways"]) .lbl',app),l=$('.lbl',an);if(nb&&l){const hh=nb.offsetHeight;if(hh&&l.style.height!==hh+'px')l.style.height=hh+'px'}}
 /* 5) HIS (white) TIMELINE (glossy slime), set like the Then & Now captions */
 const tl=$('#timeline h2.tl-h',app);if(tl&&!tl.dataset.f639&&/HIS\s+TIMELINE/i.test(tl.textContent)){tl.dataset.f639=1;tl.innerHTML='<span class="f639-his">HIS</span> <span class="f639-tl">TIMELINE</span>'}
 /* 6) ARCADE title: real slime drips that actually drip */
 const ar=$('#arcade h2.hart img.t-arcade',app);if(ar&&!ar.parentElement.classList.contains('f639-arc')){const w=document.createElement('span');w.className='f639-arc';ar.parentNode.insertBefore(w,ar);w.appendChild(ar);
  TIPS.forEach(([x,y,d],k)=>{const s=document.createElement('i');s.className='f639-drop';s.setAttribute('aria-hidden','true');s.style.cssText=`left:${x}%;top:${y-2}%;animation-delay:${d}s;animation-duration:${(3.2+(k%3)*.7).toFixed(1)}s`;w.appendChild(s)})}}

/* ---------- Ki 6:56 PM: one title system site-wide: centered, Anton caps, white words + the last word in the glossy slime (like HIS TIMELINE / Then & Now) ---------- */
function f656(){const app=$('#app');if(!app)return;
 $$('h2.sec,#join-blk h2,h2.nwm-h,h2.kit-h',app).forEach(h=>{if(h.dataset.f656||h.querySelector('img,svg')||h.classList.contains('tl-h'))return;if(h.closest('.tvx,.nws,#gover'))return;
  const t=(h.textContent||'').replace(/\s+/g,' ').trim();if(!t||t.length>40||h.children.length>1)return;h.dataset.f656=1;const w=t.toUpperCase().split(' '),last=w.pop();
  h.classList.remove('nw-gloss-t');h.classList.add('f656-h');h.innerHTML=(w.length?`<span class="f639-his">${esc(w.join(' '))}</span> `:'')+`<span class="f639-tl">${esc(last)}</span>`})}
let q=0;function sched(){if(q)return;q=requestAnimationFrame(()=>{q=0;try{tv()}catch(e){}try{f639()}catch(e){}try{f656()}catch(e){}})}
sched();addEventListener('hashchange',()=>setTimeout(sched,60));addEventListener('resize',()=>{const l=document.querySelector('.wcard[href="#/world/anyways"] .lbl');if(l)l.style.height='';sched()});addEventListener('load',()=>setTimeout(sched,300));
})();
