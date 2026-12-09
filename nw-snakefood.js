/* nw-snakefood.js · bp4v (Ki 4:36 + 4:37 AM Oct 19 2026: "Snake need to eat a loaded baked potato too and whatever else in the album and lyrics" / "Like bbq and cigarette (cancer stick)").
   Detailed hand-drawn canvas pickups from each era's own track titles + lyrics, plus a name flash on every bite. No emoji. Guns/lean/weed/money only in the Just Doin Me era (Ki 12:38 PM Oct 19). Websites by Ki. */
(function(){
const TAU=Math.PI*2;
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function lg(x,a,b,c,d,st){const g=x.createLinearGradient(a,b,c,d);st.forEach((s,i)=>g.addColorStop(s[0],s[1]));return g}
function rg(x,a,b,r0,c,d,r1,st){const g=x.createRadialGradient(a,b,r0,c,d,r1);st.forEach(s=>g.addColorStop(s[0],s[1]));return g}
const PDEI=new Image();PDEI.decoding='async';PDEI.src='img/pdew/t-neck-pde-v5-g.webp?v=1';
const EAMI=new Image();EAMI.decoding='async';EAMI.src='img/ea-mon-body.webp?v=1';const BRI=new Image();BRI.decoding='async';BRI.src='img/f829-brain.webp?v=1';/* f829 (Ki 7:19 AM Oct 20: "Better brain and real ea monster"): the real EA Monster cut-out + a detailed brain */
const CHI=new Image();CHI.decoding='async';CHI.src='img/f825-chucky-head.webp?v=2';
const BULBI=new Image();BULBI.decoding='async';BULBI.onload=function(){F.bulb=function(x,s){const h=s*.95,w=h*BULBI.naturalWidth/BULBI.naturalHeight;x.drawImage(BULBI,-w/2,-h/2,w,h)}};BULBI.src='img/nl-marquee-bulb.webp?v=1';/* f829 (Ki 7:18 AM Oct 20: "more detailed"): Nudy Land MARQUEE BULB is a real glass bulb sprite (filament + screw base); until it loads the old drawn bulb shows *//* f825 (Ki 4:51 AM Oct 20: "Real head"): the real Chucky head cut from the Slimeball cover */
const F={
 tea(x,s,t){/* bp4v+ (Ki 4:49): a real cup of tea on a saucer with sugar cubes, steam rising */
  x.save();const w=s*.62;
  x.fillStyle=lg(x,-s*.5,0,s*.5,0,[[0,'#cfc6b8'],[.5,'#ffffff'],[1,'#b9af9f']]);x.beginPath();x.ellipse(0,s*.3,s*.52,s*.12,0,0,TAU);x.fill();x.strokeStyle='rgba(120,100,70,.5)';x.lineWidth=Math.max(1,s*.02);x.stroke();
  x.fillStyle='rgba(0,0,0,.18)';x.beginPath();x.ellipse(0,s*.29,s*.32,s*.06,0,0,TAU);x.fill();
  x.strokeStyle='#e8e2d6';x.lineWidth=s*.07;x.beginPath();x.ellipse(w*.62,s*.02,s*.12,s*.13,0,-1.3,1.3);x.stroke();x.strokeStyle='rgba(150,130,100,.6)';x.lineWidth=s*.02;x.stroke();
  x.fillStyle=lg(x,-w/2,0,w/2,0,[[0,'#d8d0c2'],[.35,'#ffffff'],[.8,'#efe9de'],[1,'#bdb3a2']]);x.beginPath();x.moveTo(-w/2,-s*.16);x.lineTo(w/2,-s*.16);x.quadraticCurveTo(w*.46,s*.27,0,s*.28);x.quadraticCurveTo(-w*.46,s*.27,-w/2,-s*.16);x.closePath();x.fill();
  x.strokeStyle='#c9a24a';x.lineWidth=Math.max(1,s*.025);x.beginPath();x.moveTo(-w*.47,-s*.08);x.quadraticCurveTo(0,-s*.03,w*.47,-s*.08);x.stroke();
  x.fillStyle=rg(x,0,-s*.16,0,0,-s*.16,w*.5,[[0,'#b5651d'],[.7,'#8a4a12'],[1,'#5c2f08']]);x.beginPath();x.ellipse(0,-s*.16,w/2,s*.075,0,0,TAU);x.fill();
  x.fillStyle='rgba(255,230,180,.45)';x.beginPath();x.ellipse(-w*.14,-s*.175,w*.16,s*.02,0,0,TAU);x.fill();
  const cube=(cx,cy,c)=>{const q=s*c;x.fillStyle='#ffffff';x.fillRect(cx-q/2,cy-q/2,q,q);x.fillStyle='#e6e6ea';x.beginPath();x.moveTo(cx+q/2,cy-q/2);x.lineTo(cx+q*.72,cy-q*.7);x.lineTo(cx+q*.72,cy+q*.3);x.lineTo(cx+q/2,cy+q/2);x.closePath();x.fill();x.fillStyle='#f6f6f8';x.beginPath();x.moveTo(cx-q/2,cy-q/2);x.lineTo(cx-q*.28,cy-q*.7);x.lineTo(cx+q*.72,cy-q*.7);x.lineTo(cx+q/2,cy-q/2);x.closePath();x.fill();x.strokeStyle='rgba(0,0,0,.22)';x.lineWidth=Math.max(.6,s*.01);x.strokeRect(cx-q/2,cy-q/2,q,q);x.fillStyle='rgba(0,0,0,.08)';for(let i=0;i<5;i++)x.fillRect(cx-q/2+((i*37)%10)/10*q,cy-q/2+((i*53)%10)/10*q,q*.08,q*.08)};
  cube(-s*.36,s*.21,.15);cube(-s*.22,s*.25,.13);cube(-s*.3,s*.08,.13);
  x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=Math.max(1,s*.035);x.lineCap='round';for(let i=0;i<3;i++){const ph=((t||0)/700+i*.33)%1;x.globalAlpha=.7*(1-ph);x.beginPath();const bx=(i-1)*s*.12;x.moveTo(bx,-s*.24-ph*s*.1);x.bezierCurveTo(bx+s*.08,-s*.32-ph*s*.15,bx-s*.08,-s*.42-ph*s*.2,bx+s*.03,-s*.5-ph*s*.25);x.stroke()}x.globalAlpha=1;x.restore()},
 pde(x,s,t){/* f815: the newest PDE chain (img/pdew/t-neck-pde-v5.webp, small copy), soft white halo + small sparkles, scale only */
  const im=PDEI;if(!im.complete||!im.naturalWidth){return}
  const k=s*1.05/Math.max(im.naturalWidth,im.naturalHeight),w=im.naturalWidth*k,h=im.naturalHeight*k;x.save();x.shadowColor='rgba(255,255,255,.75)';x.shadowBlur=s*.18;x.shadowOffsetY=0;x.drawImage(im,-w/2,-h/2,w,h);x.restore();
  x.save();x.globalCompositeOperation='lighter';const sp=(a,b,r,ph)=>{const q=(Math.sin((t||0)/240+ph)+1)/2;x.fillStyle='rgba(255,255,255,'+(.35+q*.6)+')';const R=r*s*(.6+q*.5);x.beginPath();x.moveTo(a*s,b*s-R);x.lineTo(a*s+R*.25,b*s-R*.25);x.lineTo(a*s+R,b*s);x.lineTo(a*s+R*.25,b*s+R*.25);x.lineTo(a*s,b*s+R);x.lineTo(a*s-R*.25,b*s+R*.25);x.lineTo(a*s-R,b*s);x.lineTo(a*s-R*.25,b*s-R*.25);x.closePath();x.fill()};
  sp(.3,-.32,.07,0);sp(-.34,.1,.05,2);sp(.22,.36,.06,4);x.restore()},
 potato(x,s){/* loaded baked potato in foil */
  x.save();x.fillStyle=rg(x,-s*.12,-s*.05,s*.02,0,s*.05,s*.5,[[0,'#ffffff'],[.35,'#d9dde3'],[.7,'#9aa3ad'],[1,'#5f6873']]);
  x.beginPath();for(let i=0;i<=18;i++){const a=Math.PI*(1+i/18*1),r=s*(.46+((i%2)?.03:-.01));x.lineTo(Math.cos(a)*r,Math.sin(a)*r*.62+s*.1)}for(let i=0;i<=12;i++){const a=i/12*Math.PI,r=s*(.44+((i%2)?.02:0));x.lineTo(Math.cos(a)*r,Math.sin(a)*r*.5+s*.1)}x.closePath();x.fill();
  x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=Math.max(1,s*.02);for(const[a,b,c,d]of[[-.36,.12,-.22,.26],[.2,.24,.34,.12],[-.05,.3,.08,.33]]){x.beginPath();x.moveTo(a*s,b*s);x.lineTo(c*s,d*s);x.stroke()}
  x.fillStyle=lg(x,0,-s*.25,0,s*.15,[[0,'#c98d4a'],[1,'#7a4a1c']]);x.beginPath();x.ellipse(0,-s*.02,s*.36,s*.22,0,0,TAU);x.fill();
  x.fillStyle='#fff3c4';x.beginPath();x.ellipse(0,-s*.06,s*.28,s*.13,0,0,TAU);x.fill();
  x.fillStyle=rg(x,-s*.04,-s*.16,1,0,-s*.1,s*.16,[[0,'#ffffff'],[.6,'#f4f1ea'],[1,'#d8d2c4']]);x.beginPath();x.moveTo(-s*.14,-s*.06);x.quadraticCurveTo(-s*.12,-s*.2,-s*.02,-s*.22);x.quadraticCurveTo(s*.02,-s*.3,s*.06,-s*.2);x.quadraticCurveTo(s*.16,-s*.18,s*.14,-s*.06);x.closePath();x.fill();
  x.fillStyle='#ffd23a';x.save();x.translate(s*.16,-s*.1);x.rotate(.3);rr(x,-s*.06,-s*.04,s*.12,s*.08,s*.02);x.fill();x.fillStyle='rgba(255,255,255,.6)';x.fillRect(-s*.05,-s*.035,s*.05,s*.015);x.restore();
  x.fillStyle='#a3271c';for(const[a,b]of[[-.2,-.04],[-.08,.0],[.06,-.02],[.2,.0],[-.14,-.12],[.1,-.1]]){x.save();x.translate(a*s,b*s);x.rotate(a*7);rr(x,-s*.03,-s*.015,s*.06,s*.03,s*.01);x.fill();x.fillStyle='#e9a28a';x.fillRect(-s*.02,-s*.006,s*.04,s*.008);x.fillStyle='#a3271c';x.restore()}
  x.fillStyle='#3fb43a';for(const[a,b]of[[-.16,-.1],[-.02,-.26],[.04,-.12],[.18,-.05],[-.24,-.02],[.1,-.24],[-.06,-.04]]){x.beginPath();x.ellipse(a*s,b*s,s*.022,s*.009,a*9,0,TAU);x.fill()}
  x.restore()},
 ribs(x,s){/* BBQ rack of ribs */
  x.save();x.rotate(-.18);x.fillStyle='#f4ead6';for(let i=0;i<5;i++){const yy=-s*.2+i*s*.1;x.beginPath();x.ellipse(-s*.43,yy,s*.05,s*.03,0,0,TAU);x.fill();x.beginPath();x.ellipse(s*.43,yy+s*.02,s*.045,s*.028,0,0,TAU);x.fill()}
  x.fillStyle=lg(x,0,-s*.28,0,s*.28,[[0,'#b2361a'],[.5,'#7a1c0a'],[1,'#3d0b04']]);x.beginPath();x.moveTo(-s*.42,-s*.24);x.quadraticCurveTo(0,-s*.34,s*.42,-s*.2);x.lineTo(s*.42,s*.24);x.quadraticCurveTo(0,s*.32,-s*.42,s*.22);x.closePath();x.fill();
  x.strokeStyle='rgba(30,5,0,.75)';x.lineWidth=Math.max(1,s*.028);for(let i=1;i<5;i++){const yy=-s*.24+i*s*.1;x.beginPath();x.moveTo(-s*.4,yy);x.quadraticCurveTo(0,yy-s*.04,s*.4,yy+s*.02);x.stroke()}
  x.strokeStyle='rgba(20,5,0,.5)';x.lineWidth=Math.max(1,s*.02);for(const a of[-.25,-.05,.15,.32]){x.beginPath();x.moveTo(a*s,-s*.24);x.lineTo(a*s-s*.05,s*.24);x.stroke()}
  x.fillStyle='rgba(255,180,120,.35)';x.beginPath();x.ellipse(-s*.1,-s*.16,s*.22,s*.04,-.1,0,TAU);x.fill();x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.ellipse(-s*.16,-s*.18,s*.08,s*.015,-.1,0,TAU);x.fill();x.restore()},
 hellshell(x,s,t){/* spiked hell shell */
  x.save();const fl=.7+.3*Math.sin((t||0)/120);x.shadowColor='rgba(255,70,0,'+(.8*fl)+')';x.shadowBlur=s*.3;
  x.fillStyle='#f3e2b8';x.beginPath();x.ellipse(0,s*.1,s*.42,s*.16,0,0,TAU);x.fill();x.shadowBlur=0;
  x.fillStyle=rg(x,-s*.12,-s*.2,s*.03,0,0,s*.45,[[0,'#ff7a5a'],[.45,'#c4140f'],[1,'#4a0404']]);x.beginPath();x.ellipse(0,s*.04,s*.38,s*.32,0,Math.PI,TAU);x.lineTo(s*.38,s*.08);x.lineTo(-s*.38,s*.08);x.closePath();x.fill();
  x.strokeStyle='#2a0202';x.lineWidth=Math.max(1,s*.025);x.beginPath();x.moveTo(-s*.12,-s*.22);x.lineTo(-s*.2,s*.06);x.moveTo(s*.12,-s*.22);x.lineTo(s*.2,s*.06);x.moveTo(-s*.12,-s*.22);x.lineTo(s*.12,-s*.22);x.moveTo(-s*.33,-s*.08);x.lineTo(s*.33,-s*.08);x.stroke();
  for(const[a,b,r]of[[0,-.3,.0],[-.25,-.2,-.6],[.25,-.2,.6],[-.37,0,-1.1],[.37,0,1.1]]){x.save();x.translate(a*s,b*s);x.rotate(r);x.fillStyle=lg(x,0,-s*.14,0,0,[[0,'#ffffff'],[1,'#b9b2a2']]);x.beginPath();x.moveTo(-s*.05,0);x.lineTo(0,-s*.15);x.lineTo(s*.05,0);x.closePath();x.fill();x.restore()}
  x.fillStyle='rgba(255,255,255,.4)';x.beginPath();x.ellipse(-s*.14,-s*.14,s*.07,s*.03,-.6,0,TAU);x.fill();x.restore()},
 ticket(x,s){/* NUDY LAND admit-one ride ticket */
  x.save();x.rotate(-.2);x.fillStyle=lg(x,0,-s*.2,0,s*.2,[[0,'#ff4a3a'],[1,'#a40f16']]);x.beginPath();x.moveTo(-s*.42,-s*.2);x.lineTo(s*.42,-s*.2);x.arc(s*.42,0,s*.06,-Math.PI/2,Math.PI/2,true);x.lineTo(s*.42,s*.2);x.lineTo(-s*.42,s*.2);x.arc(-s*.42,0,s*.06,Math.PI/2,-Math.PI/2,true);x.closePath();x.fill();
  x.strokeStyle='#ffd34a';x.lineWidth=Math.max(1,s*.02);rr(x,-s*.36,-s*.15,s*.72,s*.3,s*.03);x.stroke();
  x.setLineDash([s*.02,s*.025]);x.strokeStyle='rgba(255,240,200,.85)';x.beginPath();x.moveTo(s*.16,-s*.18);x.lineTo(s*.16,s*.18);x.stroke();x.setLineDash([]);
  x.fillStyle='#ffe9a8';x.font='900 '+(s*.11)+'px Anton,Impact,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('ADMIT',-s*.1,-s*.055);x.fillText('ONE',-s*.1,s*.07);
  x.save();x.translate(s*.28,0);x.strokeStyle='#ffd34a';x.lineWidth=Math.max(1,s*.015);x.beginPath();x.arc(0,0,s*.08,0,TAU);x.stroke();for(let i=0;i<8;i++){const a=i/8*TAU;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(a)*s*.08,Math.sin(a)*s*.08);x.stroke()}x.restore();x.restore()},
 gavel(x,s){/* judge's gavel + sound block */
  x.save();x.fillStyle=lg(x,0,s*.18,0,s*.34,[[0,'#8a5228'],[1,'#3f220c']]);rr(x,-s*.34,s*.18,s*.42,s*.12,s*.04);x.fill();x.fillStyle='rgba(255,220,170,.35)';x.fillRect(-s*.3,s*.195,s*.34,s*.02);
  x.rotate(-.55);x.fillStyle=lg(x,0,-s*.04,0,s*.04,[[0,'#b07a44'],[1,'#5a3214']]);rr(x,-s*.02,-s*.035,s*.48,s*.07,s*.03);x.fill();
  x.fillStyle=lg(x,-s*.3,0,s*.0,0,[[0,'#5a3214'],[.5,'#a8703a'],[1,'#5a3214']]);rr(x,-s*.3,-s*.14,s*.3,s*.28,s*.06);x.fill();
  x.fillStyle='#e0b24a';x.fillRect(-s*.27,-s*.14,s*.03,s*.28);x.fillRect(-s*.06,-s*.14,s*.03,s*.28);x.fillStyle='rgba(255,255,255,.3)';x.fillRect(-s*.24,-s*.12,s*.16,s*.03);x.restore()},
 cig(x,s,t){/* CANCER STICK: lit cigarette + smoke curl */
  x.save();x.rotate(-.3);x.fillStyle=lg(x,0,-s*.06,0,s*.06,[[0,'#ffffff'],[.6,'#ecebe6'],[1,'#b9b6ad']]);rr(x,-s*.4,-s*.055,s*.64,s*.11,s*.03);x.fill();
  x.fillStyle=lg(x,0,-s*.06,0,s*.06,[[0,'#f2a65a'],[1,'#a85b1c']]);rr(x,-s*.4,-s*.055,s*.18,s*.11,s*.03);x.fill();x.fillStyle='rgba(120,60,10,.5)';for(let i=0;i<6;i++)x.fillRect(-s*.38+i*s*.028,-s*.04+(i%2)*s*.03,s*.012,s*.012);
  x.fillStyle='#d9a441';x.fillRect(-s*.225,-s*.055,s*.012,s*.11);
  const on=.7+.3*Math.sin((t||0)/90);x.shadowColor='#ff5a1a';x.shadowBlur=s*.25*on;x.fillStyle='#3a3533';rr(x,s*.22,-s*.055,s*.06,s*.11,s*.025);x.fill();x.fillStyle='rgba(255,'+(90+60*on|0)+',20,1)';x.beginPath();x.ellipse(s*.27,0,s*.03,s*.05,0,0,TAU);x.fill();x.shadowBlur=0;
  x.restore();x.save();const k=(t||0)/500;x.strokeStyle='rgba(220,220,230,.75)';x.lineWidth=Math.max(1,s*.03);x.lineCap='round';x.beginPath();x.moveTo(s*.27,-s*.12);x.bezierCurveTo(s*.36,-s*.24+Math.sin(k)*s*.04,s*.18,-s*.3,s*.3,-s*.44+Math.cos(k)*s*.03);x.stroke();
  x.strokeStyle='rgba(200,200,215,.4)';x.beginPath();x.moveTo(s*.24,-s*.16);x.bezierCurveTo(s*.14,-s*.26,s*.3,-s*.34,s*.2,-s*.46+Math.sin(k*1.3)*s*.03);x.stroke();x.restore()},
 chain(x,s){/* gold cuban link chain + pendant */
  x.save();x.lineWidth=Math.max(1.5,s*.07);for(let i=0;i<14;i++){const a=Math.PI*.05+i/13*Math.PI*.9,X=Math.cos(a)*s*.34,Y=-Math.sin(a)*s*.3+s*.02;x.strokeStyle=i%2?'#c8901a':'#ffd75a';x.beginPath();x.ellipse(X,Y,s*.055,s*.035,a,0,TAU);x.stroke()}
  x.fillStyle=lg(x,0,s*.0,0,s*.36,[[0,'#fff3a8'],[.5,'#e3b02a'],[1,'#8a5a08']]);x.beginPath();x.moveTo(0,s*.02);x.lineTo(s*.16,s*.18);x.lineTo(0,s*.4);x.lineTo(-s*.16,s*.18);x.closePath();x.fill();
  x.fillStyle='rgba(255,255,255,.75)';x.beginPath();x.moveTo(0,s*.08);x.lineTo(s*.07,s*.18);x.lineTo(0,s*.2);x.closePath();x.fill();x.restore()},
 diamond(x,s,t){x.save();const p=.8+.2*Math.sin((t||0)/150);x.shadowColor='rgba(170,230,255,'+p+')';x.shadowBlur=s*.3;x.fillStyle=lg(x,-s*.3,-s*.2,s*.3,s*.3,[[0,'#ffffff'],[.4,'#9fe8ff'],[1,'#2a8ad0']]);
  x.beginPath();x.moveTo(-s*.36,-s*.08);x.lineTo(-s*.2,-s*.26);x.lineTo(s*.2,-s*.26);x.lineTo(s*.36,-s*.08);x.lineTo(0,s*.36);x.closePath();x.fill();x.shadowBlur=0;
  x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=Math.max(1,s*.02);x.beginPath();x.moveTo(-s*.36,-s*.08);x.lineTo(s*.36,-s*.08);x.moveTo(-s*.2,-s*.26);x.lineTo(-s*.1,-s*.08);x.lineTo(0,s*.36);x.lineTo(s*.1,-s*.08);x.lineTo(s*.2,-s*.26);x.moveTo(0,-s*.26);x.lineTo(-s*.1,-s*.08);x.moveTo(0,-s*.26);x.lineTo(s*.1,-s*.08);x.stroke();x.restore()},
 sunflower(x,s,t){x.save();x.rotate((t||0)/4000);for(let i=0;i<16;i++){x.save();x.rotate(i/16*TAU);x.fillStyle=i%2?'#ffc21a':'#ffd94a';x.beginPath();x.ellipse(0,-s*.28,s*.07,s*.15,0,0,TAU);x.fill();x.restore()}
  x.fillStyle=rg(x,-s*.04,-s*.04,1,0,0,s*.18,[[0,'#7a4a1a'],[1,'#3a1f08']]);x.beginPath();x.arc(0,0,s*.17,0,TAU);x.fill();x.fillStyle='#1d0e03';for(let i=0;i<34;i++){const a=i*2.4,r=Math.sqrt(i/34)*s*.15;x.beginPath();x.arc(Math.cos(a)*r,Math.sin(a)*r,s*.012,0,TAU);x.fill()}x.restore()},
 eightball(x,s){x.save();x.fillStyle=rg(x,-s*.12,-s*.14,s*.02,0,0,s*.36,[[0,'#5a5a5a'],[.3,'#1a1a1a'],[1,'#000']]);x.beginPath();x.arc(0,0,s*.34,0,TAU);x.fill();
  x.fillStyle='#fff';x.beginPath();x.arc(-s*.04,-s*.05,s*.13,0,TAU);x.fill();x.fillStyle='#000';x.font='900 '+(s*.18)+'px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('8',-s*.04,-s*.035);
  x.fillStyle='rgba(255,255,255,.45)';x.beginPath();x.ellipse(-s*.16,-s*.2,s*.07,s*.035,-.6,0,TAU);x.fill();x.restore()},
 skull(x,s){x.save();x.fillStyle=rg(x,-s*.08,-s*.15,s*.02,0,-s*.04,s*.38,[[0,'#ffffff'],[.6,'#ece2c8'],[1,'#a89a78']]);x.beginPath();x.arc(0,-s*.06,s*.3,Math.PI*.85,Math.PI*2.15);x.lineTo(s*.16,s*.2);x.lineTo(-s*.16,s*.2);x.closePath();x.fill();
  x.fillStyle='#ece2c8';rr(x,-s*.15,s*.14,s*.3,s*.14,s*.04);x.fill();x.fillStyle='#1a0e0a';x.beginPath();x.ellipse(-s*.12,-s*.04,s*.08,s*.09,0,0,TAU);x.ellipse(s*.12,-s*.04,s*.08,s*.09,0,0,TAU);x.fill();
  x.beginPath();x.moveTo(0,s*.04);x.lineTo(-s*.04,s*.12);x.lineTo(s*.04,s*.12);x.closePath();x.fill();x.strokeStyle='#5a4a3a';x.lineWidth=Math.max(1,s*.015);for(let i=-2;i<=2;i++){x.beginPath();x.moveTo(i*s*.05,s*.16);x.lineTo(i*s*.05,s*.27);x.stroke()}x.restore()},
 wing(x,s){/* teriyaki chicken piece with sesame */
  x.save();x.rotate(.4);x.fillStyle='#f3e6cf';x.beginPath();x.ellipse(s*.3,0,s*.06,s*.045,0,0,TAU);x.fill();x.fillRect(s*.12,-s*.025,s*.2,s*.05);
  x.fillStyle=rg(x,-s*.1,-s*.08,s*.02,-s*.04,0,s*.3,[[0,'#d9822a'],[.5,'#8a3a0a'],[1,'#3a1204']]);x.beginPath();x.moveTo(s*.14,-s*.06);x.bezierCurveTo(-s*.05,-s*.28,-s*.38,-s*.18,-s*.34,s*.02);x.bezierCurveTo(-s*.3,s*.22,-s*.02,s*.22,s*.14,s*.06);x.closePath();x.fill();
  x.fillStyle='rgba(255,220,160,.55)';x.beginPath();x.ellipse(-s*.14,-s*.1,s*.12,s*.035,-.3,0,TAU);x.fill();x.fillStyle='#fff6dc';for(const[a,b]of[[-.2,-.02],[-.06,.04],[-.24,.08],[0,-.1],[-.14,.12],[.06,.02]]){x.beginPath();x.ellipse(a*s,b*s,s*.018,s*.009,a*5,0,TAU);x.fill()}
  x.fillStyle='#2f7a2a';for(const[a,b]of[[-.1,-.14],[-.28,-.06],[.02,.1]]){x.fillRect(a*s,b*s,s*.03,s*.015)}x.restore()},
 lemon(x,s){x.save();x.rotate(-.3);x.fillStyle=rg(x,-s*.1,-s*.1,s*.02,0,0,s*.36,[[0,'#fffbb0'],[.5,'#ffe12a'],[1,'#c9a400']]);x.beginPath();x.moveTo(-s*.4,0);x.quadraticCurveTo(-s*.32,-s*.26,0,-s*.26);x.quadraticCurveTo(s*.32,-s*.26,s*.4,0);x.quadraticCurveTo(s*.32,s*.26,0,s*.26);x.quadraticCurveTo(-s*.32,s*.26,-s*.4,0);x.fill();
  x.fillStyle='rgba(150,120,0,.35)';for(let i=0;i<14;i++){x.beginPath();x.arc((Math.sin(i*3.1)*.28)*s,(Math.cos(i*2.3)*.16)*s,s*.008,0,TAU);x.fill()}x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.ellipse(-s*.1,-s*.13,s*.1,s*.03,-.2,0,TAU);x.fill();
  x.fillStyle='#3d9a2a';x.beginPath();x.moveTo(s*.36,-s*.04);x.quadraticCurveTo(s*.5,-s*.24,s*.3,-s*.3);x.quadraticCurveTo(s*.28,-s*.12,s*.36,-s*.04);x.fill();x.restore()},
 cd(x,s,t){x.save();x.fillStyle=rg(x,0,0,s*.05,0,0,s*.38,[[0,'#ffffff'],[.4,'#c9ced6'],[1,'#8a929e']]);x.beginPath();x.arc(0,0,s*.36,0,TAU);x.fill();
  const a=(t||0)/900;for(const[c,o]of[['rgba(255,60,120,.35)',0],['rgba(60,200,255,.35)',2],['rgba(255,230,60,.35)',4]]){x.fillStyle=c;x.beginPath();x.moveTo(0,0);x.arc(0,0,s*.36,a+o,a+o+.6);x.closePath();x.fill()}
  x.fillStyle='#d8dde4';x.beginPath();x.arc(0,0,s*.11,0,TAU);x.fill();x.fillStyle='#1a1a1a';x.beginPath();x.arc(0,0,s*.045,0,TAU);x.fill();x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=1;x.beginPath();x.arc(0,0,s*.36,0,TAU);x.stroke();x.restore()},
 bean(x,s,t){/* GREEN BEAN: glossy pod */
  x.save();x.rotate(-.5+Math.sin((t||0)/700)*.05);x.fillStyle=lg(x,0,-s*.12,0,s*.12,[[0,'#9cff5a'],[.45,'#3fbf22'],[1,'#1a6a0c']]);x.beginPath();x.moveTo(-s*.44,s*.02);x.bezierCurveTo(-s*.3,-s*.16,s*.2,-s*.2,s*.44,-s*.06);x.bezierCurveTo(s*.4,s*.06,s*.2,s*.12,0,s*.12);x.bezierCurveTo(-s*.2,s*.13,-s*.38,s*.1,-s*.44,s*.02);x.closePath();x.fill();
  x.fillStyle='rgba(20,90,10,.35)';for(const a of[-.26,-.08,.1,.27]){x.beginPath();x.ellipse(a*s,-s*.01-a*s*.12,s*.07,s*.06,0,0,TAU);x.fill()}
  x.fillStyle='rgba(230,255,200,.75)';x.beginPath();x.ellipse(-s*.06,-s*.08,s*.22,s*.022,-.22,0,TAU);x.fill();
  x.strokeStyle='#5a8a1a';x.lineWidth=Math.max(1,s*.035);x.lineCap='round';x.beginPath();x.moveTo(s*.43,-s*.06);x.quadraticCurveTo(s*.52,-s*.14,s*.5,-s*.22);x.stroke();
  x.strokeStyle='#1a5a0a';x.lineWidth=Math.max(1,s*.012);x.beginPath();x.moveTo(-s*.4,s*.04);x.bezierCurveTo(-s*.2,s*.11,s*.2,s*.08,s*.4,-s*.03);x.stroke();x.restore()},
 slime(x,s,t){if(EAMI.complete&&EAMI.naturalWidth){const h=s*.9,w=h*EAMI.naturalWidth/EAMI.naturalHeight;x.drawImage(EAMI,-w/2,-h/2,w,h);return}const w=Math.sin((t||0)/200)*s*.02;x.save();x.shadowColor='rgba(80,255,40,.6)';x.shadowBlur=s*.25;x.fillStyle=rg(x,-s*.1,-s*.12,s*.02,0,0,s*.4,[[0,'#eaffd0'],[.35,'#7cff3a'],[1,'#1a8a08']]);
  x.beginPath();x.moveTo(-s*.36,s*.18);x.bezierCurveTo(-s*.42,-s*.1,-s*.2,-s*.32+w,0,-s*.3);x.bezierCurveTo(s*.24,-s*.3-w,s*.42,-s*.08,s*.36,s*.18);x.bezierCurveTo(s*.3,s*.26,s*.22,s*.36,s*.16,s*.26);x.bezierCurveTo(s*.1,s*.2,s*.0,s*.3,-s*.08,s*.24);x.bezierCurveTo(-s*.16,s*.34,-s*.3,s*.28,-s*.36,s*.18);x.fill();x.shadowBlur=0;
  x.fillStyle='rgba(255,255,255,.7)';x.beginPath();x.ellipse(-s*.13,-s*.14,s*.08,s*.04,-.5,0,TAU);x.fill();x.beginPath();x.arc(s*.12,-s*.02,s*.03,0,TAU);x.fill();x.restore()},
 slimejar(x,s,t){x.save();x.fillStyle=lg(x,0,-s*.36,0,-s*.26,[[0,'#d8d8d8'],[1,'#7a7a7a']]);rr(x,-s*.2,-s*.38,s*.4,s*.1,s*.02);x.fill();
  x.fillStyle='rgba(200,240,255,.25)';rr(x,-s*.25,-s*.28,s*.5,s*.64,s*.08);x.fill();x.save();rr(x,-s*.23,-s*.26,s*.46,s*.6,s*.07);x.clip();const lv=-s*.05+Math.sin((t||0)/300)*s*.02;
  x.fillStyle=lg(x,0,lv,0,s*.36,[[0,'#9dff5a'],[1,'#1f9a0a']]);x.fillRect(-s*.3,lv,s*.6,s*.5);x.fillStyle='rgba(230,255,200,.7)';for(const[a,b,r]of[[-.1,.12,.03],[.08,.2,.02],[0,.05,.015]]){x.beginPath();x.arc(a*s,b*s,r*s,0,TAU);x.fill()}x.restore();
  x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=Math.max(1,s*.02);rr(x,-s*.25,-s*.28,s*.5,s*.64,s*.08);x.stroke();x.fillStyle='rgba(255,255,255,.5)';x.fillRect(-s*.18,-s*.22,s*.04,s*.4);
  x.fillStyle='#f3e6cf';rr(x,-s*.16,-s*.02,s*.32,s*.12,s*.02);x.fill();x.fillStyle='#1a6a0c';x.font='900 '+(s*.08)+'px Anton,Impact,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('SLIME',0,s*.04);x.restore()},
 brain(x,s,t){const p=1+Math.sin((t||0)/250)*.04;if(BRI.complete&&BRI.naturalWidth){const w=s*.9*p,h=w*BRI.naturalHeight/BRI.naturalWidth;x.drawImage(BRI,-w/2,-h/2,w,h);return}x.save();x.scale(p,p);x.shadowColor='rgba(255,120,170,.6)';x.shadowBlur=s*.2;x.fillStyle=rg(x,-s*.12,-s*.12,s*.02,0,0,s*.4,[[0,'#ffd6e4'],[.5,'#f28aae'],[1,'#a83a64']]);
  x.beginPath();for(let i=0;i<=24;i++){const a=i/24*TAU,r=s*(.32+.03*Math.sin(a*7));x.lineTo(Math.cos(a)*r*1.1,Math.sin(a)*r*.82)}x.closePath();x.fill();x.shadowBlur=0;
  x.strokeStyle='rgba(130,30,70,.7)';x.lineWidth=Math.max(1,s*.025);x.lineCap='round';x.beginPath();x.moveTo(0,-s*.26);x.bezierCurveTo(-s*.04,-s*.1,s*.04,s*.05,0,s*.26);x.stroke();
  for(const[a,b,c,d,e,f]of[[-.3,-.1,-.2,-.2,-.1,-.08],[-.28,.08,-.18,0,-.08,.12],[.3,-.1,.2,-.2,.1,-.08],[.28,.08,.18,0,.08,.12],[-.2,-.22,-.12,-.12,-.04,-.2],[.2,-.22,.12,-.12,.04,-.2]]){x.beginPath();x.moveTo(a*s,b*s);x.quadraticCurveTo(c*s,d*s,e*s,f*s);x.stroke()}
  x.fillStyle='rgba(255,255,255,.45)';x.beginPath();x.ellipse(-s*.16,-s*.16,s*.08,s*.03,-.5,0,TAU);x.fill();x.restore()},
 doll(x,s){/* f825: the real Chucky head (cut from the Slimeball cover); the old drawn head stays only as a fallback */
  if(CHI.complete&&CHI.naturalWidth){const w=s*.92,h=w*CHI.naturalHeight/CHI.naturalWidth;x.drawImage(CHI,-w/2,-h/2,w,h);return}
  x.save();x.fillStyle='#d94a1a';for(let i=0;i<9;i++){const a=Math.PI*(1.05+i/8*.9);x.beginPath();x.moveTo(Math.cos(a)*s*.2,Math.sin(a)*s*.2-s*.04);x.lineTo(Math.cos(a)*s*.38,Math.sin(a)*s*.36-s*.04);x.lineTo(Math.cos(a+.18)*s*.22,Math.sin(a+.18)*s*.22-s*.04);x.fill()}
  x.fillStyle=rg(x,-s*.06,-s*.08,s*.02,0,0,s*.3,[[0,'#ffe2c8'],[1,'#d99a72']]);x.beginPath();x.ellipse(0,s*.02,s*.24,s*.27,0,0,TAU);x.fill();
  x.fillStyle='#e8552a';x.beginPath();x.ellipse(0,-s*.18,s*.22,s*.08,0,Math.PI,TAU);x.fill();
  for(const sx of[-1,1]){x.fillStyle='#fff';x.beginPath();x.ellipse(sx*s*.09,-s*.02,s*.055,s*.045,0,0,TAU);x.fill();x.fillStyle='#2a7ad0';x.beginPath();x.arc(sx*s*.09,-s*.02,s*.03,0,TAU);x.fill();x.fillStyle='#111';x.beginPath();x.arc(sx*s*.09,-s*.02,s*.014,0,TAU);x.fill()}
  x.fillStyle='rgba(160,70,30,.55)';for(const[a,b]of[[-.14,.07],[-.1,.09],[-.17,.1],[.14,.07],[.1,.09],[.17,.1]]){x.beginPath();x.arc(a*s,b*s,s*.008,0,TAU);x.fill()}
  x.strokeStyle='#8a2a1a';x.lineWidth=Math.max(1,s*.02);x.beginPath();x.moveTo(-s*.07,s*.15);x.quadraticCurveTo(0,s*.19,s*.07,s*.14);x.stroke();
  x.fillStyle='#2a5cb8';x.beginPath();x.moveTo(-s*.24,s*.38);x.lineTo(-s*.12,s*.27);x.lineTo(s*.12,s*.27);x.lineTo(s*.24,s*.38);x.closePath();x.fill();x.fillStyle='#e8e2d0';x.beginPath();x.moveTo(-s*.12,s*.27);x.lineTo(0,s*.35);x.lineTo(s*.12,s*.27);x.closePath();x.fill();x.restore()},
 wheel(x,s,t){x.save();const a=(t||0)/2400;x.strokeStyle='#5a3a8a';x.lineWidth=Math.max(1,s*.04);x.beginPath();x.moveTo(-s*.2,s*.42);x.lineTo(0,0);x.lineTo(s*.2,s*.42);x.stroke();
  x.strokeStyle='#ffb43b';x.lineWidth=Math.max(1,s*.03);x.beginPath();x.arc(0,0,s*.34,0,TAU);x.stroke();for(let i=0;i<8;i++){const b=a+i/8*TAU;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(b)*s*.34,Math.sin(b)*s*.34);x.stroke();
  x.fillStyle=['#ff3b3b','#3bd1ff','#ffd23a','#7cff3a'][i%4];rr(x,Math.cos(b)*s*.34-s*.045,Math.sin(b)*s*.34-s*.02,s*.09,s*.08,s*.02);x.fill()}
  x.shadowColor='#ffd23a';x.shadowBlur=s*.2;x.fillStyle='#fff3c0';for(let i=0;i<16;i++){const b=a+i/16*TAU;x.beginPath();x.arc(Math.cos(b)*s*.34,Math.sin(b)*s*.34,s*.014,0,TAU);x.fill()}x.restore()},
 sun(x,s,t){x.save();x.rotate((t||0)/3000);x.fillStyle='#ffb21a';for(let i=0;i<12;i++){x.save();x.rotate(i/12*TAU);x.beginPath();x.moveTo(-s*.05,-s*.2);x.lineTo(0,-s*.42);x.lineTo(s*.05,-s*.2);x.fill();x.restore()}
  x.shadowColor='#ffd23a';x.shadowBlur=s*.3;x.fillStyle=rg(x,-s*.06,-s*.06,s*.02,0,0,s*.22,[[0,'#fffbe0'],[.6,'#ffd23a'],[1,'#ff8a1a']]);x.beginPath();x.arc(0,0,s*.21,0,TAU);x.fill();x.restore()},
 palm(x,s){x.save();x.strokeStyle='#111';x.fillStyle='#111';x.lineWidth=Math.max(1.5,s*.06);x.lineCap='round';x.beginPath();x.moveTo(s*.06,s*.42);x.quadraticCurveTo(-s*.06,s*.1,s*.02,-s*.16);x.stroke();
  for(const r of[-2.6,-2.0,-1.3,-.6,-.1]){x.save();x.translate(s*.02,-s*.16);x.rotate(r);x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(s*.18,-s*.1,s*.34,s*.04);x.quadraticCurveTo(s*.18,-s*.02,0,0);x.fill();x.restore()}
  x.fillStyle='#3a2a1a';for(const[a,b]of[[-.03,-.12],[.05,-.11]]){x.beginPath();x.arc(a*s,b*s,s*.035,0,TAU);x.fill()}x.restore()},
 tophat(x,s){x.save();x.fillStyle=lg(x,-s*.2,0,s*.2,0,[[0,'#111'],[.5,'#3a3a40'],[1,'#111']]);rr(x,-s*.2,-s*.34,s*.4,s*.5,s*.03);x.fill();x.fillStyle='#c0141e';x.fillRect(-s*.2,s*.04,s*.4,s*.08);
  x.fillStyle='#1a1a1e';x.beginPath();x.ellipse(0,s*.17,s*.38,s*.08,0,0,TAU);x.fill();x.fillStyle='rgba(255,255,255,.18)';x.fillRect(-s*.15,-s*.32,s*.05,s*.34);x.restore()},
 cactus(x,s){x.save();x.fillStyle=lg(x,-s*.1,0,s*.1,0,[[0,'#2a7a2a'],[.5,'#6ad04a'],[1,'#2a7a2a']]);rr(x,-s*.09,-s*.38,s*.18,s*.76,s*.09);x.fill();rr(x,-s*.32,-s*.1,s*.14,s*.3,s*.07);x.fill();rr(x,-s*.32,s*.08,s*.28,s*.12,s*.06);x.fill();rr(x,s*.18,-s*.22,s*.14,s*.28,s*.07);x.fill();rr(x,s*.04,-s*.02,s*.28,s*.12,s*.06);x.fill();
  x.strokeStyle='rgba(255,255,220,.8)';x.lineWidth=1;for(let i=0;i<8;i++){x.beginPath();x.moveTo(-s*.09,-s*.3+i*s*.09);x.lineTo(-s*.13,-s*.32+i*s*.09);x.moveTo(s*.09,-s*.3+i*s*.09);x.lineTo(s*.13,-s*.32+i*s*.09);x.stroke()}x.fillStyle='#ff4a7a';x.beginPath();x.arc(0,-s*.39,s*.05,0,TAU);x.fill();x.restore()},
 star(x,s,t){x.save();x.rotate(Math.sin((t||0)/500)*.15);x.shadowColor='#ffd23a';x.shadowBlur=s*.3;x.fillStyle=lg(x,0,-s*.4,0,s*.4,[[0,'#fff6b0'],[.5,'#ffd23a'],[1,'#c8901a']]);x.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i/10*TAU,r=i%2?s*.17:s*.4;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.closePath();x.fill();x.shadowBlur=0;x.fillStyle='rgba(255,255,255,.6)';x.beginPath();x.moveTo(0,-s*.3);x.lineTo(s*.05,-s*.08);x.lineTo(-s*.05,-s*.08);x.closePath();x.fill();x.restore()},
 mic(x,s){x.save();x.rotate(-.35);x.fillStyle=lg(x,-s*.06,0,s*.06,0,[[0,'#2a2a2e'],[.5,'#6a6a72'],[1,'#1a1a1e']]);rr(x,-s*.06,-s*.02,s*.12,s*.4,s*.05);x.fill();x.fillStyle='#d4a017';x.fillRect(-s*.065,s*.0,s*.13,s*.03);
  x.fillStyle=rg(x,-s*.06,-s*.22,s*.02,0,-s*.16,s*.18,[[0,'#ffffff'],[.4,'#c9ced6'],[1,'#5a606a']]);x.beginPath();x.arc(0,-s*.16,s*.16,0,TAU);x.fill();x.strokeStyle='rgba(40,40,50,.55)';x.lineWidth=Math.max(1,s*.012);
  for(let i=-3;i<=3;i++){x.beginPath();x.moveTo(i*s*.04,-s*.31);x.lineTo(i*s*.04,-s*.01);x.stroke();x.beginPath();x.moveTo(-s*.15,-s*.16+i*s*.04);x.lineTo(s*.15,-s*.16+i*s*.04);x.stroke()}x.restore()},
 phones(x,s){x.save();x.strokeStyle=lg(x,0,-s*.36,0,0,[[0,'#3a3a40'],[1,'#111']]);x.lineWidth=Math.max(2,s*.07);x.beginPath();x.arc(0,s*.04,s*.3,Math.PI*1.08,Math.PI*1.92);x.stroke();
  for(const sx of[-1,1]){x.fillStyle=lg(x,sx*s*.36,0,sx*s*.2,0,[[0,'#111'],[1,'#3d3d44']]);rr(x,sx>0?s*.2:-s*.38,-s*.04,s*.18,s*.3,s*.07);x.fill();x.fillStyle='#d4a017';rr(x,sx>0?s*.23:-s*.35,s*.0,s*.04,s*.22,s*.02);x.fill()}x.restore()},
};
const N={tea:'SUGAR CUBE TEA',pde:'PDE CHAIN',bean:'GREEN BEAN',slime:'SICK OF SLIME',slimejar:'SLIME JAR',brain:'BRAIN',doll:"CHUCKY'S DOLL HEAD",wheel:'FERRIS WHEEL',sun:'SUNBURST',palm:'PALM TREE',tophat:"RINGMASTER'S TOP HAT",cactus:'CACTUS',star:'SHOOTIN STAR',potato:'LOADED BAKED POTATO',ribs:'BBQ RIBS',hellshell:'HELL SHELL',ticket:'NUDY LAND TICKET',gavel:"JUDGE'S GAVEL",cig:'CANCER STICK',bulb:'MARQUEE BULB',chain:'GOLD CHAIN',diamond:'DIAMOND',sunflower:'SUNFLOWER SEEDS',eightball:'8-BALL',skull:'SOUL KEEPER SKULL',wing:'TERIYAKI WINGS',lemon:'ICED TEA LEMON',cd:'WHO DAT IS CD',mic:'BOOTH MIC',phones:'STUDIO HEADPHONES',blood:'BLOOD DRIP',knife:"CHUCKY'S KNIFE",cash:'CASH STACK',gskull:'GOLD SKULL',
 't:shrimpplate':'SHRIMP','t:pancakes':'PANCAKES','t:peachbowl':'PEACHES','t:halfpeach':'PEACH','t:eggplant':'EGGPLANT','t:chicken':'FRIED CHICKEN','t:beans':'BEANS','t:sprouts':'SPROUTS','t:mush':'MUSHROOMS','t:peppers':'PEPPERS','t:fries':'FRIES','t:wine':'WINE','t:money':'MONEY','t:bullets':'BULLETS','t:gumbobowl':'GUMBO','t:bag':'BAG','t:gun':'GUMBO TABLE'};
/* Ki 12:38 PM Oct 19: "Do drugs and guns and money for all Just Doin Me games including snake." Hand-drawn canvas pickups (no emoji, no AI art):
   money (bill, rubber-banded band, cash brick, money bag), a cartoon pistol lying flat (never aimed at anyone), a purple lean double cup, a weed leaf. Used by the Just Doin Me snake + Just Doin Me Drop only. */
const JDM={
 bill(x,s){const w=s*.9,h=s*.42;x.save();x.rotate(-.12);x.fillStyle=lg(x,-w/2,-h/2,w/2,h/2,[[0,'#d9ecc4'],[.5,'#b5d69a'],[1,'#8fb877']]);rr(x,-w/2,-h/2,w,h,s*.03);x.fill();x.strokeStyle='#2f6a2a';x.lineWidth=Math.max(1,s*.025);rr(x,-w/2+s*.04,-h/2+s*.04,w-s*.08,h-s*.08,s*.02);x.stroke();
  x.fillStyle='rgba(47,106,42,.3)';x.beginPath();x.ellipse(0,0,h*.3,h*.36,0,0,TAU);x.fill();x.strokeStyle='#2f6a2a';x.stroke();x.fillStyle='#24521f';x.font=`${Math.round(s*.13)}px Anton,Impact,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText('100',-w*.33,-h*.2);x.fillText('100',w*.33,h*.2);x.font=`${Math.round(s*.2)}px Anton,Impact,sans-serif`;x.fillText('$',0,s*.01);x.restore()},
 band(x,s){const w=s*.88,h=s*.4;x.save();x.rotate(-.08);for(let i=4;i>=0;i--){const o=i*s*.045;x.fillStyle=i%2?'#a9cc8c':'#c3e0a8';rr(x,-w/2+o*.4,-h/2-o+s*.1,w,h,s*.025);x.fill();x.strokeStyle='rgba(30,70,25,.55)';x.lineWidth=Math.max(.8,s*.012);x.stroke()}
  const T=-h/2+s*.1;x.strokeStyle='#2f6a2a';x.lineWidth=Math.max(1,s*.02);rr(x,-w/2+s*.04,T+s*.035,w-s*.08,h-s*.07,s*.02);x.stroke();x.fillStyle='#24521f';x.font=`${Math.round(s*.13)}px Anton,Impact,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText('100',-w*.32,T+h*.32);x.fillText('100',w*.32,T+h*.7);
  /* the rubber band */x.fillStyle=lg(x,-s*.06,0,s*.06,0,[[0,'#7a0e8a'],[.5,'#d23be6'],[1,'#6a0a78']]);x.fillRect(-s*.07,-h/2-s*.1,s*.14,h+s*.22);x.fillStyle='rgba(255,255,255,.35)';x.fillRect(-s*.05,-h/2-s*.1,s*.025,h+s*.22);x.restore()},
 brick(x,s){const w=s*.8,h=s*.34,d=s*.22;x.save();x.rotate(-.1);/* side */x.fillStyle='#7fa866';x.beginPath();x.moveTo(-w/2,0);x.lineTo(w/2,0);x.lineTo(w/2,d);x.lineTo(-w/2,d);x.closePath();x.fill();x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=Math.max(.6,s*.008);for(let i=1;i<7;i++){x.beginPath();x.moveTo(-w/2,i*d/7);x.lineTo(w/2,i*d/7);x.stroke()}
  /* top bill */x.fillStyle=lg(x,-w/2,-h,w/2,0,[[0,'#d2e8bb'],[1,'#a3c789']]);x.beginPath();x.moveTo(-w/2,0);x.lineTo(-w/2+s*.08,-h);x.lineTo(w/2+s*.08,-h);x.lineTo(w/2,0);x.closePath();x.fill();x.strokeStyle='#2f6a2a';x.lineWidth=Math.max(1,s*.018);x.stroke();
  x.fillStyle='#24521f';x.font=`${Math.round(s*.17)}px Anton,Impact,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText('$100',s*.04,-h*.5);
  /* two paper bands */for(const bx of[-w*.28,w*.22]){x.fillStyle='#f4e7c0';x.beginPath();x.moveTo(bx,0);x.lineTo(bx+s*.04,-h);x.lineTo(bx+s*.12,-h);x.lineTo(bx+s*.08,0);x.lineTo(bx+s*.08,d);x.lineTo(bx,d);x.closePath();x.fill();x.strokeStyle='#b8902a';x.lineWidth=Math.max(.6,s*.01);x.stroke()}x.restore()},
 gun(x,s,t){/* cartoon pistol lying flat, side view, chrome + black grip */x.save();x.rotate(Math.sin((t||0)/700)*.06);x.translate(-s*.02,-s*.04);const L=s*.86;
  /* slide */x.fillStyle=lg(x,0,-s*.2,0,-s*.02,[[0,'#f2f4f7'],[.45,'#a9b0ba'],[1,'#4a5059']]);rr(x,-L/2,-s*.2,L,s*.17,s*.035);x.fill();x.strokeStyle='#1c1f24';x.lineWidth=Math.max(1,s*.022);x.stroke();
  x.strokeStyle='rgba(20,22,26,.6)';x.lineWidth=Math.max(.7,s*.012);for(let i=0;i<6;i++){const sx=-L/2+L*.62+i*s*.035;x.beginPath();x.moveTo(sx,-s*.18);x.lineTo(sx,-s*.06);x.stroke()}
  x.fillStyle='#1c1f24';x.fillRect(L/2-s*.03,-s*.15,s*.03,s*.07);x.fillRect(-L/2+s*.02,-s*.235,s*.05,s*.04);x.fillRect(L/2-s*.09,-s*.235,s*.04,s*.04);
  /* frame */x.fillStyle='#2a2e35';rr(x,-L/2+s*.04,-s*.04,L*.7,s*.08,s*.02);x.fill();
  /* trigger guard + trigger */x.strokeStyle='#2a2e35';x.lineWidth=Math.max(1.4,s*.035);x.beginPath();x.moveTo(-s*.02,s*.04);x.quadraticCurveTo(-s*.03,s*.17,-s*.13,s*.15);x.lineTo(-s*.15,s*.04);x.stroke();x.fillStyle='#1c1f24';x.beginPath();x.moveTo(-s*.07,s*.04);x.quadraticCurveTo(-s*.06,s*.1,-s*.1,s*.12);x.lineTo(-s*.1,s*.04);x.fill();
  /* grip */x.fillStyle=lg(x,-L/2,0,-s*.12,0,[[0,'#111'],[.6,'#2b2b2b'],[1,'#151515']]);x.beginPath();x.moveTo(-s*.16,-s*.04);x.lineTo(-L/2+s*.03,-s*.04);x.lineTo(-L/2-s*.04,s*.34);x.quadraticCurveTo(-L/2+s*.02,s*.4,-L/2+s*.12,s*.38);x.lineTo(-s*.2,s*.06);x.closePath();x.fill();x.strokeStyle='#000';x.lineWidth=Math.max(1,s*.018);x.stroke();
  x.strokeStyle='rgba(255,255,255,.12)';x.lineWidth=Math.max(.6,s*.01);for(let i=0;i<5;i++){x.beginPath();x.moveTo(-L/2+s*.05+i*s*.03,s*.0);x.lineTo(-L/2+i*s*.03,s*.3);x.stroke()}
  x.fillStyle='rgba(255,255,255,.55)';rr(x,-L/2+s*.05,-s*.185,L*.8,s*.03,s*.015);x.fill();x.restore()},
 lean(x,s,t){/* purple double cup */x.save();const tw=s*.5,bw=s*.34,h=s*.68,T=-h*.5+s*.04;
  const cup=(dy,col)=>{x.beginPath();x.moveTo(-tw/2,T+dy);x.lineTo(tw/2,T+dy);x.lineTo(bw/2,T+h+dy);x.lineTo(-bw/2,T+h+dy);x.closePath();x.fillStyle=col;x.fill()};
  cup(s*.06,lg(x,-tw/2,0,tw/2,0,[[0,'#cfcac2'],[.5,'#ffffff'],[1,'#bdb7ae']]));cup(0,lg(x,-tw/2,0,tw/2,0,[[0,'#dcd7cf'],[.45,'#ffffff'],[1,'#c6c0b6']]));
  x.strokeStyle='rgba(120,110,100,.6)';x.lineWidth=Math.max(.8,s*.014);x.beginPath();x.moveTo(-tw/2+s*.02,T+h*.38);x.lineTo(tw/2-s*.02,T+h*.38);x.stroke();
  /* lid rim + purple drink */x.fillStyle='#efeae2';x.beginPath();x.ellipse(0,T,tw/2+s*.02,s*.055,0,0,TAU);x.fill();x.fillStyle=lg(x,-tw/2,0,tw/2,0,[[0,'#4b0f7a'],[.5,'#9d3bff'],[1,'#3e0a66']]);x.beginPath();x.ellipse(0,T+s*.006,tw/2-s*.02,s*.04,0,0,TAU);x.fill();
  x.fillStyle='rgba(230,190,255,.7)';x.beginPath();x.ellipse(-tw*.15,T,tw*.12,s*.012,0,0,TAU);x.fill();
  /* purple drip */x.fillStyle='#8a2be2';x.beginPath();x.moveTo(tw*.3,T+s*.02);x.quadraticCurveTo(tw*.34,T+s*.14,tw*.27,T+s*.16);x.quadraticCurveTo(tw*.22,T+s*.1,tw*.24,T+s*.02);x.fill();
  /* red straw */x.strokeStyle='#e0262f';x.lineWidth=Math.max(1.2,s*.035);x.beginPath();x.moveTo(-tw*.08,T);x.lineTo(tw*.18,T-s*.2);x.stroke();x.restore()},
 weed(x,s,t){/* seven-point leaf */x.save();x.translate(0,s*.08);const lf=(a,len,wd)=>{x.save();x.rotate(a);x.beginPath();x.moveTo(0,0);const n=7;for(let i=1;i<=n;i++){const k=i/n,y=-len*k,w=wd*Math.sin(Math.PI*k)*(i%2?1.12:.9);x.lineTo(w,y)}for(let i=n;i>=1;i--){const k=i/n,y=-len*k,w=wd*Math.sin(Math.PI*k)*(i%2?1.12:.9);x.lineTo(-w,y)}x.closePath();x.fillStyle=lg(x,-wd,0,wd,0,[[0,'#1d6b16'],[.5,'#4fc22a'],[1,'#1a5e14']]);x.fill();x.strokeStyle='#0f3d0b';x.lineWidth=Math.max(.6,s*.01);x.stroke();x.strokeStyle='rgba(200,255,170,.6)';x.beginPath();x.moveTo(0,0);x.lineTo(0,-len*.92);x.stroke();x.restore()};
  [[-1.5,.3,.05],[1.5,.3,.05],[-1.05,.4,.06],[1.05,.4,.06],[-.5,.5,.07],[.5,.5,.07],[0,.56,.075]].forEach(([a,l,w])=>lf(a,l*s,w*s));x.strokeStyle='#2c7a1e';x.lineWidth=Math.max(1,s*.03);x.beginPath();x.moveTo(0,0);x.lineTo(s*.02,s*.24);x.stroke();x.restore()},
 bag(x,s,t){/* money bag */x.save();x.globalCompositeOperation='lighter';const gg=x.createRadialGradient(0,0,1,0,0,s*.6);gg.addColorStop(0,'rgba(255,220,90,.45)');gg.addColorStop(1,'rgba(255,220,90,0)');x.fillStyle=gg;x.fillRect(-s*.6,-s*.6,s*1.2,s*1.2);x.globalCompositeOperation='source-over';
  x.fillStyle=lg(x,-s*.4,0,s*.4,0,[[0,'#6e5a2a'],[.4,'#c9a65a'],[1,'#5e4a20']]);x.beginPath();x.moveTo(-s*.1,-s*.22);x.bezierCurveTo(-s*.5,-s*.05,-s*.48,s*.42,0,s*.42);x.bezierCurveTo(s*.48,s*.42,s*.5,-s*.05,s*.1,-s*.22);x.closePath();x.fill();x.strokeStyle='#3a2a0c';x.lineWidth=Math.max(1,s*.02);x.stroke();
  x.beginPath();x.moveTo(-s*.1,-s*.22);x.lineTo(-s*.18,-s*.38);x.quadraticCurveTo(0,-s*.3,s*.18,-s*.38);x.lineTo(s*.1,-s*.22);x.closePath();x.fill();x.stroke();x.fillStyle='#d4111b';x.fillRect(-s*.13,-s*.26,s*.26,s*.05);
  x.fillStyle='#1e4d16';x.font=`${Math.round(s*.36)}px Anton,Impact,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText('$',0,s*.12);x.restore()}
};
Object.assign(F,JDM);Object.assign(N,{bill:'HUNDRED',band:'MONEY BAND',brick:'CASH BRICK',gun:'GUN',lean:'LEAN',weed:'WEED',bag:'MONEY BAG'});window.NWJDM=JDM;
/* f815 (Ki 2:15 AM Oct 20 2026: "make sure every snake got something pertaining to that specific album... each snake got its own stuff"). New hand-drawn album pickups, no emoji, no text, no people. Websites by Ki. */
const AL={
 uzi(x,s){/* Slimeball: Chucky's compact gun from the cover, lying flat as an icon (never aimed at anyone) */
  x.save();x.rotate(-.08);const m=lg(x,0,-s*.2,0,s*.1,[[0,'#6b7079'],[.4,'#2c3036'],[1,'#121417']]);
  x.fillStyle=m;rr(x,-s*.36,-s*.16,s*.62,s*.16,s*.03);x.fill();x.strokeStyle='#08090b';x.lineWidth=Math.max(1,s*.015);x.stroke();
  x.fillStyle='#1a1d21';x.fillRect(s*.26,-s*.12,s*.16,s*.06);/* barrel */x.fillStyle='#3a3f46';x.fillRect(s*.26,-s*.12,s*.16,s*.018);
  x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=Math.max(.7,s*.01);for(let i=0;i<7;i++){x.beginPath();x.moveTo(-s*.2+i*s*.05,-s*.14);x.lineTo(-s*.2+i*s*.05,-s*.04);x.stroke()}
  x.fillStyle='#16181c';rr(x,-s*.06,-s*.01,s*.12,s*.4,s*.025);x.fill();/* magazine through the grip */x.fillStyle='#2a2e34';x.fillRect(-s*.04,s*.03,s*.02,s*.34);
  x.strokeStyle='#16181c';x.lineWidth=Math.max(1.2,s*.03);x.beginPath();x.moveTo(-s*.12,0);x.quadraticCurveTo(-s*.14,s*.12,-s*.06,s*.12);x.stroke();
  x.fillStyle='#202328';x.beginPath();x.moveTo(-s*.36,-s*.14);x.lineTo(-s*.5,-s*.1);x.lineTo(-s*.5,-s*.02);x.lineTo(-s*.36,-s*.02);x.closePath();x.fill();/* folded stock */
  x.fillStyle='rgba(255,255,255,.35)';rr(x,-s*.34,-s*.155,s*.56,s*.025,s*.012);x.fill();x.restore()},
 shells(x,s){/* Slimeball: the spent brass shells on the floor of the cover */
  x.save();const one=(a,b,r)=>{x.save();x.translate(a,b);x.rotate(r);x.fillStyle=lg(x,0,-s*.05,0,s*.05,[[0,'#fff1a8'],[.35,'#e0b23c'],[.75,'#a87516'],[1,'#6e4808']]);rr(x,-s*.15,-s*.05,s*.3,s*.1,s*.02);x.fill();
   x.fillStyle='#8a5c10';x.fillRect(s*.12,-s*.055,s*.035,s*.11);x.fillStyle='#2a1a06';x.beginPath();x.ellipse(-s*.15,0,s*.015,s*.045,0,0,TAU);x.fill();x.fillStyle='rgba(255,255,255,.55)';x.fillRect(-s*.12,-s*.035,s*.22,s*.015);x.restore()};
  x.scale(1.35,1.35);one(-s*.12,-s*.12,-.5);one(s*.1,s*.02,.35);one(-s*.08,s*.18,-.1);x.restore()},
 cleaver(x,s){/* Slimeball bonus: a bloody meat cleaver */
  x.save();x.rotate(-.5);x.fillStyle=lg(x,-s*.3,-s*.3,s*.2,s*.05,[[0,'#f4f6f9'],[.5,'#b9c0ca'],[1,'#6f7782']]);x.beginPath();x.moveTo(-s*.3,-s*.3);x.lineTo(s*.12,-s*.3);x.quadraticCurveTo(s*.16,-s*.3,s*.16,-s*.25);x.lineTo(s*.16,s*.02);x.lineTo(-s*.3,s*.02);x.quadraticCurveTo(-s*.36,-s*.14,-s*.3,-s*.3);x.closePath();x.fill();x.strokeStyle='#4a5058';x.lineWidth=Math.max(1,s*.015);x.stroke();
  x.fillStyle='#2a2e34';x.beginPath();x.arc(-s*.19,-s*.2,s*.03,0,TAU);x.fill();
  x.fillStyle='#b3000f';x.beginPath();x.moveTo(-s*.3,-s*.05);x.quadraticCurveTo(-s*.15,-s*.12,0,-s*.04);x.lineTo(0,s*.02);x.lineTo(-s*.3,s*.02);x.closePath();x.fill();for(const d of[-.24,-.12,-.03]){x.beginPath();x.moveTo(d*s-s*.02,s*.02);x.quadraticCurveTo(d*s,s*.12,d*s+s*.02,s*.02);x.fill()}
  x.fillStyle=lg(x,0,-s*.08,0,0,[[0,'#3b2414'],[1,'#1a0e06']]);rr(x,s*.15,-s*.1,s*.34,s*.09,s*.03);x.fill();x.fillStyle='#c9ccd1';for(const k of[.24,.33,.42]){x.beginPath();x.arc(k*s,-s*.055,s*.012,0,TAU);x.fill()}x.restore()},
 eyeball(x,s){/* EA Monster: the monster's red eye */
  x.save();x.fillStyle=rg(x,-s*.1,-s*.12,s*.02,0,0,s*.34,[[0,'#ffffff'],[.7,'#f1ece6'],[1,'#c9bfb4']]);x.beginPath();x.arc(0,0,s*.32,0,TAU);x.fill();
  x.strokeStyle='rgba(200,20,30,.65)';x.lineWidth=Math.max(.7,s*.012);for(let i=0;i<9;i++){const a=i/9*TAU;x.beginPath();x.moveTo(Math.cos(a)*s*.31,Math.sin(a)*s*.31);x.quadraticCurveTo(Math.cos(a+.3)*s*.24,Math.sin(a+.3)*s*.24,Math.cos(a+.1)*s*.17,Math.sin(a+.1)*s*.17);x.stroke()}
  x.fillStyle=rg(x,s*.04,0,s*.02,s*.06,0,s*.16,[[0,'#ff5a3a'],[.6,'#d1120f'],[1,'#5a0404']]);x.beginPath();x.arc(s*.06,0,s*.15,0,TAU);x.fill();x.fillStyle='#0a0000';x.beginPath();x.arc(s*.07,0,s*.065,0,TAU);x.fill();
  x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.arc(s*.01,-s*.06,s*.035,0,TAU);x.fill();
  x.fillStyle='#39ff14';x.beginPath();x.moveTo(-s*.22,s*.22);x.quadraticCurveTo(-s*.2,s*.42,-s*.14,s*.4);x.quadraticCurveTo(-s*.1,s*.3,-s*.12,s*.25);x.fill();x.restore()},
 seeds(x,s){/* Sli'merre: a pile of striped sunflower seeds */
  x.save();const sd=(a,b,r,k)=>{x.save();x.translate(a*s,b*s);x.rotate(r);const w=s*.09*k,h=s*.18*k;x.fillStyle=lg(x,-w,0,w,0,[[0,'#1c1a17'],[.5,'#3a3630'],[1,'#141210']]);x.beginPath();x.moveTo(0,-h);x.bezierCurveTo(w*1.3,-h*.5,w*1.1,h*.6,0,h);x.bezierCurveTo(-w*1.1,h*.6,-w*1.3,-h*.5,0,-h);x.fill();
   x.strokeStyle='#e9e2d0';x.lineWidth=Math.max(.8,s*.016);for(const o of[-.45,0,.45]){x.beginPath();x.moveTo(o*w,-h*.75);x.quadraticCurveTo(o*w*1.2,0,o*w,h*.75);x.stroke()}x.restore()};
  [[-.22,.14,-.9,1],[.2,.16,.8,1],[0,.2,1.6,1],[-.1,-.02,-.3,1.05],[.12,-.04,.4,1.05],[0,-.2,0,1.1],[-.28,-.12,-1.2,.9],[.28,-.1,1.1,.9]].forEach(a=>sd(...a));x.restore()},
 hotwing(x,s){/* Sli'merre "Hot Wings": a red-hot glazed wing with a celery stick */
  x.save();x.rotate(.35);x.fillStyle=lg(x,0,-s*.05,0,s*.08,[[0,'#cfe9a4'],[1,'#6e9f3a']]);rr(x,-s*.42,s*.12,s*.36,s*.08,s*.04);x.fill();x.strokeStyle='rgba(60,100,30,.6)';x.lineWidth=Math.max(.7,s*.01);x.beginPath();x.moveTo(-s*.4,s*.16);x.lineTo(-s*.08,s*.16);x.stroke();
  x.fillStyle='#f3e7d0';x.beginPath();x.arc(s*.34,-s*.02,s*.05,0,TAU);x.arc(s*.37,s*.06,s*.045,0,TAU);x.fill();x.fillRect(s*.18,-s*.01,s*.16,s*.06);
  x.fillStyle=rg(x,-s*.08,-s*.08,s*.02,0,0,s*.3,[[0,'#ff8a3a'],[.5,'#d1300c'],[1,'#7a1402']]);x.beginPath();x.moveTo(s*.2,-s*.02);x.bezierCurveTo(s*.1,-s*.24,-s*.36,-s*.22,-s*.32,s*.02);x.bezierCurveTo(-s*.3,s*.2,s*.08,s*.18,s*.2,s*.06);x.closePath();x.fill();
  x.fillStyle='rgba(255,220,180,.55)';x.beginPath();x.ellipse(-s*.1,-s*.1,s*.1,s*.03,-.2,0,TAU);x.fill();x.fillStyle='#5a0e02';for(const[a,b]of[[-.18,0],[-.04,.06],[.06,-.06],[-.22,-.08]]){x.beginPath();x.arc(a*s,b*s,s*.012,0,TAU);x.fill()}x.restore()},
 gaspump(x,s){/* Sli'merre "Gas Station": a plain gas pump, no brand */
  x.save();x.fillStyle=lg(x,-s*.2,0,s*.2,0,[[0,'#8a0f14'],[.5,'#e3262e'],[1,'#7a0c10']]);rr(x,-s*.18,-s*.38,s*.32,s*.7,s*.05);x.fill();x.strokeStyle='#3a0507';x.lineWidth=Math.max(1,s*.015);x.stroke();
  x.fillStyle='#10161d';rr(x,-s*.12,-s*.3,s*.2,s*.15,s*.02);x.fill();x.fillStyle='#7dff9a';for(let i=0;i<3;i++)x.fillRect(-s*.09+i*s*.055,-s*.25,s*.04,s*.05);
  x.fillStyle='#e9e9ee';rr(x,-s*.12,-s*.08,s*.2,s*.06,s*.015);x.fill();x.fillStyle='#2b2b30';rr(x,-s*.22,s*.3,s*.4,s*.06,s*.02);x.fill();
  x.fillStyle='#1b1b1f';rr(x,s*.14,-s*.18,s*.08,s*.12,s*.02);x.fill();x.strokeStyle='#1b1b1f';x.lineWidth=Math.max(1.4,s*.03);x.beginPath();x.moveTo(s*.18,-s*.06);x.bezierCurveTo(s*.32,s*.06,s*.34,s*.22,s*.24,s*.26);x.stroke();
  x.fillStyle='rgba(255,255,255,.3)';rr(x,-s*.16,-s*.36,s*.04,s*.62,s*.02);x.fill();x.restore()},
 takeout(x,s){/* Sli'merre 2 "10pc Teriyaki": a takeout box with chopsticks */
  x.save();x.fillStyle=lg(x,-s*.3,0,s*.3,0,[[0,'#d9d4c8'],[.5,'#ffffff'],[1,'#c9c2b4']]);x.beginPath();x.moveTo(-s*.28,-s*.1);x.lineTo(s*.28,-s*.1);x.lineTo(s*.2,s*.34);x.lineTo(-s*.2,s*.34);x.closePath();x.fill();x.strokeStyle='rgba(90,80,60,.5)';x.lineWidth=Math.max(1,s*.015);x.stroke();
  x.fillStyle='#e8e2d4';x.beginPath();x.moveTo(-s*.28,-s*.1);x.lineTo(-s*.12,-s*.3);x.lineTo(-s*.02,-s*.1);x.closePath();x.fill();x.stroke();x.beginPath();x.moveTo(s*.28,-s*.1);x.lineTo(s*.12,-s*.3);x.lineTo(s*.02,-s*.1);x.closePath();x.fill();x.stroke();
  x.fillStyle='#b5171c';x.beginPath();x.arc(0,s*.12,s*.06,0,TAU);x.fill();x.strokeStyle='#8a8a90';x.lineWidth=Math.max(1,s*.012);x.beginPath();x.moveTo(-s*.06,-s*.3);x.quadraticCurveTo(0,-s*.42,s*.06,-s*.3);x.stroke();
  x.fillStyle='#7a3f12';x.beginPath();x.ellipse(-s*.08,-s*.13,s*.09,s*.05,-.3,0,TAU);x.fill();x.fillStyle='#a8571c';x.beginPath();x.ellipse(s*.06,-s*.14,s*.08,s*.045,.4,0,TAU);x.fill();x.fillStyle='rgba(255,220,160,.6)';x.beginPath();x.ellipse(-s*.1,-s*.15,s*.04,s*.012,-.3,0,TAU);x.fill();
  x.strokeStyle='#d9a55a';x.lineWidth=Math.max(1.4,s*.03);x.lineCap='round';x.beginPath();x.moveTo(s*.02,-s*.14);x.lineTo(s*.34,-s*.44);x.moveTo(s*.07,-s*.12);x.lineTo(s*.4,-s*.38);x.stroke();x.restore()},
 cowboy(x,s){/* Sli'merre 2 "John Wayne": a cowboy hat */
  x.save();x.fillStyle=lg(x,-s*.45,0,s*.45,0,[[0,'#5a3414'],[.5,'#a8682c'],[1,'#4a2a10']]);x.beginPath();x.moveTo(-s*.46,s*.02);x.quadraticCurveTo(-s*.4,s*.18,0,s*.18);x.quadraticCurveTo(s*.4,s*.18,s*.46,s*.02);x.quadraticCurveTo(s*.3,s*.1,0,s*.1);x.quadraticCurveTo(-s*.3,s*.1,-s*.46,s*.02);x.closePath();x.fill();
  x.fillStyle=lg(x,-s*.2,-s*.3,s*.2,0,[[0,'#8a5220'],[.5,'#c07a36'],[1,'#6a3c16']]);x.beginPath();x.moveTo(-s*.22,s*.1);x.bezierCurveTo(-s*.26,-s*.2,-s*.18,-s*.3,-s*.06,-s*.24);x.quadraticCurveTo(0,-s*.18,s*.06,-s*.24);x.bezierCurveTo(s*.18,-s*.3,s*.26,-s*.2,s*.22,s*.1);x.closePath();x.fill();
  x.fillStyle='#2a1608';x.fillRect(-s*.22,s*.0,s*.44,s*.06);x.fillStyle='#d4af37';x.fillRect(-s*.03,s*.005,s*.06,s*.05);x.strokeStyle='rgba(255,230,190,.35)';x.lineWidth=Math.max(.8,s*.012);x.beginPath();x.moveTo(-s*.15,-s*.18);x.quadraticCurveTo(-s*.18,-s*.05,-s*.16,s*.0);x.stroke();x.restore()},
 sunset(x,s){/* Sli'merre 2 bonus: the purple-orange sunset over the city skyline off the cover */
  x.save();x.beginPath();x.arc(0,0,s*.4,0,TAU);x.clip();x.fillStyle=lg(x,0,-s*.4,0,s*.4,[[0,'#3a1a6e'],[.45,'#c2448f'],[.75,'#ff8a3a'],[1,'#ffcf5a']]);x.fillRect(-s*.4,-s*.4,s*.8,s*.8);
  x.fillStyle=rg(x,0,s*.12,0,0,s*.12,s*.2,[[0,'#fff6c4'],[.5,'#ffc43a'],[1,'rgba(255,140,40,0)']]);x.beginPath();x.arc(0,s*.12,s*.2,0,TAU);x.fill();
  x.fillStyle='#160a24';const b=[[-.4,.12],[-.3,.02],[-.22,.16],[-.14,-.08],[-.06,.1],[.02,-.02],[.1,.14],[.18,-.12],[.26,.06],[.34,.0]];b.forEach(([a,h])=>x.fillRect(a*s,h*s+s*.12,s*.085,s*.4));
  x.fillStyle='rgba(255,210,120,.8)';for(let i=0;i<14;i++){const a=b[i%b.length];x.fillRect(a[0]*s+s*.02+((i*7)%3)*s*.02,a[1]*s+s*.17+Math.floor(i/5)*s*.05,s*.012,s*.018)}
  x.restore();x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=Math.max(1,s*.02);x.beginPath();x.arc(0,0,s*.4,0,TAU);x.stroke()},
 icedtea(x,s,t){/* Paradise "ICED TEA": a tall glass of iced tea with ice cubes, lemon and a straw, no brand */
  x.save();const tw=s*.4,bw=s*.32,T=-s*.36,B=s*.38;
  x.strokeStyle='#ffd23a';x.lineWidth=Math.max(1.4,s*.03);x.beginPath();x.moveTo(s*.02,T+s*.1);x.lineTo(s*.14,T-s*.12);x.stroke();
  x.fillStyle=lg(x,-tw/2,0,tw/2,0,[[0,'#7a3c0c'],[.4,'#c9701e'],[.7,'#e58f2e'],[1,'#7a3c0c']]);x.beginPath();x.moveTo(-tw/2+s*.02,T+s*.08);x.lineTo(tw/2-s*.02,T+s*.08);x.lineTo(bw/2-s*.02,B-s*.03);x.lineTo(-bw/2+s*.02,B-s*.03);x.closePath();x.fill();
  const cube=(a,b,r)=>{x.save();x.translate(a,b);x.rotate(r);x.fillStyle='rgba(235,250,255,.75)';rr(x,-s*.06,-s*.06,s*.12,s*.12,s*.02);x.fill();x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=Math.max(.7,s*.012);x.stroke();x.fillStyle='rgba(255,255,255,.9)';x.fillRect(-s*.04,-s*.045,s*.03,s*.012);x.restore()};
  cube(-s*.07,T+s*.16,.3);cube(s*.07,T+s*.22,-.2);cube(-s*.03,T+s*.34,.6);
  x.fillStyle='rgba(255,255,255,.18)';x.beginPath();x.moveTo(-tw/2,T);x.lineTo(tw/2,T);x.lineTo(bw/2,B);x.lineTo(-bw/2,B);x.closePath();x.fill();x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=Math.max(1,s*.018);x.stroke();
  x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.moveTo(-tw/2+s*.04,T+s*.04);x.lineTo(-tw/2+s*.08,T+s*.04);x.lineTo(-bw/2+s*.08,B-s*.06);x.lineTo(-bw/2+s*.05,B-s*.06);x.closePath();x.fill();
  x.save();x.translate(tw/2-s*.02,T+s*.02);x.fillStyle='#f6e04a';x.beginPath();x.arc(0,0,s*.11,Math.PI*.95,Math.PI*2.05);x.fill();x.fillStyle='#fff7b0';x.beginPath();x.arc(0,0,s*.085,Math.PI*.95,Math.PI*2.05);x.fill();x.strokeStyle='#e7c52a';x.lineWidth=Math.max(.7,s*.01);for(let i=1;i<5;i++){const a=Math.PI+i/5*Math.PI;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(a)*s*.08,Math.sin(a)*s*.08);x.stroke()}x.restore();
  x.fillStyle='rgba(220,245,255,.8)';for(let i=0;i<3;i++){const ph=(((t||0)/900)+i*.3)%1;x.beginPath();x.arc(-s*.1+i*s*.1,B-s*.06-ph*s*.5,s*.012,0,TAU);x.fill()}x.restore()},
 jug(x,s){/* Paradise bonus: a glass pitcher of iced tea, no brand */
  x.save();x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=Math.max(2,s*.05);x.beginPath();x.moveTo(s*.22,-s*.2);x.bezierCurveTo(s*.46,-s*.2,s*.46,s*.18,s*.2,s*.2);x.stroke();
  x.fillStyle=lg(x,-s*.25,0,s*.25,0,[[0,'#7a3c0c'],[.45,'#d27a24'],[1,'#7a3c0c']]);x.beginPath();x.moveTo(-s*.22,-s*.16);x.lineTo(s*.22,-s*.16);x.quadraticCurveTo(s*.26,s*.36,s*.18,s*.38);x.lineTo(-s*.18,s*.38);x.quadraticCurveTo(-s*.26,s*.36,-s*.22,-s*.16);x.closePath();x.fill();
  x.fillStyle='rgba(235,250,255,.7)';for(const[a,b,r]of[[-.1,-.08,.3],[.06,0,-.4],[-.04,.14,.1]]){x.save();x.translate(a*s,b*s);x.rotate(r);x.fillRect(-s*.05,-s*.05,s*.1,s*.1);x.restore()}
  x.fillStyle='#f6e04a';x.beginPath();x.arc(s*.08,s*.22,s*.07,0,TAU);x.fill();x.fillStyle='#fff7b0';x.beginPath();x.arc(s*.08,s*.22,s*.05,0,TAU);x.fill();
  x.fillStyle='rgba(255,255,255,.2)';x.beginPath();x.moveTo(-s*.24,-s*.34);x.lineTo(s*.2,-s*.34);x.lineTo(s*.3,-s*.4);x.lineTo(s*.24,-s*.28);x.quadraticCurveTo(s*.3,s*.4,s*.2,s*.42);x.lineTo(-s*.2,s*.42);x.quadraticCurveTo(-s*.3,s*.4,-s*.24,-s*.34);x.closePath();x.fill();x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=Math.max(1,s*.02);x.stroke();
  x.fillStyle='rgba(255,255,255,.6)';x.fillRect(-s*.19,-s*.28,s*.04,s*.6);x.restore()},
 salad(x,s){/* Anyways "Blue Cheese Salad": a bowl of greens with blue cheese crumbles */
  x.save();x.fillStyle='#1a1a1a';x.beginPath();x.moveTo(-s*.42,-s*.02);x.quadraticCurveTo(-s*.38,s*.34,0,s*.34);x.quadraticCurveTo(s*.38,s*.34,s*.42,-s*.02);x.closePath();x.fill();x.strokeStyle='#f1efe8';x.lineWidth=Math.max(1,s*.02);x.stroke();
  const lf=(a,b,r,c)=>{x.save();x.translate(a*s,b*s);x.rotate(r);x.fillStyle=c;x.beginPath();x.ellipse(0,0,s*.13,s*.07,0,0,TAU);x.fill();x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=Math.max(.6,s*.008);x.beginPath();x.moveTo(-s*.11,0);x.lineTo(s*.11,0);x.stroke();x.restore()};
  lf(-.26,-.06,-.4,'#3f9a2e');lf(.24,-.08,.5,'#5cbf3a');lf(-.06,-.16,.1,'#7bd34e');lf(.08,-.04,-.6,'#3a8a28');lf(-.16,-.02,.9,'#6cc844');lf(.16,-.18,-.2,'#4caf36');
  x.fillStyle='#e94a3a';for(const[a,b]of[[-.2,-.14],[.02,-.08]]){x.beginPath();x.arc(a*s,b*s,s*.045,0,TAU);x.fill()}
  for(const[a,b]of[[-.1,-.1],[.12,-.12],[-.02,-.22],[.22,-.02],[-.28,-.02],[.04,0]]){x.fillStyle='#f7f4ea';x.beginPath();x.arc(a*s,b*s,s*.035,0,TAU);x.fill();x.fillStyle='#4a7fb5';x.beginPath();x.arc(a*s+s*.01,b*s,s*.01,0,TAU);x.fill()}x.restore()},
 ink(x,s){/* Anyways: the cover's black ink, a drip splat on white paper */
  x.save();x.fillStyle='#f4f2ec';x.save();x.rotate(-.08);x.fillRect(-s*.36,-s*.36,s*.72,s*.72);x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=Math.max(.7,s*.01);x.strokeRect(-s*.36,-s*.36,s*.72,s*.72);x.restore();
  x.fillStyle='#0b0b0b';x.beginPath();for(let i=0;i<=16;i++){const a=i/16*TAU,r=s*(.18+((i*37)%5)/5*.08);x.lineTo(Math.cos(a)*r,Math.sin(a)*r-s*.04)}x.closePath();x.fill();
  for(const[a,b,r]of[[.26,-.2,.035],[-.24,.14,.03],[.2,.2,.025],[-.28,-.22,.02]]){x.beginPath();x.arc(a*s,b*s,r*s,0,TAU);x.fill()}
  for(const[a,l]of[[-.06,.32],[.08,.24]]){x.beginPath();x.moveTo(a*s-s*.025,s*.1);x.lineTo(a*s-s*.02,l*s);x.arc(a*s,l*s,s*.025,Math.PI,0,true);x.lineTo(a*s+s*.025,s*.1);x.fill()}
  x.fillStyle='rgba(255,255,255,.25)';x.beginPath();x.ellipse(-s*.07,-s*.1,s*.06,s*.025,-.5,0,TAU);x.fill();x.restore()},
 tape(x,s){/* Dr. Ev4l "Yellow Tape": a roll of yellow-and-black tape, no words */
  x.save();x.fillStyle='#f6d20a';x.beginPath();x.moveTo(s*.1,s*.2);x.lineTo(s*.46,s*.02);x.lineTo(s*.5,s*.12);x.lineTo(s*.14,s*.3);x.closePath();x.fill();x.fillStyle='#111';for(let i=0;i<4;i++){const k=i/4;x.beginPath();x.moveTo(s*(.14+k*.36),s*(.18-k*.18));x.lineTo(s*(.2+k*.36),s*(.15-k*.18));x.lineTo(s*(.24+k*.36),s*(.25-k*.18));x.lineTo(s*(.18+k*.36),s*(.28-k*.18));x.closePath();x.fill()}
  x.fillStyle=rg(x,-s*.06,-s*.08,s*.02,0,0,s*.32,[[0,'#fff27a'],[.6,'#f2c800'],[1,'#a88400']]);x.beginPath();x.arc(0,0,s*.3,0,TAU);x.fill();x.strokeStyle='rgba(120,90,0,.6)';x.lineWidth=Math.max(.6,s*.008);for(let r=.16;r<.3;r+=.03){x.beginPath();x.arc(0,0,s*r,0,TAU);x.stroke()}
  x.fillStyle='#111';for(let i=0;i<8;i++){x.save();x.rotate(i/8*TAU);x.beginPath();x.moveTo(s*.16,-s*.03);x.lineTo(s*.3,-s*.05);x.lineTo(s*.3,s*.03);x.lineTo(s*.16,s*.02);x.closePath();x.fill();x.restore()}
  x.fillStyle='#d8c9a0';x.beginPath();x.arc(0,0,s*.13,0,TAU);x.fill();x.fillStyle='#2a1e10';x.beginPath();x.arc(0,0,s*.1,0,TAU);x.fill();x.restore()},
 fsmoke(x,s,t){/* Faded in the Booth: a cloud of smoke rolling through the booth */
  x.save();const ph=(t||0)/900;const puff=(a,b,r,al)=>{const g=rg(x,a*s-r*s*.3,b*s-r*s*.3,0,a*s,b*s,r*s,[[0,'rgba(245,245,250,'+al+')'],[.6,'rgba(190,190,205,'+(al*.7)+')'],[1,'rgba(150,150,170,0)']]);x.fillStyle=g;x.beginPath();x.arc(a*s,b*s,r*s,0,TAU);x.fill()};
  puff(-.18,.12,.24,.9);puff(.14,.1,.26,.9);puff(-.02,-.08,.27,.95);puff(.22,-.18,.18,.8);puff(-.26,-.14,.16,.75);
  x.strokeStyle='rgba(235,235,245,.7)';x.lineWidth=Math.max(1,s*.03);x.lineCap='round';for(let i=0;i<2;i++){const o=Math.sin(ph*3+i)*s*.04;x.beginPath();x.moveTo(-s*.06+i*s*.14,-s*.3);x.bezierCurveTo(-s*.14+i*s*.14+o,-s*.38,s*.02+i*s*.14-o,-s*.44,-s*.06+i*s*.14,-s*.5);x.stroke()}x.restore()},
 bone(x,s){/* Dr. Ev4l "Walking Dead": an old bone */
  x.save();x.rotate(-.6);x.fillStyle=lg(x,0,-s*.08,0,s*.08,[[0,'#fffdf2'],[.5,'#e9dfc4'],[1,'#b9a982']]);rr(x,-s*.3,-s*.055,s*.6,s*.11,s*.05);x.fill();
  for(const sx of[-1,1])for(const sy of[-1,1]){x.beginPath();x.arc(sx*s*.32,sy*s*.065,s*.085,0,TAU);x.fill()}
  x.strokeStyle='rgba(110,90,50,.55)';x.lineWidth=Math.max(.7,s*.012);x.beginPath();x.moveTo(-s*.22,s*.03);x.lineTo(s*.22,s*.03);x.stroke();x.fillStyle='rgba(255,255,255,.7)';rr(x,-s*.22,-s*.04,s*.4,s*.02,s*.01);x.fill();x.restore()}
};
Object.assign(F,AL);Object.assign(N,{blood:'BLOOD',knife:'KNIFE',uzi:'UZI',shells:'SHELLS',cleaver:'CLEAVER',eyeball:'MONSTER EYE',seeds:'SUNFLOWER SEEDS',sunflower:'SUNFLOWER',hotwing:'HOT WINGS',gaspump:'GAS STATION',takeout:'10PC TERIYAKI',cowboy:'JOHN WAYNE',sunset:'SUNSET',icedtea:'ICED TEA',jug:'ICED TEA',salad:'BLUE CHEESE SALAD',ink:'INK',tape:'YELLOW TAPE',bone:'BONE',cash:'MONEY',gskull:'GOLD SKULL',ggun:'GOLD GUN',bulb:'MARQUEE BULB',blunt:'BLUNT',smoke:'SMOKE',fsmoke:'SMOKE',cup:'RED CUP'});
/* f830 (Ki 7:31 PM Oct 20 on the EA Monster snake: "Redundant need better smile and eye and another item for super like an actual Person running"): Slime Jar was on the board twice, so it is gone; Sick of Slime = the monster's real grin cut sharp from the full-size EA Monster cover; Monster Eye = his real glowing eye cut from that same cover; the BONUS is now a scared person running for his life, drawn with the same crowd art the EA Monster eats in EA Monster Run. Each falls back to its old drawing until its picture loads. */
{const ld=s=>{const i=new Image();i.decoding='async';i.src=s;return i},HD=ld('img/f830-eamon-hd.webp?v=1'),EY=ld('img/f830-eye.webp?v=1'),okI=i=>i.complete&&i.naturalWidth>0,oS=F.slime,oE=F.eyeball;
 F.slime=function(x,s,t){if(okI(HD)){const r=HD.naturalWidth/HD.naturalHeight,d=s*.98,w=r>=1?d:d*r,h=r>=1?d/r:d;x.drawImage(HD,-w/2,-h/2,w,h);return}return oS.call(this,x,s,t)};
 F.eyeball=function(x,s,t){if(okI(EY)){const d=s*.84,p=1+Math.sin((t||0)/300)*.03;x.save();x.scale(p,p);x.shadowColor='rgba(255,40,20,.55)';x.shadowBlur=s*.18;x.drawImage(EY,-d/2,-d/2,d,d);x.restore();return}return oE.call(this,x,s,t)};
 const RUN=ld('img/up2/runner.webp?v=1'),INK=ld('img/up2/ink.webp?v=1'),oI=F.ink;F.ink=function(x,s,t){if(okI(INK)){const h=s*1.0,w=h*INK.naturalWidth/INK.naturalHeight;x.drawImage(INK,-w/2,-h/2,w,h);return}return oI.call(this,x,s,t)};/* rp2 (Ki "ALL ICONS SHOULD LOOK REAL"): realistic running-person sprite, no real likeness; crowd drawing stays as fallback */
 const RP={c:'#ff2d55',top:'hood',sk:'#7a4a2c',pa:'#24375c',sh:'#f4f4f4',hc:'#120a06',bt:'jean',hair:2,ph:0,_v:.3,_ok:1,chain:false,bag:false,mood:'scared',look:1};
 F.runner=function(x,s,t){if(okI(RUN)){const r=RUN.naturalWidth/RUN.naturalHeight,d=s*1.0,w=r>=1?d:d*r,h=r>=1?d/r:d;x.drawImage(RUN,-w/2,-h/2,w,h);return}const P=window.NWPerson;if(typeof P!=='function'){x.fillStyle='#ff2d55';x.beginPath();x.arc(0,0,s*.25,0,Math.PI*2);x.fill();return}
  x.save();x.strokeStyle='rgba(255,255,255,.55)';x.lineCap='round';x.lineWidth=Math.max(1,s*.025);for(const [yy,l] of [[-.18,.22],[-.02,.3],[.14,.2]]){x.beginPath();x.moveTo(-s*.2,yy*s);x.lineTo(-s*(.2+l),yy*s);x.stroke()}x.restore();
  P(x,s*.04,s*.43,s*.82,RP,(t||0)/1000)};
 N.runner='RUNNER';}
/* f830m (Ki 7:36-7:41 PM Oct 20: "Best money and all money should match in all games", "Best money" = the Just Doin Me Drop cash stack + $100 bill, "ALL ICONS SHOULD LOOK REAL"): one money set everywhere. Stacks = the Drop's cash stack, bills/cash = the Drop's $100 bill, every money bag = one real canvas money bag; the booth mic and the weed are real photos too. Same names, points and spots; art only. */
{const ld=s=>{const i=new Image();i.decoding='async';i.src=s;return i},okI=i=>i.complete&&i.naturalWidth>0,STK=ld('img/r4/cash-stack.webp'),BIL=ld('img/r4/bill100.webp'),BAG=ld('img/up2/bag.webp?v=1'),MIC=ld('img/up2/mic.webp?v=1'),WD=ld('img/up2/weed.webp?v=1');window.NWMONEY={stack:STK,bill:BIL,bag:BAG,mic:MIC,weed:WD};
 const fit=(x,i,d,dx,dy,rot)=>{const r=i.naturalWidth/i.naturalHeight,w=r>=1?d:d*r,h=r>=1?d/r:d;x.save();x.translate(dx||0,dy||0);if(rot)x.rotate(rot);x.drawImage(i,-w/2,-h/2,w,h);x.restore()};
 const sw=(k,i,d,extra)=>{const o=F[k];F[k]=function(x,s,t){if(okI(i)){if(extra)extra(x,s,t);else fit(x,i,s*d);return}return o?o.call(this,x,s,t):undefined}};
 sw('band',STK,.9);sw('bill',BIL,.92);sw('cash',BIL,.92);/* t:money kept original (Ki 9:45 'switch back') */sw('bag',BAG,.92);sw('mic',MIC,.95);sw('weed',WD,.88);/* starticons (Ki 12:23 AM Oct 21 'change the icons for the games, everything'): the Just Doin Me snake's gun is Paradise Dive's real pistol photo, same spot and size */{const PG=ld('img/r4/pd-gun.webp');sw('gun',PG,.95)}
 sw('brick',STK,.9,(x,s)=>{fit(x,STK,s*.8,-s*.06,s*.1);fit(x,STK,s*.8,s*.06,-s*.08)});}

const S='\u00a7';const prev=window.NWFood;
window.NWFood=function(x,ch,X,Y,size,t){if(typeof ch==='string'&&ch[0]===S){const f=F[ch.slice(1)];if(f){x.save();x.translate(X,Y+Math.sin((t||0)/260+X)*size*.04);x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=size*.12;x.shadowOffsetY=size*.05;f(x,size*1.7,t||0);x.restore();return true}}return prev?prev(x,ch,X,Y,size,t):false};
/* f815 (Ki 2:15 AM Oct 20): every world's snake eats ONLY its own album, nothing repeats across worlds. PDE chain = Paradise only ("CHAINS ON"), iced tea = Paradise only. */
try{const E=(window.NW&&NW.eras)||[];const set=(slug,food,bonus,twist)=>{const e=E.find(z=>z.slug===slug);if(e&&e.snake){e.snake.food=food.map(k=>S+k);if(bonus&&e.snake.bonus!==null)e.snake.bonus=S+bonus;if(twist)e.snake.twist=twist}};
 set('slimeball',['blood','knife','uzi','blood','shells','doll'],'cleaver','Chucky in the building. Eat up.');
 set('nudy-land',['potato','ribs','hellshell','ticket','bulb','gavel','cig'],'wheel','Park closed. Eat up.');
 set('slimerre',['sunflower','seeds','hotwing','gaspump','seeds'],'sun','Sunflower Seeds. Eat up.');
 set('anyways',['eightball','salad','ink','eightball'],'palm','Anyways. Eat up.');
 set('dr-ev4l',['skull','tape','bone','skull'],'tophat','Dr. Ev4l. Eat up.');
 set('rich-shooter',['bean','cash','gskull','ggun','pde'],'diamond','Rich Shooter. Eat up.');/* Ki 11:40 PM Oct 20: 'Pde chain' - the gold chain pickup is now the real PDE chain, +3 */
 set('ea-monster',['slime','eyeball','brain','eyeball','slime'],'runner','Sick of Slime. Eat up.');
 set('slimerre-2',['wing','takeout','cowboy','wing'],'sunset','10pc Teriyaki. Eat up.');
 set('paradise',['icedtea','lemon','tea','pde','icedtea'],'jug','Iced tea in Paradise. Eat up.');
 set('just-doin-me',['band','gun','lean','weed','bill','brick','gun','band'],'bag','Just Doin Me. Eat up.');
 set('faded-in-the-booth',['mic','phones','blunt','fsmoke','cup','mic'],'star','Faded in the booth. Eat up.');
 {const gu=E.find(z=>z.slug==='gumbo');if(gu&&gu.snake&&gu.snake.food)gu.snake.food=gu.snake.food.filter(k=>k!==S+'t:gun'&&k!==S+'t:bullets'&&k!==S+'pde'&&k!==S+'tea');}/* Gumbo keeps the real table off its cover, nothing from other albums */
}catch(e){}
/* name flash on every bite: "LOADED BAKED POTATO +1" */
let st=0;window.NWFoodPop=function(Z,ch,fx,fy,pts){try{if(!Z||typeof ch!=='string'||ch[0]!==S)return;const nm=N[ch.slice(1)];if(!nm)return;
 if(!st){st=1;const c=document.createElement('style');c.textContent='.nwfp{position:absolute;z-index:6;pointer-events:none;transform:translate(-50%,-100%);font:400 15px/1 Anton,Impact,sans-serif;letter-spacing:1px;color:#fff;white-space:nowrap;text-shadow:0 2px 0 #000,0 0 8px rgba(0,0,0,.9),0 0 14px rgba(255,200,60,.7);animation:nwfp 1.1s ease-out forwards}.nwfp b{color:#ffd23a;margin-left:4px}@keyframes nwfp{0%{opacity:0;margin-top:6px}15%{opacity:1;margin-top:0}75%{opacity:1}100%{opacity:0;margin-top:-26px}}';document.head.appendChild(c)}
 if(getComputedStyle(Z).position==='static')Z.style.position='relative';const el=document.createElement('div');el.className='nwfp';el.innerHTML=nm+'<b>+'+(pts||1)+'</b>';
 el.style.top=Math.max(10,fy*100)+'%';el.style.left='0px';Z.appendChild(el);const W=Z.clientWidth||393,w=el.offsetWidth||120;el.style.left=Math.max(w/2+6,Math.min(W-w/2-6,fx*W))+'px';setTimeout(()=>el.remove(),1200)}catch(e){}};
/* Ki 10:59 PM Oct 20: "Peaches +more. They should be valued at different values." Ki 11:00 PM: "all games should have variety of values." One value table for every world snake: PEACHES +3, PEACH +1, 10PC TERIYAKI +3, TERIYAKI WINGS +2. Read by the snake engine for the bite score + the name flash. */
const PTS={'blood':1,'shells':1,'knife':2,'uzi':2,'doll':3,'potato':1,'bulb':1,'cig':1,'ribs':2,'hellshell':2,'gavel':2,'ticket':3,'gaspump':1,'hotwing':2,'sunflower':2,'seeds':3,'salad':1,'ink':2,'eightball':3,'bone':1,'tape':2,'skull':3,'bean':1,'gskull':2,'ggun':2,'cash':3,'chain':3,'eyeball':1,'brain':2,'slime':3,'cowboy':1,'wing':2,'takeout':3,'lemon':1,'tea':2,'icedtea':3,'pde':3,'weed':1,'gun':2,'lean':2,'band':3,'bill':3,'brick':3,'blunt':1,'fsmoke':1,'phones':2,'cup':2,'mic':3,'t:beans':1,'t:sprouts':1,'t:mush':1,'t:peppers':1,'t:fries':1,'t:halfpeach':1,'t:shrimpplate':2,'t:pancakes':2,'t:chicken':2,'t:wine':2,'t:peachbowl':3,'t:eggplant':3,'t:money':3,'t:bag':3,'t:gumbobowl':5};/* +1 everyday, +2 nicer, +3 the album's own item, +5 rare. The bonus pickup stays +5. */window.NWFoodPts=function(ch){return typeof ch==='string'&&ch[0]===S&&PTS[ch.slice(1)]||1};
window.NWSnakeFood={F,N};
})();
