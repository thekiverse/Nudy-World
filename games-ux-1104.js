/* GAMES UX fix (Nov 4 2026, Ki 11:10 AM): the DOM games' opening how-to card (button "Start…") becomes a small banner pinned to the top of the board,
and the FIRST tap anywhere on the board starts the game (same as pressing Start). Level-select / Pick-a-world choices and end cards are untouched. Websites by Ki. */
(function(){if(window.NWGUX)return;window.NWGUX=1;
function btnOf(m){for(var i=m.children.length-1;i>=0;i--){var c=m.children[i];if(c.tagName==='BUTTON'&&c.classList.contains('btn'))return c}return null}
function mark(){var st=document.getElementById('gstage');if(!st)return;var ms=st.querySelectorAll('.gmsg:not([data-gux])');for(var i=0;i<ms.length;i++){var m=ms[i];m.setAttribute('data-gux','1');var b=btnOf(m);if(b&&/^start/i.test((b.textContent||'').trim()))m.classList.add('gmsg-howbar')}}
var q=0;new MutationObserver(function(){if(!q)q=requestAnimationFrame(function(){q=0;mark()})}).observe(document.body,{childList:true,subtree:true});
document.addEventListener('pointerdown',function(e){var t=e.target;if(!t||!t.closest)return;var st=t.closest('#gstage');if(!st)return;mark();var m=st.querySelector('.gmsg.gmsg-howbar');if(!m||!m.isConnected)return;if(t.closest('.gmsg-howbar,.nwlb-sheet'))return;var b=btnOf(m);if(b)b.click()},true);
})();
