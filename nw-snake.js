/* NWSnake: the real slime snake for Slime Snake (Ki 1:37 AM Oct 16 2026: "where the snake at? I just see the skull"). Hand-drawn canvas, no emoji. Also a detailed drawn brain pickup. Websites by Ki. */
(function(){
const TAU=Math.PI*2;
function runs(pts,cell){const out=[];let cur=[pts[0]];for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];if(Math.hypot(a[0]-b[0],a[1]-b[1])>cell*1.6){out.push(cur);cur=[b]}else cur.push(b)}out.push(cur);return out}
function wAt(i,n,cell){const tail=Math.max(0,i-(n-5));return cell*(.96-tail*.13)}
function pass(x,pts,cell,off,color,scale,dy){const n=pts.length;let idx=0;for(const r of runs(pts,cell)){for(let j=0;j<r.length;j++,idx++){const w=wAt(idx,n,cell)*scale;x.fillStyle=color;x.beginPath();x.arc(r[j][0],r[j][1]+dy,w/2,0,TAU);x.fill();if(j>0){x.strokeStyle=color;x.lineWidth=w;x.lineCap="round";x.beginPath();x.moveTo(r[j-1][0],r[j-1][1]+dy);x.lineTo(r[j][0],r[j][1]+dy);x.stroke()}}}}
let PAL=null;const SLIMY={slimeball:1,"ea-monster":1};
function hx(c){c=(c||"#39ff14").replace("#","");if(c.length===3)c=c.split("").map(z=>z+z).join("");const n=parseInt(c,16);return[n>>16&255,n>>8&255,n&255]}
function mx(a,b,t){return"rgb("+a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join(",")+")"}
function rg(a,al){return"rgba("+a.join(",")+","+al+")"}
function mkPal(era){const sn=era&&era.snake||{};const c=hx(sn.snake||"#39ff14"),K=[0,0,0],W=[255,255,255];const dk=mx(c,K,.75).match(/\d+/g).map(Number);
 return{c:mx(c,c,0),d1:mx(c,K,.4),d3:mx(c,K,.75),l1:mx(c,W,.4),l2:mx(c,W,.7),halo:rg(c,.25),sc:rg(dk,.5),drip:mx(c,K,.15),bub:rg(hx(mx(c,W,.75).match(/\d+/g).map(Number).map(v=>v.toString(16).padStart(2,"0")).join("")),.6),slimy:!!(era&&SLIMY[era.slug])}}
function head(x,X,Y,cell,dir,t,era){const P=PAL||mkPal(era);const a=Math.atan2(dir.y||0,dir.x||1);x.save();x.translate(X,Y);x.rotate(a);const r=cell*.68;
 /* bandana knot behind the head */const fl=Math.sin(t/140)*cell*.08;x.fillStyle="#b80e17";x.beginPath();x.moveTo(-r*.7,-r*.2);x.quadraticCurveTo(-r*1.5,-r*.9+fl,-r*1.9,-r*.6+fl);x.quadraticCurveTo(-r*1.4,-r*.35,-r*.75,0);x.fill();x.beginPath();x.moveTo(-r*.7,r*.2);x.quadraticCurveTo(-r*1.5,r*.9-fl,-r*1.85,r*.7-fl);x.quadraticCurveTo(-r*1.35,r*.4,-r*.75,0);x.fill();
 /* tongue */const tf=(Math.floor(t/700)%3===0)?Math.min(1,(t%700)/180):0;if(tf>0){x.strokeStyle="#ff2d55";x.lineWidth=cell*.07;x.lineCap="round";x.beginPath();x.moveTo(r*1.1,0);x.lineTo(r*(1.1+.7*tf),0);x.lineTo(r*(1.3+.85*tf),-r*.22*tf);x.moveTo(r*(1.1+.7*tf),0);x.lineTo(r*(1.3+.85*tf),r*.22*tf);x.stroke()}
 /* skull shape */x.shadowColor="rgba(0,0,0,.45)";x.shadowBlur=cell*.25;const g=x.createRadialGradient(r*.2,-r*.35,r*.1,0,0,r*1.25);g.addColorStop(0,P.l2);g.addColorStop(.35,P.c);g.addColorStop(.8,P.d1);g.addColorStop(1,P.d3);x.fillStyle=g;x.beginPath();x.moveTo(-r*.8,-r*.72);x.quadraticCurveTo(r*.5,-r*1.05,r*1.15,-r*.25);x.quadraticCurveTo(r*1.32,0,r*1.15,r*.25);x.quadraticCurveTo(r*.5,r*1.05,-r*.8,r*.72);x.quadraticCurveTo(-r*1.05,0,-r*.8,-r*.72);x.fill();x.shadowBlur=0;
 /* head scales */x.strokeStyle=P.sc;x.lineWidth=cell*.03;for(let i=0;i<3;i++)for(let j=-1;j<=1;j++){x.beginPath();x.arc(-r*.25+i*r*.38,j*r*.38,r*.17,Math.PI*.15,Math.PI*.85);x.stroke()}
 /* bandana band around the neck */x.save();x.beginPath();x.rect(-r*.95,-r*1.1,r*.42,r*2.2);x.clip();const bg=x.createLinearGradient(-r,0,-r*.5,0);bg.addColorStop(0,"#7a0008");bg.addColorStop(.5,"#e01b24");bg.addColorStop(1,"#8a000a");x.fillStyle=bg;x.beginPath();x.ellipse(-r*.62,0,r*.42,r*.86,0,0,TAU);x.fill();x.fillStyle="rgba(255,255,255,.75)";for(let k=-2;k<=2;k++){x.beginPath();x.arc(-r*.72,k*r*.3,r*.05,0,TAU);x.fill();x.beginPath();x.arc(-r*.55,k*r*.3+r*.15,r*.035,0,TAU);x.fill()}x.restore();
 /* eyes: yellow with slit pupils + brow */for(const s of[-1,1]){const ex=r*.42,ey=s*r*.42;x.fillStyle=P.d3;x.beginPath();x.ellipse(ex,ey,r*.27,r*.22,0,0,TAU);x.fill();const eg=x.createRadialGradient(ex+r*.05,ey-r*.04,1,ex,ey,r*.22);eg.addColorStop(0,"#fff9a8");eg.addColorStop(.6,"#ffd21f");eg.addColorStop(1,"#c27a00");x.fillStyle=eg;x.beginPath();x.ellipse(ex,ey,r*.21,r*.17,0,0,TAU);x.fill();x.fillStyle="#050505";x.beginPath();x.ellipse(ex+r*.03,ey,r*.05,r*.15,0,0,TAU);x.fill();x.fillStyle="#fff";x.beginPath();x.arc(ex+r*.08,ey-r*.07,r*.045,0,TAU);x.fill();x.strokeStyle=P.d3;x.lineWidth=cell*.06;x.lineCap="round";x.beginPath();x.moveTo(ex-r*.2,ey-s*r*.25);x.lineTo(ex+r*.24,ey-s*r*.12);x.stroke()}
 /* nostrils + gloss */x.fillStyle=P.d3;x.beginPath();x.arc(r*1.02,-r*.12,r*.05,0,TAU);x.arc(r*1.02,r*.12,r*.05,0,TAU);x.fill();x.fillStyle="rgba(255,255,255,.55)";x.beginPath();x.ellipse(r*.15,-r*.55,r*.35,r*.09,-.15,0,TAU);x.fill();
 x.restore()}
function draw(x,pts,cell,era,t,dir){if(!pts||!pts.length)return;x.save();const P=PAL=mkPal(era);
 /* dark halo so the snake pops off busy cover art */pass(x,pts,cell,0,"rgba(0,0,0,.6)",1.45,0);pass(x,pts,cell,0,P.halo,1.25,0);/* soft shadow */pass(x,pts,cell,0,"rgba(0,0,0,.35)",1.05,cell*.14);
 /* outline, body, belly glow, gloss */pass(x,pts,cell,0,P.d3,1.06,0);pass(x,pts,cell,0,P.d1,.92,0);pass(x,pts,cell,0,P.c,.7,-cell*.03);pass(x,pts,cell,0,P.l1,.36,-cell*.12);
 /* scales + slime drips + bubbles along the body */const n=pts.length;for(let i=1;i<n;i++){const[px,py]=pts[i],[qx,qy]=pts[i-1];if(Math.hypot(px-qx,py-qy)>cell*1.6)continue;const w=wAt(i,n,cell);const a=Math.atan2(qy-py,qx-px);x.save();x.translate(px,py);x.rotate(a);x.strokeStyle=P.sc;x.lineWidth=cell*.04;for(const s of[-1,0,1]){x.beginPath();x.arc(-w*.05,s*w*.24,w*.17,-Math.PI*.6,Math.PI*.6);x.stroke()}x.fillStyle="rgba(255,255,255,.35)";x.beginPath();x.ellipse(0,-w*.26,w*.18,w*.05,0,0,TAU);x.fill();x.restore();
  if(P.slimy&&i%3===1&&i<n-2){const d=(Math.sin(t/260+i)*.5+.5);x.fillStyle=P.drip;x.beginPath();x.ellipse(px,py+w*.42+d*cell*.12,w*.09,w*.12+d*cell*.12,0,0,TAU);x.fill();x.beginPath();x.arc(px,py+w*.46+d*cell*.3,w*.08,0,TAU);x.fill()}
  if(P.slimy&&i%4===2){x.strokeStyle=P.bub;x.lineWidth=cell*.025;x.beginPath();x.arc(px+w*.15,py-w*.05,w*.07,0,TAU);x.stroke()}}
 head(x,pts[0][0],pts[0][1],cell,dir||{x:1,y:0},t,era);PAL=null;x.restore()}
window.NWSnake={draw};
/* detailed drawn brain pickup (replaces the plain one) */
function brain(x,X,Y,S,t){const r=S*.42,p=1+Math.sin((t||0)*4)*.04;x.save();x.translate(X,Y);x.scale(p,p);x.shadowColor="rgba(255,120,170,.6)";x.shadowBlur=r*.6;
 const g=x.createRadialGradient(-r*.3,-r*.35,r*.1,0,0,r*1.15);g.addColorStop(0,"#ffe0ea");g.addColorStop(.45,"#ff9dbb");g.addColorStop(.85,"#d9577f");g.addColorStop(1,"#8f2347");x.fillStyle=g;
 x.beginPath();x.moveTo(-r*1.05,r*.1);x.bezierCurveTo(-r*1.2,-r*.7,-r*.5,-r*1.05,0,-r*.82);x.bezierCurveTo(r*.5,-r*1.05,r*1.2,-r*.7,r*1.05,r*.1);x.bezierCurveTo(r*1.0,r*.6,r*.5,r*.78,r*.1,r*.62);x.quadraticCurveTo(0,r*.95,-r*.25,r*.62);x.bezierCurveTo(-r*.6,r*.8,-r*1.0,r*.55,-r*1.05,r*.1);x.fill();x.shadowBlur=0;
 x.strokeStyle="rgba(120,20,55,.75)";x.lineWidth=Math.max(1,r*.07);x.lineCap="round";x.beginPath();x.moveTo(0,-r*.8);x.bezierCurveTo(-r*.08,-r*.4,r*.08,-r*.1,0,r*.5);x.stroke();
 const folds=[[-.75,-.35,-.45,-.55,-.2,-.35],[-.85,.05,-.55,-.15,-.3,.05],[-.7,.4,-.45,.2,-.15,.38],[.75,-.35,.45,-.55,.2,-.35],[.85,.05,.55,-.15,.3,.05],[.7,.4,.45,.2,.15,.38],[-.45,-.75,-.3,-.45,-.1,-.6],[.45,-.75,.3,-.45,.1,-.6]];
 for(const f of folds){x.beginPath();x.moveTo(f[0]*r,f[1]*r);x.quadraticCurveTo(f[2]*r,f[3]*r,f[4]*r,f[5]*r);x.stroke()}
 x.strokeStyle="rgba(255,255,255,.55)";x.lineWidth=Math.max(1,r*.05);x.beginPath();x.arc(-r*.45,-r*.45,r*.22,Math.PI*1.1,Math.PI*1.6);x.stroke();x.beginPath();x.arc(r*.4,-r*.5,r*.18,Math.PI*1.2,Math.PI*1.7);x.stroke();
 /* slime drip off the bottom */x.fillStyle="#39ff14";x.beginPath();x.ellipse(-r*.2,r*.74+Math.sin((t||0)*3)*r*.05,r*.08,r*.16,0,0,TAU);x.fill();x.restore()}

function skull(x,X,Y,S,t){const r=S*.42;x.save();x.translate(X,Y+Math.sin((t||0)*3)*r*.05);x.shadowColor="rgba(120,255,90,.55)";x.shadowBlur=r*.7;
 const g=x.createRadialGradient(-r*.3,-r*.45,r*.1,0,-r*.1,r*1.2);g.addColorStop(0,"#fffdf2");g.addColorStop(.55,"#e8dfc4");g.addColorStop(1,"#9c8f6e");x.fillStyle=g;
 x.beginPath();x.arc(0,-r*.18,r*.82,Math.PI*.92,Math.PI*2.08);x.lineTo(r*.62,r*.42);x.quadraticCurveTo(r*.55,r*.62,r*.36,r*.66);x.lineTo(r*.34,r*.9);x.lineTo(-r*.34,r*.9);x.lineTo(-r*.36,r*.66);x.quadraticCurveTo(-r*.55,r*.62,-r*.62,r*.42);x.closePath();x.fill();x.shadowBlur=0;
 x.fillStyle="#140c06";for(const s of[-1,1]){x.beginPath();x.ellipse(s*r*.33,-r*.08,r*.24,r*.27,s*.25,0,TAU);x.fill()}
 const gl=.6+.4*Math.sin((t||0)*5);x.fillStyle=`rgba(80,255,60,${gl})`;for(const s of[-1,1]){x.beginPath();x.arc(s*r*.33,-r*.05,r*.08,0,TAU);x.fill()}
 x.fillStyle="#140c06";x.beginPath();x.moveTo(0,r*.18);x.lineTo(-r*.1,r*.4);x.lineTo(r*.1,r*.4);x.closePath();x.fill();
 x.strokeStyle="#4a3d26";x.lineWidth=Math.max(1,r*.05);for(let i=-2;i<=2;i++){x.beginPath();x.moveTo(i*r*.13,r*.58);x.lineTo(i*r*.13,r*.88);x.stroke()}x.beginPath();x.moveTo(-r*.34,r*.72);x.lineTo(r*.34,r*.72);x.stroke();
 x.strokeStyle="rgba(70,55,30,.75)";x.lineWidth=Math.max(1,r*.04);x.beginPath();x.moveTo(r*.15,-r*.95);x.lineTo(r*.25,-r*.7);x.lineTo(r*.12,-r*.55);x.lineTo(r*.22,-r*.42);x.stroke();
 x.fillStyle="rgba(255,255,255,.6)";x.beginPath();x.ellipse(-r*.38,-r*.62,r*.18,r*.07,-.5,0,TAU);x.fill();x.restore()}
function hook(){if(!window.NWArt||NWArt.__brain)return!!window.NWArt;const orig=NWArt.item;NWArt.item=function(c,ch,X,Y,S,t){if(ch==="\u{1F9E0}")return brain(c,X,Y,S,t);if(ch==="\u{1F480}")return skull(c,X,Y,S*1.15,t);return orig.apply(this,arguments)};NWArt.__brain=1;return true}
if(!hook())document.addEventListener("DOMContentLoaded",hook);
})();
