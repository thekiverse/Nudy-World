/* fix790s.js v3 (Oct 20 2026 12:40 AM) · MOTION rebuilt (Ki 12:32/12:33 AM: "it moves like a robot… it went halfway down and then halfway more… I want it to DRIP versus SHOOT").
   v3: every drip is TWO canvases (stretchy stem + teardrop tip) driven by one requestAnimationFrame clock: the stem stretches from the band
   (scaleY from its top, neck thins as it lengthens), the tip leads and bulges, each drip has its own delay/speed/length (gooey slow start →
   steady heavy ooze; short ones slow to a crawl, a few long runners keep flowing), slow sway. No stop-then-push: the band starts sliding down
   gently while the drips are still flowing and fades out, one continuous motion (~1.3 s). Look/shading unchanged from v2. Backup of v2 in task eae3274c.
   fix790s.js v2 (Oct 20 2026) · NUDY WORLD · slime drip page transition, rebuilt to match the slime on the NUDY WORLD / Chucky logo
   (Ki 12:05 AM Oct 20: "It look fake and droopy." 12:06: "drip down the whole page, almost, like halfway down the page then change.")
   v1 (thin flat stems with round balls) replaced: the slime is now LIT like the logo's — each shape is turned into a height map
   (blurred mask) and shaded per pixel with the logo's own greens (sampled from img/nudy-world-logo.webp): dark green rims,
   bright yellow-green cores, hard white specular highlights. Thick wavy top band with uneven lumps, wide bases that neck down
   into gooey drips with soft teardrop tips (no balls on sticks); slender-to-medium streams; a few run about halfway down the screen, the rest short/medium.
   Slimeball world gets the same drips in its cover's blood red.
   Painted once per screen size (idle, ~50-100 ms) into one lit sheet cut into small canvases; only transform/opacity animate. Page stays visible in the gaps.
   pointer-events:none; off for reduced motion. Revert = restore fix790s.js/css v1 backups. Called by bp4i.js wipe() as window.NW790drip(). */
(function(){
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
let box=null,key='';const BX={};
const rnd=s=>()=>(s=s*16807%2147483647)/2147483647;
/* logo slime palette (percentiles of the logo's green pixels) */
const GR=[[3,44,2],[10,70,3],[46,118,10],[96,168,24],[150,220,48],[205,250,125]],
 RD=[[34,0,0],[78,0,2],[140,5,8],[196,18,16],[232,58,48],[255,150,138]];/* Slimeball: the cover's red blood lettering */
let PAL=GR;
function lerp(a,b,t){return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]}
function ramp(t){t=t<0?0:t>1?1:t;const P=PAL,f=t*5,i=Math.min(4,f|0);return lerp(P[i],P[i+1],f-i)}
function blur(src,w,h,r){/* 3-pass separable box blur ≈ gaussian */
 let a=src,b=new Float32Array(w*h);
 for(let p=0;p<3;p++){
  for(let y=0;y<h;y++){const o=y*w;let s=0;for(let x=-r;x<=r;x++)s+=a[o+Math.min(w-1,Math.max(0,x))];
   for(let x=0;x<w;x++){b[o+x]=s/(2*r+1);s+=a[o+Math.min(w-1,x+r+1)]-a[o+Math.max(0,x-r)]}}
  const c=a===src?new Float32Array(w*h):a;
  for(let x=0;x<w;x++){let s=0;for(let y=-r;y<=r;y++)s+=b[Math.min(h-1,Math.max(0,y))*w+x];
   for(let y=0;y<h;y++){c[y*w+x]=s/(2*r+1);s+=b[Math.min(h-1,y+r+1)*w+x]-b[Math.max(0,y-r)*w+x]}}
  a=c}
 return a}
const L1=(()=>{const v=[-.5,-.5,.71],n=Math.hypot(...v);return v.map(x=>x/n)})();
const HV=(()=>{const v=[L1[0],L1[1],L1[2]+1],n=Math.hypot(...v);return v.map(x=>x/n)})();
const H2=(()=>{const v=[.6,-.1,.8],n=Math.hypot(...v);return v.map(x=>x/n)})();
/* paint(path,w,h,d,r): fill the shape, light it like wet glossy slime, return a canvas (CSS px w×h) with a soft drop shadow */
function paint(draw,w,h,d,rad,bump){
 const W=Math.ceil(w*d),H=Math.ceil(h*d),m=document.createElement('canvas');m.width=W;m.height=H;
 const mx=m.getContext('2d');mx.scale(d,d);mx.fillStyle='#fff';draw(mx);
 const id=mx.getImageData(0,0,W,H),px=id.data,n=W*H,A=new Float32Array(n);
 for(let i=0;i<n;i++)A[i]=px[i*4+3]/255;
 const r=Math.max(2,Math.round(rad*d)),B=blur(A,W,H,r),K=r*1.35;for(let i=0;i<n;i++)B[i]=Math.sqrt(B[i]);
 if(bump){const bc=document.createElement('canvas');bc.width=W;bc.height=H;const bx=bc.getContext('2d');bx.scale(d,d);bump(bx);const bd=bx.getImageData(0,0,W,H).data;
  const T2=new Float32Array(n);for(let i=0;i<n;i++)T2[i]=bd[i*4+3]/255;const Bb=blur(T2,W,H,Math.max(2,r>>1));for(let i=0;i<n;i++)B[i]+=Bb[i]*.55*A[i]}
 for(let y=0;y<H;y++){const o=y*W;for(let x=0;x<W;x++){const i=o+x,al=A[i];if(al<.004){px[i*4+3]=0;continue}
  const t=B[i],gx=(B[o+Math.max(0,x-1)]-B[o+Math.min(W-1,x+1)])*K,gy=(B[Math.max(0,y-1)*W+x]-B[Math.min(H-1,y+1)*W+x])*K,
   ln=Math.hypot(gx,gy,1),nx=gx/ln,ny=gy/ln,nz=1/ln;
  const dif=Math.max(0,nx*L1[0]+ny*L1[1]+nz*L1[2]),sp=Math.max(0,nx*HV[0]+ny*HV[1]+nz*HV[2]),sp2=Math.max(0,nx*H2[0]+ny*H2[1]+nz*H2[2]);
  const th=Math.min(1,t*1.2);/* thickness: thin rims near-black, thick cores glow bright (light passing through), like the logo */
  let c=ramp(.06+.34*th+.3*dif*dif-.5*(1-nz));
  const rim=Math.max(0,nx*.62+ny*.62+nz*.2);c=lerp(c,PAL[4],Math.min(1,rim*rim*rim*.7));/* lime bounce light on the lower-right edge */
  const s1=Math.pow(sp,55)*2.2,s2=Math.pow(sp2,40)*.5,s=Math.min(1,s1+s2);/* hot white specular */
  px[i*4]=Math.min(255,c[0]+(255-c[0])*s);px[i*4+1]=Math.min(255,c[1]+(255-c[1])*s);px[i*4+2]=Math.min(255,c[2]+(250-c[2])*s);px[i*4+3]=Math.round(al*255)}}
 mx.setTransform(1,0,0,1,0,0);mx.putImageData(id,0,0);m._pad=0;return m}
/* piece(src,x,y,w,h,d,sh): copy a CSS-px rect of the lit sheet into its own canvas with a soft drop shadow baked in (pad = room for it) */
function piece(src,x,y,w,h,d,sh){const pad=sh?Math.ceil(sh*2.2):0,o=document.createElement('canvas');o.width=Math.ceil((w+pad*2)*d);o.height=Math.ceil((h+pad*2)*d);
 o.style.width=(w+pad*2)+'px';o.style.height=(h+pad*2)+'px';const ox=o.getContext('2d');if(sh)ox.shadowColor='rgba(0,12,0,.38)';ox.shadowBlur=sh*.45*d;ox.shadowOffsetY=sh*.35*d;ox.shadowOffsetX=sh*.15*d;
 ox.drawImage(src,Math.round(x*d),Math.round(y*d),Math.round(w*d),Math.round(h*d),pad*d,pad*d,Math.round(w*d),Math.round(h*d));o._pad=pad;return o}
function build(){const W=innerWidth,Hh=innerHeight,s=Math.max(1,Math.min(1.6,W/393)),d=Math.min(devicePixelRatio||1,2),r=rnd(797+Math.round(W)+Math.round(Hh));
 const b=document.createElement('div');b.className='s790';b.setAttribute('aria-hidden','true');
 const dr=document.createElement('div');dr.className='s790-d';b.appendChild(dr);
 const bh=Math.round(50*s),ext=16*s;/* v5 Ki 12:53: thicker band */
 /* plan: irregular spacing (some drips close together, some wide gaps), slender-to-medium widths, lengths from short to past halfway */
 const D=[];let X=6*s+r()*20*s,k=0;
 while(X<W-10*s){const z=r(),long=(k%4===1)||z<.08,med=!long&&z<.5,w=(long?13+r()*5:med?10+r()*5:8+r()*5)*s,
   Lv=Math.round(1.3*(long?Hh*(.24+r()*.07):med?Hh*(.13+r()*.12):Hh*(.04+r()*.07))),neck=w*(1.1+r()*.7),bw=w*(2.6+r()*1.2);
  /* flow: Lt = how far the tip travels (runners keep flowing past their painted length: the stem stretches), tau = viscosity time, del = own start */
  const Lt=Math.min(Hh*.85,1.3*(long?Hh*(.44+r()*.24):med?Lv*(1+r()*.5):Lv*(.9+r()*.25)))/* v5: drips further down */,tau=long?.8+r()*.25:med?.62+r()*.25:.4+r()*.25;
  D.push({x:X,w,Lv,neck,bw,tp:.5+r()*.14,wav:r()*6.28,wa:(.8+r()*1.6)*s,Lt,tau,del:r()*.25,sw:(.6+r()*1.4)*(r()<.5?-1:1),sf:.7+r()*.8,sp:r()*6.28});
  X+=(r()<.25?w*2.2:w*2.4+(W<700?10:26)*s+r()*r()*(W<700?70:120)*s);k++}
 const stubs=[];for(let i=0;i<Math.round(W/(46*s));i++)stubs.push({x:r()*W,w:(14+r()*22)*s,dp:(3+r()*10)*s});
 const lip=[];{let X2=W+ext;while(X2>-ext){const sw=(22+r()*38)*s;lip.push([sw,bh*(.82+r()*.3),bh*(.82+r()*.3),bh*(.7+r()*.3)]);X2-=sw}}
 const stem=(x,q,yn)=>{/* stem from under the neck to a soft elongated teardrop tip, gentle taper and sideways wobble */
  const hw=q.w/2,top=bh*.45,end=yn+q.Lv,nw=hw*q.tp,R=nw*1.3,ty=end-R,N=10,pts=[];
  for(let i=0;i<=N;i++){const f=i/N,y=yn+(ty-R*1.6-yn)*f,ww=hw-(hw-nw)*Math.pow(f,.7)+(Math.sin(q.wav+f*7)*.07+Math.sin(q.wav*2.3+f*15)*.04)*q.w,wx=Math.sin(q.wav*1.7+f*5)*q.wa*f;pts.push([y,ww,wx])}
  const ex=pts[N][2];x.beginPath();x.moveTo(q.x-hw,top);x.lineTo(q.x-hw,yn);for(const p of pts)x.lineTo(q.x+p[2]-p[1],p[0]);
  x.bezierCurveTo(q.x+ex-nw,ty-R*.8,q.x+ex-R,ty-R*.55,q.x+ex-R,ty);x.arc(q.x+ex,ty,R,Math.PI,0,true);
  x.bezierCurveTo(q.x+ex+R,ty-R*.55,q.x+ex+nw,ty-R*.8,q.x+ex+nw,pts[N][0]);
  for(let i=N;i>=0;i--){const p=pts[i];x.lineTo(q.x+p[2]+p[1],p[0])}x.lineTo(q.x+hw,top);x.closePath();x.fill()};
 const maxN=Math.max(...D.map(q=>q.neck)),SH=ext+bh+maxN+Math.max(...D.map(q=>q.Lv))+14*s,SW=W+ext*2,sh=6*s;
 const lit=paint(x=>{x.translate(ext,ext);x.beginPath();x.moveTo(-ext,-ext);x.lineTo(W+ext,-ext);x.lineTo(W+ext,bh*.85);
  let X2=W+ext;for(const l of lip){x.bezierCurveTo(X2-l[0]*.3,l[1],X2-l[0]*.7,l[2],X2-l[0],l[3]);X2-=l[0]}
  x.lineTo(-ext,-ext);x.closePath();x.fill();
  for(const t of stubs){x.beginPath();x.ellipse(t.x,bh*.78,t.w/2,t.dp+bh*.22,0,0,Math.PI*2);x.fill()}
  for(const q of D){const yb=bh*.68,yn=bh+q.neck,hw=q.w/2;x.beginPath();x.moveTo(q.x-q.bw/2,yb-2*s);
   x.bezierCurveTo(q.x-q.bw*.26,yb+1*s,q.x-hw,yb+q.neck*.3,q.x-hw,yn);x.lineTo(q.x+hw,yn);
   x.bezierCurveTo(q.x+hw,yb+q.neck*.3,q.x+q.bw*.26,yb+1*s,q.x+q.bw/2,yb-2*s);x.closePath();x.fill();stem(x,q,yn)}
 },SW,SH,d,4.6*s,x=>{x.translate(ext,ext);x.fillStyle='#000';
  for(let i=0;i<Math.round(W/(16*s));i++){r();r();r()}/* f808 Ki 1:40: no lumps on the top band (smooth gloss) */
  for(const q of D){const yn=bh+q.neck;for(let j=0;j<2;j++){const yy=yn+q.Lv*(.2+r()*.6);x.beginPath();x.ellipse(q.x-q.w*.12,yy,q.w*.22,q.w*(2.5+r()*3),0,0,Math.PI*2);x.fill()}}});
 /* cut the lit sheet: the band keeps everything down to each neck; each drip below its neck becomes its own canvas that slides out from under it */
 const bandH=ext+bh+maxN,bc=document.createElement('canvas');bc.width=lit.width;bc.height=Math.ceil(bandH*d);const bx=bc.getContext('2d');bx.drawImage(lit,0,0);
 for(const q of D){const yc=ext+bh+q.neck-1*s,hx=q.w*.9+q.wa+2*s;bx.clearRect((ext+q.x-hx)*d,yc*d,hx*2*d,(bandH-yc)*d+2)}
 /* band twice: shadowed copy UNDER the drips (so the cut edge's shadow never lands on a drip), clean copy over them */
 const bandS=piece(bc,0,0,SW,bandH,d,sh),band=piece(bc,0,0,SW,bandH,d,0);
 for(const c of [bandS,band]){c.className='s790-b';c.style.left=(-ext-c._pad)+'px';c.style.top=(-ext-c._pad)+'px'}
 bandS.style.zIndex=0;b.insertBefore(bandS,dr);band.style.left=(-ext)+'px';band.style.top=(-ext)+'px';b.appendChild(band);
 /* each drip = stem canvas (from under the band down to the top of its tip) + tip canvas (the teardrop). The stem STRETCHES (scaleY from its top),
    the tip rides its end — so a drip grows out of the band instead of a rigid shape sliding down. */
 b._dr=[];
 for(const q of D){const yc=ext+bh+q.neck-1*s,hx=q.w*.9+q.wa+2*s,ov=Math.min(q.neck,12*s),yn=ext+bh+q.neck,end=yn+q.Lv,nw=q.w/2*q.tp,R=nw*1.3,
   tipTop=end-R-R*1.9,S0=yc-ov,S1=tipTop+2*s,stH=S1-S0,
   st=piece(lit,ext+q.x-hx,S0,hx*2,stH,d,sh),tp=piece(lit,ext+q.x-hx,tipTop,hx*2,end+3*s-tipTop,d,sh);
  st.className=tp.className='s790-x';tp.style.zIndex=2;
  st.style.left=(q.x-hx-st._pad)+'px';st.style.top=(S0-ext-st._pad)+'px';st.style.transformOrigin=(st._pad+hx)+'px '+st._pad+'px';
  tp.style.left=(q.x-hx-tp._pad)+'px';tp.style.top=(tipTop-ext-tp._pad)+'px';tp.style.transformOrigin=(tp._pad+hx)+'px '+(tp._pad+R*1.2)+'px';
  dr.appendChild(st);dr.appendChild(tp);
  const e0=Math.max(1,ov+2*s-1.6*R),eT=stH+(q.Lt-q.Lv);
  b._dr.push({st,tp,stH,e0,D:Math.max(4*s,eT-e0),tau:q.tau,del:q.del,sw:q.sw,sf:q.sf,sp:q.sp,prev:e0})}
 b._band=[bandS,band];b._bandH=bandH;b._H=Hh;
 return b}
/* one clock for the whole curtain. t in seconds since start. */
const CL=(x,a,c)=>x<a?a:x>c?c:x;
function frame(b,t){const H=b._H;
 /* band: oozes in from the top (ease-out, no bounce), holds, then from 0.6 s slides down with a gentle gravity start and melts away */
 const tin=CL(t/.2,0,1),yin=-b._bandH*(1-(1-Math.pow(1-tin,3)));
 const yout=0;/* v4 (Ki 12:49): band NEVER moves down; drips extend in one motion, then fade + page change *//* gentle: starts with zero speed at 0.45 s while the drips still flow, only ~0.26H by 1.3 s (no second push) */
 const op=t<1.12?1:Math.max(0,1-(t-1.12)/.28);/* melts away */
 b.style.transform='translate3d(0,'+(yin+yout).toFixed(1)+'px,0)';b.style.opacity=op.toFixed(3);
 for(const q of b._dr){const u=Math.max(0,t-q.del),g=u/q.tau,k_=CL(u/(.55+q.tau*.35),0,1),e=q.e0+q.D*(k_*k_*(3-2*k_));/* one smooth motion, no crawl *//* gooey start → steady heavy flow → slows (viscous) */
  const v=(e-q.prev);q.prev=e;
  const sy=Math.max(.002,e/q.stH),sx=CL(Math.pow(sy,-.1),.93,1.1);/* neck thins as the drip stretches */
  const a=q.sw*Math.sin(q.sp+t*q.sf*6.28)*Math.min(1,u*2.5)*.5*Math.PI/180;/* slow sway, grows as it hangs */
  const grow=CL(.72+u*1.9,.72,1);/* tip swells out of the band first */
  const vel=CL(q.D*2*g/q.tau*Math.exp(-g*g)/H,0,1.4);/* tip stretches with speed, rounds out as it slows */
  const ty=1+vel*.22,tsx=1/Math.sqrt(ty);
  q.st.style.transform='translate3d(0,0,0) skewX('+a.toFixed(4)+'rad) scale('+sx.toFixed(3)+','+sy.toFixed(4)+')';
  q.tp.style.transform='translate3d('+(Math.tan(a)*e).toFixed(1)+'px,'+(e-q.stH).toFixed(1)+'px,0) scale('+(tsx*grow).toFixed(3)+','+(ty*grow).toFixed(3)+')'}}
const DUR=1.42;
function go(){if(RM)return false;const red=/^#\/world\/(slimeball(-\d+)?|just-doin-me)\/?$/.test(location.hash)/* Ki 10:22 PM Oct 20: JDM world drips are red blood too (preview) */,k=innerWidth+'x'+innerHeight+(red?'r':'g');
 if(box&&box.parentNode)box.remove();cancelAnimationFrame(go.raf);PAL=red?RD:GR;box=BX[k]||(BX[k]=build());const b=box;
 frame(b,0);document.body.appendChild(b);
 if(window.__s790seek!=null)return true;/* QA: frames are stepped by window.NW790seek(t) */
 let t0=0;const step=ts=>{if(!t0)t0=ts;const t=(ts-t0)/1000;if(t>=DUR||!b.parentNode){b.remove();return}frame(b,t);go.raf=requestAnimationFrame(step)};
 go.raf=requestAnimationFrame(step);clearTimeout(go.t);go.t=setTimeout(()=>b.remove(),DUR*1000+600);return true}
window.NW790seek=t=>{if(box)frame(box,t)};
window.NW790drip=go;
const idle=window.requestIdleCallback||(f=>setTimeout(f,400));setTimeout(()=>idle(()=>{if(RM)return;const k=innerWidth+'x'+innerHeight;if(!BX[k+'g']){PAL=GR;BX[k+'g']=build()}idle(()=>{if(!BX[k+'r']){PAL=RD;BX[k+'r']=build()}})}),1800);
})();
