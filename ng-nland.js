/* NUDY WORLD era game: NUDY LAND COASTER v3 (round 3, Oct 19 2026; Ki 2:32 AM: "Better graphics and chucky that's on the runner game"; 2:38 AM: "10 separate levels ... not a fake 10").
The same cut-out the Zone 6 Runner uses (img/nudy-run.webp, face untouched, scale only) rides a lit carnival coaster car through the real Nudy Land park.
Art: layers cut from the Nudy Land art (img/nl-far.webp ferris wheel + coaster in the mist, nl-coaster.webp, nl-wheel.webp, nl-fence.webp the cover's fence line, nl-trees.webp the cover's tree line,
nl-ground.webp the wet road, nl-moon.webp), the cover's own arched NUDY LAND bulb lettering (img/t/nudy-land-title.webp) as the title, and its bulb letters (nl-letters.webp) as pickups that spell NUDY LAND.
10 real levels, each its own scene, grade and twist: 1 Front Gate, 2 Midway After Dark (ticket arcs, bigger hills), 3 Broken Track (collapsing track), 4 Tunnel of Terror (low-roof tunnels),
5 boss Fireworks Show Controller, 6 The Big Drop (lift hills, speed on the drops), 7 Blackout (headlight + string lights only), 8 Rain on Nudy Land (lightning, pop-up barricades),
9 Everything Goes (all of it + rolling barricades), 10 boss Grand Finale Cannon, 11 Haunted Nudy Land (purple/orange, bats, pumpkins).
Each level also switches up at its halfway point (S.half(): lights, bigger hills, failing track, deeper tunnels, total blackout, storm, rolling barricades, boss phase 2) with a lit marquee banner. Test autopilot: window.NLBOT=1 auto-jumps, =2 also can't die (screenshots only).
Gameplay kept: tap to jump / double jump, broken track and barricades, golden tickets; the boss cannon fires shells and loses HP for every ticket grabbed. Levels, cards, level select and saves come from nw-levelkit.js; helpers from ng-core.js. No gore. Websites by Ki. */
(()=>{const C=window.NGC;if(!C)return;const{TAU,R,UI,glow,tone,txtC,img,rr,vgn,base}=C;
const IM={run:img('img/nudy-run.webp?v=1'),far:img('img/nl-far.webp'),coaster:img('img/nl-coaster.webp'),wheel:img('img/nl-wheel.webp'),fence:img('img/nl-fence.webp'),trees:img('img/nl-trees.webp'),ground:img('img/nl-ground.webp'),moon:img('img/nl-moon.webp'),title:img('img/t/nudy-land-title.webp'),sign:img('img/nl-sign.webp?v=1'),let:img('img/nl-letters.webp')};
/* Ki 1:02 PM Oct 19: the car was way out of scale with the holes and gates. Car + Chucky now 63% (CS 1.35), gates and holes sized to the car, and the hitbox is the drawn car: CARB = [x0,x1,lift] boxes in car units (frame+bogies sit on the rail, the tail and the scroll nose ride higher). GATE_W = the barricade's board width. */
const CARB=[[-27,27,0],[-31,-27,6],[27,38,8]],GATE_W=30,RIDER=54;
const ok=i=>i&&i.complete&&i.naturalWidth>0,cv=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w));c.height=Math.max(1,Math.ceil(h));return c};
const LCELL=77,CS=1.35,JV=625,GR=1120,pk=(a,i)=>a[((Math.round(i)%a.length)+a.length)%a.length];
const NAMES=['THE FRONT GATE','MIDWAY AFTER DARK','BROKEN TRACK','TUNNEL OF TERROR','FIREWORKS SHOW','THE BIG DROP','BLACKOUT','RAIN ON NUDY LAND','EVERYTHING GOES','GRAND FINALE','HAUNTED NUDY LAND'];
const BOSSES=['FIREWORKS SHOW CONTROLLER','GRAND FINALE CANNON'];
/* per-level scene + layout. g = grade [r,g,b multipliers, saturation]; sky = 4 stops; L = bulb colours; back = far layer; hill = [amp, freq]; gap/seg = px ranges; twists */
const LV={
 1:{sky:['#07080c','#151b24','#3a3530','#0e1013'],g:[1.2,1.06,.84,1.05],hz:['255,170,90',.26],L:['255,196,110','255,150,60'],back:'far',fence:1,rows:2,hill:[1,1],gap:[72,100],seg:[240,360],obs:.45,h2:{msg:'THE MIDWAY LIGHTS UP',rows:3,obs:.55,hillA:1.4}},
 2:{sky:['#03050d','#0b1430','#22305a','#080a14'],g:[.94,1.02,1.3,1.1],hz:['120,150,255',.2],L:['255,196,110','124,255,58','255,80,90'],back:'coaster',trees:1,fence:1,rows:3,hill:[1.5,1.1],gap:[78,108],seg:[220,340],obs:.5,arcs:1,h2:{msg:'BIGGER HILLS',hillA:2.1}},
 3:{sky:['#0a0303','#1e0a08','#4a1a10','#100605'],g:[1.3,.84,.72,1],hz:['255,70,40',.28],L:['255,90,60','255,190,110'],back:'far',wheel:1,fence:1,rows:1,hill:[1,1],gap:[78,110],seg:[180,290],obs:.4,weak:.45,sparks:1,h2:{msg:'THE TRACK IS FAILING',weak:.7}},
 4:{sky:['#020704','#07160c','#1a3a1c','#050a06'],g:[.78,1.18,.78,.9],hz:['57,255,20',.14],L:['124,255,58','255,214,120'],back:'none',trees:1,fence:1,fenceBig:1,rows:2,hill:[.8,1],gap:[72,100],seg:[340,440],obs:.5,tunnel:.75,fog:'57,255,20',h2:{msg:'DEEPER TUNNELS',tunnel:1,obs:.62}},
 5:{sky:['#0c0302','#2a0a06','#5a2a10','#120604'],g:[1.2,.95,.75,1],hz:['255,120,40',.25],L:['255,196,110','255,90,60'],back:'far',wheel:1,fence:1,rows:2,hill:[1,1],gap:[72,104],seg:[230,350],obs:.45,fwsky:1,h2:{msg:'PHASE 2 · DOUBLE SHELLS'}},
 6:{sky:['#0c0610','#2a1430','#7a3a30','#140a0c'],g:[1.15,.85,1,1.05],hz:['255,120,80',.24],L:['255,170,90','255,110,180'],back:'coasterBig',fence:0,rows:1,hill:[.6,1],big:2.2,gap:[70,96],seg:[280,400],obs:.35,drop:1,h2:{msg:'THE BIGGEST DROP',bigA:3}},
 7:{sky:['#010102','#04060a','#0c1016','#020203'],g:[.6,.62,.7,.6],hz:['255,190,120',.05],L:['255,196,110','255,150,60'],back:'far',fence:1,rows:3,hill:[1.1,1],gap:[74,104],seg:[230,350],obs:.5,dark:1,h2:{msg:'TOTAL BLACKOUT',dark:2,rows:0}},
 8:{sky:['#05080c','#141c26','#323e4a','#0a0e12'],g:[.85,.95,1.1,.55],hz:['170,200,255',.12],L:['255,214,140','255,150,60'],back:'far',fence:1,rows:2,hill:[1.2,1.1],gap:[74,104],seg:[230,350],obs:.5,rain:1,pop:1,h2:{msg:'THE STORM HITS',storm:1,obs:.62}},
 9:{sky:['#060a04','#15200e','#4a4a1c','#0a0c06'],g:[1.1,1.1,.75,1],hz:['200,255,90',.18],L:['124,255,58','255,214,120','255,90,60'],back:'coaster',wheel:1,trees:1,fence:1,rows:2,hill:[1.6,1.1],gap:[76,108],seg:[210,340],obs:.55,weak:.25,tunnel:.3,pop:1,slide:1,fog:'200,255,90',h2:{msg:'ROLLING BARRICADES',slide:1,obs:.7}},
 10:{sky:['#0c0802','#2a1e06','#6a5014','#140e04'],g:[1.25,1.08,.7,1.1],hz:['255,214,120',.3],L:['255,226,140','255,170,60','255,250,220'],back:'far',wheel:1,trees:1,fence:1,rows:3,hill:[1.2,1],gap:[74,106],seg:[230,350],obs:.5,fwsky:1,h2:{msg:'PHASE 2 · FINALE BARRAGE'}},
 11:{sky:['#0a0314','#1d0a2e','#4a1d3a','#1a0812'],g:[1.05,.6,1.25,1.2],hz:['255,110,30',.24],L:['255,140,40','190,90,255'],back:'far',wheel:1,fence:1,rows:2,hill:[1.1,1],gap:[72,100],seg:[230,350],obs:.45,hal:1,fog:'150,50,170',h2:{msg:'THE BATS ARE OUT',bats:16}}};

base('nland',S=>{let p,seg,obs,tk,v,scroll,jumps,bombs=[],bT=1.5,boss=null,lets=[],li=0,got=[],letT=4,cache={},ckey='',bats=[],fw=[],bounce=0,lean=0,wheelA=0,combo=0,comboT=0,tun=[],rain=[],ltn=0,ltnT=4,sparks=0;
 let cfC=null,h2on=false,msg=null,amp={a:[1,0],b:[1,0],sw:-1e9};
 const half=()=>S.half?S.half():false,base_=()=>LV[Math.max(1,Math.min(11,S.lv||1))];
 const cf=()=>{if(!cfC){const b=base_();cfC=h2on&&b.h2?Object.assign({},b,b.h2):b}return cfC},GB=()=>S.H*.70,PX=()=>S.W*.27,HA=()=>14*S.u;
 /* hill heights ramp in world space ahead of the screen when a level or its switch-up changes them, so the track never jumps under the car */
 function target(){const b=base_(),h=h2on&&b.h2?b.h2:{};return[h.hillA!=null?h.hillA:b.hill[0],h.bigA!=null?h.bigA:(b.big||0)]}
 function ramp(){const w=scroll+PX(),cur=ampAt(w);amp={a:cur,b:target(),sw:scroll+S.W*1.15}}
 function ampAt(w){const k=Math.max(0,Math.min(1,(w-amp.sw)/(240*S.u)));return[amp.a[0]+(amp.b[0]-amp.a[0])*k,amp.a[1]+(amp.b[1]-amp.a[1])*k]}
 /* the track's hills live in world space so they scroll with it */
 const gy=X=>{const w=X+scroll,a=ampAt(w);return GB()+(Math.sin(w*.0105)*HA()+Math.sin(w*.0037+1.3)*HA()*1.25)*a[0]+Math.sin(w*.0019+.4)*HA()*a[1]};
 const slope=X=>Math.atan2(gy(X+5*S.u)-gy(X-5*S.u),10*S.u);
 function reset(){h2on=false;cfC=null;msg=null;const tg=target();amp={a:tg,b:tg,sw:-1e9};p={y:0,vy:0,on:true};seg=[{x:-50,w:S.W*1.6}];obs=[];tk=[];lets=[];tun=[];v=170*S.u;scroll=0;jumps=0;bombs=[];bT=1.5;fw=[];bounce=0;lean=0;combo=0;comboT=0;li=0;got=[];letT=R(3,6);p.y=gy(PX());let x=S.W*1.55;while(x<S.W*3)x=gen(x);mkBoss();
  bats=[];for(let i=0;i<7;i++)bats.push({x:R(0,S.W),y:R(.12,.5)*S.H,v:R(30,70),ph:R(0,9),s:R(.7,1.2)});rain=[];for(let i=0;i<110;i++)rain.push({x:R(0,S.W),y:R(0,S.H),v:R(.8,1.2)});ltnT=R(2,4)}
 function mkBoss(){boss=S.boss()?{hp:S.lv===10?16:10,m:S.lv===10?16:10,hit:0,dead:0,fire:0,y:0,p2:0}:null}
 function gen(x){const L=cf(),u=S.u,gap=R(L.gap[0],L.gap[1])*.92*u,w=R(L.seg[0],L.seg[1])*u,s={x:x+gap,w};seg.push(s);
  if(L.weak&&Math.random()<L.weak&&w<260*u)s.weak=1;
  let tunnel=null;if(L.tunnel&&!s.weak&&w>270*u&&Math.random()<L.tunnel){const tw=Math.min(w-150*u,R(120,210)*u);tunnel={x:s.x+R(40*u,Math.max(41*u,w-tw-100*u)),w:tw};tun.push(tunnel)}
  /* gates sit only where the car can land before them and take off again: 170u clear after a hole, 80u before the next, never inside a tunnel (its roof caps the jump) */
  const inTun=X=>tunnel&&X>tunnel.x-70*u&&X<tunnel.x+tunnel.w+70*u,z0=s.x+(L.drop?330:250)*u,z1=s.x+w-150*u;
  if(Math.random()<L.obs&&z1>z0){const ox=R(z0,z1);if(!inTun(ox)){const o={x:ox,h:R(26,S.lv<=2?30:34)*u,ph:R(0,9)};if(L.pop&&Math.random()<.5)o.pop=1;if(L.slide&&!o.pop&&Math.random()<.4)o.slide=1;obs.push(o);
   const o2x=ox+R(320,370)*u;if((S.lv>=6||L.tunnel)&&o2x<z1&&!inTun(o2x)&&Math.random()<.5&&!o.slide)obs.push({x:o2x,h:R(24,30)*u,ph:R(0,9),pop:L.pop&&Math.random()<.5?1:0})}}
  const tn=S.boss()?.85:.7,tb=R(36,56);for(let i=0;i<3;i++)if(Math.random()<tn){const tx=x+gap+w*(.2+i*.28);let dy=tb+(i===1?R(16,30):0);if(inTun(tx))dy=Math.min(dy,54);tk.push({x:tx,dy:dy*u,got:0,ph:R(0,9)})}
  /* L2 / arcs: a rainbow of tickets over the gap you must jump */
  if(L.arcs&&gap>84*u)for(let i=0;i<5;i++){const k=i/4;tk.push({x:x-10*u+(gap+20*u)*k,dy:(36+64*Math.sin(k*Math.PI))*u,got:0,ph:i,arc:1})}
  return x+gap+w}
 function ground(X){return seg.some(s=>!s.gone&&X>s.x&&X<s.x+s.w)}
 const segAt=X=>seg.find(s=>!s.gone&&X>s.x&&X<s.x+s.w);
 const tunAt=X=>tun.find(t=>X>t.x&&X<t.x+t.w);
 function jump(){if(p.on||jumps<1){if(!p.on)jumps++;p.vy=-JV*S.u;p.on=false;bounce=-.25;tone(500,.07,'triangle',.05,760);S.P.burst(PX()-12*S.u,p.y,['#ffcf8a','#c8702e','#fff'],10,130*S.u,300*S.u)}}
 function level(){h2on=false;cfC=null;mkBoss();ckey='';ramp();msg=null}
 /* ---------- cached art (graded per level with pixel maths, works on every phone browser) ---------- */
 function grade(c,g){const q=c.getContext('2d');let d;try{d=q.getImageData(0,0,c.width,c.height)}catch(e){return c}const a=d.data,[mr,mg,mb,sat]=g;for(let i=0;i<a.length;i+=4){const l=a[i]*.3+a[i+1]*.59+a[i+2]*.11;a[i]=Math.min(255,(l+(a[i]-l)*sat)*mr);a[i+1]=Math.min(255,(l+(a[i+1]-l)*sat)*mg);a[i+2]=Math.min(255,(l+(a[i+2]-l)*sat)*mb)}q.putImageData(d,0,0);return c}
 function tileLayer(i,h,g){const k=h/i.naturalHeight,w=Math.round(i.naturalWidth*k),c=cv(w*2,h),q=c.getContext('2d');q.drawImage(i,0,0,w,h);q.save();q.translate(w*2,0);q.scale(-1,1);q.drawImage(i,0,0,w,h);q.restore();return grade(c,g)}
 function one(i,h,g){const w=h*i.naturalWidth/i.naturalHeight,c=cv(w,h);c.getContext('2d').drawImage(i,0,0,w,h);return grade(c,g)}
 function build(){const W=S.W,H=S.H,u=S.u,L=cf(),key=W+'x'+H+':'+S.lv;if(ckey===key&&cache.full)return;const keep=ckey.split(':')[0]===W+'x'+H?cache:{};cache={tk:keep.tk,pk:keep.pk,title:keep.title};ckey=key;let full=true;
  {const c=cv(W,H),q=c.getContext('2d'),g=q.createLinearGradient(0,0,0,H);g.addColorStop(0,L.sky[0]);g.addColorStop(.42,L.sky[1]);g.addColorStop(.66,L.sky[2]);g.addColorStop(1,L.sky[3]);q.fillStyle=g;q.fillRect(0,0,W,H);
   q.globalCompositeOperation='lighter';glow(q,W*.3,H*.6,W*.75,`rgba(${L.hz[0]},${L.hz[1]})`);glow(q,W*.85,H*.52,W*.5,`rgba(${L.hz[0]},${L.hz[1]*.6})`);q.globalCompositeOperation='source-over';
   if(ok(IM.moon)&&!L.fwsky){const m=W*.17,mx=W*.84,my=H*.31;q.globalCompositeOperation='lighter';glow(q,mx,my,m*1.6,L.hal?'rgba(255,140,40,.35)':'rgba(220,230,255,.2)');q.globalCompositeOperation='source-over';q.drawImage(one(IM.moon,m,L.hal?[1.3,.7,.3,1]:L.g),mx-m/2,my-m/2,m,m)}else if(!ok(IM.moon))full=false;
   cache.sky=c}
  const need=(k,i,h)=>{if(ok(i))cache[k]=tileLayer(i,h,L.g);else full=false};
  if(L.back==='far')need('far',IM.far,H*.30);if(L.back==='coaster')need('far',IM.coaster,H*.30);if(L.back==='coasterBig')need('far',IM.coaster,H*.5);
  if(L.trees)need('trees',IM.trees,H*.16);if(L.fence)need('fence',IM.fence,H*(L.fenceBig?.40:.30));need('ground',IM.ground,H*.2);
  if(L.wheel){if(ok(IM.wheel))cache.wheel=one(IM.wheel,H*.38,L.g);else full=false}
  if(!cache.title&&ok(IM.sign)){/* Ki 4:03 AM "whole nudy land sign": the whole arched sign cut from the cover (every letter, the full D), feathered into the sky */const tw=Math.min(W*.9,W-24),th=tw*IM.sign.naturalHeight/IM.sign.naturalWidth,c=cv(tw+40,th+40),q=c.getContext('2d');q.shadowColor='rgba(0,0,0,.6)';q.shadowBlur=10;q.shadowOffsetY=3;q.drawImage(IM.sign,20,20,tw,th);cache.title=c}else if(!cache.title)full=false;
  if(!cache.tk){const w=30*u*1.15,h=17*u*1.15,c=cv(w+8,h+8),q=c.getContext('2d');q.translate(4,4);q.shadowColor='rgba(0,0,0,.6)';q.shadowBlur=5*u;q.shadowOffsetY=2*u;const g=q.createLinearGradient(0,0,w,h);g.addColorStop(0,'#fff1b0');g.addColorStop(.35,'#f2c14a');g.addColorStop(.7,'#b67a12');g.addColorStop(1,'#ffe08a');q.fillStyle=g;const n=3.4*u;q.beginPath();q.moveTo(n,0);q.lineTo(w-n,0);q.arc(w,0,n,Math.PI,Math.PI/2,true);q.lineTo(w,h-n);q.arc(w,h,n,-Math.PI/2,Math.PI,true);q.lineTo(n,h);q.arc(0,h,n,0,-Math.PI/2,true);q.lineTo(0,n);q.arc(0,0,n,Math.PI/2,0,true);q.closePath();q.fill();q.shadowColor='transparent';
   q.strokeStyle='rgba(110,60,8,.75)';q.lineWidth=.8*u;q.strokeRect(2.8*u,2.8*u,w-5.6*u,h-5.6*u);q.fillStyle='rgba(110,60,8,.6)';for(let y=3*u;y<h-2*u;y+=2.4*u){q.beginPath();q.arc(w*.74,y,.55*u,0,TAU);q.fill()}
   q.fillStyle='#6a3608';q.font=`${6.2*u}px ${UI}`;q.textAlign='center';q.textBaseline='middle';q.fillText('ADMIT',w*.38,h*.37);q.fillText('ONE',w*.38,h*.68);star(q,w*.87,h*.5,2.8*u);cache.tk=c}
  if(!cache.pk){const r=12*u,c=cv(r*2.6,r*2.6),q=c.getContext('2d');q.translate(r*1.3,r*1.4);q.shadowColor='rgba(0,0,0,.6)';q.shadowBlur=5*u;q.shadowOffsetY=2*u;for(const [dx,s] of [[-.45,.62],[.45,.62],[0,.7]]){const g=q.createRadialGradient(dx*r-r*.15,-r*.25,1,dx*r,0,r*.9);g.addColorStop(0,'#ffc070');g.addColorStop(.6,'#f07a14');g.addColorStop(1,'#8a3a04');q.fillStyle=g;q.beginPath();q.ellipse(dx*r,0,r*s,r*.82,0,0,TAU);q.fill()}q.shadowColor='transparent';
   q.fillStyle='#3b6a12';rr(q,-r*.12,-r*1.12,r*.24,r*.4,r*.08);q.fill();q.fillStyle='#ffe28a';q.beginPath();q.moveTo(-r*.5,-r*.2);q.lineTo(-r*.2,-r*.2);q.lineTo(-r*.35,-r*.48);q.closePath();q.moveTo(r*.5,-r*.2);q.lineTo(r*.2,-r*.2);q.lineTo(r*.35,-r*.48);q.closePath();q.fill();q.beginPath();q.moveTo(-r*.55,r*.15);q.quadraticCurveTo(0,r*.65,r*.55,r*.15);q.lineTo(r*.3,r*.3);q.lineTo(r*.15,r*.18);q.lineTo(0,r*.32);q.lineTo(-r*.15,r*.18);q.lineTo(-r*.3,r*.3);q.closePath();q.fill();cache.pk=c}
  cache.full=full}
 function star(q,X,Y,s){q.beginPath();for(let i=0;i<8;i++){const a=i/8*TAU-Math.PI/2,r=i%2?s*.38:s;q.lineTo(X+Math.cos(a)*r,Y+Math.sin(a)*r)}q.closePath();q.fill()}
 function layer(x,c,par,yb,a){if(!c)return;const w=c.width,o=((scroll*par)%w+w)%w;x.globalAlpha=a==null?1:a;for(let X=-o;X<S.W;X+=w)x.drawImage(c,Math.floor(X),Math.floor(yb-c.height));x.globalAlpha=1}
 /* carnival string lights: wires swag between poles, bulbs glow and chase */
 function lights(x,par,y0,sag,sp,br,a,big){const W=S.W,u=S.u,t=S.t,L=cf().L,o=((scroll*par)%sp+sp)%sp;x.save();
  x.strokeStyle=`rgba(20,14,10,${.8*a})`;x.lineWidth=(big?1.6:1)*u;x.beginPath();for(let X=-o-sp;X<W+sp;X+=sp){x.moveTo(X,y0);x.quadraticCurveTo(X+sp/2,y0+sag*2,X+sp,y0)}x.stroke();
  x.globalCompositeOperation='lighter';const n=7;for(let X=-o-sp;X<W+sp;X+=sp){const id=Math.round((X+o+scroll*par)/sp);for(let i=1;i<n;i++){const k=i/n,bx=X+sp*k,by=y0+sag*4*k*(1-k)+br*.6,on=.55+.45*Math.sin(t*5-(id*n+i)*.9),col=pk(L,id*n+i);glow(x,bx,by,br*(big?3.4:2.6),`rgba(${col},${.55*a*on})`);x.fillStyle=`rgba(255,240,210,${a*(.5+.5*on)})`;x.beginPath();x.arc(bx,by,br*.42,0,TAU);x.fill()}}x.restore()}
 /* ---------- the coaster track: two steel rails, wooden ties, truss supports ---------- */
 function track(x){const u=S.u,H=S.H,t=S.t,Lc=cf(),hal=Lc.hal,st=6*u;
  /* the holes read as holes: a dark drop under every break in the track (Ki 1:02 PM Oct 19) */
  {const live=seg.filter(s=>!s.gone).sort((a,b)=>a.x-b.x);for(let i=0;i<live.length-1;i++){const a=live[i].x+live[i].w,b=live[i+1].x;if(b-a<4*u||b<-20||a>S.W+20)continue;const ym=gy((a+b)/2),g=x.createLinearGradient(0,ym-6*u,0,ym+90*u);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.15,'rgba(0,0,0,.55)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(a+2*u,ym-6*u,b-a-4*u,96*u)}}
  for(const s of seg){if(s.x>S.W+20||s.x+s.w<-20)continue;const a=Math.max(s.x,-20),b=Math.min(s.x+s.w,S.W+20),dy=s.dy||0;x.save();if(s.gone){x.translate((a+b)/2,gy((a+b)/2));x.rotate(s.rot||0);x.translate(-(a+b)/2,-gy((a+b)/2)+dy)}else if(s.shk)x.translate(Math.sin(t*70)*1.5*u*s.shk,Math.cos(t*60)*u*s.shk);
   const G=X=>gy(X);
   if(!s.gone){const bs=34*u,f0=Math.ceil((a+scroll)/bs)*bs-scroll;x.strokeStyle=hal?'#2a1530':'#2b1d15';x.lineWidth=3.2*u;x.beginPath();for(let X=f0;X<=b;X+=bs){x.moveTo(X,G(X)+8*u);x.lineTo(X,H)}x.stroke();
    x.strokeStyle='rgba(170,110,70,.33)';x.lineWidth=1*u;x.beginPath();for(let X=f0;X<=b;X+=bs){x.moveTo(X+1.6*u,G(X)+9*u);x.lineTo(X+1.6*u,H)}x.stroke();
    x.strokeStyle=hal?'rgba(60,30,70,.95)':'rgba(66,44,30,.95)';x.lineWidth=1.6*u;x.beginPath();for(let X=f0;X+bs<=b+.1;X+=bs){const y1=G(X)+12*u,y2=G(X+bs)+12*u;for(let r=0;r<3;r++){const d=r*30*u;x.moveTo(X,y1+d);x.lineTo(X+bs,y2+d+30*u);x.moveTo(X+bs,y2+d);x.lineTo(X,y1+d+30*u);x.moveTo(X,y1+d+30*u);x.lineTo(X+bs,y2+d+30*u)}}x.stroke()}
   x.lineCap='butt';x.lineJoin='round';x.strokeStyle=hal?'#2e1838':'#3a2618';x.lineWidth=7*u;x.beginPath();for(let X=a;X<=b;X+=st)x.lineTo(X,G(X)+7*u);x.lineTo(b,G(b)+7*u);x.stroke();
   x.strokeStyle='rgba(230,160,90,.35)';x.lineWidth=1*u;x.beginPath();for(let X=a;X<=b;X+=st)x.lineTo(X,G(X)+4*u);x.stroke();
   const ts=9*u,t0=Math.ceil((a+scroll)/ts)*ts-scroll;for(let X=t0;X<=b;X+=ts){const k=Math.round((X+scroll)/ts);if(s.weak&&k%3===0)continue;const y=G(X);x.fillStyle=s.weak?(k%2?'#8a6a4a':'#6a5038'):hal?(k%2?'#5a2e4a':'#4a2440'):(k%2?'#7a4a2a':'#674026');x.fillRect(X-1.8*u,y-1.5*u,3.6*u,8*u);x.fillStyle='rgba(255,210,150,.25)';x.fillRect(X-1.8*u,y-1.5*u,3.6*u,1*u)}
   if(s.weak){x.strokeStyle='rgba(20,10,5,.9)';x.lineWidth=1.2*u;x.beginPath();for(let X=a+20*u;X<b-10*u;X+=37*u){const y=G(X);x.moveTo(X,y+1*u);x.lineTo(X+3*u,y+6*u);x.lineTo(X+1*u,y+10*u)}x.stroke()}
   x.strokeStyle='#59616b';x.lineWidth=2.4*u;x.beginPath();for(let X=a;X<=b;X+=st)x.lineTo(X,G(X)-2.6*u);x.lineTo(b,G(b)-2.6*u);x.stroke();
   x.strokeStyle=s.weak?'#9a8f84':'#aeb7c1';x.lineWidth=3.2*u;x.beginPath();for(let X=a;X<=b;X+=st)x.lineTo(X,G(X)+.6*u);x.lineTo(b,G(b)+.6*u);x.stroke();
   x.strokeStyle=hal?'rgba(255,170,90,.8)':'rgba(255,226,170,.75)';x.lineWidth=1*u;x.beginPath();for(let X=a;X<=b;X+=st)x.lineTo(X,G(X)-.6*u);x.stroke();
   if(!s.weak&&!s.gone){x.save();x.globalCompositeOperation='lighter';const L=Lc.L,ls=26*u,l0=Math.ceil((a+scroll)/ls)*ls-scroll;for(let X=l0;X<=b;X+=ls){const id=Math.round((X+scroll)/ls),on=(Math.floor(t*6)+id)%4===0?1:.35;glow(x,X,G(X)+7*u,7*u,`rgba(${pk(L,id)},${.8*on})`);x.fillStyle=`rgba(255,240,200,${on})`;x.beginPath();x.arc(X,G(X)+7*u,1.3*u,0,TAU);x.fill()}x.restore()}
   if(!s.gone)for(const [E,dir] of [[s.x,-1],[s.x+s.w,1]]){if(E<-30||E>S.W+30)continue;const y=G(E);x.strokeStyle='#aeb7c1';x.lineWidth=2.6*u;x.beginPath();x.moveTo(E,y+.6*u);x.quadraticCurveTo(E+dir*7*u,y+2*u,E+dir*9*u,y+11*u);x.stroke();x.strokeStyle='#59616b';x.lineWidth=2*u;x.beginPath();x.moveTo(E,y-2.6*u);x.quadraticCurveTo(E+dir*5*u,y,E+dir*4*u,y+8*u);x.stroke();
    for(let k=0;k<4;k++){x.fillStyle=k%2?'#f3ead8':'#c8231a';x.fillRect(E-1.8*u,y-(k+1)*4*u,3.6*u,4*u)}const on=.5+.5*Math.sin(t*8+E*.01);x.save();x.globalCompositeOperation='lighter';glow(x,E,y-17*u,14*u,`rgba(255,60,40,${.8*on})`);if(Lc.sparks&&Math.random()<.25)S.P.burst(E+dir*8*u,y+10*u,['#fff6c0','#ffb43a'],2,90*u,500*u);x.restore();x.fillStyle=`rgba(255,${120+80*on},${90+60*on},1)`;x.beginPath();x.arc(E,y-18*u,2.6*u,0,TAU);x.fill()}
   x.restore()}}
 /* tunnel of terror: plank wall behind, bulb-lit portals, low roof */
 const roof=X=>gy(X)-138*S.u;
 function tunnelBack(x,tn){const u=S.u,a=tn.x,b=tn.x+tn.w;if(b<-40||a>S.W+40)return;x.save();x.beginPath();x.moveTo(a,gy(a)+10*u);for(let X=a;X<=b;X+=8*u)x.lineTo(X,roof(X));x.lineTo(b,roof(b));x.lineTo(b,gy(b)+10*u);x.closePath();const g=x.createLinearGradient(0,roof(a),0,gy(a));g.addColorStop(0,'#0c0806');g.addColorStop(1,'#241510');x.fillStyle=g;x.fill();x.clip();x.strokeStyle='rgba(0,0,0,.55)';x.lineWidth=1*u;for(let k=0;k<6;k++){x.beginPath();for(let X=a;X<=b;X+=8*u)x.lineTo(X,roof(X)+k*19*u+10*u);x.stroke()}
  x.globalCompositeOperation='lighter';glow(x,(a+b)/2,(gy(a)+roof(a))/2,tn.w*.5,`rgba(${cf().fog||'255,120,60'},.12)`);x.restore()}
 function tunnelFront(x,tn){const u=S.u,t=S.t,L=cf().L;for(const E of [tn.x,tn.x+tn.w]){if(E<-40||E>S.W+40)continue;const y=gy(E),r=roof(E);x.fillStyle='#3a2416';x.fillRect(E-5*u,r-6*u,10*u,y-r+12*u);x.fillStyle='rgba(255,200,140,.25)';x.fillRect(E-5*u,r-6*u,2*u,y-r+12*u)}
  const a=tn.x,b=tn.x+tn.w;if(b<-40||a>S.W+40)return;x.fillStyle='#4a2c18';x.beginPath();x.moveTo(a-8*u,roof(a)-12*u);for(let X=a;X<=b;X+=8*u)x.lineTo(X,roof(X)-12*u);x.lineTo(b+8*u,roof(b)-12*u);x.lineTo(b+8*u,roof(b));for(let X=b;X>=a;X-=8*u)x.lineTo(X,roof(X));x.lineTo(a-8*u,roof(a));x.closePath();x.fill();
  x.save();x.globalCompositeOperation='lighter';for(let X=a;X<=b;X+=14*u){const id=Math.round((X+scroll)/(14*u)),on=(Math.floor(t*7)+id)%3===0?1:.45;glow(x,X,roof(X)-6*u,8*u,`rgba(${pk(L,id)},${.75*on})`);x.fillStyle=`rgba(255,244,210,${on})`;x.beginPath();x.arc(X,roof(X)-6*u,1.4*u,0,TAU);x.fill()}x.restore()}
 /* wooden sawhorse barricade, hazard boards, blinking lamp. pop = rises out of the track; slide = rolls at you */
 function oh(o){return o.pop?o.h*Math.max(0,Math.min(1,o.up||0)):o.h}
/* the drawn car against the drawn board: a box of the car overlaps the board's width and sits below the board's top */
function carHits(X,o,h){const u=S.u,gw=GATE_W*.55*u,top=gy(o.x)-h;for(const b of CARB){const a0=X+b[0]*CS*u,a1=X+b[1]*CS*u;if(a1>o.x-gw&&a0<o.x+gw&&p.y-b[2]*CS*u>top)return true}return false}
 function barricade(x,o){const u=S.u,y=gy(o.x),X=o.x,hal=cf().hal;if(o.pop&&(o.up||0)<.05){x.save();x.globalCompositeOperation='lighter';glow(x,X,y-3*u,12*u,`rgba(255,60,40,${.5+.5*Math.sin(S.t*12)})`);x.restore();return}
  /* Ki 1:02 PM Oct 19: a real barricade sized to the car (GATE_W wide, 32-40u boards + the light, vs the car's 43u body): two striped boards on posts, a flashing light on top. Its board top is exactly the hitbox top (carHits). */
  const h=oh(o),w=GATE_W*u,bh=Math.max(7*u,h*.28),col=hal?'#e8650e':o.slide?'#e8b020':'#d0261a';x.save();x.translate(X,y);x.fillStyle='rgba(0,0,0,.4)';x.beginPath();x.ellipse(0,1*u,w*.75,3*u,0,0,TAU);x.fill();
  x.lineCap='round';for(const px of [-w*.36,w*.36]){x.strokeStyle='#2a2d33';x.lineWidth=3.4*u;x.beginPath();x.moveTo(px,0);x.lineTo(px,-h+1*u);x.stroke();x.strokeStyle='rgba(220,228,236,.45)';x.lineWidth=1*u;x.beginPath();x.moveTo(px-.8*u,-1*u);x.lineTo(px-.8*u,-h+2*u);x.stroke();x.strokeStyle='#2a2d33';x.lineWidth=2.6*u;x.beginPath();x.moveTo(px-5*u,-.5*u);x.lineTo(px+5*u,-.5*u);x.stroke()}
  if(o.slide){x.fillStyle='#16181c';for(const wx of [-w*.36-4*u,-w*.36+4*u,w*.36-4*u,w*.36+4*u]){x.beginPath();x.arc(wx,-1.5*u,2.4*u,0,TAU);x.fill()}}
  const board=(by,bw,bhh)=>{x.save();rr(x,-bw/2,by,bw,bhh,1.6*u);x.clip();x.fillStyle='#f6efe0';x.fillRect(-bw/2,by,bw,bhh);x.fillStyle=col;const st=7*u;for(let k=-bw;k<bw;k+=st){x.beginPath();x.moveTo(k,by+bhh);x.lineTo(k+st*.5,by+bhh);x.lineTo(k+st*.5+bhh,by);x.lineTo(k+bhh,by);x.closePath();x.fill()}const g=x.createLinearGradient(0,by,0,by+bhh);g.addColorStop(0,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(0,0,0,.35)');x.fillStyle=g;x.fillRect(-bw/2,by,bw,bhh);x.restore();x.strokeStyle='rgba(20,10,5,.85)';x.lineWidth=1.1*u;rr(x,-bw/2,by,bw,bhh,1.6*u);x.stroke()};
  board(-h,w*1.1,bh);if(h>16*u)board(-h*.52,w*.96,bh*.8);
  const on=.5+.5*Math.sin(S.t*8+o.ph);x.fillStyle='#1c1e22';rr(x,-3.2*u,-h-5.5*u,6.4*u,5.5*u,1.2*u);x.fill();x.globalCompositeOperation='lighter';glow(x,0,-h-7*u,20*u,hal?`rgba(190,90,255,${.9*on})`:`rgba(255,160,30,${.9*on})`);x.globalCompositeOperation='source-over';x.fillStyle=`rgba(255,${190+50*on},${90+90*on},1)`;x.beginPath();x.arc(0,-h-7*u,3.2*u,0,TAU);x.fill();x.fillStyle='rgba(255,255,255,.8)';x.beginPath();x.arc(-1*u,-h-8*u,1*u,0,TAU);x.fill();x.restore()}
/* the coaster car with the runner's cut-out riding it */
 function car(x){const u=S.u,X=PX(),t=S.t,hal=cf().hal;const ang=lean,sq=1+bounce*.35;x.save();x.translate(X,p.y);x.rotate(ang);x.scale(CS,CS);
  /* Ki 4:02 AM "Better carnival car": a vintage park coaster car (scroll nose, red and gold paint, chrome trim, padded seat, lap bar, bogie wheels on the rail, marquee bulbs). Chucky still rides it, scale only. */
  x.fillStyle='rgba(0,0,0,.4)';x.beginPath();x.ellipse(0,1*u,32*u,3*u,0,0,TAU);x.fill();x.scale(1/sq,sq);
  x.save();x.globalCompositeOperation='lighter';const bg=x.createLinearGradient(36*u,0,140*u,0);bg.addColorStop(0,'rgba(255,214,140,.38)');bg.addColorStop(1,'rgba(255,214,140,0)');x.fillStyle=bg;x.beginPath();x.moveTo(36*u,-15*u);x.lineTo(150*u,-36*u);x.lineTo(150*u,12*u);x.lineTo(36*u,-9*u);x.closePath();x.fill();x.restore();
  const P1=hal?['#ff9a3a','#a0359a','#3a0c44','#1c0622']:['#ff5a40','#cf2216','#7a0b07','#3a0403'],GOLD=c=>{const g=x.createLinearGradient(0,-36*u,0,0);g.addColorStop(0,'#fff3b8');g.addColorStop(.35,'#f0c24a');g.addColorStop(.7,'#a8700e');g.addColorStop(1,'#ffe08a');return g},CHR=()=>{const g=x.createLinearGradient(0,-36*u,0,-2*u);g.addColorStop(0,'#ffffff');g.addColorStop(.3,'#b9c3cc');g.addColorStop(.55,'#5d6670');g.addColorStop(.8,'#e6edf3');g.addColorStop(1,'#7c8690');return g};
  /* padded seat back behind the rider */
  x.save();rr(x,-29*u,-40*u,11*u,24*u,4*u);const sg=x.createLinearGradient(-29*u,0,-18*u,0);sg.addColorStop(0,P1[3]);sg.addColorStop(.45,P1[1]);sg.addColorStop(1,P1[2]);x.fillStyle=sg;x.fill();x.strokeStyle=GOLD();x.lineWidth=1.2*u;x.stroke();x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=.8*u;x.beginPath();x.moveTo(-23.5*u,-37*u);x.lineTo(-23.5*u,-19*u);x.stroke();x.fillStyle='rgba(255,255,255,.18)';rr(x,-27.5*u,-38.5*u,3*u,20*u,1.5*u);x.fill();x.restore();
  if(ok(IM.run)){const hg=64*u,wd=hg*IM.run.naturalWidth/IM.run.naturalHeight,rb=Math.sin(t*9)*.9*u+(p.on?0:-2*u);x.save();x.beginPath();x.rect(-60*u,-140*u,120*u,134*u);x.clip();x.translate(-2*u,-14*u+rb);x.rotate(-ang*.5+(p.on?Math.sin(t*4.5)*.04:-.08)+bounce*.3);x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=6*u;x.drawImage(IM.run,-wd/2,-hg*.62,wd,hg);x.restore()}
  /* under-frame and the two bogies riding the rail: running wheel on top, up-stop wheel under the rail */
  x.fillStyle='#1d2026';rr(x,-27*u,-7*u,54*u,4*u,1.5*u);x.fill();x.strokeStyle='rgba(200,210,220,.35)';x.lineWidth=.6*u;x.beginPath();x.moveTo(-26*u,-6.4*u);x.lineTo(26*u,-6.4*u);x.stroke();
  for(const wx of [-17*u,17*u]){x.fillStyle='#2a2e35';rr(x,wx-7.5*u,-8*u,15*u,13*u,2.5*u);x.fill();x.strokeStyle='#8d96a1';x.lineWidth=.7*u;x.stroke();
   for(const[wy,wr]of[[-1.2*u,4.6*u],[3.6*u,2.2*u]]){x.fillStyle='#121418';x.beginPath();x.arc(wx,wy,wr,0,TAU);x.fill();x.strokeStyle='#3a3f47';x.lineWidth=1*u;x.stroke();x.fillStyle=CHR();x.beginPath();x.arc(wx,wy,wr*.5,0,TAU);x.fill();x.strokeStyle='#e6edf3';x.lineWidth=.7*u;x.beginPath();for(let k=0;k<4;k++){const a=wheelA*(wr>3*u?1:2)+k*TAU/4;x.moveTo(wx+Math.cos(a)*wr*.25,wy+Math.sin(a)*wr*.25);x.lineTo(wx+Math.cos(a)*wr*.85,wy+Math.sin(a)*wr*.85)}x.stroke()}}
  /* the body: rounded tail, low cockpit, the front sweeping up into a scroll nose */
  const body=()=>{x.beginPath();x.moveTo(-28*u,-5*u);x.lineTo(24*u,-5*u);x.quadraticCurveTo(32*u,-5*u,34*u,-11*u);x.bezierCurveTo(37*u,-18*u,41*u,-27*u,37*u,-32*u);x.bezierCurveTo(34*u,-36*u,28*u,-35*u,27*u,-31*u);x.bezierCurveTo(26*u,-27*u,30*u,-25*u,31*u,-28*u);x.bezierCurveTo(29*u,-26*u,25*u,-24*u,22*u,-21*u);x.lineTo(-16*u,-21*u);x.quadraticCurveTo(-19*u,-21*u,-21*u,-26*u);x.quadraticCurveTo(-24*u,-32*u,-29*u,-30*u);x.quadraticCurveTo(-32*u,-28*u,-31*u,-20*u);x.lineTo(-31*u,-9*u);x.quadraticCurveTo(-31*u,-5*u,-28*u,-5*u);x.closePath()};
  body();const g=x.createLinearGradient(0,-34*u,0,-5*u);g.addColorStop(0,P1[0]);g.addColorStop(.35,P1[1]);g.addColorStop(.8,P1[2]);g.addColorStop(1,P1[3]);x.fillStyle=g;x.fill();
  x.save();body();x.clip();const gl=x.createLinearGradient(0,-24*u,0,-15*u);gl.addColorStop(0,'rgba(255,255,255,.42)');gl.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gl;x.fillRect(-32*u,-24*u,66*u,9*u);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(-32*u,-9*u,66*u,4*u);
   x.strokeStyle=GOLD();x.lineWidth=1.1*u;x.beginPath();x.moveTo(-29*u,-17.5*u);x.lineTo(30*u,-17.5*u);x.moveTo(-29*u,-8*u);x.lineTo(31*u,-8*u);x.stroke();x.restore();
  body();x.strokeStyle=CHR();x.lineWidth=1.7*u;x.stroke();
  /* gold scroll on the nose and a leaf curl on the tail */
  x.strokeStyle=GOLD();x.lineWidth=1.5*u;x.lineCap='round';x.beginPath();x.moveTo(35*u,-14*u);x.bezierCurveTo(38*u,-22*u,37*u,-29*u,33*u,-30*u);x.bezierCurveTo(30*u,-31*u,29.5*u,-28*u,31.5*u,-27.5*u);x.stroke();
  x.beginPath();x.moveTo(-28*u,-11*u);x.bezierCurveTo(-25*u,-16*u,-21*u,-15*u,-21*u,-12.5*u);x.bezierCurveTo(-21*u,-10.5*u,-23.5*u,-10.5*u,-23.5*u,-12.5*u);x.stroke();
  /* chrome lap bar over his lap */
  x.strokeStyle='#4a525b';x.lineWidth=2.6*u;x.beginPath();x.moveTo(11*u,-21*u);x.quadraticCurveTo(11*u,-30*u,3*u,-30*u);x.lineTo(-5*u,-30*u);x.stroke();x.strokeStyle=CHR();x.lineWidth=1.7*u;x.stroke();x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=.5*u;x.beginPath();x.moveTo(10.4*u,-22*u);x.quadraticCurveTo(10.4*u,-29.4*u,3*u,-29.4*u);x.stroke();x.lineCap='butt';
  /* marquee bulbs chasing along the side */
  const L=cf().L;x.globalCompositeOperation='lighter';for(let k=0;k<7;k++){const bx=(-24+k*8.4)*u,on=(Math.floor(t*8)+k)%3===0?1:.5;glow(x,bx,-12.8*u,5.5*u,`rgba(${L[0]},${.6*on})`)}x.globalCompositeOperation='source-over';
  for(let k=0;k<7;k++){const bx=(-24+k*8.4)*u,on=(Math.floor(t*8)+k)%3===0;x.fillStyle='#6b4a12';x.beginPath();x.arc(bx,-12.8*u,2.2*u,0,TAU);x.fill();x.fillStyle=on?'#fffbe6':'#ffe2a0';x.beginPath();x.arc(bx,-12.8*u,1.5*u,0,TAU);x.fill()}
  /* headlamp */
  x.fillStyle='#2a2a2a';x.beginPath();x.arc(34.5*u,-12*u,3.4*u,0,TAU);x.fill();x.strokeStyle=CHR();x.lineWidth=.9*u;x.stroke();x.globalCompositeOperation='lighter';glow(x,35.5*u,-12*u,16*u,'rgba(255,220,150,.9)');x.globalCompositeOperation='source-over';x.fillStyle='#fffbe6';x.beginPath();x.arc(35*u,-12*u,2.2*u,0,TAU);x.fill();
  x.restore()}
 /* fireworks show controller: the boss of 5 and 10 */
 function drawBoss(x){if(!boss)return;const u=S.u,W=S.W,t=S.t,X=W*.78,Y=S.H*.40+boss.y,k=boss.dead?Math.max(0,1-boss.dead):1;if(k<=0)return;x.save();x.globalAlpha=k;x.translate(X,Y+(1-k)*40*u);x.translate(boss.hit>0?Math.sin(t*80)*2*u:0,0);const big=S.lv===10?1.7:1.45;x.scale(big,big);x.strokeStyle='#2b1d15';x.lineWidth=3*u;x.beginPath();for(const sx of [-36,-12,12,36]){x.moveTo(sx*u,24*u);x.lineTo(sx*u*1.25,S.H*.5/big)}x.stroke();x.strokeStyle='rgba(66,44,30,.95)';x.lineWidth=1.4*u;x.beginPath();for(let r=0;r<6;r++){const y=(30+r*22)*u;x.moveTo(-36*u,y);x.lineTo(36*u,y+22*u);x.moveTo(36*u,y);x.lineTo(-36*u,y+22*u)}x.stroke();
  x.fillStyle='rgba(0,0,0,.45)';x.beginPath();x.ellipse(0,26*u,46*u,6*u,0,0,TAU);x.fill();
  const nt=S.lv===10?4:3;for(let i=0;i<nt;i++){const a=-2.1-i*.16,len=(34+i*3)*u,bx=(-18+i*10)*u;x.save();x.translate(bx,0);x.rotate(a);const g=x.createLinearGradient(0,-6*u,0,6*u);g.addColorStop(0,'#5b6570');g.addColorStop(.45,'#c3ccd6');g.addColorStop(1,'#2a3038');x.fillStyle=g;x.fillRect(0,-5.5*u,len,11*u);x.fillStyle='#e8b45a';x.fillRect(len-3*u,-6.5*u,3.4*u,13*u);x.fillStyle='#d9a14a';x.fillRect(len*.35,-6*u,2*u,12*u);if(boss.fire>0&&i===Math.floor(t*6)%nt){x.globalCompositeOperation='lighter';glow(x,len+6*u,0,20*u*boss.fire,'rgba(255,200,90,.95)');x.globalCompositeOperation='source-over'}x.restore()}
  const g=x.createLinearGradient(0,-4*u,0,26*u);g.addColorStop(0,'#a2321c');g.addColorStop(1,'#3a0b06');x.fillStyle=g;rr(x,-44*u,-2*u,88*u,26*u,4*u);x.fill();x.strokeStyle='#e8b45a';x.lineWidth=1.6*u;x.stroke();
  x.fillStyle='#120806';rr(x,-38*u,3*u,76*u,13*u,2*u);x.fill();x.fillStyle='#ffd88a';x.font=`${8*u}px ${UI}`;x.textAlign='center';x.textBaseline='middle';x.fillText(S.lv===10?'GRAND FINALE':'SHOW CONTROL',0,10*u);
  x.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const bx=(-40+i*10)*u,on=(Math.floor(t*10)+i)%2?1:.4;glow(x,bx,-1*u,6*u,`rgba(255,190,90,${.7*on})`);glow(x,bx,22*u,6*u,`rgba(255,190,90,${.7*on})`)}x.globalCompositeOperation='source-over';
  for(const wx of [-30*u,30*u]){x.fillStyle='#16181c';x.beginPath();x.arc(wx,25*u,6*u,0,TAU);x.fill();x.strokeStyle='#e8b45a';x.lineWidth=1.2*u;x.stroke()}
  if(boss.p2){x.globalCompositeOperation='lighter';glow(x,0,0,60*u,`rgba(255,40,20,${.25+.15*Math.sin(t*10)})`)}if(boss.hit>0){x.globalCompositeOperation='lighter';glow(x,0,8*u,50*u,`rgba(255,255,255,${boss.hit*1.5})`)}x.restore()}
 function bossBar(x){if(!boss||boss.dead)return;const u=S.u,W=S.W,w=W*.66,h=9*u,X=(W-w)/2,Y=S.H*.215;x.save();x.fillStyle='rgba(10,6,4,.8)';rr(x,X-6*u,Y-16*u,w+12*u,h+22*u,6*u);x.fill();x.strokeStyle='#e8b45a';x.lineWidth=1.2*u;x.stroke();
  x.font=`${9.5*u}px ${UI}`;x.textAlign='center';x.textBaseline='middle';x.fillStyle='#ffd88a';x.fillText(BOSSES[S.lv===10?1:0]+' · GRAB TICKETS TO JAM IT',W/2,Y-7.5*u);
  x.fillStyle='#2a0805';rr(x,X,Y,w,h,h/2);x.fill();const f=boss.hp/boss.m,g=x.createLinearGradient(X,0,X+w,0);g.addColorStop(0,'#ff5a1e');g.addColorStop(1,'#ffd04a');x.fillStyle=g;if(f>0){rr(x,X,Y,Math.max(h,w*f),h,h/2);x.fill()}x.fillStyle='rgba(255,255,255,.3)';x.fillRect(X+h/2,Y+1.5*u,Math.max(0,w*f-h),1.5*u);x.restore()}
 function bat(x,b){const u=S.u*b.s,fl=Math.sin(S.t*14+b.ph);x.save();x.translate(b.x,b.y+Math.sin(S.t*2+b.ph)*6*u);x.fillStyle='#120616';x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(-6*u,-6*u*fl-2*u,-14*u,-3*u*fl);x.quadraticCurveTo(-10*u,0,-8*u,3*u);x.quadraticCurveTo(-4*u,1*u,0,3*u);x.quadraticCurveTo(4*u,1*u,8*u,3*u);x.quadraticCurveTo(10*u,0,14*u,-3*u*fl);x.quadraticCurveTo(6*u,-6*u*fl-2*u,0,0);x.fill();x.fillStyle='#ff9a2e';x.fillRect(-1.6*u,.4*u,1*u,1*u);x.fillRect(.6*u,.4*u,1*u,1*u);x.restore()}
 function firework(X,Y,cols){fw.push({x:X,y:Y,l:0,c:cols[0]});S.P.burst(X,Y,cols,40,240*S.u,60*S.u)}
 /* blackout: darkness with the headlight and the lamps cut out of it */
 let dk=null;function darkness(x){const W=S.W,H=S.H,u=S.u;if(!dk||dk.width!==W||dk.height!==H)dk=cv(W,H);const q=dk.getContext('2d');q.globalCompositeOperation='source-over';q.clearRect(0,0,W,H);q.fillStyle=cf().dark>1?'rgba(1,2,5,.94)':'rgba(1,2,5,.86)';q.fillRect(0,0,W,H);q.globalCompositeOperation='destination-out';
  const X=PX()+33*CS*u*Math.cos(lean),Y=p.y-12*CS*u;q.save();q.translate(X,Y);q.rotate(lean);const g=q.createLinearGradient(0,0,W*.62,0);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=g;q.beginPath();q.moveTo(-10*u,-8*u);q.lineTo(W*.62,-70*u);q.lineTo(W*.62,60*u);q.lineTo(-10*u,10*u);q.closePath();q.fill();q.restore();
  glow(q,PX(),p.y-20*u,60*u,'rgba(0,0,0,1)',.9);for(const o of obs)if(o.x>-20&&o.x<W+20)glow(q,o.x,gy(o.x)-oh(o),26*u,'rgba(0,0,0,1)',.8);for(const o of tk)if(!o.got&&o.x>-20&&o.x<W+20)glow(q,o.x,gy(o.x)-o.dy,18*u,'rgba(0,0,0,1)',.6);
  for(const s of seg){for(const E of [s.x,s.x+s.w])if(E>-20&&E<W+20)glow(q,E,gy(E)-15*u,22*u,'rgba(0,0,0,1)',.8)}
  x.drawImage(dk,0,0)}
 return{names:NAMES,bosses:BOSSES,hint:'TAP TO JUMP · TAP AGAIN TO DOUBLE JUMP',reset,resize:reset,level,action:jump,tap:jump,ptouch:(X,Y,ph)=>{if(ph==='d')jump()},input:d=>{if(d==='u'||d==='c')jump()},
 update(dt){const L=cf(),u=S.u;bats.forEach(b=>{b.x-=b.v*u*dt;if(b.x<-20*u){b.x=S.W+20*u;b.y=R(.12,.5)*S.H}});fw.forEach(f=>f.l+=dt);fw=fw.filter(f=>f.l<1.2);bounce*=Math.pow(.02,dt);
  if(L.rain){for(const r of rain){r.y+=640*u*r.v*dt;r.x-=120*u*dt;if(r.y>S.H){r.y=R(-40,0);r.x=R(0,S.W*1.3)}}ltn=Math.max(0,ltn-dt*2.2);ltnT-=dt;if(ltnT<=0){ltnT=L.storm?R(1.2,2.6):R(3,6.5);ltn=1;tone(70,.6,'sawtooth',.05,40,.15)}}
  if(L.fwsky&&Math.random()<dt*.9)firework(R(.1,.9)*S.W,R(.08,.3)*S.H,[['#ff5a3c','#ffd84a'],['#7cff3a','#fff'],['#c87dff','#ffd84a'],['#ffd84a','#fff']][Math.floor(R(0,4))]);
  if(boss){boss.hit=Math.max(0,boss.hit-dt);boss.fire=Math.max(0,boss.fire-dt*3);if(boss.dead)boss.dead+=dt*.6;boss.y=Math.sin(S.t*1.4)*4*u}
  if(S.state!=='play'){p.y=gy(PX());lean=slope(PX());return}
  if(!h2on&&half()){h2on=true;cfC=null;ramp();const h=base_().h2;if(h){msg={t:0,s:h.msg};tone(392,.1,'square',.05);tone(523,.1,'square',.05,null,.1);tone(784,.22,'square',.05,null,.2);S.shake=Math.max(S.shake,.3);if(h.bats)for(let i=bats.length;i<h.bats;i++)bats.push({x:S.W+R(0,S.W),y:R(.12,.5)*S.H,v:R(40,90),ph:R(0,9),s:R(.7,1.3)})}if(boss)boss.p2=1}
  if(boss&&!boss.p2&&boss.hp<=boss.m/2){boss.p2=1;msg={t:0,s:base_().h2.msg};tone(196,.3,'sawtooth',.05,392)}
  if(msg){msg.t+=dt;if(msg.t>2.4)msg=null}
  const X=PX();let sp=v;if(L.drop){const sl=slope(X);sp=v*Math.max(.6,Math.min(1.8,1+sl*1.2))}
  const d=sp*dt;scroll+=d;wheelA+=d/(5*u);v=Math.min(300*u,v+2.5*u*dt);
  for(const a of [seg,obs,tk,lets,tun])a.forEach(o=>o.x-=d);for(const o of obs)if(o.slide)o.x-=55*u*dt;
  seg=seg.filter(s=>s.x+s.w>-60&&(s.dy||0)<S.H);obs=obs.filter(o=>o.x>-40);tk=tk.filter(o=>o.x>-40&&!o.got);lets=lets.filter(o=>o.x>-40&&!o.got);tun=tun.filter(t=>t.x+t.w>-40);
  const last=seg[seg.length-1];if(last.x+last.w<S.W*2.2)gen(last.x+last.w);
  for(const o of obs)if(o.pop){if(o.x-X<S.W*.42)o.up=Math.min(1,(o.up||0)+dt*4)}
  /* collapsing track: shakes once you are on it, then drops */
  for(const s of seg){if(s.weak&&!s.gone&&s.tc!=null){s.tc+=dt;s.shk=Math.min(1,s.tc*2);if(s.tc>.7){s.gone=1;s.dy=0;s.vy=0;s.rot=0;tone(110,.3,'sawtooth',.05,50);S.shake=Math.max(S.shake,.3);S.P.burst(s.x+s.w/2,gy(s.x+s.w/2),['#8a6a4a','#fff6c0','#ffb43a'],18,160*u)}}if(s.gone){s.vy+=900*u*dt;s.dy+=s.vy*dt;s.rot+=dt*.4}}
  comboT-=dt;if(comboT<=0)combo=0;
  if(window.NLBOT&&p.on){const ah=X+8*u,la=(27*CS+GATE_W*.55)*u+sp*.14;if(!ground(ah)||obs.some(o=>o.x>X&&o.x-X<la&&(o.h)>4*u)||(boss&&bombs.some(b=>Math.abs(b.x-X)<30*u&&b.y>S.H*.3)))jump()}
  if(window.NLBOT&&!p.on&&p.vy>0&&jumps<1&&!ground(X)&&!ground(X+30*u))jump();
  const G=gy(X),on=ground(X),cs=segAt(X);if(p.on&&cs&&cs.weak&&cs.tc==null){cs.tc=0;tone(240,.12,'square',.03,180)}
  if(p.on&&on){p.y=G;p.vy=0}else{if(p.on)p.on=false;p.vy+=GR*u*dt;const py=p.y;p.y+=p.vy*dt;const tn=tunAt(X);if(tn&&p.vy<0&&p.y-74*u<roof(X)){p.y=roof(X)+74*u;p.vy=0;tone(130,.08,'square',.04,90);S.P.burst(X,roof(X),['#8a6a4a','#ffd88a'],8,90*u)}
   if(p.vy>=0&&on&&p.y>=G&&py<=G+10*u){p.y=G;if(p.vy>300*u){bounce=.5;S.P.burst(X,G,['#ffcf8a','#fff'],8,90*u,200*u);tone(160,.06,'triangle',.04,120)}p.vy=0;p.on=true;jumps=0}}
  const tl=p.on?slope(X):Math.max(-.5,Math.min(.5,p.vy/1800));lean+=(tl-lean)*Math.min(1,dt*10);
  if(p.y>S.H+40){if(window.NLBOT===2){p.y=gy(X)-120*u;p.vy=0;jumps=0}else return S.die('fell off the track · ')}
  for(const o of obs){const h=oh(o);if(h>4*u&&carHits(X,o,h)){S.P.burst(X,p.y-10*u,['#ff5a3c','#fff','#ffcf8a'],30,280*u);S.shake=.5;if(window.NLBOT!==2)return S.die('hit a barricade · ')}}
  const hal=L.hal;for(const o of tk){const oy=gy(o.x)-o.dy;if(!o.got&&Math.abs(o.x-(X+4*u))<40*u&&Math.abs(oy-(p.y-36*u))<44*u){o.got=1;combo++;comboT=1.6;S.add(10+Math.min(combo-1,5)*2);tone(990+Math.min(combo,8)*60,.06,'square',.04);S.P.burst(o.x,oy,hal?['#ff9a2e','#ffd84a','#b45aff']:['#ffd84a','#fff','#ffb43a'],14,170*u);
   if(boss&&!boss.dead&&boss.hp>0){boss.hp--;boss.hit=.25;tone(220,.1,'sawtooth',.05,140);S.P.burst(S.W*.78,S.H*.40,['#ffd84a','#fff','#ff5a1e'],16,200*u);if(boss.hp<=0){boss.dead=.01;S.add(150);S.shake=.7;tone(660,.12,'square',.05,990);tone(990,.25,'square',.05,1480,.12);for(let i=0;i<5;i++)setTimeout(()=>firework(R(.15,.85)*S.W,R(.12,.35)*S.H,[['#ff5a3c','#ffd84a'],['#7cff3a','#fff'],['#c87dff','#ffd84a']][i%3]),i*180);bombs=[]}}}}
  letT-=dt;if(letT<=0&&!hal){letT=R(5,8);const s=seg.find(s=>s.x>S.W*1.05&&s.w>120*u&&!s.weak);if(s)lets.push({x:s.x+s.w*.5,dy:R(70,100)*u,i:li,got:0})}
  for(const o of lets){const oy=gy(o.x)-o.dy;if(!o.got&&Math.abs(o.x-(X+4*u))<40*u&&Math.abs(oy-(p.y-36*u))<46*u){o.got=1;got.push(o.i);li=(li+1)%8;S.add(25);tone(780,.08,'triangle',.05,1170);S.P.burst(o.x,oy,['#ffd88a','#fff','#e0703a'],18,190*u);if(got.length>=8){got=[];S.add(200);S.shake=.4;firework(S.W*.5,S.H*.2,['#ffd84a','#ff9a4a','#fff']);tone(523,.12,'square',.05);tone(659,.12,'square',.05,null,.12);tone(784,.2,'square',.05,null,.24)}}}
  if(boss&&!boss.dead){bT-=dt;if(bT<=0){bT=(S.lv===10?R(.7,1.2):R(.9,1.5))*(boss.p2?.72:1);boss.fire=1;tone(140,.12,'sawtooth',.03,320);const n=boss.p2?(S.lv===10&&Math.random()<.35?3:2):(S.lv===10&&Math.random()<.4?2:1);for(let i=0;i<n;i++)bombs.push({x:X+R(40,220)*u,y:-20*u,vy:R(120,170)*u,c:['#ff5a3c','#ffd84a','#7cff3a','#c87dff'][Math.floor(R(0,4))]})}}
  for(const b of bombs){b.x-=d;b.y+=b.vy*dt;b.vy+=60*u*dt;if(Math.hypot(b.x-X,b.y-(p.y-26*u))<30*u){S.P.burst(X,p.y,[b.c,'#fff'],30,280*u);if(window.NLBOT!==2)return S.die('caught a firework · ')}const g2=gy(b.x);if(b.y>=g2){b.dead=1;S.P.burst(b.x,g2,[b.c,'#fff','#ffd84a'],22,220*u);tone(200,.12,'sawtooth',.03,90);S.shake=Math.max(S.shake,.15)}}bombs=bombs.filter(b=>!b.dead&&b.x>-30);
  if(Math.random()<dt*2)S.add(1)},
 draw(x){build();const W=S.W,H=S.H,u=S.u,t=S.t,L=cf(),hal=L.hal;
  if(cache.sky)x.drawImage(cache.sky,0,0);
  for(const f of fw){x.save();x.globalCompositeOperation='lighter';glow(x,f.x,f.y,(30+f.l*110)*u,`rgba(255,220,140,${Math.max(0,.55-f.l*.45)})`);x.restore()}
  if(cache.trees)layer(x,cache.trees,.05,H*.47,.9);
  if(cache.wheel){const c=cache.wheel,wx=W*.74-((scroll*.06)%(W*2)),X2=((wx%(W*2))+W*2)%(W*2)-W*.4;x.drawImage(c,X2-c.width/2,H*.63-c.height);
   x.save();x.globalCompositeOperation='lighter';const cx=X2-c.width/2+c.width*(93/184),cy=H*.63-c.height+c.height*(81/176),rad=c.height*(60/176);for(let i=0;i<16;i++){const a=i/16*TAU+t*.12,on=(Math.floor(t*5)+i)%4===0?1:.5;glow(x,cx+Math.cos(a)*rad,cy+Math.sin(a)*rad,6*u,`rgba(${L.L[i%L.L.length]},${.75*on})`)}glow(x,cx,cy,9*u,`rgba(${L.L[0]},.7)`);x.restore()}
  if(cache.far)layer(x,cache.far,L.back==='coasterBig'?.14:.08,H*(L.back==='coasterBig'?.86:.64),.95);
  if(L.rows>0)lights(x,.18,H*.47,9*u,W*.42,3*u,L.dark?.95:.75,0);if(L.rows>=3)lights(x,.26,H*.4,7*u,W*.36,2.6*u,.7,0);
  if(cache.fence)layer(x,cache.fence,.32,H*(L.fenceBig?.9:.86),.92);
  {const mg=x.createLinearGradient(0,H*.58,0,H*.9);mg.addColorStop(0,'rgba(120,130,140,0)');mg.addColorStop(.6,L.fog?`rgba(${L.fog},.2)`:'rgba(150,160,170,.2)');mg.addColorStop(1,'rgba(20,20,24,0)');x.fillStyle=mg;x.fillRect(0,H*.58,W,H*.32)}
  if(ltn>0){x.fillStyle=`rgba(200,215,255,${ltn*.35})`;x.fillRect(0,0,W,H*.8)}
  drawBoss(x);
  if(hal)for(const b of bats)bat(x,b);
  for(const tn of tun)tunnelBack(x,tn);
  track(x);
  if(cache.ground)layer(x,cache.ground,.9,H,1);
  {const fg=x.createLinearGradient(0,H*.78,0,H);fg.addColorStop(0,'rgba(10,12,16,0)');fg.addColorStop(1,hal?'rgba(30,8,36,.8)':'rgba(8,10,13,.75)');x.fillStyle=fg;x.fillRect(0,H*.78,W,H*.22)}
  for(const o of obs)if(o.x>-30&&o.x<W+30)barricade(x,o);
  for(const o of tk){if(o.x<-30||o.x>W+30)continue;const oy=gy(o.x)-o.dy+Math.sin(t*4+o.ph)*3*u;x.save();x.globalCompositeOperation='lighter';glow(x,o.x,oy,22*u,hal?'rgba(255,130,30,.45)':'rgba(255,200,80,.42)');x.restore();
   if(hal&&cache.pk){const c=cache.pk;x.drawImage(c,o.x-c.width/2,oy-c.height/2)}else if(cache.tk){const c=cache.tk;x.save();x.translate(o.x,oy);x.rotate(-.18+Math.sin(t*3+o.ph)*.08);x.drawImage(c,-c.width/2,-c.height/2);
    const gp=((t*.8+o.ph)%2.2)/2.2;if(gp<.45){const sx=(-18+gp/.45*36)*u;x.globalCompositeOperation='lighter';x.fillStyle='rgba(255,255,230,.55)';x.beginPath();x.moveTo(sx-2*u,-10*u);x.lineTo(sx+3*u,-10*u);x.lineTo(sx-1*u,10*u);x.lineTo(sx-6*u,10*u);x.closePath();x.fill()}x.restore();
    const sp=Math.max(0,Math.sin(t*5+o.ph*2));if(sp>.6){x.save();x.globalCompositeOperation='lighter';x.fillStyle=`rgba(255,255,255,${(sp-.6)*2.5})`;star(x,o.x+14*u,oy-9*u,5.5*u*sp);x.restore()}}}
  if(ok(IM.let))for(const o of lets){if(o.x<-40||o.x>W+40)continue;const oy=gy(o.x)-o.dy+Math.sin(t*3+o.x*.01)*4*u,h=38*u,w=h*LCELL/72;x.save();x.globalCompositeOperation='lighter';glow(x,o.x,oy,32*u,'rgba(255,190,100,.5)');x.restore();x.save();x.translate(o.x,oy);x.rotate(Math.sin(t*2)*.12);x.shadowColor='rgba(255,170,70,.9)';x.shadowBlur=10*u;x.drawImage(IM.let,o.i*LCELL,0,LCELL,72,-w/2,-h/2,w,h);x.restore()}
  for(const b of bombs){const g2=gy(b.x),k=Math.max(0,Math.min(1,b.y/g2));x.strokeStyle=b.c;x.globalAlpha=.3+.5*k;x.lineWidth=2*u;x.beginPath();x.ellipse(b.x,g2,(8+12*k)*u,3*u,0,0,TAU);x.stroke();x.globalAlpha=1;x.save();x.globalCompositeOperation='lighter';x.strokeStyle=b.c;x.lineWidth=2.4*u;x.globalAlpha=.5;x.beginPath();x.moveTo(b.x,b.y);x.lineTo(b.x+4*u,b.y-26*u);x.stroke();x.globalAlpha=1;glow(x,b.x,b.y,20*u,b.c==='#7cff3a'?'rgba(124,255,58,.85)':b.c==='#ffd84a'?'rgba(255,216,74,.85)':b.c==='#c87dff'?'rgba(200,125,255,.85)':'rgba(255,90,60,.85)');x.restore();x.fillStyle='#fff';x.beginPath();x.arc(b.x,b.y,4*u,0,TAU);x.fill()}
  if(L.dark)darkness(x);
  car(x);
  for(const tn of tun)tunnelFront(x,tn);
  if(L.rain){x.save();x.strokeStyle='rgba(200,218,240,.5)';x.lineWidth=1.2*u;x.beginPath();for(let k=0;k<(L.storm?rain.length:70);k++){const r=rain[k];x.moveTo(r.x,r.y);x.lineTo(r.x-5*u,r.y+16*u*r.v)}x.stroke();x.restore()}
  if(L.rows>0||!L.dark)lights(x,1.25,H*.235,14*u,W*.62,4.2*u,1,1);
  vgn(x,W,H,.5);
  if(cache.title){const c=cache.title,s=S.state==='play'?.56:Math.min(1,(W-8)/c.width),w=c.width*s,h=c.height*s;x.drawImage(c,(W-w)/2,(S.state==='play'?2*u:H*.02)-12*s,w,h)}},
 hud(x){const u=S.u,W=S.W,top=S.H*.155;bossBar(x);
  if(ok(IM.let)&&!cf().hal&&!boss&&got.length){const h=13*u,w=h*LCELL/72,gp=2*u,tw=8*w+7*gp,X0=(W-tw)/2,Y=top-h-4*u;x.save();x.fillStyle='rgba(8,6,4,.55)';rr(x,X0-6*u,Y-3*u,tw+12*u,h+6*u,6*u);x.fill();for(let i=0;i<8;i++){const lit=got.includes(i);x.globalAlpha=lit?1:.28;if(lit){x.shadowColor='rgba(255,180,80,.95)';x.shadowBlur=8*u}else x.shadowBlur=0;x.drawImage(IM.let,i*LCELL,0,LCELL,72,X0+i*(w+gp),Y,w,h)}x.restore()}
  if(msg){const k=msg.t,a=Math.min(1,k/.18,(2.4-k)/.4),sc=k<.18?1.6-k/.18*.6:1;x.save();x.globalAlpha=Math.max(0,a);x.translate(W/2,S.H*.36);x.scale(sc,sc);x.fillStyle='rgba(12,6,4,.82)';rr(x,-W*.42,-17*u,W*.84,34*u,8*u);x.fill();x.strokeStyle='#e8b45a';x.lineWidth=1.5*u;x.stroke();x.globalCompositeOperation='lighter';for(let i=0;i<12;i++){const bx=-W*.4+i*W*.8/11,on=(Math.floor(S.t*10)+i)%2?1:.4;glow(x,bx,-17*u,6*u,`rgba(255,190,90,${.8*on})`);glow(x,bx,17*u,6*u,`rgba(255,190,90,${.8*on})`)}x.globalCompositeOperation='source-over';txtC(x,msg.s,0,1*u,17*u,'#ffd88a');x.restore()}},
 st:()=>({y:p.y,on:p.on,combo:combo>1?combo:null,boss:boss?boss.hp:null,bossHP:boss?(boss.dead?0:Math.max(0,boss.hp)):null,scene:NAMES[Math.max(1,Math.min(11,S.lv||1))-1]})}});

if(window.NWLevelKit)NWLevelKit.apply();})();
