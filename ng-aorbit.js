/* NUDY WORLD era game: EA MONSTER: FEEDING TIME (engine key 'aorbit', the old Anyways Orbit re-themed, round 3, Oct 19 2026).
Ki 2:29 AM: "Ea monster theme tryna eat people but the bolder are police". The REAL EA Monster cut-out (img/ea-mon-body.webp, scale only, face untouched)
circles a Zone 6 street loop around the Anyways swirl, on the EA Monster cover's own art. Tap / any stick direction flips. Eat the little cartoon
people (same cartoon crowd as EA Monster Run, window.NWPerson), dodge the police cars and cops (no guns; round 4: detailed officers + crowd from nw-people.js). 3 lives. L5 boss: police chopper with a
sweeping spotlight; L10 boss: SWAT truck on the outer ring that swerves in. L11 haunted: trick-or-treaters, pumpkin cop lights, purple/orange fog.
10 genuinely different named levels (own scene, grade and twist each: foot cops, the breathing loop, patrol cars, donut breaks, blackout, spike strips + VIPs, slime puddles, rush hour). Level cards, level select, saves and combo text come from nw-levelkit.js; shared helpers from ng-core.js. Canvas only. Websites by Ki. */
(()=>{const C=window.NGC;if(!C)return;const{TAU,R,UI,SP,glow,tone,txtC,rr,base}=C;
const SRC={bg:'img/aorbit-bg.webp',mouth:'img/aorbit-mouth.webp',any:'img/aorbit-any.webp',eye:'img/aorbit-eye.webp',drip:'img/aorbit-drip.webp',pool:'img/aorbit-pool.webp',sw:'img/aorbit-swirl.webp',mon:'img/ea-mon-body.webp',face:'img/ea-mon-face.webp',title:'img/t/ea-monster-title.webp'};
const I={};for(const k in SRC)I[k]=C.img(SRC[k]);const ok=i=>i&&i.complete&&i.naturalWidth>0;
const ad=(p,q)=>{let d=Math.abs(p-q)%TAU;return d>Math.PI?TAU-d:d},sd=(p,q)=>{let d=(q-p)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d};
const ease=k=>1-Math.pow(1-Math.max(0,Math.min(1,k)),3);
const HOOD=['#ff2d55','#ffcf3a','#2ee6ff','#b06bff','#ff9f45','#f2f2f2','#39ff14'],HHOOD=['#ff7a1a','#7a2bd8','#2a2a2a','#39ff14','#ff9f45'];
const LT=h=>h?[['255,122,26','#ff7a1a'],['170,60,255','#aa3cff']]:[['255,40,60','#ff2d3c'],['40,120,255','#2d7bff']];
function lightBar(x,X,Y,w,t,hal,a){const L=LT(hal),on=(t*7|0)%2;[[X-w*.25,L[0],on],[X+w*.25,L[1],!on]].forEach(([cx,c,lit])=>{if(lit){x.save();x.globalCompositeOperation='lighter';glow(x,cx,Y,w*1.2,`rgba(${c[0]},.75)`,a==null?1:a);x.restore()}x.fillStyle=lit?c[1]:`rgba(${c[0]},.35)`;rr(x,cx-w*.22,Y-w*.07,w*.44,w*.14,w*.05);x.fill()})}
/* cartoon cop car, side view, base-centre at 0,0, facing +x (same drawing style as the cop cars in EA Monster Run) */
function copCar(x,w,h,t,hal,fs){fs=fs||1;x.save();x.fillStyle='rgba(0,0,0,.5)';x.beginPath();x.ellipse(0,0,w*.56,h*.13,0,0,TAU);x.fill();const X=-w/2;
 x.fillStyle='#0d1022';x.beginPath();x.moveTo(X,-h*.2);x.lineTo(X+w*.04,-h*.62);x.lineTo(X+w*.24,-h*.66);x.lineTo(X+w*.36,-h);x.lineTo(X+w*.74,-h);x.lineTo(X+w*.88,-h*.64);x.lineTo(X+w,-h*.56);x.lineTo(X+w,-h*.2);x.closePath();x.fill();
 const bd=x.createLinearGradient(0,-h*.6,0,-h*.36);bd.addColorStop(0,'#ffffff');bd.addColorStop(1,'#c9cfe0');x.fillStyle=bd;x.fillRect(X+w*.05,-h*.58,w*.9,h*.2);x.fillStyle=hal?'#3a1460':'#1b2a66';x.fillRect(X+w*.05,-h*.47,w*.9,h*.05);
 x.fillStyle=hal?'#3a1460':'#1b2a66';x.font=`${Math.max(6,Math.round(h*.17))}px ${UI}`;x.textAlign='center';x.textBaseline='middle';x.save();x.scale(fs,1);x.fillText('POLICE',0,-h*.29);x.restore();
 x.fillStyle='rgba(160,200,255,.45)';x.beginPath();x.moveTo(X+w*.39,-h*.93);x.lineTo(X+w*.54,-h*.93);x.lineTo(X+w*.54,-h*.68);x.lineTo(X+w*.29,-h*.68);x.closePath();x.fill();x.beginPath();x.moveTo(X+w*.58,-h*.93);x.lineTo(X+w*.72,-h*.93);x.lineTo(X+w*.83,-h*.68);x.lineTo(X+w*.58,-h*.68);x.closePath();x.fill();
 x.fillStyle='rgba(255,255,255,.18)';x.fillRect(X+w*.06,-h*.57,w*.88,h*.04);
 x.fillStyle='#fff3c0';x.fillRect(X+w*.965,-h*.52,w*.035,h*.12);x.fillStyle='#ff2d3c';x.fillRect(X,-h*.52,w*.03,h*.12);
 for(const k of[.2,.8]){x.fillStyle='#05050a';x.beginPath();x.arc(X+w*k,-h*.18,h*.2,0,TAU);x.fill();x.fillStyle='#8a90a6';x.beginPath();x.arc(X+w*k,-h*.18,h*.09,0,TAU);x.fill();x.strokeStyle='rgba(255,255,255,.25)';x.lineWidth=1;x.beginPath();x.arc(X+w*k,-h*.18,h*.15,t*9,t*9+1.5);x.stroke()}
 lightBar(x,X+w*.55,-h*1.05,w*.42,t,hal);x.restore()}
/* cartoon cop on foot, hand up like "STOP", no gun (same style as EA Monster Run) */
function copMan(x,h,t,ph,hal){/* round 4: the shared detailed officer from nw-people.js (uniform, badge, cap, belt, radio, flashlight), no gun */if(window.NWCop&&NWCop._v2){const L=LT(hal);NWCop(x,0,0,h,{t,ph,light:1,walk:t*9+ph,lights:[L[0][1],L[1][1]]});return}const s=h/62,run=Math.sin(t*9+ph)*.6;x.save();x.scale(s,s);x.fillStyle='rgba(0,0,0,.4)';x.beginPath();x.ellipse(0,0,14,3.4,0,0,TAU);x.fill();x.strokeStyle='#05070f';x.lineCap='round';x.lineWidth=6.5;
 x.beginPath();x.moveTo(-2,-26);x.lineTo(-2+run*8,-13);x.lineTo(-3+run*10,0);x.moveTo(2,-26);x.lineTo(2-run*8,-13);x.lineTo(3-run*10,0);x.stroke();
 x.lineWidth=5;x.beginPath();x.moveTo(6,-44);x.lineTo(14,-54);x.moveTo(-6,-44);x.lineTo(-10,-30);x.stroke();x.fillStyle='#e9c7a4';x.beginPath();x.arc(14.5,-56,3.2,0,TAU);x.fill();
 x.fillStyle='#0b1230';rr(x,-10,-49,20,25,5);x.fill();x.fillStyle='#05070f';x.beginPath();x.arc(0,-55,7.5,0,TAU);x.fill();
 x.fillStyle='#16224f';x.fillRect(-9,-64,18,5);x.fillRect(-11,-60,22,2.6);x.fillStyle='#ffd23f';x.fillRect(-2,-63,4,3);x.fillRect(3,-44,3.5,4);
 const L=LT(hal),b=(t*6|0)%2;x.fillStyle=b?L[0][1]:L[1][1];x.beginPath();x.arc(-6,-44,2,0,TAU);x.fill();
 x.strokeStyle='rgba(125,180,255,.7)';x.lineWidth=1.4;rr(x,-10,-49,20,25,5);x.stroke();x.restore()}
/* police chopper (cartoon, no weapons) centred at 0,0, facing +x */
function chopper(x,s,t,hal,hit,fs){fs=fs||1;x.save();x.scale(s,s);
 x.fillStyle='#1a2140';x.fillRect(-58,-6,40,6);x.save();x.translate(-60,-3);x.rotate(t*30);x.fillStyle='rgba(200,210,230,.55)';x.fillRect(-1.5,-11,3,22);x.restore();
 x.strokeStyle='#0a0d1c';x.lineWidth=3;x.beginPath();x.moveTo(-18,20);x.lineTo(26,20);x.moveTo(-10,12);x.lineTo(-12,20);x.moveTo(16,12);x.lineTo(18,20);x.stroke();
 const g=x.createLinearGradient(0,-18,0,16);g.addColorStop(0,hit?'#fff':'#2b3a7a');g.addColorStop(1,hit?'#ffd0d0':'#0d1430');x.fillStyle=g;x.beginPath();x.ellipse(2,-1,30,15,0,0,TAU);x.fill();
 x.fillStyle='#f4f6fb';x.fillRect(-24,-1,46,6);x.fillStyle='#1b2a66';x.font=`7px ${UI}`;x.textAlign='center';x.textBaseline='middle';x.save();x.translate(-2,2.2);x.scale(fs,1);x.fillText('POLICE',0,0);x.restore();
 x.fillStyle='rgba(150,210,255,.75)';x.beginPath();x.ellipse(18,-6,11,8,.2,Math.PI*1.1,Math.PI*2.2);x.fill();x.fillStyle='rgba(255,255,255,.6)';x.beginPath();x.ellipse(20,-9,4,2,.3,0,TAU);x.fill();
 x.fillStyle='#0a0d1c';x.fillRect(-1,-20,6,5);x.save();x.translate(2,-21);x.scale(1,.18);x.rotate(t*24);x.fillStyle='rgba(210,220,240,.38)';x.beginPath();x.ellipse(0,0,62,62,0,0,TAU);x.fill();x.fillStyle='rgba(20,24,40,.8)';x.fillRect(-62,-2.5,124,5);x.restore();
 x.fillStyle='#fff8d0';x.beginPath();x.arc(30,6,3,0,TAU);x.fill();lightBar(x,2,-17,26,t,hal);x.restore()}
/* SWAT truck (cartoon armoured van, no weapons) base-centre at 0,0, facing +x */
function swat(x,w,h,t,hal,hit,fs){fs=fs||1;x.save();x.fillStyle='rgba(0,0,0,.55)';x.beginPath();x.ellipse(0,0,w*.56,h*.12,0,0,TAU);x.fill();const X=-w/2;
 const g=x.createLinearGradient(0,-h,0,0);g.addColorStop(0,hit?'#ffffff':'#2a2f3c');g.addColorStop(1,hit?'#ffd0d0':'#0b0d14');x.fillStyle=g;x.beginPath();x.moveTo(X,-h*.18);x.lineTo(X,-h*.92);x.lineTo(X+w*.7,-h*.92);x.lineTo(X+w*.78,-h*.98);x.lineTo(X+w*.92,-h*.98);x.lineTo(X+w,-h*.6);x.lineTo(X+w,-h*.18);x.closePath();x.fill();
 x.strokeStyle='rgba(160,180,220,.35)';x.lineWidth=1.2;for(const k of[.24,.48]){x.beginPath();x.moveTo(X+w*k,-h*.88);x.lineTo(X+w*k,-h*.22);x.stroke()}
 x.fillStyle='rgba(150,190,255,.45)';x.beginPath();x.moveTo(X+w*.79,-h*.92);x.lineTo(X+w*.9,-h*.92);x.lineTo(X+w*.97,-h*.62);x.lineTo(X+w*.79,-h*.62);x.closePath();x.fill();
 x.fillStyle='#f2f2f2';x.font=`${Math.round(h*.3)}px ${UI}`;x.textAlign='center';x.textBaseline='middle';x.save();x.translate(X+w*.37,-h*.55);x.scale(fs,1);x.fillText('SWAT',0,0);x.restore();
 x.fillStyle='#111';x.fillRect(X+w*.96,-h*.5,w*.05,h*.3);x.fillStyle='#fff3c0';x.fillRect(X+w*.975,-h*.58,w*.025,h*.08);
 for(const k of[.18,.78]){x.fillStyle='#05050a';x.beginPath();x.arc(X+w*k,-h*.16,h*.2,0,TAU);x.fill();x.fillStyle='#5a6070';x.beginPath();x.arc(X+w*k,-h*.16,h*.09,0,TAU);x.fill()}
 lightBar(x,X+w*.4,-h*1.0,w*.34,t,hal);x.restore()}
function costume(x,X,Y,h,p,t){/* L11 trick-or-treaters: sheet ghosts, witch hats and pumpkin buckets drawn over the cartoon kid */
 const s=h/60;x.save();x.translate(X,Y);x.scale(s,s);
 if(p.cos===1){x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(0,0,14,3,0,0,TAU);x.fill();const w=Math.sin(t*10+p.ph)*2;x.fillStyle='#f6f2ff';x.beginPath();x.moveTo(-12,-2);x.quadraticCurveTo(-14,-40,-8,-56);x.quadraticCurveTo(0,-68,8,-56);x.quadraticCurveTo(14,-40,12,-2);for(let i=0;i<4;i++)x.lineTo(12-i*8-4,-6+(i%2?w:-w));x.closePath();x.fill();x.fillStyle='rgba(120,90,170,.35)';x.fillRect(4,-54,6,48);x.fillStyle='#120a1e';x.beginPath();x.ellipse(-3.5,-48,2,3,0,0,TAU);x.ellipse(3.5,-48,2,3,0,0,TAU);x.fill()}
 else{if(p.cos===0){x.fillStyle='#2a0e3d';x.beginPath();x.moveTo(-10,-60);x.lineTo(10,-60);x.lineTo(2,-80);x.closePath();x.fill();x.fillRect(-12,-62,24,3);x.fillStyle='#ff7a1a';x.fillRect(-7,-64,14,2)}
  else{x.fillStyle='#120a06';x.beginPath();x.moveTo(-7,-60);x.lineTo(-5,-68);x.lineTo(-2,-61);x.moveTo(7,-60);x.lineTo(5,-68);x.lineTo(2,-61);x.fill()}
  x.save();x.translate(8,-26);x.fillStyle='#ff7a1a';x.beginPath();x.ellipse(0,0,6,5,0,0,TAU);x.fill();x.fillStyle='#1a0a00';x.beginPath();x.moveTo(-3,-1);x.lineTo(-1,-3);x.lineTo(0,-1);x.moveTo(1,-1);x.lineTo(3,-3);x.lineTo(3,-1);x.fill();x.fillRect(-3,1.5,6,1.2);x.strokeStyle='#2a1a0a';x.lineWidth=1;x.beginPath();x.arc(0,-3,5,Math.PI*1.1,Math.PI*1.9);x.stroke();x.restore()}
 x.restore()}
function kid(x,X,Y,h,p,t){if(typeof window.NWPerson==='function'){try{window.NWPerson(x,X,Y,h,p,t);return}catch(e){}}
 const s=h/60;x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(0,0,14,3,0,0,TAU);x.fill();x.fillStyle=p.c;rr(x,-9,-49,18,26,6);x.fill();x.strokeStyle='#1d2a4a';x.lineWidth=6;x.lineCap='round';x.beginPath();x.moveTo(-3,-25);x.lineTo(-4,-2);x.moveTo(3,-25);x.lineTo(4,-2);x.stroke();x.fillStyle='#7a4a2c';x.beginPath();x.arc(0,-56,7,0,TAU);x.fill();x.restore()}

/* the 10 levels + haunted: scene (real cover/era art + grade) and the twist each one adds */
const LV=[null,
 {n:'GLENWOOD AVE',mid:{m:'BACKUP CALLED',k:{foot:.5},sp:.85},im:'bg',g:['rgba(2,10,4,.38)','rgba(2,8,4,.58)','rgba(2,4,3,.86)'],gl:[],k:{car:1}},
 {n:'WELCOME TO EAST ATL',mid:{m:'PATROL ROLLING',k:{patrol:.6},tint:'rgba(255,40,60,.08)'},im:'mouth',g:['rgba(4,6,22,.3)','rgba(4,6,16,.52)','rgba(2,3,6,.86)'],gl:[[.2,.15,.6,'rgba(60,120,255,.18)']],k:{car:1,foot:1}},
 {n:'THE LOOP BREATHES',mid:{m:'THE LOOP GOES WILD',br2:1},im:'any',g:['rgba(6,20,8,.5)','rgba(4,12,6,.62)','rgba(2,4,3,.88)'],gl:[[.5,.45,.7,'rgba(57,255,20,.12)']],k:{car:1,foot:.6},br:1},
 {n:'MORELAND AVE',mid:{m:'STREETLIGHTS OUT',dark:1,k:{foot:.4}},im:'eye',g:['rgba(46,10,70,.42)','rgba(24,6,36,.58)','rgba(4,2,8,.88)'],gl:[[.85,.2,.6,'rgba(255,140,40,.2)']],k:{car:1,patrol:1},donut:1},
 {n:'AIR SUPPORT',mid:{m:'PHASE 2 · SPOTLIGHT LOCKED',p2:1,tint:'rgba(255,40,60,.1)'},im:'bg',g:['rgba(50,0,8,.5)','rgba(24,0,4,.62)','rgba(4,0,1,.88)'],gl:[[.5,.1,.7,'rgba(255,40,60,.16)']],k:{car:1}},
 {n:'BLACKOUT ON BOULEVARD',mid:{m:'POWER BACK ON',dark:0,k:{patrol:.7}},im:'mouth',g:['rgba(2,2,6,.55)','rgba(2,2,4,.7)','rgba(0,0,0,.9)'],gl:[],k:{car:1,foot:1},dark:1},
 {n:'8-BALL ALLEY',mid:{m:'SPIKE STRIPS EVERYWHERE',k:{spike:2},sp:.9},im:'any',src:[150,190,370,370],g:['rgba(40,6,70,.48)','rgba(22,4,40,.6)','rgba(4,1,8,.88)'],gl:[[.15,.8,.6,'rgba(170,60,255,.2)']],k:{car:1,spike:1},vip:1},
 {n:'SLIME FLOOD',mid:{m:'THE FLOOD RISES',pmax:4,tint:'rgba(57,255,20,.08)'},im:'mouth',g:['rgba(4,30,6,.4)','rgba(2,20,4,.58)','rgba(1,8,2,.86)'],gl:[[.5,.9,.8,'rgba(57,255,20,.18)']],k:{car:1,patrol:1},puddle:1,flood:1},
 {n:'ZONE 6 RUSH HOUR',mid:{m:'GRIDLOCK',sp:.8,crowd2:1},im:'drip',g:['rgba(60,4,10,.48)','rgba(30,2,6,.62)','rgba(6,1,2,.9)'],gl:[[.1,.2,.6,'rgba(255,60,60,.18)'],[.9,.3,.6,'rgba(60,120,255,.16)']],k:{car:1,foot:1,patrol:1,spike:.6},br:1,crowd:1,vip:1},
 {n:'ZONE 6 SHUTDOWN',mid:{m:'PHASE 2 · SWAT GOES WILD',p2:1,tint:'rgba(40,120,255,.08)'},im:'mouth',g:['rgba(40,2,10,.5)','rgba(10,4,30,.6)','rgba(2,2,8,.9)'],gl:[[.1,.25,.7,'rgba(255,40,60,.2)'],[.9,.25,.7,'rgba(40,120,255,.2)']],k:{car:1,foot:.5}},
 {n:'TRICK OR TREAT ON THE EASTSIDE',mid:{m:'THE FOG ROLLS IN',dark:1},im:'bg',hal:1,g:['rgba(30,6,48,.42)','rgba(20,4,34,.6)','rgba(2,4,3,.86)'],gl:[[.15,.85,.7,'rgba(255,110,20,.22)'],[.9,.2,.6,'rgba(150,40,255,.22)']],k:{car:1,foot:1,patrol:.6}}];
const NAMES=LV.slice(1).map(o=>o.n);
function donutBox(x,s,t){x.save();x.scale(s,s);x.fillStyle='rgba(0,0,0,.4)';x.beginPath();x.ellipse(0,0,13,3.5,0,0,TAU);x.fill();x.fillStyle='#ffd7e6';x.fillRect(-12,-12,24,11);x.fillStyle='#ff5fa2';x.fillRect(-12,-12,24,3);
 [[-6.5,'#ff8fc0'],[0,'#7a4a2c'],[6.5,'#fff3c0']].forEach(([dx,c],i)=>{x.fillStyle='#d99a55';x.beginPath();x.arc(dx,-15,4.6,0,TAU);x.fill();x.fillStyle=c;x.beginPath();x.arc(dx,-15.6,3.7,0,TAU);x.fill();x.fillStyle='#d99a55';x.beginPath();x.arc(dx,-15.4,1.3,0,TAU);x.fill();
  for(let k=0;k<3;k++){x.fillStyle=['#39ff14','#2ee6ff','#ffcf3a'][k];x.fillRect(dx-2.5+k*2,-17.5+(k%2)*2,1.2,.8)}});x.restore()}
function spikes(x,len,wd){x.save();x.fillStyle='rgba(0,0,0,.45)';x.fillRect(-len/2,-wd*.2,len,wd*1.1);x.fillStyle='#16181f';x.fillRect(-len/2,-wd/2,len,wd);x.fillStyle='#d8dde8';const n=Math.max(4,Math.round(len/(wd*.9)));for(let i=0;i<n;i++){const X=-len/2+(i+.5)*len/n;x.beginPath();x.moveTo(X-wd*.35,-wd/2);x.lineTo(X,-wd*1.3);x.lineTo(X+wd*.35,-wd/2);x.fill()}x.fillStyle='#ffcf3a';x.fillRect(-len/2,-wd*.12,len,wd*.24);x.restore()}

base('aorbit',S=>{let a,dir,w,cops,peeps,cT,pT,flip,lives,inv,flash,chain,chainT,pops,globs,boss,fl,sT,motes,bgc=null,bgK='',swc={},trail=[],puds,donut,dT,freeze,boost,pc=null,pcK='',midT=0;
 const K=.86,CX=()=>S.W/2,CY=()=>S.H*.47,RA0=()=>Math.min(S.W*.39,S.H*.31),CF=()=>LV[Math.max(1,Math.min(11,S.lv))],HALF=()=>S.state==='play'&&!!(S.half&&S.half()),CFM=()=>{const c=CF();if(!HALF()||!c.mid)return c;if(c._m)return c._m;return c._m=Object.assign({},c,c.mid,{k:Object.assign({},c.k,c.mid.k||{})})},RA=()=>{const c=CFM();return RA0()*(c.br?(c.br2?1+.13*Math.sin(S.t*2.3):1+.085*Math.sin(S.t*1.5)):1)},RW=()=>17*S.u,L=()=>Math.min(10,S.lv);
 const P=(q,r)=>[CX()+Math.cos(q)*(r||RA()),CY()+Math.sin(q)*(r||RA())*K];
 function reset(){midT=0;a=-Math.PI/2;dir=1;w=1.4+.07*L();cops=[];peeps=[];puds=[];donut=null;dT=4;freeze=0;boost=0;cT=1.6;pT=.2;flip=0;lives=3;inv=1;flash=0;chain=0;chainT=0;pops=[];globs=[];fl=0;sT=0;trail=[];boss=null;setBoss();
  motes=[];for(let i=0;i<18;i++)motes.push({x:R(0,1),y:R(0,1),v:R(.01,.04),s:R(1,2.6),p:R(0,9)})}
 function setBoss(){boss=null;if(S.lv===5)boss={k:'heli',hp:20,hpM:20,sa:a+Math.PI,heat:0,x:0,y:0,hit:0,out:0,in:0};else if(S.lv===10)boss={k:'swat',hp:28,hpM:28,ta:a+Math.PI,r:1.32,sw:0,swT:4,hit:0,out:0,in:0}}
 function pop(txt,X,Y,c,s){pops.push({txt,x:X,y:Y,c,s:s||18,l:0});if(pops.length>10)pops.shift()}
 function sw(){if(flip>.1)return;dir*=-1;flip=.22;tone(560,.05,'triangle',.04,420);const[X,Y]=P(a);S.P.burst(X,Y-20*S.u,['#39ff14','#b6ff7a'],8,120*S.u,0)}
 function siren(){for(let i=0;i<4;i++)tone(i%2?620:880,.14,'square',.035,null,i*.14)}
 function ouch(why){if(inv>0||window.NW_GOD)return;lives--;inv=1.6;flash=.55;S.shake=.55;siren();chain=0;const[X,Y]=P(a);const L2=LT(S.hal());S.P.burst(X,Y-24*S.u,[L2[0][1],L2[1][1],'#ffffff'],26,260*S.u);pop(lives>0?'BUSTED!':'CAUGHT!',X,Y-70*S.u,'#ffffff',22);if(lives<=0)S.die(why)}
 function pickKind(){const k=CFM().k,ks=Object.keys(k);let tot=0;ks.forEach(q=>tot+=k[q]);let r=Math.random()*tot;for(const q of ks){r-=k[q];if(r<=0)return q}return 'car'}
 function spawnCop(){const kind=pickKind();let b,g=0;do b=a+dir*R(.9,4.6);while((cops.some(o=>ad(o.a,b)<.5)||peeps.some(o=>ad(o.a,b)<.22))&&g++<12);
  const o={a:b,l:0,m:R(3.2,4.4)+(S.lv>6?.5:0),kind,car:kind==='car'||kind==='patrol',s:kind==='foot'?.11:kind==='spike'?.075:R(.17,.21),f:Math.random()<.5?1:-1,ph:R(0,6),from:Math.random()<.5?1:-1,pv:0};
  if(kind==='patrol'){o.pv=(Math.random()<.5?-1:1)*R(.34,.5);o.m+=1}if(kind==='foot')o.pv=(Math.random()<.5?-1:1)*R(.08,.18);if(kind==='spike'){o.m=R(2,2.8);o.warn=.55}cops.push(o)}
 function spawnKid(){let b,g=0;do b=a+R(.9,5.3);while((cops.some(o=>ad(o.a,b)<.4)||peeps.some(o=>ad(o.a,b)<.3))&&g++<12);const hal=S.hal();
  peeps.push({a:b,v:R(.08,.22)*(Math.random()<.5?1:-1),l:0,ph:R(0,6),c:(hal?HHOOD:HOOD)[(Math.random()*7|0)%(hal?5:7)],hair:Math.random()*5|0,h:R(34,38),flip:false,cos:Math.random()*3|0,vip:CFM().vip&&Math.random()<.22})}
 function bossAim(){const[mx,my]=P(a);if(!boss||boss.out||boss.in<1)return;const bx=boss.k==='heli'?boss.x:P(boss.ta,RA()*boss.r)[0],by=boss.k==='heli'?boss.y:P(boss.ta,RA()*boss.r)[1]-20*S.u;globs.push({x0:mx,y0:my-30*S.u,x1:bx,y1:by,l:0,m:.45})}
 function eat(o){chainT>0?chain++:chain=1;chainT=1.6;const pts=(o.vip?50:0)+Math.min(40,10+5*(chain-1));S.add(pts);fl=.3;const[X,Y]=P(o.a);
  tone(170,.12,'sawtooth',.06,70);tone(440+Math.min(chain,8)*70,.08,'triangle',.05,null,.07);if(o.vip)tone(1320,.12,'triangle',.04,null,.12);
  S.P.burst(X,Y-14*S.u,o.vip?['#ffcf3a','#fff1a8','#39ff14']:['#39ff14','#9dff5a','#d9ffb8','#1fae05'],18,200*S.u,260);pop((o.vip?'VIP ':'')+'+'+pts,X,Y-48*S.u,o.vip?'#ffcf3a':'#c8ff9a',18);bossAim()}
 function bossHit(n){if(!boss||boss.out)return;boss.hp=Math.max(0,boss.hp-n);boss.hit=.18;tone(300,.08,'square',.05,620);if(boss.hp<=0){boss.out=.001;const bon=boss.k==='heli'?250:400;S.add(bon);S.shake=.8;
   [0,.1,.2,.32].forEach((d,i)=>tone([523,659,784,1046][i],.16,'triangle',.06,null,d));pop(boss.k==='heli'?'CHOPPER SHOOK OFF! +250':'SWAT SHOOK OFF! +400',S.W/2,S.H*.2,'#ffcf3a',22)}}
 function level(){midT=0;cops=[];globs=[];puds=[];donut=null;dT=3;freeze=0;inv=Math.max(inv,1);w=Math.max(w,1.4+.07*L());setBoss()}
 function road(b,ra,hal,u){const rw=RW(),cx=CX(),cy=CY(),ring=(r0,r1)=>{b.beginPath();b.ellipse(cx,cy,r1,r1*K,0,0,TAU);b.ellipse(cx,cy,r0,r0*K,0,0,TAU,true)};
  b.save();b.shadowColor='rgba(0,0,0,.85)';b.shadowBlur=22*u;b.shadowOffsetY=8*u;ring(ra-rw,ra+rw);b.fillStyle='#0b0f0c';b.fill();b.restore();
  if(ok(I.pool)){const ph=Math.max(8,Math.round(rw*2.4)),key=ph+'';if(pcK!==key){pcK=key;pc=document.createElement('canvas');const pw=Math.round(ph*I.pool.naturalWidth/I.pool.naturalHeight);pc.width=pw;pc.height=ph;pc.getContext('2d').drawImage(I.pool,0,0,pw,ph)}b.save();ring(ra-rw,ra+rw);b.clip();b.fillStyle=b.createPattern(pc,'repeat');b.translate(0,cy-rw);b.fillRect(-S.W,-S.H,S.W*3,S.H*3);b.restore()}
  b.save();ring(ra-rw,ra+rw);b.fillStyle='rgba(6,10,8,.42)';b.fill();b.restore();
  b.save();b.lineWidth=2.4*u;b.strokeStyle=hal?'rgba(255,170,90,.75)':'rgba(205,255,190,.7)';b.shadowColor=hal?'#ff7a1a':'#39ff14';b.shadowBlur=10*u;for(const r of[ra-rw,ra+rw]){b.beginPath();b.ellipse(cx,cy,r,r*K,0,0,TAU);b.stroke()}b.restore();
  b.save();b.strokeStyle='rgba(255,210,63,.55)';b.lineWidth=1.8*u;b.setLineDash([9*u,11*u]);b.beginPath();b.ellipse(cx,cy,ra,ra*K,0,0,TAU);b.stroke();b.restore();
  const pg=b.createRadialGradient(cx,cy,0,cx,cy,ra-rw);pg.addColorStop(0,hal?'rgba(20,4,26,.8)':'rgba(2,10,3,.78)');pg.addColorStop(1,'rgba(0,0,0,0)');b.fillStyle=pg;b.beginPath();b.ellipse(cx,cy,ra-rw,(ra-rw)*K,0,0,TAU);b.fill()}
 function sign(x,txt,X,Y,u){/* a green Atlanta street sign on a pole: the level's street */x.save();x.font=`${Math.round(12.5*u)}px ${UI}`;const tw=Math.min(S.W*.56,x.measureText(txt).width+16*u),th=19*u;
  x.fillStyle='#3b3f45';x.fillRect(X-1.5*u,Y,3*u,S.H);x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=6*u;x.fillStyle='#0f6b3a';rr(x,X-tw/2,Y-th,tw,th,3*u);x.fill();x.shadowBlur=0;x.strokeStyle='#f2f2f2';x.lineWidth=1.2*u;rr(x,X-tw/2+2*u,Y-th+2*u,tw-4*u,th-4*u,2*u);x.stroke();
  x.fillStyle='#ffffff';x.textAlign='center';x.textBaseline='middle';x.fillText(txt,X,Y-th/2+.5*u,tw-10*u);x.restore()}
 return{names:NAMES,bosses:['POLICE CHOPPER','SWAT TRUCK'],hint:'TAP TO FLIP',level,reset,resize:()=>{bgK=''},action:sw,tap:sw,ptouch:(X,Y,ph)=>{if(ph==='d')sw()},input:(d,on)=>{if(on!==false&&'lrudc'.includes(d))sw()},
 update(dt){flip=Math.max(0,flip-dt);flash=Math.max(0,flash-dt);fl=Math.max(0,fl-dt);for(const o of pops){o.l+=dt;o.y-=40*S.u*dt}pops=pops.filter(o=>o.l<.9);
  for(const m of motes){m.y-=m.v*dt;if(m.y<-.02){m.y=1.02;m.x=R(0,1)}}
  if(S.state!=='play')return;const cf=CFM();if(HALF()&&!midT&&CF().mid){midT=2.6;S.shake=.4;tone(330,.18,'square',.04);tone(495,.25,'square',.04,null,.16);flash=Math.max(flash,.2)}midT=Math.max(0,midT-dt)*(midT>0?1:0)||(HALF()?.0001:0);inv=Math.max(0,inv-dt);chainT=Math.max(0,chainT-dt);freeze=Math.max(0,freeze-dt);boost=Math.max(0,boost-dt);
  a+=dir*w*(boost>0?1.45:1)*dt;w=Math.min(3.1+.04*L(),w+.022*dt);trail.unshift(a);if(trail.length>9)trail.pop();
  const bm=boss&&!boss.out?1.5:1;cT-=dt;if(cT<=0){cT=R(.75,1.25)*Math.max(.5,1.25-.065*L())*bm*(cf.sp||1);spawnCop()}
  const maxK=4+(L()>4?1:0)+(boss?1:0)+(cf.crowd?3:0)+(cf.crowd2?2:0);pT-=dt;if(pT<=0&&peeps.length<maxK){pT=R(.45,.95)*(cf.crowd?.6:1);spawnKid()}
  if(cf.donut){dT-=dt;if(!donut&&dT<=0){let b,g=0;do b=a+R(1.4,4.9);while(cops.some(o=>ad(o.a,b)<.4)&&g++<10);donut={a:b,l:0}}if(donut){donut.l+=dt;if(donut.l>7){donut=null;dT=R(3,6)}else if(donut.l>.3&&ad(donut.a,a)<.16){const[X,Y]=P(donut.a);freeze=4.5;S.add(20);pop('DONUT BREAK!',X,Y-50*S.u,'#ff8fc0',20);tone(880,.1,'triangle',.05);tone(660,.2,'triangle',.05,null,.1);S.P.burst(X,Y-12*S.u,['#ff8fc0','#fff3c0','#d99a55'],18,180*S.u);donut=null;dT=R(7,10)}}}
  if(cf.puddle){if(puds.length<(cf.pmax||2)&&Math.random()<dt*(cf.pmax?1.6:.8)){let b,g=0;do b=a+R(1.2,5);while((cops.some(o=>ad(o.a,b)<.35)||puds.some(o=>ad(o.a,b)<.6))&&g++<10);puds.push({a:b,l:0})}
   for(const p of puds){p.l+=dt;if(!p.used&&p.l>.4&&ad(p.a,a)<.12){p.used=1;p.ul=0;boost=1.2;S.add(5);const[X,Y]=P(p.a);pop('SLIME BOOST',X,Y-40*S.u,'#9dff5a',16);S.P.burst(X,Y,['#39ff14','#d9ffb8'],16,200*S.u,300);tone(300,.18,'sine',.05,900)}}for(const p of puds)if(p.used)p.ul+=dt;puds=puds.filter(p=>p.l<6&&!(p.used&&p.ul>.4))}
  for(const o of cops){o.l+=dt;if(o.l>.8&&o.l<o.m&&o.pv&&freeze<=0)o.a+=o.pv*dt}cops=cops.filter(o=>o.l<o.m+.6);
  for(const p of peeps){p.l+=dt;const d=sd(a,p.a),near=Math.abs(d)<1.1;p.a+=(near?Math.sign(d||1)*(.38+.03*L()):p.v)*dt;const v=near?Math.sign(d||1):Math.sign(p.v);p.flip=(-Math.sin(p.a)*v)<0;
   for(const o of cops)if(o.kind!=='spike'&&o.l>.8&&o.l<o.m&&ad(o.a,p.a)<o.s+.05){p.a-=Math.sign(sd(p.a,o.a)||1)*.02;p.v=-p.v}}
  if(freeze<=0)for(const o of cops){const on=o.kind==='spike'?o.l>o.warn:o.l>.8;if(on&&o.l<o.m-.1&&ad(o.a,a)<o.s*.8){ouch(o.kind==='spike'?'spike strip · ':o.car?'the cop car got you · ':'the cops got you · ');if(S.state!=='play')return}}
  for(const p of peeps)if(!p.got&&p.l>.25&&ad(p.a,a)<.13){p.got=1;eat(p)}peeps=peeps.filter(p=>!p.got);
  for(const g of globs){g.l+=dt;if(g.l>=g.m&&!g.done){g.done=1;S.P.burst(g.x1,g.y1,['#39ff14','#d9ffb8','#1fae05'],16,180*S.u,200);bossHit(1)}}globs=globs.filter(g=>g.l<g.m+.05);
  if(boss){boss.hit=Math.max(0,boss.hit-dt);boss.in+=dt;if(boss.out){boss.out+=dt}
   else if(boss.k==='heli'){const d=sd(boss.sa,a);boss.sa+=Math.max(-1,Math.min(1,d*2))*(.62+.05*L())*(cf.p2?1.45:1)*dt;
    if(boss.in>1.6&&ad(boss.sa,a)<.2){boss.heat+=dt;if(boss.heat>(cf.p2?.42:.55)){boss.heat=0;ouch('the chopper spotlight got you · ');if(S.state!=='play')return}}else boss.heat=Math.max(0,boss.heat-dt*.6);
    for(const o of cops)if(o.car&&o.l>.8&&o.l<o.m&&!o.spot&&ad(o.a,boss.sa)<.16){o.spot=1;o.m=Math.min(o.m,o.l+.5);const[X,Y]=P(o.a);pop('WRONG CAR!',X,Y-50*S.u,'#ffcf3a',17);S.P.burst(X,Y-20*S.u,['#ffffff','#ffcf3a'],14,160*S.u);bossHit(2)}}
   else{boss.ta+=(.5+.02*L())*(cf.p2?1.3:1)*dt;boss.swT-=dt;
    if(boss.sw===0&&boss.swT<=0){boss.sw=1;boss.swT=.9;tone(220,.5,'sawtooth',.04,520)}
    else if(boss.sw===1){if(boss.swT<=0){boss.sw=2;boss.swT=1.1}}
    else if(boss.sw===2){if(boss.swT<=0){boss.sw=0;boss.swT=cf.p2?R(2.2,3.2):R(3.6,5)}}
    const tr=boss.sw===2?1:1.32;boss.r+=(tr-boss.r)*Math.min(1,dt*7);
    if(boss.r<1.12&&ad(boss.ta,a)<.21){ouch('the SWAT truck got you · ');if(S.state!=='play')return}}}
  sT+=dt;if(sT>.5){sT=0;S.add(1)}},
 draw(x){const W=S.W,H=S.H,u=S.u,t=S.t,cx=CX(),cy=CY(),ra=RA(),rw=RW(),hal=S.hal(),cf=CF(),cm=CFM();
  /* back layer (cached per level): this level's slice of the real EA Monster / Anyways art, graded into its own Zone 6 night */
  const im=I[cf.im],key=W+'x'+H+'L'+S.lv+(ok(im)?1:0)+(ok(I.pool)?1:0);if(bgK!==key){bgK=key;bgc=document.createElement('canvas');bgc.width=Math.ceil(W);bgc.height=Math.ceil(H);const b=bgc.getContext('2d');
   b.fillStyle='#040805';b.fillRect(0,0,W,H);
   if(ok(im)){const sr=cf.src||[0,0,im.naturalWidth,im.naturalHeight],s=Math.max(W/sr[2],H*.86/sr[3]),dw=sr[2]*s,dh=sr[3]*s;b.drawImage(im,sr[0],sr[1],sr[2],sr[3],(W-dw)/2,0,dw,dh);const f=b.createLinearGradient(0,dh*.7,0,dh);f.addColorStop(0,'rgba(4,8,5,0)');f.addColorStop(1,'rgba(4,8,5,1)');b.fillStyle=f;b.fillRect(0,dh*.7-1,W,dh*.3+2)}
   const g=b.createLinearGradient(0,0,0,H);g.addColorStop(0,cf.g[0]);g.addColorStop(.5,cf.g[1]);g.addColorStop(1,cf.g[2]);b.fillStyle=g;b.fillRect(0,0,W,H);
   b.globalCompositeOperation='lighter';for(const q of cf.gl)glow(b,W*q[0],H*q[1],W*q[2],q[3]);b.globalCompositeOperation='source-over';
   if(cf.flood&&ok(I.pool)){const fh=H*.3,pw=fh*1.6*I.pool.naturalWidth/I.pool.naturalHeight/6;b.save();b.globalAlpha=.55;for(let X=0;X<W;X+=pw)b.drawImage(I.pool,0,0,I.pool.naturalWidth/6,I.pool.naturalHeight,X,H-fh,pw+1,fh);b.restore();const fg=b.createLinearGradient(0,H-fh,0,H-fh*.6);fg.addColorStop(0,'rgba(57,255,20,.35)');fg.addColorStop(1,'rgba(57,255,20,0)');b.fillStyle=fg;b.fillRect(0,H-fh,W,fh*.4)}
   const vg=b.createRadialGradient(W/2,H*.46,Math.min(W,H)*.25,W/2,H*.5,Math.max(W,H)*.72);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.62)');b.fillStyle=vg;b.fillRect(0,0,W,H);
   if(!cf.br)road(b,ra,hal,u)}
  x.drawImage(bgc,0,0,W,H);if(cm.tint){x.fillStyle=cm.tint;x.fillRect(0,0,W,H)}if(cf.br)road(x,ra,hal,u);
  /* centre: the Anyways swirl, glowing slime green (pumpkin orange on L11) */
  const sk=hal?'h':'n';if(ok(I.sw)&&!swc[sk]){const c=document.createElement('canvas');c.width=I.sw.naturalWidth;c.height=I.sw.naturalHeight;const q=c.getContext('2d');q.drawImage(I.sw,0,0);q.globalCompositeOperation='source-in';const gg=q.createLinearGradient(0,0,c.width,c.height);gg.addColorStop(0,hal?'#ffb36b':'#d9ffb8');gg.addColorStop(.5,hal?'#ff7a1a':'#39ff14');gg.addColorStop(1,hal?'#8a2be2':'#0f8a0f');q.fillStyle=gg;q.fillRect(0,0,c.width,c.height);swc[sk]=c}
  if(swc[sk]){const c=swc[sk],s=(ra-rw)*1.15/c.width;x.save();x.translate(cx,cy);x.scale(1,K);x.globalCompositeOperation='lighter';glow(x,0,0,(ra-rw)*.7,hal?'rgba(255,120,30,.14)':'rgba(57,255,20,.1)');x.rotate(t*.5*dir);x.globalAlpha=.32;x.drawImage(c,-c.width*s/2,-c.height*s/2,c.width*s,c.height*s);x.restore()}
  /* rising slime motes */x.save();x.globalCompositeOperation='lighter';for(const m of motes)glow(x,m.x*W+Math.sin(t+m.p)*6*u,m.y*H,m.s*3*u,hal?'rgba(255,140,40,.5)':'rgba(120,255,80,.45)',.6);x.restore();
  const L2=LT(hal),lightPools=()=>{x.save();x.globalCompositeOperation='lighter';for(const o of cops){if(o.l<.8||o.kind==='spike'||freeze>0)continue;const[X,Y]=P(o.a),on=((t+o.ph)*7|0)%2;glow(x,X,Y,(o.car?46:28)*u,`rgba(${L2[on][0]},.42)`,Math.min(1,(o.m+.6-o.l)*2))}x.restore()};lightPools();
  /* slime puddles */for(const p of puds){const[X,Y]=P(p.a),k=Math.min(1,p.l*3)*(p.used?Math.max(0,1-p.ul*2.5):1);x.save();x.globalAlpha=k;const pg=x.createRadialGradient(X-4*u,Y-1*u,1,X,Y,20*u);pg.addColorStop(0,'#d9ffb8');pg.addColorStop(.35,'#39ff14');pg.addColorStop(1,'rgba(15,90,15,.0)');x.fillStyle=pg;x.beginPath();x.ellipse(X,Y,22*u,8*u,0,0,TAU);x.fill();x.globalCompositeOperation='lighter';glow(x,X,Y,26*u,'rgba(57,255,20,.35)');x.restore()}
  /* warnings where police are pulling in */for(const o of cops)if(o.l<(o.warn||.8)){const[X,Y]=P(o.a);x.save();x.globalAlpha=.4+.4*Math.sin(t*28);x.strokeStyle=o.kind==='spike'?'#ffcf3a':L2[(t*8|0)%2][1];x.lineWidth=3*u;x.beginPath();x.ellipse(X,Y,Math.max(14*u,o.s*ra*.9),7*u,0,0,TAU);x.stroke();x.restore()}
  if(boss&&boss.k==='swat'&&boss.sw===1&&!boss.out){const[X,Y]=P(boss.ta);x.save();x.globalAlpha=.5+.45*Math.sin(t*30);x.fillStyle='#ff2d3c';x.beginPath();x.ellipse(X,Y,30*u,9*u,0,0,TAU);x.fill();x.restore();txtC(x,'!',X,Y-4*u,20*u,'#fff')}
  /* everything standing on the street, back to front */
  const D=[];for(const o of cops){if(o.kind==='spike'){if(o.l<o.warn)continue;const[X,Y]=P(o.a),k=Math.min(1,(o.l-o.warn)*5),out=Math.max(0,o.l-o.m);D.push({y:Y-30,f:()=>{x.save();x.globalAlpha=Math.max(0,1-out*2)*k;x.translate(X,Y);x.rotate(Math.atan2(Math.sin(o.a)*K,Math.cos(o.a)));spikes(x,(rw*2+6*u)*k,6*u);x.restore()}});continue}
   const k=Math.min(1,o.l/.8),out=Math.max(0,o.l-o.m),r=ra+(1-ease(k))*ra*.9*o.from+out*ra*1.4*o.from;const[X,Y]=P(o.a,r);D.push({y:Y,f:()=>{x.save();x.globalAlpha=Math.max(0,1-out*1.8)*Math.min(1,k*2)*(freeze>0?.75:1);x.translate(X,Y+3*u);const tx=-Math.sin(o.a)*(o.pv?Math.sign(o.pv):o.f);x.scale(tx<0?-1:1,1);if(o.car)copCar(x,62*u,33*u,freeze>0?0:t+o.ph,hal,tx<0?-1:1);else copMan(x,40*u,freeze>0?0:t,o.ph,hal);x.restore();if(freeze>0&&k>=1)txtC(x,'z',X+12*u+Math.sin(t*3+o.ph)*3*u,Y-40*u-((t*20+o.ph*9)%14)*u,12*u,'#ff8fc0')}})}
  if(donut){const[X,Y]=P(donut.a),k=Math.min(1,donut.l*4);D.push({y:Y,f:()=>{x.save();x.globalCompositeOperation='lighter';glow(x,X,Y-10*u,30*u,'rgba(255,120,190,.45)',.6+.3*Math.sin(t*6));x.restore();x.save();x.translate(X,Y+3*u-Math.abs(Math.sin(t*4))*3*u);x.globalAlpha=k;donutBox(x,1.15*u,t);x.restore()}})}
  for(const p of peeps){const[X,Y]=P(p.a),k=Math.min(1,p.l*4);D.push({y:Y,f:()=>{x.save();x.globalAlpha=k;if(p.vip){x.save();x.globalCompositeOperation='lighter';glow(x,X,Y-14*u,26*u,'rgba(255,207,58,.55)');x.restore()}if(hal&&p.cos===1)costume(x,X,Y+4*u,p.h*u,p,t);else{kid(x,X,Y+4*u,p.h*u,p,t);if(hal)costume(x,X,Y+4*u,p.h*u,p,t)}
   if(p.vip){const s=p.h*u/60;x.strokeStyle='#ffcf3a';x.lineWidth=2.2*s*1.4;x.beginPath();x.arc(X,Y+4*u-46*s,7*s,.15*Math.PI,.85*Math.PI);x.stroke();x.fillStyle='#ffcf3a';x.beginPath();x.arc(X,Y+4*u-38.5*s,2.2*s*1.3,0,TAU);x.fill()}x.restore()}})}
  if(boss&&boss.k==='swat'){const out=boss.out,[X,Y]=P(boss.ta,ra*boss.r+out*ra*2);D.push({y:Y,f:()=>{x.save();x.globalAlpha=Math.max(0,1-out);x.translate(X,Y+4*u);const tx=Math.sin(boss.ta);x.scale(tx<0?-1:1,1);if(out)x.rotate(out*3);swat(x,92*u,48*u,t,hal,boss.hit>0,tx<0?-1:1);x.restore()}})}
  const[MX,MY]=P(a);D.push({y:MY,f:()=>{
   x.save();x.globalCompositeOperation='lighter';trail.forEach((q,i)=>{const[X,Y]=P(q);glow(x,X,Y-6*u,(16-i)*u*(boost>0?1.5:1),hal?'rgba(255,130,40,.5)':'rgba(57,255,20,.5)',.5-i*.05)});x.restore();
   x.save();x.translate(MX,MY+4*u);x.fillStyle='rgba(0,0,0,.5)';x.beginPath();x.ellipse(0,0,24*u,6*u,0,0,TAU);x.fill();
   if(inv>0&&S.state==='play'&&((t*14|0)%2))x.globalAlpha=.45;
   const ch=fl>0?Math.sin((1-fl/.3)*Math.PI):0,lean=-Math.sin(a)*dir;x.rotate(lean*.1+Math.sin(t*6)*.03);x.scale(1+ch*.22+flip*.4,1-ch*.2-flip*.3);
   const mh=66*u;/* Ki 4:07 AM: a lil smaller (70%, scale only) */if(ok(I.mon)){const mw=mh*I.mon.naturalWidth/I.mon.naturalHeight;x.shadowColor=hal?'rgba(255,120,30,.8)':'rgba(57,255,20,.75)';x.shadowBlur=14*u;x.drawImage(I.mon,-mw/2,-mh+2*u-Math.abs(Math.sin(t*9))*3*u,mw,mh)}
   else C.slimeBall(x,0,-16*u,16*u,t,'#d10f1d');x.restore()}});
  D.sort((p,q)=>p.y-q.y).forEach(d=>d.f());
  if(cm.dark&&S.state==='play'){const dg=x.createRadialGradient(MX,MY-24*u,36*u,MX,MY-24*u,165*u);dg.addColorStop(0,'rgba(0,0,0,0)');dg.addColorStop(1,'rgba(0,0,0,.9)');x.fillStyle=dg;x.fillRect(-20,-20,W+40,H+40);lightPools();
   x.save();x.globalCompositeOperation='lighter';for(const p of peeps){const[X,Y]=P(p.a);glow(x,X,Y-20*u,10*u,'rgba(255,255,220,.35)')}x.restore()}
  for(const g of globs){const k=Math.min(1,g.l/g.m),X=g.x0+(g.x1-g.x0)*k,Y=g.y0+(g.y1-g.y0)*k-Math.sin(k*Math.PI)*60*u;x.save();x.globalCompositeOperation='lighter';glow(x,X,Y,16*u,'rgba(57,255,20,.6)');x.restore();x.fillStyle='#39ff14';x.beginPath();x.arc(X,Y,5*u,0,TAU);x.fill();x.fillStyle='#d9ffb8';x.beginPath();x.arc(X-1.5*u,Y-1.5*u,2*u,0,TAU);x.fill()}
  if(boss&&boss.k==='heli'){const out=boss.out,e=ease(Math.min(1,boss.in/1.4));boss.x=cx+Math.sin(t*.8)*W*.22;boss.y=cy-ra*K-74*u-(1-e)*H*.4-out*H*.6;
   const[SX,SY]=P(boss.sa);if(!out&&boss.in>.8){x.save();x.globalCompositeOperation='lighter';const lg=x.createLinearGradient(boss.x,boss.y,SX,SY);const hot=boss.heat>0;lg.addColorStop(0,'rgba(255,250,210,.5)');lg.addColorStop(1,hot?'rgba(255,120,120,.28)':'rgba(255,250,210,.2)');x.fillStyle=lg;x.beginPath();x.moveTo(boss.x+6*u,boss.y+8*u);x.lineTo(SX-30*u,SY);x.lineTo(SX+30*u,SY);x.closePath();x.fill();glow(x,SX,SY,40*u,hot?'rgba(255,90,90,.6)':'rgba(255,250,210,.55)');x.restore();
    x.save();x.strokeStyle=hot?'rgba(255,120,120,.8)':'rgba(255,250,210,.6)';x.lineWidth=2*u;x.beginPath();x.ellipse(SX,SY,30*u,10*u,0,0,TAU);x.stroke();x.restore()}
   const hf=Math.cos(t*.8)>0?1:-1;x.save();x.translate(boss.x,boss.y);x.scale(hf,1);x.rotate(Math.sin(t*1.6)*.06);x.globalAlpha=Math.max(0,1-out);chopper(x,1.15*u,t,hal,boss.hit>0,hf);x.restore()}
  if(hal){x.save();x.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const X=W*(.5+.45*Math.sin(t*.13+i*1.7)),Y=H*(.25+.18*i)+Math.sin(t*.3+i)*20*u;glow(x,X,Y,W*.42,i%2?'rgba(150,40,255,.16)':'rgba(255,110,20,.13)')}x.restore()}
  if(S.state==='play')sign(x,cf.n,W*.79,H*.795,u);
  for(const o of pops)txtC(x,o.txt,o.x,o.y,o.s*u,o.c);if(midT>.001&&CF().mid){const k=Math.min(1,(2.6-midT)*4)*Math.min(1,midT*2);x.save();x.globalAlpha=k;txtC(x,CF().mid.m,W/2,H*.25,Math.min(26*u,W*.9/Math.max(8,CF().mid.m.length)*1.6),'#ffcf3a',SP);x.restore()}
  if(flash>0){const on=(flash*14|0)%2;x.fillStyle=on?(hal?'rgba(255,110,20,.32)':'rgba(255,40,60,.32)'):(hal?'rgba(150,40,255,.32)':'rgba(40,120,255,.32)');x.globalAlpha=Math.min(1,flash*2.4);x.fillRect(-20,-20,W+40,H+40);x.globalAlpha=1}
  /* the cover's own EA MONSTER lettering */if(ok(I.title)){const big=S.state!=='play',tw=W*(big?.86:.5),th=tw*I.title.naturalHeight/I.title.naturalWidth,ty=big?H*.08:H*.885;x.save();x.shadowColor='rgba(0,0,0,.85)';x.shadowBlur=12*u;x.shadowOffsetY=4*u;x.drawImage(I.title,(W-tw)/2,ty,tw,th);x.restore();
   if(big){txtC(x,'FEEDING TIME',W/2,ty+th+16*u,26*u,hal?'#ff9a3c':'#9dff5a',SP)}}},
 hud(x){const u=S.u,W=S.W;x.save();x.font=`20px ${UI}`;x.textAlign='left';x.textBaseline='middle';x.lineWidth=4;x.strokeStyle='rgba(0,0,0,.75)';const s=S.sc.toLocaleString();x.strokeText(s,12,22);x.fillStyle='#d9ffb8';x.fillText(s,12,22);x.restore();
  if(ok(I.face))for(let i=0;i<3;i++){const s=24*u,X=W-14*u-(i+1)*s-i*4*u;x.save();x.globalAlpha=i<lives?1:.22;x.shadowColor='rgba(0,0,0,.7)';x.shadowBlur=5;x.drawImage(I.face,X,10*u,s,s);x.restore()}
  if(freeze>0)txtC(x,'DONUT BREAK '+Math.ceil(freeze),W/2,70*u,15*u,'#ff8fc0');
  if(boss&&!boss.out&&boss.in>.6){const bw=W*.62,bx=(W-bw)/2,by=46*u,bh=9*u,k=boss.hp/boss.hpM;x.save();txtC(x,boss.k==='heli'?'POLICE CHOPPER':'SWAT TRUCK',W/2,by-9*u,13*u,'#ffffff');x.fillStyle='rgba(0,0,0,.65)';rr(x,bx-2,by-2,bw+4,bh+4,bh/2+2);x.fill();
   const g=x.createLinearGradient(bx,0,bx+bw,0);const L3=LT(S.hal());g.addColorStop(0,L3[0][1]);g.addColorStop(1,L3[1][1]);x.fillStyle=g;rr(x,bx,by,Math.max(bh,bw*k),bh,bh/2);x.fill();x.fillStyle='rgba(255,255,255,.3)';rr(x,bx+2,by+1,Math.max(bh,bw*k)-4,bh*.35,bh/4);x.fill();x.restore()}},
 st:()=>({bossHP:boss?Math.max(0,boss.hp):null,a,dir,lives,cops:cops.length,people:peeps.length,boss:boss?boss.hp:null,bossOut:boss?!!boss.out:null,lvName:CF().n,half:HALF(),mid:HALF()&&CF().mid?CF().mid.m:null,freeze:+freeze.toFixed(1)})}});
window.NW_LVNAMES=Object.assign(window.NW_LVNAMES||{},{aorbit:NAMES});
if(window.NWLevelKit)NWLevelKit.apply();})();
