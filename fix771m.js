/* fix771m (Ki 9:16 PM Oct 19 voice note, while playing): NIGHTMARE MAZE + SLIMEBALL HOP.
 Maze: the real EA MONSTER logo sits on the back of every board (under the walls, floor only); the floor pickup changes every level
 (bullets, cash stacks, gold chains, ice, double cups, slime drops, then repeat); the people he eats are drawn with the same detail as the police
 (shoes, jeans with seams, shaded clothes, hands, face with eyes/brows/nose/mouth, real hair, outline), a different person each level.
 Hop: the hero switches every level: the real Gumbo-cover snake, the real EA Monster (cut from the cover), Chucky (the site's own cut-out), repeat.
 Board background redone: river with depth and city-light reflections, asphalt lanes with curbs, concrete sidewalks with a neon edge.
 Everything static is drawn once into the engines' cached canvases; nothing new runs per frame except one cheap level check. */
(function(){
if(window.NW771)return;
const LD=s=>{const i=new Image();i.decoding='async';i.src=s;return i},ok=i=>i&&i.complete&&i.naturalWidth>0;
const IM={logo:LD('img/m771-ealogo.webp?v=1'),cover:LD('img/cover-ea-monster.webp?v=1'),eam:LD('img/ea-mon-pop.webp?v=1'),snake:LD('img/hop771-snake.webp?v=1'),chucky:LD('img/nudy-run.webp?v=1')/* c2047 (Ki 7:38 PM Oct 20: "All same chucky the nudy one"): the same Chucky cut-out as Zone 6 Lick / Runner, scale only, face untouched */};
let klT=0,klV=1;function kl(){const n=performance.now();if(n-klT<120)return klV;klT=n;try{const s=Classics.state();klV=Math.max(1,(s&&(s.kitLevel||s.lvl))||1)}catch(e){klV=1}return klV}
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function lg(x,x0,y0,x1,y1,st){const g=x.createLinearGradient(x0,y0,x1,y1);st.forEach((c,i)=>g.addColorStop(i/(st.length-1),c));return g}

/* ================= NIGHTMARE MAZE ================= */
/* the EA MONSTER logo on the back: called from mzBuild (nudy-classics.js) after the floor, before the walls, so it only shows through the corridors */
function mzBack(x,W,H,o){/* m785 (Ki 10:48 PM: "it should be a picture of the EA Monster album for the monster maze"): the real EA MONSTER album cover fills the whole board, under the walls */
 const im=ok(IM.cover)?IM.cover:(ok(IM.logo)?IM.logo:null);if(!im)return;const bw=o.tw*o.MW,bh=o.th*o.MH,iw=im.naturalWidth,ih=im.naturalHeight;
 if(im===IM.cover){const k=Math.max(bw/iw,bh/ih),w=iw*k,h=ih*k;x.save();x.beginPath();x.rect(o.ox,o.oy,bw,bh);x.clip();x.globalAlpha=.95;x.drawImage(im,o.ox+(bw-w)/2,o.oy+(bh-h)/2,w,h);x.globalAlpha=1;x.fillStyle='rgba(0,0,0,.22)';x.fillRect(o.ox,o.oy,bw,bh);x.restore();return}
 const k=Math.min(bw*.96/iw,bh*.52/ih),w=iw*k,h=ih*k;x.save();x.globalAlpha=.9;x.drawImage(im,o.ox+(bw-w)/2,o.oy+(bh-h)/2,w,h);x.restore()}

/* and a lighter pass of the same logo over the whole board (walls included) so the EA MONSTER lettering reads; pre-scaled once, one blit per frame */
let lgC=null,lgK='';function mzLogoOver(x,W,H,o){if(!(ok(IM.cover)||ok(IM.logo))||!o||!o.tw)return;const k=[W,H,o.ox,o.oy,o.tw,o.th,ok(IM.cover)].join('|');if(k!==lgK){lgK=k;const d=Math.min(2,window.devicePixelRatio||1);lgC=document.createElement('canvas');lgC.width=Math.ceil(W*d);lgC.height=Math.ceil(H*d);const c=lgC.getContext('2d');c.scale(d,d);mzBack(c,W,H,Object.assign({},o,{MW:o.MW||19,MH:o.MH||21}))}
 x.save();x.globalAlpha=ok(IM.cover)?.5:.34;x.drawImage(lgC,0,0,W,H);x.restore()}
/* floor pickups, one per level */
function itCash(x,s){const u=s/10;x.save();x.rotate(-.25);x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=u;for(let i=2;i>=0;i--){x.fillStyle=lg(x,0,-u*1.6,0,u*1.6,['#9be38a','#3c9a3a','#1d5a1e']);rr(x,-u*3.4+i*u*.25,-u*1.5-i*u*.55,u*6.8,u*3,u*.35);x.fill();x.shadowBlur=0;x.strokeStyle='rgba(10,40,10,.8)';x.lineWidth=u*.3;x.stroke()}
 x.fillStyle='rgba(230,255,220,.55)';x.beginPath();x.ellipse(-u*.5,-u*2.6,u*1,u*.75,0,0,6.283);x.fill();x.fillStyle='#f3e7c0';x.fillRect(-u*.9,-u*2.95,u*1.4,u*2.9);x.fillStyle='#b8902e';x.fillRect(-u*.9,-u*2.95,u*.25,u*2.9);x.restore()}
function itChain(x,s){const u=s/10;x.save();x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=u;x.lineWidth=u*.95;for(let i=0;i<5;i++){const a=-2.6+i*.55,cx=Math.cos(a)*u*2.6,cy=Math.sin(a)*u*2.6+u*1.6;x.strokeStyle=lg(x,cx-u,cy-u,cx+u,cy+u,['#fff3b0','#e1aa2a','#7a4e06']);x.beginPath();x.ellipse(cx,cy,u*1.05,u*.62,a+1.57*(i%2),0,6.283);x.stroke()}
 x.shadowBlur=0;x.fillStyle=lg(x,0,-u*3.6,0,-u*.8,['#ffffff','#bdf3ff','#4fb8e0']);x.beginPath();x.moveTo(0,-u*3.7);x.lineTo(u*1.3,-u*2.4);x.lineTo(0,-u*.6);x.lineTo(-u*1.3,-u*2.4);x.closePath();x.fill();x.strokeStyle='#2b6f8a';x.lineWidth=u*.25;x.stroke();x.fillStyle='rgba(255,255,255,.9)';x.fillRect(-u*.5,-u*3,u*.4,u*.4);x.restore()}
function itIce(x,s){const u=s/10;x.save();x.shadowColor='#bff4ff';x.shadowBlur=u*1.6;x.fillStyle=lg(x,-u*3,-u*2,u*3,u*3,['#ffffff','#a8ecff','#2f9fd0','#0e5a80']);x.beginPath();x.moveTo(-u*3,-u*1);x.lineTo(-u*1.6,-u*2.6);x.lineTo(u*1.6,-u*2.6);x.lineTo(u*3,-u*1);x.lineTo(0,u*3.2);x.closePath();x.fill();x.shadowBlur=0;
 x.strokeStyle='rgba(10,60,90,.85)';x.lineWidth=u*.3;x.stroke();x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=u*.22;x.beginPath();x.moveTo(-u*3,-u*1);x.lineTo(u*3,-u*1);x.moveTo(-u*1.6,-u*2.6);x.lineTo(-u*.8,-u*1);x.lineTo(0,u*3.2);x.moveTo(u*1.6,-u*2.6);x.lineTo(u*.8,-u*1);x.lineTo(0,u*3.2);x.stroke();x.fillStyle='#fff';x.fillRect(-u*1.4,-u*2.2,u*.5,u*.5);x.restore()}
function itCup(x,s){const u=s/10;x.save();x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=u;for(const [dx,dy] of [[u*.45,u*.5],[0,0]]){x.fillStyle=lg(x,-u*2,0,u*2,0,['#cfd3da','#ffffff','#e9ecf0','#a9aeb8']);x.beginPath();x.moveTo(-u*2.3+dx,-u*3.4+dy);x.lineTo(u*2.3+dx,-u*3.4+dy);x.lineTo(u*1.6+dx,u*3.4+dy);x.lineTo(-u*1.6+dx,u*3.4+dy);x.closePath();x.fill();x.shadowBlur=0;x.strokeStyle='rgba(60,60,70,.7)';x.lineWidth=u*.25;x.stroke()}
 x.fillStyle='#ffffff';x.beginPath();x.ellipse(0,-u*3.4,u*2.35,u*.55,0,0,6.283);x.fill();x.strokeStyle='#8a8f99';x.lineWidth=u*.25;x.stroke();x.fillStyle='#dfe2e8';x.beginPath();x.ellipse(0,-u*3.4,u*1.8,u*.32,0,0,6.283);x.fill();x.fillStyle='rgba(120,130,150,.35)';x.fillRect(u*.7,-u*2.8,u*.5,u*5.6);x.restore()}
function itSlime(x,s){const u=s/10;x.save();x.shadowColor='#39ff14';x.shadowBlur=u*1.4;x.fillStyle=lg(x,-u*2,-u*3,u*2,u*3,['#d8ffb0','#4fe02a','#0f8a1c','#044012']);x.beginPath();x.moveTo(0,-u*3.8);x.bezierCurveTo(u*.6,-u*2.2,u*2.8,-u*.4,u*2.8,u*1.2);x.arc(0,u*1.2,u*2.8,0,Math.PI);x.bezierCurveTo(-u*2.8,-u*.4,-u*.6,-u*2.2,0,-u*3.8);x.fill();x.shadowBlur=0;
 x.strokeStyle='rgba(2,40,8,.85)';x.lineWidth=u*.3;x.stroke();x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.ellipse(-u*1,u*.4,u*.5,u*.9,-.4,0,6.283);x.fill();x.restore()}
const ITEMS=[null,itCash,itChain,itIce,itCup,itSlime],ITN=['BULLETS','CASH STACKS','GOLD CHAINS','ICE','DOUBLE CUPS','SLIME DROPS'];

/* the people he eats: same build as the police (cop2), civilians in Zone 6 fits */
const PPL=[
 {sk:['#c98a5a','#8a5530'],top:['#e8333b','#a8141c','#5e070c'],hood:1,leg:['#3e6aa8','#24467a','#132a4f'],shoe:'#f4f4f4',hair:'fade',hc:'#1a0f08',acc:'chain'},
 {sk:['#a8693e','#6e3f1f'],top:['#ff7ac8','#d43c93','#7d1652'],leg:['#2b2f3a','#1a1d25','#0c0d12'],shoe:'#ffffff',hair:'braids',hc:'#120a06',acc:'hoops'},
 {sk:['#7a4a2a','#4a2a14'],top:['#ffffff','#e6e6ea','#a9abb4'],leg:['#1c1c22','#111115','#050507'],shoe:'#d71920',hair:'dreads',hc:'#1d120a',acc:'chain'},
 {sk:['#d9a273','#9c6a42'],top:['#ffd23a','#e0a312','#8a5e04'],leg:['#4a2a6a','#321a4a','#1a0c2a'],shoe:'#f4f4f4',hair:'bun',hc:'#2a1608',acc:'hoops'},
 {sk:['#8f5a34','#5a3418'],top:['#2fa84f','#1a7a35','#0b431c'],leg:['#2fa84f','#1a7a35','#0b431c'],shoe:'#111111',hair:'bucket',hc:'#e9e2d0',acc:'none'},
 {sk:['#b9784a','#7a4a26'],top:['#7d4dff','#5530c9','#2a1370'],puff:1,leg:['#3a3d46','#25272e','#121317'],shoe:'#f4f4f4',hair:'beanie',hc:'#111',acc:'chain'}];
function person(x,s,v){const P=PPL[v%PPL.length],r=s*.465,t=0,ol='rgba(8,4,2,.75)',lw=Math.max(.8,r*.05);x.save();x.translate(0,r*.06);x.lineJoin='round';
 /* gold halo so it still reads as the power pickup */const hg=x.createRadialGradient(0,r*.95,1,0,r*.95,r*.85);hg.addColorStop(0,'rgba(255,207,58,.65)');hg.addColorStop(1,'rgba(255,207,58,0)');x.fillStyle=hg;x.beginPath();x.ellipse(0,r*.95,r*.85,r*.26,0,0,6.283);x.fill();
 x.fillStyle='rgba(0,0,0,.45)';x.beginPath();x.ellipse(0,r*.98,r*.55,r*.12,0,0,6.283);x.fill();
 /* shoes */for(const sx of[-1,1]){x.fillStyle=P.shoe;x.beginPath();x.ellipse(sx*r*.2,r*.9,r*.18,r*.09,0,0,6.283);x.fill();x.strokeStyle=ol;x.lineWidth=lw;x.stroke();x.fillStyle='rgba(0,0,0,.35)';x.fillRect(sx*r*.2-r*.17,r*.92,r*.34,r*.03)}
 /* legs */for(const sx of[-1,1]){x.fillStyle=lg(x,sx*r*.34,0,sx*r*.06,0,[P.leg[2],P.leg[0],P.leg[1]]);x.beginPath();x.moveTo(sx*r*.05,r*.42);x.lineTo(sx*r*.34,r*.42);x.lineTo(sx*r*.31,r*.86);x.lineTo(sx*r*.09,r*.86);x.closePath();x.fill();x.strokeStyle=ol;x.lineWidth=lw;x.stroke();x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=Math.max(.5,r*.025);x.beginPath();x.moveTo(sx*r*.2,r*.46);x.lineTo(sx*r*.2,r*.84);x.stroke()}
 /* torso */x.fillStyle=lg(x,-r*.5,0,r*.5,0,[P.top[0],P.top[1],P.top[2]]);rr(x,-r*.46,-r*.14,r*.92,r*.62,r*.18);x.fill();x.strokeStyle=ol;x.lineWidth=lw;x.stroke();
 if(P.puff){x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=Math.max(.6,r*.04);for(let i=1;i<4;i++){x.beginPath();x.moveTo(-r*.44,-r*.14+i*r*.15);x.quadraticCurveTo(0,-r*.1+i*r*.15,r*.44,-r*.14+i*r*.15);x.stroke()}x.fillStyle='rgba(255,255,255,.25)';x.fillRect(-r*.02,-r*.12,r*.04,r*.58)}
 if(P.hood){x.fillStyle=P.top[1];x.beginPath();x.ellipse(0,-r*.13,r*.3,r*.1,0,0,6.283);x.fill();x.strokeStyle='#f4f4f4';x.lineWidth=Math.max(.6,r*.03);x.beginPath();x.moveTo(-r*.08,-r*.08);x.lineTo(-r*.09,r*.14);x.moveTo(r*.08,-r*.08);x.lineTo(r*.09,r*.14);x.stroke();x.fillStyle='rgba(0,0,0,.22)';rr(x,-r*.24,r*.2,r*.48,r*.18,r*.06);x.fill()}
 if(P.hair==='bucket'){x.fillStyle='#f4f4f4';x.fillRect(-r*.04,-r*.12,r*.03,r*.6);x.fillRect(r*.36,-r*.1,r*.03,r*.56);x.fillRect(-r*.4,-r*.1,r*.03,r*.56)}
 x.fillStyle='rgba(255,255,255,.16)';x.beginPath();x.ellipse(-r*.26,r*.05,r*.1,r*.2,0,0,6.283);x.fill();
 /* arms + hands */for(const sx of[-1,1]){x.save();x.translate(sx*r*.46,0);x.rotate(sx*-.22);x.fillStyle=P.top[sx<0?0:1];rr(x,-r*.09,-r*.06,r*.18,r*.46,r*.08);x.fill();x.strokeStyle=ol;x.lineWidth=lw;x.stroke();x.fillStyle=P.sk[0];x.beginPath();x.arc(0,r*.45,r*.085,0,6.283);x.fill();x.strokeStyle=ol;x.stroke();x.restore()}
 /* neck + accessory */const hy=-r*.5;x.fillStyle=P.sk[1];x.fillRect(-r*.1,hy+r*.26,r*.2,r*.14);
 if(P.acc==='chain'){x.strokeStyle='#f2c14e';x.lineWidth=Math.max(.8,r*.05);x.beginPath();x.arc(0,-r*.16,r*.2,.35,Math.PI-.35);x.stroke();x.fillStyle='#ffe58a';x.beginPath();x.arc(0,r*.06,r*.06,0,6.283);x.fill()}
 /* hair behind head */if(P.hair==='braids'){x.fillStyle=P.hc;for(const sx of[-1,1])for(let i=0;i<3;i++){rr(x,sx*(r*.22+i*r*.06)-r*.035,hy-r*.05,r*.07,r*.62,r*.035);x.fill()}}
 if(P.hair==='dreads'){x.fillStyle=P.hc;for(let i=-3;i<=3;i++){if(Math.abs(i)<2)continue;rr(x,i*r*.09-r*.04,hy-r*.12,r*.08,r*.5,r*.04);x.fill()}}
 /* head */let g=x.createRadialGradient(-r*.1,hy-r*.06,r*.04,0,hy,r*.36);g.addColorStop(0,P.sk[0]);g.addColorStop(1,P.sk[1]);x.fillStyle=g;x.beginPath();x.ellipse(0,hy,r*.3,r*.33,0,0,6.283);x.fill();x.strokeStyle=ol;x.lineWidth=lw;x.stroke();
 x.fillStyle=P.sk[1];x.beginPath();x.ellipse(-r*.3,hy+r*.02,r*.06,r*.09,0,0,6.283);x.ellipse(r*.3,hy+r*.02,r*.06,r*.09,0,0,6.283);x.fill();
 if(P.acc==='hoops'){x.strokeStyle='#f2c14e';x.lineWidth=Math.max(.7,r*.035);for(const sx of[-1,1]){x.beginPath();x.arc(sx*r*.32,hy+r*.2,r*.05,0,6.283);x.stroke()}}
 /* face */for(const sx of[-1,1]){x.fillStyle='#fff';x.beginPath();x.ellipse(sx*r*.12,hy-r*.02,r*.075,r*.06,0,0,6.283);x.fill();x.fillStyle='#1b0f08';x.beginPath();x.arc(sx*r*.12,hy-r*.01,r*.038,0,6.283);x.fill();x.fillStyle='#fff';x.fillRect(sx*r*.12-r*.02,hy-r*.04,r*.018,r*.018)}
 x.strokeStyle='#1a0d06';x.lineWidth=Math.max(.8,r*.045);x.lineCap='round';x.beginPath();x.moveTo(-r*.2,hy-r*.12);x.quadraticCurveTo(-r*.12,hy-r*.16,-r*.05,hy-r*.11);x.moveTo(r*.2,hy-r*.12);x.quadraticCurveTo(r*.12,hy-r*.16,r*.05,hy-r*.11);x.stroke();
 x.fillStyle='rgba(0,0,0,.2)';x.beginPath();x.moveTo(0,hy);x.lineTo(r*.05,hy+r*.1);x.lineTo(-r*.03,hy+r*.11);x.fill();
 /* scared open mouth: he is about to be eaten */x.fillStyle='#3a1010';x.beginPath();x.ellipse(0,hy+r*.19,r*.075,r*.06,0,0,6.283);x.fill();x.fillStyle='#fff';x.fillRect(-r*.05,hy+r*.14,r*.1,r*.025);
 /* hair on top */x.fillStyle=P.hc;
 if(P.hair==='fade'||P.hair==='dreads'||P.hair==='braids'){x.beginPath();x.ellipse(0,hy-r*.2,r*.3,r*.16,0,Math.PI,0);x.lineTo(r*.3,hy-r*.12);x.quadraticCurveTo(0,hy-r*.22,-r*.3,hy-r*.12);x.closePath();x.fill();if(P.hair==='fade'){x.fillStyle='rgba(26,15,8,.45)';x.fillRect(-r*.31,hy-r*.14,r*.06,r*.14);x.fillRect(r*.25,hy-r*.14,r*.06,r*.14)}
  if(P.hair==='braids'){x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=Math.max(.5,r*.02);for(let i=-2;i<=2;i++){x.beginPath();x.moveTo(i*r*.08,hy-r*.34);x.lineTo(i*r*.1,hy-r*.16);x.stroke()}}}
 else if(P.hair==='bun'){x.beginPath();x.ellipse(0,hy-r*.2,r*.31,r*.17,0,Math.PI,0);x.lineTo(r*.31,hy-r*.1);x.quadraticCurveTo(0,hy-r*.2,-r*.31,hy-r*.1);x.closePath();x.fill();x.beginPath();x.arc(0,hy-r*.44,r*.15,0,6.283);x.fill();x.fillStyle='rgba(255,255,255,.18)';x.beginPath();x.arc(-r*.05,hy-r*.49,r*.05,0,6.283);x.fill()}
 else if(P.hair==='bucket'){x.fillStyle=lg(x,0,hy-r*.5,0,hy-r*.12,['#fffaf0','#d8d0bc']);x.beginPath();x.moveTo(-r*.24,hy-r*.18);x.quadraticCurveTo(-r*.24,hy-r*.48,0,hy-r*.48);x.quadraticCurveTo(r*.24,hy-r*.48,r*.24,hy-r*.18);x.closePath();x.fill();x.strokeStyle=ol;x.lineWidth=lw;x.stroke();x.fillStyle='#cfc6ae';x.beginPath();x.ellipse(0,hy-r*.17,r*.42,r*.09,0,0,6.283);x.fill();x.stroke()}
 else if(P.hair==='beanie'){x.fillStyle=lg(x,0,hy-r*.55,0,hy-r*.12,['#3a3a3a','#111']);x.beginPath();x.ellipse(0,hy-r*.2,r*.32,r*.3,0,Math.PI,0);x.closePath();x.fill();x.fillStyle='#e8333b';x.fillRect(-r*.33,hy-r*.24,r*.66,r*.1);x.strokeStyle=ol;x.lineWidth=lw;x.beginPath();x.ellipse(0,hy-r*.2,r*.32,r*.3,0,Math.PI,0);x.stroke()}
 x.restore()}

let mzPel=null,mzPow=null,mzIdx=-1,mzPv=-1,mzOrigPel=null;
function redraw(c,fn){if(!c)return;const x=c.x;x.save();x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,x.canvas.width,x.canvas.height);x.restore();try{fn(x,c.s)}catch(e){}}
function pelFn(x,s){const i=(kl()-1)%ITEMS.length;(ITEMS[i]||mzOrigPel)(x,s)}
function powFn(x,s){person(x,s,(kl()-1)%PPL.length)}
/* m785 (Ki 10:48 PM: "I don't want the same person in every column"): the engine blits one power sprite at all 4 spots, so each spot now gets its own person
   (4 different people, and the set rotates every level). The board's context swaps the sprite for that spot's own copy at draw time. */
let pvK='',pvC=[];function powVariants(){if(!mzPow)return null;const sc=mzPow.x.canvas,L=kl(),k=[sc.width,sc.height,mzPow.s,L].join('|');if(k===pvK)return pvC;pvK=k;pvC=[];const T=mzPow.x.getTransform();
 for(let i=0;i<4;i++){const c=document.createElement('canvas');c.width=sc.width;c.height=sc.height;const x=c.getContext('2d');x.setTransform(T);try{person(x,mzPow.s,(L-1+i)%PPL.length)}catch(e){}pvC.push(c)}return pvC}
function hookPow(x,W,H){if(x._785)return;x._785=1;const od=x.drawImage;x.drawImage=function(im){if(mzPow&&im===mzPow.x.canvas&&arguments.length===5){const v=powVariants(),cx=arguments[1]+arguments[3]/2,cy=arguments[2]+arguments[4]/2,cw=this.canvas.clientWidth||W,ch=this.canvas.clientHeight||H;
  if(v){const i=(cx>cw/2?1:0)+(cy>ch/2?2:0);return od.call(this,v[i],arguments[1],arguments[2],arguments[3],arguments[4])}}return od.apply(this,arguments)}}
function patchMaze(cfg){if(cfg._771)return;cfg._771=1;mzOrigPel=cfg.pellet||function(){};
 cfg.pellet=function(x,s){mzPel={x,s};mzIdx=(kl()-1)%ITEMS.length;pelFn(x,s)};
 cfg.power=function(x,s){mzPow={x,s};mzPv=(kl()-1)%PPL.length;powFn(x,s)};
 const ob=cfg.bgDraw;cfg.bgDraw=function(x,W,H,t,o){try{hookPow(x,W,H)}catch(e){}ob&&ob.apply(this,arguments);try{mzLogoOver(x,W,H,o)}catch(e){}const L=kl(),i=(L-1)%ITEMS.length,p=(L-1)%PPL.length;
  if(mzPel&&i!==mzIdx){mzIdx=i;redraw(mzPel,pelFn)}if(mzPow&&p!==mzPv){mzPv=p;redraw(mzPow,powFn)}
  if(o&&o.state==='ready'){/* name the pickup for this level under the place name */x.save();x.font=`${Math.round(o.ts*.42)}px Anton,Impact,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillStyle='#ffcf3a';x.shadowColor='#000';x.shadowBlur=6;x.fillText('GRAB THE '+ITN[i],o.ox+o.tw*9.5,o.oy+o.th*12.7);x.restore()}};
 if(cfg.how&&cfg.how[4])cfg.how[4]=["","Sometimes a power-up drops on the floor (a slime splat, a speed drip or a 4L shield). Pick it up: for 6 seconds the police run scared and you can catch them and send them back to the station."];if(cfg.how&&cfg.how[0])cfg.how[0]=["","You\u2019re the EA Monster in the red bandana. Clear every pickup on the floor to clear the zone, and it changes every level: bullets, cash stacks, gold chains, ice, double cups, slime drops. Every level is a new place too."];
}

/* ================= SLIMEBALL HOP ================= */
/* the snake gets a dark outline + soft green rim baked once, so the real cut-out reads at hop size */
let snO=null;function snakeOut(){if(snO)return snO;const im=IM.snake;if(!ok(im))return null;const p=6,w=im.naturalWidth,h=im.naturalHeight,c=document.createElement('canvas');c.width=w+p*2;c.height=h+p*2;const x=c.getContext('2d');
 const s=document.createElement('canvas');s.width=c.width;s.height=c.height;const sx=s.getContext('2d');sx.drawImage(im,p,p);sx.globalCompositeOperation='source-in';sx.fillStyle='#021a06';sx.fillRect(0,0,s.width,s.height);
 x.shadowColor='rgba(57,255,20,.75)';x.shadowBlur=5;for(const [dx,dy] of [[-3,0],[3,0],[0,-3],[0,3],[-2,-2],[2,2],[-2,2],[2,-2]])x.drawImage(s,dx,dy);x.shadowBlur=0;x.drawImage(im,p,p);return snO=c}
const HEROES=[{im:'chucky',n:'CHUCKY'}];/* a787 Ki 10:53 PM Oct 19: Slimeball Hop is the Slimeball-cover Chucky (the long one with the gun) every level, no monster */
function patchHop(cfg){if(cfg._771)return;cfg._771=1;const oh=cfg.heroDraw;
 cfg.heroDraw=function(e,l,hop,t){const H=HEROES[(kl()-1)%HEROES.length],im=H.im==='snake'?snakeOut():IM[H.im];if(!im||(!im.getContext&&!ok(im)))return oh&&oh.apply(this,arguments);
  e.save();const m=e.getTransform(),ang=Math.atan2(m.b,m.a);e.rotate(-ang);const left=Math.abs(ang)>2.3;const air=hop>0&&hop<1?Math.sin((1-hop)*Math.PI):0,lift=air*l*.16;
  const ar=(im.naturalWidth||im.width)/(im.naturalHeight||im.height);let w,h;if(H.im==='snake'){w=l*2.3;h=w/ar}else if(H.im==='eam'){h=l*1.4;w=h*ar}else{h=l*1.85;w=h*ar}
  const fy=l*.42;e.fillStyle='rgba(0,0,0,'+(.45-air*.2)+')';e.beginPath();e.ellipse(0,fy,w*.36*(1-air*.3),l*.11*(1-air*.3),0,0,6.283);e.fill();
  e.translate(0,-lift);if(left)e.scale(-1,1);e.shadowColor='rgba(0,0,0,.55)';e.shadowBlur=l*.12;e.shadowOffsetY=l*.05;
  if(H.im==='snake'){const wob=Math.sin((t||0)*6)*.04;e.rotate(wob);e.drawImage(im,-w/2,fy-h*1.05,w,h)}else{const sq=1+Math.sin((t||0)*7)*.02;e.drawImage(im,-w/2,fy-h*sq,w,h*sq)}
  e.restore()};
 const ob=cfg.bgExtra;cfg.bgExtra=function(x,w,ts,COLS){try{hopBoard(x,w,ts,cfg)}catch(e){}ob&&ob.apply(this,arguments)};

 if(cfg.how&&cfg.how[0])cfg.how[0]=["","Hop across Zone 6 from Moreland & Glenwood: traffic, the police on Flat Shoals, I-20 and the MARTA train. You play Chucky, the same one as Zone 6 Lick and Zone 6 Runner."];
}
/* the board, drawn once into the engine's cached canvas, under the existing Atlanta extras */
function hopBoard(x,w,ts,cfg){let seed=771;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 /* river (rows 1-5): depth, current, city-light reflections */
 x.fillStyle=lg(x,0,ts,0,ts*6,['#031612','#05271c','#073424','#0a4630']);x.fillRect(0,ts,w,ts*5);
 x.save();x.globalCompositeOperation='lighter';const refl=['rgba(255,190,90,','rgba(255,70,120,','rgba(80,170,255,','rgba(57,255,20,'];for(let i=0;i<14;i++){const rx=rnd()*w,rw=ts*(.08+rnd()*.14),c=refl[i%4];const g=x.createLinearGradient(0,ts,0,ts*6);g.addColorStop(0,c+'.22)');g.addColorStop(1,c+'0)');x.fillStyle=g;for(let k=0;k<9;k++){const yy=ts+k*ts*.55+rnd()*ts*.2;x.fillRect(rx+(rnd()-.5)*ts*.15,yy,rw*(1-k*.07),ts*.12)}}x.restore();
 x.strokeStyle='rgba(190,255,220,.09)';x.lineWidth=Math.max(1,ts*.04);for(let i=0;i<60;i++){const cx=rnd()*w,cy=ts*(1.1+rnd()*4.8),l=ts*(.25+rnd()*.5);x.beginPath();x.moveTo(cx-l/2,cy);x.quadraticCurveTo(cx,cy-ts*.07,cx+l/2,cy);x.stroke()}
 x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,ts,w,ts*.12);x.fillRect(0,ts*5.88,w,ts*.12);
 /* sidewalks (row 6 median, row 12 start): concrete slabs, curb, neon edge */
 for(const [row,txt,fs,al] of [[6,cfg.medianText,.48,.6],[12,cfg.sideText,.4,.45]]){const Y=row*ts;x.fillStyle=lg(x,0,Y,0,Y+ts,['#3a3340','#2a2430','#1d1824']);x.fillRect(0,Y,w,ts);
  x.strokeStyle='rgba(0,0,0,.45)';x.lineWidth=Math.max(1,ts*.04);for(let xx=0;xx<w;xx+=ts*.9){x.beginPath();x.moveTo(xx,Y+ts*.12);x.lineTo(xx,Y+ts*.88);x.stroke()}
  x.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<40;i++)x.fillRect(rnd()*w,Y+ts*(.15+rnd()*.7),ts*.05,ts*.05);
  x.fillStyle='#8c8496';x.fillRect(0,Y+(row===6?ts*.9:0),w,ts*.1);x.fillStyle='rgba(176,107,255,.55)';x.fillRect(0,Y+(row===6?0:ts*.94),w,ts*.06);
  if(txt){x.fillStyle='rgba(255,255,255,'+al+')';x.font=`${Math.round(ts*fs)}px ${cfg.font}`;x.textAlign='center';x.textBaseline='middle';x.fillText(txt,w/2,Y+ts*.52)}}
 /* asphalt lanes (rows 7-11; row 9 is the MARTA track the Atlanta layer draws) */
 for(const row of [7,8,10,11]){const Y=row*ts;x.fillStyle=lg(x,0,Y,0,Y+ts,['#1b1b20','#141418','#0f0f12']);x.fillRect(0,Y,w,ts);x.fillStyle='rgba(255,255,255,.035)';for(let i=0;i<70;i++)x.fillRect(rnd()*w,Y+rnd()*ts,ts*.04,ts*.04);x.fillStyle='rgba(0,0,0,.25)';for(let i=0;i<4;i++){x.beginPath();x.ellipse(rnd()*w,Y+ts*(.3+rnd()*.4),ts*(.3+rnd()*.5),ts*.12,0,0,6.283);x.fill()}
  x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,Y+ts*.28,w,ts*.06);x.fillRect(0,Y+ts*.68,w,ts*.06)}
 x.setLineDash([ts*.5,ts*.4]);x.lineWidth=Math.max(1.5,ts*.06);x.strokeStyle='rgba(255,255,255,.55)';for(const yy of [8,11]){x.beginPath();x.moveTo(0,yy*ts);x.lineTo(w,yy*ts);x.stroke()}x.setLineDash([]);
 x.fillStyle='#e8b923';x.fillRect(0,ts*10-ts*.05,w,ts*.04);x.fillRect(0,ts*10+ts*.02,w,ts*.04);
 x.fillStyle='rgba(255,255,255,.7)';x.fillRect(0,ts*7,w,ts*.04);x.fillRect(0,ts*12-ts*.04,w,ts*.04)}

const op=Classics&&Classics.open;if(!op)return;
Classics.open=function(k,cfg){try{if(cfg&&k==='maze'&&cfg.title==='Nightmare Maze')patchMaze(cfg);else if(cfg&&k==='hop'&&cfg.title==='Slimeball Hop')patchHop(cfg)}catch(e){}return op.apply(this,arguments)};
window.NW771={mzBack,person,ITEMS};
})();
