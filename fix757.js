/* fix757 · Ki 7:57 PM Oct 19: Paradise card title back to the real red PARADISE lettering (fix633 had swapped in the pale-blue copy). */
(function(){var RED='img/t/paradise-title.webp?v=757';
function fix(){var ims=document.querySelectorAll('.wcard[href="#/world/paradise"] img.t-title');for(var i=0;i<ims.length;i++){var im=ims[i];if(im.getAttribute('src')!==RED){im.dataset.f639='1';im.classList.remove('lz');im.setAttribute('src',RED);}}}
fix();document.addEventListener('DOMContentLoaded',fix);window.addEventListener('hashchange',function(){setTimeout(fix,0);setTimeout(fix,300)});
try{new MutationObserver(function(){fix()}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['src']})}catch(e){}
})();
