/* NUDY WORLD social pack (Ki Oct 17 2026 10:53 PM): ONE pack at the bottom of home, only the NUDY WORLD picture from the top of the home page, as a story + square. No captions.
   Files are made ahead of the tap, then Web Share with files (Instagram story / post), else a press-and-hold save view plus a download link. */
(()=>{
const SRC='img/nudy-world-logo.webp?v=17';let img;
const LC={};const L=(s)=>{s=s||SRC;return LC[s]||(LC[s]=new Promise((res,rej)=>{const i=new Image();i.decoding='async';i.onload=()=>res(i);i.onerror=rej;i.src=s}))};
/* bp4x (Ki 5:03-5:05): per-world packs use her own title art, unedited: blurred dark fill + the whole art centred */
function drawArt(c,im){/* bp5b (Ki 5:42 AM: the REEL must fill the frame, not tiny): the art is shown big (reel 1.22x, square 1.06x, centred, only thin side margins trimmed) and the space above and below continues the art's own top and bottom colours, so the frame reads as one full picture with no empty band. */
 const w=c.width,h=c.height,x=c.getContext('2d'),tall=h>w*1.2;x.fillStyle='#000';x.fillRect(0,0,w,h);
 const k=tall?1.22:1.06,iw=Math.round(w*k),ih=Math.round(im.height*iw/im.width),ix=Math.round((w-iw)/2),iy=Math.round((h-ih)*(tall?.46:.5));
 const sh=Math.max(2,Math.round(im.height*.03));
 x.save();try{x.filter='blur(46px) saturate(1.1) brightness(.85)'}catch(e){}
 x.drawImage(im,0,0,im.width,sh,ix-60,-40,iw+120,iy+80);x.drawImage(im,0,im.height-sh,im.width,sh,ix-60,iy+ih-40,iw+120,h-(iy+ih)+80);x.restore();try{x.filter='none'}catch(e){}
 const v=x.createLinearGradient(0,0,0,h);v.addColorStop(0,'rgba(0,0,0,.45)');v.addColorStop(Math.max(.01,iy/h),'rgba(0,0,0,.05)');v.addColorStop(Math.min(.99,(iy+ih)/h),'rgba(0,0,0,.05)');v.addColorStop(1,'rgba(0,0,0,.5)');x.fillStyle=v;x.fillRect(0,0,w,h);
 const o=document.createElement('canvas');o.width=iw;o.height=ih;const ox=o.getContext('2d');ox.drawImage(im,0,0,iw,ih);
 const f=Math.round(ih*.05);ox.globalCompositeOperation='destination-in';const m=ox.createLinearGradient(0,0,0,ih);m.addColorStop(0,'rgba(0,0,0,0)');m.addColorStop(f/ih,'rgba(0,0,0,1)');m.addColorStop(1-f/ih,'rgba(0,0,0,1)');m.addColorStop(1,'rgba(0,0,0,0)');ox.fillStyle=m;ox.fillRect(0,0,iw,ih);
 x.drawImage(o,ix,iy)}
function draw(c,im){const w=c.width,h=c.height,x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,w,h);
  const g=x.createRadialGradient(w/2,h*.45,0,w/2,h*.45,w*.6);g.addColorStop(0,'rgba(124,255,58,.18)');g.addColorStop(1,'rgba(124,255,58,0)');x.fillStyle=g;x.fillRect(0,0,w,h);
  const s=Math.min(w*(h>w*1.2?.98:.9)/im.width,h*.9/im.height),iw=im.width*s,ih=im.height*s;x.drawImage(im,(w-iw)/2,(h-ih)/2,iw,ih)}
const blobOf=c=>new Promise(r=>c.toBlob(r,'image/jpeg',.92));
async function prep(root){if(root._kit)return root._kit;
  root._kit=(async()=>{const src=root.dataset.src,im=await L(src);const D=src?drawArt:draw;const sq=root.querySelector('canvas.sq'),st=root.querySelector('canvas.st');D(sq,im);
    /* bp5g (Ki 5:57 AM): a world's story uses its recomposed tall art when it has one */let rl=null;if(root.dataset.reel){try{rl=await L(root.dataset.reel)}catch(_){rl=null}}if(rl){const sx=st.getContext('2d');sx.fillStyle='#000';sx.fillRect(0,0,st.width,st.height);sx.drawImage(rl,0,0,st.width,st.height)}else D(st,im);const nm=root.dataset.n||'nudy-world';
    const [bs,bt]=await Promise.all([blobOf(sq),blobOf(st)]);
    root.classList.add('ready');return {sq:new File([bs],nm+'-post.jpg',{type:'image/jpeg'}),st:new File([bt],nm+'-story.jpg',{type:'image/jpeg'})}})();
  root._kit.then(k=>root._k=k).catch(()=>{root._kit=null});return root._kit}
function canShare(f){try{return !!(navigator.canShare&&navigator.share&&navigator.canShare({files:[f]}))}catch(_){return false}}
function viewer(file,hint){const u=URL.createObjectURL(file);const o=document.createElement('div');o.className='kview';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
  o.innerHTML=`<button class="kx" type="button" aria-label="Close">\u2715</button><img src="${u}" alt="NUDY WORLD ${hint}"><p>Press and hold the picture, then tap <b>Save to Photos</b>.</p><a class="kdl" href="${u}" download="${file.name}">Download picture</a>`;
  o.addEventListener('click',ev=>{if(ev.target===o||ev.target.closest('.kx')){o.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}});document.body.appendChild(o)}
function deliver(f,hint){if(canShare(f)){navigator.share({files:[f]}).catch(err=>{if(err&&err.name==='AbortError')return;viewer(f,hint)});return}viewer(f,hint)}
document.addEventListener('click',async ev=>{const b=ev.target.closest('[data-kit]');if(!b)return;const root=b.closest('.nkit');if(!root)return;
  const k=root._k;if(!k){b.classList.add('busy');try{await prep(root)}catch(_){}b.classList.remove('busy');window.NWtoast&&NWtoast('Ready, tap again');return}
  if(b.dataset.kit==='sq')deliver(k.sq,'square post');else deliver(k.st,'story')});
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){io.unobserve(en.target);prep(en.target)}}),{rootMargin:'600px'}):null;
function scan(){document.querySelectorAll('.nkit:not([data-seen])').forEach(r=>{r.dataset.seen=1;io?io.observe(r):prep(r)})}
addEventListener('hashchange',()=>document.querySelectorAll('.kview').forEach(v=>v.remove()));
new MutationObserver(scan).observe(document.getElementById('app'),{childList:true});scan();
window.NWKit={scan,section:()=>`<section id="kit" aria-label="NUDY WORLD social pack"><h2 class="sec kit-h">Social pack</h2><div class="nkit"><div class="nkprev"><canvas class="sq" width="1080" height="1080" aria-label="Square post"></canvas><canvas class="st" width="1080" height="1920" aria-label="Story"></canvas></div>
 <div class="nkbtns"><button type="button" data-kit="story">Post to story</button><button type="button" data-kit="sq">Square post</button></div></div></section>`};
})();
