/* NUDY WORLD game-over fit (gofit g2, Ki 8:37 AM Oct 20 2026: "Buttons cut off"; Ki 2:45 PM: "remove the slime era title and just leave the album cover"). The era title artwork is taken off every game-over card. If the card still does not fit the play area on a short phone screen, it gets the whole visible height above the TOP 10 bar, then tighter spacing, then the cover comes down only as much as needed, then scrolls. Cards that already fit are left as they are. Websites by Ki. */
(function(){if(window.NWGOFIT)return;window.NWGOFIT=1;
var BAR=56,MINCV=88,T=0,MO=null,MSG=null;
/* the era title artwork never shows on a game-over card (the CSS hides it too) */
function noTitle(c){var t=c&&c.querySelectorAll('img.cl-ttl');if(t)for(var i=0;i<t.length;i++)t[i].remove()}
function sab(){try{var d=document.createElement('div');d.style.cssText='position:fixed;bottom:0;height:env(safe-area-inset-bottom,0px);visibility:hidden;pointer-events:none';document.body.appendChild(d);var h=d.offsetHeight;d.remove();return h}catch(e){return 0}}
function vh(){var h=window.innerHeight;try{var v=window.visualViewport;if(v&&v.height&&v.height<h)h=Math.round(v.height+v.offsetTop)}catch(e){}return h}
function over(el){return xs(el)>0}
/* how far the card's real content runs past its box (the falling new-best confetti does not count) */
function xs(el){if(!el.classList.contains('cl-end'))return el.scrollHeight-el.clientHeight-1;var k=el.children,b=0;for(var i=0;i<k.length;i++){var e=k[i];if(e.classList.contains('cl-cf')||!e.offsetHeight)continue;b=Math.max(b,e.offsetTop+e.offsetHeight+(parseFloat(getComputedStyle(e).marginBottom)||0))}if(!b)return 0;var cs=getComputedStyle(el);return b+(parseFloat(cs.paddingBottom)||0)-(parseFloat(cs.borderTopWidth)||0)-el.clientHeight-1}
function cls(e,k,on){if(e&&e.classList.contains(k)!==!!on)e.classList.toggle(k,!!on)}
function clear(m){if(!m)return;cls(m,'nwgo-x',0);if(m.style.getPropertyValue('--nwgo-t'))m.style.removeProperty('--nwgo-t');if(m.style.getPropertyValue('--nwgo-b'))m.style.removeProperty('--nwgo-b');var c=m.querySelector('.cl-end');if(c){cls(c,'nwgo-t1',0);cls(c,'nwgo-cv',0);cls(c,'nwgo-sc',0);if(c.style.getPropertyValue('--nwgo-cv'))c.style.removeProperty('--nwgo-cv')}}
function barTop(H){var s=document.querySelector('.nwlb-sheet');if(s&&!s.classList.contains('open')){var r=s.getBoundingClientRect();if(r.height&&r.top<H)return Math.min(r.top,H-BAR)}return H-BAR-sab()}
function fitCl(){var m=document.querySelector('.cl-msg.on.cl-endm');if(MSG&&MSG!==m)clear(MSG);MSG=m;if(!m)return false;var c=m.querySelector('.cl-end');if(!c)return true;noTitle(c);
 if(!m.classList.contains('nwgo-x')){if(!over(c))return true}
 var st=m.parentNode,H=vh(),top=st&&st.getBoundingClientRect?Math.max(0,Math.round(st.getBoundingClientRect().top)):0,bt=Math.round(barTop(H));
 var tv=top+'px',bv=Math.max(0,window.innerHeight-bt)+'px';if(m.style.getPropertyValue('--nwgo-t')!==tv)m.style.setProperty('--nwgo-t',tv);if(m.style.getPropertyValue('--nwgo-b')!==bv)m.style.setProperty('--nwgo-b',bv);cls(m,'nwgo-x',1);
 if(over(c)&&!c.classList.contains('nwgo-t1'))cls(c,'nwgo-t1',1);
 if(over(c)){var cv=c.querySelector('.cl-cv');if(cv){var w=cv.offsetWidth||0,need=Math.ceil(xs(c))+3,nw=Math.max(MINCV,Math.floor(w-need));if(w&&nw<w-0.5){c.style.setProperty('--nwgo-cv',nw+'px');cls(c,'nwgo-cv',1)}}}
 cls(c,'nwgo-sc',over(c));
 return true}
function fitGj(){var st=document.getElementById('gstage'),ov=document.getElementById('gover');if(!st||(ov&&!ov.classList.contains('on')))return false;var ps=st.querySelectorAll('.gmsg,.nwlv-o'),any=false;
 for(var i=0;i<ps.length;i++){var p=ps[i];if(!p.querySelector('button'))continue;any=true;var s=document.querySelector('.nwlb-sheet'),b=0;
  if(s&&!s.classList.contains('open')){var r=s.getBoundingClientRect(),pr=p.getBoundingClientRect();b=Math.max(0,Math.round(pr.bottom-r.top))}
  var pv=b?(b+12)+'px':'';if(p.style.getPropertyValue('--nwgo-b')!==pv){if(pv)p.style.setProperty('--nwgo-b',pv);else p.style.removeProperty('--nwgo-b')}
  if(!p.classList.contains('nwgo-s')&&(over(p)||b))p.classList.add('nwgo-s')}
 return any}
function tick(){var a=fitCl(),b=fitGj();if(!a&&!b){clearInterval(T);T=0}}
function go(){tick();if(!T)T=setInterval(tick,300);[60,400,900,1600].forEach(function(d){setTimeout(tick,d)})}
addEventListener('nw:over',function(ev){try{noTitle(ev.detail&&ev.detail.el)}catch(e){}setTimeout(go,30)});
addEventListener('resize',function(){if(T)tick()});try{visualViewport.addEventListener('resize',function(){if(T)tick()})}catch(e){}
addEventListener('arcade:close',function(){clear(MSG);MSG=null});
/* the moment a card closes, it goes back to its normal place */
function watch(){var m=document.getElementById('cl-msg');if(!m||MO)return;try{MO=new MutationObserver(function(){if(!(m.classList.contains('on')&&m.classList.contains('cl-endm')))clear(m);else if(!T)go()});MO.observe(m,{attributes:true,attributeFilter:['class']})}catch(e){}}
setInterval(watch,1500);watch();
document.addEventListener('load',function(e){if(T&&e.target&&e.target.tagName==='IMG')tick()},true);
})();
