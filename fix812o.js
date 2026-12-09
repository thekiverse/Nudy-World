/* fix812o (Ki 1:51 AM Oct 20 2026): "The turn button for the world is not on the bottom ... the fan [section] and the social media pack, all that need to be at the bottom. The fan [section] needs to be above both of those."
   On a slow phone ff.js could drop Fan Favorites under the world switcher. This keeps the bottom of every world page in one order:
   Fan Favorites (+ Underground Archive) -> Era pack -> Social pack (.wkit) -> world switcher (nav.pn) last. Moves only; nothing restyled.
   Writes only when the order is wrong, so it never fights fix788w (which keeps nav.pn right after .wkit). Revert = drop the fix812o tag. */
(function(){
 if(window.__f812o)return;window.__f812o=1;
 function go(){
  var as=document.querySelectorAll('article.world');
  for(var i=0;i<as.length;i++){var a=as[i],w=a.querySelector('.wrap');if(!w)continue;
   var k=null,n=null,c,j;
   for(c=w.firstElementChild;c;c=c.nextElementSibling){if(c.classList.contains('wkit'))k=c;else if(c.tagName==='NAV'&&c.classList.contains('pn'))n=c}
   if(!k)continue;
   var bp=w.querySelector(':scope > #bp-pack');if(bp&&(bp.compareDocumentPosition(k)&4)===0)bp=null;
   var stray=[];for(c=k.nextElementSibling;c;c=c.nextElementSibling){if(c!==n)stray.push(c)}
   var ff=a.querySelector('.ff-wrap');if(ff&&ff.parentElement!==w)ff=null;
   for(j=0;j<stray.length;j++){var s=stray[j];w.insertBefore(s,(s===ff&&bp)?bp:k)}
   if(ff&&bp&&(ff.compareDocumentPosition(bp)&4)===0)w.insertBefore(ff,bp);
   if(n&&n.nextElementSibling)w.appendChild(n);
  }
 }
 var q=0;function sch(){if(q)return;q=requestAnimationFrame(function(){q=0;go()})}
 var app=document.getElementById('app');if(app)new MutationObserver(sch).observe(app,{childList:true,subtree:true});
 window.addEventListener('hashchange',function(){setTimeout(go,60);setTimeout(go,700)});go();
})();
