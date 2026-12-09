/* KV-503 snake pickups (Ki's critique, Oct 17 2026): mushroom, little baggy, little bug on every snake; Rich Shooter snake eats guns + money;
   Faded (in the Booth) snake drinks and gets faded. Hand-drawn canvas sprites, no emoji. Websites by Ki. */
(function(){
const TAU=Math.PI*2;
/* f824 (Ki 4:50 AM Oct 20 "Better gun"): Rich Shooter gold gun is now a real polished-gold pistol sprite (2x), drawn vector stays as fallback */
const GG=new Image();GG.decoding='async';GG.src='img/rs-gold-pistol.webp?v=1';
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
const D={
 mush(x,s){x.fillStyle='#f3e6cf';rr(x,-s*.13,-s*.02,s*.26,s*.34,s*.08);x.fill();x.fillStyle='rgba(0,0,0,.15)';x.fillRect(-s*.13,s*.02,s*.26,s*.05);
  const g=x.createRadialGradient(-s*.1,-s*.2,s*.02,0,-s*.08,s*.38);g.addColorStop(0,'#ff6a5a');g.addColorStop(1,'#b3121b');x.fillStyle=g;x.beginPath();x.moveTo(-s*.38,0);x.quadraticCurveTo(-s*.36,-s*.36,0,-s*.38);x.quadraticCurveTo(s*.36,-s*.36,s*.38,0);x.closePath();x.fill();
  x.fillStyle='#fff';[[-.2,-.12,.06],[.05,-.26,.07],[.2,-.1,.05],[-.04,-.08,.04]].forEach(([a,b,r])=>{x.beginPath();x.arc(a*s,b*s,r*s,0,TAU);x.fill()})},
 bag(x,s){x.fillStyle='rgba(225,240,255,.55)';rr(x,-s*.28,-s*.3,s*.56,s*.6,s*.06);x.fill();x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=Math.max(1,s*.03);x.stroke();
  x.fillStyle='#3e9b2a';x.beginPath();x.ellipse(0,s*.1,s*.2,s*.14,0,0,TAU);x.fill();x.fillStyle='#62c440';for(let i=0;i<5;i++){x.beginPath();x.arc(-s*.12+i*s*.06,s*.06+(i%2)*s*.06,s*.045,0,TAU);x.fill()}
  x.fillStyle='#d4111b';x.fillRect(-s*.28,-s*.24,s*.56,s*.05);x.fillStyle='rgba(255,255,255,.7)';x.fillRect(-s*.22,-s*.18,s*.05,s*.3)},
 bug(x,s,t){const w=Math.sin(t/60)*.25;x.strokeStyle='#111';x.lineWidth=Math.max(1,s*.04);for(let i=-1;i<=1;i++){x.beginPath();x.moveTo(-s*.12,i*s*.1);x.lineTo(-s*.3,i*s*.14+w*s*.1);x.moveTo(s*.12,i*s*.1);x.lineTo(s*.3,i*s*.14-w*s*.1);x.stroke()}
  x.beginPath();x.moveTo(-s*.05,-s*.24);x.lineTo(-s*.14,-s*.36);x.moveTo(s*.05,-s*.24);x.lineTo(s*.14,-s*.36);x.stroke();
  const g=x.createLinearGradient(-s*.2,0,s*.2,0);g.addColorStop(0,'#1d6b1a');g.addColorStop(.5,'#5fe03a');g.addColorStop(1,'#1d6b1a');x.fillStyle=g;x.beginPath();x.ellipse(0,s*.04,s*.17,s*.24,0,0,TAU);x.fill();
  x.strokeStyle='rgba(0,0,0,.6)';x.beginPath();x.moveTo(0,-s*.14);x.lineTo(0,s*.28);x.stroke();x.fillStyle='#111';x.beginPath();x.arc(0,-s*.2,s*.09,0,TAU);x.fill()},
 gun(x,s){x.save();x.rotate(-.15);const g=x.createLinearGradient(0,-s*.2,0,s*.05);g.addColorStop(0,'#6b6f76');g.addColorStop(1,'#1e2024');x.fillStyle=g;rr(x,-s*.36,-s*.2,s*.72,s*.16,s*.03);x.fill();
  x.fillStyle='#16171a';x.beginPath();x.moveTo(-s*.2,-s*.05);x.lineTo(s*.04,-s*.05);x.lineTo(s*.0,s*.34);x.lineTo(-s*.2,s*.34);x.closePath();x.fill();
  x.strokeStyle='#16171a';x.lineWidth=Math.max(1,s*.04);x.beginPath();x.arc(s*.1,s*.0,s*.08,0,Math.PI);x.stroke();x.fillStyle='#ffcf3a';x.fillRect(-s*.3,-s*.16,s*.5,s*.025);x.restore()},
 cash(x,s){for(let i=2;i>=0;i--){x.fillStyle=i?'#1f6e2a':'#47b04f';rr(x,-s*.34+i*s*.03,-s*.18+i*s*.05,s*.68,s*.34,s*.04);x.fill()}
  x.strokeStyle='#bff0b0';x.lineWidth=Math.max(1,s*.025);rr(x,-s*.3,-s*.14,s*.6,s*.26,s*.03);x.stroke();x.fillStyle='#d4a017';x.fillRect(-s*.07,-s*.18,s*.14,s*.34);
  x.fillStyle='#0d3b14';x.font=`bold ${s*.24}px Anton,Impact,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText('$',-s*.2,0);x.fillText('$',s*.2,0)},
 cup(x,s){x.fillStyle='#d4111b';x.beginPath();x.moveTo(-s*.24,-s*.3);x.lineTo(s*.24,-s*.3);x.lineTo(s*.17,s*.34);x.lineTo(-s*.17,s*.34);x.closePath();x.fill();
  x.fillStyle='#f4f4f4';x.beginPath();x.ellipse(0,-s*.3,s*.24,s*.06,0,0,TAU);x.fill();x.fillStyle='#8a3cc8';x.beginPath();x.ellipse(0,-s*.29,s*.2,s*.045,0,0,TAU);x.fill();
  x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=Math.max(1,s*.02);for(let i=0;i<3;i++){x.beginPath();x.moveTo(-s*.22+i*.01*s,-s*.18+i*s*.08);x.lineTo(s*.22-i*.01*s,-s*.18+i*s*.08);x.stroke()}
  x.strokeStyle='#ffcf3a';x.lineWidth=Math.max(1.2,s*.035);x.beginPath();x.moveTo(s*.06,-s*.3);x.lineTo(s*.2,-s*.5);x.stroke()},
 bottle(x,s){const g=x.createLinearGradient(-s*.16,0,s*.16,0);g.addColorStop(0,'#5a2a08');g.addColorStop(.5,'#c0701e');g.addColorStop(1,'#5a2a08');x.fillStyle=g;rr(x,-s*.16,-s*.12,s*.32,s*.48,s*.07);x.fill();
  x.fillRect(-s*.06,-s*.36,s*.12,s*.26);x.fillStyle='#ffcf3a';x.fillRect(-s*.07,-s*.42,s*.14,s*.08);x.fillStyle='#f3e6cf';rr(x,-s*.13,0,s*.26,s*.18,s*.02);x.fill();x.fillStyle='#b3121b';x.fillRect(-s*.1,s*.06,s*.2,s*.04);
  x.fillStyle='rgba(255,255,255,.35)';x.fillRect(-s*.11,-s*.08,s*.04,s*.36)},
 /* KV-505 sprites (Ki 8:08 PM Oct 17: pickups must come off THAT album's cover) */
 blood(x,s,t){const g=x.createRadialGradient(-s*.08,s*.02,1,0,s*.06,s*.3);g.addColorStop(0,'#ff6a6a');g.addColorStop(.5,'#c0101a');g.addColorStop(1,'#5a0006');x.fillStyle=g;x.beginPath();x.moveTo(0,-s*.38);x.bezierCurveTo(s*.06,-s*.18,s*.28,0,s*.24,s*.14);x.arc(0,s*.12,s*.24,0,Math.PI);x.bezierCurveTo(-s*.28,0,-s*.06,-s*.18,0,-s*.38);x.fill();
  x.fillStyle='rgba(255,255,255,.65)';x.beginPath();x.ellipse(-s*.08,s*.06,s*.05,s*.09,-.3,0,TAU);x.fill();x.strokeStyle='rgba(255,220,220,.55)';x.lineWidth=Math.max(1,s*.025);x.beginPath();x.moveTo(0,-s*.36);x.bezierCurveTo(s*.06,-s*.16,s*.28,0,s*.24,s*.14);x.stroke()},
 knife(x,s){x.save();x.rotate(-.7);x.fillStyle='#2a1508';rr(x,-s*.42,-s*.06,s*.26,s*.12,s*.04);x.fill();x.fillStyle='#c9a24a';x.fillRect(-s*.17,-s*.1,s*.04,s*.2);
  const g=x.createLinearGradient(0,-s*.08,0,s*.08);g.addColorStop(0,'#ffffff');g.addColorStop(.5,'#b9c2cc');g.addColorStop(1,'#6b737c');x.fillStyle=g;x.beginPath();x.moveTo(-s*.13,-s*.08);x.lineTo(s*.32,-s*.06);x.quadraticCurveTo(s*.44,0,s*.42,s*.02);x.lineTo(-s*.13,s*.07);x.closePath();x.fill();
  x.fillStyle='#b3121b';x.beginPath();x.ellipse(s*.26,s*.03,s*.07,s*.03,0,0,TAU);x.fill();x.restore()},
 ggun(x,s,t){/* KV-505 (Ki 22:26-23:25 "gun in the sun... make it more visible when you got a dark background"): a real pistol shape (slide, grip at the back, trigger guard) on its own dark badge with a pulsing gold ring, so it pops on the gold guns of the cover */
  const k=.5+.5*Math.sin((t||0)/220);x.save();x.fillStyle='rgba(8,6,0,.78)';x.beginPath();x.arc(0,0,s*.5,0,TAU);x.fill();x.strokeStyle=`rgba(255,226,120,${.65+.35*k})`;x.lineWidth=Math.max(1.5,s*.055);x.shadowColor='#ffd75a';x.shadowBlur=s*(.15+.2*k);x.stroke();x.shadowBlur=0;
  if(GG.complete&&GG.naturalWidth){x.rotate(-.1);const gw=s*.9,gh=gw*GG.naturalHeight/GG.naturalWidth;x.drawImage(GG,-gw/2,-gh/2,gw,gh);x.restore();return}
  x.rotate(-.12);const body=()=>{x.beginPath();x.moveTo(-s*.38,-s*.2);x.lineTo(s*.38,-s*.2);x.lineTo(s*.38,-s*.05);x.lineTo(-s*.1,-s*.05);x.lineTo(-s*.05,s*.3);x.lineTo(-s*.27,s*.3);x.lineTo(-s*.38,-s*.05);x.closePath()};
  x.strokeStyle='#fff6d0';x.lineWidth=Math.max(1.5,s*.07);body();x.stroke();const g=x.createLinearGradient(0,-s*.2,0,s*.3);g.addColorStop(0,'#fff1a8');g.addColorStop(.35,'#f0c040');g.addColorStop(1,'#9a6408');x.fillStyle=g;body();x.fill();
  x.strokeStyle='#fff1a8';x.lineWidth=Math.max(1.2,s*.045);x.beginPath();x.arc(s*.05,-s*.05,s*.09,0,Math.PI);x.stroke();x.fillStyle='#5a3a06';x.fillRect(s*.3,-s*.17,s*.06,s*.04);x.fillStyle='rgba(255,255,255,.75)';x.fillRect(-s*.32,-s*.17,s*.55,s*.03);x.restore()},
 gskull(x,s){x.save();x.shadowColor='rgba(255,220,120,.8)';x.shadowBlur=s*.2;const g=x.createRadialGradient(-s*.1,-s*.15,1,0,-s*.05,s*.4);g.addColorStop(0,'#fff6c8');g.addColorStop(.5,'#e3b23c');g.addColorStop(1,'#7a4e08');x.fillStyle=g;x.beginPath();x.arc(0,-s*.06,s*.3,Math.PI*.9,Math.PI*2.1);x.lineTo(s*.2,s*.2);x.lineTo(s*.12,s*.3);x.lineTo(-s*.12,s*.3);x.lineTo(-s*.2,s*.2);x.closePath();x.fill();x.shadowBlur=0;
  x.fillStyle='#1a1205';x.beginPath();x.ellipse(-s*.11,-s*.04,s*.08,s*.09,0,0,TAU);x.ellipse(s*.11,-s*.04,s*.08,s*.09,0,0,TAU);x.fill();x.beginPath();x.moveTo(0,s*.06);x.lineTo(-s*.04,s*.14);x.lineTo(s*.04,s*.14);x.fill();x.restore()},
 bulb(x,s,t){const on=.75+.25*Math.sin((t||0)/180);x.save();x.fillStyle='#6b4a2a';rr(x,-s*.1,s*.12,s*.2,s*.16,s*.03);x.fill();x.strokeStyle='#3a2410';x.lineWidth=Math.max(1,s*.03);for(let i=0;i<3;i++){x.beginPath();x.moveTo(-s*.1,s*.16+i*s*.045);x.lineTo(s*.1,s*.16+i*s*.045);x.stroke()}
  x.shadowColor='#ffb84a';x.shadowBlur=s*.5*on;const g=x.createRadialGradient(0,-s*.08,1,0,-s*.05,s*.26);g.addColorStop(0,'#fffbe0');g.addColorStop(.5,`rgba(255,205,110,${on})`);g.addColorStop(1,'rgba(200,110,30,.9)');x.fillStyle=g;x.beginPath();x.arc(0,-s*.06,s*.24,Math.PI*.8,Math.PI*2.2);x.lineTo(s*.1,s*.12);x.lineTo(-s*.1,s*.12);x.closePath();x.fill();x.restore()},
 blunt(x,s,t){x.save();x.rotate(-.35);const g=x.createLinearGradient(0,-s*.07,0,s*.07);g.addColorStop(0,'#a8743e');g.addColorStop(.5,'#7a4e22');g.addColorStop(1,'#4a2c10');x.fillStyle=g;rr(x,-s*.38,-s*.065,s*.7,s*.13,s*.06);x.fill();
  x.strokeStyle='rgba(40,20,5,.6)';x.lineWidth=Math.max(1,s*.02);for(let i=0;i<5;i++){x.beginPath();x.moveTo(-s*.3+i*s*.13,-s*.06);x.lineTo(-s*.24+i*s*.13,s*.06);x.stroke()}
  x.fillStyle='#ff5a1a';x.shadowColor='#ff7a2a';x.shadowBlur=s*.25;x.beginPath();x.ellipse(s*.33,0,s*.035,s*.065,0,0,TAU);x.fill();x.shadowBlur=0;x.fillStyle='#bbb';x.beginPath();x.ellipse(s*.355,0,s*.02,s*.05,0,0,TAU);x.fill();
  x.strokeStyle='rgba(230,230,240,.55)';x.lineWidth=Math.max(1,s*.035);x.beginPath();const k=(t||0)/400;x.moveTo(s*.36,-s*.03);x.bezierCurveTo(s*.42,-s*.2+Math.sin(k)*s*.04,s*.3,-s*.3,s*.4,-s*.45+Math.cos(k)*s*.03);x.stroke();x.restore()},
 smoke(x,s,t){const k=(t||0)/600;x.save();x.fillStyle='rgba(225,228,240,.85)';for(const[a,b,r]of[[-.16,.05,.17],[.04,-.06,.2],[.2,.06,.15],[0,.12,.15],[-.05,-.2,.12]]){x.beginPath();x.arc(a*s+Math.sin(k+a*9)*s*.02,b*s,r*s,0,TAU);x.fill()}
  x.fillStyle='rgba(150,155,190,.35)';x.beginPath();x.arc(.06*s,.1*s,.14*s,0,TAU);x.fill();x.restore()}
};
window.NWFood=function(x,ch,X,Y,size,t){if(typeof ch!=='string'||ch[0]!=='\u00a7')return false;const k=ch.slice(1);if(k.slice(0,2)==='t:')return window.NWFoodT?NWFoodT(x,k.slice(2),X,Y,size*2.3):false;const f=D[k];if(!f)return false;x.save();x.translate(X,Y+Math.sin((t||0)/260+X)*size*.04);
 x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=size*.12;x.shadowOffsetY=size*.05;f(x,size*1.45,t||0);x.restore();return true};
const S='\u00a7';
/* KV-505 (Ki 8:08 PM Oct 17): no more mushrooms/baggies/bugs on every snake. Each level eats what is on ITS cover. */
try{const T=(e,food,twist,bonus)=>{e.snake.food=food;if(twist)e.snake.twist=twist;if(bonus!==undefined)e.snake.bonus=bonus};(NW.eras||[]).forEach(e=>{const sn=e.snake;if(!sn||sn.table)return;
 if(e.slug==='slimeball')return T(e,[S+'blood',S+'gun',S+'knife',S+'blood'],"Chucky's Slime: slurp the blood, grab the guns and the knives off the cover. Every 5th, Chucky drops a knife for +5.");
 if(e.slug==='rich-shooter')return T(e,[S+'ggun',S+'cash',S+'gskull',S+'ggun',S+'cash'],'Rich Shooter: grab the gold guns, stack the money and the gold skulls off the Rich Shooter cover. The diamond is +5.');
 if(e.slug==='faded-in-the-booth')return T(e,['\u{1F399}\uFE0F',S+'cash','\u{1F3A7}',S+'cash'],'Late night in the booth. Grab the mics, the headphones and the money. The gold star is +5.');
 if(e.slug==='slimerre')return T(e,['\u{1F33B}',S+'cash','\u{1F33B}'],"Sunflower Seeds: eat to grow. Don't bite yourself.");
 if(e.slug==='nudy-land')return T(e,[S+'bulb'],'Ride the haunted park after closing. Grab the marquee bulbs off the NUDY LAND sign; the Ferris wheel is +5.');
})}catch(e){}
/* Gumbo snake: the REAL food off the Gumbo cover table (cut from the cover, same source as Gumbo Drop) */
const GT=new Image();GT.decoding='async';GT.src='img/gumbo-table.webp?v=1';const GTC={"shrimpplate": [0, 0, 128, 88], "pancakes": [130, 0, 128, 76], "peachbowl": [260, 0, 128, 62], "halfpeach": [390, 0, 128, 95], "eggplant": [520, 0, 99, 128], "chicken": [621, 0, 128, 63], "beans": [751, 0, 128, 75], "sprouts": [881, 0, 128, 67], "mush": [0, 130, 128, 83], "peppers": [130, 130, 128, 91], "fries": [260, 130, 84, 128], "wine": [346, 130, 45, 128], "money": [393, 130, 128, 95], "gun": [523, 130, 95, 128], "bullets": [620, 130, 128, 91], "gumbobowl": [750, 130, 128, 85], "bag": [880, 130, 118, 128]};
const GTK=Object.keys(GTC);D.t=null;
window.NWFoodT=function(x,k,X,Y,S){const c=GTC[k];if(!c||!GT.complete||!GT.naturalWidth)return false;const sc=S/Math.max(c[2],c[3]);const w=c[2]*sc,h=c[3]*sc;x.save();x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=S*.15;x.shadowOffsetY=S*.06;x.drawImage(GT,c[0],c[1],c[2],c[3],X-w/2,Y-h/2,w,h);x.restore();return true};
try{const g=(NW.eras||[]).find(e=>e.slug==='gumbo');if(g&&g.snake){g.snake.food=GTK.map(k=>S+'t:'+k);g.snake.twist='Eat across the real Gumbo table, off the cover: the shrimp, pancakes, peaches, eggplant, fried chicken, wine, the money and the rest. Clear the whole table.'}}catch(e){}
const GCV=new Image();GCV.decoding='async';GCV.src='img/gumbo-cloth770.webp?v=1';let GTB=null;/* tc1 (Ki 11:02 PM Oct 20 "you had the tablecloth a little sloppy"): the old tile was a tiny 248px mirror-cut of the cover, blown up ~5x on phones (blurry, kaleidoscope repeats). Now the same clean seamless red bandana cloth Gumbo Drop uses, drawn 1:1 (crisp at phone DPR), centred on the board, full-bleed */
window.NWGumboTable=function(x,w,h,ox,oy,cols,rows,cs){if(!GCV.complete||!GCV.naturalWidth)return false;const k=[w,h,ox,oy,cols,rows,cs].join('|');
 if(!GTB||GTB.k!==k){const d=Math.min(3,window.devicePixelRatio||1),c=document.createElement('canvas');c.width=Math.ceil(w*d);c.height=Math.ceil(h*d);const y=c.getContext('2d');y.scale(d,d);
  y.fillStyle='#8e0f14';y.fillRect(0,0,w,h);y.imageSmoothingEnabled=true;y.imageSmoothingQuality='high';const p=y.createPattern(GCV,'repeat');const ts=.5,tw=GCV.naturalWidth*ts,th=GCV.naturalHeight*ts;const m=new DOMMatrix();m.translateSelf(Math.round(w/2-tw/2),Math.round(oy+rows*cs/2-th/2)).scaleSelf(ts,ts);p.setTransform&&p.setTransform(m);y.fillStyle=p;y.fillRect(0,0,w,h);
  const g=y.createRadialGradient(w*.45,h*.35,Math.min(w,h)*.1,w/2,h/2,Math.max(w,h)*.75);g.addColorStop(0,'rgba(255,220,180,.10)');g.addColorStop(.6,'rgba(0,0,0,.10)');g.addColorStop(1,'rgba(0,0,0,.42)');y.fillStyle=g;y.fillRect(0,0,w,h);
  y.strokeStyle='rgba(255,226,176,.55)';y.lineWidth=2;y.strokeRect(ox,oy,cols*cs,rows*cs);GTB=c;GTB.k=k}
 x.drawImage(GTB,0,0,w,h);return true};
const TIPS={"anyways": [[2.57, 90.99, 2.57, "#0c0c0c"], [10.8, 94.59, 2.57, "#0c0c0c"], [27.17, 77.48, 2.67, "#0a0a0a"], [32.94, 85.59, 2.67, "#0a0a0a"], [42.25, 82.43, 2.78, "#0a0a0a"], [55.19, 89.64, 2.67, "#0a0a0a"], [60.53, 73.87, 2.67, "#0a0a0a"]], "ea-monster": [[8.71, 84.09, 3.36, "#53bc3d"], [29.73, 89.39, 3.61, "#4bbf38"], [42.54, 90.91, 3.61, "#4fb43c"], [61.44, 82.95, 3.36, "#4fbb37"], [82.59, 84.09, 3.61, "#50b934"]], "slimeball": [[13.73, 75.34, 3.21, "#9a222b"], [21.59, 83.9, 3.21, "#9e1f2a"], [47.29, 78.42, 3.21, "#942226"], [60.02, 86.64, 3.21, "#96232a"], [74.53, 83.22, 3.32, "#9f252e"], [91.69, 79.45, 3.21, "#9a2126"]]};
function dripify(){document.querySelectorAll('.world .w-title.ti img.t-title').forEach(img=>{if(img.dataset.kvd)return;const m=(img.getAttribute('src')||'').match(/img\/t\/([a-z0-9-]+)-title/),tp=m&&TIPS[m[1]];img.dataset.kvd=1;if(!tp||!tp.length)return;
 const w=document.createElement('span');w.className='kvdw';img.parentNode.insertBefore(w,img);w.appendChild(img);
 tp.forEach((t,i)=>{const s=document.createElement('i');s.className='kvdrop';s.style.cssText=`left:${t[0]}%;top:${t[1]}%;--w:${t[2]}%;--c:${t[3]};animation-delay:${(i*.65+Math.random()*1.4).toFixed(2)}s;animation-duration:${(2.9+Math.random()*1.8).toFixed(2)}s`;w.appendChild(s)})})}
let dq=0;new MutationObserver(()=>{if(!dq)dq=requestAnimationFrame(()=>{dq=0;dripify()})}).observe(document.getElementById('app')||document.body,{childList:true,subtree:true});dripify();
})();
