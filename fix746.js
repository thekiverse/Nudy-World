/* fix746.js · Ki 7:45 PM Oct 19 2026: "nudy world at the top can drip too".
   The NUDY WORLD logo (intro + home hero) gets the same real drips as TAP TO ENTER / the world titles (fix716's .d716 component, its styles in fix716.css).
   The logo PIXELS are untouched (still img/nudy-world-logo.webp?v=17): the drips are an overlay layer hung from the logo's own slime drip tips,
   found offline from the image's alpha/green bottom edge — under the N and the D of NUDY, the W and the D of WORLD.
   The small NUDY WORLD wordmark in the top bar gets 3 tiny drips the same way. Revert = drop this tag + fix746.css. */
(function(){'use strict';
const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
/* tips in % of the 1200×851 logo: x, y(tip bottom), seconds, delay */
const TIPS=[[8.33,39.2,5.8,.9],[65.75,43.0,6.6,2.7],[4.17,82.2,6.2,4.4],[97.9,78.1,7.0,6.1]];
function drip(parent,left,top,dur,delay){const s=document.createElement('span');s.className='d716 t w746d';s.setAttribute('aria-hidden','true');
 s.style.left=left+'%';s.style.top=top+'%';s.style.animationDuration=dur+'s';s.style.animationDelay=delay+'s';s.innerHTML='<i></i><b></b>';parent.appendChild(s);return s}
const isLogo=im=>/nudy-world-logo\.webp/.test(im.currentSrc||im.src||'');
function layer(host,cls){const ov=document.createElement('span');ov.className='w746 '+cls;ov.setAttribute('aria-hidden','true');host.appendChild(ov);
 TIPS.forEach(t=>drip(ov,t[0],t[1]-1.8,t[2],t[3]));return ov}
function scale(ov,w){const sc=Math.max(.46,Math.min(1,w/1200*1.2));ov.style.setProperty('--s',sc.toFixed(3));$$('.w746d',ov).forEach(s=>s.style.setProperty('--s',sc.toFixed(3)))}
/* intro logo: the wrapper is already position:relative, so the layer rides its slam/zoom */
function intro(){const w=document.getElementById('ilogow');if(!w||w.querySelector('.w746'))return;const im=w.querySelector('img.ilogo');if(!im||!isLogo(im))return;
 const ov=layer(w,'w746i');ov._img=im}
/* home hero logo: a layer over the img, moving with its float */
function hero(){$$('header.hero img.logo').forEach(im=>{if(im.dataset.w746||!isLogo(im))return;im.dataset.w746=1;const h=im.parentElement;
 if(getComputedStyle(h).position==='static')h.style.position='relative';const ov=layer(h,'w746h');ov._img=im;place(ov)})}
/* top-bar wordmark (live text): 3 tiny drips under N, D, D */
function brand(){$$('.bar a.brand').forEach(a=>{if(a.querySelector('.w746b'))return;if(!/^\s*NUDY\s+WORLD\s*$/i.test(a.textContent||''))return;
 if(getComputedStyle(a).position==='static')a.style.position='relative';const ov=document.createElement('span');ov.className='w746 w746b';ov.setAttribute('aria-hidden','true');
 [[6,6.4,1.6],[33,7.4,4.2],[94,6.9,6.6]].forEach(t=>drip(ov,t[0],78,t[1],t[2]));a.appendChild(ov)})}
function place(ov){const im=ov._img;if(!im||!im.isConnected){ov.remove();return}
 if(!isLogo(im)){ov.style.display='none';return}ov.style.display='';
 if(ov.classList.contains('w746h')){ov.style.left=im.offsetLeft+'px';ov.style.top=im.offsetTop+'px';ov.style.width=im.offsetWidth+'px';ov.style.height=im.offsetHeight+'px';
  /* keep the layer on the logo's float, frame for frame */
  try{const a=im.getAnimations().find(x=>x.animationName==='float');const b=ov.getAnimations().find(x=>x.animationName==='float');if(a&&b&&a.currentTime!=null)b.currentTime=a.currentTime}catch(e){}}
 scale(ov,im.offsetWidth||im.getBoundingClientRect().width)}
function relayout(){$$('.w746i,.w746h').forEach(place)}
let q=0;function sched(){if(q)return;q=requestAnimationFrame(()=>{q=0;try{intro()}catch(e){}try{hero()}catch(e){}try{brand()}catch(e){}try{relayout()}catch(e){}})}
sched();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',sched);
new MutationObserver(m=>{for(const r of m)for(const n of r.addedNodes)if(n.nodeType===1&&!(n.classList&&(n.classList.contains('w746')||n.classList.contains('d716')))){sched();return}})
 .observe(document.body||document.documentElement,{childList:true,subtree:true});
addEventListener('hashchange',()=>setTimeout(sched,80));addEventListener('load',()=>setTimeout(sched,300));
let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(relayout,120)});setInterval(relayout,3000);
})();
