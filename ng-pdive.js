/* NUDY WORLD era game: PARADISE DIVE, round 4 full re-art (Oct 19 2026, Ki 4:15 AM: "Better much much better").
Chucky (the real runner cut-out, img/nudy-run.webp, scale + diving pose only, face untouched under a clear glass dive helmet with a gold collar)
dives through the real Paradise world: the cover's own horizon, temple and mansion cut from img/cover-paradise.webp + img/logo-paradise.webp,
the cover's jungle as reef clumps, the real PDE pendant (img/sl2-pde.webp) as the chain pickup. Everything else is detailed canvas drawing.
10 named depths (+ haunted L11 GHOST SHIP while window.NWHAL is on), each with a mid-level switch-up; bosses at 5 (THE GIANT OCTOPUS) and 10 (THE KRAKEN)
with HP bars: grab the glowing SLIME PEARLS to fire slime torpedoes. state().bossHP lets the level kit hold the level until the boss breaks.
Hold anywhere (or stick up) to swim up, let go to sink. 3 air tanks a run. No guns, no gore. Websites by Ki. */
(()=>{const C=window.NGC;if(!C)return;const{TAU,R,UI,SP,glow,tone,txtC,rr,vgn,diamond,base,img}=C;
const ok=i=>i&&i.complete&&i.naturalWidth>0;
/* Ki 6:33 PM Oct 19: real-photo cut-outs (Wikimedia Commons): yellow tang (Luc Viatour, CC BY-SA 3.0), Caribbean reef shark (CC BY 2.0) + sand tiger shark (CC BY-SA 4.0), American eel (public domain), Glock 17 pistol lying flat (CC BY 2.0), cannabis bud (public domain), the real $100 cash stack */
const A={tang:'img/r4/pd-tang.webp',sh1:'img/r4/pd-shark1.webp',sh2:'img/r4/pd-shark2.webp',eelp:'img/r4/pd-eel.webp',gun:'img/r4/pd-gun.webp',weed:'img/up2/weed.webp?v=1',cash:'img/r4/cash-stack.webp',run:'img/nudy-run.webp?v=1',hz:'img/pd-horizon.webp',man:'img/pd-mansion.webp',tem:'img/pd-temple.webp',c1:'img/pd-clump1.webp',c2:'img/pd-clump2.webp',ttl:'img/pd-title.webp',pde:'img/pdew/t-neck-pde-v5-g.webp?v=1'};
const I={};for(const k in A)I[k]=img(A[k]);
const DPR=()=>Math.min(2,window.devicePixelRatio||1);
function cv(w,h){const d=DPR(),c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w*d));c.height=Math.max(1,Math.ceil(h*d));const x=c.getContext('2d');x.scale(d,d);return[c,x]}
const hex=h=>{h=h.replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');const n=parseInt(h,16);return[n>>16&255,n>>8&255,n&255]};
const mixA=(a,b,k)=>{const A=hex(a),B=hex(b);return A.map((v,i)=>Math.round(v+(B[i]-v)*k))};
const mix=(a,b,k)=>'#'+mixA(a,b,k).map(v=>v.toString(16).padStart(2,'0')).join('');
const rgba=(h,a)=>{const c=hex(h);return`rgba(${c[0]},${c[1]},${c[2]},${a})`};

/* the 10 depths + the haunted bonus. mix = hazard weights before the switch-up, mix2 after it */
const LV=[null,
 {n:'SHALLOW REEF',top:'#7fe9dc',mid:'#17a9ab',bot:'#075a62',sand:'#ead39a',surf:1,ray:.3,far:'reef',coral:['#ff6f61','#ffb347','#ff8fc8','#8fe8ff'],fish:['#ffd34d','#ff8a3d'],mix:{jelly:3},mix2:{jelly:3},sw:'JELLYFISH BLOOM!',chest:1},
 {n:'PARADISE LAGOON',top:'#8ff3cc',mid:'#1eb59c',bot:'#0a5a52',sand:'#f2dda8',surf:1,ray:.32,far:'temple',coral:['#ff9a8a','#ffd36b','#c4ff7a','#ff6fb0'],fish:['#7fd8ff','#fff17a'],mix:{jelly:2,shark:1},mix2:{shark:3,jelly:1},sw:'SHARKS IN THE LAGOON!',car:1},
 {n:'CORAL GARDENS',top:'#5fd8ec',mid:'#1486aa',bot:'#083050',sand:'#dcc38c',surf:1,ray:.26,far:'reef',coral:['#ff4f8b','#ffb347','#b07bff','#ff6f61','#ffe36b'],fish:['#ff7a2f','#ffffff'],mix:{jelly:2,eel:2},mix2:{eel:4,shark:1},sw:'EELS IN THE CORAL!',chest:1},
 {n:'SHIPWRECK ALLEY',top:'#36aabb',mid:'#0e6676',bot:'#05242d',sand:'#bba97b',ray:.18,far:'wreck',coral:['#d86a4a','#e0b04a','#9fd8c8'],fish:['#c8e8ff'],mix:{anchor:2,jelly:1,shark:1},mix2:{mine:3,anchor:2},sw:'MINEFIELD!',car:1,chest:1},
 {n:"OCTO'S DEN",boss:1,top:'#2f86a6',mid:'#0d4b68',bot:'#041a27',sand:'#9c8b6b',ray:.14,far:'reef',coral:['#c84a6a','#ff8a5a','#ffd36b'],fish:['#9fe9ff'],mix:{jelly:1},mix2:{jelly:2},sw:'THE OCTOPUS IS MAD!'},
 {n:'SUNKEN MANSION',top:'#2f8f9a',mid:'#0e5260',bot:'#041d25',sand:'#ab966f',ray:.16,far:'mansion',coral:['#e0b04a','#ff6f61','#8fe8ff'],fish:['#ffd34d'],mix:{shark:2,jelly:1,anchor:1},mix2:{eel:2,shark:2,jelly:1},sw:'LIGHTS OUT IN THE MANSION!',dark2:.62,chest:1,car:1},
 {n:'KELP FOREST',top:'#4fc38f',mid:'#137458',bot:'#062b21',sand:'#ab9c66',ray:.22,far:'kelp',kelp:1,coral:['#ffb347','#ff8fc8'],fish:['#e8ffb0','#ffd34d'],mix:{eel:2,jelly:1},mix2:{shark:2,eel:2},sw:'CURRENT SURGE!',surge:1},
 {n:'THE RED RIVER',top:'#f0786a',mid:'#952f40',bot:'#2c0816',sand:'#cc8e6c',ray:.2,far:'temple',coral:['#ffd36b','#ffffff','#ff9a2e'],fish:['#ffe0a0'],mix:{jelly:2,shark:1,mine:1},mix2:{mine:2,jelly:2,shark:1},sw:'THE TIDE TURNS RED!',red2:1},
 {n:'THE TRENCH',top:'#124266',mid:'#071c33',bot:'#01060e',sand:'#3c3c4c',ray:.06,far:'trench',coral:['#66aaff','#cc66ff','#66ffd8'],fish:['#7fffe0'],mix:{angler:2,jelly:2},mix2:{angler:3,eel:2},sw:'PITCH BLACK!',dark:.42,dark2:.74,lum:1},
 {n:'THE ABYSS',boss:2,top:'#172d52',mid:'#091127',bot:'#02030a',sand:'#2c2c3a',ray:.05,far:'trench',coral:['#aa66ff','#66ffff'],fish:['#9fe9ff'],mix:{jelly:1,angler:1},mix2:{angler:2,jelly:1},sw:'THE KRAKEN RISES!',dark:.28,lum:1},
 {n:'GHOST SHIP',hal:1,top:'#4a2470',mid:'#220e3c',bot:'#090211',sand:'#3c2642',ray:.1,far:'ghost',coral:['#ff9a2e','#b06cff','#7dffb0'],fish:['#ff9a2e'],mix:{ghost:3,mine:1,jelly:1},mix2:{ghost:3,mine:2,angler:1},sw:'THE CREW WAKES UP!',dark:.18,lum:1}];
const NAMES=LV.slice(1,11).map(l=>l.n);

/* ---------- drawn art ---------- */
function rock(x,X,Y,w,h,c1,c2,seed){const g=x.createLinearGradient(X,Y-h,X,Y);g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.beginPath();x.moveTo(X-w/2,Y);let s=seed||1;const n=7;for(let i=0;i<=n;i++){const k=i/n,ang=Math.PI*(1-k);s=(s*9301+49297)%233280;const j=.75+.35*(s/233280);x.lineTo(X+Math.cos(ang)*w/2*j,Y-Math.sin(ang)*h*j)}x.lineTo(X+w/2,Y);x.closePath();x.fill()}
function branchCoral(x,X,Y,h,col,u,dep,ang){x.strokeStyle=col;x.fillStyle=col;x.lineCap='round';const rec=(px,py,len,a,d)=>{const ex=px+Math.cos(a)*len,ey=py+Math.sin(a)*len;x.lineWidth=Math.max(1.2*u,d*1.6*u);x.beginPath();x.moveTo(px,py);x.lineTo(ex,ey);x.stroke();if(d<=0){x.beginPath();x.arc(ex,ey,1.8*u,0,TAU);x.fill();return}rec(ex,ey,len*.72,a-.42,d-1);rec(ex,ey,len*.72,a+.38,d-1)};rec(X,Y,h*.36,ang||-Math.PI/2,dep||4)}
function fanCoral(x,X,Y,r,col,u){x.save();x.translate(X,Y);x.strokeStyle=col;x.lineWidth=1.3*u;for(let i=0;i<=12;i++){const a=-Math.PI+.25+i/12*(Math.PI-.5);x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(Math.cos(a)*r*.5,Math.sin(a)*r*.6,Math.cos(a)*r,Math.sin(a)*r);x.stroke()}x.globalAlpha=.55;x.lineWidth=.8*u;for(let k=1;k<=4;k++){x.beginPath();x.arc(0,0,r*k/4.4,-Math.PI+.25,-.25);x.stroke()}x.globalAlpha=1;x.restore()}
function brainCoral(x,X,Y,r,col,u){const g=x.createRadialGradient(X-r*.3,Y-r*.5,1,X,Y,r);g.addColorStop(0,mix(col,'#ffffff',.35));g.addColorStop(1,mix(col,'#000000',.45));x.fillStyle=g;x.beginPath();x.ellipse(X,Y,r,r*.7,0,Math.PI,0);x.fill();x.save();x.clip();x.strokeStyle=mix(col,'#000000',.4);x.lineWidth=1.1*u;for(let i=0;i<5;i++){x.beginPath();for(let k=0;k<=10;k++){const px=X-r+k/10*r*2,py=Y-r*(.1+i*.13)+Math.sin(k*1.7+i)*2*u;k?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()}x.restore()}
function tubes(x,X,Y,h,col,u){for(let i=0;i<4;i++){const tx=X+(i-1.5)*5*u,th=h*(.5+((i*37)%10)/16);const g=x.createLinearGradient(tx-3*u,0,tx+3*u,0);g.addColorStop(0,mix(col,'#000000',.4));g.addColorStop(.5,col);g.addColorStop(1,mix(col,'#000000',.5));x.fillStyle=g;rr(x,tx-2.6*u,Y-th,5.2*u,th,2.4*u);x.fill();x.fillStyle=mix(col,'#000000',.6);x.beginPath();x.ellipse(tx,Y-th+1*u,2*u,1*u,0,0,TAU);x.fill()}}
function anemone(x,X,Y,r,col,u,t){x.strokeStyle=col;x.lineCap='round';x.lineWidth=2*u;for(let i=0;i<11;i++){const a=-Math.PI+.3+i/10*(Math.PI-.6),sw=Math.sin((t||0)*2+i)*.18;x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+Math.cos(a+sw)*r*.6,Y+Math.sin(a)*r*.6,X+Math.cos(a+sw*2)*r,Y+Math.sin(a+sw)*r);x.stroke()}x.fillStyle=mix(col,'#000000',.35);x.beginPath();x.ellipse(X,Y,r*.35,r*.18,0,0,TAU);x.fill()}
function chest(x,X,Y,s,u){x.save();x.translate(X,Y);x.rotate(-.06);x.globalCompositeOperation='lighter';glow(x,0,-s*.6,s*1.6,'rgba(255,210,80,.55)');x.globalCompositeOperation='source-over';
 const w=s*1.5,h=s*.8;const g=x.createLinearGradient(0,-h,0,0);g.addColorStop(0,'#8a5a2a');g.addColorStop(1,'#3e2410');x.fillStyle=g;x.fillRect(-w/2,-h,w,h);
 x.fillStyle='#5a3618';x.beginPath();x.moveTo(-w/2,-h);x.lineTo(-w/2-3*u,-h-s*.75);x.quadraticCurveTo(0,-h-s*1.15,w/2-3*u,-h-s*.82);x.lineTo(w/2,-h);x.closePath();x.fill();
 x.fillStyle='#ffd64a';for(let i=0;i<7;i++){x.beginPath();x.arc(-w*.36+i*w*.12,-h-1.5*u+Math.sin(i*2)*1.5*u,3*u,0,TAU);x.fill()}x.fillStyle='#fff6c0';x.beginPath();x.arc(-w*.1,-h-3*u,1.6*u,0,TAU);x.fill();
 x.strokeStyle='#d8a838';x.lineWidth=2.4*u;x.strokeRect(-w/2,-h,w,h);x.beginPath();x.moveTo(-w*.25,-h);x.lineTo(-w*.25,0);x.moveTo(w*.25,-h);x.lineTo(w*.25,0);x.stroke();
 x.fillStyle='#ffd64a';rr(x,-3*u,-h*.7,6*u,7*u,1.5*u);x.fill();x.restore()}
/* a sunken '70s Caddy on the sea floor: rust, chrome, barnacles, a coral crown */
function car(x,X,Y,s,u,c1,coralC){x.save();x.translate(X,Y);x.rotate(.08);const L=s*2.6,H=s*.62;
 const g=x.createLinearGradient(0,-H*1.7,0,0);g.addColorStop(0,mix(c1,'#ffffff',.15));g.addColorStop(.6,c1);g.addColorStop(1,mix(c1,'#000000',.55));x.fillStyle=g;
 x.beginPath();x.moveTo(-L/2,-H*.25);x.lineTo(-L/2+3*u,-H);x.lineTo(-L*.22,-H*1.05);x.lineTo(-L*.12,-H*1.7);x.lineTo(L*.2,-H*1.72);x.lineTo(L*.3,-H*1.08);x.lineTo(L/2-2*u,-H*.98);x.lineTo(L/2,-H*.3);x.lineTo(L/2-4*u,0);x.lineTo(-L/2+4*u,0);x.closePath();x.fill();
 x.fillStyle='rgba(20,60,70,.85)';x.beginPath();x.moveTo(-L*.09,-H*1.06);x.lineTo(-L*.04,-H*1.6);x.lineTo(L*.06,-H*1.6);x.lineTo(L*.06,-H*1.06);x.closePath();x.fill();x.beginPath();x.moveTo(L*.09,-H*1.06);x.lineTo(L*.09,-H*1.6);x.lineTo(L*.18,-H*1.6);x.lineTo(L*.26,-H*1.06);x.closePath();x.fill();
 x.strokeStyle='rgba(220,240,240,.75)';x.lineWidth=1.6*u;x.beginPath();x.moveTo(-L/2+3*u,-H*.55);x.lineTo(L/2-3*u,-H*.55);x.stroke();
 x.fillStyle='rgba(255,240,180,.8)';x.beginPath();x.arc(L/2-5*u,-H*.7,2.6*u,0,TAU);x.fill();
 for(const wx of[-L*.3,L*.3]){x.fillStyle='#0d1414';x.beginPath();x.arc(wx,0,H*.48,0,TAU);x.fill();x.fillStyle='#b8c8c8';x.beginPath();x.arc(wx,0,H*.24,0,TAU);x.fill();x.fillStyle='#6a7a7a';x.beginPath();x.arc(wx,0,H*.1,0,TAU);x.fill()}
 x.fillStyle='rgba(120,60,30,.55)';for(let i=0;i<9;i++){x.beginPath();x.arc(-L*.4+i*L*.1,-H*(.3+((i*7)%5)/10),2.2*u,0,TAU);x.fill()}
 x.fillStyle='rgba(230,230,210,.75)';for(let i=0;i<10;i++){x.beginPath();x.arc(-L*.45+i*L*.095,-H*.12-((i*3)%4)*u,1.5*u,0,TAU);x.fill()}
 branchCoral(x,-L*.02,-H*1.7,s*.9,coralC,u,3);fanCoral(x,L*.38,-H*1,s*.45,mix(coralC,'#ffffff',.2),u);x.restore()}
function kelp(x,X,Y,h,u,t,col,ph){x.strokeStyle=col;x.lineCap='round';x.lineWidth=3.2*u;const n=9,pts=[];for(let i=0;i<=n;i++){const k=i/n;pts.push([X+Math.sin(t*1.3+ph+k*2.4)*k*14*u,Y-k*h])}
 x.beginPath();x.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)x.lineTo(pts[i][0],pts[i][1]);x.stroke();
 x.fillStyle=col;for(let i=1;i<pts.length;i++){const[a,b]=pts[i],s=i%2?1:-1;x.beginPath();x.ellipse(a+s*6*u,b+2*u,7*u,2.6*u,s*.6+Math.sin(t*2+i)*.2,0,TAU);x.fill()}x.fillStyle=mix(col,'#ffd34d',.4);x.beginPath();x.arc(pts[n][0],pts[n][1],2.4*u,0,TAU);x.fill()}
function fish(x,X,Y,s,col,t,ph,dir){if(ok(I.tang)){const w=s*3.4,h=w*I.tang.naturalHeight/I.tang.naturalWidth;x.save();x.translate(X,Y);x.scale(dir>0?-1:1,1);x.rotate(Math.sin(t*3+ph)*.06);x.transform(1,0,Math.sin(t*9+ph)*.06,1,0,0);x.drawImage(I.tang,-w/2,-h/2,w,h);x.restore();return}x.save();x.translate(X,Y);x.scale(dir>0?1:-1,1);const w=Math.sin(t*12+ph)*.35;
 x.fillStyle=mix(col,'#000000',.3);x.beginPath();x.moveTo(-s*.9,0);x.lineTo(-s*1.5,-s*.55+w*s);x.lineTo(-s*1.4,s*.55+w*s);x.closePath();x.fill();
 const g=x.createLinearGradient(0,-s*.6,0,s*.6);g.addColorStop(0,mix(col,'#000000',.15));g.addColorStop(.5,col);g.addColorStop(1,mix(col,'#ffffff',.55));x.fillStyle=g;x.beginPath();x.ellipse(0,0,s,s*.55,0,0,TAU);x.fill();
 x.fillStyle=mix(col,'#000000',.4);x.globalAlpha=.6;x.fillRect(-s*.25,-s*.5,s*.18,s);x.globalAlpha=1;x.fillStyle='#fff';x.beginPath();x.arc(s*.55,-s*.1,s*.17,0,TAU);x.fill();x.fillStyle='#111';x.beginPath();x.arc(s*.6,-s*.1,s*.09,0,TAU);x.fill();x.restore()}
function bubble(x,X,Y,r,u){/* Ki 6:33 PM "I need them little bubbles to be better": glossy see-through bubbles: clear centre, refracted rim, a bright specular window and a soft bottom bounce light */x.save();const g=x.createRadialGradient(X-r*.25,Y-r*.3,r*.05,X,Y,r);g.addColorStop(0,'rgba(255,255,255,.10)');g.addColorStop(.62,'rgba(200,245,255,.06)');g.addColorStop(.88,'rgba(190,240,255,.28)');g.addColorStop(1,'rgba(235,255,255,.62)');x.fillStyle=g;x.beginPath();x.arc(X,Y,r,0,TAU);x.fill();
 x.strokeStyle='rgba(240,255,255,.75)';x.lineWidth=Math.max(.6,r*.09);x.beginPath();x.arc(X,Y,r*.96,Math.PI*.95,Math.PI*1.75);x.stroke();x.strokeStyle='rgba(120,200,230,.45)';x.lineWidth=Math.max(.5,r*.06);x.beginPath();x.arc(X,Y,r*.95,Math.PI*.05,Math.PI*.8);x.stroke();
 x.fillStyle='rgba(255,255,255,.95)';x.beginPath();x.ellipse(X-r*.38,Y-r*.42,r*.26,r*.13,-.75,0,TAU);x.fill();x.fillStyle='rgba(255,255,255,.7)';x.beginPath();x.arc(X-r*.08,Y-r*.6,r*.07,0,TAU);x.fill();x.fillStyle='rgba(220,255,250,.45)';x.beginPath();x.ellipse(X+r*.3,Y+r*.52,r*.3,r*.1,-.4,0,TAU);x.fill();x.restore()}
/* pickups ride inside pearly bubbles */
function pearl(x,X,Y,r,tint){x.save();x.translate(X,Y);x.globalCompositeOperation='lighter';glow(x,0,0,r*1.8,tint||'rgba(160,240,255,.35)');x.globalCompositeOperation='source-over';
 const g=x.createRadialGradient(-r*.3,-r*.35,r*.1,0,0,r);g.addColorStop(0,'rgba(255,255,255,.16)');g.addColorStop(.6,'rgba(180,240,255,.06)');g.addColorStop(.86,'rgba(190,240,255,.22)');g.addColorStop(1,'rgba(255,225,255,.55)');x.fillStyle=g;x.beginPath();x.arc(0,0,r,0,TAU);x.fill();x.fillStyle='rgba(220,255,250,.4)';x.beginPath();x.ellipse(r*.28,r*.55,r*.38,r*.11,-.35,0,TAU);x.fill();
 const s=x.createLinearGradient(-r,-r,r,r);s.addColorStop(0,'rgba(255,190,250,.85)');s.addColorStop(.5,'rgba(190,255,255,.85)');s.addColorStop(1,'rgba(255,240,170,.85)');x.strokeStyle=s;x.lineWidth=1.6;x.beginPath();x.arc(0,0,r,0,TAU);x.stroke();x.restore()}
function pearlShine(x,X,Y,r){x.save();x.translate(X,Y);x.fillStyle='rgba(255,255,255,.75)';x.beginPath();x.ellipse(-r*.42,-r*.45,r*.26,r*.13,-.7,0,TAU);x.fill();x.beginPath();x.arc(r*.5,r*.35,r*.07,0,TAU);x.fill();x.restore()}
function moneyBag(x,X,Y,s,u){x.save();x.translate(X,Y);const g=x.createRadialGradient(-s*.25,-s*.1,1,0,s*.15,s*.75);g.addColorStop(0,'#e8d29a');g.addColorStop(.6,'#b8935a');g.addColorStop(1,'#6a4e26');x.fillStyle=g;
 x.beginPath();x.moveTo(-s*.22,-s*.38);x.quadraticCurveTo(-s*.7,-s*.05,-s*.58,s*.38);x.quadraticCurveTo(0,s*.62,s*.58,s*.38);x.quadraticCurveTo(s*.7,-s*.05,s*.22,-s*.38);x.closePath();x.fill();
 x.fillStyle='#a8834a';x.beginPath();x.moveTo(-s*.22,-s*.38);x.lineTo(-s*.32,-s*.62);x.lineTo(0,-s*.5);x.lineTo(s*.32,-s*.62);x.lineTo(s*.22,-s*.38);x.closePath();x.fill();
 x.strokeStyle='#5a3a16';x.lineWidth=2*u;x.beginPath();x.moveTo(-s*.25,-s*.38);x.lineTo(s*.25,-s*.38);x.stroke();
 x.strokeStyle='rgba(90,60,20,.5)';x.lineWidth=.8*u;x.setLineDash([2*u,2*u]);x.beginPath();x.moveTo(-s*.5,s*.3);x.quadraticCurveTo(0,s*.5,s*.5,s*.3);x.stroke();x.setLineDash([]);
 x.font=`${Math.round(s*.6)}px ${UI}`;x.textAlign='center';x.textBaseline='middle';x.fillStyle='#2e6b1e';x.fillText('$',0,s*.12);x.restore()}
function pdeChain(x,X,Y,s,u,t){x.save();x.translate(X,Y);/* f815: the newest PDE chain (t-neck-pde-v5), its own chain, soft white halo */
 if(ok(I.pde)){const w=s*1.25,h=w*I.pde.naturalHeight/I.pde.naturalWidth;x.save();x.shadowColor='rgba(255,255,255,.7)';x.shadowBlur=s*.25;x.drawImage(I.pde,-w/2,-h/2,w,h);x.restore()}else{x.fillStyle='#eaf6ff';x.fillRect(-s*.35,-s*.1,s*.7,s*.5)}
 x.globalCompositeOperation='lighter';const sp=(Math.sin(t*5)+1)/2;x.fillStyle=`rgba(255,255,255,${.4+sp*.5})`;x.beginPath();x.moveTo(s*.28,s*.02);x.lineTo(s*.31,s*.1);x.lineTo(s*.39,s*.13);x.lineTo(s*.31,s*.16);x.lineTo(s*.28,s*.24);x.lineTo(s*.25,s*.16);x.lineTo(s*.17,s*.13);x.lineTo(s*.25,s*.1);x.fill();x.restore()}
function slimePearl(x,X,Y,r){x.save();x.translate(X,Y);x.globalCompositeOperation='lighter';glow(x,0,0,r*2.6,'rgba(57,255,20,.55)');x.globalCompositeOperation='source-over';const g=x.createRadialGradient(-r*.3,-r*.3,1,0,0,r);g.addColorStop(0,'#eaffd8');g.addColorStop(.45,'#5cff2e');g.addColorStop(1,'#0e5a0e');x.fillStyle=g;x.beginPath();x.arc(0,0,r,0,TAU);x.fill();x.fillStyle='rgba(255,255,255,.8)';x.beginPath();x.ellipse(-r*.35,-r*.4,r*.25,r*.13,-.6,0,TAU);x.fill();x.restore()}

/* Ki 6:33 PM "he need to be getting money, drugs, all that, guns": real cut-outs in the glossy bubbles. The pistol lies flat on its side, muzzle pointing away from the diver, never at anyone */
function pimg(x,i,X,Y,w,rot){const h=w*i.naturalHeight/i.naturalWidth;x.save();x.translate(X,Y);x.rotate(rot||0);x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=w*.08;x.shadowOffsetY=w*.04;x.drawImage(i,-w/2,-h/2,w,h);x.restore()}
function pickup(x,o,yy,u,t){const k=o.k,r=Math.sin(t*1.6+o.ph)*.12;
 if(k==='bag'){if(ok(I.cash))pimg(x,I.cash,o.x,yy+1*u,38*u,r);else moneyBag(x,o.x,yy+1*u,20*u,u)}
 else if(k==='gun'){if(ok(I.gun))pimg(x,I.gun,o.x,yy+1*u,35*u,-.08+r*.4);else if(ok(I.cash))pimg(x,I.cash,o.x,yy,34*u,r)}
 else if(k==='weed'){if(ok(I.weed))pimg(x,I.weed,o.x,yy+1*u,34*u,r)}
 else if(k==='lean'){const f=window.NWJDM&&NWJDM.lean;if(f){x.save();x.translate(o.x,yy+2*u);x.rotate(r*.6);x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=4*u;f(x,34*u,t*1000);x.restore()}else if(ok(I.weed))pimg(x,I.weed,o.x,yy,30*u,r)}
 else pdeChain(x,o.x,yy,24*u,u,t)}
/* Ki 6:33 PM "a couple of eels or snakes swimming through the water": real eels (photo cut-out) undulating through the mid-water, drawn in thin slices on a travelling sine; scenery only */
function eelSwim(x,X,Y,w,t,ph,dir){const i=I.eelp;if(!ok(i))return;const h=w*i.naturalHeight/i.naturalWidth,n=64,sw=i.naturalWidth/n,dw=w/n;x.save();x.translate(X,Y);if(dir<0)x.scale(-1,1);x.globalAlpha=.92;
 for(let k=0;k<n;k++){const q=k/n,off=Math.sin(t*4+ph+q*7)*h*.42*(0.3+q*.7);x.drawImage(i,k*sw,0,sw+.5,i.naturalHeight,-w/2+k*dw,-h/2+off,dw+.8,h)}x.restore()}
function jelly(x,X,Y,s,t,ph,c1,c2){x.save();x.translate(X,Y);const pu=1+Math.sin(t*3+ph)*.08;x.globalCompositeOperation='lighter';glow(x,0,0,s*2.2,rgba(c1,.42));x.globalCompositeOperation='source-over';
 x.strokeStyle=rgba(c2,.75);x.lineCap='round';for(let k=-3;k<=3;k++){x.lineWidth=k%2?1.2:2;x.beginPath();x.moveTo(k*s*.17,s*.1);x.bezierCurveTo(k*s*.2+Math.sin(t*4+k+ph)*s*.3,s*.7,k*s*.12-Math.sin(t*3+k)*s*.3,s*1.2,k*s*.2+Math.sin(t*5+k)*s*.25,s*(1.6+(k&1)*.3));x.stroke()}
 x.fillStyle=rgba(c2,.55);for(let k=-1;k<=1;k++){x.beginPath();x.moveTo(k*s*.25-s*.08,s*.05);x.quadraticCurveTo(k*s*.3+Math.sin(t*3+k)*s*.2,s*.6,k*s*.25,s*.95);x.quadraticCurveTo(k*s*.2,s*.5,k*s*.25+s*.08,s*.05);x.fill()}
 const g=x.createRadialGradient(-s*.2,-s*.4,1,0,-s*.1,s*pu);g.addColorStop(0,'rgba(255,255,255,.85)');g.addColorStop(.35,rgba(c1,.7));g.addColorStop(1,rgba(c2,.35));x.fillStyle=g;x.beginPath();x.moveTo(-s*pu,s*.08);x.bezierCurveTo(-s*pu,-s*1.15,s*pu,-s*1.15,s*pu,s*.08);
 for(let i=6;i>0;i--){const px=-s*pu+(i-1)/6*2*s*pu;x.quadraticCurveTo(px+s*pu/6,s*.26,px,s*.08)}x.fill();
 x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=1;x.beginPath();x.arc(0,-s*.1,s*.55,Math.PI*1.15,Math.PI*1.85);x.stroke();x.fillStyle=rgba(c2,.5);for(let i=0;i<4;i++){x.beginPath();x.arc(-s*.45+i*s*.3,-s*.18,s*.07,0,TAU);x.fill()}x.restore()}
function shark(x,X,Y,s,t,ph,ghost){const si=(Math.floor(ph*7)%2)?I.sh2:I.sh1;if(!ghost&&ok(si)){const w=s*2.55,h=w*si.naturalHeight/si.naturalWidth;x.save();x.translate(X+s*.15,Y);x.scale(-1,1);x.rotate(Math.sin(t*2+ph)*.04);x.transform(1,0,0,1,0,0);x.shadowColor='rgba(0,20,30,.45)';x.shadowBlur=s*.25;x.shadowOffsetY=s*.12;x.drawImage(si,-w/2,-h/2,w,h);x.restore();return}x.save();x.translate(X,Y);const w=Math.sin(t*7+ph)*.22;if(ghost)x.globalAlpha=.78;
 const top=ghost?'#8a6ad0':'#5b7488',bel=ghost?'#e8d0ff':'#eef4f4';
 x.fillStyle=mix(top,'#000000',.2);x.beginPath();x.moveTo(s*.85,-s*.02);x.lineTo(s*1.35,-s*.42+w*s*.5);x.lineTo(s*1.18,0);x.lineTo(s*1.32,s*.34+w*s*.5);x.closePath();x.fill();
 x.beginPath();x.moveTo(-s*.05,-s*.2);x.lineTo(s*.12,-s*.62);x.lineTo(s*.32,-s*.2);x.fill();
 x.beginPath();x.moveTo(-s*.12,s*.12);x.lineTo(s*.12,s*.48);x.lineTo(s*.18,s*.12);x.fill();
 const g=x.createLinearGradient(0,-s*.3,0,s*.3);g.addColorStop(0,top);g.addColorStop(.55,mix(top,bel,.5));g.addColorStop(.62,bel);g.addColorStop(1,bel);x.fillStyle=g;
 x.beginPath();x.moveTo(-s*.95,s*.02);x.bezierCurveTo(-s*.7,-s*.32,s*.3,-s*.34,s*.9,-s*.02);x.bezierCurveTo(s*.3,s*.26,-s*.6,s*.3,-s*.95,s*.02);x.fill();
 x.strokeStyle=mix(top,'#000000',.45);x.lineWidth=1;for(let i=0;i<3;i++){x.beginPath();x.moveTo(-s*.5+i*s*.07,-s*.12);x.quadraticCurveTo(-s*.47+i*s*.07,0,-s*.5+i*s*.07,s*.1);x.stroke()}
 x.strokeStyle=mix(top,'#000000',.5);x.lineWidth=1.2;x.beginPath();x.moveTo(-s*.92,s*.06);x.quadraticCurveTo(-s*.75,s*.13,-s*.62,s*.08);x.stroke();
 x.fillStyle=ghost?'#ff9a2e':'#0b0b0f';x.beginPath();x.arc(-s*.7,-s*.07,s*.055,0,TAU);x.fill();x.fillStyle='rgba(255,255,255,.8)';x.beginPath();x.arc(-s*.71,-s*.085,s*.02,0,TAU);x.fill();x.restore()}
function eel(x,seg,s,col){x.save();x.lineCap='round';x.lineJoin='round';for(let pass=0;pass<2;pass++){x.strokeStyle=pass?col:mix(col,'#000000',.55);x.lineWidth=(pass?s*.42:s*.56);x.beginPath();seg.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke()}
 x.fillStyle=mix(col,'#ffd34d',.55);seg.forEach((p,i)=>{if(i%2&&i>1){x.beginPath();x.arc(p[0],p[1]-s*.05,s*.07,0,TAU);x.fill()}});
 x.strokeStyle=mix(col,'#ffffff',.35);x.lineWidth=s*.08;x.beginPath();seg.forEach((p,i)=>i?x.lineTo(p[0],p[1]-s*.12):x.moveTo(p[0],p[1]-s*.12));x.stroke();
 const h=seg[0],n=seg[1],a=Math.atan2(h[1]-n[1],h[0]-n[0]);x.translate(h[0],h[1]);x.rotate(a);x.fillStyle=mix(col,'#000000',.15);x.beginPath();x.ellipse(0,0,s*.42,s*.27,0,0,TAU);x.fill();
 x.fillStyle='#fff6a0';x.beginPath();x.arc(s*.12,-s*.1,s*.08,0,TAU);x.fill();x.fillStyle='#111';x.beginPath();x.arc(s*.14,-s*.1,s*.04,0,TAU);x.fill();x.strokeStyle='#111';x.lineWidth=1;x.beginPath();x.moveTo(s*.42,s*.02);x.lineTo(s*.1,s*.1);x.stroke();x.restore()}
function chainV(x,X,y1,y2,u,col){x.strokeStyle=col||'#4a5458';x.lineWidth=1.6*u;const st=6*u;for(let y=y1,i=0;y<y2;y+=st,i++){x.beginPath();if(i%2)x.ellipse(X,y+st/2,1*u,st*.62,0,0,TAU);else x.ellipse(X,y+st/2,2.6*u,st*.62,0,0,TAU);x.stroke()}}
function anchor(x,X,Y,s,u,rot){x.save();x.translate(X,Y);x.rotate(rot);const g=x.createLinearGradient(-s,0,s,0);g.addColorStop(0,'#2a3034');g.addColorStop(.5,'#7a878c');g.addColorStop(1,'#20262a');x.fillStyle=g;x.strokeStyle=g;
 x.lineWidth=4*u;x.beginPath();x.arc(0,-s*.92,s*.16,0,TAU);x.stroke();x.fillRect(-s*.07,-s*.78,s*.14,s*1.55);x.fillRect(-s*.45,-s*.62,s*.9,s*.1);
 x.lineWidth=s*.14;x.lineCap='round';x.beginPath();x.arc(0,s*.2,s*.62,.25,Math.PI-.25);x.stroke();
 x.fillStyle='#4a5458';for(const sd of[-1,1]){const ex=sd*Math.cos(.25)*s*.62,ey=s*.2+Math.sin(.25)*s*.62;x.beginPath();x.moveTo(ex,ey);x.lineTo(ex+sd*s*.2,ey-s*.28);x.lineTo(ex-sd*s*.06,ey-s*.06);x.fill()}
 x.fillStyle='rgba(140,80,40,.55)';for(let i=0;i<5;i++){x.beginPath();x.arc(((i*13)%7-3)*s*.03,-s*.5+i*s*.22,1.8*u,0,TAU);x.fill()}x.restore()}
function mine(x,X,Y,r,u,t,pump){x.save();x.translate(X,Y);
 if(pump){x.globalCompositeOperation='lighter';glow(x,0,0,r*2.2,'rgba(255,140,30,.45)');x.globalCompositeOperation='source-over';const g=x.createRadialGradient(-r*.3,-r*.3,1,0,0,r*1.1);g.addColorStop(0,'#ffc35a');g.addColorStop(1,'#b8500c');x.fillStyle=g;x.beginPath();x.ellipse(0,0,r*1.12,r*.95,0,0,TAU);x.fill();x.strokeStyle='rgba(120,40,0,.6)';x.lineWidth=1.2;for(const k of[-.5,0,.5]){x.beginPath();x.ellipse(k*r,0,r*.35,r*.92,0,0,TAU);x.stroke()}x.fillStyle='#ffe066';x.globalAlpha=.6+.4*Math.sin(t*8);x.beginPath();x.moveTo(-r*.5,-r*.2);x.lineTo(-r*.2,-r*.2);x.lineTo(-r*.35,-r*.45);x.fill();x.beginPath();x.moveTo(r*.5,-r*.2);x.lineTo(r*.2,-r*.2);x.lineTo(r*.35,-r*.45);x.fill();x.beginPath();x.moveTo(-r*.55,r*.15);x.quadraticCurveTo(0,r*.6,r*.55,r*.15);x.quadraticCurveTo(0,r*.32,-r*.55,r*.15);x.fill();x.globalAlpha=1;x.fillStyle='#3a5a1a';x.fillRect(-r*.1,-r*1.15,r*.2,r*.28);x.restore();return}
 for(let i=0;i<8;i++){const a=i/8*TAU+.2;x.save();x.rotate(a);x.fillStyle='#22282c';x.fillRect(r*.82,-r*.11,r*.38,r*.22);x.fillStyle='#c8d0d0';x.fillRect(r*1.12,-r*.13,r*.12,r*.26);x.restore()}
 const g=x.createRadialGradient(-r*.35,-r*.35,1,0,0,r);g.addColorStop(0,'#8a969c');g.addColorStop(.6,'#2c3438');g.addColorStop(1,'#111618');x.fillStyle=g;x.beginPath();x.arc(0,0,r,0,TAU);x.fill();
 x.strokeStyle='rgba(0,0,0,.5)';x.lineWidth=1;x.beginPath();x.moveTo(-r,0);x.lineTo(r,0);x.stroke();const bl=(Math.sin(t*6)+1)/2;x.globalCompositeOperation='lighter';glow(x,0,-r*.45,r*.7,`rgba(255,40,30,${.35+bl*.5})`);x.globalCompositeOperation='source-over';x.fillStyle=bl>.5?'#ff4a3a':'#7a1a14';x.beginPath();x.arc(0,-r*.45,r*.14,0,TAU);x.fill();x.restore()}
function angler(x,X,Y,s,t,ph){x.save();x.translate(X,Y);const w=Math.sin(t*6+ph)*.2;x.strokeStyle='#4a5468';x.lineWidth=1.5;x.beginPath();x.moveTo(-s*.35,-s*.45);x.quadraticCurveTo(-s*.5,-s*1.1,-s*1.05,-s*.75);x.stroke();
 x.globalCompositeOperation='lighter';glow(x,-s*1.05,-s*.72,s*.9,'rgba(140,255,230,.7)');x.globalCompositeOperation='source-over';x.fillStyle='#dfffff';x.beginPath();x.arc(-s*1.05,-s*.72,s*.1,0,TAU);x.fill();
 x.fillStyle='#1c2232';x.beginPath();x.moveTo(s*.55,0);x.lineTo(s*1.05,-s*.4+w*s);x.lineTo(s*1.05,s*.4+w*s);x.fill();
 const g=x.createRadialGradient(-s*.2,-s*.25,1,0,0,s*.8);g.addColorStop(0,'#56607a');g.addColorStop(1,'#141826');x.fillStyle=g;x.beginPath();x.ellipse(0,0,s*.75,s*.6,0,0,TAU);x.fill();
 x.fillStyle='#05060a';x.beginPath();x.moveTo(-s*.78,-s*.05);x.quadraticCurveTo(-s*.4,s*.45,-s*.05,s*.2);x.quadraticCurveTo(-s*.4,s*.12,-s*.78,-s*.05);x.fill();
 x.fillStyle='#e8f0f0';for(let i=0;i<5;i++){x.beginPath();x.moveTo(-s*.7+i*s*.13,-s*.02+i*s*.04);x.lineTo(-s*.64+i*s*.13,s*.12+i*s*.03);x.lineTo(-s*.58+i*s*.13,i*s*.04);x.fill()}
 x.fillStyle='#d8ff7a';x.beginPath();x.arc(-s*.38,-s*.25,s*.1,0,TAU);x.fill();x.fillStyle='#000';x.beginPath();x.arc(-s*.4,-s*.25,s*.05,0,TAU);x.fill();x.restore()}
function ghostJelly(x,X,Y,s,t,ph){jelly(x,X,Y,s,t,ph,'#b06cff','#ff9a2e');x.save();x.fillStyle='rgba(20,0,30,.85)';x.beginPath();x.arc(X-s*.28,Y-s*.42,s*.11,0,TAU);x.arc(X+s*.28,Y-s*.42,s*.11,0,TAU);x.fill();x.beginPath();x.ellipse(X,Y-s*.15,s*.16,s*.1,0,0,TAU);x.fill();x.restore()}
function inkBlob(x,X,Y,r,t,ph){x.save();x.translate(X,Y);x.fillStyle='rgba(18,8,30,.9)';for(let i=0;i<7;i++){const a=i/7*TAU+t*1.5+ph;x.beginPath();x.arc(Math.cos(a)*r*.45,Math.sin(a)*r*.45,r*.6,0,TAU);x.fill()}x.fillStyle='rgba(110,50,170,.55)';x.beginPath();x.arc(-r*.25,-r*.25,r*.35,0,TAU);x.fill();x.restore()}

/* the bosses: THE GIANT OCTOPUS (5) / THE KRAKEN (10) */
function octo(x,X,Y,s,t,kr,hitF,eyeA){x.save();x.translate(X,Y);const c1=kr?'#8a2448':'#e8604c',c2=kr?'#2a0716':'#7a1a1a',sp=kr?'#ffd84a':'#ffd8c8';
 x.globalCompositeOperation='lighter';glow(x,0,0,s*2.2,kr?'rgba(170,30,100,.5)':'rgba(255,90,70,.35)');x.globalCompositeOperation='source-over';
 for(let i=0;i<8;i++){const b=-.2+i*.32,len=s*(1.5+(i%3)*.25),pts=[];for(let k=0;k<=12;k++){const q=k/12,a=Math.PI*.55+b+Math.sin(t*2+i*1.3+q*3)*.45*q;pts.push([-Math.cos(a)*q*len*.9-s*.15,s*.45+Math.sin(a)*q*len*.7+q*q*s*.3*Math.sin(i+t)])}
  x.lineCap='round';for(let k=1;k<pts.length;k++){const q=k/12;x.strokeStyle=hitF>0?'#ffffff':(k%2?c1:mix(c1,c2,.25));x.lineWidth=s*.3*(1-q*.85);x.beginPath();x.moveTo(pts[k-1][0],pts[k-1][1]);x.lineTo(pts[k][0],pts[k][1]);x.stroke()}
  x.fillStyle=sp;for(let k=2;k<pts.length-1;k+=2){const q=k/12;x.beginPath();x.arc(pts[k][0],pts[k][1]+s*.06*(1-q),s*.045*(1-q*.6),0,TAU);x.fill()}}
 const g=x.createRadialGradient(-s*.3,-s*.7,s*.1,0,-s*.2,s*1.1);g.addColorStop(0,mix(c1,'#ffffff',.35));g.addColorStop(.55,c1);g.addColorStop(1,c2);x.fillStyle=hitF>0?'#ffffff':g;
 x.beginPath();x.moveTo(-s*.75,s*.45);x.bezierCurveTo(-s*1.05,-s*.4,-s*.6,-s*1.45,0,-s*1.45);x.bezierCurveTo(s*.6,-s*1.45,s*1.05,-s*.4,s*.75,s*.45);x.quadraticCurveTo(0,s*.7,-s*.75,s*.45);x.fill();
 x.fillStyle=rgba(kr?'#ff4aa0':'#ffd2c0',.35);for(let i=0;i<11;i++){x.beginPath();x.arc(-s*.5+((i*37)%10)/10*s,-s*1.1+((i*53)%10)/10*s*1.1,s*(.04+((i*7)%3)*.02),0,TAU);x.fill()}
 if(kr){x.fillStyle='#1a0410';for(let i=0;i<5;i++){const yo=Math.abs(i-2);x.beginPath();x.moveTo(-s*.44+i*s*.2,-s*1.3+yo*s*.1);x.lineTo(-s*.34+i*s*.2,-s*1.62+yo*s*.14);x.lineTo(-s*.24+i*s*.2,-s*1.3+yo*s*.1);x.fill()}}
 for(const sd of[-1,1]){const ex=sd*s*.36,ey=-s*.15;x.fillStyle=kr?'#ffe066':'#fff8e8';x.beginPath();x.ellipse(ex,ey,s*.2,s*.24,0,0,TAU);x.fill();if(kr){x.globalCompositeOperation='lighter';glow(x,ex,ey,s*.45,'rgba(255,220,60,.6)');x.globalCompositeOperation='source-over'}
  const ax=Math.cos(eyeA)*s*.07,ay=Math.sin(eyeA)*s*.08;x.fillStyle='#120408';x.beginPath();x.ellipse(ex+ax,ey+ay,s*.07,kr?s*.18:s*.13,0,0,TAU);x.fill();x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.arc(ex+ax-s*.03,ey+ay-s*.05,s*.025,0,TAU);x.fill();
  x.strokeStyle=c2;x.lineWidth=s*.07;x.lineCap='round';x.beginPath();x.moveTo(ex-s*.22,ey-s*.3+(sd>0?s*.08:0));x.lineTo(ex+s*.2,ey-s*.3+(sd>0?0:s*.08));x.stroke()}
 x.restore()}
function tentacleUp(x,X,Yb,h,s,t,u){const pts=[];x.save();x.lineCap='round';for(let k=0;k<=12;k++){const q=k/12;pts.push([X+Math.sin(t*3+q*4)*q*18*u,Yb-q*h])}
 for(let k=1;k<pts.length;k++){const q=k/12;x.strokeStyle=k%2?'#8a2448':'#6a1838';x.lineWidth=s*(1-q*.8);x.beginPath();x.moveTo(pts[k-1][0],pts[k-1][1]);x.lineTo(pts[k][0],pts[k][1]);x.stroke()}
 x.fillStyle='#ffd84a';for(let k=2;k<12;k+=2){const q=k/12;x.beginPath();x.arc(pts[k][0]-s*.25*(1-q),pts[k][1],s*.12*(1-q*.6),0,TAU);x.fill()}x.restore();return pts}
function ghostShip(x,X,Y,s,u){x.save();x.translate(X,Y);x.rotate(-.12);x.shadowColor='rgba(190,150,255,.8)';x.shadowBlur=10*u;x.fillStyle='rgba(70,36,100,.96)';x.beginPath();x.moveTo(-s*1.3,-s*.3);x.lineTo(s*1.2,-s*.38);x.lineTo(s*1.0,s*.1);x.lineTo(-s*1.05,s*.15);x.closePath();x.fill();
 x.beginPath();x.moveTo(-s*1.3,-s*.3);x.lineTo(-s*1.42,-s*.62);x.lineTo(-s*.9,-s*.55);x.lineTo(-s*.9,-s*.3);x.fill();
 x.strokeStyle='rgba(70,36,100,.96)';x.lineWidth=3*u;for(const mx of[-.55,.15,.75]){x.beginPath();x.moveTo(mx*s,-s*.32);x.lineTo(mx*s,-s*1.5);x.stroke();x.beginPath();x.moveTo(mx*s-s*.3,-s*1.25);x.lineTo(mx*s+s*.3,-s*1.25);x.stroke()}
 x.shadowBlur=0;x.fillStyle='rgba(225,205,255,.42)';for(const mx of[-.55,.15,.75]){x.beginPath();x.moveTo(mx*s-s*.28,-s*1.22);x.quadraticCurveTo(mx*s+s*.05,-s*.95,mx*s-s*.22,-s*.5);x.lineTo(mx*s+s*.1,-s*.62);x.lineTo(mx*s+s*.02,-s*.85);x.lineTo(mx*s+s*.28,-s*1.2);x.fill()}
 for(let i=0;i<5;i++){const lx=-s*.95+i*s*.42,ly=-s*.12;x.globalCompositeOperation='lighter';glow(x,lx,ly,s*.2,'rgba(255,140,30,.6)');x.globalCompositeOperation='source-over';x.fillStyle='rgba(255,170,60,.95)';x.beginPath();x.arc(lx,ly,s*.05,0,TAU);x.fill()}
 x.restore()}

base('pdive',S=>{let dive=false,y,vy,hold,items,haz,spT,pspT,scroll,bub,snow,schools,lives,inv,combo,cmbT,sw,swT,bossO,proj,lay,layK,caus,pops,dkC;
 const L=()=>LV[S.hal()?11:Math.max(1,Math.min(10,S.lv))];
 /* Nov 4 2026 (Ki 11:19 AM: stick WAY too fast, money right next to jellyfish, must not start hard): a real ramp per level.
    gap = seconds between hazards, hs = hazard swim speed x, aim = share of hazards sent at your depth, cl = clear water (px at 360 wide) kept between any hazard and any money */
 const PDL=[null,{gap:2.6,hs:.65,aim:.05,cl:80},{gap:2.1,hs:.74,aim:.1,cl:72},{gap:1.8,hs:.82,aim:.16,cl:64},{gap:1.55,hs:.9,aim:.22,cl:58},{gap:1.6,hs:.9,aim:.22,cl:58},
  {gap:1.3,hs:.98,aim:.28,cl:52},{gap:1.15,hs:1.04,aim:.32,cl:48},{gap:1.0,hs:1.1,aim:.35,cl:45},{gap:.9,hs:1.16,aim:.35,cl:42},{gap:1.0,hs:1.2,aim:.35,cl:42},{gap:.85,hs:1.25,aim:.35,cl:42}];
 const PL=()=>PDL[S.hal()?11:Math.max(1,Math.min(10,S.lv))];
 const hzY=h=>h.y!=null?h.y:h.my!=null?h.my:h.ay!=null?h.ay:null,hzV=h=>h.v||(h.k==='jelly'||h.k==='ghost'?.8:1);
 const HZK={jelly:1,ghost:1,shark:1,angler:1,eel:1,mine:1,anchor:1};
 /* would this money (ix,iy, moving at .95) and this hazard come closer than the level's clear water while both are on screen? */
 function crowd(ix,iy,h){if(!HZK[h.k])return false;const u=S.u,hy=hzY(h);if(hy==null)return false;
  const sz=(h.k==='shark'?h.s*.5:h.k==='eel'?14*u:h.k==='anchor'?h.s:(h.s||h.r||14*u))+(h.k==='jelly'||h.k==='ghost'?16*u:0)+15*u,need=PL().cl*u+sz;
  let dy=Math.abs(iy-hy);if(h.k==='anchor'&&iy<hy+24*u)dy=0;if(dy>=need)return false;
  const hx=h.k==='eel'?h.x+42*u:h.x,ex=h.k==='eel'?42*u:h.k==='shark'?h.s*.5:0,sp=150*u,T=(Math.max(ix,hx)+80*u)/(.95*sp*Math.min(1,PL().hs)),d0=ix-hx,d1=d0-(.95-hzV(h)*PL().hs)*sp*T;
  const mn=(d0>0)!==(d1>0)?0:Math.min(Math.abs(d0),Math.abs(d1));return mn<Math.sqrt(Math.max(0,need*need-dy*dy))+ex}
 const PX=()=>S.W*.27,TOP=()=>(L().surf?S.H*.13:S.H*.06),SB=()=>S.H*.84;
 function reset(){y=S.H*.45;vy=0;hold=false;dive=false;items=[];haz=[];spT=1.8;pspT=.5;scroll=0;bub=[];proj=[];pops=[];lives=3;inv=0;combo=0;cmbT=0;sw=0;swT=0;
  snow=[];for(let i=0;i<40;i++)snow.push({x:R(0,S.W),y:R(0,S.H),v:R(4,14),r:R(.6,1.6)});initSchools();mkBoss()}
 function initSchools(){schools=[];for(let i=0;i<3;i++)schools.push(mkSchool(R(0,S.W*1.4)))}
 function mkSchool(X){const l=L(),n=6+Math.floor(R(0,8)),c=l.fish[Math.floor(R(0,l.fish.length))],f=[];for(let i=0;i<n;i++)f.push({dx:R(-30,30),dy:R(-14,14),ph:R(0,9),s:R(4.5,7)});return{x:X,y:R(S.H*.2,S.H*.7),v:R(28,60),c,f,dir:Math.random()<.75?-1:1}}
 function mkBoss(){bossO=S.boss()?{hp:S.lv===10?22:14,max:S.lv===10?22:14,x:S.W+140*S.u,y:S.H*.42,ph:0,hitF:0,fT:2.6,tT:4,down:0,kr:S.lv===10}:null}
 function level(n){sw=0;swT=0;haz=[];items=[];proj=[];inv=Math.max(inv,1);initSchools();mkBoss()}
 const key=()=>S.W+'x'+S.H+'@'+(S.hal()?11:S.lv)+':'+[I.man,I.tem,I.c1,I.c2].map(o=>ok(o)?1:0).join('');
 /* ---- pre-rendered parallax layers for this depth ---- */
 function build(){const W=S.W,H=S.H,u=S.u,l=L(),LW=Math.ceil(W*1.6);layK=key();
  const fog=l.mid,far=mix(l.mid,l.bot,.45),fy=SB();
  let sd=l.n.length*17+3;const rnd=()=>{sd=(sd*9301+49297)%233280;return sd/233280};
  /* far: the depth's own landmark, fogged into the water */
  const[fc,fx]=cv(LW,H);
  if(l.far==='trench'){for(let i=0;i<9;i++)rock(fx,i/8*LW,fy+10*u,(90+rnd()*80)*u,H*(.35+rnd()*.25),mix(l.bot,'#3a4a6a',.25),l.bot,i*7+3);fx.fillStyle='rgba(120,255,230,.55)';for(let i=0;i<60;i++){fx.beginPath();fx.arc(rnd()*LW,H*.3+rnd()*(fy-H*.3),(.6+rnd())*u,0,TAU);fx.fill()}}
  else if(l.far==='ghost'){for(let i=0;i<6;i++)rock(fx,i/5*LW,fy+10*u,(80+rnd()*70)*u,H*(.15+rnd()*.15),'#2a1238','#12061c',i*11+2);ghostShip(fx,LW*.32,fy-H*.1,H*.24,u);ghostShip(fx,LW*.84,fy-H*.05,H*.13,u)}
  else{for(let i=0;i<8;i++)rock(fx,i/7*LW,fy+12*u,(70+rnd()*80)*u,H*(.12+rnd()*.18),mix(far,l.top,.12),mix(far,'#000000',.25),i*13+5);
   if(l.far==='wreck'){fx.save();fx.translate(LW*.55,fy-H*.05);fx.rotate(.26);fx.fillStyle=mix(l.bot,'#000000',.1);fx.beginPath();fx.moveTo(-H*.32,-H*.06);fx.lineTo(H*.3,-H*.08);fx.lineTo(H*.22,H*.07);fx.lineTo(-H*.26,H*.08);fx.closePath();fx.fill();fx.strokeStyle=fx.fillStyle;fx.lineWidth=4*u;fx.beginPath();fx.moveTo(-H*.05,-H*.07);fx.lineTo(-H*.08,-H*.38);fx.moveTo(H*.14,-H*.08);fx.lineTo(H*.12,-H*.3);fx.moveTo(-H*.16,-H*.3);fx.lineTo(H*.02,-H*.3);fx.stroke();fx.fillStyle=rgba(l.top,.3);for(let i=0;i<6;i++){fx.beginPath();fx.arc(-H*.24+i*H*.08,-H*.01,3*u,0,TAU);fx.fill()}fx.restore()}
   if(l.far==='kelp'){for(let i=0;i<16;i++){const X=rnd()*LW,h=H*(.4+rnd()*.35);fx.strokeStyle=mix(l.mid,'#000000',.3);fx.lineWidth=5*u;fx.beginPath();fx.moveTo(X,fy+6*u);fx.bezierCurveTo(X+20*u,fy-h*.4,X-20*u,fy-h*.7,X+8*u,fy-h);fx.stroke()}}
   if(l.far==='temple'&&ok(I.tem)){const w=Math.min(W*.66,280*u),h=w*I.tem.naturalHeight/I.tem.naturalWidth;fx.drawImage(I.tem,LW*.3-w/2,fy-h*.92,w,h);fx.drawImage(I.tem,LW*.82-w*.35,fy-h*.62,w*.7,h*.7)}
   if(l.far==='mansion'&&ok(I.man)){const w=Math.min(W*1.6,640*u),h=w*I.man.naturalHeight/I.man.naturalWidth;fx.drawImage(I.man,LW*.42-w/2,fy-h*1.18,w,h);
    fx.fillStyle=mix(far,'#000000',.15);for(const cx of[LW*.86,LW*.93,LW*.99]){const ch=H*(.08+rnd()*.12);fx.fillRect(cx,fy-ch,9*u,ch);fx.fillRect(cx-4*u,fy-ch-4*u,17*u,5*u)}}}
  fx.globalCompositeOperation='source-atop';const fg=fx.createLinearGradient(0,0,0,H);const fa=l.far==='ghost'?.18:.45;fg.addColorStop(0,rgba(l.top,fa));fg.addColorStop(1,rgba(fog,fa+.05));fx.fillStyle=fg;fx.fillRect(0,0,LW,H);fx.globalCompositeOperation='source-over';
  /* mid: the reef. rocks, corals, the cover's own jungle as reef clumps, a treasure chest, the sunken Caddy */
  const[mc,mx]=cv(LW,H);const by=SB()+8*u;
  const wrap=(X,f)=>{f(X);if(X<130*u)f(X+LW);if(X>LW-130*u)f(X-LW)};
  for(let i=0;i<10;i++){const X=rnd()*LW,w=(50+rnd()*80)*u,h=(18+rnd()*40)*u;wrap(X,X=>rock(mx,X,by+4*u,w,h,mix(l.mid,'#000000',.15),mix(l.bot,'#000000',.4),i+3))}
  const clp=[I.c1,I.c2].filter(ok);for(let i=0;i<5&&clp.length;i++){const im=clp[i%clp.length],w=(110+rnd()*60)*u,h=w*im.naturalHeight/im.naturalWidth,X=rnd()*LW;wrap(X,X=>mx.drawImage(im,X-w/2,by-h*.8,w,h))}
  mx.globalCompositeOperation='source-atop';mx.fillStyle=rgba(S.hal()?'#3a1a5a':l.mid,.45);mx.fillRect(0,0,LW,H);mx.globalCompositeOperation='source-over';
  if(l.car)wrap(LW*.62,X=>car(mx,X,by-6*u,30*u,u,'#2f7a7a',l.coral[0]));
  if(l.chest)wrap(LW*.18,X=>chest(mx,X,by-2*u,20*u,u));
  for(let i=0;i<26;i++){const X=rnd()*LW,col=l.coral[i%l.coral.length],k=i%5,Y=by-rnd()*8*u,a=rnd(),b=rnd();wrap(X,X=>{if(k===0)branchCoral(mx,X,Y,(40+a*36)*u,col,u,4,-Math.PI/2+(b-.5)*.4);else if(k===1)fanCoral(mx,X,Y,(18+a*14)*u,col,u);else if(k===2)brainCoral(mx,X,Y+3*u,(10+a*8)*u,col,u);else if(k===3)tubes(mx,X,Y,(16+a*14)*u,col,u);else anemone(mx,X,Y,(10+a*6)*u,col,u,0)})}
  /* near: sand with ripples, pebbles, starfish */
  const NH=H-fy+4*u,[nc,nx]=cv(LW,NH);const sg=nx.createLinearGradient(0,0,0,NH);sg.addColorStop(0,mix(l.sand,l.mid,.3));sg.addColorStop(1,mix(l.sand,l.bot,.6));nx.fillStyle=sg;nx.beginPath();nx.moveTo(0,NH);for(let i=0;i<=24;i++){const X=i/24*LW;nx.lineTo(X,8*u+Math.sin(i/24*TAU*3)*4*u)}nx.lineTo(LW,NH);nx.fill();
  nx.strokeStyle='rgba(255,255,255,.13)';nx.lineWidth=1.2*u;for(let r=0;r<8;r++){nx.beginPath();for(let i=0;i<=40;i++){const X=i/40*LW,Y=16*u+r*7*u+Math.sin(i/40*TAU*6+r)*2*u;i?nx.lineTo(X,Y):nx.moveTo(X,Y)}nx.stroke()}
  nx.fillStyle='rgba(0,0,0,.2)';for(let i=0;i<30;i++){nx.beginPath();nx.ellipse(rnd()*LW,(14+rnd()*50)*u,(2+rnd()*4)*u,(1+rnd()*2)*u,0,0,TAU);nx.fill()}
  for(let i=0;i<7;i++){const X=rnd()*LW,Y=(18+rnd()*26)*u;nx.save();nx.translate(X,Y);nx.rotate(rnd()*3);nx.beginPath();for(let k=0;k<5;k++){const a=k/5*TAU-Math.PI/2;nx.lineTo(Math.cos(a)*5.5*u,Math.sin(a)*5.5*u);nx.lineTo(Math.cos(a+.63)*2.2*u,Math.sin(a+.63)*2.2*u)}nx.closePath();nx.fillStyle=l.coral[i%l.coral.length];nx.fill();nx.restore()}
  /* caustics tile (once) */
  if(!caus){const[cc,cx]=cv(220,220);cx.strokeStyle='rgba(255,255,255,.9)';cx.lineWidth=1.6;for(let i=0;i<34;i++){const X=R(0,220),Y=R(0,220),r=R(14,34),a=R(0,3);for(const ox of[-220,0,220])for(const oy of[-220,0,220]){cx.beginPath();cx.ellipse(X+ox,Y+oy,r,r*.7,a,0,TAU);cx.stroke()}}caus=cc}
  lay={fc,mc,nc,LW,NH}}
 function drawLayer(x,c,f,Y,h){const LW=lay.LW,o=((scroll*f*S.u*150)%LW+LW)%LW;x.drawImage(c,-o,Y,LW,h);x.drawImage(c,LW-o,Y,LW,h)}
 /* ---- the diver: the real runner cut-out in a diving pose, gold tank, fins, clear glass helmet ---- */
 function diver(x,X,Y,rot,t,u,blink){if(blink&&Math.floor(t*14)%2)x.globalAlpha=.4;const NR=I.run,hg=84*u,wd=hg*126/300;x.save();x.translate(X,Y);x.rotate(rot);
  const tg=x.createLinearGradient(-wd*.95,0,-wd*.45,0);tg.addColorStop(0,'#7a5a10');tg.addColorStop(.45,'#ffe27a');tg.addColorStop(1,'#a8801c');x.fillStyle=tg;rr(x,-wd*.95,-hg*.28,wd*.42,hg*.42,wd*.2);x.fill();x.fillStyle='#3a3a40';x.fillRect(-wd*.82,-hg*.32,wd*.16,hg*.05);
  x.strokeStyle='#1c1c22';x.lineWidth=2.4*u;x.beginPath();x.moveTo(-wd*.74,-hg*.31);x.quadraticCurveTo(-wd*.75,-hg*.46,-wd*.3,-hg*.3);x.stroke();
  const fl=Math.sin(t*12)*.35;for(const sd of[-1,1]){x.save();x.translate(sd*wd*.14,hg*.47);x.rotate(fl*sd);x.fillStyle='rgba(155,211,106,.94)';x.beginPath();x.moveTo(-wd*.12,0);x.lineTo(-wd*.28,hg*.2);x.quadraticCurveTo(0,hg*.25,wd*.28,hg*.2);x.lineTo(wd*.12,0);x.closePath();x.fill();x.strokeStyle='rgba(30,80,20,.6)';x.lineWidth=1;x.beginPath();x.moveTo(0,0);x.lineTo(0,hg*.22);x.stroke();x.restore()}
  if(ok(NR))x.drawImage(NR,-wd/2,-hg/2,wd,hg);else{x.fillStyle='#39ff14';x.beginPath();x.arc(0,0,wd*.4,0,TAU);x.fill()}
  const hx=-wd*.04,hy=-hg*.355,hr=hg*.215;const gg=x.createRadialGradient(hx-hr*.3,hy-hr*.3,hr*.2,hx,hy,hr);gg.addColorStop(0,'rgba(200,250,255,.03)');gg.addColorStop(.8,'rgba(170,240,255,.08)');gg.addColorStop(1,'rgba(200,255,255,.32)');x.fillStyle=gg;x.beginPath();x.arc(hx,hy,hr,0,TAU);x.fill();
  x.strokeStyle='rgba(230,255,255,.8)';x.lineWidth=1.5*u;x.beginPath();x.arc(hx,hy,hr,0,TAU);x.stroke();x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=2.2*u;x.beginPath();x.arc(hx,hy,hr*.84,Math.PI*1.1,Math.PI*1.36);x.stroke();
  const cg=x.createLinearGradient(hx-hr,0,hx+hr,0);cg.addColorStop(0,'#8a6410');cg.addColorStop(.4,'#ffe68a');cg.addColorStop(.7,'#d4a017');cg.addColorStop(1,'#7a5508');x.strokeStyle=cg;x.lineWidth=5*u;x.beginPath();x.arc(hx,hy,hr+1.5*u,Math.PI*.24,Math.PI*.76);x.stroke();
  x.fillStyle='#fff3b0';for(let i=0;i<4;i++){const a=Math.PI*(.3+i*.133);x.beginPath();x.arc(hx+Math.cos(a)*(hr+1.5*u),hy+Math.sin(a)*(hr+1.5*u),1.2*u,0,TAU);x.fill()}
  x.restore();x.globalAlpha=1}
 const rotNow=()=>1.08+Math.max(-1,Math.min(1,vy/(260*S.u)))*.3;
 const pPts=()=>{const a=rotNow(),hx=Math.sin(a),hy=-Math.cos(a),u=S.u;return[[PX()+hx*24*u,y+hy*24*u],[PX(),y],[PX()-hx*20*u,y-hy*20*u]]};
 const hitP=(X,Y,r)=>pPts().some(p=>Math.hypot(p[0]-X,p[1]-Y)<r+11*S.u);
 const hitSeg=(X,y1,y2,hw)=>pPts().some(p=>Math.abs(p[0]-X)<hw+8*S.u&&p[1]>y1-6*S.u&&p[1]<y2+6*S.u);
 function pop(t,X,Y,c,s){pops.push({t,x:X,y:Y,c,s:s||20,l:0})}
 function hurt(why){if(inv>0||S.state!=='play')return;if(window.NW_PDIVE_GOD){inv=.4;return}lives--;inv=1.7;combo=0;S.shake=.5;tone(160,.25,'sawtooth',.06,70);S.P.burst(PX(),y,['#bff','#fff','#ff8a8a'],26,220*S.u);if(lives<=0){lives=0;S.die(why)}else pop('-1 AIR TANK',PX()+30*S.u,y-34*S.u,'#ff9a9a',18)}
 function pickW(m){let tot=0;for(const k in m)tot+=m[k];let r=Math.random()*tot;for(const k in m){r-=m[k];if(r<=0)return k}return Object.keys(m)[0]}

 function spawnHaz(){const l=L(),m=(sw?l.mix2:l.mix)||l.mix,k=pickW(m),u=S.u,W=S.W,top=TOP(),sb=SB();const aim=Math.random()<PL().aim,YR=(a,b)=>aim?Math.max(a,Math.min(b,y+R(-18,18)*u)):R(a,b);
  if((k==='anchor'||k==='mine')&&haz.some(h=>(h.k==='anchor'||h.k==='mine')&&h.x>W-120*u))return;
  if(k==='jelly'||k==='ghost')haz.push({k,x:W+30*u,y:YR(top+30*u,sb-28*u),ph:R(0,9),s:R(13,17)*u});
  else if(k==='shark')haz.push({k,x:W+70*u,y:YR(top+24*u,sb-16*u),ph:R(0,9),s:R(34,42)*u,v:1.5,ghost:S.hal()});
  else if(k==='angler')haz.push({k,x:W+50*u,y:YR(top+30*u,sb-20*u),ph:R(0,9),s:R(20,26)*u,v:1.25});
  else if(k==='eel')haz.push({k,x:W+40*u,y:YR(top+40*u,sb-22*u),ph:R(0,9),s:27*u,v:1.3,seg:[]});
  else if(k==='anchor')haz.push({k,x:W+40*u,ay:R(S.H*.3,S.H*.5),ph:R(0,9),s:20*u});
  else if(k==='mine')haz.push({k,x:W+40*u,my:R(S.H*.5,sb-60*u),ph:R(0,9),r:13*u,pump:S.hal()})
  {const h=haz[haz.length-1];if(h&&h.x>=W&&items.some(o=>!o.got&&crowd(o.x,o.y,h))){/* move it to clear water, or drop it */let ok=false;for(let i=0;i<6&&!ok;i++){const ny=R(top+30*u,sb-28*u);if(h.y!=null)h.y=ny;else if(h.my!=null)h.my=Math.max(S.H*.5,ny);else break;ok=!items.some(o=>!o.got&&crowd(o.x,o.y,h))}if(!ok)haz.pop()}}}
 /* item values (Ki 11:00 PM Oct 20: every game gets a variety of values; tiers x10 on this game's scale): weed +1, gun/lean +2, cash +3, PDE chain +3 */const PDV={weed:10,gun:20,lean:20,bag:30,pde:30};
 function spawnItem(){const u=S.u,r=Math.random();let k=r<.32?'bag':r<.54?'gun':r<.74?'weed':r<.88?'lean':'pde';if(bossO&&!bossO.down&&bossO.x<S.W*.9&&Math.random()<.6)k='pearl';
  const ix=S.W+30*u;let iy=null;for(let i=0;i<8;i++){const c=R(TOP()+26*u,SB()-34*u);if(!haz.some(h=>crowd(ix,c,h))){iy=c;break}}if(iy==null)return;items.push({k,x:ix,y:iy,ph:R(0,9)})}
 function update(dt){const u=S.u,W=S.W,H=S.H,t=S.t,l=L();const surge=sw&&l.surge?1.35:1;scroll+=dt*surge;inv=Math.max(0,inv-dt);cmbT-=dt;if(cmbT<=0)combo=0;swT=Math.max(0,swT-dt);
  for(const b of bub){b.y-=b.v*dt;b.x+=Math.sin(t*3+b.ph)*12*u*dt-30*u*dt}bub=bub.filter(b=>b.y>TOP()-4*u);if(Math.random()<dt*5)bub.push({x:R(0,W*1.2),y:H+5,v:R(20,60)*u,r:R(1.5,4)*u,ph:R(0,9)});
  for(const p of snow){p.y+=p.v*u*dt*.4;p.x-=p.v*u*dt;if(p.x<-4){p.x=W+4;p.y=R(0,H)}if(p.y>H)p.y=0}
  for(const sc of schools){sc.x+=(sc.dir*sc.v-60)*u*dt;if(sc.x<-140*u||sc.x>W*1.7)Object.assign(sc,mkSchool(W+R(40,220)*u))}
  for(const p of pops)p.l+=dt;pops=pops.filter(p=>p.l<1.1);
  if(bossO){const b=bossO;b.hitF=Math.max(0,b.hitF-dt);b.ph+=dt;const tx=W*.8;if(b.x>tx)b.x=Math.max(tx,b.x-110*u*dt);b.y=H*.42+Math.sin(b.ph*(b.kr?.9:1.1))*H*.13;if(b.down){b.down+=dt;b.y+=b.down*b.down*90*u}}
  if(S.state!=='play'){y=S.H*.48+Math.sin(t*2)*10*u;return}
  if(window.NW_PDIVE_AUTO!=null){let ty=S.H*(+window.NW_PDIVE_AUTO||.45);if(window.NW_PDIVE_AUTO==='pearl'){const pr=items.filter(o=>o.k==='pearl'&&o.x>PX()).sort((a,b)=>a.x-b.x)[0];if(pr)ty=pr.y}hold=y>ty}
  if(!sw&&((S.half()&&!S.hal())||(S.hal()&&S.lt>36)||(window.NW_PDIVE_SW&&S.lt>1.5))){sw=1;swT=2.6;tone(520,.2,'triangle',.06,880);tone(780,.25,'triangle',.05,1170,.12)}
  /* Nov 4 2026 (Ki: stick WAY too fast): was accel -540/+380 px/s², top speed 270 px/s. Now the diver eases toward a target speed: 130 up/down at full stick (about half), a slow 80 sink when you let go; a small stick push = a small, slow move */{let k=1;try{if(window.Classics&&Classics.stickK)k=Math.max(.15,Math.min(1,(Classics.stickK()/.88-.45)/.55))}catch(_){}if(k>=.999)k=1;const tv=hold?-130*u*k:dive?130*u*k:80*u;vy+=(tv-vy)*(1-Math.exp(-6*dt))}y+=vy*dt;const top=TOP()+16*u,bot=SB()-12*u;if(y<top){y=top;vy=Math.max(0,vy)}if(y>bot){y=bot;vy=Math.min(0,vy)}
  if(Math.random()<dt*(hold?16:5)){const a=rotNow();bub.push({x:PX()+Math.sin(a)*20*u,y:y-Math.cos(a)*20*u-8*u,v:R(40,80)*u,r:R(1.5,3.5)*u,ph:R(0,9)})}
  const gap=PL().gap*(bossO?1.15:1)*(sw&&S.lv>1?.85:1);
  spT-=dt;if(spT<=0){spT=R(gap*.8,gap*1.25);spawnHaz()}
  pspT-=dt;if(pspT<=0){pspT=bossO?R(.85,1.3):R(.55,.95);spawnItem()}
  const sp=150*u*surge;
  for(const h of haz){const v=(h.v||(h.k==='jelly'||h.k==='ghost'?.8:1))*(HZK[h.k]?PL().hs:1);h.x-=sp*v*dt;
   if(h.k==='jelly'||h.k==='ghost'){h.y+=Math.sin(t*2+h.ph)*28*u*dt;if(h.k==='ghost')h.y+=Math.sign(y-h.y)*16*u*dt}
   else if(h.k==='shark'||h.k==='angler')h.y+=Math.sin(t*1.5+h.ph)*20*u*dt;
   else if(h.k==='eel'){const sg=[];for(let i=0;i<10;i++)sg.push([h.x+i*8.5*u,h.y+Math.sin(t*6+h.ph-i*.7)*10*u]);h.seg=sg}
   else if(h.k==='ink'){h.y+=(h.ty-h.y)*dt*1.1;h.r=Math.min(h.r+dt*10*u,22*u)}
   else if(h.k==='tent'){h.w-=dt;if(h.w<=0)h.h=Math.min(h.hm,h.h+dt*h.hm*3);h.pts=null}}
  for(const h of haz){if(S.state!=='play')break;
   if(h.k==='jelly'||h.k==='ghost'){if(hitP(h.x,h.y-h.s*.2,h.s*.85))hurt(h.k==='ghost'?'ghost jelly · ':'stung · ')}
   else if(h.k==='shark'){const a=h.s;if(hitP(h.x-a*.55,h.y,a*.18)||hitP(h.x,h.y,a*.24)||hitP(h.x+a*.5,h.y,a*.14))hurt('shark bite · ')}
   else if(h.k==='angler'){if(hitP(h.x,h.y,h.s*.55))hurt('angler fish · ')}
   else if(h.k==='eel'){if(h.seg.length&&(hitP(h.seg[0][0],h.seg[0][1],7*u)||h.seg.some((p,i)=>i%2===0&&hitP(p[0],p[1],4*u))))hurt('eel zap · ')}
   else if(h.k==='anchor'){const ax=h.x+Math.sin(t*1.4+h.ph)*4*u;if(hitSeg(h.x,0,h.ay-h.s*.9,2*u)||hitP(ax,h.ay,h.s*.55))hurt('anchor · ')}
   else if(h.k==='mine'){const my=h.my+Math.sin(t*1.8+h.ph)*6*u;if(hitP(h.x,my,h.r)||hitSeg(h.x,my+h.r,SB(),1.5*u))hurt(h.pump?'pumpkin mine · ':'sea mine · ')}
   else if(h.k==='ink'){if(hitP(h.x,h.y,h.r*.7))hurt('inked · ')}
   else if(h.k==='tent'&&h.w<=0){const Yb=SB()+10*u;for(let k=2;k<=12;k+=2){const q=k/12;const px=h.x+Math.sin(t*3+q*4)*q*18*u,py=Yb-q*h.hm*(h.h/h.hm);if(hitP(px,py,h.s*(1-q*.8)*.45)){hurt('the Kraken · ');break}}}}
  haz=haz.filter(h=>h.x>-130*u);
  for(const o of items){o.x-=sp*.95*dt;if(!o.got&&hitP(o.x,o.y,15*u)){o.got=1;
    if(o.k==='pearl'){proj.push({x:PX()+22*u,y,v:440*u});tone(300,.18,'sine',.06,900);pop('SLIME TORPEDO!',o.x,o.y-22*u,'#9dff6a',17)}
    else{combo=Math.min(5,combo+1);cmbT=1.8;const m=Math.max(1,combo),v=(PDV[o.k]||15)*m;S.add(v);tone(o.k==='pde'?1320:1100,.07,'sine',.06,1600);pop('+'+v+(m>1?'  x'+m:''),o.x,o.y-20*u,o.k==='pde'?'#e8f6ff':o.k==='dia'?'#9fe9ff':'#ffd64a',18)}
    S.P.burst(o.x,o.y,o.k==='pearl'?['#9dff6a','#fff']:['#bff','#fff','#ffd64a'],16,170*u)}}
  items=items.filter(o=>o.x>-40*u&&!o.got);
  if(bossO){const b=bossO;
   if(!b.down&&b.x<=W*.8+1){b.fT-=dt*(sw?1.45:1);if(b.fT<=0){b.fT=b.kr?R(1.1,1.7):R(1.5,2.3);haz.push({k:'ink',x:b.x-60*u,y:b.y,ty:y,r:10*u,v:1.5,ph:R(0,9)});tone(110,.25,'sine',.05,60)}
    if(b.kr){b.tT-=dt*(sw?1.3:1);if(b.tT<=0){b.tT=R(2.6,3.6);haz.push({k:'tent',x:W*R(.62,.8),hm:H*R(.36,.52),h:0,w:.9,s:22*u,v:1})}}}
   for(const p of proj){p.x+=p.v*dt;p.y+=(b.y-p.y)*Math.min(1,dt*5);if(!p.hit&&!b.down&&p.x>b.x-50*u){p.hit=1;b.hp=Math.max(0,b.hp-1);b.hitF=.15;S.shake=Math.max(S.shake,.25);S.add(20);tone(220,.15,'square',.05,110);S.P.burst(b.x-40*u,p.y,['#39ff14','#d6ffb8','#fff'],22,220*u);
     if(b.hp<=0){b.down=.01;S.add(b.kr?600:300);tone(220,.3,'sawtooth',.06,880);tone(660,.4,'triangle',.05,1320,.15);pop('BOSSED UP!',W/2,H*.3,'#ffcf3a',40);S.P.burst(b.x,b.y,['#ffcf3a','#39ff14','#fff'],70,380*u);haz=haz.filter(h=>h.k!=='ink'&&h.k!=='tent')}}}
   proj=proj.filter(p=>!p.hit&&p.x<W+40*u)}
  if(Math.random()<dt*2.5)S.add(1)}

 function draw(x){const W=S.W,H=S.H,u=S.u,t=S.t,l=L();
  if(!lay||layK!==key())build();
  const red=sw&&l.red2;const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,red?mix(l.top,'#ff4a3a',.35):l.top);g.addColorStop(.5,red?mix(l.mid,'#a01828',.4):l.mid);g.addColorStop(1,l.bot);x.fillStyle=g;x.fillRect(0,0,W,H);
  /* the surface: the real Paradise horizon above a moving waterline (the shallow depths) */
  const sY=TOP();if(l.surf){const sk=x.createLinearGradient(0,0,0,sY);sk.addColorStop(0,'#7fd0ff');sk.addColorStop(1,'#e8fbff');x.fillStyle=sk;x.fillRect(0,0,W,sY);
   if(ok(I.hz)){const hh=sY*.66,ww=hh*I.hz.naturalWidth/I.hz.naturalHeight,o=((scroll*8*u)%ww+ww)%ww;for(let X=-o;X<W;X+=ww)x.drawImage(I.hz,X,sY-hh,ww+1,hh)}
   const wy=i=>sY+Math.sin(i*.9+t*2.2)*2.6*u+Math.sin(i*.37-t*1.3)*1.6*u;
   const wg=x.createLinearGradient(0,sY-4*u,0,sY+22*u);wg.addColorStop(0,'rgba(255,255,255,.95)');wg.addColorStop(.3,rgba(l.top,.95));wg.addColorStop(1,rgba(l.top,0));x.fillStyle=wg;x.beginPath();x.moveTo(0,sY+22*u);for(let i=0;i<=30;i++)x.lineTo(i/30*W,wy(i));x.lineTo(W,sY+22*u);x.fill();
   x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=1.4*u;x.beginPath();for(let i=0;i<=30;i++){i?x.lineTo(i/30*W,wy(i)):x.moveTo(0,wy(0))}x.stroke()}
  /* god rays */
  if(l.ray>0){x.save();x.globalCompositeOperation='lighter';for(let i=0;i<6;i++){const rx=((i*W/5+Math.sin(t*.25+i*1.7)*34*u)%(W+60*u))-30*u,wd=(26+i%3*16)*u;const gr=x.createLinearGradient(0,sY,0,H*.9);gr.addColorStop(0,`rgba(220,255,250,${l.ray*(.55+.45*Math.sin(t*.7+i))})`);gr.addColorStop(1,'rgba(220,255,250,0)');x.fillStyle=gr;x.beginPath();x.moveTo(rx,sY);x.lineTo(rx+wd,sY);x.lineTo(rx+wd+80*u,H*.9);x.lineTo(rx+40*u,H*.9);x.fill()}x.restore()}
  drawLayer(x,lay.fc,.12,0,H);
  for(const sc of schools)for(const f of sc.f)fish(x,sc.x+f.dx*u,sc.y+f.dy*u+Math.sin(t*2+f.ph)*3*u,f.s*u,sc.c,t,f.ph,sc.dir);
  /* the boss lives behind the reef line */
  if(bossO){const b=bossO,s=(b.kr?68:54)*u;octo(x,b.x,b.y,s,t,b.kr,b.hitF,Math.atan2(y-b.y,PX()-b.x))}
  drawLayer(x,lay.mc,.5,0,H);
  if(caus&&l.ray>.08){x.save();x.globalCompositeOperation='lighter';x.globalAlpha=Math.min(.22,l.ray*.6);x.beginPath();x.rect(0,SB()-46*u,W,H);x.clip();const cs=110*u;for(let k=0;k<2;k++){const ox=((scroll*(k?38:-24)*u+t*(k?9:-6)*u)%cs+cs)%cs,oy=((t*(k?5:-4)*u)%cs+cs)%cs;for(let X=-cs-ox;X<W+cs;X+=cs)for(let Y=SB()-46*u-oy;Y<H+cs;Y+=cs)x.drawImage(caus,X,Y,cs,cs)}x.restore()}
  drawLayer(x,lay.nc,1,SB()-4*u,lay.NH);
  {const n=l.kelp?7:3,sp=W+80*u;for(let i=0;i<n;i++){const kx=((i*sp/n-scroll*150*u*1.05)%sp+sp)%sp-40*u;kelp(x,kx,H+4*u,(l.kelp?H*(.48+(i%3)*.12):H*(.2+(i%2)*.06)),u,t,S.hal()?'#4a2a5a':mix(l.mid,'#3aa83a',.55),i*1.7)}}
  for(const b of bub)bubble(x,b.x,b.y,b.r,u);
  {const ew=Math.min(W*.42,190*u),span=W+ew*2;eelSwim(x,W+ew-((t*38*u)%span),H*.42+Math.sin(t*.5)*H*.06,ew,t,0,-1);eelSwim(x,-ew+((t*30*u+span*.55)%span),H*.68+Math.sin(t*.4+2)*H*.05,ew*.82,t,2.3,1)}
  x.fillStyle='rgba(230,255,250,.35)';for(const p of snow){x.fillRect(p.x,p.y,p.r*u,p.r*u)}
  /* pickups */
  for(const o of items){const yy=o.y+Math.sin(t*2+o.ph)*2*u;if(o.k==='pearl'){slimePearl(x,o.x,yy,12*u);continue}pearl(x,o.x,yy,22*u,o.k==='pde'?'rgba(230,246,255,.4)':o.k==='gun'?'rgba(200,220,235,.38)':o.k==='weed'?'rgba(150,255,140,.35)':o.k==='lean'?'rgba(190,120,255,.4)':'rgba(255,214,74,.4)');
   pickup(x,o,yy,u,t);pearlShine(x,o.x,yy,22*u)}
  /* hazards */
  for(const h of haz){if(h.k==='jelly')jelly(x,h.x,h.y,h.s,t,h.ph,l.lum?'#7fffe0':'#ff7ab0',l.lum?'#4aa8ff':'#c43a8a');else if(h.k==='ghost')ghostJelly(x,h.x,h.y,h.s,t,h.ph);else if(h.k==='shark')shark(x,h.x,h.y,h.s,t,h.ph,h.ghost);else if(h.k==='angler')angler(x,h.x,h.y,h.s,t,h.ph);
   else if(h.k==='eel'&&h.seg.length)eel(x,h.seg,h.s,S.hal()?'#7a3aa0':'#3c8a3a');
   else if(h.k==='anchor'){chainV(x,h.x,0,h.ay-h.s*1.05,u);anchor(x,h.x,h.ay,h.s,u,Math.sin(t*1.4+h.ph)*.12)}
   else if(h.k==='mine'){const my=h.my+Math.sin(t*1.8+h.ph)*6*u;chainV(x,h.x,my+h.r,SB()+6*u,u,h.pump?'#3a5a1a':'#3a4448');mine(x,h.x,my,h.r,u,t,h.pump)}
   else if(h.k==='ink')inkBlob(x,h.x,h.y,h.r,t,h.ph);
   else if(h.k==='tent'){if(h.w>0){x.save();x.globalAlpha=.55+.45*Math.sin(t*20);txtC(x,'!',h.x,SB()-12*u,26*u,'#ffcf3a');x.restore();for(let i=0;i<4;i++)bubble(x,h.x+Math.sin(t*9+i)*9*u,SB()-((t*70+i*14)%46)*u,2.6*u,u)}else tentacleUp(x,h.x,SB()+10*u,h.h,h.s,t,u)}}
  for(const p of proj){x.save();x.globalCompositeOperation='lighter';glow(x,p.x,p.y,18*u,'rgba(57,255,20,.6)');x.restore();slimePearl(x,p.x,p.y,7*u);for(let i=1;i<4;i++)bubble(x,p.x-i*9*u,p.y+Math.sin(t*20+i)*2*u,(3-i*.6)*u,u)}
  diver(x,PX(),y,S.state==='play'?rotNow():1.05+Math.sin(t*2)*.08,t,u,inv>0&&S.state==='play');
  /* darkness: the trench, the mansion with the lights out. Chucky's helmet lamp and the glowing things cut through it */
  const dk=sw&&l.dark2?l.dark2:(l.dark||0);if(dk>0){const dw=Math.ceil(W/2),dh=Math.ceil(H/2);if(!dkC||dkC.width!==dw||dkC.height!==dh){dkC=document.createElement('canvas');dkC.width=dw;dkC.height=dh}const q=dkC.getContext('2d');q.globalCompositeOperation='source-over';q.clearRect(0,0,dw,dh);q.fillStyle=`rgba(0,4,12,${dk})`;q.fillRect(0,0,dw,dh);q.globalCompositeOperation='destination-out';
   const hole=(X,Y,r,a)=>{const gg=q.createRadialGradient(X/2,Y/2,0,X/2,Y/2,r/2);gg.addColorStop(0,`rgba(0,0,0,${a})`);gg.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=gg;q.fillRect(X/2-r/2,Y/2-r/2,r,r)};
   hole(PX(),y,130*u,1);const ra=rotNow();hole(PX()+Math.sin(ra)*100*u,y-Math.cos(ra)*100*u,150*u,.85);for(const h of haz){if(h.k==='jelly'||h.k==='ghost'||h.k==='mine')hole(h.x,h.y||h.my,60*u,.7);if(h.k==='angler')hole(h.x-h.s,h.y-h.s*.7,70*u,.8)}for(const o of items)hole(o.x,o.y,46*u,.75);if(bossO)hole(bossO.x,bossO.y,170*u,.6);
   x.drawImage(dkC,0,0,W,H)}
  if(S.hal()){x.save();x.globalCompositeOperation='lighter';glow(x,W*.85,H*.12,W*.5,'rgba(255,140,30,.18)');x.restore()}
  if(red){x.fillStyle='rgba(255,40,40,.08)';x.fillRect(0,0,W,H)}
  vgn(x,W,H,.42);
  for(const p of pops){const a=1-p.l/1.1;x.save();x.globalAlpha=a;txtC(x,p.t,p.x,p.y-p.l*30*u,p.s*u,p.c);x.restore()}
  /* the title card while waiting: the real PARADISE letters cut from the cover */
  if(S.state==='wait'&&ok(I.ttl)){const w=Math.min(W*.9,420*u),h=w*I.ttl.naturalHeight/I.ttl.naturalWidth,ty=(l.surf?TOP()+H*.1:H*.16);x.save();x.shadowColor='rgba(255,240,200,.9)';x.shadowBlur=18*u;x.drawImage(I.ttl,W/2-w/2,ty-h/2,w,h);x.restore();x.drawImage(I.ttl,W/2-w/2,ty-h/2,w,h);txtC(x,'DIVE',W/2,ty+h*.62,30*u,'#ffe27a',SP)}
  if(swT>0){const a=Math.min(1,swT/.4,(2.6-swT)/.3+.001);x.save();x.globalAlpha=Math.max(0,Math.min(1,a));txtC(x,'SWITCH UP',W/2,H*.24,15*u,'#e8fff2');txtC(x,l.sw,W/2,H*.24+24*u,24*u,S.hal()?'#ff9a2e':'#ffe27a');x.restore()}}
 function hud(x){const W=S.W,u=S.u,l=L();x.save();x.font=`${Math.round(20*u)}px ${UI}`;x.textAlign='left';x.textBaseline='middle';x.lineWidth=4;x.strokeStyle='rgba(0,0,0,.7)';const s=String(S.sc);x.strokeText(s,12,22);x.fillStyle='#fff';x.fillText(s,12,22);
  x.font=`${Math.round(11*u)}px ${UI}`;x.fillStyle='#bff6e8';x.strokeText(l.n,12,40*u);x.fillText(l.n,12,40*u);
  for(let i=0;i<3;i++){const X=W-18*u-i*16*u,Y=20*u,on=i<lives;const tg=x.createLinearGradient(X-5*u,0,X+5*u,0);tg.addColorStop(0,on?'#8a6410':'#333');tg.addColorStop(.5,on?'#ffe27a':'#555');tg.addColorStop(1,on?'#a8801c':'#2a2a2a');x.fillStyle=tg;rr(x,X-5*u,Y-9*u,10*u,20*u,4.5*u);x.fill();x.fillStyle=on?'#3a3a40':'#222';x.fillRect(X-2.5*u,Y-12*u,5*u,3.5*u);x.strokeStyle='rgba(0,0,0,.5)';x.lineWidth=1;x.stroke()}
  x.font=`${Math.round(9*u)}px ${UI}`;x.textAlign='right';x.fillStyle='#ffe27a';x.strokeText('AIR',W-62*u,22*u);x.fillText('AIR',W-62*u,22*u);
  if(combo>1){x.textAlign='center';x.font=`${Math.round(16*u)}px ${UI}`;x.fillStyle='#ffe27a';x.strokeText('COMBO x'+combo,W/2,22*u);x.fillText('COMBO x'+combo,W/2,22*u)}
  if(bossO&&S.state==='play'){const b=bossO,bw=W*.62,bx=W/2-bw/2,by=58*u;x.textAlign='center';x.font=`${Math.round(13*u)}px ${UI}`;const nm=(b.kr?'THE KRAKEN':'THE GIANT OCTOPUS');x.fillStyle=b.kr?'#ff7ab8':'#ffb08a';x.strokeText(nm,W/2,by-10*u);x.fillText(nm,W/2,by-10*u);
   x.fillStyle='rgba(0,0,0,.6)';rr(x,bx-2*u,by-2*u,bw+4*u,12*u,6*u);x.fill();const k=b.hp/b.max,hg=x.createLinearGradient(bx,0,bx+bw,0);hg.addColorStop(0,'#39ff14');hg.addColorStop(1,b.kr?'#d0207a':'#ff6a3a');x.fillStyle=hg;if(k>0){rr(x,bx,by,bw*k,8*u,4*u);x.fill()}x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=1;rr(x,bx-2*u,by-2*u,bw+4*u,12*u,6*u);x.stroke();
   if(b.hp>0&&S.lt<6){x.font=`${Math.round(12*u)}px ${UI}`;x.fillStyle='#9dff6a';x.strokeText('GRAB THE GREEN SLIME PEARLS TO FIRE',W/2,by+24*u);x.fillText('GRAB THE GREEN SLIME PEARLS TO FIRE',W/2,by+24*u)}}
  x.restore()}
 return{names:NAMES,bosses:['THE GIANT OCTOPUS','THE KRAKEN'],hint:(window.matchMedia&&matchMedia('(pointer:fine)').matches?'HOLD ↑ ARROW (OR MOUSE) TO SWIM UP':'HOLD ANYWHERE TO SWIM UP'),reset,level,resize:()=>{lay=null},
  ptouch:(X,Y,ph)=>{if(ph==='d')hold=true;if(ph==='u'||ph==='c')hold=false},input:(d,on)=>{if(d==='u'||d==='c'){hold=on!==false;if(hold)dive=false}else if(d==='d'){dive=on!==false;if(dive)hold=false}},release:d=>{if(d==='d')dive=false;else if(d==='u'||d==='c')hold=false;else{hold=false;dive=false}},action:()=>{vy=Math.min(vy,-150*S.u)},tap:()=>{vy=Math.min(vy,-120*S.u)},
  update,draw,hud,st:()=>Object.assign(window.NW_PDIVE_DBG?{H:haz.map(h=>[h.k,Math.round(h.x),Math.round(hzY(h)||0),Math.round(h.s||h.r||0)]),I:items.filter(o=>!o.got).map(o=>[o.k,Math.round(o.x),Math.round(o.y)]),px:Math.round(PX()),top:Math.round(TOP()),sb:Math.round(SB()),u:S.u}:{},{y:Math.round(y),hold,lives,combo,sw,depth:L().n,haz:haz.length,items:items.length},bossO?{bossHP:bossO.hp}:{})}});

if(window.NWLevelKit)NWLevelKit.apply();})();
