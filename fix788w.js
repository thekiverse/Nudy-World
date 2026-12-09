/* fix788w (Ki 11:07 PM Oct 19 2026): "Where's the little button to change the world? That should be at the bottom of the screen,
   below the social media pack." Each world page's world switcher (nav.pn: previous / next world) is moved to the very end of the
   page body, under the Social pack section. Not restyled. Revert = drop the fix788w tags. */
(function(){
 if(window.__f788w)return;window.__f788w=1;
 function go(){
  var ns=document.querySelectorAll('article.world nav.pn');
  for(var i=0;i<ns.length;i++){var n=ns[i],w=n.closest('.wrap')||n.parentElement;if(!w)continue;
   var k=w.querySelector('.wkit');
   if(k&&k.parentElement===w){if(n.previousElementSibling!==k||n.parentElement!==w){if(k.nextSibling!==n)w.insertBefore(n,k.nextSibling)}}
  }
 }
 go();setInterval(go,400);window.addEventListener('hashchange',function(){setTimeout(go,60);setTimeout(go,600)});
})();
