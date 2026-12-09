/* fix758 (Ki 7:58 PM Oct 19): THEN / NOW — move the year off the line ("THEN · 2017") onto its own line under the word. Years are the site's own: THEN 2017, NOW from NW_NOWPIC.yr (2026). */
(()=>{
function fix(){const s=document.getElementById('thennow');if(!s)return;
 s.querySelectorAll('.tn-f figcaption').forEach(f=>{const sp=f.querySelector('span');if(!sp||sp.classList.contains('y758'))return;
  sp.textContent=sp.textContent.replace(/^[\s\u00b7·•\-–]+/,'').trim();sp.classList.add('y758');f.classList.add('y758c');
  const w=(f.firstChild&&f.firstChild.nodeType===3)?f.firstChild:null;if(w)w.nodeValue=w.nodeValue.replace(/\s+$/,'');});}
fix();
new MutationObserver(()=>{if(document.querySelector('#thennow figcaption span:not(.y758)'))fix();}).observe(document.documentElement,{childList:true,subtree:true});
})();
