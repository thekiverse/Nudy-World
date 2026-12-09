/* fix716.js · Ki 7:16 PM Oct 19 2026: real drips everywhere the slime used to bob or sit still (styles in fix716.css). Revert = drop this tag + fix716.css.
   - TAP TO ENTER: 3 drips under the button.  - LINKS buttons: one slow drip each, staggered.
   - World titles: the static .kvdrop blobs (nw-kv503g.js tips) become up to 4 real drips per title, in the title's own colour (green → chain green).
   - Section-title art (PICK A WORLD, MUSIC, LINKS…): the drip tips are found in the image's own pixels; up to 3 real drips hang from them. */
(function(){'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>Array.from(r.querySelectorAll(s));
function drip(parent,left,dur,delay,cls,top){const s=document.createElement('span');s.className='d716'+(cls?' '+cls:'');s.setAttribute('aria-hidden','true');
 s.style.left=left;if(top!=null)s.style.top=top;s.style.animationDuration=dur+'s';s.style.animationDelay=delay+'s';s.innerHTML='<i></i><b></b>';parent.appendChild(s);return s}
function hex(c){c=String(c||'').trim();let m=c.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);if(m){let h=m[1];if(h.length===3)h=h.replace(/./g,x=>x+x);return[0,2,4].map(i=>parseInt(h.substr(i,2),16))}
 m=c.match(/rgba?\(([^)]+)\)/);return m?m[1].split(',').slice(0,3).map(Number):null}
function shade(rgb,f){return'rgb('+rgb.map(v=>Math.max(0,Math.min(255,Math.round(f>1?v+(255-v)*(f-1):v*f)))).join(',')+')'}
function tint(s,rgb){if(!rgb)return;const[r,g,b]=rgb;if(g>=r&&g>=b)return;/* greens stay chain green */
 s.style.setProperty('--c1',shade(rgb,1.35));s.style.setProperty('--c2',shade(rgb,1));s.style.setProperty('--c3',shade(rgb,.62));s.style.setProperty('--c4',shade(rgb,.35))}
/* 1) TAP TO ENTER */
function tap(){const b=$('#itap');if(!b||document.querySelector('.d716tap'))return;b.querySelectorAll('.d716').forEach(x=>x.remove());
 /* Ki 7:34: drips BEHIND the button — a sibling layer under it (the button is its own stacking context, so children can't go behind it) */
 const w=document.createElement('span');w.className='d716tap';w.setAttribute('aria-hidden','true');b.parentNode.insertBefore(w,b);
 const pos=()=>{w.style.left=b.offsetLeft+'px';w.style.top=b.offsetTop+'px';w.style.width=b.offsetWidth+'px';w.style.height=b.offsetHeight+'px'};
 const op=b.offsetParent;if(op&&getComputedStyle(op).position==='static')op.style.position='relative';pos();addEventListener('resize',pos);setTimeout(pos,3500);
 drip(w,'22%',4.6,3.4);drip(w,'53%',5.4,5.2);drip(w,'79%',5,6.9)}
/* 2) LINKS buttons: one slow drip each, staggered so only 2–3 are moving at once */
function links(){$$('#links .links a').forEach((a,i)=>{if(a.querySelector('.d716'))return;if(getComputedStyle(a).position==='static')a.style.position='relative';
 const sm=a.offsetWidth<70;drip(a,(sm?50:30+((i*37)%40))+'%',6.5+(i%3)*.9,1.2+i*1.7,'',null).style.setProperty('--s',sm?.7:.9)})}
/* 3) world titles: kvdrop tips → real drips */
function kv(){$$('.kvdw').forEach(w=>{if(w.dataset.d716)return;const ds=$$('.kvdrop',w);if(!ds.length)return;w.dataset.d716=1;
 const pick=ds.length<=4?ds:[0,1,2,3].map(k=>ds[Math.round(k*(ds.length-1)/3)]);ds.forEach(d=>d.classList.add('k716'));
 pick.forEach((d,k)=>{const wp=parseFloat(d.style.getPropertyValue('--w'))||3;const s=drip(w,d.style.left,5.2+(k%3)*.8,.6+k*1.6,'t',d.style.top);s.dataset.wp=wp;tint(s,hex(d.style.getPropertyValue('--c')));});scaleKv(w)})}
function scaleKv(w){const W=w.offsetWidth||0;$$('.d716',w).forEach(s=>{const sc=Math.max(.32,Math.min(1.25,W*(+s.dataset.wp||3)/100/15));s.style.setProperty('--s',sc.toFixed(3))})}
/* 4) section-title art: find the drip tips in the pixels */
const TC={};
function tipsOf(img){const key=img.currentSrc||img.src;if(TC[key])return TC[key];const nw=img.naturalWidth,nh=img.naturalHeight;if(!nw||!nh)return null;
 const W=Math.min(480,nw),H=Math.max(1,Math.round(nh*W/nw)),c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true});
 let d;try{x.drawImage(img,0,0,W,H);d=x.getImageData(0,0,W,H).data}catch(e){return TC[key]=[]}
 const A=(px,py)=>d[(py*W+px)*4+3]>150,row=new Array(H).fill(0),bot=new Array(W).fill(-1);
 for(let py=0;py<H;py++)for(let px=0;px<W;px++)if(A(px,py)){row[py]++;bot[px]=py}
 const mx=Math.max(...row);let B=-1;for(let py=H-1;py>=0;py--)if(row[py]>mx*.35){B=py;break}
 const out=[];if(B<0)return TC[key]=out;const minD=Math.max(5,H*.06);let px=0;
 while(px<W){if(bot[px]>B+minD*.5){let s=px;while(px<W&&bot[px]>B+minD*.5)px++;const e=px-1;let ty=-1;for(let k=s;k<=e;k++)ty=Math.max(ty,bot[k]);
   if(ty-B>=minD){const cols=[];for(let k=s;k<=e;k++)if(bot[k]>=ty-2)cols.push(k);const cx=cols.reduce((a,b)=>a+b,0)/cols.length;
    const ry=Math.round(B+(ty-B)*.55);let wd=0;for(let k=s;k<=e;k++)if(A(k,ry))wd++;
    let best=null,bl=-1;for(let yy=Math.round(B+(ty-B)*.3);yy<ty-1;yy++){const i=(yy*W+Math.round(cx))*4;if(d[i+3]<150)continue;const l=d[i]+d[i+1]+d[i+2];if(l>bl){bl=l;best=[d[i],d[i+1],d[i+2]]}}
    if(wd>=2&&e-s<W*.12)out.push({x:cx/W*100,y:(ty+.5)/H*100,w:wd/W,depth:ty-B,c:best})}}else px++}
 out.sort((a,b)=>b.depth-a.depth);return TC[key]=out.slice(0,3).sort((a,b)=>a.x-b.x)}
function arts(){$$('#app img.tart-img').forEach(img=>{if(img.dataset.d716||img.classList.contains('t-arcade')||img.classList.contains('t-title'))return;if(img.closest('.kvdw,.f639-arc'))return;
 if(!img.complete||!img.naturalWidth){if(!img.dataset.d716w){img.dataset.d716w=1;img.addEventListener('load',()=>sched(),{once:true})}return}
 const tp=tipsOf(img);img.dataset.d716=1;if(!tp||!tp.length)return;const h=img.parentElement;if(getComputedStyle(h).position==='static')h.style.position='relative';
 const ov=document.createElement('span');ov.className='d716w';ov.setAttribute('aria-hidden','true');h.appendChild(ov);ov._img=img;
 tp.forEach((t,k)=>{const s=drip(ov,t.x+'%',5.4+(k%3)*.9,.8+k*1.9,'t',(t.y-1.2)+'%');s.dataset.wf=t.w;if(t.c)tint(s,t.c)});place(ov)})}
function place(ov){const im=ov._img;if(!im||!im.isConnected){ov.remove();return}const W=im.offsetWidth;ov.style.left=im.offsetLeft+'px';ov.style.top=im.offsetTop+'px';ov.style.width=W+'px';ov.style.height=im.offsetHeight+'px';
 $$('.d716',ov).forEach(s=>{const sc=Math.max(.3,Math.min(1.2,W*(+s.dataset.wf||.01)/9));s.style.setProperty('--s',sc.toFixed(3))})}

/* 5) Ki 7:20 PM: JOIN NUDY WORLD — no inner "Join now" button; the whole card (title included) is the tap target, same destination */
function join(){const s=$('#join-blk');if(!s||s.dataset.d716)return;const a=$('a.nw3-go',s);if(!a)return;s.dataset.d716=1;const go=()=>{const h=a.getAttribute('href')||'#/join';if(location.hash!==h)location.hash=h;else window.dispatchEvent(new HashChangeEvent('hashchange'))};
 a.classList.add('j716-hide');a.setAttribute('aria-hidden','true');a.tabIndex=-1;s.classList.add('j716');s.setAttribute('role','link');s.tabIndex=0;s.setAttribute('aria-label',(a.getAttribute('href')==='#/card'?'Make my fan card':'Join Nudy World'));
 s.addEventListener('click',e=>{if(e.target.closest('a:not(.j716-hide)'))return;e.preventDefault();go()});s.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}})}
function relayout(){$$('.d716w').forEach(place);$$('.kvdw').forEach(scaleKv)}
let q=0;function sched(){if(q)return;q=requestAnimationFrame(()=>{q=0;try{tap()}catch(e){}try{links()}catch(e){}try{kv()}catch(e){}try{arts()}catch(e){}try{join()}catch(e){}})}
sched();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',sched);
new MutationObserver(sched).observe(document.body||document.documentElement,{childList:true,subtree:true});
addEventListener('hashchange',()=>setTimeout(sched,80));addEventListener('load',()=>setTimeout(()=>{sched();relayout()},300));
let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(relayout,120)});setInterval(relayout,2500);
})();
