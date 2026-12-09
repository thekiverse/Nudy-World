/* NUDY WORLD · ICON UPGRADE (Ki 7:22 AM Oct 20 2026: "Yes" to upgrading every cheap-looking game icon to detailed art).
Real-looking transparent sprites in img/up/, preloaded here at page load so a game's first frame already has them.
Each game falls back to its old drawing until its sprite has loaded. Names, roles, sizes, hitboxes, points and behaviour are unchanged.
Snake worlds: Chucky's Slime blood drip, Sli'merre gas station + sunburst, Anyways palm tree, Faded studio headphones + smoke are drawn
through the same food dispatcher (same spot, bob, shadow and size), everything else passes straight through. Websites by Ki. */
(()=>{const V='?v=1',L={},ok=i=>i&&i.complete&&i.naturalWidth>0;
['heart','diamond','arrow','arrow-y','arrow-r','slimedrop','pad','note','ink','goldbar','blood','gaspump','sun','palm','phones','smoke'].forEach(n=>{const i=new Image();i.decoding='async';i.src=(n==='ink'?'img/up2/ink':'img/up/'+n)+'.webp'+V;L[n]=i});/* rp2: ink = real glossy ink drip (Anyways snake + 8-Ball) */
const TC={};
window.NWUP={img:L,get:n=>ok(L[n])?L[n]:null,
 /* a lane-coloured copy of a white sprite, made once per colour */
 tint(n,col){const k=n+'|'+col;if(TC[k])return TC[k];const i=L[n];if(!ok(i))return null;const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;const x=c.getContext('2d');x.drawImage(i,0,0);x.globalCompositeOperation='multiply';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation='destination-in';x.drawImage(i,0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=.4;x.drawImage(i,0,0);c.__upn=n+'-tint';return TC[k]=c}};
const MAP={blood:'blood',gaspump:'gaspump',sun:'sun',palm:'palm',phones:'phones',fsmoke:'smoke'},SEC='\u00a7',prev=window.NWFood;
if(typeof prev==='function')window.NWFood=function(x,ch,X,Y,size,t){if(typeof ch==='string'&&ch[0]===SEC){const n=MAP[ch.slice(1)],i=n&&L[n];if(ok(i)){const d=size*1.7*.9,r=i.naturalWidth/i.naturalHeight,w=r>=1?d:d*r,h=r>=1?d/r:d;x.save();x.translate(X,Y+Math.sin((t||0)/260+X)*size*.04);x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=size*.12;x.shadowOffsetY=size*.05;x.drawImage(i,-w/2,-h/2,w,h);x.restore();return true}}return prev(x,ch,X,Y,size,t)};
})();
