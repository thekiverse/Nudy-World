/* bp2.js · phone ☰ menu for the top bar (Oct 18 2026). */
(()=>{const bar=document.querySelector('.bar');if(!bar)return;const nav=bar.querySelector('nav');if(!nav)return;
nav.id=nav.id||'nwnav';
const b=document.createElement('button');b.type='button';b.className='nwmenu-btn';b.setAttribute('aria-controls',nav.id);b.setAttribute('aria-expanded','false');b.setAttribute('aria-label','Menu');
b.innerHTML='<svg class="h" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" fill="none"/></svg><svg class="x" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" fill="none"/></svg>';
bar.appendChild(b);const H=document.documentElement;
function set(o){H.classList.toggle('nwmenu-open',o);b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Menu')}
b.addEventListener('click',e=>{e.stopPropagation();set(!H.classList.contains('nwmenu-open'))});
nav.addEventListener('click',e=>{if(e.target.closest('a'))setTimeout(()=>set(false),0)});
document.addEventListener('click',e=>{if(H.classList.contains('nwmenu-open')&&!e.target.closest('.bar'))set(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
addEventListener('hashchange',()=>set(false));
matchMedia('(min-width:761px)').addEventListener('change',m=>{if(m.matches)set(false)});})();
