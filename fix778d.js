/* fix778d (Oct 19 10:15 PM, Ki: "why the light cut off look squarish… PDE LOGO MUST NEED 2 B CUT OUT" + "CHAIN LONGER, PDE LOGO ABOVE WORLD, CLOSE UP THAT GAP" + "SAME AS THIS" = the pde-world entry gate).
   PDE heroes (#/pde-world teaser + #/pde room header) now use the gate's exact assets: the clean cut-out PDE chain t-neck-pde-v5 hanging from the top edge, PDE RECORDS logo stacked above a chrome WORLD. */
(function(){
 var IMG='img/pdew/';
 function fix(h){
  if(h.classList.contains('d778'))return; h.classList.add('d778');
  var ch=h.querySelector('.pdz-ch'); if(ch){ch.src=IMG+'t-neck-pde-v5.webp?v=1';ch.width=900;ch.height=916;}
  var t=h.querySelector('.pdz-title');
  if(t){var h1=t.querySelector('.pdz-h1');
   if(h1){h1.setAttribute('aria-label','PDE World');h1.innerHTML='<img class="d778-logo" src="'+IMG+'pde-logo.webp" alt="" width="560" height="517" decoding="async"><span class="d778-w">WORLD</span><i class="d778-bar" aria-hidden="true"></i>';}
   var k=t.querySelector('.pdz-k'); if(k)k.remove();
   var s=t.querySelector('.pdz-sub'); if(s)s.textContent='Paradise East Records \u00b7 East Atlanta';
  }
 }
 function scan(){var l=document.querySelectorAll('.pdz-hero:not(.d778)');for(var i=0;i<l.length;i++)fix(l[i]);}
 scan();
 var a=document.getElementById('app')||document.body, q=0;
 if('MutationObserver' in window)new MutationObserver(function(){if(q)return;q=1;requestAnimationFrame(function(){q=0;scan();});}).observe(a,{childList:true,subtree:true});
})();
