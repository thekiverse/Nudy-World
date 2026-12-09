/* fix765d.js · Ki Oct 19 2026 ~8:50 PM: drips must NEVER show on top of photos or text — they sit BEHIND letters, buttons and pictures.
   fix761 drips live in .k761 (position:absolute; z-index:0). For every drip column this finds the content below its heading that the fall
   crosses (following siblings up the heading's ancestor chain) and lifts it into a later paint layer: position:relative on STATIC elements
   only (never touches absolute/fixed/sticky), plus a z-index only where the heading's own stacking level needs it. A box that can't be lifted
   safely (it would re-anchor absolutely-positioned children or shift on screen) is split into its children; anything still uncovered gets
   that one drip's fall shortened to end in the gap above it. Drip look/colour/timing untouched. Revert = drop the two fix765d tags. */
(function(){
 if(window.__d765)return;window.__d765=1;
 var GAP=6;
 function zOf(el){var z=getComputedStyle(el).zIndex;return z==='auto'?null:(parseInt(z,10)||0)}
 function isCtx(el){var c=getComputedStyle(el);return (c.position!=='static'&&c.zIndex!=='auto')||c.transform!=='none'||c.filter!=='none'||parseFloat(c.opacity)<1||c.isolation==='isolate'||/transform|opacity|filter/.test(c.willChange)||c.contain.indexOf('paint')>=0||c.position==='fixed'||c.position==='sticky'}
 /* the z level the drip layer's branch carries inside ancestor a's stacking context */
 function levelUnder(L,a){var z=0,n=L;while(n&&n!==a){if(n!==L&&isCtx(n)){var v=zOf(n);z=v==null?0:v}n=n.parentElement}return z}
 function hit(r,c){return r.width>0&&r.height>0&&r.left<c.x1&&r.right>c.x0&&r.top<c.y1&&r.bottom>c.y0}
 function blocks(e){/* does this element itself paint something (image/text/background/border)? */
  if(/^(IMG|VIDEO|CANVAS|SVG|PICTURE|IFRAME|BUTTON|INPUT|SELECT|TEXTAREA)$/i.test(e.tagName))return true;
  var c=getComputedStyle(e);if(c.visibility==='hidden'||parseFloat(c.opacity)===0)return false;
  if(c.backgroundImage!=='none'||(c.backgroundColor!=='rgba(0, 0, 0, 0)'&&c.backgroundColor!=='transparent'))return true;
  if(parseFloat(c.borderTopWidth)>0&&c.borderTopStyle!=='none')return true;
  for(var k=e.firstChild;k;k=k.nextSibling)if(k.nodeType===3&&/\S/.test(k.textContent))return true;return false}
 function hasLooseAbs(e){/* absolutely-positioned descendants currently anchored OUTSIDE e would re-anchor if e became relative */
  var q=e.querySelectorAll('*');if(q.length>400)return true;
  for(var i=0;i<q.length;i++){var c=getComputedStyle(q[i]);if(c.position==='absolute'){var op=q[i].offsetParent;if(op&&!e.contains(op))return true}}return false}
 /* returns true when e now paints above the drip layer (or doesn't need to) */
 function lift(e,need,depth){
  var c=getComputedStyle(e),pos=c.position;
  if(c.display==='none'||c.display==='contents')return pos!=='static'||!blocks(e)?true:false;
  var z=zOf(e);
  if(pos!=='static'){/* already positioned & later in tree order: above when its z is high enough */
   if((z==null?0:z)>=need)return true;
   if(pos==='relative'&&e.dataset.d765!=='z'){e.style.zIndex=need;e.dataset.d765='z';return true}
   return false;
  }
  if(depth<6&&!hasLooseAbs(e)){
   var r0=e.getBoundingClientRect();e.style.position='relative';
   var r1=e.getBoundingClientRect();
   if(Math.abs(r0.top-r1.top)>.5||Math.abs(r0.left-r1.left)>.5){e.style.position=''}else{
    e.dataset.d765='p';if(need>0){e.style.zIndex=need;e.dataset.d765='z'}return true}
  }
  return false;
 }
 function fixCol(L,s,tgt){
  var sr=s.getBoundingClientRect(),sc=parseFloat(s.style.getPropertyValue('--s'))||1;
  if(s.dataset.f0==null)s.dataset.f0=s.style.getPropertyValue('--f');
  var n=parseFloat(s.style.getPropertyValue('--n'))||20,f=parseFloat(s.dataset.f0)||100;
  var tb=tgt.getBoundingClientRect();
  var col={x0:sr.left-7*sc,x1:sr.left+7*sc,y0:Math.max(sr.top,tb.bottom)+1,y1:sr.top+(n+f+22)*sc};
  if(col.y1<=col.y0)return;
  var stopY=Infinity;
  function visit(e,need,depth){
   if(e===L||e.contains(L)||L.contains(e)||tgt.contains(e)||e.contains(tgt))return;
   var r=e.getBoundingClientRect();if(!hit(r,col)){/* overflowing children (rare) are ignored */return}
   if(lift(e,need,depth))return;
   /* couldn't lift this box: try its children; if it paints itself, the drip must end above it */
   var any=false;for(var k=e.firstElementChild;k;k=k.nextElementSibling){visit(k,need,depth+1)}
   if(blocks(e)||[].some.call(e.childNodes,function(t){return t.nodeType===3&&/\S/.test(t.textContent)})){
    var top=r.top;if(top<col.y0)top=col.y0;if(top<stopY)stopY=top}
  }
  for(var a=tgt;a&&a!==document.body;a=a.parentElement){
   var par=a.parentElement;if(!par)break;
   /* an overlay/fixed/sticky box (intro screen, header) is its own world: never lift what sits underneath it */
   if(a!==tgt){var ac=getComputedStyle(a);if(ac.position==='fixed'||ac.position==='sticky'||(ac.position!=='static'&&zOf(a)>0))break}
   var need=levelUnder(L,par);if(need>5)break;
   for(var sib=a.nextElementSibling;sib;sib=sib.nextElementSibling){if(sib===L)continue;visit(sib,need,0)}
   var pr=par.getBoundingClientRect();if(pr.bottom>=col.y1+2&&par!==tgt.parentElement)break;
  }
  if(stopY<Infinity){var nf=Math.max(12,Math.floor((stopY-GAP-sr.top)/sc-n-22));if(nf<f){s.style.setProperty('--f',nf);s.dataset.short=nf}}
  else if(s.style.getPropertyValue('--f')!==s.dataset.f0){s.style.setProperty('--f',s.dataset.f0);delete s.dataset.short}
 }
 var last=0;
 function run(){
  var now=Date.now();if(now-last<900){later(950-(now-last));return}last=now;
  var Ls=document.querySelectorAll('.k761');
  for(var i=0;i<Ls.length;i++){var L=Ls[i],tgt=L.nextElementSibling;if(!tgt||!L.firstChild||!L.offsetWidth&&!L.getClientRects().length)continue;
   var ss=L.children;for(var j=0;j<ss.length;j++){try{fixCol(L,ss[j],tgt)}catch(e){}}}
 }
 var tm=0;function later(ms){clearTimeout(tm);tm=setTimeout(run,ms||450)}
 function start(){
  later(600);
  /* fix761 rewrites a layer's drips on resize/place: re-check after any change to a layer or the page */
  /* only real layout changes count (a re-placed drip layer, new sections/images) — ticking counters/text don't wake this */
  new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var m=ms[i],t=m.target;
    if(t.classList&&t.classList.contains('k761')){later(450);return}
    for(var j=0;j<m.addedNodes.length;j++){var a=m.addedNodes[j];if(a.nodeType===1&&(a.tagName==='IMG'||a.firstElementChild)&&!(a.classList&&a.classList.contains('k761'))){later(600);return}}}
  }).observe(document.body,{childList:true,subtree:true});
  window.addEventListener('resize',function(){later(700)});
  window.addEventListener('hashchange',function(){later(900);setTimeout(run,2500)});
  window.addEventListener('load',function(){later(900);setTimeout(run,4500)});
  document.addEventListener('load',function(e){if(e.target&&e.target.tagName==='IMG')later(500)},true);
  setTimeout(run,2000);setTimeout(run,5000);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
