/* NUDY WORLD era game: RICH SHOOTER HOOPS (Rich Shooter era). Rich Shooter as in a hooper: time the gold power meter and drain the shot. Miss three and the game is over. Levels, LEVEL cards, level select, bosses at 5 and 10 and the Halloween bonus come from nw-levelkit.js; shared helpers from ng-core.js. Canvas only, no guns, no smoke, cups or drug pickups, no Chucky. Websites by Ki. */
(()=>{const C=window.NGC;if(!C)return;const{TAU,R,UI,SP,glow,tone,hud,txtC,poster,neon,rr,vgn,slimeBall,diamond,base}=C;

base('rhoops',S=>{let m,md,hoop,ball,lives,streak,msg,mT;
 /* boss levels 5 and 10: the hoop slides on a track and the gold band is thinner */
 function reset(){m=0;md=1;lives=3;streak=0;ball=null;msg='';mT=0;place()}
 function place(){hoop={x:R(.52,.68)*S.W,y:R(.28,.44)*S.H,ph:R(0,9)};const d=Math.hypot(hoop.x-S.W*.2,hoop.y-S.H*.78)/Math.hypot(S.W,S.H);hoop.z=Math.min(.86,Math.max(.32,d*1.45+.08));hoop.zw=S.boss()?.095:.13;hoop.bx=hoop.x}
 function shoot(){if(ball||S.state!=='play')return;const ok=Math.abs(m-hoop.z)<hoop.zw/2,near=Math.abs(m-hoop.z)<hoop.zw;ball={t:0,d:.85,x0:S.W*.2,y0:S.H*.78,ok,near,off:ok?0:(m-hoop.z)*S.W*1.4};tone(300,.08,'triangle',.05,600)}
 function land(){const b=ball;ball=null;if(b.ok){streak++;const pts=10+(streak>=3?10:0);S.add(pts);msg=streak>=3?'ON FIRE +'+pts:'SWISH +'+pts;tone(880,.12,'square',.05,1320);S.P.burst(hoop.x,hoop.y,['#ffd84a','#fff1a8','#fff'],30,260*S.u);hoop.zw=Math.max(.07,hoop.zw-.004)}
  else{streak=0;lives--;msg=b.near?'RIM OUT':'AIRBALL';tone(160,.2,'sawtooth',.05,90);S.shake=.3;if(lives<=0){mT=1;return S.die('3 misses · ')}}mT=1;place()}
 return{hint:'TAP WHEN THE METER HITS GOLD',reset,resize:place,action:shoot,tap:shoot,ptouch:(X,Y,ph)=>{if(ph==='d')shoot()},input:d=>{if(d==='c'||d==='u')shoot()},
 update(dt){mT=Math.max(0,mT-dt);if(hoop&&hoop.bx!=null)hoop.x=S.boss()?Math.max(S.W*.42,Math.min(S.W*.7,hoop.bx+Math.sin(S.t*1.7)*S.W*.12)):hoop.bx;if(S.state!=='play')return;if(!ball){m+=md*dt*.9;if(m>1){m=1;md=-1}if(m<0){m=0;md=1}}else{ball.t+=dt;if(ball.t>=ball.d)land()}},
 draw(x){const W=S.W,H=S.H,u=S.u,t=S.t;const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#050505');g.addColorStop(.7,'#1c1608');g.addColorStop(1,'#3a2a0a');x.fillStyle=g;x.fillRect(0,0,W,H);
  neon(x,'RICH SHOOTER',W*.42,H*.1,30*u,'#ffcf3a',t);
  for(let i=0;i<22;i++){const fx=(i*61.7)%W,fy=H*.52+(i%4)*7*u;x.globalCompositeOperation='lighter';glow(x,fx,fy,6*u,'rgba(255,220,120,.7)',.3+.7*Math.abs(Math.sin(t*3+i*1.7)));x.globalCompositeOperation='source-over'}
  x.fillStyle='#2a1d06';x.fillRect(0,H*.82,W,H);x.strokeStyle='rgba(212,160,23,.5)';x.lineWidth=2*u;x.beginPath();x.ellipse(W*.5,H*.9,W*.42,H*.05,0,0,TAU);x.stroke();
  /* hoop */if(S.boss()){x.strokeStyle='rgba(212,160,23,.4)';x.setLineDash([6*u,6*u]);x.lineWidth=2*u;x.beginPath();x.moveTo(W*.4,hoop.y-64*u);x.lineTo(W*.78,hoop.y-64*u);x.stroke();x.setLineDash([])}const hx=hoop.x,hy=hoop.y+Math.sin(t*1.5+hoop.ph)*3*u;x.fillStyle='rgba(255,255,255,.92)';rr(x,hx-6*u,hy-58*u,58*u,46*u,3*u);x.fill();x.strokeStyle='#d4a017';x.lineWidth=2.5*u;x.strokeRect(hx+8*u,hy-46*u,24*u,20*u);
  x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=1.3*u;for(let i=0;i<5;i++){x.beginPath();x.moveTo(hx-16*u+i*8*u,hy);x.lineTo(hx-12*u+i*6*u,hy+22*u);x.stroke()}
  x.globalCompositeOperation='lighter';glow(x,hx,hy,26*u,'rgba(255,200,60,.45)');x.globalCompositeOperation='source-over';x.strokeStyle='#ffb21f';x.lineWidth=4*u;x.beginPath();x.ellipse(hx,hy,19*u,5*u,0,0,TAU);x.stroke();
  /* ball */let bx=W*.2,by=H*.78;if(ball){const k=ball.t/ball.d,tx=hoop.x+ball.off,ty=hoop.y-6*u;bx=ball.x0+(tx-ball.x0)*k;by=ball.y0+(ty-ball.y0)*k-Math.sin(k*Math.PI)*H*.32}
  x.save();x.translate(bx,by);x.rotate(t*6);x.globalCompositeOperation='lighter';glow(x,0,0,26*u,'rgba(255,200,60,.5)');x.globalCompositeOperation='source-over';const bg2=x.createRadialGradient(-5*u,-5*u,1,0,0,14*u);bg2.addColorStop(0,'#fff1a8');bg2.addColorStop(.5,'#d4a017');bg2.addColorStop(1,'#6a4a00');x.fillStyle=bg2;x.beginPath();x.arc(0,0,14*u,0,TAU);x.fill();x.strokeStyle='rgba(40,20,0,.7)';x.lineWidth=1.4*u;x.beginPath();x.moveTo(-14*u,0);x.lineTo(14*u,0);x.moveTo(0,-14*u);x.lineTo(0,14*u);x.stroke();x.beginPath();x.arc(-18*u,0,14*u,-.9,.9);x.stroke();x.beginPath();x.arc(18*u,0,14*u,Math.PI-.9,Math.PI+.9);x.stroke();x.restore();
  /* meter */const mx=W-28*u,my0=H*.3,mh=H*.48;x.fillStyle='rgba(0,0,0,.6)';rr(x,mx-9*u,my0,18*u,mh,9*u);x.fill();x.fillStyle='rgba(255,215,74,.85)';x.fillRect(mx-9*u,my0+mh*(1-hoop.z-hoop.zw/2),18*u,mh*hoop.zw);x.strokeStyle='#d4a017';x.lineWidth=2*u;rr(x,mx-9*u,my0,18*u,mh,9*u);x.stroke();const py=my0+mh*(1-m);x.fillStyle='#fff';x.beginPath();x.moveTo(mx-16*u,py);x.lineTo(mx-9*u,py-5*u);x.lineTo(mx-9*u,py+5*u);x.fill();x.fillRect(mx-9*u,py-1.5*u,18*u,3*u);
  if(mT>0)txtC(x,msg,W/2,H*.62-(1-mT)*20*u,26*u,msg.startsWith('SW')||msg.startsWith('ON')?'#ffd84a':'#ff5a3c',SP);vgn(x,W,H,.45)},
 hud(x){hud(x,S.sc+'  ·  '+'\u25CF'.repeat(Math.max(0,lives))+(streak>=3?'  ·  ON FIRE':''),'#fff1a8')},st:()=>({m,lives,z:hoop.z})}});

if(window.NWLevelKit)NWLevelKit.apply();})();
