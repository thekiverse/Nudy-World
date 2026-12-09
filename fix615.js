/* fix615 · LAPTOP GAME FRAME (Ki, Oct 19 6:03 + 6:15 PM screenshots): on a laptop/desktop (fine pointer, no touch) every game plays in a centred,
   phone-proportioned arcade frame instead of a stretched full-window strip; the album art sits behind it blurred and darkened (blur = never pixelated);
   no joystick/swipe pad on desktop (keyboard: arrows / A-D, space); the in-stage cover is not over-zoomed. Phones/tablets (coarse pointer) are untouched. Websites by Ki. */
(()=>{const MQ='(hover:hover) and (pointer:fine) and (min-width:700px)';
const desk=()=>matchMedia(MQ).matches&&!(navigator.maxTouchPoints>0&&matchMedia('(pointer:coarse)').matches);
const css=`@media ${MQ}{
html.nwg-desk .cl-ov.on,html.nwg-desk #gover.on{top:50%!important;left:50%!important;right:auto!important;bottom:auto!important;inset:auto!important;top:50%!important;left:50%!important;
 height:min(calc(100dvh - 28px),900px)!important;width:min(calc(100vw - 28px),calc(min(calc(100dvh - 28px),900px)*.8))!important;transform:translate(-50%,-50%);
 border-radius:18px;overflow:hidden;box-shadow:0 0 0 1px rgba(255,255,255,.14),0 0 0 6px rgba(0,0,0,.55),0 40px 90px -20px #000,0 0 70px -24px var(--cl-acc,var(--gacc,#39ff14))}
html.nwg-desk .cl-ov.on .cl-pad,html.nwg-desk #gover.on .as-zone,html.nwg-desk #gover.on #dpad,html.nwg-desk #gover.on .as-stick{display:none!important}
html.nwg-desk .cl-ov .cl-stage.cl-cov::before{inset:0;transform:none;animation:none;background-size:cover}
html.nwg-desk .cl-ov .cl-hud,html.nwg-desk #gover .ghud{padding-top:8px}
#nwg-bk{position:fixed;inset:0;display:none;background:#050507;overflow:hidden;pointer-events:auto}
html.nwg-desk.nwg-on #nwg-bk{display:block}
#nwg-bk i{position:absolute;inset:-60px;background:var(--nwg-cov) center/cover no-repeat;filter:blur(28px) saturate(1.15) brightness(.42);opacity:0;transition:opacity .35s}
#nwg-bk.cov i{opacity:1}
#nwg-bk canvas{position:absolute;inset:-60px;width:calc(100% + 120px);height:calc(100% + 120px);filter:blur(30px) saturate(1.1) brightness(.4);opacity:0;transition:opacity .35s}
#nwg-bk.mir canvas{opacity:1}
#nwg-bk::after{content:"";position:absolute;inset:0;background:radial-gradient(70% 80% at 50% 50%,rgba(0,0,0,.15),rgba(0,0,0,.72) 100%)}
#nwg-bk b{position:absolute;left:0;right:0;bottom:14px;text-align:center;font:600 10px/1 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;letter-spacing:.32em;text-transform:uppercase;color:rgba(255,255,255,.42);z-index:1}
}`;
const st=document.createElement('style');st.id='nwg-615';st.textContent=css;document.head.appendChild(st);
let bk,cvm,mt=0,ovNow=null;
function mk(){if(bk)return;bk=document.createElement('div');bk.id='nwg-bk';bk.setAttribute('aria-hidden','true');bk.innerHTML='<i></i><canvas width="96" height="96"></canvas><b>Arrow keys or A / D to move · Space to act · Esc to close</b>';document.body.appendChild(bk);cvm=bk.querySelector('canvas');
 bk.addEventListener('click',()=>{const c=ovNow&&ovNow.querySelector('canvas');try{(c||ovNow).focus&&(c||ovNow).focus({preventScroll:true})}catch(e){}})}
function mirror(){if(!ovNow||!bk||bk.classList.contains('cov'))return;const src=ovNow.querySelector('.cl-stage canvas,.gstage canvas');if(!src||!src.width)return;try{const x=cvm.getContext('2d');x.drawImage(src,0,0,cvm.width,cvm.height);bk.classList.add('mir')}catch(e){}}
function sync(){const D=desk();document.documentElement.classList.toggle('nwg-desk',D);
 const ov=document.querySelector('.cl-ov.on')||document.querySelector('#gover.on');const on=!!ov&&D;document.documentElement.classList.toggle('nwg-on',on);
 if(!on){ovNow=null;clearInterval(mt);mt=0;if(bk)bk.classList.remove('cov','mir');return}
 mk();const fresh=ov!==ovNow;ovNow=ov;const z=parseInt(getComputedStyle(ov).zIndex)||9999;bk.style.zIndex=String(z-1);
 const stg=ov.querySelector('.cl-stage.cl-cov');const cov=stg&&stg.style.getPropertyValue('--cl-cover');
 if(cov){bk.style.setProperty('--nwg-cov',cov);bk.classList.add('cov');bk.classList.remove('mir')}else{bk.classList.remove('cov')}
 if(!mt)mt=setInterval(mirror,900);
 if(fresh){[60,250,700].forEach(d=>setTimeout(()=>{try{dispatchEvent(new Event('resize'))}catch(e){}},d));setTimeout(mirror,400)}}
const mo=new MutationObserver(()=>sync());
function watch(){document.querySelectorAll('.cl-ov,#gover').forEach(el=>{if(!el.dataset.nwg){el.dataset.nwg=1;mo.observe(el,{attributes:true,attributeFilter:['class']})}});
 const stg=document.querySelector('.cl-ov .cl-stage');if(stg&&!stg.dataset.nwg){stg.dataset.nwg=1;mo.observe(stg,{attributes:true,attributeFilter:['class','style']})}}
new MutationObserver(()=>watch()).observe(document.body,{childList:true});
watch();sync();matchMedia(MQ).addEventListener&&matchMedia(MQ).addEventListener('change',sync);
})();
