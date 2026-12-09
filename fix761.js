/* fix761.js · Ki 8:28–8:33 PM Oct 19 2026: real drips (neck + teardrop, pinch, long fall) from BEHIND the tip of each letter of every big
   green word/button; old round drips hidden by fix761.css. No animation loop: CSS keyframes only, play-state toggled by IntersectionObserver.
   Also: THE ARCADE heading in the exact OFFICIAL MERCH lettering (THE GALLERY keeps its art; colour + drips only, Ki 8:35). Revert = drop the two fix761 tags. */
(function(){
 if(window.__k761)return;window.__k761=1;
 var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('on',e.isIntersecting)})},{rootMargin:'60px 0px'}):null;
 var items=[];
 var CENTER='OCGSUQTIJVYW0123456789';
 function rnd(i){var x=Math.sin(i*99.13+7.7)*43758.5;return x-Math.floor(x)}
 /* ---- headings: THE ARCADE / THE GALLERY in the merch lettering ---- */
 function heads(){
  [['img.t-arcade','THE','ARCADE'],['img.t-gallery','THE','GALLERY']].forEach(function(a){
   document.querySelectorAll(a[0]).forEach(function(img){
    var h=img.closest('h2');if(!h||h.dataset.a761)return;h.dataset.a761=1;
    img.style.display='none';var arc=img.closest('.f639-arc');if(arc)arc.style.display='none';
    h.className='nwm-h f656-h a761';h.setAttribute('data-f656','1');
    var s1=document.createElement('span');s1.className='f639-his';s1.textContent=a[1];
    var s2=document.createElement('span');s2.className='f639-tl';s2.textContent=a[2];
    h.appendChild(s1);h.appendChild(document.createTextNode(' '));h.appendChild(s2);
   });
  });
 }
 /* ---- tip finders: return [{x,y}] in viewport px + scale ---- */
 function textTips(el,n){
  var t=el.firstChild;if(!t||t.nodeType!==3)return null;
  var str=t.textContent,idx=[],L=[];
  for(var i=0;i<str.length;i++)if(/\S/.test(str[i]))L.push(i);
  if(L.length<2)return null;
  var pr=document.createElement('span');pr.style.cssText='display:inline-block;width:0;height:0;vertical-align:baseline';
  el.appendChild(pr);var base=pr.getBoundingClientRect().top;el.removeChild(pr);
  var r=document.createRange(),out=[];
  for(var k=0;k<n;k++){
   var li=L[Math.min(L.length-1,Math.floor((k+.5)*L.length/n))];
   r.setStart(t,li);r.setEnd(t,li+1);var b=r.getBoundingClientRect();if(!b.width)continue;
   var ch=str[li].toUpperCase(),x=CENTER.indexOf(ch)>=0?b.left+b.width*.5:(ch==='A'||ch==='X'||ch==='K'||ch==='M'||ch==='N'||ch==='H'||ch==='R'||ch==='W'?b.left+b.width*.2:b.left+b.width*.24);
   out.push({x:x,y:base});
  }
  return out;
 }
 var profCache={};
 /* art titles carry baked static blob drips under the letters: clip them off at the letter baseline (cut) and drip from the stems */
 function imgTips(img,n,noCut){
  if(!img.complete||!img.naturalWidth||!img.offsetWidth)return null;
  var key=img.currentSrc||img.src,p=profCache[key];
  if(!p){try{var W=120,H=Math.max(30,Math.round(120*img.naturalHeight/img.naturalWidth)),c=document.createElement('canvas');c.width=W;c.height=H;
    var g=c.getContext('2d');g.drawImage(img,0,0,W,H);var d=g.getImageData(0,0,W,H).data,b=[],cov=[],mx=0;
    for(var y=0;y<H;y++){var k=0;for(var x=0;x<W;x++)if(d[(y*W+x)*4+3]>170)k++;cov.push(k);if(k>mx)mx=k}
    var cut=H-1;for(y=H-1;y>=0;y--){if(cov[y]>mx*.82){cut=y;break}}
    for(x=0;x<W;x++){var bot=-1;for(y=H-1;y>=0;y--){if(d[(y*W+x)*4+3]>170){bot=y;break}}b.push(bot)}
    p={W:W,H:H,b:b,cut:cut};profCache[key]=p}catch(e){return null}}
  var R=img.getBoundingClientRect(),W2=p.W,H2=p.H,cols=[];
  if(noCut){
   var b=p.b,c2=[];for(var i=2;i<W2-2;i++){if(b[i]<0)continue;if(b[i]>=b[i-1]&&b[i]>=b[i+1]&&b[i]>=b[i-2]&&b[i]>=b[i+2])c2.push(i)}
   c2.sort(function(a,z){return b[z]-b[a]});
   for(var j=0;j<c2.length&&cols.length<n;j++){var ok=true;for(var q=0;q<cols.length;q++)if(Math.abs(cols[q]-c2[j])<W2*.16)ok=false;if(ok)cols.push(c2[j])}
   return cols.map(function(i){return {x:R.left+(i+.5)/W2*R.width,y:R.top+(b[i]+1)/H2*R.height}});
  }
  var cutF=(p.cut+1)/H2;img.style.clipPath=img.style.webkitClipPath='inset(0 0 '+((1-cutF)*100).toFixed(1)+'% 0)';
  var runs=[],s=-1;for(var x2=0;x2<=W2;x2++){var on=x2<W2&&p.b[x2]>=p.cut-1;if(on&&s<0)s=x2;if(!on&&s>=0){if(x2-s>=2)runs.push((s+x2-1)/2);s=-1}}
  if(!runs.length)return null;
  for(var k2=0;k2<n&&k2<runs.length;k2++)cols.push(runs[Math.min(runs.length-1,Math.floor((k2+.5)*runs.length/n))]);
  return cols.map(function(i){return {x:R.left+(i+.5)/W2*R.width,y:R.top+cutF*R.height}});
 }
 function boxTips(el,n){var R=el.getBoundingClientRect();if(!R.width)return null;var f=[.24,.5,.76];if(n===2)f=[.3,.7];
  return f.map(function(v){return {x:R.left+R.width*v,y:R.bottom}})}
 /* ---- build ---- */
 function add(el,kind,n,s,light,noCut){
  if(el.dataset.k761)return;var par=el.parentElement;if(!par)return;el.dataset.k761=1;
  if(getComputedStyle(par).position==='static')par.style.position='relative';
  var cs=getComputedStyle(el);if(cs.position==='static')el.classList.add('t761');if(cs.zIndex==='auto')el.style.zIndex='1';
  var L=document.createElement('span');L.className='k761'+(light?' l761':'');L.setAttribute('aria-hidden','true');
  par.insertBefore(L,el);var it={el:el,L:L,kind:kind,n:n,s:s,i:items.length,noCut:!!noCut};items.push(it);place(it);
  if(io)io.observe(L);else L.classList.add('on');
  if(ro)ro.observe(el);
  if(kind==='img'&&!el.complete)el.addEventListener('load',function(){place(it)},{once:true});
 }
 function place(it){
  var el=it.el;if(!el.isConnected||!it.L.isConnected)return;
  var tips=it.kind==='text'?textTips(el,it.n):it.kind==='img'?imgTips(el,it.n,it.noCut):boxTips(el,it.n);
  if(!tips||!tips.length){it.L.innerHTML='';return}
  var pr=it.L.offsetParent?it.L.offsetParent.getBoundingClientRect():it.el.parentElement.getBoundingClientRect();
  var op=it.L.offsetParent||it.el.parentElement;
  var R=el.getBoundingClientRect(),s=typeof it.s==='function'?it.s(R,el):it.s;
  var wide=window.innerWidth>=700,fall0=wide?130:85,fallR=wide?110:75,inset=(it.kind==='box'?9:4)*s;
  var ox=pr.left+op.clientLeft,oy=pr.top+op.clientTop;
  it.L.style.cssText='left:'+(R.left-ox)+'px;top:'+(R.top-oy)+'px;width:'+R.width+'px;height:'+(R.height+fall0+fallR)+'px';
  var h='';
  tips.forEach(function(t,k){var r1=rnd(it.i*7+k),r2=rnd(it.i*13+k*3+1);
   var dur=(5+r1*2).toFixed(2),del=(-(r2*7)).toFixed(2),neck=Math.round(16+r1*16),fall=Math.round((fall0+r2*fallR)/s);
   h+='<s style="left:'+(t.x-R.left).toFixed(1)+'px;top:'+(t.y-R.top-inset).toFixed(1)+'px;--s:'+s.toFixed(3)+';--n:'+neck+';--f:'+fall+';animation-duration:'+dur+'s;animation-delay:'+del+'s"><i></i><b></b></s>';
  });
  it.L.innerHTML=h;
  /* a floating/bobbing target (home logo float): the layer rides the same keyframes so drips stay glued to the letter tips */
  var a=getComputedStyle(el);if(a.animationName&&a.animationName!=='none'&&it.kind!=='text'){var LS=it.L.style;LS.animationName=a.animationName;LS.animationDuration=a.animationDuration;LS.animationTimingFunction=a.animationTimingFunction;LS.animationDelay=a.animationDelay;LS.animationIterationCount=a.animationIterationCount;LS.animationDirection=a.animationDirection}
 }
 var ro=('ResizeObserver' in window)?new ResizeObserver(function(es){es.forEach(function(e){for(var j=0;j<items.length;j++)if(items[j].el===e.target){place(items[j]);break}})}):null;
 function fs(R,el){return Math.max(.55,Math.min(1.25,parseFloat(getComputedStyle(el).fontSize)/40))}
 function scan(){
  heads();if(RM)return;
  var lg=document.querySelector('#ilogow img.ilogo');if(lg)add(lg,'img',4,function(R){return Math.max(.6,Math.min(1.1,R.width/420))},false,true);
  document.querySelectorAll('h1 img.logo').forEach(function(e){add(e,'img',4,function(R){return Math.max(.6,Math.min(1.1,R.width/420))},false,true)});
  var tap=document.getElementById('itap');if(tap)add(tap,'box',3,.85);
  document.querySelectorAll('h2 .f639-tl').forEach(function(e){if(!e.offsetWidth)return;add(e,'text',e.offsetWidth<110?2:3,fs)});
  document.querySelectorAll('#app h2 img.tart-img:not(.t-title)').forEach(function(e){if(e.style.display==='none')return;add(e,'img',3,function(R){return Math.max(.55,Math.min(1.1,R.height/62))})});
  document.querySelectorAll('img.f639-eat').forEach(function(e){add(e,'img',3,function(R){return Math.max(.5,Math.min(1,R.height/70))},true)});
  /* elements found while hidden (0 width) get placed once visible */
  items.forEach(function(it){if(!it.L.firstChild)place(it)});
 }
 var tm=0;function later(){clearTimeout(tm);tm=setTimeout(scan,250)}
 function replaceAll(){items.forEach(place)}
 var rt=0;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(replaceAll,200)});
 window.addEventListener('hashchange',later);
 function start(){scan();new MutationObserver(later).observe(document.body,{childList:true,subtree:true});
  setTimeout(replaceAll,1200);setTimeout(replaceAll,3500);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(replaceAll)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
 window.addEventListener('load',function(){setTimeout(replaceAll,300)});
 document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#itap'))setTimeout(replaceAll,900)},true);
})();
