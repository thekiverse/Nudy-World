/* fix766t (Ki 8:53 PM Oct 19): Nudy's Nightmare card = the ticket link (Eventbrite). The card itself is the button. */
(()=>{const U='https://www.eventbrite.com/e/nudy-presents-nudys-nightmare-tickets-2003634905940?aff=oddtdtcreator';
function go(){const c=document.getElementById('nightmare');if(!c||c.dataset.t766)return;c.dataset.t766=1;
 c.style.cursor='pointer';c.setAttribute('role','link');c.setAttribute('tabindex','0');c.setAttribute('aria-label',"Nudy's Nightmare tickets");
 const o=e=>{if(e.target.closest('a,button'))return;window.open(U,'_blank','noopener');};
 c.addEventListener('click',o);c.addEventListener('keydown',e=>{if(e.key==='Enter')o(e);});
 const h=document.createElement('div');h.className='t766';h.textContent='TAP THE FLYER FOR TICKETS';c.appendChild(h);}
go();new MutationObserver(go).observe(document.documentElement,{childList:true,subtree:true});})();
