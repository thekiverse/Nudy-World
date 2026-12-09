/* NUDY WORLD: GUMBO DROP, round 3 (Ki 2:40 AM Oct 19 2026: "Longer levels and the food change up as level up").
Load AFTER nw-games2.js. It replaces window.NWG2.gumbo (games.js calls NWG2.gumbo at open time, so the late swap is what opens).
Same kitchen Ki liked (spice shelf, steel pot, red paisley cloth), but every level is its own dish: its own catch list, bad items, vessel,
shelf jars, hanging garland and real plates cut from the Gumbo cover's table art (img/gumbo-table.webp; the handgun and bullets are never drawn).
Levels are ~3x longer (30 to 42 catches) with a WAVE 2 switch-up halfway. L5 = THE BIG POT BOIL-OVER (a hungry cartoon rat raids the pot),
L10 = THE HEALTH INSPECTOR (a drawn cartoon with a clipboard who swats the pot), both with their own HP bar. L11 haunted pumpkin stew.
Progress nw-lv-gumbo and best nw-best-gumbo carry over. Food is drawn by hand with shading, no emoji. Websites by Ki. */
(function(){if(!window.NWG2)return;
const TAU=Math.PI*2;
function rrect(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function LG(x,x0,y0,x1,y1,s){const g=x.createLinearGradient(x0,y0,x1,y1);s.forEach(([o,c])=>g.addColorStop(o,c));return g}
function RG(x,x0,y0,r0,x1,y1,r1,s){const g=x.createRadialGradient(x0,y0,r0,x1,y1,r1);s.forEach(([o,c])=>g.addColorStop(o,c));return g}
function EL(x,cx,cy,rx,ry,rot,fill){x.beginPath();x.ellipse(cx,cy,Math.abs(rx),Math.abs(ry),rot||0,0,TAU);if(fill){x.fillStyle=fill;x.fill()}}
let SEED=1;const sr=()=>{SEED=(SEED*16807)%2147483647;return(SEED-1)/2147483646};
function flecks(x,n,rx,ry,cols,sz,cx,cy){for(let i=0;i<n;i++){const a=sr()*TAU,d=Math.sqrt(sr());x.fillStyle=cols[i%cols.length];x.beginPath();x.arc((cx||0)+Math.cos(a)*rx*d,(cy||0)+Math.sin(a)*ry*d,sz*(.5+sr()*.7),0,TAU);x.fill()}}
function gloss(x,cx,cy,rx,ry,rot,a){EL(x,cx,cy,rx,ry,rot,`rgba(255,255,255,${a==null?.55:a})`)}
const IMG=src=>{const i=new Image();i.decoding='async';i.src=src;return i};
const GT=IMG('img/gumbo-table.webp?v=1'),GP=IMG('img/gumbo-props.webp?v=1'),TT=IMG('img/t/gumbo-title770.webp?v=1'),KR=IMG('img/t/gumbo-kraft.webp'),CL=IMG('img/gumbo-cloth770.webp?v=1'),CVR=IMG('img/cover-gumbo.webp?v=1'),SN=IMG('img/gumbo-cut/snake.webp?v=1'),BWL=IMG('img/gumbo-cut/bowl.webp?v=1'),SGN=IMG('img/gumbo-cut/sign-black-logo.webp?v=1'),BR=IMG('img/fl-brick.webp');
/* real dishes cut from the Gumbo cover's table (img/gumbo-table.webp). x 523-748 of row 2 (the handgun and the bullet bowl) is never sampled. */
const CUT={shrimp:[0,0,128,88],pancakes:[130,0,128,76],peaches:[260,0,128,62],peach:[390,0,128,95],eggplant:[520,0,99,128],fish:[621,0,128,63],greenbeans:[751,0,128,75],sprouts:[881,0,128,67],potatoes:[0,130,128,83],peppers:[130,130,128,91],fries:[260,130,84,128],bottle:[346,130,45,128],bowl:[750,130,128,85]};
const GPC={snake:[0,0,420,191],wine:[264,193,60,189]};
function shrimpArt(x,S,t){/* KV-505: detailed boiled Gulf shrimp (curled body, 6 shell segments, tail fan, legs, feelers, eye, wet gloss) */x.save();const r=S*.5;x.lineCap='round';x.lineJoin='round';
 x.strokeStyle='rgba(140,30,10,.9)';x.lineWidth=Math.max(1,r*.04);x.beginPath();x.moveTo(r*.55,-r*.35);x.quadraticCurveTo(r*1.1,-r*1.05,r*.2,-r*1.15);x.moveTo(r*.5,-r*.28);x.quadraticCurveTo(r*1.25,-r*.7,r*1.05,-r*1.2);x.stroke();
 x.strokeStyle='#e0603a';x.lineWidth=Math.max(1,r*.05);for(let i=0;i<5;i++){const a=-.2+i*.42,px=Math.cos(a)*r*.25,py=Math.sin(a)*r*.25+r*.05;x.beginPath();x.moveTo(px,py);x.lineTo(px-r*.12,py+r*.22);x.stroke()}
 const seg=[[.45,-.18,.36],[.25,-.42,.36],[-.08,-.5,.34],[-.38,-.38,.31],[-.55,-.08,.27],[-.5,.2,.22]];
 for(let i=seg.length-1;i>=0;i--){const[a,b,c]=seg[i],g=x.createRadialGradient(a*r-c*r*.3,b*r-c*r*.4,1,a*r,b*r,c*r*1.05);g.addColorStop(0,'#ffe2c6');g.addColorStop(.35,'#ff9a6a');g.addColorStop(.8,'#e5532f');g.addColorStop(1,'#a8301a');x.fillStyle=g;x.beginPath();x.arc(a*r,b*r,c*r,0,Math.PI*2);x.fill();
  x.strokeStyle='rgba(255,240,225,.75)';x.lineWidth=Math.max(1,r*.05);x.beginPath();x.arc(a*r,b*r,c*r*.92,-2.3,-.9);x.stroke();x.strokeStyle='rgba(150,35,15,.55)';x.lineWidth=Math.max(1,r*.03);x.beginPath();x.arc(a*r,b*r,c*r,.4,1.9);x.stroke()}
 /* tail fan */x.fillStyle='#d8432a';x.beginPath();x.moveTo(-r*.5,r*.32);x.lineTo(-r*.92,r*.62);x.lineTo(-r*.6,r*.5);x.lineTo(-r*.55,r*.82);x.lineTo(-r*.38,r*.5);x.lineTo(-r*.15,r*.72);x.lineTo(-r*.3,r*.34);x.closePath();x.fill();x.strokeStyle='#ffb48a';x.lineWidth=Math.max(1,r*.025);x.stroke();
 /* head + eye */const hg=x.createRadialGradient(r*.55,-r*.2,1,r*.6,-r*.1,r*.4);hg.addColorStop(0,'#ffcaa4');hg.addColorStop(1,'#d9502c');x.fillStyle=hg;x.beginPath();x.ellipse(r*.62,-r*.08,r*.34,r*.27,.5,0,Math.PI*2);x.fill();
 x.fillStyle='#1a0a05';x.beginPath();x.arc(r*.72,-r*.22,r*.07,0,Math.PI*2);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(r*.74,-r*.24,r*.025,0,Math.PI*2);x.fill();
 /* cajun seasoning flecks + wet gloss */x.fillStyle='rgba(120,20,0,.6)';for(let i=0;i<14;i++){const a=i*2.4,d=r*(.15+(i%5)*.09);x.fillRect(Math.cos(a)*d-r*.1,Math.sin(a)*d-r*.2,r*.04,r*.04)}
 x.fillStyle='rgba(255,255,255,.6)';x.beginPath();x.ellipse(r*.05,-r*.62,r*.2,r*.05,-.2,0,Math.PI*2);x.fill();x.restore()}

/* ---- hand-drawn food, unit space (about -50..50), shaded and glossy ---- */
const D={};
D.shrimp=x=>shrimpArt(x,100,0);
D.crab=x=>{x.lineCap='round';for(const s of[-1,1]){for(let k=0;k<4;k++){const y0=-2+k*8;x.strokeStyle='#8f2410';x.lineWidth=8;x.beginPath();x.moveTo(s*24,y0);x.quadraticCurveTo(s*44,y0-12+k*3,s*52,y0+10+k*4);x.stroke();x.strokeStyle='#e05a2a';x.lineWidth=5;x.stroke();x.strokeStyle='rgba(255,200,160,.7)';x.lineWidth=1.5;x.beginPath();x.moveTo(s*28,y0-3);x.quadraticCurveTo(s*42,y0-13+k*3,s*48,y0+2+k*4);x.stroke()}
  x.strokeStyle='#9a2a12';x.lineWidth=9;x.beginPath();x.moveTo(s*18,-14);x.quadraticCurveTo(s*30,-30,s*34,-36);x.stroke();x.strokeStyle='#e8642e';x.lineWidth=6;x.stroke();
  x.save();x.translate(s*38,-42);x.rotate(s*-.5);EL(x,0,0,14,10,0,RG(x,-4,-4,1,0,0,15,[[0,'#ffc49a'],[.5,'#f0622c'],[1,'#a52a10']]));x.fillStyle='#e8582a';x.beginPath();x.moveTo(-4,-8);x.quadraticCurveTo(4,-24,12,-18);x.quadraticCurveTo(6,-12,4,-6);x.fill();x.beginPath();x.moveTo(6,-4);x.quadraticCurveTo(20,-12,18,-4);x.quadraticCurveTo(12,0,8,2);x.fill();x.fillStyle='#2a0c06';x.beginPath();x.arc(11,-19,2.6,0,TAU);x.arc(17,-6,2.4,0,TAU);x.fill();gloss(x,-3,-4,6,2.5,-.3,.5);x.restore()}
 EL(x,0,4,36,26,0,'rgba(80,15,5,.35)');
 x.fillStyle='#c2381a';for(const s of[-1,1]){x.beginPath();x.moveTo(s*30,-8);x.lineTo(s*44,-4);x.lineTo(s*31,2);x.fill()}
 EL(x,0,0,35,25,0,RG(x,-10,-12,2,0,0,36,[[0,'#ffd2a0'],[.3,'#ff8a46'],[.75,'#d63e18'],[1,'#8a1c0a']]));
 x.strokeStyle='rgba(140,30,10,.5)';x.lineWidth=1.2;x.beginPath();x.moveTo(-18,-6);x.quadraticCurveTo(0,4,18,-6);x.stroke();x.beginPath();x.moveTo(0,-22);x.lineTo(0,-6);x.stroke();
 SEED=7;flecks(x,26,30,20,['rgba(120,20,0,.55)','rgba(255,230,200,.6)'],1.4);
 for(const s of[-1,1]){x.strokeStyle='#7a1a08';x.lineWidth=2.5;x.beginPath();x.moveTo(s*6,-22);x.lineTo(s*8,-30);x.stroke();EL(x,s*8,-31,3.4,3.4,0,'#140504');EL(x,s*8.8,-32,1.1,1.1,0,'#fff')}
 gloss(x,-10,-12,13,5,-.25,.55);gloss(x,12,-14,5,2,.3,.35)};
D.sausage=x=>{x.save();x.rotate(-.35);EL(x,2,14,42,8,0,'rgba(60,15,5,.3)');rrect(x,-42,-15,74,30,15);x.fillStyle=LG(x,0,-15,0,15,[[0,'#d27a48'],[.35,'#a83c1c'],[1,'#4e1406']]);x.fill();
 x.save();rrect(x,-42,-15,74,30,15);x.clip();x.strokeStyle='rgba(40,10,4,.55)';x.lineWidth=4;for(let k=-3;k<3;k++){x.beginPath();x.moveTo(-30+k*14,-18);x.lineTo(-18+k*14,18);x.stroke()}SEED=3;flecks(x,30,36,12,['rgba(255,190,140,.5)','rgba(60,10,0,.4)'],1.2,-5,0);x.restore();
 EL(x,32,0,10,15,0,RG(x,30,-3,1,32,0,14,[[0,'#f2b29a'],[.6,'#d0745a'],[1,'#8a2e1a']]));SEED=9;flecks(x,14,7,11,['#fff0e0','#a8361e','#f7d0c0'],1.4,32,0);
 x.strokeStyle='rgba(255,230,210,.65)';x.lineWidth=3;x.lineCap='round';x.beginPath();x.moveTo(-32,-9);x.lineTo(16,-10);x.stroke();x.restore()};
D.okra=x=>{x.save();x.rotate(.5);EL(x,4,6,14,44,0,'rgba(30,50,10,.25)');x.beginPath();x.moveTo(-12,-34);x.quadraticCurveTo(-16,10,0,48);x.quadraticCurveTo(16,10,12,-34);x.closePath();x.fillStyle=LG(x,-15,0,15,0,[[0,'#2c5e10'],[.45,'#94c650'],[.7,'#5c9a2c'],[1,'#22480c']]);x.fill();
 x.strokeStyle='rgba(210,240,160,.55)';x.lineWidth=1.4;for(const k of[-6,0,6]){x.beginPath();x.moveTo(k,-32);x.quadraticCurveTo(k*1.2,10,0,46);x.stroke()}
 rrect(x,-13,-44,26,12,5);x.fillStyle=LG(x,0,-44,0,-32,[[0,'#c9cf8a'],[1,'#6c7a2e']]);x.fill();x.fillStyle='#5a4a1e';rrect(x,-3,-54,6,12,3);x.fill();gloss(x,-5,-6,2.5,18,0,.4);x.restore()};
D.corn=x=>{x.save();x.rotate(.45);EL(x,4,8,22,48,0,'rgba(60,40,0,.28)');rrect(x,-21,-46,42,92,20);x.fillStyle='#d8981a';x.fill();x.save();rrect(x,-21,-46,42,92,20);x.clip();
 for(let r=0;r<13;r++)for(let c=-3;c<=3;c++){const X=c*7+(r%2)*3.5-1,Y=-44+r*7.4;rrect(x,X-3.4,Y-3.2,6.8,6.6,2.4);x.fillStyle=RG(x,X-1.2,Y-1.2,.3,X,Y,4.6,[[0,'#fff6b0'],[.5,'#f5c838'],[1,'#c4840e']]);x.fill()}
 x.fillStyle=LG(x,-21,0,21,0,[[0,'rgba(80,40,0,.55)'],[.3,'rgba(0,0,0,0)'],[.7,'rgba(0,0,0,0)'],[1,'rgba(80,40,0,.6)']]);x.fillRect(-22,-48,44,96);x.restore();
 x.fillStyle='rgba(255,250,210,.55)';rrect(x,-12,-36,5,60,3);x.fill();x.fillStyle='rgba(255,220,90,.35)';EL(x,6,-10,6,22,0);x.fill();x.restore()};
D.potato=x=>{EL(x,2,10,36,10,0,'rgba(60,15,5,.3)');x.save();x.rotate(.3);EL(x,0,0,36,28,0,RG(x,-12,-12,2,0,0,38,[[0,'#f2a090'],[.4,'#c85646'],[.85,'#8a2c22'],[1,'#5a1612']]));
 x.strokeStyle='rgba(70,20,10,.6)';x.lineWidth=1.5;for(const[a,b] of[[-14,4],[10,-10],[16,12],[-4,-16]]){x.beginPath();x.arc(a,b,2.6,.3,2.6);x.stroke()}
 SEED=5;flecks(x,22,30,22,['rgba(200,60,20,.7)','rgba(255,170,90,.6)','rgba(90,20,10,.5)'],1.3);gloss(x,-12,-12,12,6,-.3,.5);gloss(x,14,-4,4,2,0,.3);x.restore()};
D.crawfish=x=>{x.save();x.rotate(-.2);x.lineCap='round';x.strokeStyle='#7a1408';x.lineWidth=1.4;x.beginPath();x.moveTo(-18,-30);x.quadraticCurveTo(-30,-58,-6,-60);x.moveTo(-12,-30);x.quadraticCurveTo(4,-60,22,-52);x.stroke();
 for(const s of[-1,1]){x.strokeStyle='#8a1a0a';x.lineWidth=6;x.beginPath();x.moveTo(s*8,-22);x.quadraticCurveTo(s*24,-32,s*26,-42);x.stroke();x.save();x.translate(s*28,-46);x.rotate(s*.35);EL(x,0,0,9,14,0,RG(x,-3,-5,1,0,0,15,[[0,'#ff9a6a'],[.6,'#c8301a'],[1,'#6a1006']]));x.fillStyle='#b82a14';x.beginPath();x.moveTo(-6,-10);x.lineTo(-3,-26);x.lineTo(1,-11);x.fill();x.beginPath();x.moveTo(2,-11);x.lineTo(7,-24);x.lineTo(7,-8);x.fill();gloss(x,-3,-4,3,6,0,.45);x.restore()}
 const seg=[[0,-12,15],[0,2,13],[1,14,12],[3,25,11],[6,35,10],[10,43,8]];for(let i=seg.length-1;i>=0;i--){const[a,b,c]=seg[i];EL(x,a,b,c,c*.75,0,RG(x,a-4,b-3,1,a,b,c,[[0,'#ff9a72'],[.55,'#d03a1c'],[1,'#7a1608']]));x.strokeStyle='rgba(255,210,180,.55)';x.lineWidth=1.3;x.beginPath();x.ellipse(a,b,c*.85,c*.6,0,3.6,5.8);x.stroke()}
 x.fillStyle='#c22c14';x.beginPath();x.moveTo(10,46);x.lineTo(-2,58);x.lineTo(10,54);x.lineTo(14,60);x.lineTo(18,54);x.lineTo(26,56);x.closePath();x.fill();
 EL(x,0,-24,12,14,0,RG(x,-4,-28,1,0,-24,15,[[0,'#ffb08a'],[1,'#a8220e']]));EL(x,-5,-32,2.2,2.2,0,'#120403');EL(x,5,-32,2.2,2.2,0,'#120403');gloss(x,-4,-14,4,8,0,.4);x.restore()};
D.lemon=x=>{x.save();x.rotate(-.25);EL(x,3,12,38,10,0,'rgba(80,60,0,.25)');EL(x,0,5,37,30,0,LG(x,0,-25,0,35,[[0,'#ffe23a'],[1,'#c48c06']]));EL(x,0,0,36,28,0,'#f4cc16');EL(x,0,-1,32,24,0,'#fff7d2');
 EL(x,0,-1,29,21.5,0,RG(x,-6,-6,1,0,-1,30,[[0,'#fff6a0'],[.6,'#f7dc4a'],[1,'#e8bc1a']]));x.strokeStyle='rgba(255,252,230,.9)';x.lineWidth=1.6;for(let k=0;k<10;k++){const a=k/10*TAU;x.beginPath();x.moveTo(0,-1);x.lineTo(Math.cos(a)*29,-1+Math.sin(a)*21.5);x.stroke()}
 EL(x,0,-1,3.5,2.6,0,'#fffbe8');for(const[a,b] of[[8,4],[-10,-6]]){EL(x,a,b,2,3.4,.6,'#f6efc8')}gloss(x,-12,-9,9,3.5,-.2,.6);x.restore()};
function wing(x,hot){x.save();x.rotate(-.4);EL(x,4,14,40,9,0,'rgba(60,20,0,.3)');x.beginPath();x.ellipse(-10,0,28,23,0,0,TAU);x.moveTo(8,-11);x.quadraticCurveTo(30,-14,40,-8);x.quadraticCurveTo(48,0,40,8);x.quadraticCurveTo(30,14,8,11);x.closePath();
 x.fillStyle=hot?RG(x,-18,-10,2,-4,0,46,[[0,'#ffb27a'],[.35,'#f0521a'],[.8,'#a8200a'],[1,'#5a0e04']]):RG(x,-18,-10,2,-4,0,46,[[0,'#ffe2a0'],[.35,'#e2a446'],[.8,'#a8601a'],[1,'#5e2e08']]);x.fill();
 SEED=hot?11:13;for(let i=0;i<16;i++){const a=sr()*TAU,d=sr()*20;EL(x,-10+Math.cos(a)*d,Math.sin(a)*d*.8,2+sr()*2.4,1.6+sr()*1.6,a,hot?'rgba(120,10,0,.35)':'rgba(120,60,10,.35)')}
 if(hot){x.fillStyle='rgba(255,255,255,.55)';for(const[a,b,c] of[[-20,-12,7],[-2,-14,4],[24,-8,5]])gloss(x,a,b,c,2,-.3,.6);x.fillStyle='#b8200a';x.beginPath();x.moveTo(-14,20);x.quadraticCurveTo(-12,30,-10,20);x.fill()}
 else{flecks(x,34,30,20,['#1a1208','#2a1e10','#f6e04a','#ffe97a'],1.1,-6,0);gloss(x,-18,-11,10,3.5,-.3,.45)}x.restore()}
D.wingLP=x=>wing(x,false);D.wingHot=x=>wing(x,true);
D.fries=x=>{x.save();x.rotate(-.15);EL(x,2,40,30,7,0,'rgba(60,30,0,.25)');const F=[[-18,-4,-.22,74],[-7,-10,-.08,84],[5,-6,.06,80],[16,-2,.2,72],[-1,4,.0,70]];for(const[a,b,r,l] of F){x.save();x.translate(a,b);x.rotate(r);rrect(x,-5.5,-l/2,11,l,3);x.fillStyle=LG(x,-6,0,6,0,[[0,'#b8701a'],[.35,'#ffdc72'],[.65,'#f4b846'],[1,'#a4600e']]);x.fill();x.fillStyle='rgba(150,80,10,.55)';x.fillRect(-5.5,-l/2,11,4);x.fillStyle='rgba(255,255,255,.7)';x.fillRect(-3,-l/2+8,1.5,l*.5);x.restore()}
 SEED=4;flecks(x,26,22,36,['rgba(255,255,255,.9)'],.9,0,-4);x.restore()};
D.catfish=x=>{x.save();x.rotate(.2);EL(x,2,14,46,9,0,'rgba(60,30,0,.3)');x.beginPath();x.moveTo(-48,-2);x.bezierCurveTo(-40,-22,10,-26,40,-12);x.quadraticCurveTo(52,-6,50,4);x.bezierCurveTo(40,20,-10,22,-40,12);x.quadraticCurveTo(-52,8,-48,-2);x.closePath();
 x.fillStyle=RG(x,-10,-12,4,0,0,56,[[0,'#ffe196'],[.45,'#e6a442'],[.85,'#a85c16'],[1,'#6a3408']]);x.fill();x.save();x.clip();SEED=21;for(let i=0;i<90;i++){const X=-48+sr()*98,Y=-22+sr()*42,r=.8+sr()*2.2;x.fillStyle=i%3?'rgba(255,236,170,.55)':'rgba(120,60,10,.45)';x.beginPath();x.arc(X,Y,r,0,TAU);x.fill()}
 x.fillStyle='rgba(90,40,5,.35)';x.fillRect(-60,10,120,20);x.restore();gloss(x,-14,-12,16,3.5,-.15,.4);x.restore()};
D.hush=x=>{EL(x,2,24,26,6,0,'rgba(60,30,0,.3)');EL(x,0,0,26,25,0,RG(x,-9,-10,2,0,0,27,[[0,'#ffd27a'],[.45,'#d88a2c'],[.9,'#8a4410'],[1,'#5a2a08']]));SEED=31;flecks(x,40,22,21,['rgba(255,230,160,.6)','rgba(110,50,8,.5)'],1.3);
 x.strokeStyle='rgba(90,40,8,.7)';x.lineWidth=1.6;x.beginPath();x.moveTo(-12,-6);x.quadraticCurveTo(-2,-2,6,-10);x.stroke();x.fillStyle='#4a8a22';for(const[a,b] of[[8,6],[-8,10],[12,-4]]){x.fillRect(a,b,3,1.6)}gloss(x,-9,-11,8,3,-.4,.45)};
D.hotsauce=x=>{x.save();x.rotate(.3);EL(x,2,46,18,5,0,'rgba(40,0,0,.3)');rrect(x,-15,-12,30,58,7);x.fillStyle=LG(x,-15,0,15,0,[[0,'#5a0404'],[.3,'#e8261a'],[.55,'#ff5a3a'],[1,'#6a0604']]);x.fill();
 rrect(x,-6.5,-38,13,30,4);x.fillStyle=LG(x,-7,0,7,0,[[0,'#6a0604'],[.45,'#ff4a2e'],[1,'#6a0604']]);x.fill();rrect(x,-8,-48,16,12,3);x.fillStyle=LG(x,-8,0,8,0,[[0,'#b8b8b0'],[.5,'#ffffff'],[1,'#a0a098']]);x.fill();
 rrect(x,-13,4,26,26,3);x.fillStyle='#f2e2b8';x.fill();x.fillStyle='#b81a10';x.font='900 11px Anton,Impact,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('HOT',0,13);x.fillStyle='#3a1a0a';x.font='700 6px Arial,sans-serif';x.fillText('LOUISIANA',0,23);
 x.fillStyle='rgba(255,255,255,.6)';rrect(x,-10,-8,3.5,46,2);x.fill();x.restore()};
D.beans=x=>{const bean=(cx,cy,r)=>{x.save();x.translate(cx,cy);x.rotate(r);x.beginPath();x.moveTo(-16,-4);x.bezierCurveTo(-18,-16,4,-18,14,-10);x.bezierCurveTo(22,-4,20,10,8,12);x.bezierCurveTo(0,13,-2,6,-8,8);x.bezierCurveTo(-16,10,-15,4,-16,-4);x.closePath();
  x.fillStyle=RG(x,-4,-8,1,0,0,22,[[0,'#d0604a'],[.4,'#8a1e16'],[1,'#3a0604']]);x.fill();gloss(x,-2,-9,7,2.4,-.2,.6);x.restore()};
 EL(x,0,16,36,8,0,'rgba(40,5,0,.3)');bean(-14,8,.3);bean(14,10,-.5);bean(0,-8,.1)};
D.rice=x=>{EL(x,0,22,38,9,0,'rgba(60,50,30,.3)');x.beginPath();x.moveTo(-36,18);x.quadraticCurveTo(-34,-30,0,-30);x.quadraticCurveTo(34,-30,36,18);x.quadraticCurveTo(0,28,-36,18);x.closePath();x.fillStyle=RG(x,-10,-16,2,0,0,44,[[0,'#ffffff'],[.6,'#ece6d4'],[1,'#b0a68c']]);x.fill();
 x.save();x.clip();SEED=41;for(let i=0;i<70;i++){const X=-34+sr()*68,Y=-30+sr()*50;x.fillStyle=i%4?'rgba(255,255,250,.95)':'rgba(170,160,130,.6)';EL(x,X,Y,3,1.3,sr()*3);x.fill()}x.restore();x.fillStyle='#4a9a2a';for(const[a,b] of[[-8,-14],[10,-6],[2,6],[-16,4]])rrect(x,a,b,4,2.4,1),x.fill()};
D.mac=x=>{EL(x,2,20,38,8,0,'rgba(90,50,0,.3)');x.beginPath();x.moveTo(-36,12);x.bezierCurveTo(-40,-20,-12,-30,4,-26);x.bezierCurveTo(30,-26,42,-6,34,14);x.quadraticCurveTo(0,26,-36,12);x.fillStyle=RG(x,-8,-14,2,0,0,44,[[0,'#ffe68a'],[.5,'#f4ac2a'],[1,'#a8580a']]);x.fill();
 x.save();x.clip();SEED=51;x.lineCap='round';for(let i=0;i<22;i++){const X=-32+sr()*64,Y=-24+sr()*38,a=sr()*TAU;x.strokeStyle='#c87a12';x.lineWidth=6;x.beginPath();x.arc(X,Y,5,a,a+2.6);x.stroke();x.strokeStyle='#ffe28a';x.lineWidth=3.5;x.beginPath();x.arc(X,Y,5,a,a+2.6);x.stroke()}
 for(let i=0;i<9;i++){EL(x,-28+sr()*56,-20+sr()*30,3+sr()*4,2+sr()*2,sr()*3,'rgba(150,70,10,.55)')}x.restore();gloss(x,-10,-16,10,3,-.2,.5)};
D.greens=x=>{EL(x,0,20,38,8,0,'rgba(10,30,0,.3)');const leaf=(cx,cy,r,s,c1,c2)=>{x.save();x.translate(cx,cy);x.rotate(r);x.beginPath();x.moveTo(0,-s);x.bezierCurveTo(s*.9,-s*.7,s*.8,s*.6,0,s);x.bezierCurveTo(-s*.8,s*.6,-s*.9,-s*.7,0,-s);x.fillStyle=LG(x,-s,0,s,0,[[0,c2],[.5,c1],[1,c2]]);x.fill();
  x.strokeStyle='rgba(190,230,140,.7)';x.lineWidth=1.6;x.beginPath();x.moveTo(0,-s*.9);x.lineTo(0,s*.9);x.stroke();x.lineWidth=.9;for(let k=-3;k<=3;k++){x.beginPath();x.moveTo(0,k*s*.22);x.quadraticCurveTo(s*.3,k*s*.22-s*.12,s*.6,k*s*.22-s*.2);x.moveTo(0,k*s*.22);x.quadraticCurveTo(-s*.3,k*s*.22-s*.12,-s*.6,k*s*.22-s*.2);x.stroke()}gloss(x,-s*.25,-s*.3,s*.18,s*.4,.2,.25);x.restore()};
 leaf(-14,2,-.9,28,'#4c8c2a','#1c3e0c');leaf(14,0,.8,28,'#3e7a22','#163408');leaf(0,-6,.1,30,'#5a9a34','#204a10');x.fillStyle='#c2281a';for(const[a,b] of[[-6,10],[8,-14],[14,10]])rrect(x,a,b,3,2,1),x.fill()};
D.cornbread=x=>{x.save();x.rotate(-.15);EL(x,3,26,40,8,0,'rgba(80,40,0,.3)');rrect(x,-34,-14,68,40,6);x.fillStyle=LG(x,0,-14,0,26,[[0,'#c8801e'],[1,'#7a4208']]);x.fill();rrect(x,-34,-26,68,30,6);x.fillStyle=RG(x,-10,-18,2,0,-12,44,[[0,'#ffe08a'],[.6,'#f0b44a'],[1,'#b8701a']]);x.fill();
 x.save();rrect(x,-34,-14,68,40,6);x.clip();SEED=61;for(let i=0;i<36;i++){x.fillStyle=i%2?'rgba(255,220,120,.7)':'rgba(120,60,0,.45)';x.beginPath();x.arc(-32+sr()*64,-10+sr()*34,.8+sr()*1.6,0,TAU);x.fill()}x.restore();
 SEED=63;flecks(x,14,28,10,['rgba(160,90,20,.5)'],1.4,0,-12);rrect(x,-10,-30,22,12,3);x.fillStyle=LG(x,0,-30,0,-18,[[0,'#fffbe0'],[1,'#f4d860']]);x.fill();x.fillStyle='rgba(255,226,90,.75)';x.beginPath();x.moveTo(-12,-20);x.quadraticCurveTo(-16,-8,-6,-14);x.quadraticCurveTo(4,-10,14,-20);x.closePath();x.fill();gloss(x,-4,-28,6,2,0,.7);x.restore()};
D.yam=x=>{x.save();x.rotate(.4);EL(x,2,16,34,8,0,'rgba(80,30,0,.3)');x.beginPath();x.moveTo(-34,8);x.bezierCurveTo(-30,-20,20,-26,34,-6);x.bezierCurveTo(36,10,10,20,-34,8);x.fillStyle=RG(x,-6,-10,2,0,0,40,[[0,'#ffc070'],[.45,'#f2741a'],[1,'#8a3206']]);x.fill();
 gloss(x,-6,-10,14,4,-.15,.6);gloss(x,16,-8,5,2,0,.5);x.fillStyle='rgba(160,60,0,.4)';x.beginPath();x.moveTo(-10,12);x.quadraticCurveTo(-8,22,-6,12);x.fill();x.restore()};
D.crabLeg=x=>{const leg=(r,dy)=>{x.save();x.translate(0,dy);x.rotate(r);const segs=[[-48,-12,16],[-10,22,14],[24,48,11]];segs.forEach(([a,b,w])=>{rrect(x,a,-w/2,b-a,w,w/2);x.fillStyle=LG(x,0,-w/2,0,w/2,[[0,'#ff8a5a'],[.3,'#e2401c'],[.62,'#b8280e'],[.8,'#f6dcc0'],[1,'#c8a080']]);x.fill();
  SEED=91+a;flecks(x,6,(b-a)/2-3,w*.2,['rgba(120,20,0,.45)'],1,(a+b)/2,-w*.15);x.fillStyle='rgba(255,235,215,.7)';rrect(x,a+4,-w/2+2,b-a-8,2.2,1);x.fill()});
  for(const k of[-11,23]){EL(x,k,0,5,8.5,0,RG(x,k-1,-2,1,k,0,9,[[0,'#ff9a6a'],[1,'#a8220c']]))}EL(x,-48,0,5,8,0,'#fff6ea');EL(x,-48,0,3.4,5.6,0,'#f4dcc8');x.restore()};
 EL(x,0,24,48,8,0,'rgba(60,10,0,.3)');leg(-.38,-4);leg(.3,8)};
D.butter=x=>{EL(x,0,26,30,7,0,'rgba(40,30,0,.3)');x.beginPath();x.moveTo(-26,-8);x.lineTo(-20,22);x.quadraticCurveTo(0,30,20,22);x.lineTo(26,-8);x.closePath();x.fillStyle=LG(x,-26,0,26,0,[[0,'#a8aeb6'],[.3,'#ffffff'],[.6,'#d8dce2'],[1,'#7a8088']]);x.fill();
 EL(x,0,-8,26,8,0,'#e8ecf0');EL(x,0,-8,22,6,0,RG(x,-6,-10,1,0,-8,24,[[0,'#fff6a8'],[.6,'#ffd23a'],[1,'#d89a0a']]));gloss(x,-8,-10,8,1.8,0,.7);x.fillStyle='rgba(255,255,255,.6)';rrect(x,-18,-2,3,20,2);x.fill()};
D.bell=x=>{EL(x,2,30,32,7,0,'rgba(10,30,0,.3)');const lob=(a,c)=>EL(x,a,4,17,26,a*.012,RG(x,a-6,-6,2,a,4,28,[[0,'#8fd060'],[.5,c],[1,'#123e06']]));lob(-14,'#3a8a1c');lob(14,'#3a8a1c');lob(0,'#4aa024');
 x.strokeStyle='rgba(10,40,0,.4)';x.lineWidth=1.5;x.beginPath();x.moveTo(-7,-14);x.quadraticCurveTo(-8,10,-6,28);x.moveTo(7,-14);x.quadraticCurveTo(8,10,6,28);x.stroke();EL(x,0,-20,10,4,0,'#2a6a12');x.fillStyle='#6a7a2a';rrect(x,-3,-34,6,16,3);x.fill();gloss(x,-6,-6,3.5,12,0,.55);gloss(x,10,-8,2.5,6,0,.35)};
D.chicken=x=>{x.save();x.rotate(-.5);EL(x,2,18,44,8,0,'rgba(60,20,0,.3)');rrect(x,10,-6,34,12,6);x.fillStyle=LG(x,0,-6,0,6,[[0,'#fffaf0'],[1,'#d8ccb4']]);x.fill();EL(x,44,-6,7,6,0,'#f6eedc');EL(x,44,6,7,6,0,'#efe4cc');
 x.beginPath();x.moveTo(-40,0);x.bezierCurveTo(-40,-26,-6,-30,14,-10);x.quadraticCurveTo(20,0,14,10);x.bezierCurveTo(-6,30,-40,26,-40,0);x.fillStyle=RG(x,-18,-10,2,-12,0,40,[[0,'#ffd08a'],[.45,'#cc7a32'],[1,'#5e2a0a']]);x.fill();
 SEED=71;for(let i=0;i<14;i++){const a=sr()*TAU,d=sr()*18;EL(x,-14+Math.cos(a)*d,Math.sin(a)*d*.8,2+sr()*2,1.5+sr()*1.4,a,'rgba(110,50,10,.35)')}flecks(x,20,22,16,['rgba(150,30,0,.5)','rgba(60,130,30,.6)'],1.1,-14,0);gloss(x,-18,-12,11,3.5,-.2,.5);x.restore()};
D.candycorn=x=>{x.save();x.rotate(.25);EL(x,2,30,28,6,0,'rgba(60,20,0,.3)');x.beginPath();x.moveTo(-28,24);x.quadraticCurveTo(-24,-10,-4,-40);x.quadraticCurveTo(0,-46,4,-40);x.quadraticCurveTo(24,-10,28,24);x.quadraticCurveTo(0,32,-28,24);x.closePath();x.save();x.clip();
 x.fillStyle=LG(x,-28,0,28,0,[[0,'#d8a00a'],[.4,'#ffe23a'],[1,'#c08a06']]);x.fillRect(-30,6,60,30);x.fillStyle=LG(x,-28,0,28,0,[[0,'#c8460a'],[.4,'#ff8a1a'],[1,'#b0400a']]);x.fillRect(-30,-16,60,22);x.fillStyle=LG(x,-28,0,28,0,[[0,'#d8d0c0'],[.4,'#fffcf2'],[1,'#c8c0ae']]);x.fillRect(-30,-50,60,34);x.restore();
 gloss(x,-9,-8,3,16,.25,.55);x.restore()};
D.pumpkin=x=>{EL(x,0,28,40,8,0,'rgba(40,10,0,.35)');for(const[a,w] of[[-24,16],[24,16],[-12,19],[12,19],[0,20]])EL(x,a,4,w,26,0,RG(x,a-5,-6,2,a,4,30,[[0,'#ffc070'],[.5,'#f2741a'],[1,'#8a3004']]));
 x.strokeStyle='#4a5a1a';x.lineWidth=6;x.lineCap='round';x.beginPath();x.moveTo(0,-18);x.quadraticCurveTo(2,-30,8,-34);x.stroke();x.strokeStyle='#6a8a2a';x.lineWidth=2;x.beginPath();x.moveTo(6,-30);x.quadraticCurveTo(18,-38,20,-26);x.stroke();gloss(x,-8,-6,4,12,0,.45);gloss(x,16,-4,3,8,0,.3)};
/* bad stuff: cartoon, not gross-out */
D.roach=x=>{x.save();x.rotate(.2);x.lineCap='round';x.strokeStyle='#3a1a08';x.lineWidth=2.4;for(const s of[-1,1])for(let k=0;k<3;k++){x.beginPath();x.moveTo(s*10,-4+k*12);x.lineTo(s*24,-10+k*14);x.lineTo(s*32,2+k*16);x.stroke()}
 x.lineWidth=1.4;x.beginPath();x.moveTo(-4,-30);x.quadraticCurveTo(-20,-52,-34,-50);x.moveTo(4,-30);x.quadraticCurveTo(20,-52,34,-50);x.stroke();
 EL(x,0,8,19,30,0,RG(x,-6,-4,2,0,8,32,[[0,'#c8844a'],[.4,'#7a3a12'],[1,'#2a1004']]));x.strokeStyle='rgba(30,10,0,.7)';x.lineWidth=1.4;x.beginPath();x.moveTo(0,-12);x.lineTo(0,36);x.stroke();
 EL(x,0,-17,15,9,0,RG(x,-4,-20,1,0,-17,16,[[0,'#a86a3a'],[1,'#3a1806']]));EL(x,0,-28,8,6,0,'#2a1206');for(const s of[-1,1]){EL(x,s*4,-30,3,3.2,0,'#fff');EL(x,s*4.5,-29.5,1.5,1.7,0,'#111')}
 gloss(x,-7,2,4,12,.1,.45);gloss(x,7,4,2.5,8,-.1,.3);x.restore()};
D.fly=x=>{x.lineCap='round';x.strokeStyle='#1a1a1a';x.lineWidth=1.8;for(const s of[-1,1])for(let k=0;k<3;k++){x.beginPath();x.moveTo(s*6,4+k*6);x.lineTo(s*16,10+k*8);x.stroke()}
 for(const s of[-1,1]){x.save();x.translate(s*10,-6);x.rotate(s*-.5);EL(x,s*14,-8,20,11,s*.2,'rgba(210,230,255,.5)');x.strokeStyle='rgba(120,140,170,.7)';x.lineWidth=.8;x.beginPath();x.moveTo(0,0);x.lineTo(s*30,-12);x.moveTo(s*6,-3);x.lineTo(s*24,2);x.stroke();x.restore()}
 EL(x,0,8,12,18,0,RG(x,-4,2,1,0,8,18,[[0,'#5a7a6a'],[.5,'#1e2a24'],[1,'#080a08']]));x.strokeStyle='rgba(120,160,140,.4)';x.lineWidth=1;for(const k of[6,12,18]){x.beginPath();x.moveTo(-10,k);x.lineTo(10,k);x.stroke()}
 EL(x,0,-12,11,9,0,'#141414');for(const s of[-1,1]){EL(x,s*7,-14,7,8,0,RG(x,s*6-2,-17,1,s*7,-14,8,[[0,'#ff8a7a'],[.6,'#c8180c'],[1,'#5a0404']]));gloss(x,s*6-2,-17,2,1.4,0,.8)}};
D.burnt=x=>{EL(x,2,22,34,7,0,'rgba(0,0,0,.35)');x.beginPath();x.moveTo(-30,4);x.lineTo(-22,-18);x.lineTo(-4,-24);x.lineTo(16,-20);x.lineTo(32,-6);x.lineTo(28,14);x.lineTo(6,22);x.lineTo(-20,18);x.closePath();x.fillStyle=RG(x,-8,-10,2,0,0,36,[[0,'#4a3a32'],[.5,'#1e1612'],[1,'#080504']]);x.fill();
 x.strokeStyle='#ff6a12';x.lineWidth=2;x.shadowColor='#ff7a1a';x.shadowBlur=8;x.beginPath();x.moveTo(-18,-4);x.lineTo(-6,2);x.lineTo(4,-8);x.moveTo(8,8);x.lineTo(18,0);x.stroke();x.shadowBlur=0;SEED=81;flecks(x,18,24,14,['rgba(140,130,120,.6)','rgba(255,120,30,.5)'],1.2);
 /* k770: the black funk rises as curling smoke wisps, not a blob */x.lineCap='round';for(const[o,s2,wd]of[[-12,1,5],[2,-1,6],[15,1,4.5]]){for(let j=0;j<2;j++){x.strokeStyle=j?'rgba(70,64,60,.55)':'rgba(8,6,5,.9)';x.lineWidth=j?wd*.35:wd;x.beginPath();x.moveTo(o,-18);x.bezierCurveTo(o-9*s2,-30,o+10*s2,-38,o+1*s2,-48);x.bezierCurveTo(o-8*s2,-56,o+6*s2,-62,o+9*s2,-58);x.stroke()}}};
D.rattail=x=>{/* f818 (Ki 2:21 AM): the rat drops real rat droppings, small dark pellets, not tails */x.lineCap='round';x.scale(1.7,1.7);for(const[px,py,a,l]of[[-16,-8,.55,1],[10,-14,-.3,.9],[0,6,.1,1.05],[-14,18,-.6,.85],[18,12,.9,.8]]){x.save();x.translate(px,py);x.rotate(a);x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=11;x.beginPath();x.moveTo(-9*l+1.5,3);x.lineTo(9*l+1.5,3);x.stroke();x.strokeStyle='#120c08';x.lineWidth=10;x.beginPath();x.moveTo(-9*l,0);x.lineTo(9*l,0);x.stroke();x.strokeStyle='#2e2016';x.lineWidth=6;x.beginPath();x.moveTo(-8*l,-.8);x.lineTo(8*l,-.8);x.stroke();x.strokeStyle='rgba(255,236,210,.3)';x.lineWidth=1.6;x.beginPath();x.moveTo(-6*l,-2.6);x.lineTo(3*l,-2.6);x.stroke();x.restore()}};
const SPR={};function spr(k,s){const q=2,key=k+'|'+Math.round(s);let c=SPR[key];if(c)return c;c=document.createElement('canvas');const P=Math.ceil(s*1.5*q);c.width=c.height=P;const x=c.getContext('2d');x.translate(P/2,P/2);x.scale(s*q/100,s*q/100);try{D[k](x)}catch(e){}c.q=q;return SPR[key]=c}
function dspr(x,k,X,Y,s,rot,sy){const c=spr(k,s),w=c.width/c.q;x.save();x.translate(X,Y);if(rot)x.rotate(rot);if(sy)x.scale(1,sy);x.drawImage(c,-w/2,-w/2,w,w);x.restore()}

/* ---- the 11 dishes ---- */
const J7=(a)=>a.map(s=>s.split(':'));
const LV=[null,
 {dish:'CLASSIC GUMBO',short:'GUMBO',need:30,good:['crab','shrimp','sausage','okra'],star:'crab',bad:['roach'],bp:.13,sp:1,v:'pot',soup:['#a35a1e','#7a3d12','#3e1d06'],props:['bowl','shrimp'],snake:1,
  jars:J7(['CAJUN:#b5381f','FILÉ:#6c7a2c','BAY LEAF:#5b7a3a','CAYENNE:#c2401c','THYME:#7a8a4a','PAPRIKA:#a3281c','SALT:#e8e2d4']),hang:'peppers',tile:['#f3e8d2','#d8c6a4'],w2:'CRAB RUSH'},
 {dish:'SEAFOOD BOIL',short:'BOIL',need:32,good:['corn','potato','crawfish','lemon','shrimp'],star:'crawfish',bad:['roach','fly'],bp:.14,sp:1.06,v:'boil',soup:['#f08a3a','#c0461a','#5e1a06'],props:['potatoes','bottle','shrimp'],
  jars:J7(['OLD BAY:#c8a020','LEMON:#e8c81a','GARLIC:#e8dcc0','CAYENNE:#c2401c','CRAB BOIL:#b5381f','BUTTER:#f2d86a','SALT:#e8e2d4']),hang:'garlic',tile:['#e6f0ea','#bcd0c6'],w2:'CRAWFISH RUSH'},
 {dish:'WINGS & FRIES',short:'WINGS',need:34,good:['wingLP','wingHot','fries'],star:'wingHot',bad:['fly'],bp:.15,sp:1.12,v:'basket',props:['fries','peppers'],
  jars:J7(['LEMON PEPPER:#e8c81a','HOT:#d8261a','BBQ:#7a2a10','RANCH:#f4f0e2','HONEY:#e8a420','GARLIC:#e8dcc0','SALT:#e8e2d4']),hang:'peppers',tile:['#f6f6f2','#d0d0c8'],w2:'HOT WING RUSH'},
 {dish:'FISH FRY',short:'FISH FRY',need:36,good:['catfish','hush','hotsauce','lemon'],star:'catfish',bad:['fly','roach'],bp:.16,sp:1.18,v:'skillet',props:['fish','greenbeans','bottle'],
  jars:J7(['CORNMEAL:#e8c060','HOT SAUCE:#c81a10','CAJUN:#b5381f','LEMON:#e8c81a','TARTAR:#f2efe2','PEPPER:#3a3a3a','SALT:#e8e2d4']),hang:'lemons',tile:['#f6eac6','#d8c38c'],w2:'CATFISH RUSH'},
 {dish:'THE BIG POT BOIL-OVER',short:'RAT BOSS',boss:'THE POT RAT',need:40,good:['crab','shrimp','sausage','okra','corn'],star:'crab',bad:['roach','rattail'],bp:.12,sp:1.14,v:'pot',boil:1,soup:['#a35a1e','#7a3d12','#3e1d06'],props:['bowl','potatoes'],
  jars:J7(['CAJUN:#b5381f','FILÉ:#6c7a2c','BAY LEAF:#5b7a3a','CAYENNE:#c2401c','THYME:#7a8a4a','PAPRIKA:#a3281c','SALT:#e8e2d4']),hang:'peppers',tile:['#f0dccb','#c9a88e'],w2:'RAT IS MAD'},
 {dish:'RED BEANS & RICE',short:'RED BEANS',need:36,good:['beans','rice','sausage','bell'],star:'sausage',bad:['roach','fly'],bp:.17,sp:1.22,v:'dutch',soup:['#8a3a22','#5a1a0e','#2a0a04'],props:['bowl','peppers'],
  jars:J7(['RED BEANS:#7a1a12','RICE:#f4f0e2','BAY LEAF:#5b7a3a','CAJUN:#b5381f','THYME:#7a8a4a','GARLIC:#e8dcc0','SALT:#e8e2d4']),hang:'garlic',tile:['#f0d6c4','#cfa286'],w2:'SAUSAGE RUSH'},
 {dish:'SOUL-FOOD SUNDAY',short:'SUNDAY',need:38,good:['mac','greens','cornbread','yam'],star:'mac',bad:['fly','roach'],bp:.17,sp:1.26,v:'casserole',props:['greenbeans','peaches','sprouts'],
  jars:J7(['CHEDDAR:#f0a020','SMOKED:#6a3a1a','HONEY:#e8a420','CINNAMON:#8a4a1a','NUTMEG:#a0602a','PEPPER:#3a3a3a','SALT:#e8e2d4']),hang:'none',tile:['#e6ebd4','#bfc9a2'],w2:'MAC ATTACK'},
 {dish:'CRAB LEGS & BUTTER',short:'CRAB LEGS',need:40,good:['crabLeg','butter','corn','lemon'],star:'crabLeg',bad:['roach','fly','rattail'],bp:.18,sp:1.3,v:'bucket',soup:['#ffb24a','#d8762a','#7a3a10'],props:['shrimp','potatoes','bottle'],
  jars:J7(['OLD BAY:#c8a020','GARLIC:#e8dcc0','BUTTER:#f2d86a','LEMON:#e8c81a','CAYENNE:#c2401c','PARSLEY:#4a8a2a','SALT:#e8e2d4']),hang:'lemons',tile:['#e0e9f2','#b6c6d8'],w2:'BUTTER RUSH'},
 {dish:'JAMBALAYA',short:'JAMBALAYA',need:42,good:['sausage','shrimp','bell','chicken'],star:'shrimp',bad:['roach','fly','rattail'],bp:.19,sp:1.36,v:'iron',soup:['#e8782a','#b8461a','#6a2208'],props:['bowl','peppers','eggplant'],
  jars:J7(['CREOLE:#c8401c','PAPRIKA:#a3281c','THYME:#7a8a4a','OREGANO:#5b7a3a','CAYENNE:#c2401c','GARLIC:#e8dcc0','SALT:#e8e2d4']),hang:'peppers',tile:['#f2e0b2','#cdb071'],w2:'SHRIMP RUSH'},
 {dish:'THE HEALTH INSPECTOR',short:'INSPECTOR',boss:'THE HEALTH INSPECTOR',need:46,good:['crab','shrimp','corn','wingHot','mac','sausage'],star:'crab',bad:['fly','roach','rattail'],bp:.14,sp:1.32,v:'pot',soup:['#a35a1e','#7a3d12','#3e1d06'],props:['fish','greenbeans','bowl'],
  jars:J7(['CAJUN:#b5381f','FILÉ:#6c7a2c','OLD BAY:#c8a020','HOT:#d8261a','THYME:#7a8a4a','PAPRIKA:#a3281c','SALT:#e8e2d4']),hang:'peppers',tile:['#ececea','#c4c4be'],w2:'SURPRISE CHECK'},
 {dish:'PUMPKIN STEW',short:'HAUNTED',need:36,good:['candycorn','pumpkin','yam'],star:'pumpkin',bad:['roach','fly','rattail'],bp:.17,sp:1.3,v:'cauldron',soup:['#ffb347','#ff7a1a','#7a2a06'],props:['eggplant','peach'],
  jars:J7(['BAT WING:#3a1a4a','NEWT:#4a8a2a','PUMPKIN:#f2741a','CANDY:#ff9a2e','SPIDER:#2a1a2a','FOG:#b8a8d8','SALT:#e8e2d4']),hang:'lanterns',tile:['#4a2a63','#2a143d'],hal:1,w2:'BAT SWARM'}];
const NAMES=LV.slice(1).map(o=>o.dish);
/* ---- the kitchen, rebuilt per dish (same wall, rail, spice shelf and red paisley cloth as before) ---- */
function paisley(x,cx,cy,s,rot,ink){x.save();x.translate(cx,cy);x.rotate(rot);x.strokeStyle=ink;x.fillStyle=ink;x.lineWidth=Math.max(1,s*.08);
 x.beginPath();x.moveTo(0,-s);x.bezierCurveTo(s*.9,-s*.6,s*.9,s*.7,0,s*.75);x.bezierCurveTo(-s*.75,s*.75,-s*.8,-s*.1,-s*.15,-s*.25);x.bezierCurveTo(s*.2,-s*.35,s*.15,-s*.75,0,-s);x.stroke();
 x.beginPath();x.arc(s*.05,s*.25,s*.25,0,TAU);x.stroke();x.beginPath();x.arc(s*.05,s*.25,s*.08,0,TAU);x.fill();
 for(let i=0;i<6;i++){const a=-1.2+i*.5;x.beginPath();x.arc(Math.cos(a)*s*.95,Math.sin(a)*s*.95+s*.05,s*.07,0,TAU);x.fill()}x.restore()}
const ok=i=>i.complete&&i.naturalWidth>0;
/* a glass spice jar: real food texture inside (cropped from the Gumbo cover's table art, tinted to the spice), glass edges, highlights, a ridged lid and a kraft label */
const JSRC={red:[150,150,78,52],green:[893,8,104,50],yel:[16,142,96,56],brown:[148,8,92,52],white:[798,140,56,30]};
function jarSrc(col){const n=parseInt(col.slice(1),16),r=n>>16&255,g=n>>8&255,b=n&255,mx=Math.max(r,g,b),mn=Math.min(r,g,b);if(mx>200&&mx-mn<60)return'white';if(mx<90)return'brown';if(g>r*.95&&g>b)return'green';if(r>150&&g>130)return'yel';if(r>g*1.6)return'red';return'brown'}
function spiceJar(x,X,sy,jw,H,lab,col,L){const Y=sy-H,nk=jw*.12,lidH=Math.max(6,H*.13),bodyY=Y+lidH+2,bh=sy-bodyY,rr=Math.min(7,jw*.2);
 x.save();x.fillStyle='rgba(0,0,0,.4)';x.beginPath();x.ellipse(X+jw/2,sy+1,jw*.55,2.6,0,0,TAU);x.fill();x.restore();
 const body=()=>{x.beginPath();x.moveTo(X+nk,bodyY);x.lineTo(X+jw-nk,bodyY);x.quadraticCurveTo(X+jw,bodyY,X+jw,bodyY+rr*1.4);x.lineTo(X+jw,sy-rr);x.quadraticCurveTo(X+jw,sy,X+jw-rr,sy);x.lineTo(X+rr,sy);x.quadraticCurveTo(X,sy,X,sy-rr);x.lineTo(X,bodyY+rr*1.4);x.quadraticCurveTo(X,bodyY,X+nk,bodyY);x.closePath()};
 x.save();body();x.clip();
 /* the empty glass top lets the brick show through, a little darker */x.fillStyle='rgba(20,10,6,.28)';x.fillRect(X,bodyY,jw,bh);
 const fill=bodyY+bh*(.16+((lab.length*7)%10)/100);
 if(ok(GT)){const[a,b,cw,ch]=JSRC[jarSrc(col)];x.drawImage(GT,a,b,cw,ch,X-2,fill,jw+4,sy-fill+2);x.globalCompositeOperation='color';x.fillStyle=col;x.globalAlpha=.62;x.fillRect(X,fill,jw,sy-fill);x.globalCompositeOperation='multiply';x.globalAlpha=.25;x.fillRect(X,fill,jw,sy-fill);x.globalCompositeOperation='source-over';x.globalAlpha=1}
 else{x.fillStyle=col;x.fillRect(X,fill,jw,sy-fill)}
 x.fillStyle='rgba(255,255,255,.18)';x.fillRect(X,fill,jw,1.2);
 /* glass shading: dark edges, a tall highlight streak, a small one on the right */
 x.fillStyle=LG(x,X,0,X+jw,0,[[0,'rgba(0,0,0,.45)'],[.14,'rgba(0,0,0,0)'],[.82,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.5)']]);x.fillRect(X,bodyY,jw,bh);
 x.fillStyle=LG(x,X+jw*.16,0,X+jw*.3,0,[[0,'rgba(255,255,255,0)'],[.5,'rgba(255,255,255,.55)'],[1,'rgba(255,255,255,0)']]);x.fillRect(X+jw*.14,bodyY+3,jw*.18,bh-7);
 x.fillStyle='rgba(255,255,255,.35)';x.fillRect(X+jw*.8,bodyY+bh*.12,jw*.05,bh*.3);
 x.restore();
 x.strokeStyle='rgba(255,255,255,.4)';x.lineWidth=1;body();x.stroke();x.fillStyle='rgba(255,255,255,.22)';x.beginPath();x.ellipse(X+jw/2,sy-1.5,jw*.42,1.6,0,0,TAU);x.fill();
 /* ridged metal lid */const lg=LG(x,X,0,X+jw,0,L.hal?[[0,'#1a0a22'],[.4,'#6a4a7a'],[1,'#12061a']]:[[0,'#3a2a14'],[.35,'#d9b46a'],[.55,'#a07a3a'],[1,'#2a1a08']]);x.fillStyle=lg;rrect(x,X+nk*.4,Y,jw-nk*.8,lidH,2);x.fill();
 x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=.7;for(let k=X+nk*.4+2;k<X+jw-nk*.4-1;k+=2.2){x.beginPath();x.moveTo(k,Y+1.5);x.lineTo(k,Y+lidH-1.5);x.stroke()}x.fillStyle='rgba(255,255,255,.35)';x.fillRect(X+nk*.4+1,Y+.8,jw-nk*.8-2,1);
 /* kraft label with the spice name */const ly=bodyY+bh*.4,lh=bh*.32;x.save();x.beginPath();x.rect(X+1.5,ly,jw-3,lh);x.clip();if(ok(KR)){x.drawImage(KR,KR.naturalWidth*.1,KR.naturalHeight*.25,KR.naturalWidth*.3,KR.naturalHeight*.4,X,ly,jw,lh)}else{x.fillStyle='#d8b98a';x.fillRect(X,ly,jw,lh)}
 x.fillStyle=LG(x,X,0,X+jw,0,[[0,'rgba(0,0,0,.35)'],[.3,'rgba(255,255,255,.12)'],[1,'rgba(0,0,0,.4)']]);x.fillRect(X,ly,jw,lh);x.restore();
 x.fillStyle=L.hal?'#2a0a3a':'#3a1606';x.font=`800 ${Math.max(6,Math.min(jw*.22,lh*.5))}px Anton,Impact,Arial Narrow,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(lab,X+jw/2,ly+lh/2+.5,jw-5)}
function kitchen(w,h,tableY,L){const c=document.createElement('canvas');const dpr=Math.min(window.devicePixelRatio||1,2);c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);const x=c.getContext('2d');x.scale(dpr,dpr);
 /* Ki 3:42 AM "better kitchen wall": a real brick wall (texture from a real site photo, img/fl-brick.webp, scaled down and mirror-tiled), graded per dish, with a warm light pool, corner shadow and a back-wall shadow at the table */
 const[t1,t2]=L.tile;x.fillStyle='#3a1a10';x.fillRect(0,0,w,tableY);
 if(ok(BR)){/* running-bond brick: every brick face is a 1:1 crop of a real brick photo (img/fl-brick.webp), mortar between, per-brick tone and edge light */
  const bw=Math.max(30,Math.round(w/11.5)),bh=Math.round(bw*.38),mo=2;x.fillStyle='#8a7a66';x.fillRect(0,0,w,tableY);SEED=7;
  for(let r=0;r*(bh+mo)<tableY;r++){const off=(r%2)*(bw+mo)/2;for(let X=-off;X<w;X+=bw+mo){const Y=r*(bh+mo),sx=70+sr()*(BR.naturalWidth-70-bw-4),sy2=6+sr()*(BR.naturalHeight-bh-14);
   x.drawImage(BR,sx,sy2,bw,bh,X,Y,bw,bh);const v=sr();x.fillStyle=v<.5?`rgba(0,0,0,${(.5-v)*.5})`:`rgba(255,220,180,${(v-.5)*.22})`;x.fillRect(X,Y,bw,bh);
   x.fillStyle='rgba(255,235,210,.22)';x.fillRect(X,Y,bw,1.2);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(X,Y+bh-1.5,bw,1.5);x.fillRect(X+bw-1,Y,1,bh)}}
  x.save();x.globalCompositeOperation='multiply';x.fillStyle=t2;x.globalAlpha=L.hal?.85:.3;x.fillRect(0,0,w,tableY);x.restore();x.save();x.globalCompositeOperation='soft-light';x.fillStyle=t1;x.globalAlpha=.3;x.fillRect(0,0,w,tableY);x.restore()}
 else{x.fillStyle=t2;x.fillRect(0,0,w,tableY)}
 /* warm kitchen light pool behind the shelf and the sign */
 let g=x.createRadialGradient(w*.5,h*.2,6,w*.5,h*.22,Math.max(w,tableY)*.75);g.addColorStop(0,L.hal?'rgba(255,140,40,.32)':'rgba(255,214,150,.42)');g.addColorStop(.45,L.hal?'rgba(255,110,30,.08)':'rgba(255,190,120,.12)');g.addColorStop(1,'rgba(0,0,0,0)');x.save();x.globalCompositeOperation='screen';x.fillStyle=g;x.fillRect(0,0,w,tableY);x.restore();
 /* corner shadows + back-wall shadow where the wall meets the table */
 g=x.createRadialGradient(w*.5,tableY*.42,Math.min(w,tableY)*.3,w*.5,tableY*.42,Math.max(w,tableY)*.95);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,L.hal?'rgba(10,0,24,.78)':'rgba(24,10,4,.66)');x.fillStyle=g;x.fillRect(0,0,w,tableY);
 x.fillStyle=LG(x,0,tableY-h*.12,0,tableY,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.55)']]);x.fillRect(0,tableY-h*.12,w,h*.12);
 x.fillStyle=LG(x,0,0,0,h*.06,[[0,'rgba(0,0,0,.5)'],[1,'rgba(0,0,0,0)']]);x.fillRect(0,0,w,h*.06);
 /* utensil rail (sides) */const ry=h*.07;x.fillStyle='#8a8f96';x.fillRect(w*.04,ry,w*.92,5);x.fillStyle='#5b6067';x.fillRect(w*.04,ry+5,w*.92,2);
 [['ladle',.08],['whisk',.17],['spoon',.83],['spatula',.92]].forEach(([k,p])=>{const X=w*p;x.strokeStyle='#4b4f55';x.lineWidth=1.5;x.beginPath();x.moveTo(X,ry+3);x.lineTo(X,ry+12);x.stroke();
  const Ln=h*.1;const mg=LG(x,X-6,0,X+6,0,[[0,'#6c7178'],[.5,'#e3e6ea'],[1,'#70757c']]);x.fillStyle=mg;x.strokeStyle=mg;
  if(k==='spoon'){x.fillStyle='#9a6a3a';x.fillRect(X-2,ry+12,4,Ln);x.beginPath();x.ellipse(X,ry+12+Ln+8,7,11,0,0,TAU);x.fill()}
  else if(k==='ladle'){x.fillRect(X-2,ry+12,4,Ln);x.beginPath();x.arc(X,ry+12+Ln+6,10,0,Math.PI);x.fill()}
  else if(k==='whisk'){x.fillStyle='#2b2b2b';x.fillRect(X-3,ry+12,6,Ln*.45);x.lineWidth=1.2;for(let i=-3;i<=3;i++){x.beginPath();x.moveTo(X,ry+12+Ln*.45);x.quadraticCurveTo(X+i*4,ry+12+Ln*.9,X,ry+12+Ln*1.15);x.stroke()}}
  else{x.fillStyle='#2b2b2b';x.fillRect(X-2,ry+12,4,Ln*.6);x.fillStyle=mg;rrect(x,X-8,ry+12+Ln*.6,16,22,3);x.fill()}});
 /* the cover's own GUMBO lettering, mounted on the wall like a shop sign */
 if(ok(SGN)){/* g784: Ki 10:42 PM "BLACK LOGO LIKE THE WORLD CARD": the black NUDY WORLD / GUMBO bag logo (img/logo-gumbo.webp), native aspect */const sy=h*.062,sh=Math.max(58,Math.min(h*.3-60-sy,w*.4,180)),sw=sh*SGN.naturalWidth/SGN.naturalHeight,sx=w/2-sw/2;x.save();x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=12;x.shadowOffsetY=5;x.drawImage(SGN,sx,sy,sw,sh);x.restore()}else if(ok(TT)){const sw=Math.min(w*.4,220),sh=sw*TT.naturalHeight/TT.naturalWidth,sx=w/2-sw/2,sy=h*.115;x.save();x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=10;x.shadowOffsetY=4;x.drawImage(TT,sx,sy,sw,sh);x.restore()}
 /* spice shelf (wood with a soft drop shadow on the brick) and this dish's jars: glass jars filled with REAL food texture from the Gumbo cover's table (img/gumbo-table.webp), kraft labels from the cover's paper bag (img/t/gumbo-kraft.webp), and the real green bottle from the table at both ends */
 const sy=h*.3,sx0=w*.04,sw0=w*.92;x.save();x.fillStyle='rgba(0,0,0,.5)';x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=14;x.shadowOffsetY=8;x.fillRect(sx0+4,sy+4,sw0-8,8);x.restore();
 x.fillStyle=LG(x,0,sy,0,sy+11,[[0,'#b07a46'],[.35,'#8a5a2e'],[1,'#4a2c12']]);x.fillRect(sx0,sy,sw0,11);x.fillStyle='rgba(255,230,190,.35)';x.fillRect(sx0,sy,sw0,1.5);
 x.strokeStyle='rgba(60,30,10,.35)';x.lineWidth=.8;for(let k=0;k<sw0;k+=23){x.beginPath();x.moveTo(sx0+k,sy+3+((k*7)%5));x.bezierCurveTo(sx0+k+8,sy+2,sx0+k+14,sy+8,sx0+k+22,sy+5);x.stroke()}
 [[w*.08],[w*.92]].forEach(([bx])=>{x.fillStyle='#3a2414';x.beginPath();x.moveTo(bx-4,sy+11);x.lineTo(bx+4,sy+11);x.lineTo(bx,sy+26);x.closePath();x.fill()});
 const jars=L.jars,bwd=Math.min(20,w*.05),gap=5,jw=Math.min(38,(sw0-bwd*2-gap*(jars.length+3))/jars.length),x0=sx0+gap+bwd+gap;
 const bot=(bx)=>{if(!ok(GT))return;const[a,b,cw,ch]=CUT.bottle,bh=bwd*ch/cw;x.save();x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(bx+bwd/2,sy+1,bwd*.6,2.5,0,0,TAU);x.fill();if(L.hal)x.filter='hue-rotate(200deg) saturate(.8)';x.drawImage(GT,a,b,cw,ch,bx,sy-bh,bwd,bh);x.restore()};
 bot(sx0+gap*.6);bot(sx0+sw0-gap*.6-bwd);
 jars.forEach(([lab,col],i)=>spiceJar(x,x0+i*(jw+gap),sy,jw,jw*1.38,lab,col,L));
 /* hanging garland, right side */hang(x,L.hang,w*.93,h*.36);
 /* table edge + red bandana paisley cloth (the cover's real cloth texture when it's loaded) */const ty=tableY;x.fillStyle=LG(x,0,ty,0,h,[[0,'#c8141c'],[.4,'#a50f17'],[1,'#5e050a']]);x.fillRect(0,ty,w,h-ty);
 x.save();x.beginPath();x.rect(0,ty,w,h-ty);x.clip();
 const CV=ok(CVR);if(CV){/* f818 (Ki 2:40 + 2:42 AM Oct 20 "Table cloth still off" / "all the stuff on the table too"): the table IS the real Gumbo cover, a full-width band of the cover photo (its own red paisley cloth, real snake, real plates; never the handgun/bullets, which sit lower on the cover), scaled to width, never stretched */const TH0=h-ty;let sw=800,sh=800*TH0/w;if(sh>800){sh=800;sw=800*w/TH0}const sx0=(800-sw)/2,sy0=Math.max(0,Math.min(800-sh,388-sh/2));x.drawImage(CVR,sx0,sy0,sw,sh,0,ty,w,TH0)}
 else if(ok(CL)){/* k770 (Ki 9:16 PM Oct 19): the Gumbo cover's red bandana paisley, one seamless tile, the same cloth on every level */x.save();x.translate(0,ty);x.scale(.5,.5);x.fillStyle=x.createPattern(CL,'repeat');x.fillRect(0,0,w*2,(h-ty)*2);x.restore()}
 else{for(let r=0;r<8;r++)for(let k=0;k<Math.ceil(w/58)+2;k++){const X=k*58+(r%2)*29-10,Y=ty+12+r*38;paisley(x,X,Y,13,(k+r)%3*.8+.3,'rgba(255,255,255,.75)')}}
 if(!CV)for(let k=0;k<w;k+=10){x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.arc(k,ty+5,1.6,0,TAU);x.fill()}x.restore();
 if(!CV)for(let k=0;k<5;k++){const X=w*(.1+k*.2);x.fillStyle=LG(x,X-20,0,X+20,0,[[0,'rgba(0,0,0,0)'],[.5,'rgba(0,0,0,.18)'],[1,'rgba(0,0,0,0)']]);x.fillRect(X-20,ty,40,h-ty)}
 x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,ty,w,4);x.fillStyle='rgba(255,255,255,.12)';x.fillRect(0,ty+4,w,2);
 /* real plates from the Gumbo cover's table, matched to the dish */
 const TH=h-ty,pl=(k,cx,ww)=>{const[a,b,cw,ch]=CUT[k],hh=ww*ch/cw,cy=ty+TH*.52;x.save();x.fillStyle='rgba(0,0,0,.32)';x.beginPath();x.ellipse(cx,cy+hh*.38,ww*.48,Math.max(4,hh*.16),0,0,TAU);x.fill();x.drawImage(GT,a,b,cw,ch,cx-ww/2,cy-hh/2,ww,hh);x.restore()};
 if(!CV&&ok(GT)){const P=L.props,pw=Math.min(w*.25,130);  if(P[0])pl(P[0],w*.13,P[0]==='bottle'?pw*.32:pw);if(P[1])pl(P[1],w*.87,P[1]==='bottle'?pw*.32:pw);if(P[2]&&w>360)pl(P[2],P[2]==='bottle'?w*.3:w*.7,P[2]==='bottle'?pw*.3:pw*.8)}
 /* k770: the Gumbo cover's green snake (clean cut from the real cover) lies on the table on every level */
 if(!CV&&ok(SN)){/* g784: the REAL album snake (head, open red mouth, scales) cut from cover-gumbo.webp */let hh=TH*1.02,ww=hh*SN.naturalWidth/SN.naturalHeight;const mx=Math.min(w*.62,SN.naturalWidth*1.5);if(ww>mx){ww=mx;hh=ww*SN.naturalHeight/SN.naturalWidth}const sx=w*.5-ww/2,sy=ty+TH*.52-hh/2;x.save();x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=8;x.shadowOffsetY=4;x.drawImage(SN,sx,sy,ww,hh);x.restore()}
 if(L.hal){/* k770: the tablecloth never changes, so the haunted glow stays on the wall */const hg=x.createRadialGradient(w/2,ty,10,w/2,ty,w*.7);hg.addColorStop(0,'rgba(255,120,20,.25)');hg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=hg;x.fillRect(0,0,w,ty)}
 return c}
function hang(x,k,X,Y){if(k==='none')return;x.strokeStyle='rgba(90,60,30,.8)';x.lineWidth=1.5;x.beginPath();x.moveTo(X,Y-14);x.lineTo(X,Y+78);x.stroke();
 for(let i=0;i<6;i++){const cx=X+Math.sin(i*1.3)*4,cy=Y+i*14;x.save();x.translate(cx,cy);
  if(k==='peppers'){x.rotate(.3);EL(x,0,0,5,10,0,RG(x,-2,-3,1,0,0,10,[[0,'#ff6a4a'],[1,i%2?'#8a0a10':'#b3121a']]));x.fillStyle='#3b6d1f';x.fillRect(-1,-12,2,4);gloss(x,-2,-3,1.2,4,0,.5)}
  else if(k==='garlic'){EL(x,0,0,8,7,0,RG(x,-3,-3,1,0,0,9,[[0,'#ffffff'],[.6,'#ebe2cc'],[1,'#b8a888']]));x.strokeStyle='rgba(150,130,100,.6)';x.lineWidth=.8;x.beginPath();x.moveTo(0,-7);x.lineTo(0,6);x.moveTo(-4,-5);x.quadraticCurveTo(-6,0,-3,6);x.moveTo(4,-5);x.quadraticCurveTo(6,0,3,6);x.stroke();x.fillStyle='#c8b890';x.fillRect(-1,-11,2,4)}
  else if(k==='lemons'){EL(x,0,0,8,6.5,.2,RG(x,-3,-2,1,0,0,9,[[0,'#fff59a'],[.6,'#f4d018'],[1,'#b88a06']]));gloss(x,-3,-2,2,1,0,.6)}
  else if(k==='lanterns'){x.shadowColor='#ff8a1a';x.shadowBlur=12;EL(x,0,0,7,8,0,RG(x,-2,-2,1,0,0,9,[[0,'#ffd27a'],[.6,'#ff7a1a'],[1,'#8a2a04']]));x.shadowBlur=0;x.fillStyle='#1a0a12';x.fillRect(-3,-10,6,3);x.beginPath();x.moveTo(-3,-1);x.lineTo(-1,-3);x.lineTo(0,-1);x.moveTo(1,-1);x.lineTo(3,-3);x.lineTo(3,-1);x.fill()}
  x.restore()}}

/* ---- vessels: every one has its mouth at (S,E) and width PW so the catch is the same feel ---- */
function surf(x,S,E,rw,rh,cols,bits,t,sq){x.save();x.beginPath();x.ellipse(S,E,rw,rh,0,0,TAU);x.clip();x.fillStyle=RG(x,S-rw*.2,E-rh*.3,2,S,E,rw,[[0,cols[0]],[.55,cols[1]],[1,cols[2]]]);x.fillRect(S-rw,E-rh,rw*2,rh*2);
 x.fillStyle='rgba(255,220,150,.22)';EL(x,S-rw*.3,E-rh*.35,rw*.35,rh*.22,-.1);x.fill();
 const n=Math.min(14,bits.length);for(let i=0;i<n;i++){const a=i*2.39996,rr=Math.sqrt((i+.5)/Math.max(6,n))*.78,bx=S+Math.cos(a)*rw*rr,by=E+Math.sin(a)*rh*rr*.8+Math.sin(t/400+i)*1.1;dspr(x,bits[bits.length-1-i],bx,by,rw*.42,a,sq||.62)}
 for(let i=0;i<5;i++){const p=(t/900+i*.37)%1;x.strokeStyle=`rgba(255,230,180,${.5*(1-p)})`;x.lineWidth=1;x.beginPath();x.arc(S-rw*.6+i*rw*.3,E+Math.sin(i)*rh*.3,1+p*4,0,TAU);x.stroke()}x.restore()}
function steam(x,S,E,rw,t,a){for(let i=0;i<3;i++){const p=((t/1600)+i/3)%1;x.strokeStyle=`rgba(255,255,255,${(a||.32)*(1-p)})`;x.lineWidth=6-p*3;x.lineCap='round';x.beginPath();const sx=S-rw*.4+i*rw*.4;for(let j=0;j<12;j++){const yy=E-8-j*5-p*30;x.lineTo(sx+Math.sin(j*.6+t/500+i)*6,yy)}x.stroke()}}
function rim(x,S,E,rw,rh,stops,lw){x.strokeStyle=LG(x,S-rw,0,S+rw,0,stops);x.lineWidth=lw||5;x.beginPath();x.ellipse(S,E,rw-2,rh-1,0,0,TAU);x.stroke();x.strokeStyle='rgba(255,255,255,.65)';x.lineWidth=1;x.beginPath();x.ellipse(S,E-1,rw-3,rh-2,0,Math.PI*1.1,Math.PI*1.6);x.stroke()}
const STEEL=[[0,'#2a2c30'],[.12,'#5c6067'],[.3,'#cfd3d8'],[.42,'#f2f4f6'],[.58,'#9a9fa6'],[.85,'#4a4e54'],[1,'#1f2124']],RIMS=[[0,'#3a3d42'],[.35,'#f5f7f9'],[.6,'#9ea3aa'],[1,'#2c2e32']];
const IRON=[[0,'#0c0c0e'],[.3,'#4a4a50'],[.42,'#6a6a72'],[.6,'#2a2a2e'],[1,'#08080a']];
function loopH(x,S,E,PW,col,y0){for(const s of[-1,1]){const hx=S+s*(PW/2+1);x.strokeStyle=col;x.lineWidth=7;x.beginPath();x.moveTo(hx,E+y0);x.quadraticCurveTo(hx+s*18,E+y0+2,hx+s*18,E+y0+13);x.quadraticCurveTo(hx+s*18,E+y0+23,hx,E+y0+23);x.stroke();x.strokeStyle='rgba(255,255,255,.3)';x.lineWidth=1.5;x.beginPath();x.moveTo(hx+s*4,E+y0+3);x.quadraticCurveTo(hx+s*15,E+y0+5,hx+s*15,E+y0+13);x.stroke()}}
function body(x,S,E,PW,ph,stops,taper,bottomRy){x.fillStyle=LG(x,S-PW/2,0,S+PW/2,0,stops);x.beginPath();x.moveTo(S-PW/2,E);x.lineTo(S-PW/2+taper,E+ph);x.ellipse(S,E+ph,PW/2-taper,bottomRy||PW*.07,0,Math.PI,0,true);x.lineTo(S+PW/2,E);x.closePath();x.fill()}
function vessel(x,L,S,E,PW,t,bits,boil){const rw=PW/2,rh=PW*.13,v=L.v;
 x.fillStyle='rgba(0,0,0,.4)';x.beginPath();x.ellipse(S+4,E+PW*(v==='skillet'?.2:v==='boil'||v==='bucket'?.6:.46)+6,PW*.56,10,0,0,TAU);x.fill();
 if(v==='pot'&&ok(BWL)){/* g784: the REAL gumbo bowl cut from the album cover (rim = PW wide, rim centre at E) */const k=PW/312;x.drawImage(BWL,S-158*k,E-95*k,BWL.naturalWidth*k,BWL.naturalHeight*k);
  if(boil){x.fillStyle='rgba(250,236,210,.92)';for(let i=0;i<9;i++){const a=i/8,fx=S-rw+a*PW,dl=(6+8*Math.abs(Math.sin(t/300+i*1.7)))*(i%2?1:.7);EL(x,fx,E+1,7,4.5,0);x.fill();rrect(x,fx-3,E,6,dl,3);x.fill()}}}
 else if(v==='pot'||v==='boil'){const ph=PW*(v==='boil'?.56:.42);loopH(x,S,E,PW,'#1d1e21',10);body(x,S,E,PW,ph,STEEL,4);x.strokeStyle='rgba(0,0,0,.2)';x.lineWidth=1;for(let i=1;i<14;i++){const yy=E+ph*i/14;x.beginPath();x.moveTo(S-PW/2+2,yy);x.lineTo(S+PW/2-2,yy);x.stroke()}
  x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=2;x.beginPath();x.ellipse(S,E+ph*.22,rw-1,PW*.06,0,0,Math.PI);x.stroke();x.strokeStyle='rgba(255,255,255,.4)';x.lineWidth=1;x.beginPath();x.ellipse(S,E+ph*.22+2,rw-1,PW*.06,0,0,Math.PI);x.stroke();
  surf(x,S,E,rw-4,rh-3,L.soup,bits,t);if(v==='boil'){x.strokeStyle='rgba(60,60,60,.7)';x.setLineDash([2,3]);x.lineWidth=1.2;x.beginPath();x.ellipse(S,E,rw-9,rh-6,0,0,TAU);x.stroke();x.setLineDash([])}rim(x,S,E,rw,rh,RIMS);
  if(boil){/* the boil-over: foam spilling down the sides */x.fillStyle='rgba(250,236,210,.92)';for(let i=0;i<9;i++){const a=i/8,fx=S-rw+a*PW,dl=(6+8*Math.abs(Math.sin(t/300+i*1.7)))*(i%2?1:.7);EL(x,fx,E+1,7,4.5,0);x.fill();rrect(x,fx-3,E,6,dl,3);x.fill()}x.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<6;i++){EL(x,S-rw*.7+i*rw*.28,E-rh*.4+Math.sin(t/200+i)*2,5,3,0);x.fill()}}
  steam(x,S,E,rw,t,boil?.5:.32)}
 else if(v==='basket'){/* wire fry basket with red-check paper */const ph=PW*.38;x.strokeStyle='#1a1a1a';x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(S-rw,E+6);x.lineTo(S-rw-26,E-10);x.stroke();x.strokeStyle='#2a2a2a';x.lineWidth=9;x.beginPath();x.moveTo(S-rw-20,E-6);x.lineTo(S-rw-34,E-15);x.stroke();
  body(x,S,E,PW,ph,[[0,'#3a3c40'],[.35,'#d8dce2'],[.5,'#f4f6f8'],[1,'#3a3c40']],8,PW*.08);x.save();x.beginPath();x.moveTo(S-rw,E);x.lineTo(S-rw+8,E+ph);x.lineTo(S+rw-8,E+ph);x.lineTo(S+rw,E);x.closePath();x.clip();x.fillStyle='rgba(20,20,20,.55)';x.fillRect(S-rw,E,PW,ph+10);
  x.strokeStyle='rgba(220,224,230,.9)';x.lineWidth=1.3;for(let k=-PW;k<PW;k+=8){x.beginPath();x.moveTo(S+k,E);x.lineTo(S+k+ph,E+ph);x.moveTo(S+k,E);x.lineTo(S+k-ph,E+ph);x.stroke()}x.restore();
  x.fillStyle='#f4f0e6';x.beginPath();x.ellipse(S,E,rw-3,rh-2,0,0,TAU);x.fill();x.save();x.beginPath();x.ellipse(S,E,rw-3,rh-2,0,0,TAU);x.clip();x.fillStyle='#c8141c';for(let a=-rw;a<rw;a+=10)for(let b=-rh;b<rh;b+=10)if(((a+b)/10|0)%2===0)x.fillRect(S+a,E+b,10,10);x.restore();
  x.save();x.beginPath();x.ellipse(S,E,rw-5,rh-3,0,0,TAU);x.clip();const n=Math.min(12,bits.length);for(let i=0;i<n;i++){const a=i*2.39996,rr=Math.sqrt((i+.5)/Math.max(6,n))*.75;dspr(x,bits[bits.length-1-i],S+Math.cos(a)*rw*rr,E+Math.sin(a)*rh*rr*.7-3,rw*.5,a,.75)}x.restore();
  for(let i=0;i<8;i++){const a=Math.PI+i/7*Math.PI,px=S+Math.cos(a)*(rw-2),py=E+Math.sin(a)*(rh-1);x.fillStyle=i%2?'#c8141c':'#f4f0e6';x.beginPath();x.moveTo(px-6,py+2);x.lineTo(px,py-9);x.lineTo(px+6,py+2);x.fill()}
  rim(x,S,E,rw,rh,RIMS,3);steam(x,S,E,rw,t,.22)}
 else if(v==='skillet'){const ph=PW*.16;x.strokeStyle=LG(x,S+rw,0,S+rw+50,0,[[0,'#2a2a2e'],[1,'#121214']]);x.lineWidth=11;x.lineCap='round';x.beginPath();x.moveTo(S+rw-4,E+6);x.lineTo(S+rw+44,E-4);x.stroke();x.fillStyle='#0a0a0c';EL(x,S+rw+40,E-3,3,3,0);x.fill();
  body(x,S,E,PW,ph,IRON,6,PW*.09);x.fillStyle='#0e0e10';EL(x,S,E,rw,rh+1,0);x.fill();surf(x,S,E,rw-6,rh-4,['#e8b850','#b0761a','#5a3608'],bits,t,.7);
  x.fillStyle='rgba(255,240,180,.35)';for(let i=0;i<7;i++){const p=(t/700+i*.3)%1;EL(x,S-rw*.6+((i*37)%10)/10*rw*1.2,E+Math.sin(i*2)*rh*.4,1.5+p*2,1+p,0);x.fill()}rim(x,S,E,rw,rh,IRON,6)}
 else if(v==='dutch'||v==='iron'){const ph=PW*.36,en=v==='dutch';loopH(x,S,E,PW,en?'#8a0e08':'#141416',8);body(x,S,E,PW,ph,en?[[0,'#4a0604'],[.25,'#c8261a'],[.42,'#ff6a4a'],[.6,'#b81c10'],[1,'#3a0402']]:IRON,5);
  if(en){x.fillStyle='rgba(255,255,255,.35)';rrect(x,S-rw*.62,E+ph*.18,5,ph*.6,3);x.fill()}x.fillStyle=en?'#f2eee6':'#1a1a1c';EL(x,S,E,rw,rh+1,0);x.fill();surf(x,S,E,rw-6,rh-4,L.soup,bits,t);
  if(L.dish.indexOf('RED BEANS')===0){x.save();x.beginPath();x.ellipse(S,E,rw-6,rh-4,0,0,TAU);x.clip();EL(x,S+rw*.15,E-1,rw*.32,rh*.55,0,RG(x,S+rw*.1,E-4,1,S+rw*.15,E,rw*.32,[[0,'#ffffff'],[1,'#d8d0bc']]));SEED=5;for(let i=0;i<24;i++){x.fillStyle='rgba(255,255,250,.9)';EL(x,S+rw*.15+(sr()-.5)*rw*.55,E-1+(sr()-.5)*rh*.8,1.8,.8,sr()*3);x.fill()}x.restore()}
  rim(x,S,E,rw,rh,en?[[0,'#6a0806'],[.35,'#ff7a5a'],[.6,'#c8261a'],[1,'#4a0604']]:IRON,5);steam(x,S,E,rw,t)}
 else if(v==='casserole'){const ph=PW*.24;loopH(x,S,E-4,PW,'#e8e2d4',6);body(x,S,E,PW,ph,[[0,'#a8a294'],[.3,'#fffdf6'],[.5,'#ffffff'],[1,'#9a9486']],3,PW*.09);x.fillStyle='#2a5a9a';rrect(x,S-rw+2,E+ph*.45,PW-4,4,2);x.fill();
  x.fillStyle='#f4f0e6';EL(x,S,E,rw,rh+1,0);x.fill();surf(x,S,E,rw-5,rh-3,['#ffd86a','#f0a428','#a8580a'],bits,t);x.save();x.beginPath();x.ellipse(S,E,rw-5,rh-3,0,0,TAU);x.clip();SEED=8;for(let i=0;i<12;i++){x.fillStyle='rgba(150,70,10,.45)';EL(x,S+(sr()-.5)*PW*.85,E+(sr()-.5)*rh*1.6,4+sr()*5,2+sr()*2,sr()*3);x.fill()}x.restore();
  rim(x,S,E,rw,rh,[[0,'#b8b2a4'],[.35,'#ffffff'],[.6,'#e2ddd0'],[1,'#a8a294']],4);steam(x,S,E,rw,t)}
 else if(v==='bucket'){const ph=PW*.56;x.strokeStyle='#8a8f96';x.lineWidth=2.5;x.beginPath();x.moveTo(S-rw+3,E+8);x.quadraticCurveTo(S,E-PW*.75,S+rw-3,E+8);x.stroke();x.fillStyle='#5a3a1a';rrect(x,S-12,E-PW*.39,24,7,3);x.fill();
  body(x,S,E,PW,ph,[[0,'#4a5058'],[.25,'#b8c0c8'],[.4,'#e8eef2'],[.55,'#9aa2aa'],[.8,'#6a7078'],[1,'#3a4048']],12,PW*.08);for(const f of[.2,.62]){x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=3;x.beginPath();x.ellipse(S,E+ph*f,rw-12*f-2,PW*.05,0,0,Math.PI);x.stroke();x.strokeStyle='rgba(255,255,255,.45)';x.lineWidth=1;x.beginPath();x.ellipse(S,E+ph*f+2,rw-12*f-2,PW*.05,0,0,Math.PI);x.stroke()}
  surf(x,S,E,rw-4,rh-3,L.soup,bits,t,.75);rim(x,S,E,rw,rh,RIMS,4);steam(x,S,E,rw,t)}
 else if(v==='cauldron'){const ph=PW*.5;x.fillStyle='#0a0610';for(const s of[-1,0,1]){rrect(x,S+s*rw*.55-5,E+ph,10,14,3);x.fill()}x.fillStyle=LG(x,S-rw*1.15,0,S+rw*1.15,0,[[0,'#050308'],[.3,'#3a2a4a'],[.45,'#5a4a6a'],[.7,'#1a1024'],[1,'#050308']]);x.beginPath();x.ellipse(S,E+ph*.48,rw*1.12,ph*.62,0,0,TAU);x.fill();
  x.save();x.globalCompositeOperation='lighter';const gg=x.createRadialGradient(S,E-10,4,S,E-10,PW*.9);gg.addColorStop(0,'rgba(255,140,30,.55)');gg.addColorStop(1,'rgba(255,90,0,0)');x.fillStyle=gg;x.fillRect(S-PW,E-PW,PW*2,PW*1.4);x.restore();
  surf(x,S,E,rw-4,rh-3,L.soup,bits,t);for(let i=0;i<4;i++){const p=(t/800+i*.27)%1;x.strokeStyle=`rgba(255,200,90,${.7*(1-p)})`;x.lineWidth=1.5;x.beginPath();x.arc(S-rw*.5+i*rw*.33,E-p*8,3+p*5,0,TAU);x.stroke()}rim(x,S,E,rw,rh,[[0,'#120a18'],[.4,'#6a5a7a'],[1,'#0a0610']],6);steam(x,S,E,rw,t,.25)}}
/* ---- L5 boss: the pot rat (cartoon, red bandana) ---- */
function rat(x,X,Y,s,t,f,mood){x.save();x.translate(X,Y);x.scale(f*s,s);const run=Math.sin(t*18)*(mood==='run'?1:.3);
 x.strokeStyle='#e89aa4';x.lineWidth=4;x.lineCap='round';x.beginPath();x.moveTo(-26,4);x.bezierCurveTo(-46,0,-50,-22,-38,-26+run*3);x.stroke();x.strokeStyle='#c86a78';x.lineWidth=1;x.stroke();
 EL(x,0,10,28,5,0,'rgba(0,0,0,.25)');for(const k of[-14,10]){x.fillStyle='#e89aa4';EL(x,k+run*4*(k<0?1:-1),8,5,3,0);x.fill()}
 EL(x,-4,-6,26,17,0,RG(x,-10,-14,2,-4,-6,28,[[0,'#c8c4cc'],[.5,'#8a8690'],[1,'#3a3842']]));EL(x,2,-1,15,8,0,'rgba(240,226,230,.6)');
 x.fillStyle='#c8141c';x.beginPath();x.moveTo(10,-18);x.quadraticCurveTo(18,-8,26,-14);x.lineTo(24,-6);x.quadraticCurveTo(16,-2,8,-10);x.closePath();x.fill();x.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<4;i++){EL(x,12+i*3.5,-11+i*.6,1,1,0);x.fill()}
 EL(x,20,-18,13,11,-.2,RG(x,16,-22,1,20,-18,14,[[0,'#d4d0d8'],[.6,'#8e8a94'],[1,'#4a4852']]));x.fillStyle='#8e8a94';x.beginPath();x.moveTo(28,-22);x.quadraticCurveTo(40,-16,38,-12);x.quadraticCurveTo(32,-10,28,-12);x.fill();
 EL(x,39,-13,3.2,2.6,0,'#f07a8a');for(const[a,b] of[[12,-30],[22,-31]]){EL(x,a,b,7,8,0,'#8e8a94');EL(x,a,b,4.4,5.4,0,'#f2a8b4')}
 EL(x,26,-21,3.4,3.8,0,'#fff');EL(x,27,-21,2,2.4,0,'#111');EL(x,27.6,-22,.8,.8,0,'#fff');if(mood==='mad'){x.strokeStyle='#222';x.lineWidth=1.6;x.beginPath();x.moveTo(22,-27);x.lineTo(30,-24);x.stroke()}
 x.strokeStyle='rgba(30,30,30,.7)';x.lineWidth=.8;for(const d of[-3,0,3]){x.beginPath();x.moveTo(36,-12);x.lineTo(48,-12+d*1.6);x.stroke()}x.fillStyle='#fff';x.fillRect(33,-9,2,3);x.fillRect(35.4,-9,2,3);x.restore()}
/* ---- L10 boss: the health inspector (drawn cartoon, clipboard) ---- */
function inspector(x,X,Y,s,t,raise,mood){x.save();x.translate(X,Y);x.scale(s,s);
 x.fillStyle=LG(x,-34,0,34,0,[[0,'#c8ccd2'],[.4,'#ffffff'],[1,'#b8bcc4']]);x.beginPath();x.moveTo(-34,0);x.quadraticCurveTo(-36,-44,-16,-50);x.lineTo(16,-50);x.quadraticCurveTo(36,-44,34,0);x.closePath();x.fill();
 x.fillStyle='#2a3a5a';x.beginPath();x.moveTo(-5,-50);x.lineTo(5,-50);x.lineTo(3,-22);x.lineTo(0,-18);x.lineTo(-3,-22);x.closePath();x.fill();x.strokeStyle='rgba(0,0,0,.2)';x.lineWidth=1;x.beginPath();x.moveTo(-12,-50);x.lineTo(-4,-30);x.moveTo(12,-50);x.lineTo(4,-30);x.stroke();
 x.fillStyle='#1a3a8a';rrect(x,-26,-40,12,8,2);x.fill();x.fillStyle='#ffd23a';x.beginPath();x.arc(-20,-36,2.4,0,TAU);x.fill();
 EL(x,0,-66,17,19,0,RG(x,-5,-72,2,0,-66,20,[[0,'#c88a5a'],[.6,'#9a5e34'],[1,'#6a3c1c']]));EL(x,-17,-64,3.5,5,0,'#9a5e34');EL(x,17,-64,3.5,5,0,'#9a5e34');
 x.fillStyle='#1a1a1a';rrect(x,-18,-90,36,10,4);x.fill();x.fillStyle='#2a3a6a';rrect(x,-18,-88,36,8,3);x.fill();x.fillStyle='#1a2a4a';rrect(x,-24,-82,30,4,2);x.fill();
 x.strokeStyle='#1a1a1a';x.lineWidth=1.6;x.strokeRect(-12,-71,9,7);x.strokeRect(3,-71,9,7);x.beginPath();x.moveTo(-3,-68);x.lineTo(3,-68);x.stroke();x.fillStyle='rgba(200,230,255,.35)';x.fillRect(-12,-71,9,7);x.fillRect(3,-71,9,7);
 x.fillStyle='#111';EL(x,-7.5,-67,1.6,1.6,0);x.fill();EL(x,7.5,-67,1.6,1.6,0);x.fill();x.strokeStyle='#3a1a0a';x.lineWidth=1.8;x.beginPath();if(mood==='mad'){x.moveTo(-13,-75);x.lineTo(-3,-73);x.moveTo(13,-75);x.lineTo(3,-73)}else{x.moveTo(-12,-75);x.lineTo(-3,-76);x.moveTo(12,-75);x.lineTo(3,-76)}x.stroke();
 x.fillStyle='#3a2210';x.beginPath();x.moveTo(-9,-58);x.quadraticCurveTo(0,-62,9,-58);x.quadraticCurveTo(0,-55,-9,-58);x.fill();x.strokeStyle='#5a2a14';x.lineWidth=1.4;x.beginPath();x.arc(0,-52,4,mood==='mad'?3.6:.3,mood==='mad'?5.8:2.8);x.stroke();
 /* clipboard arm */const ang=-.2-raise*1.9;x.save();x.translate(28,-40);x.rotate(ang);x.strokeStyle='#e8eaee';x.lineWidth=11;x.lineCap='round';x.beginPath();x.moveTo(0,0);x.lineTo(0,30);x.stroke();
 x.translate(0,34);x.rotate(.15);x.fillStyle='#8a5a2a';rrect(x,-16,-4,32,42,3);x.fill();x.fillStyle='#fffdf4';x.fillRect(-13,4,26,31);x.fillStyle='#9aa0a8';rrect(x,-7,-7,14,7,2);x.fill();
 x.strokeStyle='#8a90a0';x.lineWidth=1;for(let i=0;i<5;i++){x.beginPath();x.moveTo(-10,9+i*5);x.lineTo(8,9+i*5);x.stroke()}x.strokeStyle='#c81a10';x.lineWidth=2;x.strokeRect(-9,22,18,10);x.fillStyle='#c81a10';x.font='900 7px Anton,Impact,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('FAIL',0,27.5);
 EL(x,0,-2,6,6,0,'#9a5e34');x.restore();x.restore()}
function bat(x,X,Y,s,t){x.save();x.translate(X,Y);x.scale(s,s);const f=Math.sin(t*16)*.6;x.fillStyle='#14081e';for(const d of[-1,1]){x.save();x.scale(d,1);x.rotate(f*.5);x.beginPath();x.moveTo(2,0);x.quadraticCurveTo(10,-12,22,-6);x.quadraticCurveTo(18,-2,20,3);x.quadraticCurveTo(14,0,12,5);x.quadraticCurveTo(8,1,2,4);x.closePath();x.fill();x.restore()}EL(x,0,1,4.5,6,0);x.fill();x.fillStyle='#ff9a2e';EL(x,-1.6,-1,1,1,0);x.fill();EL(x,1.6,-1,1,1,0);x.fill();x.restore()}
function heart(x,X,Y,s,on){x.save();x.translate(X,Y);x.scale(s/24,s/24);x.beginPath();x.moveTo(0,8);x.bezierCurveTo(-14,-2,-10,-14,0,-7);x.bezierCurveTo(10,-14,14,-2,0,8);x.closePath();x.fillStyle=on?RG(x,-4,-6,1,0,0,14,[[0,'#ff9a9a'],[.5,'#e81a2a'],[1,'#8a0410']]):'rgba(0,0,0,.35)';x.fill();x.strokeStyle='rgba(0,0,0,.5)';x.lineWidth=1.5;x.stroke();if(on)gloss(x,-4.5,-5,2.6,1.6,-.5,.7);x.restore()}

const STARN={crab:'CRAB',crawfish:'CRAWFISH',wingHot:'HOT WING',catfish:'CATFISH',sausage:'SAUSAGE',mac:'MAC & CHEESE',crabLeg:'CRAB LEGS',shrimp:'SHRIMP',pumpkin:'PUMPKIN'};
const GVAL={okra:1,corn:1,potato:1,lemon:1,fries:1,hush:1,hotsauce:1,beans:1,rice:1,bell:1,greens:1,cornbread:1,yam:1,butter:1,candycorn:1,shrimp:2,sausage:2,wingLP:2,wingHot:2,chicken:2,catfish:2,crawfish:2,mac:2,crabLeg:2,crab:2,pumpkin:2};/* values-A (Ki 11:00 PM Oct 20: "all games should have variety of values"): everyday +1, nicer +2, the dish's star item +3 */
const allIn=()=>ok(CVR)&&ok(GT)&&ok(TT)&&ok(SGN)&&ok(CL)&&ok(SN)&&ok(GP)&&ok(BR)&&ok(KR);
function game(h){const{Q,D:OV,N,Z,I,H,J,O,nt,st,ft}=h;Q.textContent="Gumbo Drop";OV.style.setProperty("--gacc","#d2ad72");N.hidden=false;
 const{c:cv,x:l,w:i,h:n}=st();const F=window.NWFIRE,sfx=(k,v)=>{try{F&&F.sfx(k,v)}catch(e){}};
 let s,r,a,g,on,d,c,stop,streak,fx=[],tx=[],lv=1,lvC=0,ch=null,wave=1,bits=[],hp=0,hpMax=1,boss=null,bg=null,bgLv=0,bgFull=false,flash=0,shk=0,bannerT=0,banner='',done=false,swat=null;
 const L=()=>LV[lv],isB=()=>lv===5||lv===10,PW=Math.min(150,i*.36),M=Math.min(54,Math.max(38,i*.11)),tableY=n-118,E=n-96,shelfY=n*.3;
 const BASE=()=>n*.24*L().sp*(wave===2?1.1:1);
 const bats=[0,1,2,3,4].map(k=>({x:Math.random()*i,y:n*(.16+k*.07),v:(30+k*12)*(k%2?1:-1),p:k}));
 function getBG(){if(!bg||bgLv!==lv||(!bgFull&&allIn())){bg=kitchen(i,n,tableY,L());bgLv=lv;bgFull=allIn()}return bg}
 function reset(){s={x:i/2};r=[];fx=[];tx=[];a=0;g=3;d=.5;streak=0;lvC=0;bits=[];I(0)}
 function hud(){if(!ch){ch=NWLV.chip(Z,{acc:'#ffb347'})}const B=isB();ch.set(lv,B?1-hp/hpMax:lvC/L().need,(lv===11?'HAUNTED · ':(B?'BOSS ':'LV ')+lv+'/10 · ')+(B?'HP '+Math.max(0,hp)+'/'+hpMax:lvC+'/'+L().need))}
 function go(n2){lv=n2;r=[];fx=[];tx=[];wave=1;bits=[];d=.9;c=BASE();lvC=0;on=false;done=false;swat=null;hpMax=hp=L().need;bannerT=0;
  boss=lv===5?{kind:'rat',x:i*.2,dir:1,st:'run',tt:0,th:1.2,lp:6}:lv===10?{kind:'insp',x:i*.75,dir:-1,st:'walk',tt:0,th:1.3,lp:5}:null;hud();
  const o=L(),B=isB(),st3=B?(lv===5?'A HUNGRY RAT IS RAIDING THE POT · CATCH FOOD TO RUN HIM OFF':'DODGE HIS CLIPBOARD · CATCH FOOD TO PASS INSPECTION'):'CATCH '+o.need+' · '+STARN[o.star]+' = +3 · WAVE 2 AT '+Math.ceil(o.need/2);
  const el=NWLV.card(Z,{title:'Gumbo Drop',key:'gumbo',n:lv,boss:B,haunted:lv===11,acc:'#ffb347',glow:'rgba(255,170,70,.4)',sub:st3,ms:B?2800:2100},()=>{on=true});
  try{if(el){const t1=el.querySelector('.t1');if(t1)t1.textContent='GUMBO DROP';let tb=el.querySelector('.tb');if(!tb){tb=document.createElement('div');tb.className='tb';const t2=el.querySelector('.t2');t2&&t2.after(tb)}tb.textContent=o.dish;tb.style.textShadow='0 0 14px rgba(255,150,40,.9),0 2px 0 #000'}}catch(e){}}
 function pickLv(){const el=NWLV.select(Z,{key:'gumbo',haunted:1,title:'Gumbo Drop'},n2=>{reset();go(n2)});try{if(el)el.querySelectorAll('.nwlv-b').forEach(b=>{const k=+b.dataset.n,sm=b.querySelector('small');if(sm&&!b.disabled&&LV[k])sm.textContent=LV[k].short})}catch(e){}}
 function clearLv(){on=false;NWLV.save('gumbo',lv+1);g=Math.min(3,g+1);if(lv<10||(lv===10&&window.NWHAL)){go(lv+1);return}const b=J('gumbo',a);sfx('win');NWLV.panel(Z,{win:1,title:lv===11?'Haunted pot cleared!':'Pot of the year!',text:`All 10 dishes cooked. ${a} points${b?' \u2014 new best!':''}`,buttons:[['Cook again',()=>{reset();go(1)}],['Levels',pickLv,1]]})}
 function over(){on=false;const b=J('gumbo',a);sfx('lose');NWLV.panel(Z,{boss:isB(),title:'Pot\u2019s spoiled!',text:`${L().dish}: ${isB()?(hpMax-hp)+' of '+hpMax+' HP':lvC+' of '+L().need}. ${a} points in the pot${b?' \u2014 new best!':''}`,buttons:[['Retry level '+lv,()=>{const k=lv;reset();go(k)}],['Levels',pickLv,1]]})}
 function say(t2,X,Y,col,sz){tx.push({t:t2,x:X,y:Y,l:1,c:col||'#ffe2b0',s:sz||20})}
 function hurt(why){g--;streak=0;flash=.35;shk=.35;sfx('ouch');navigator.vibrate&&navigator.vibrate(90);say(why||'-1 LIFE',s.x,E-50,'#ff6a5a',22);if(g<=0){over();return true}return false}
 function wave2(){wave=2;banner='WAVE 2 \u00b7 '+L().w2;bannerT=2.2;c=Math.max(c,BASE());sfx('combo',4)}
 function spawn(B){const o=L(),bad=B!=null?B:Math.random()<o.bp+(wave===2?.04:0)+(lv-1)*.004;const k=bad?nt(o.bad):(Math.random()<(wave===2?.3:.13)?o.star:nt(o.good));r.push({x:O(M,i-M),y:-M,k,b:bad,v:c*O(.85,1.2),rot:O(0,6),vr:O(-1.6,1.6)})}
 function throwBad(X,Y){const o=L();r.push({x:Math.max(M,Math.min(i-M,X)),y:Y,k:nt(o.bad),b:true,v:c*O(.9,1.15),rot:0,vr:O(-2,2)})}
 function bossUpd(T){const b=boss;if(!b||done)return;b.tt+=T;const spd=(lv===5?120:80)*(wave===2?1.35:1);
  if(b.kind==='rat'){if(b.st==='run'){b.x+=b.dir*spd*T;if(b.x<34||b.x>i-34){b.dir*=-1;b.x=Math.max(34,Math.min(i-34,b.x))}b.th-=T;if(b.th<=0){throwBad(b.x,shelfY);b.th=O(.9,1.5)*(wave===2?.75:1)}b.lp-=T;if(b.lp<=0){b.st='aim';b.tt=0;b.tx=s.x}}
   else if(b.st==='aim'){if(b.tt>.85){b.st='leap';b.tt=0;b.x0=b.x}}
   else if(b.st==='leap'){const k=Math.min(1,b.tt/.65);b.x=b.x0+(b.tx-b.x0)*k;b.y=shelfY+(E-6-shelfY)*k-Math.sin(k*Math.PI)*70;if(k>=1){if(Math.abs(s.x-b.tx)<PW/2+6){bits.splice(-3);if(hurt('RAT STOLE IT!'))return}else{say('MISSED ME!',b.tx,E-40,'#fff');a+=2;I(a)}b.st='back';b.tt=0;b.x1=b.x}}
   else if(b.st==='back'){const k=Math.min(1,b.tt/.6);b.y=E-6+(shelfY-(E-6))*k-Math.sin(k*Math.PI)*60;if(k>=1){b.st='run';b.y=null;b.lp=O(5,7)*(wave===2?.7:1)}}}
  else{if(b.st==='walk'){b.x+=b.dir*spd*T;if(b.x<60||b.x>i-60){b.dir*=-1;b.x=Math.max(60,Math.min(i-60,b.x))}b.th-=T;if(b.th<=0){throwBad(b.x+30,shelfY-20);b.th=O(1,1.6)*(wave===2?.7:1)}b.lp-=T;if(b.lp<=0){b.st='raise';b.tt=0;b.tx=s.x}}
   else if(b.st==='raise'){if(b.tt>.95){b.st='swat';b.tt=0;swat={x:b.tx,k:0}}}
   else if(b.st==='swat'){swat.k=Math.min(1,b.tt/.22);if(swat.k>=1&&!swat.hit){swat.hit=1;shk=.5;fx.push({ring:1,x:swat.x,y:E+10,l:.45,m:.45});if(Math.abs(s.x-swat.x)<PW/2+14){if(hurt('SWATTED!'))return}else{say('DODGED!',swat.x,E-40,'#fff');a+=2;I(a)}}if(b.tt>.6){b.st='walk';swat=null;b.lp=O(4.2,6)*(wave===2?.72:1)}}}}
 function upd(T){if(!on)return;const o=L();c=Math.min(c+T*n*.004,BASE()*1.45);d-=T;if(d<=0){spawn(boss?false:null);d=O(.5,.95)*Math.max(.42,1-(lv-1)*.035)*(wave===2?.88:1)*(boss?1.15:1)}
  bossUpd(T);if(!on)return;
  for(const S of r){S.y+=S.v*T;S.rot+=S.vr*T;if(!S.done&&S.y>E-14&&S.y<E+24&&Math.abs(S.x-s.x)<PW/2-4){S.done=true;splash(S.x,E-6,S.b);
   if(S.b){if(hurt())return}else{streak++;const pts=(S.k===o.star?Math.max(3,GVAL[S.k]||1):(GVAL[S.k]||1))+(streak>=5?1:0);a+=pts;bits.push(S.k);if(bits.length>20)bits.shift();say('+'+pts,S.x,E-30,S.k===o.star?'#ffd23a':'#ffe2b0',S.k===o.star?24:19);sfx('hit',streak);
    if(streak&&streak%5===0){say(streak+' IN A ROW!',i/2,n*.42,'#ffcf3a',26);sfx('combo',streak/5)}
    if(isB()){hp-=S.k===o.star?3:1;if(boss&&boss.kind==='rat'&&boss.st==='run')boss.hurt=.3;if(boss&&boss.kind==='insp')boss.hurt=.3}else lvC++;navigator.vibrate&&navigator.vibrate(10)}
   I(a);hud();
   if(wave===1&&(isB()?hp<=hpMax/2:lvC>=Math.ceil(o.need/2)))wave2();
   if(isB()?hp<=0:lvC>=o.need){if(isB()){done=true;on=false;say(lv===5?'RAT RAN OFF!':'PASSED INSPECTION!',i/2,n*.42,'#39ff14',28);sfx('down');setTimeout(clearLv,1300)}else clearLv();return}}}
  r=r.filter(S=>!S.done&&S.y<n+M)}
 function splash(X,Y,bad){const k2=bad?10:16;for(let k=0;k<k2;k++){const an=Math.PI*(1.05+Math.random()*.9),v=O(90,240);fx.push({x:X+O(-12,12),y:Y,vx:Math.cos(an)*v,vy:Math.sin(an)*v,l:O(.45,.8),c:bad?'#3a2410':(k%3?'#b4521c':'#e08a3a'),r:O(2.5,5)})}fx.push({ring:1,x:X,y:Y+4,l:.45,m:.45});if(!bad)fx.push({steam:1,x:X,y:Y-10,l:.9,m:.9})}
 function fxDraw(T){for(const f of fx){f.l-=T;if(f.ring){const k=1-f.l/f.m;l.strokeStyle=`rgba(255,220,170,${f.l/f.m*.8})`;l.lineWidth=3;l.beginPath();l.ellipse(f.x,f.y,PW*.12+k*PW*.3,6+k*8,0,0,TAU);l.stroke();continue}
  if(f.steam){const k=1-f.l/f.m;l.fillStyle=`rgba(255,255,255,${f.l/f.m*.35})`;for(let q=0;q<3;q++){l.beginPath();l.arc(f.x+(q-1)*14+Math.sin(k*6+q)*6,f.y-k*60-q*8,10+k*14,0,TAU);l.fill()}continue}
  f.vy+=520*T;f.x+=f.vx*T;f.y+=f.vy*T;l.fillStyle=f.c;l.globalAlpha=Math.max(0,Math.min(1,f.l*2));l.beginPath();l.ellipse(f.x,f.y,f.r,f.r*1.25,0,0,TAU);l.fill();l.globalAlpha=1}fx=fx.filter(f=>f.l>0)}
 function txt(t2,X,Y,sz,col,al){l.save();l.globalAlpha=al==null?1:al;l.font=`${Math.round(sz)}px Anton,Impact,sans-serif`;l.textAlign='center';l.textBaseline='middle';l.lineWidth=Math.max(3,sz*.16);l.strokeStyle='rgba(30,10,0,.85)';l.lineJoin='round';l.strokeText(t2,X,Y);l.fillStyle=col;l.fillText(t2,X,Y);l.restore()}
 function tag(){const o=L(),X=i-132,Y=30,w2=122,h2=26;l.save();l.shadowColor='rgba(0,0,0,.45)';l.shadowBlur=6;l.shadowOffsetY=2;rrect(l,X,Y,w2,h2,4);l.fillStyle='#c9a06a';l.fill();l.restore();l.save();rrect(l,X,Y,w2,h2,4);l.clip();if(ok(KR))l.drawImage(KR,0,40,400,90,X,Y,w2,h2);l.restore();
  l.fillStyle='#3a1a08';l.font='13px Anton,Impact,sans-serif';l.textAlign='center';l.textBaseline='middle';l.fillText(STARN[o.star]+' +3  \u00b7  BUGS -1 LIFE',X+w2/2,Y+h2/2+1,w2-10)}
 function hpBar(){const o=L(),X=96,Y=34,w2=i-108,h2=20;l.save();l.shadowColor='rgba(0,0,0,.5)';l.shadowBlur=8;rrect(l,X,Y,w2,h2,9);l.fillStyle='rgba(20,6,2,.85)';l.fill();l.restore();const k=Math.max(0,hp/hpMax);
  if(k>0){rrect(l,X+3,Y+3,(w2-6)*k,h2-6,6);l.fillStyle=LG(l,0,Y,0,Y+h2,[[0,'#ffb35a'],[.5,lv===5?'#e8401c':'#c8141c'],[1,'#6a0a04']]);l.fill();l.fillStyle='rgba(255,255,255,.35)';l.fillRect(X+6,Y+4,(w2-12)*k,2)}
  l.strokeStyle='#ffcf3a';l.lineWidth=2;rrect(l,X,Y,w2,h2,9);l.stroke();txt((o.boss||'BOSS')+'  '+Math.max(0,hp)+' HP',X+w2/2,Y+h2/2+1,12,'#fff')}
 let LT=0;function draw(T){const dt=LT?Math.min(.05,(T-LT)/1000):0;LT=T;const o=L(),ts=T/1000;l.save();if(shk>0){shk=Math.max(0,shk-dt);const q=shk*14;l.translate(Math.sin(ts*91)*q,Math.cos(ts*73)*q)}
  l.drawImage(getBG(),0,0,i,n);
  if(o.hal){for(const b of bats){b.x+=b.v*dt;if(b.x<-30)b.x=i+30;if(b.x>i+30)b.x=-30;bat(l,b.x,b.y+Math.sin(ts*2+b.p)*14,1.1,ts+b.p)}l.fillStyle='rgba(120,60,180,.10)';for(let k=0;k<3;k++){const fy=n*(.45+k*.12);l.beginPath();l.ellipse((ts*20*(k+1))%(i*1.6)-i*.3,fy,i*.5,26,0,0,TAU);l.fill()}}
  if(boss){const b=boss;b.hurt=Math.max(0,(b.hurt||0)-dt);
   if(b.kind==='rat'){if(b.st==='aim'){l.strokeStyle=`rgba(255,40,30,${.5+.4*Math.sin(ts*20)})`;l.lineWidth=3;l.setLineDash([6,5]);l.beginPath();l.ellipse(b.tx,E+8,PW*.5,12,0,0,TAU);l.stroke();l.setLineDash([]);txt('!',b.x,shelfY-52,26,'#ff3a2a')}
    const ry=b.y!=null&&b.st!=='run'&&b.st!=='aim'?b.y:shelfY+4;l.save();if(b.hurt>0)l.filter='brightness(1.8)';rat(l,b.x,ry,1.3*Math.min(1.2,i/393),ts,b.st==='back'?-b.dir:b.dir,b.st==='aim'||wave===2?'mad':'run');l.restore()}
   else{const sc=.95*Math.min(1.15,i/393);if(b.st==='raise'){l.fillStyle=`rgba(255,40,30,${.16+.12*Math.sin(ts*18)})`;l.fillRect(b.tx-PW*.45,shelfY,PW*.9,E-shelfY+20);l.strokeStyle='rgba(255,60,40,.8)';l.setLineDash([7,6]);l.lineWidth=2;l.strokeRect(b.tx-PW*.45,shelfY,PW*.9,E-shelfY+20);l.setLineDash([])}
    l.save();if(b.hurt>0)l.filter='brightness(1.4)';inspector(l,b.x,shelfY+6,sc,ts,b.st==='raise'?Math.min(1,b.tt/.5):b.st==='swat'?1-Math.min(1,b.tt/.2):0,wave===2||b.st!=='walk'?'mad':'');l.restore()}}
  for(const v of r){const k=Math.max(0,Math.min(1,v.y/E));l.fillStyle=`rgba(40,10,0,${.12+k*.25})`;l.beginPath();l.ellipse(v.x,tableY+14,M*(.18+k*.3),M*(.05+k*.08),0,0,TAU);l.fill();
   if(!v.b&&v.k===o.star){l.save();l.globalCompositeOperation='lighter';l.fillStyle=RG(l,v.x,v.y,2,v.x,v.y,M*.9,[[0,`rgba(255,210,90,${.35+.15*Math.sin(ts*8)})`],[1,'rgba(255,160,40,0)']]);l.fillRect(v.x-M,v.y-M,M*2,M*2);l.restore()}
   dspr(l,v.k,v.x,v.y,M*(v.k==='roach'?.95:1.12),Math.sin(v.rot)*.45)/* r4: the original roach Ki liked, a touch smaller so it fits the food */}
  vessel(l,o,s.x,E,PW,T,bits,o.boil);
  if(swat){const k=swat.k,yy=shelfY+(E-30-shelfY)*k;l.save();l.translate(swat.x,yy);l.rotate(-.1+k*.1);l.fillStyle='rgba(0,0,0,.3)';l.fillRect(-36,-40,80,96);l.fillStyle='#8a5a2a';rrect(l,-40,-50,80,100,6);l.fill();l.fillStyle='#fffdf4';l.fillRect(-32,-34,64,76);l.fillStyle='#9aa0a8';rrect(l,-16,-58,32,14,4);l.fill();l.strokeStyle='#8a90a0';l.lineWidth=2;for(let q=0;q<6;q++){l.beginPath();l.moveTo(-26,-24+q*10);l.lineTo(24,-24+q*10);l.stroke()}l.strokeStyle='#c81a10';l.lineWidth=3;l.strokeRect(-22,20,44,18);l.restore();txt('FAIL',swat.x,yy+29,14,'#c81a10')}
  fxDraw(dt);l.restore();
  if(flash>0){flash=Math.max(0,flash-dt);l.fillStyle=`rgba(255,30,20,${flash*.6})`;l.fillRect(0,0,i,n)}
  for(const t2 of tx){t2.l-=dt*.9;t2.y-=dt*40;txt(t2.t,t2.x,t2.y,t2.s,t2.c,Math.max(0,Math.min(1,t2.l*2)))}tx=tx.filter(t2=>t2.l>0);
  for(let v=0;v<3;v++)heart(l,22+v*26,44,24,v<g);if(isB())hpBar();else tag();
  if(bannerT>0){bannerT-=dt;const k=Math.min(1,(2.2-bannerT)*4,bannerT*3),Y=n*.42;l.save();l.globalAlpha=k;l.fillStyle='rgba(20,6,2,.72)';l.fillRect(0,Y-24,i,48);l.fillStyle='#ffb347';l.fillRect(0,Y-24,i,3);l.fillRect(0,Y+21,i,3);l.restore();txt(banner,i/2+(1-k)*-60,Y+1,24,'#ffcf3a',k)}}
 const clamp=v=>Math.max(PW/2,Math.min(i-PW/2,v));const U=e=>{const b=cv.getBoundingClientRect();s.x=clamp(e.clientX-b.left)};let GH=0,GX=null;
 const GD=e=>{const it=h.it();if(!it||!(it.mag>0))return;const k=e.detail;GH=k==='l'?-1:k==='r'?1:0},GU=()=>{GH=0},GPd=e=>{if(e.target.closest('.as-stick'))return;GX=e.clientX},GM=e=>{if(GX==null)return;s.x=clamp(s.x+(e.clientX-GX)*1.6);GX=e.clientX},GE=()=>{GX=null};
 N.addEventListener('stickdir',GD);N.addEventListener('stickup',GU);N.addEventListener('pointerdown',GPd);N.addEventListener('pointermove',GM);N.addEventListener('pointerup',GE);N.addEventListener('pointercancel',GE);cv.addEventListener('pointerdown',U);cv.addEventListener('pointermove',U);
 const KP=e=>{if(e.key==='ArrowLeft')s.x=clamp(s.x-30);if(e.key==='ArrowRight')s.x=clamp(s.x+30)};window.addEventListener('keydown',KP);reset();
 stop=ft((T,Tm)=>{const it=h.it();if(GH)s.x=clamp(s.x+GH*T*i*(.55+.95*(it?it.mag:1)));upd(T);draw(Tm)});
 H('<img src="img/gumbo-cut/sign-black-logo.webp?v=1" alt="Gumbo" style="display:block;width:min(170px,44%);height:auto;margin:0 auto 4px;filter:drop-shadow(0 3px 6px rgba(0,0,0,.6))">DROP','Catch the food. Dodge the roaches.','Start cooking',pickLv);
 NWG2.gumboDebug={go:n2=>{document.querySelectorAll('#gstage .gmsg,#gstage .nwlv-sel,#gstage .nwlv-p').forEach(e=>e.remove());reset();go(n2)},state:()=>({lv,lvC,hp,hpMax,wave,g,a,on,items:r.length,boss:boss&&boss.st}),skip:()=>{on=true},fill:k=>{lvC=Math.floor(L().need*k);if(isB())hp=Math.ceil(hpMax*(1-k));for(let q=0;q<10;q++)bits.push(nt(L().good));hud()}};
 return()=>{stop();ch&&ch.remove();if(NWG2.gumboDebug)delete NWG2.gumboDebug;window.removeEventListener('keydown',KP);N.removeEventListener('stickdir',GD);N.removeEventListener('stickup',GU);N.removeEventListener('pointerdown',GPd);N.removeEventListener('pointermove',GM);N.removeEventListener('pointerup',GE);N.removeEventListener('pointercancel',GE)}}
game.names=NAMES;game.bosses=['THE BIG POT BOIL-OVER','THE HEALTH INSPECTOR'];game.lvName=n=>NAMES[n-1]||null;game.bossName=n=>game.bosses[n===10?1:0];
window.NWG2.gumbo=game;
})();
