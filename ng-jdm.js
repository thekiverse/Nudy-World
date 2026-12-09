/* NUDY WORLD era game: GUMBO RECALL, round 4 (Ki 4:17 AM Oct 19: "Need to look like the table with snake but the placements need to be good"; 4:18 AM: "Hate this gumbo font everywhere").
The play scene IS the real Gumbo cover table (img/cover-gumbo.webp) at the cover's own perspective, with the green snake as the centerpiece.
The dishes you play are the cover's own plates, cut from the cover at runtime and sitting exactly where they sit on the album, so every placement is the cover's own.
When plates swap or the Lazy Susan turns, the spot they leave shows bare tablecloth sampled from the same cover, and each plate is fitted to the spot it lands on.
Clean type only: Anton caps with a soft shadow for the header, dark chip labels, status and boss text (no kraft/brush/Creepster lettering in this game).
Ten courses (4, 6 and 8 dishes), bosses at 5 (THE LAZY SUSAN) and 10 (THE SNAKE) with HP bars, haunted L11. Websites by Ki. */
(()=>{const C=window.NGC;if(!C)return;const{TAU,R,UI,glow,tone,txtC,base}=C;
const CV=C.img('img/cover-gumbo.webp');
/* dishes in the cover's 800x800 space: c = plate ellipse [cx,cy,rx,ry] (tap target + fit), m = cut-out ellipses (plate + anything standing on it), l = label chip centre */
const F={
 pancakes:{n:'PANCAKES',c:[527,110,100,52],m:[[527,110,102,54],[527,78,82,46]],l:[527,156],g:'rgba(255,214,120,.9)'},
 chicken:{n:'CHICKEN',c:[366,182,98,42],m:[[366,182,100,44],[386,108,40,52]],l:[362,220],g:'rgba(255,200,110,.9)'},
 peaches:{n:'PEACHES',c:[680,213,113,58],m:[[680,213,116,60],[700,162,90,56]],l:[712,262],g:'rgba(255,170,90,.9)'},
 greens:{n:'GREEN BEANS',c:[142,290,61,35],m:[[142,290,63,37]],l:[142,320],g:'rgba(150,255,110,.85)'},
 sprouts:{n:'SPROUTS',c:[280,412,72,36],m:[[280,412,74,38]],l:[280,444],g:'rgba(170,255,120,.85)'},
 shrimp:{n:'SHRIMP',c:[655,458,75,52],m:[[655,458,77,54]],l:[655,502],g:'rgba(255,120,90,.9)'},
 peppers:{n:'PEPPERS',c:[711,568,71,50],m:[[711,568,73,52]],l:[711,610],g:'rgba(120,255,120,.85)'},
 gumbo:{n:'GUMBO',c:[412,620,158,108],m:[[412,620,160,110]],l:[412,708],g:'rgba(255,170,60,.9)'},
 cash:{n:'CASH',c:[100,572,90,62],m:[[100,572,92,64],[96,540,76,42]],l:[100,624],g:'rgba(140,255,150,.85)'},
 fruit:{n:'PASSION FRUIT',c:[706,68,84,40],m:[[706,68,86,42],[700,40,80,38]],l:[706,104],g:'rgba(255,150,210,.85)'}};
const MOUTH=[452,458],HEAD=[488,400],TC=[430,400]; /* the snake's open mouth, its head, and the table's centre for the Lazy Susan */
/* every level: its own course of dishes (first four answer the stick: up, right, down, left), its own light and its own twist */
const LV=[null,
 {d:['pancakes','shrimp','gumbo','greens'],dim:.5},
 {d:['pancakes','peaches','sprouts','chicken'],dim:.48,warm:1},
 {d:['chicken','shrimp','gumbo','greens','sprouts','peppers'],dim:.5},
 {d:['fruit','shrimp','gumbo','sprouts'],sh:1,dim:.5},
 {d:['pancakes','peaches','peppers','gumbo','cash','greens'],spin:1,hp:5,dim:.52},
 {d:['chicken','shrimp','cash','sprouts','peppers','fruit'],dark:1,dim:.68},
 {d:['pancakes','shrimp','gumbo','greens','sprouts','peaches'],rev:1,dim:.5},
 {d:['pancakes','peaches','gumbo','greens','chicken','sprouts','shrimp','peppers'],sh:1,fast:1,dim:.5},
 {d:['chicken','shrimp','gumbo','greens','fruit','sprouts','peppers','cash'],sh:1,dark:1,dim:.64},
 {d:['pancakes','peaches','gumbo','greens','sprouts','shrimp','peppers','cash'],spin:1,sh:1,snake:1,hp:7,dim:.54},
 {d:['pancakes','shrimp','gumbo','greens','sprouts','peaches'],hal:1,dim:.52}];
const NAMES=['SUNDAY DINNER',"BREAKFAST AT NUDY'S",'SIX PLATES','MUSICAL PLATES','BOSS','CANDLELIGHT','SEND IT BACK','THE DINNER RUSH','LAST CALL','BOSS','HAUNTED SUPPER'];
const TIPS=['WATCH THE TABLE, THEN PLAY IT BACK','A WHOLE NEW COURSE','SIX DISHES NOW','THE PLATES SWAP PLACES','THE LAZY SUSAN TURNS THE TABLE','ONLY THE CALLED DISH LIGHTS UP','PLAY IT BACKWARDS','EIGHT PLATES THAT SWAP','DIM LIGHTS + SWAPS','THE SNAKE TURNS THE TABLE','HAUNTED SUPPER'];
/* cut-outs and bare-cloth patches, made once from the cover (cover pixel space) */
function soft(y,m,pad,blur){y.save();y.shadowColor='#000';y.shadowBlur=blur;y.shadowOffsetX=4000;y.fillStyle='#000';for(const e of m){y.beginPath();y.ellipse(e[0]-pad[0]-4000,e[1]-pad[1],e[2],e[3],0,0,TAU);y.fill()}y.restore()}
function box(m,p){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const e of m){a=Math.min(a,e[0]-e[2]);b=Math.min(b,e[1]-e[3]);c=Math.max(c,e[0]+e[2]);d=Math.max(d,e[1]+e[3])}return[Math.floor(a-p),Math.floor(b-p),Math.ceil(c-a+2*p),Math.ceil(d-b+2*p)]}
const SPR={};function sprite(k){if(SPR[k])return SPR[k];if(!CV.complete||!CV.naturalWidth)return null;const f=F[k],b=box(f.m,3),c=document.createElement('canvas');c.width=b[2];c.height=b[3];const y=c.getContext('2d');
 soft(y,f.m,[b[0],b[1]],1.6);y.globalCompositeOperation='source-in';y.drawImage(CV,b[0],b[1],b[2],b[3],0,0,b[2],b[3]);return SPR[k]={c,b}}
let CLT=null;function clothTile(){if(CLT)return CLT;if(!CV.complete||!CV.naturalWidth)return null;const c=document.createElement('canvas');c.width=300;c.height=140;const y=c.getContext('2d');
 /* bare paisley from the cover's own cloth (top edge, between the GUMBO bag and the fries), mirrored so it tiles */
 const sx=196,sy=8,sw=150,sh=70;y.drawImage(CV,sx,sy,sw,sh,0,0,150,70);y.save();y.translate(300,0);y.scale(-1,1);y.drawImage(CV,sx,sy,sw,sh,0,0,150,70);y.restore();y.save();y.translate(0,140);y.scale(1,-1);y.drawImage(c,0,0,300,70,0,0,300,70);y.restore();return CLT=c}
const PAT={};function patch(k){if(PAT[k])return PAT[k];const t=clothTile();if(!t)return null;const f=F[k],b=box(f.m,10),c=document.createElement('canvas');c.width=b[2];c.height=b[3];const y=c.getContext('2d');
 soft(y,f.m.map(e=>[e[0],e[1],e[2]+5,e[3]+5]),[b[0],b[1]],7);y.globalCompositeOperation='source-in';for(let a=-((b[1])%140);a<b[3];a+=140)for(let q=-((b[0])%300);q<b[2];q+=300)y.drawImage(t,q,a);
 y.globalCompositeOperation='source-atop';const g=y.createRadialGradient(f.c[0]-b[0],f.c[1]-b[1],4,f.c[0]-b[0],f.c[1]-b[1],f.c[2]*1.1);g.addColorStop(0,'rgba(40,6,2,.10)');g.addColorStop(1,'rgba(40,6,2,.32)');y.fillStyle=g;y.fillRect(0,0,b[2],b[3]);return PAT[k]={c,b}}
const PD={};function patchD(k,lv){const key=k+'|'+lv.dim+'|'+(lv.hal?1:0);if(PD[key])return PD[key];const p=patch(k);if(!p)return null;const c=document.createElement('canvas');c.width=p.c.width;c.height=p.c.height;const y=c.getContext('2d');y.drawImage(p.c,0,0);y.globalCompositeOperation='source-atop';y.fillStyle=lv.hal?`rgba(30,6,48,${lv.dim})`:`rgba(16,3,1,${lv.dim})`;y.fillRect(0,0,c.width,c.height);if(lv.hal){y.globalCompositeOperation='color';y.fillStyle='rgba(120,40,170,.35)';y.fillRect(0,0,c.width,c.height)}return PD[key]={c,b:p.b}}
/* the table, cached per size and level light: a dim stretched copy of the cover fills the bands, the cover itself sits at its own perspective, edges blended */
let TB=null;
base('jdm',S=>{let seq,ph,i,lit,litT,gap,inp,flash,round,steam=[],okT=0,perm=[],prev=null,swT=0,swD=.55,swSpin=0,hp=0,hpM=0,hitT=0,downT=0,halfDone=0,tongue=0,msgT=0,msg='',spins=0;
 const L=()=>LV[Math.min(11,Math.max(1,S.lv))]||LV[1],N=()=>L().d.length;const TONES=[392,440,523,587,659,784,880,988];
 function lay(){const W=S.W,H=S.H,u=S.u,top=(hpM?84:62)*u,bot=78*u,A=Math.max(80,H-top-bot),s=Math.min(W/800,A/752),ox=(W-800*s)/2,oy=top+(A-752*s)/2-14*s;return{s,ox,oy,top,bot}}
 function P(px,py){const g=lay();return[g.ox+px*g.s,g.oy+py*g.s]}
 function table(){const W=S.W,H=S.H,lv=L(),key=W+'x'+H+'|'+S.lv+'|'+hpM;if(TB&&TB.k===key)return TB.c;if(!CV.complete||!CV.naturalWidth)return null;const d=Math.min(2,window.devicePixelRatio||1),c=document.createElement('canvas');c.width=Math.ceil(W*d);c.height=Math.ceil(H*d);const y=c.getContext('2d');y.scale(d,d);
  const g=lay(),cw=800*g.s,ch=800*g.s;
  /* bands: the same table, stretched and darkened, so the cloth runs edge to edge */
  y.fillStyle='#2a0605';y.fillRect(0,0,W,H);const bs=Math.max(W/800,H/800)*1.15;y.globalAlpha=.9;y.drawImage(CV,(W-800*bs)/2,(H-800*bs)/2,800*bs,800*bs);y.globalAlpha=1;y.fillStyle='rgba(18,3,2,.8)';y.fillRect(0,0,W,H);
  /* the cover table itself, feathered top and bottom into the bands */
  const fe=26*S.u,yT=Math.max(0,g.oy+14*g.s),yB=Math.min(H,g.oy+766*g.s);y.save();y.beginPath();y.rect(0,yT,W,yB-yT);y.clip();y.drawImage(CV,g.ox,g.oy,cw,ch);y.restore();
  let q=y.createLinearGradient(0,yT,0,yT+fe);q.addColorStop(0,'rgba(18,3,2,.85)');q.addColorStop(1,'rgba(18,3,2,0)');y.fillStyle=q;y.fillRect(0,yT,W,fe);
  q=y.createLinearGradient(0,yB-fe,0,yB);q.addColorStop(0,'rgba(18,3,2,0)');q.addColorStop(1,'rgba(18,3,2,.85)');y.fillStyle=q;y.fillRect(0,yB-fe,W,fe);
  /* this course's light: the table steps back so the course's plates (drawn bright on top) read clearly */
  y.fillStyle=lv.hal?`rgba(30,6,48,${lv.dim})`:`rgba(16,3,1,${lv.dim})`;y.fillRect(0,0,W,H);
  if(lv.warm){const w=y.createRadialGradient(W/2,H*.3,10,W/2,H*.3,W*.8);w.addColorStop(0,'rgba(255,214,150,.16)');w.addColorStop(1,'rgba(255,214,150,0)');y.fillStyle=w;y.fillRect(0,0,W,H)}
  if(lv.hal){y.globalCompositeOperation='color';y.fillStyle='rgba(120,40,170,.35)';y.fillRect(0,0,W,H);y.globalCompositeOperation='source-over';const o=y.createLinearGradient(0,H*.55,0,H);o.addColorStop(0,'rgba(255,110,20,0)');o.addColorStop(1,'rgba(255,110,20,.22)');y.fillStyle=o;y.fillRect(0,0,W,H)}
  const v=y.createRadialGradient(W/2,H*.52,Math.min(W,H)*.35,W/2,H*.52,Math.max(W,H)*.78);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,`rgba(0,0,0,${lv.dark?.6:.42})`);y.fillStyle=v;y.fillRect(0,0,W,H);
  TB={k:key,c};return c}
 /* where dish k sits now: slot = the home spot of dish perm[k]; moving plates glide (swap: a hop, Lazy Susan: an arc round the table) */
 function spot(j){const f=F[L().d[j]];return f}
 function at(k,useNow){const d=L().d,to=spot(perm[k]).c;if(!(prev&&swT>0))return{x:to[0],y:to[1],rx:to[2],ry:to[3],lab:spot(perm[k]).l,mv:0};
  const fr=spot(prev[k]).c,e=1-swT/swD,ee=e*e*(3-2*e);let x,y;
  if(swSpin){const a0=Math.atan2((fr[1]-TC[1])*1.6,fr[0]-TC[0]),a1r=Math.atan2((to[1]-TC[1])*1.6,to[0]-TC[0]);let a1=a1r;while(a1<a0)a1+=TAU;if(a1-a0>TAU*.75)a1-=TAU;const r0=Math.hypot(fr[0]-TC[0],(fr[1]-TC[1])*1.6),r1=Math.hypot(to[0]-TC[0],(to[1]-TC[1])*1.6),a=a0+(a1-a0)*ee,r=r0+(r1-r0)*ee;x=TC[0]+Math.cos(a)*r;y=TC[1]+Math.sin(a)*r/1.6}
  else{x=fr[0]+(to[0]-fr[0])*ee;y=fr[1]+(to[1]-fr[1])*ee-Math.sin(e*Math.PI)*70}
  const fl=spot(prev[k]).l,tl=spot(perm[k]).l;return{x,y,rx:fr[2]+(to[2]-fr[2])*ee,ry:fr[3]+(to[3]-fr[3])*ee,lab:[fl[0]+(tl[0]-fl[0])*ee,fl[1]+(tl[1]-fl[1])*ee-(swSpin?0:Math.sin(e*Math.PI)*70)],mv:Math.sin(e*Math.PI)}}
 function reset(){seq=[];ph='idle';i=0;lit=-1;litT=0;gap=.5;inp=0;flash=0;round=0;steam=[];okT=0;perm=L().d.map((_,k)=>k);prev=null;swT=0;hitT=0;downT=0;halfDone=0;msgT=0;spins=0;hp=hpM=L().hp||0}
 function say(t){msg=t;msgT=1.6}
 function next(){seq.push(Math.floor(R(0,N())));ph='show';i=0;gap=.7;round++}
 function shuffle(){prev=perm.slice();const n=N(),a=Math.floor(R(0,n));let b=Math.floor(R(0,n-1));if(b>=a)b++;const t=perm[a];perm[a]=perm[b];perm[b]=t;if(S.lv===8||S.lv===9||S.lv===10){const c2=Math.floor(R(0,n));let d2=(c2+2)%n;if(c2!==a&&c2!==b&&d2!==a&&d2!==b){const t2=perm[c2];perm[c2]=perm[d2];perm[d2]=t2}}swSpin=0;swD=swT=.6;tone(300,.18,'square',.04,520)}
 /* the Lazy Susan: every plate moves round the table to the next spot (clockwise round the snake) */
 function spin(steps){const d=L().d,n=d.length,ang=j=>{const c=F[d[j]].c;return Math.atan2((c[1]-TC[1])*1.6,c[0]-TC[0])},ring=d.map((_,j)=>j).sort((a,b)=>ang(a)-ang(b)),pos=j=>ring.indexOf(j);prev=perm.slice();perm=perm.map(j=>ring[(pos(j)+steps)%n]);swSpin=1;swD=swT=.95;spins++;tone(220,.5,'triangle',.05,330)}
 function puff(k){const p=at(k),[X,Y]=P(p.x,p.y-p.ry*.6),u=S.u;for(let n=0;n<8;n++)steam.push({x:X+R(-14,14)*u,y:Y,vx:R(-8,8)*u,vy:R(-40,-22)*u,l:0,m:R(.8,1.3),s:R(6,12)*u})}
 function want(){return L().rev?seq[seq.length-1-inp]:seq[inp]}
 function hit(k){if(S.state!=='play'||ph!=='play'||swT>0||k<0||k>=N())return;lit=k;litT=.24;tone(TONES[k],.2,'triangle',.07);puff(k);const p=at(k),[X,Y]=P(p.x,p.y);
  if(want()!==k){S.P.burst(X,Y,['#ff3b3b','#fff'],30,260*S.u);flash=.5;S.shake=.5;return S.die('a table of '+seq.length+' · ')}
  inp++;S.add(5);S.P.burst(X,Y,['#ffcf3a','#fff2c8'],10,140*S.u);
  if(inp>=seq.length){S.add(seq.length*5*(S.lv>5?2:1));ph='wait';gap=.8;flash=.3;okT=.9;const g=lay(),cx=S.W/2,cy=g.oy+400*g.s;S.P.burst(cx,cy,['#ffcf3a','#fff','#ff9a3c'],34,260*S.u);
   if(hpM&&hp>0){hp--;hitT=.4;S.shake=.35;if(hp<=0){downT=2;S.add(250);S.P.burst(cx,cy,['#ffcf3a','#fff','#7dff5a','#ff9a3c'],80,420*S.u);tone(660,.5,'triangle',.08,990)}}}}
 /* nearest plate under the finger (by its own ellipse), labels count too */
 function pick(X,Y){const g=lay(),n=N();let b=-1,bd=1e9;for(let k=0;k<n;k++){const p=at(k),cx=g.ox+p.x*g.s,cy=g.oy+p.y*g.s,rx=Math.max(26*S.u,p.rx*g.s),ry=Math.max(22*S.u,p.ry*g.s*1.25);let dd=Math.hypot((X-cx)/rx,(Y-cy)/ry);
   const lx=g.ox+p.lab[0]*g.s,ly=g.oy+p.lab[1]*g.s;if(Math.abs(X-lx)<40*S.u&&Math.abs(Y-ly)<13*S.u)dd=Math.min(dd,.5);if(dd<bd){bd=dd;b=k}}return bd<=1.3?b:-1}
 const DIR={u:0,r:1,d:2,l:3};
 function chip(x,txt,X,Y,on,u){x.save();x.font=`${Math.round(11.5*u)}px ${UI}`;x.textAlign='center';x.textBaseline='middle';const w=x.measureText(txt).width+14*u,h=18*u;x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=6*u;x.shadowOffsetY=2*u;
  x.fillStyle=on?'rgba(255,207,58,.96)':'rgba(16,6,3,.86)';x.beginPath();x.roundRect?x.roundRect(X-w/2,Y-h/2,w,h,h/2):x.rect(X-w/2,Y-h/2,w,h);x.fill();x.shadowColor='transparent';x.lineWidth=1*u;x.strokeStyle=on?'#fff2c8':'rgba(232,176,74,.75)';x.stroke();
  x.fillStyle=on?'#2a0a02':'#fff2c8';x.fillText(txt,X,Y+.6*u);x.restore()}
 return{names:NAMES,bosses:['THE LAZY SUSAN','THE SNAKE'],hint:'WATCH THE TABLE, THEN PLAY IT BACK',reset,resize:()=>{TB=null},
  level:n=>{seq=[];ph='wait';gap=1.1;inp=0;round=0;lit=-1;perm=L().d.map((_,k)=>k);prev=null;swT=0;halfDone=0;spins=0;hp=hpM=L().hp||0;downT=0;TB=null;say(TIPS[Math.min(10,n-1)])},
  begin:()=>{ph='wait';gap=.6},input:d=>{if(DIR[d]!=null)hit(DIR[d])},
  ptouch:(X,Y,p)=>{if(p!=='d')return;const k=pick(X,Y);if(k>=0)hit(k)},tap:()=>{},action:()=>{},
  update(dt){const lv=L();litT=Math.max(0,litT-dt);if(!litT&&ph!=='show')lit=-1;flash=Math.max(0,flash-dt);okT=Math.max(0,okT-dt);swT=Math.max(0,swT-dt);if(!swT)prev=null;hitT=Math.max(0,hitT-dt);downT=Math.max(0,downT-dt);msgT=Math.max(0,msgT-dt);tongue=Math.max(0,tongue-dt);
   for(const s of steam){s.l+=dt;s.x+=s.vx*dt;s.y+=s.vy*dt}steam=steam.filter(s=>s.l<s.m);if(S.state!=='play')return;
   if(!halfDone&&S.half()){halfDone=1;say(S.boss()?'PHASE 2: FASTER':'SECOND HELPING: FASTER');tone(520,.25,'triangle',.06,780)}
   if(ph==='wait'){gap-=dt;if(gap<=0)next();return}
   if(ph==='show'){gap-=dt;if(gap<=0){if(i<seq.length){lit=seq[i];litT=.4;tone(TONES[lit],.3,'triangle',.07);puff(lit);tongue=.45;i++;gap=Math.max(.26,(lv.fast?.5:.64)-round*.012-(halfDone?.08:0))}else if(!litT){ph='play';inp=0;lit=-1;if(lv.spin&&(!lv.sh||round%2))spin(halfDone?2:1);else if(lv.sh)shuffle()}}}},
  draw(x){const W=S.W,H=S.H,u=S.u,t=S.t,lv=L(),g=lay(),s=g.s;const tb=table();if(tb)x.drawImage(tb,0,0,W,H);else{x.fillStyle='#4a0c0a';x.fillRect(0,0,W,H)}
   const n=N(),d=lv.d,moving=prev&&swT>0;
   /* bare cloth where a plate has left its own spot */
   const occ=new Array(n).fill(-1);for(let k=0;k<n;k++)if(!moving)occ[perm[k]]=k;
   for(let j=0;j<n;j++){if(moving||occ[j]!==j){const pt=patchD(d[j],lv);if(pt)x.drawImage(pt.c,g.ox+pt.b[0]*s,g.oy+pt.b[1]*s,pt.b[2]*s,pt.b[3]*s)}}
   /* the snake: centrepiece; it flicks its tongue each time the table calls a dish, and glows on the snake boss */
   {const[mx,my]=P(MOUTH[0],MOUTH[1]);if(lv.snake||lv.hal){x.save();x.globalCompositeOperation='lighter';const[hx,hy]=P(HEAD[0],HEAD[1]);glow(x,hx,hy,90*s*(1+.08*Math.sin(t*3)),lv.hal?'rgba(180,90,255,.35)':'rgba(80,255,90,.30)');x.restore()}
    if(hitT>0&&lv.snake){x.save();x.globalCompositeOperation='lighter';const[hx,hy]=P(HEAD[0],HEAD[1]);glow(x,hx,hy,140*s,'rgba(255,60,40,'+(hitT*1.6)+')');x.restore()}
    const tk=tongue>0?Math.sin(Math.min(1,(.45-tongue)/.45)*Math.PI):(lv.snake?Math.max(0,Math.sin(t*5))*.5:0);if(tk>0){const len=58*s*tk,ang=Math.PI*.62+Math.sin(t*40)*.06;x.save();x.translate(mx,my);x.rotate(ang);x.strokeStyle='#c4142a';x.lineWidth=Math.max(2,4.4*s);x.lineCap='round';x.beginPath();x.moveTo(0,0);x.lineTo(len,0);x.moveTo(len,0);x.lineTo(len+9*s,-6*s);x.moveTo(len,0);x.lineTo(len+9*s,6*s);x.stroke();x.restore()}}
   /* the course's plates, bright on the dimmed table */
   const order=[...Array(n).keys()].sort((a,b)=>at(a).y-at(b).y);
   for(const k of order){const key=d[k],f=F[key],p=at(k),on=lit===k,sp=sprite(key);if(!sp)continue;const lift=on?Math.min(1,litT/.12):0,sc=Math.min(1.35,p.rx/f.c[2]),[X,Y]=P(p.x,p.y),away=moving||perm[k]!==k;
    x.save();
    if(away||lift>0||p.mv>0){x.fillStyle=`rgba(0,0,0,${.42-lift*.12})`;x.beginPath();x.ellipse(X,Y+p.ry*s*.12,p.rx*s*(1.02+p.mv*.05),p.ry*s*(1.0+p.mv*.05),0,0,TAU);x.fill()}
    if(!on&&!(lv.dark&&ph==='show')){x.save();x.globalCompositeOperation='lighter';x.strokeStyle='rgba(255,200,110,.30)';x.lineWidth=5*u;x.beginPath();x.ellipse(X,Y,p.rx*s*1.05,p.ry*s*1.08,0,0,TAU);x.stroke();x.strokeStyle='rgba(255,226,150,.55)';x.lineWidth=1.3*u;x.stroke();x.restore()}
    if(on){x.globalCompositeOperation='lighter';glow(x,X,Y,p.rx*s*2.1,f.g);x.globalCompositeOperation='source-over'}
    const up=(lift*7+p.mv*10)*u,k2=sc*(1+lift*.07+p.mv*.06);x.translate(X,Y-up);x.scale(k2,k2);x.globalAlpha=lv.dark&&!on?.36:1;x.drawImage(sp.c,(sp.b[0]-f.c[0])*s,(sp.b[1]-f.c[1])*s,sp.b[2]*s,sp.b[3]*s);
    if(on){x.globalCompositeOperation='lighter';x.globalAlpha=.32*lift;x.drawImage(sp.c,(sp.b[0]-f.c[0])*s,(sp.b[1]-f.c[1])*s,sp.b[2]*s,sp.b[3]*s);x.globalAlpha=1;x.globalCompositeOperation='source-over';
     x.strokeStyle='rgba(255,226,140,'+(.85*lift)+')';x.lineWidth=2.2*u/k2;x.beginPath();x.ellipse(0,0,f.c[2]*s*1.04,f.c[3]*s*1.06,0,0,TAU);x.stroke()}
    x.restore()}
   /* labels: clean dark chips under each plate (they ride with the plate) */
   if(!lv.dark||ph!=='show'){for(let k=0;k<n;k++){const p=at(k);if(lv.dark&&lit!==k&&ph==='show')continue;const[X,Y]=P(p.lab[0],p.lab[1]);chip(x,F[d[k]].n,X,Y,lit===k,u)}}
   if(lv.dark){x.save();x.globalCompositeOperation='lighter';const[cx,cy]=P(TC[0],TC[1]);glow(x,cx,cy,70*u*(1+.05*Math.sin(t*7)),'rgba(255,170,70,.30)');x.restore()}
   x.save();for(const st of steam){const k=st.l/st.m;x.globalAlpha=(1-k)*.35;x.fillStyle='#fff';x.beginPath();x.arc(st.x,st.y,st.s*(1+k),0,TAU);x.fill()}x.restore();
   /* header: clean GUMBO RECALL in Anton caps, course line under it */
   {const ty=26*u;x.save();x.textAlign='center';x.textBaseline='middle';x.font=`${Math.round(27*u)}px ${UI}`;x.shadowColor='rgba(0,0,0,.75)';x.shadowBlur=8*u;x.shadowOffsetY=2*u;x.fillStyle='#fff2c8';
    if('letterSpacing' in x)x.letterSpacing=(1.5*u)+'px';x.fillText('GUMBO RECALL',W/2,ty);if('letterSpacing' in x)x.letterSpacing='0px';x.shadowBlur=0;x.shadowOffsetY=0;
    const cl=(S.lv===11?'HAUNTED SUPPER':(S.boss()?(S.lv===5?'BOSS · THE LAZY SUSAN':'BOSS · THE SNAKE'):NAMES[S.lv-1]))+'  ·  COURSE '+Math.min(11,S.lv)+'  ·  '+n+' DISHES';
    x.font=`${Math.round(11.5*u)}px ${UI}`;const cw=x.measureText(cl).width;x.strokeStyle='rgba(232,176,74,.7)';x.lineWidth=1*u;x.beginPath();x.moveTo(W/2-cw/2-34*u,ty+21*u);x.lineTo(W/2-cw/2-8*u,ty+21*u);x.moveTo(W/2+cw/2+8*u,ty+21*u);x.lineTo(W/2+cw/2+34*u,ty+21*u);x.stroke();
    x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=5*u;x.fillStyle='#e8b04a';x.fillText(cl,W/2,ty+21*u);x.restore()}
   /* boss HP bar */if(hpM){const bw=W*.62,bx=(W-bw)/2,byy=72*u;x.save();x.font=`${Math.round(11*u)}px ${UI}`;x.textAlign='center';x.textBaseline='bottom';x.fillStyle='#fff';x.strokeStyle='#000';x.lineWidth=3*u;const nm=(S.lv===5?'THE LAZY SUSAN':'THE SNAKE')+(hp>0?' · '+hp+(hp===1?' ROUND LEFT':' ROUNDS LEFT'):' · DOWN!');x.strokeText(nm,W/2,byy-2*u);x.fillText(nm,W/2,byy-2*u);
    x.fillStyle='rgba(0,0,0,.7)';x.beginPath();x.roundRect?x.roundRect(bx,byy,bw,10*u,5*u):x.rect(bx,byy,bw,10*u);x.fill();const kk=Math.max(0,hp/hpM),gg=x.createLinearGradient(bx,0,bx+bw,0);gg.addColorStop(0,'#ffcf3a');gg.addColorStop(1,S.lv===10?'#3dff6a':'#ff7a1a');x.fillStyle=hitT>0?'#fff':gg;x.beginPath();x.roundRect?x.roundRect(bx+1.5*u,byy+1.5*u,(bw-3*u)*kk,7*u,3.5*u):x.rect(bx,byy,bw*kk,7*u);x.fill();x.restore()}
   const label=S.state!=='play'?'':swT>0?(swSpin?'THE TABLE TURNS · WATCH':'WATCH THE PLATES MOVE'):ph==='show'?'WATCH THE TABLE':ph==='play'?(lv.rev?'NOW PLAY IT BACKWARDS':'YOUR TURN'):'CLEAN PLATE!';
   if(label&&!document.querySelector('.cl-hint.on')){const ly=H-g.bot+22*u,lw=Math.min(W*.7,230*u),lh=30*u;x.save();x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=10*u;x.fillStyle='rgba(16,6,3,.88)';x.beginPath();x.roundRect?x.roundRect(W/2-lw/2,ly-lh/2,lw,lh,lh/2):x.rect(W/2-lw/2,ly-lh/2,lw,lh);x.fill();x.shadowColor='transparent';x.lineWidth=1*u;x.strokeStyle='rgba(232,176,74,.6)';x.stroke();x.restore();
    txtC(x,label,W/2,ly+1*u,(label.length>18?14:16)*u,ph==='play'&&!swT?'#ffcf3a':ph==='show'||swT>0?'#fff':'#9dff6a',UI)}
   if(msgT>0&&S.state==='play'){x.save();x.globalAlpha=Math.min(1,msgT*2);const my=g.oy+400*s;txtC(x,msg,W/2,my-108*s,15*u,'#fff2c8',UI);x.restore()}
   if(downT>0){x.save();x.globalAlpha=Math.min(1,downT);txtC(x,'BOSSED UP!',W/2,H*.4,38*u,'#ffcf3a',UI);x.restore()}
   if(flash>0){x.fillStyle=`rgba(255,240,210,${flash*.22})`;x.fillRect(0,0,W,H)}},
  hud(x){const t=S.sc+'  ·  ROUND '+Math.max(1,round);x.save();x.font=`${Math.round(13*S.u)}px ${UI}`;x.textAlign='left';x.textBaseline='middle';const w=x.measureText(t).width+16*S.u,h=20*S.u,yy=S.H-lay().bot+52*S.u;x.fillStyle='rgba(16,6,3,.78)';x.beginPath();x.roundRect?x.roundRect(8,yy-h/2,w,h,h/2):x.rect(8,yy-h/2,w,h);x.fill();x.fillStyle='#ffe2a8';x.fillText(t,8+8*S.u,yy+.5);x.restore()},
  st:()=>({ph,len:seq.length,n:N(),hp,seq:seq.slice(),perm:perm.slice(),moving:swT>0,lit,pos:L().d.map((k,j)=>{const p=at(j),g=lay();return{k,x:Math.round(g.ox+p.x*g.s),y:Math.round(g.oy+p.y*g.s),rx:Math.round(p.rx*g.s),ry:Math.round(p.ry*g.s),lx:Math.round(g.ox+p.lab[0]*g.s),ly:Math.round(g.oy+p.lab[1]*g.s)}})}),
  _dbg:()=>({lay:lay(),pos:L().d.map((k,j)=>{const p=at(j),g=lay();return{k,x:g.ox+p.x*g.s,y:g.oy+p.y*g.s,rx:p.rx*g.s,ry:p.ry*g.s,lx:g.ox+p.lab[0]*g.s,ly:g.oy+p.lab[1]*g.s}})})}});
/* clean type on the shared level cards too: the kit reads G.font when it has it (see REPORT: one-line nw-levelkit.js hook) */
{const mk=C.ENG.jdm;C.ENG.jdm=(c,api)=>{const o=mk(c,api);o.font=UI;return o}}
if(window.NWLevelKit)NWLevelKit.apply();})();
