/* nw-flip (Ki 3:43 PM Oct 31: "when you click this album art ... flip over to the back and show the back of the album art").
   World-page album cover (article.world img.cover) becomes a tap/click/keyboard flip card, ONLY for eras with a real back image in BACKS.
   JDM back = the official Just Doin Me back cover / tracklist art (img/back-just-doin-me.webp). */
(function(){
 var BACKS={'just-doin-me':{src:'img/back-just-doin-me.webp?v=1',alt:'Just Doin Me back cover with the tracklist',name:'Just Doin Me'}};
 function slugOf(img){var m=(img.getAttribute('src')||'').match(/cover-([\w-]+)\.webp/);return m?m[1]:null}
 function build(img){
  var s=slugOf(img),b=s&&BACKS[s];if(!b||img.closest('.nwflip'))return;
  var w=document.createElement('div');w.className='nwflip';w.setAttribute('role','button');w.tabIndex=0;w.setAttribute('aria-pressed','false');
  w.setAttribute('aria-label',b.name+' album cover. Tap to flip and see the back.');
  var inn=document.createElement('div');inn.className='nwflip-in';
  var f=document.createElement('div');f.className='nwflip-f nwflip-front';
  var k=document.createElement('div');k.className='nwflip-f nwflip-back';
  var bi=document.createElement('img');bi.src=b.src;bi.alt=b.alt;bi.width=1000;bi.height=1000;bi.decoding='async';k.appendChild(bi);
  img.parentNode.insertBefore(w,img);f.appendChild(img);inn.appendChild(f);inn.appendChild(k);w.appendChild(inn);
  img.loading='eager';
  var h=document.createElement('div');h.className='nwflip-hint';h.setAttribute('aria-hidden','true');h.textContent='tap to flip \u21bb';
  w.parentNode.insertBefore(h,w.nextSibling);
  function tog(e){if(e){e.preventDefault();e.stopPropagation();}
   var on=!w.classList.contains('is-flipped');w.classList.toggle('is-flipped',on);w.setAttribute('aria-pressed',on?'true':'false');
   w.setAttribute('aria-label',b.name+(on?' back cover with the tracklist. Tap to flip back to the front.':' album cover. Tap to flip and see the back.'));
   h.textContent=on?'tap to flip back \u21ba':'tap to flip \u21bb';}
  w.addEventListener('click',tog);
  w.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '||e.key==='Spacebar')tog(e)});
 }
 function scan(){var a=document.querySelectorAll('article.world img.cover');for(var i=0;i<a.length;i++)build(a[i])}
 function go(){scan();var app=document.getElementById('app')||document.body;new MutationObserver(function(){scan()}).observe(app,{childList:true,subtree:true});addEventListener('hashchange',function(){setTimeout(scan,50)})}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
