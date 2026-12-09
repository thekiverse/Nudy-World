/* NUDY WORLD shared CROWD + POLICE art (round 4, Oct 19 2026). Ki 3:47 AM on EA Monster Run: "More detailed". Ki 4:19 AM on Zone 6 Lick: "No I want police just detailed".
One drawing for every game: EA Monster Run, Feeding Time, Zone 6 Runner (window.NWPerson) and Zone 6 Lick, EA Monster Run, Feeding Time (window.NWCop).
  NWPerson(x,X,Y,h,p,t)  side-view cartoon person, feet at X,Y, height h, faces +x (p.flip mirrors). Same signature the games already call.
  NWCop(x,X,Y,h,o)       police officer, feet at X,Y, height h. o = {t, ph, view:'side'|'front'|'back', flip, walk (phase), run (0..1), stop (palm up "STOP"),
                         light (holds a flashlight), alert ("!" + open mouth), lights:[colA,colB] (radio LED), sk, build, font}. Returns the lens point {x,y} when light is on.
Police are drawn with EMPTY hands (or a flashlight). No guns, no holsters, no weapons. Canvas only, no images. Websites by Ki. */
(()=>{
const TAU=Math.PI*2,SC=new Map();
function sh(c,k){/* lighten (k>0) or darken (k<0) a #hex colour, cached */const key=c+k;let v=SC.get(key);if(v)return v;let h=c.replace('#','');if(h.length===3)h=h.split('').map(q=>q+q).join('');let r=parseInt(h.slice(0,2),16),g=parseInt(h.slice(2,4),16),b=parseInt(h.slice(4,6),16);if(isNaN(r))return c;const f=(q)=>Math.round(k>0?q+(255-q)*k:q*(1+k));v='rgb('+f(r)+','+f(g)+','+f(b)+')';SC.set(key,v);return v}
function rr(x,X,Y,w,h,r){r=Math.min(r,w/2,h/2);x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()}
function el(x,X,Y,a,b,f){x.beginPath();x.ellipse(X,Y,a,b,0,0,TAU);x.fillStyle=f;x.fill()}
function seg(x,pts,w,col){x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)x.lineTo(pts[i],pts[i+1]);x.stroke()}
const SKIN=['#4a2c1c','#5a3825','#6e4229','#7a4a2c','#8d5a3b','#a8704a','#c68c5e','#d9a57c','#e8bf98','#3e2618'];
const HAIRC=['#120a06','#120a06','#1d120b','#2a1a10','#120a06','#3b2414'];
const PANTS=['#24375c','#2f4b7a','#3b5a8a','#2b2b33','#4a4a52','#1a1a1a','#5a4632','#3d4a2c'];
const SHOE=['#f4f4f4','#ff2d55','#151515','#ffcf3a','#2ee6ff','#f4f4f4','#b06bff','#39ff14'];
const CAPC=['#d10f1d','#151515','#1d2a4a','#39ff14','#ffcf3a','#f4f4f4'];
const DURAG=['#151515','#1d2a4a','#7a0f1a','#4b1d7a','#0d5a2a'];
function pick(a,r){return a[Math.floor(r*a.length)%a.length]}
function hash(n){const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)}

/* ---------- a sneaker: heel at fx-3, toe pointing +x ---------- */
function sneaker(x,fx,fy,col,lift){x.save();x.translate(fx,fy);x.rotate(lift||0);
 x.fillStyle='#e9e9e9';rr(x,-3.6,-1.9,12.4,2.4,1.2);x.fill();x.fillStyle='rgba(0,0,0,.25)';x.fillRect(-3.4,-.2,12,.7);/* sole */
 x.fillStyle=col;x.beginPath();x.moveTo(-3.4,-1.8);x.lineTo(-3.2,-5.6);x.quadraticCurveTo(0,-6.6,2.4,-5);x.quadraticCurveTo(6.8,-3.9,8.6,-1.8);x.closePath();x.fill();/* upper */
 x.fillStyle='rgba(0,0,0,.22)';x.beginPath();x.moveTo(-3.4,-1.8);x.lineTo(-3.2,-5.6);x.lineTo(-1.2,-5.8);x.lineTo(-1.4,-1.8);x.fill();/* heel shade */
 x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.ellipse(6.2,-2.9,2,1,-.2,0,TAU);x.fill();/* toe cap */
 x.strokeStyle=col==='#f4f4f4'||col==='#ffcf3a'?'#333':'#fff';x.lineWidth=.55;x.beginPath();for(let k=0;k<3;k++){x.moveTo(.4+k*1.3,-5.4+k*.35);x.lineTo(1.4+k*1.3,-4.4+k*.35)}x.stroke();/* laces */
 x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=.6;x.beginPath();x.moveTo(-2.4,-3.2);x.quadraticCurveTo(1.5,-2.2,5,-3.4);x.stroke();/* side stripe */
 x.restore()}
function boot(x,fx,fy,lift){x.save();x.translate(fx,fy);x.rotate(lift||0);x.fillStyle='#050507';rr(x,-3.6,-2,12.6,2.6,1.2);x.fill();x.fillStyle='#0d0e12';x.beginPath();x.moveTo(-3.4,-1.8);x.lineTo(-3.2,-6.4);x.quadraticCurveTo(0,-7,2.2,-5.2);x.quadraticCurveTo(7,-4.2,8.8,-1.8);x.closePath();x.fill();x.fillStyle='rgba(255,255,255,.45)';x.beginPath();x.ellipse(5.6,-3.6,1.8,.6,-.25,0,TAU);x.fill();x.restore()}

/* ---------- a side-view leg (hip at 0,-28), k=+1 front / -1 back ---------- */
function leg(x,k,run,run2,amp,pa,bt,shoeFn,back){const a1=k*run*.55*amp,lift=Math.max(0,k*run2),bend=.12+lift*.95*amp,a2=a1-bend;
 const hx=k*.6,hy=-28,kx=hx+Math.sin(a1)*14,ky=hy+Math.cos(a1)*14;let fx=kx+Math.sin(a2)*13.6,fy=ky+Math.cos(a2)*13.6;fy=Math.min(fy,-.4);
 const pc=back?sh(pa,-.28):pa;x.lineCap='round';x.lineJoin='round';
 seg(x,[hx,hy,kx,ky,fx,fy-2.4],8.2,'rgba(0,0,0,.55)');seg(x,[hx,hy,kx,ky,fx,fy-2.4],6.8,pc);
 x.globalAlpha=.9;seg(x,[hx+1.6,hy+1,kx+1.4,ky,fx+1.2,fy-3],1.6,sh(pc,.16));x.globalAlpha=1;/* lit front edge */
 seg(x,[hx-1.9,hy+1,kx-1.9,ky,fx-1.7,fy-3],1.3,'rgba(0,0,0,.28)');/* dark back edge */
 if(bt==='jean'){x.strokeStyle='rgba(255,220,150,.45)';x.lineWidth=.45;x.beginPath();x.moveTo(hx+.4,hy+2);x.lineTo(kx+.4,ky);x.lineTo(fx+.3,fy-3);x.stroke();el(x,kx+.8,ky,1.5,2.4,'rgba(255,255,255,.12)')}
 else{x.fillStyle=sh(pc,-.25);x.save();x.translate(fx,fy-3.2);x.rotate(a2);rr(x,-3.5,-1.4,7,2.6,1.2);x.fill();x.restore()/* jogger cuff */;x.strokeStyle='rgba(255,255,255,.4)';x.lineWidth=.6;x.beginPath();x.moveTo(hx+2.6,hy+1);x.lineTo(kx+2.6,ky);x.stroke()}
 shoeFn(fx-1,fy,-lift*.35*amp)}

/* ---------- a side-view arm (shoulder sx,sy), returns hand point ---------- */
function arm(x,sx,sy,a,el2,sleeve,skin,kind,back,thick){const ex=sx+Math.sin(a)*9.6,ey=sy+Math.cos(a)*9.6,b=a+el2,hx=ex+Math.sin(b)*9,hy=ey+Math.cos(b)*9;
 const sc=back?sh(sleeve,-.3):sleeve,kc=back?sh(skin,-.25):skin,w=thick||5.4;x.lineCap='round';x.lineJoin='round';
 seg(x,[sx,sy,ex,ey,hx,hy],w+1.4,'rgba(0,0,0,.5)');
 if(kind==='tee'){seg(x,[sx,sy,ex,ey,hx,hy],w-1.2,kc);seg(x,[sx,sy,sx+(ex-sx)*.5,sy+(ey-sy)*.5],w+.6,sc)}
 else{seg(x,[sx,sy,ex,ey,hx-(hx-ex)*.18,hy-(hy-ey)*.18],w,sc);seg(x,[sx+1.2,sy,ex+1,ey],1.3,sh(sc,.2));seg(x,[hx-(hx-ex)*.3,hy-(hy-ey)*.3,hx-(hx-ex)*.18,hy-(hy-ey)*.18],w+.4,sh(sc,-.2))}
 el(x,hx,hy,2.5,2.6,kc);el(x,hx+.9*Math.cos(b),hy-.9*Math.sin(b)-.6,1,1.3,sh(kc,.12));x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=.6;x.beginPath();x.arc(hx,hy,2.5,0,TAU);x.stroke();
 return[hx,hy]}

/* ---------- side-view head, centre (0.4,-55), faces +x ---------- */
function headSide(x,sk,o){const cx=.4,cy=-55;
 x.fillStyle=sh(sk,-.12);x.fillRect(-1.9,-50.5,4.4,4.2);x.fillStyle='rgba(0,0,0,.18)';x.fillRect(-1.9,-50.5,1.6,4.2);/* neck */
 x.beginPath();x.ellipse(cx,cy,6.3,7.1,0,0,TAU);x.fillStyle=sk;x.fill();
 x.beginPath();x.moveTo(5.2,-52.6);x.quadraticCurveTo(5.6,-49.6,2.6,-48.6);x.quadraticCurveTo(-.5,-48.6,-1,-50.5);x.fillStyle=sk;x.fill();/* jaw */
 x.save();x.beginPath();x.ellipse(cx,cy,6.3,7.1,0,0,TAU);x.clip();x.fillStyle='rgba(0,0,0,.2)';x.fillRect(-7,-63,4.8,16);x.fillStyle='rgba(255,255,255,.16)';x.beginPath();x.ellipse(3,-58.5,3,2.2,0,0,TAU);x.fill();x.restore();
 x.beginPath();x.moveTo(6.2,-57);x.quadraticCurveTo(8.4,-54.6,6.4,-53.8);x.fillStyle=sk;x.fill();x.strokeStyle='rgba(0,0,0,.28)';x.lineWidth=.6;x.stroke();/* nose */
 el(x,-2,-55,1.7,2.3,sh(sk,-.08));x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=.55;x.beginPath();x.arc(-1.9,-55,1,.4*Math.PI,1.6*Math.PI,true);x.stroke();/* ear */
 const ey=-56.6,es=o.stern?.8:.88;el(x,3.8,ey,1.4*es,1.55*es,'#fff');el(x,o.look<0?3.4:4.15,ey+.12,.8*es,.9*es,'#140a06');el(x,o.look<0?3.2:3.95,ey-.15,.24,.24,'#fff');x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=.45;x.beginPath();x.moveTo(2.4,ey-1.3*es);x.quadraticCurveTo(3.8,ey-2*es,5.2,ey-1.2*es);x.stroke();/* eye + lid */
 el(x,6.15,ey+.1,.32,.62,'#140a06');/* far eye peeking */
 x.strokeStyle=sh(sk,-.55);x.lineWidth=1.05;x.lineCap='round';x.beginPath();if(o.stern){x.moveTo(2.2,-59);x.lineTo(5.2,-58.4)}else{x.moveTo(2.2,-58.8);x.quadraticCurveTo(3.8,-60.1,5.4,-59.3)}x.stroke();/* brow */
 if(o.mouth==='o'){el(x,4.7,-51.9,1.1,1.4,'#3a0d0d');x.fillStyle='rgba(255,255,255,.8)';x.fillRect(4,-53.1,1.4,.5)}
 else if(o.mouth==='smile'){x.strokeStyle='#3a0d0d';x.lineWidth=.8;x.beginPath();x.moveTo(3.4,-52.6);x.quadraticCurveTo(4.9,-51.3,6,-52.5);x.stroke()}
 else{x.strokeStyle='#3a0d0d';x.lineWidth=.8;x.beginPath();x.moveTo(3.6,-52.2);x.lineTo(5.9,-52.4);x.stroke()}
 if(o.stache){x.fillStyle=o.hc;x.beginPath();x.moveTo(3.2,-53.1);x.quadraticCurveTo(5.4,-54.2,7,-53.2);x.quadraticCurveTo(5.4,-52.4,3.2,-53.1);x.fill()}
 if(o.beard){x.fillStyle=o.hc;x.globalAlpha=.85;x.beginPath();x.moveTo(-1,-53);x.quadraticCurveTo(-.5,-49,2.6,-48.4);x.quadraticCurveTo(5.4,-48.8,5.7,-51.6);x.quadraticCurveTo(4,-50.6,2,-51.2);x.quadraticCurveTo(.6,-52.6,-1,-53);x.fill();x.globalAlpha=1}}

/* ---------- hair styles (side view) ---------- */
function hairSide(x,p,hc,run,top){const st=p.hair|0,v=p._v;x.fillStyle=hc;x.strokeStyle=hc;
 const cap=(ext)=>{x.beginPath();x.moveTo(5.4,-59.6);x.quadraticCurveTo(3,-63.6,-1.6,-62.8);x.quadraticCurveTo(-6.9,-61.4,-6.6,-55);x.quadraticCurveTo(-6.4,-51.6,-4.4,-50.4+ext);x.lineTo(-3.2,-53.6);x.quadraticCurveTo(-3.5,-58,.5,-59.2);x.quadraticCurveTo(3.4,-59.6,5.4,-59.6);x.fill()};
 if(st===0){/* fade with a line-up */x.globalAlpha=.42;cap(0);x.globalAlpha=1;x.beginPath();x.moveTo(5.2,-59.4);x.quadraticCurveTo(2.6,-64.4,-2,-63.4);x.quadraticCurveTo(-6,-62.4,-6.3,-58.4);x.lineTo(-3.4,-58.6);x.quadraticCurveTo(-1,-60,1.4,-59.8);x.closePath();x.fill();x.fillStyle='rgba(255,255,255,.14)';x.beginPath();x.ellipse(0,-62.6,3,.9,0,0,TAU);x.fill()}
 else if(st===1){/* afro puffs */cap(0);for(const[px,py,pr]of[[-.6,-63.6,4.2],[-6,-60.4,4]]){el(x,px,py,pr,pr*.95,hc);x.fillStyle='rgba(255,255,255,.1)';x.beginPath();x.arc(px-1,py-1.2,pr*.55,0,TAU);x.fill();x.fillStyle=hc}
  x.fillStyle=pick(CAPC,v);x.fillRect(-3.4,-61.2,2.6,1.6)}
 else if(st===2){/* locs */cap(0);x.lineCap='round';for(let k=0;k<7;k++){const sx=-5.8+k*1.4,sy=-61.5+Math.abs(k-3)*.5,ex=sx-2.5-k*.3+run*1.6,ey=-45.5-(k%3)*1.4;x.lineWidth=1.9;x.strokeStyle=hc;x.beginPath();x.moveTo(sx,sy);x.quadraticCurveTo(sx-2.6,sy+7,ex,ey);x.stroke();if(v>.5){x.strokeStyle='#c8963c';x.beginPath();x.moveTo(ex+.3,ey-2.2);x.lineTo(ex,ey);x.stroke()}}
  x.strokeStyle='rgba(255,255,255,.12)';x.lineWidth=.5;x.beginPath();x.moveTo(-4,-61);x.quadraticCurveTo(-6.5,-55,-7.5,-48);x.stroke()}
 else if(st===3){if(v<.5){/* fitted cap, brim forward or back */const cc=pick(CAPC,hash(v*9));cap(-1);x.fillStyle=cc;x.beginPath();x.moveTo(-6.4,-57.6);x.quadraticCurveTo(-6.6,-64.8,.2,-64.6);x.quadraticCurveTo(6,-64.4,6.4,-58.4);x.closePath();x.fill();
   x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.moveTo(-6.4,-57.6);x.quadraticCurveTo(-6.6,-64.8,-1.6,-64.6);x.lineTo(-2.6,-57.8);x.fill();x.fillStyle='rgba(255,255,255,.22)';x.beginPath();x.ellipse(2.2,-62.8,2.4,1,0,0,TAU);x.fill();
   x.fillStyle=sh(cc,-.35);if(v<.25){x.beginPath();x.moveTo(5,-58.6);x.quadraticCurveTo(10.5,-58.6,11.4,-57.4);x.lineTo(5.4,-57.2);x.fill()}else{x.beginPath();x.moveTo(-5.4,-58.6);x.quadraticCurveTo(-10.8,-59,-11.6,-57.6);x.lineTo(-5.6,-57.4);x.fill()}
   el(x,.2,-64.6,1,.6,sh(cc,-.3));x.fillStyle=cc==='#f4f4f4'||cc==='#ffcf3a'?'#151515':'#f4f4f4';x.font='bold 3.2px Anton,Impact,sans-serif';x.textAlign='center';x.fillText(['A','EA','Z6','404'][p.ph*10%4|0],2.8,-60.2)}
  else{/* durag with the tail */const dc=pick(DURAG,hash(v*7));x.fillStyle=dc;x.beginPath();x.moveTo(5.6,-58.6);x.quadraticCurveTo(4.4,-64.6,-1.4,-63.8);x.quadraticCurveTo(-7.2,-62.6,-6.8,-55.6);x.quadraticCurveTo(-6.6,-52.6,-4.6,-51.6);x.lineTo(-3,-55);x.quadraticCurveTo(-1,-58,5.6,-58.6);x.fill();
   x.strokeStyle=sh(dc,.35);x.lineWidth=.6;x.beginPath();x.moveTo(4.6,-61);x.quadraticCurveTo(-1,-65.6,-6,-58);x.stroke();x.fillStyle='rgba(255,255,255,.28)';x.beginPath();x.ellipse(1.2,-62.4,2.6,.9,-.2,0,TAU);x.fill();
   x.fillStyle=dc;x.beginPath();x.moveTo(-5.6,-55);x.quadraticCurveTo(-11,-53+run*2,-13.4,-47+run*3);x.lineTo(-11.6,-46.4+run*3);x.quadraticCurveTo(-9,-51+run*2,-4.6,-52.4);x.fill();x.fillStyle=sh(dc,-.3);x.beginPath();x.moveTo(-5.4,-53.6);x.quadraticCurveTo(-10,-51+run*2,-11.6,-46.4+run*3);x.lineTo(-10.4,-46.6+run*3);x.quadraticCurveTo(-8.6,-50.6+run*2,-4.8,-52.4);x.fill()}}
 else{/* cornrow braids into a bun */cap(0);x.strokeStyle='rgba(255,255,255,.2)';x.lineWidth=.5;for(let k=0;k<4;k++){x.beginPath();x.moveTo(5-k*.6,-59.8-k*.9);x.quadraticCurveTo(-1,-63.6+k*.6,-5.6,-58+k*1.6);x.stroke()}
  el(x,-5.2,-63,3.6,3.3,hc);x.strokeStyle='rgba(255,255,255,.16)';x.lineWidth=.6;x.beginPath();x.arc(-5.2,-63,2.2,3.6,5.6);x.stroke();if(v>.6){x.fillStyle=pick(CAPC,v*3);x.fillRect(-4.2,-61.2,1.4,2)}}}

/* ---------- the person (side view) ---------- */
function person(x,X,Y,h,p,t){if(!p)p={};t=t||0;const s=h/60,ph=p.ph||0,w=t*12+ph,run=Math.sin(w),run2=Math.cos(w);
 if(!p._ok){const r=Math.random;p._ok=1;if(p._v===undefined)p._v=r();if(!p.sk)p.sk=pick(SKIN,r());if(!p.pa)p.pa=pick(PANTS,r());if(!p.sh)p.sh=pick(SHOE,r());if(p.top!=='hood'&&p.top!=='tee'&&p.top!=='puff'){const q=r();p.top=q<.42?'hood':q<.75?'tee':'puff'}p.bt=PANTS.indexOf(p.pa)>=0&&PANTS.indexOf(p.pa)<3?'jean':'jog';if(!p.hc)p.hc=pick(HAIRC,r());p.chain=r()<.35;p.bag=r()<.18}
 const c=p.c||'#ff2d55',sk=p.sk,hc=p.hc||'#120a06',bob=Math.abs(run)*.9;
 x.save();x.translate(X,Y);if(p.flip)x.scale(-1,1);x.scale(s,s);x.lineCap='round';x.lineJoin='round';
 el(x,0,0,14,3.1,'rgba(0,0,0,.36)');el(x,0,0,8,1.8,'rgba(0,0,0,.25)');
 x.translate(0,-bob);
 const sf=(fx,fy,l)=>sneaker(x,fx,fy+bob,p.sh,l);
 /* back arm + back leg (in shade) */
 const sleeve=p.top==='tee'?c:c,th=p.top==='puff'?6.6:5.4;
 arm(x,-.6,-45.5,-run*.75,.55+Math.max(0,run)*.4,sleeve,sk,p.top,true,th);
 leg(x,-1,run,run2,1,p.pa,p.bt,sf,true);
 leg(x,1,run,run2,1,p.pa,p.bt,sf,false);
 /* torso */
 x.save();x.beginPath();x.moveTo(-1.6,-50.2);x.quadraticCurveTo(-6.8,-49.4,-7,-43);x.quadraticCurveTo(-7.4,-35,-6.4,-28.4);x.lineTo(5.8,-28.4);x.quadraticCurveTo(7.4,-36,7,-42.6);x.quadraticCurveTo(6.6,-49.2,2.2,-50.2);x.closePath();
 if(p.top==='puff'){x.lineWidth=2.2;x.strokeStyle=sh(c,-.4);x.stroke()}x.fillStyle=c;x.fill();x.clip();
 x.fillStyle='rgba(0,0,0,.26)';x.fillRect(-8,-52,5.2,26);x.fillStyle='rgba(255,255,255,.17)';x.beginPath();x.ellipse(3.6,-44.5,3,6.5,.1,0,TAU);x.fill();
 if(p.top==='hood'){x.fillStyle=sh(c,-.22);x.fillRect(-8,-31.4,16,3);x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=.6;rr(x,.4,-37.5,6.6,5.6,1.6);x.stroke();x.fillStyle='rgba(0,0,0,.12)';x.fill();x.strokeStyle='rgba(0,0,0,.25)';x.beginPath();x.moveTo(6.2,-49);x.lineTo(6.4,-31.5);x.stroke()}
 else if(p.top==='puff'){x.strokeStyle=sh(c,-.32);x.lineWidth=.9;for(let k=0;k<4;k++){const yy=-46+k*4.6;x.beginPath();x.moveTo(-7.5,yy);x.quadraticCurveTo(0,yy+1.4,7.5,yy);x.stroke()}x.fillStyle='rgba(255,255,255,.18)';for(let k=0;k<4;k++){x.beginPath();x.ellipse(2.4,-44+k*4.6,3.4,.9,0,0,TAU);x.fill()}x.strokeStyle='rgba(30,30,30,.6)';x.lineWidth=.7;x.beginPath();x.moveTo(6.4,-49);x.lineTo(6.2,-29);x.stroke()}
 else{x.fillStyle=sh(c,-.2);x.fillRect(-8,-30,16,1.6);x.fillStyle=c==='#f2f2f2'||c==='#f4f4f4'||c==='#ffcf3a'||c==='#39ff14'||c==='#2ee6ff'?'rgba(20,20,20,.75)':'rgba(255,255,255,.82)';x.font='bold 5.4px Anton,Impact,sans-serif';x.textAlign='center';x.fillText(['ATL','404','Z6','EA','SLIME'][(p.hair|0)%5],2.2,-37.6)}
 x.restore();
 x.fillStyle=sh(p.pa,-.15);rr(x,-6.6,-29.6,12.6,3.2,1.2);x.fill();x.fillStyle='rgba(0,0,0,.35)';x.fillRect(-6.4,-29.6,12.4,.8);/* waist */
 if(p.top==='hood'){el(x,-3.6,-49.6,4.2,2.6,sh(c,-.18));x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=.6;x.beginPath();x.ellipse(-3.6,-49.6,4.2,2.6,0,0,TAU);x.stroke();x.strokeStyle='#f4f4f4';x.lineWidth=.8;x.beginPath();x.moveTo(3.4,-49.2);x.lineTo(3.8+run*.4,-42.6);x.moveTo(5,-49);x.lineTo(5.4+run*.4,-43.2);x.stroke();el(x,3.8+run*.4,-42.4,.6,.8,'#ddd');el(x,5.4+run*.4,-43,.6,.8,'#ddd')}
 else if(p.top==='puff'){x.fillStyle=sh(c,-.12);rr(x,-2.6,-52,7.8,4.6,2);x.fill();x.strokeStyle=sh(c,-.4);x.lineWidth=.6;x.stroke()}
 else{x.strokeStyle=sh(c,-.3);x.lineWidth=1.1;x.beginPath();x.arc(.6,-50,2.8,.1,Math.PI-.1);x.stroke()}
 if(p.bag){x.strokeStyle='#111';x.lineWidth=1.2;x.beginPath();x.moveTo(-3,-49);x.lineTo(4.8,-33);x.stroke();x.fillStyle='#1a1a1a';rr(x,-8.6,-40,4.4,7,1.6);x.fill()}
 x.save();x.translate(0,-49);x.scale(.9,.9);x.translate(0,49);/* round 4: head ~1/6 of the body */
 headSide(x,sk,{mouth:p.mood==='calm'?'smile':'o',look:p.look||1,hc});
 hairSide(x,p,hc,run);x.restore();
 if(p.chain&&p.top!=='puff'){x.strokeStyle='#ffcf3a';x.lineWidth=.9;x.setLineDash([.9,.5]);x.beginPath();x.moveTo(-.6,-49.4);x.quadraticCurveTo(2.4,-43.4,5.6,-48.6);x.stroke();x.setLineDash([]);el(x,3.2,-44.6,1.2,1.4,'#ffcf3a');el(x,2.9,-45,.4,.5,'#fff7c0')}
 /* front arm */arm(x,.4,-45.5,run*.75,.55+Math.max(0,-run)*.4,c,sk,p.top,false,th);
 if(p.top==='tee'){}
 x.restore()}
person._v2=1;

/* ================= POLICE ================= */
const NAVY='#1f2f62',NAVYD='#121c40',NAVYL='#344a8c',PANT='#151c36',BELT='#0a0a0c',GOLD='#f2c230',SILV='#d8dde4';
function badgeShape(x,X,Y,r){x.save();x.translate(X,Y);x.fillStyle=GOLD;x.beginPath();for(let i=0;i<14;i++){const a=-Math.PI/2+i*Math.PI/7,rad=i%2?r*.62:r;x.lineTo(Math.cos(a)*rad,Math.sin(a)*rad)}x.closePath();x.fill();x.strokeStyle='#8a6410';x.lineWidth=.35;x.stroke();el(x,0,0,r*.38,r*.38,'#b8860b');el(x,-r*.28,-r*.3,r*.22,r*.18,'rgba(255,255,230,.9)');x.restore()}
function patch(x,X,Y,a,b){x.save();x.translate(X,Y);el(x,0,0,a,b,GOLD);el(x,0,0,a*.78,b*.8,'#1a3d8f');el(x,0,-b*.15,a*.4,b*.35,'rgba(255,255,255,.5)');x.restore()}
function lensGlow(x,X,Y,r,on){x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,'rgba(255,252,230,'+(on?.95:.6)+')');g.addColorStop(.3,'rgba(255,240,190,.45)');g.addColorStop(1,'rgba(255,230,160,0)');x.fillStyle=g;x.beginPath();x.arc(X,Y,r,0,TAU);x.fill();x.restore()}
function capSide(x){/* peaked police cap, side view, visor forward */x.fillStyle=NAVYD;x.beginPath();x.moveTo(-7.4,-62.4);x.quadraticCurveTo(-8.2,-66.6,-1,-67);x.quadraticCurveTo(8.6,-67.4,8.8,-63.2);x.lineTo(6.4,-60.4);x.lineTo(-6,-59.8);x.closePath();x.fill();
 x.fillStyle=NAVY;x.beginPath();x.moveTo(-6.6,-63.4);x.quadraticCurveTo(-6.6,-66.2,-.6,-66.4);x.quadraticCurveTo(7.4,-66.6,8,-63.6);x.closePath();x.fill();x.fillStyle='rgba(255,255,255,.14)';x.beginPath();x.ellipse(2,-65.6,3.6,.8,0,0,TAU);x.fill();
 x.fillStyle='#0a0a0e';rr(x,-6.2,-61.6,12.6,2.6,.8);x.fill();x.fillStyle=GOLD;x.fillRect(-6,-61.1,12.2,.45);/* band + gold cord */
 x.fillStyle='#050608';x.beginPath();x.moveTo(5,-59.8);x.quadraticCurveTo(10.6,-60.4,11.6,-58.6);x.quadraticCurveTo(8.6,-57.6,5.2,-58.4);x.closePath();x.fill();x.fillStyle='rgba(255,255,255,.4)';x.beginPath();x.ellipse(8.6,-59.5,2,.35,-.08,0,TAU);x.fill();/* visor */
 badgeShape(x,5.4,-63.6,1.5)}
function capFront(x,b){x.fillStyle=NAVYD;x.beginPath();x.moveTo(-8.6*b,-63);x.quadraticCurveTo(-9.6*b,-67.4,0,-67.8);x.quadraticCurveTo(9.6*b,-67.4,8.6*b,-63);x.lineTo(6.6,-60.4);x.lineTo(-6.6,-60.4);x.closePath();x.fill();
 x.fillStyle=NAVY;x.beginPath();x.moveTo(-8*b,-63.4);x.quadraticCurveTo(-8.4*b,-66.8,0,-67.2);x.quadraticCurveTo(8.4*b,-66.8,8*b,-63.4);x.closePath();x.fill();x.fillStyle='rgba(255,255,255,.13)';x.beginPath();x.ellipse(-2,-66,4,.8,0,0,TAU);x.fill();
 x.fillStyle='#0a0a0e';rr(x,-6.7,-62,13.4,2.8,.8);x.fill();x.fillStyle=GOLD;x.fillRect(-6.4,-61.4,12.8,.45)}
function visorFront(x){x.fillStyle='#050608';x.beginPath();x.moveTo(-6.8,-59.6);x.quadraticCurveTo(0,-56,6.8,-59.6);x.quadraticCurveTo(0,-58.4,-6.8,-59.6);x.fill();x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.ellipse(-1.6,-58.5,2.6,.35,0,0,TAU);x.fill()}
function headFront(x,sk,o){x.fillStyle=sh(sk,-.12);x.fillRect(-2.4,-51,4.8,4.6);x.fillStyle='rgba(0,0,0,.16)';x.fillRect(.6,-51,1.8,4.6);
 el(x,-6.1,-55.2,1.5,2.2,sh(sk,-.06));el(x,6.1,-55.2,1.5,2.2,sh(sk,-.18));
 x.beginPath();x.ellipse(0,-55,5.9,6.9,0,0,TAU);x.fillStyle=sk;x.fill();x.save();x.clip();x.fillStyle='rgba(0,0,0,.18)';x.fillRect(1.6,-63,6,16);x.fillStyle='rgba(255,255,255,.14)';x.beginPath();x.ellipse(-2.2,-58.4,2.6,2,0,0,TAU);x.fill();x.restore();
 if(o.hc){x.fillStyle=o.hc;x.beginPath();x.moveTo(-5.9,-56.4);x.quadraticCurveTo(-6.2,-60.5,-4.4,-61);x.lineTo(-4.6,-57.4);x.closePath();x.fill();x.beginPath();x.moveTo(5.9,-56.4);x.quadraticCurveTo(6.2,-60.5,4.4,-61);x.lineTo(4.6,-57.4);x.closePath();x.fill()}
 for(const ex of[-2.3,2.3]){el(x,ex,-56,1.35,1.5,'#fff');el(x,ex+(o.look||0)*.3,-55.8,.8,.92,'#140a06');el(x,ex-.25,-56.2,.27,.27,'#fff')}
 x.strokeStyle=sh(sk,-.55);x.lineWidth=1;x.beginPath();x.moveTo(-3.6,-58.4);x.lineTo(-1,-58.9+(o.stern?.6:0));x.moveTo(3.6,-58.4);x.lineTo(1,-58.9+(o.stern?.6:0));x.stroke();
 x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=.6;x.beginPath();x.moveTo(.2,-55.4);x.quadraticCurveTo(1,-53.4,-.4,-53.2);x.stroke();
 if(o.mouth==='o'){el(x,0,-51.7,1.3,1.5,'#3a0d0d')}else{x.strokeStyle='#3a0d0d';x.lineWidth=.8;x.beginPath();x.moveTo(-1.6,-51.8);x.quadraticCurveTo(0,-51.2,1.6,-51.8);x.stroke()}
 if(o.stache){x.fillStyle=o.hc;x.beginPath();x.moveTo(-2.6,-52.4);x.quadraticCurveTo(0,-53.8,2.6,-52.4);x.quadraticCurveTo(0,-52,-2.6,-52.4);x.fill()}
 if(o.beard){x.fillStyle=o.hc;x.globalAlpha=.85;x.beginPath();x.moveTo(-5.6,-54);x.quadraticCurveTo(-5,-48.6,0,-48.2);x.quadraticCurveTo(5,-48.6,5.6,-54);x.quadraticCurveTo(3.6,-51,0,-50.6);x.quadraticCurveTo(-3.6,-51,-5.6,-54);x.fill();x.globalAlpha=1}}
function cop(x,X,Y,h,o){o=o||{};const t=o.t||0,ph=o.ph||0,view=o.view||'side',amp=o.run?1.12:1,wph=o.walk!==undefined?o.walk:t*9+ph,run=Math.sin(wph),run2=Math.cos(wph);
 const hs=hash(ph*3.7+1),sk=o.sk||pick(SKIN,hash(ph*1.3+.2)),hc=pick(HAIRC,hs),b=o.build||(.94+hash(ph*5.1)*.2),stache=hs>.62,beard=hs<.18,L=o.lights||['#ff2d3c','#2d7bff'],blink=((t+ph)*6|0)%2;
 const s=h/62;let lens=null;x.save();x.translate(X,Y);const fl=o.flip?-1:1;x.scale(s*fl,s);x.lineCap='round';x.lineJoin='round';
 el(x,0,0,13*b,3.1,'rgba(0,0,0,.4)');el(x,0,0,7,1.8,'rgba(0,0,0,.25)');
 const bob=Math.abs(run)*.8*amp;x.translate(0,-bob);if(o.run&&view==='side')x.rotate(.08);
 if(view==='side'){
  const bf=(fx,fy,l)=>boot(x,fx,fy+bob,l);
  /* back arm */const ba=o.light?-.15:-run*.7*amp;arm(x,-.8,-45.8,ba,.5+Math.max(0,run)*.35,NAVY,sk,'long',true,6.4);
  leg(x,-1,run,run2,amp,PANT,'cop',bf,true);leg(x,1,run,run2,amp,PANT,'cop',bf,false);
  /* gold stripe down the front trouser */
  /* torso */x.save();x.beginPath();x.moveTo(-1.8,-50.4);x.quadraticCurveTo(-7.6*b,-49.8,-7.8*b,-43);x.quadraticCurveTo(-8*b,-35,-7*b,-28.6);x.lineTo(6.8*b,-28.6);x.quadraticCurveTo(8.4*b,-36,8*b,-42.4);x.quadraticCurveTo(7.6*b,-49.6,2.4,-50.4);x.closePath();x.fillStyle=NAVY;x.fill();x.clip();
  x.fillStyle='rgba(0,0,0,.3)';x.fillRect(-9,-52,5.6,26);x.fillStyle='rgba(255,255,255,.14)';x.beginPath();x.ellipse(4,-44,3.2,6.4,.1,0,TAU);x.fill();
  x.strokeStyle='rgba(0,0,0,.4)';x.lineWidth=.6;x.beginPath();x.moveTo(6.6*b,-49.6);x.lineTo(6.6*b,-31);x.stroke();for(let k=0;k<4;k++)el(x,6.9*b,-47+k*4.2,.45,.45,'#c9ced6');/* placket + buttons */
  x.fillStyle=NAVYD;rr(x,1.6,-43.8,5,4.2,1);x.fill();x.strokeStyle='rgba(255,255,255,.12)';x.lineWidth=.4;x.stroke();/* pocket */
  x.restore();
  badgeShape(x,4.6,-46.2,2.2);x.fillStyle=SILV;rr(x,1.8,-38.6,4.6,1.4,.4);x.fill();x.fillStyle='#333';x.fillRect(2.4,-38.2,3.4,.5);/* badge + name tag */
  /* collar */x.fillStyle=NAVYD;x.beginPath();x.moveTo(-2.4,-50.6);x.lineTo(3.4,-50.8);x.lineTo(4.6,-48.4);x.lineTo(1.2,-49.2);x.closePath();x.fill();
  /* radio on the shoulder, coiled cord down to the belt */x.strokeStyle='#0b0b0b';x.lineWidth=.7;x.beginPath();for(let k=0;k<10;k++){x.lineTo(-1.4+Math.sin(k*2.2)*.9,-46+k*1.6)}x.stroke();x.fillStyle='#101114';rr(x,-3.4,-50.2,4.2,5.6,1);x.fill();x.fillStyle='#2a2c31';x.fillRect(-2.9,-49.4,3.2,2);x.fillStyle='#101114';x.fillRect(-2.6,-53.6,1.1,3.6);x.fillStyle=blink?L[0]:L[1];x.beginPath();x.arc(-.3,-45.6,.75,0,TAU);x.fill();
  /* duty belt (no holster): buckle, keepers, cuff case, glove pouch */x.fillStyle=BELT;rr(x,-7.6*b,-31.4,14.8*b,3.6,.8);x.fill();x.fillStyle='rgba(255,255,255,.18)';x.fillRect(-7.4*b,-31.2,14.4*b,.5);x.fillStyle=SILV;rr(x,4.8*b,-31,2.4,2.8,.5);x.fill();x.fillStyle='#111';rr(x,-8.4*b,-31.8,3.6,5.2,1);x.fill();x.fillStyle='#1d1d22';rr(x,-1.4,-31,3.2,4.2,.8);x.fill();el(x,.2,-29.6,.4,.4,SILV);el(x,-6.6*b,-29.6,.4,.4,SILV);
  /* head + cap (scaled to real proportions) */x.save();x.translate(0,-49.5);x.scale(.86,.86);x.translate(0,49.5);headSide(x,sk,{stern:1,mouth:o.alert?'o':'flat',look:1,stache,beard,hc});x.fillStyle=hc;x.globalAlpha=.6;x.beginPath();x.moveTo(-6.2,-58);x.quadraticCurveTo(-6.8,-53.6,-4.4,-51.4);x.lineTo(-3.4,-55);x.closePath();x.fill();x.globalAlpha=1;capSide(x);x.restore();
  /* front arm + shoulder patch */let hand;
  if(o.light){hand=arm(x,.6,-45.8,.95,.35,NAVY,sk,'long',false,6.4);const fx=hand[0],fy=hand[1];x.save();x.translate(fx,fy);x.fillStyle='#0e0f12';rr(x,-3.4,-1.6,10.4,3.2,1.2);x.fill();x.fillStyle='#2b2d33';rr(x,6,-2.6,3.4,5.2,1);x.fill();x.fillStyle='rgba(255,255,255,.35)';x.fillRect(-2.8,-1.3,9,.6);x.fillStyle='#c9ced6';x.fillRect(5.4,-1.7,.7,3.4);x.fillStyle='#fffbe6';x.fillRect(9.2,-2.2,.9,4.4);x.restore();
   el(x,fx,fy,2.5,2.6,sk);el(x,fx+.6,fy-1.2,1.2,.9,sh(sk,.12));lens={lx:fx+10,ly:fy}}
  else if(o.stop){hand=arm(x,.6,-45.8,2.35,.55,NAVY,sk,'long',false,6.4);const[hx,hy]=hand;x.fillStyle=sk;rr(x,hx-1.6,hy-5.4,3.4,5.6,1.4);x.fill();x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=.5;x.stroke();for(let k=0;k<3;k++){x.beginPath();x.moveTo(hx-.9+k*1.1,hy-4.6);x.lineTo(hx-.9+k*1.1,hy-2.6);x.stroke()}}
  else hand=arm(x,.6,-45.8,run*.7*amp,.5+Math.max(0,-run)*.35,NAVY,sk,'long',false,6.4);
  patch(x,1.6+(o.stop?1.2:o.light?1.6:Math.sin(run*.7)*1.2),-42.6,1.7,2.2)}
 else{/* front (facing the viewer) or back */const front=view==='front';const lift=(k)=>Math.max(0,k*run)*3.2*amp;
  for(const k of[-1,1]){const ly=lift(k),fx=k*4.2;x.fillStyle='rgba(0,0,0,.5)';rr(x,fx-3.9,-29,7.8,27.6-ly,2.4);x.fill();x.fillStyle=k<0?PANT:sh(PANT,-.25);rr(x,fx-3.3,-29,6.6,27-ly,2.2);x.fill();x.fillStyle='rgba(255,255,255,.1)';x.fillRect(fx-2.4,-27,1.1,23-ly);x.fillStyle='rgba(0,0,0,.3)';x.fillRect(fx-3.3,-16-ly*.5,6.6,.8);/* knee crease */
   x.fillStyle='#050507';rr(x,fx-3.8,-4.4-ly,7.6,4.4,2.2);x.fill();if(front){el(x,fx-.8,-3.6-ly,1.8,.7,'rgba(255,255,255,.4)')}}
  /* torso */x.save();x.beginPath();x.moveTo(-3,-50.6);x.quadraticCurveTo(-10.8*b,-50.2,-11*b,-45.6);x.quadraticCurveTo(-10*b,-37,-8.4*b,-29);x.lineTo(8.4*b,-29);x.quadraticCurveTo(10*b,-37,11*b,-45.6);x.quadraticCurveTo(10.8*b,-50.2,3,-50.6);x.closePath();x.fillStyle=NAVY;x.fill();x.clip();
  x.fillStyle='rgba(0,0,0,.28)';x.fillRect(3*b,-52,10,26);x.fillStyle='rgba(255,255,255,.12)';x.beginPath();x.ellipse(-4.6*b,-44,3.4,6,0,0,TAU);x.fill();
  if(front){x.strokeStyle='rgba(0,0,0,.45)';x.lineWidth=.6;x.beginPath();x.moveTo(0,-49);x.lineTo(0,-31);x.stroke();for(let k=0;k<4;k++)el(x,.9,-46.6+k*4.2,.45,.45,'#c9ced6');
   x.fillStyle=NAVYD;rr(x,-7.6*b,-44.6,5.2,4.4,1);x.fill();rr(x,2.4*b,-44.6,5.2,4.4,1);x.fill();x.fillStyle=SILV;rr(x,-7.2*b,-39.2,4.6,1.3,.4);x.fill();x.fillStyle='#333';x.fillRect(-6.6*b,-38.8,3.4,.45)}
  else{x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=.6;x.beginPath();x.moveTo(-10*b,-45);x.quadraticCurveTo(0,-43,10*b,-45);x.moveTo(0,-43.6);x.lineTo(0,-31);x.stroke();x.fillStyle='rgba(235,240,255,.88)';x.font='bold 4.4px Anton,Impact,sans-serif';x.textAlign='center';x.fillText('POLICE',0,-37.2)}
  x.restore();
  if(front){badgeShape(x,5*b,-46.8,2.3);x.fillStyle=NAVYD;x.beginPath();x.moveTo(-3.4,-50.8);x.lineTo(0,-46.8);x.lineTo(3.4,-50.8);x.lineTo(1.6,-50.8);x.lineTo(0,-48.6);x.lineTo(-1.6,-50.8);x.fill()}
  /* radio on the officer's right shoulder */const rx=front?-6.4*b:6.4*b;x.fillStyle='#101114';rr(x,rx-2,-50.6,4,5,1);x.fill();x.fillStyle='#2a2c31';x.fillRect(rx-1.5,-49.8,3,1.8);x.fillStyle='#101114';x.fillRect(rx+(front?-1.6:.6),-54,1,3.6);x.fillStyle=blink?L[0]:L[1];x.beginPath();x.arc(rx+1,-46.3,.7,0,TAU);x.fill();
  if(front){x.strokeStyle='#0b0b0b';x.lineWidth=.6;x.beginPath();for(let k=0;k<9;k++)x.lineTo(rx+.4+Math.sin(k*2.2)*.8,-45.6+k*1.6);x.stroke()}
  /* duty belt (no holster) */x.fillStyle=BELT;rr(x,-9*b,-31.6,18*b,3.8,.9);x.fill();x.fillStyle='rgba(255,255,255,.16)';x.fillRect(-8.8*b,-31.4,17.6*b,.5);if(front){x.fillStyle=SILV;rr(x,-1.7,-31.3,3.4,3.2,.6);x.fill();x.fillStyle=BELT;x.fillRect(-.9,-30.5,1.8,1.6)}
  x.fillStyle='#16161a';rr(x,-8.6*b,-31,3.6,4.6,.9);x.fill();rr(x,5*b,-31,3.6,4.6,.9);x.fill();if(!front){rr(x,-2.2,-31,4.4,4,.9);x.fill()}el(x,-6.8*b,-29.4,.4,.4,SILV);el(x,6.8*b,-29.4,.4,.4,SILV);
  /* arms */const sw=run*2.2*amp;
  const sideArm=(k,dy,holding)=>{const sx=k*10*b,ex=k*11.4*b,hy=-31+dy;x.fillStyle='rgba(0,0,0,.45)';rr(x,sx-3.4+(k>0?-1:0),-48.6,6.8,hy+48.6+1.4,3);x.fill();x.fillStyle=k>0?NAVYD:NAVY;rr(x,sx-2.8+(k>0?-1:0),-48.2,5.6,hy+48.2-2,2.8);x.fill();x.fillStyle='rgba(255,255,255,.1)';x.fillRect(sx-1.6+(k>0?-1:0),-46,1,hy+40);patch(x,sx+(k>0?-1:0)*1,-44.2,1.7,2.1);el(x,ex-k*1.4,hy,2.5,2.7,k>0?sh(sk,-.15):sk)};
  if(o.light){sideArm(front?-1:1,-sw,0);const k=front?1:-1;/* the flashlight arm, bent in front of the body */
   if(front){x.fillStyle='rgba(0,0,0,.45)';rr(x,k*9.2*b-3.4,-48.6,6.8,10,3);x.fill();x.fillStyle=NAVYD;rr(x,k*9.2*b-2.8,-48.2,5.6,9,2.8);x.fill();patch(x,k*9.6*b,-44.2,1.7,2.1);x.strokeStyle='rgba(0,0,0,.5)';x.lineWidth=6.4;x.beginPath();x.moveTo(k*9*b,-40);x.lineTo(k*4.8,-36);x.stroke();x.strokeStyle=NAVYD;x.lineWidth=5.2;x.stroke();
    x.fillStyle='#16171b';rr(x,k*4.8-2.2,-38.4,4.4,4.6,1.2);x.fill();el(x,k*4.8,-36.4,2.6,2.4,sk);el(x,k*4.8,-34.6,2.6,2.1,'#2b2d33');el(x,k*4.8,-34.6,1.9,1.5,'#fff8d8');lens={lx:k*4.8,ly:-34.4}}
   else{sideArm(k,sw*.3,1);lens={lx:0,ly:-44,back:1}}}
  else{sideArm(-1,-sw,0);sideArm(1,sw,0)}
  /* head (scaled to real proportions) */x.save();x.translate(0,-49.5);x.scale(.86,.86);x.translate(0,49.5);if(front){headFront(x,sk,{stern:1,mouth:o.alert?'o':'flat',stache,beard,hc});capFront(x,b);badgeShape(x,0,-63.8,1.6);visorFront(x)}
  else{x.fillStyle=sh(sk,-.15);x.fillRect(-2.4,-51,4.8,4.6);el(x,-6.1,-55.2,1.5,2.2,sh(sk,-.12));el(x,6.1,-55.2,1.5,2.2,sh(sk,-.2));el(x,0,-55,5.9,6.9,hc);x.fillStyle=sh(sk,-.1);x.globalAlpha=.55;x.beginPath();x.ellipse(0,-50.6,4.2,2.4,0,0,TAU);x.fill();x.globalAlpha=1;x.fillStyle='rgba(255,255,255,.08)';x.beginPath();x.ellipse(-2,-57,2.4,3,0,0,TAU);x.fill();capFront(x,b)}x.restore()}
 if(lens&&!lens.back)lensGlow(x,lens.lx,lens.ly,view==='side'?7:8,1);
 if(o.alert){x.save();x.scale(fl,1);x.font='bold 15px '+(o.font||'Anton,Impact,sans-serif');x.textAlign='center';x.lineWidth=2.6;x.strokeStyle='#000';x.strokeText('!',0,-70);x.fillStyle='#ff2d3c';x.fillText('!',0,-70);x.restore()}
 x.restore();
 return lens?{x:X+lens.lx*s*fl,y:Y+(lens.ly-bob)*s,back:!!lens.back}:null}
cop._v2=1;
window.NWPerson=person;window.NWCop=cop;window.NWPeopleKit={person,cop,shade:sh};
})();
