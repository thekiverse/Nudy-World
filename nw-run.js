/* Zone 6 Runner scenery: night East Atlanta street (Ki 1:37 AM Oct 16 2026: "background a little more detailed"). Drawn canvas. */
(function(){const TAU=Math.PI*2;let ST=null;
function stars(w,h){const a=[];let s=7;const R=()=>{s=(s*16807)%2147483647;return s/2147483647};for(let i=0;i<70;i++)a.push([R()*w,R()*h*.5,R()*1.4+.3,R()*6]);return a}
function back(x,w,h,g,d,t){if(!ST||ST.w!==w)ST={w,s:stars(w,h)};
 for(const[sx,sy,r,p]of ST.s){x.globalAlpha=.35+.35*Math.sin(t/600+p);x.fillStyle="#fff";x.beginPath();x.arc(sx,sy,r,0,TAU);x.fill()}x.globalAlpha=1;
 const mg=x.createRadialGradient(w*.8,h*.14,h*.04,w*.8,h*.14,h*.2);mg.addColorStop(0,"rgba(255,233,176,.35)");mg.addColorStop(1,"rgba(255,233,176,0)");x.fillStyle=mg;x.fillRect(0,0,w,h*.4);
 x.fillStyle="rgba(200,180,140,.35)";x.beginPath();x.arc(w*.8-h*.012,h*.135,h*.011,0,TAU);x.arc(w*.8+h*.015,h*.15,h*.008,0,TAU);x.fill();
 /* far skyline with Atlanta towers */const off=-(d*.06)%(w*1.5);x.fillStyle="#140a24";for(let k=0;k<2;k++){const bx=off+k*w*1.5;[[.05,.22,.06],[.13,.3,.05],[.2,.36,.04],[.26,.27,.07],[.36,.42,.035],[.42,.33,.06],[.55,.25,.08],[.66,.38,.045],[.74,.29,.06],[.86,.21,.07],[1.0,.31,.05],[1.12,.24,.07],[1.25,.35,.05]].forEach(([px,ph,pw])=>{const X=bx+px*w,H=h*ph;x.fillRect(X,g-H,w*pw,H);x.fillRect(X+w*pw*.4,g-H-h*.03,w*pw*.2,h*.03)});}
 /* haze */const hz=x.createLinearGradient(0,g-h*.25,0,g);hz.addColorStop(0,"rgba(255,80,60,0)");hz.addColorStop(1,"rgba(255,80,60,.18)");x.fillStyle=hz;x.fillRect(0,g-h*.25,w,h*.25)}
function front(x,w,h,g,d,t){
 /* power poles + sagging wires */const sp=w*.9,po=-(d*.55)%sp;x.strokeStyle="rgba(10,6,16,.95)";x.fillStyle="#120a10";for(let k=-1;k<3;k++){const X=po+k*sp;x.fillRect(X,g-h*.42,5,h*.42);x.fillRect(X-16,g-h*.4,37,4);x.fillRect(X-10,g-h*.36,25,3)}
 x.lineWidth=1.3;for(let k=-1;k<2;k++){const X=po+k*sp;for(const yy of[g-h*.4,g-h*.36]){x.beginPath();x.moveTo(X+2,yy);x.quadraticCurveTo(X+sp/2,yy+h*.05,X+sp+2,yy);x.stroke()}}
 /* trees */const tp=w*1.3,to=-(d*.45)%tp;for(let k=-1;k<3;k++){const X=to+k*tp+w*.35;x.fillStyle="#0d0814";x.fillRect(X-3,g-h*.16,6,h*.16);for(const[dx,dy,r]of[[0,-.2,.07],[-.05,-.16,.055],[.05,-.16,.055],[0,-.13,.06]]){x.beginPath();x.arc(X+dx*h,g+dy*h,r*h,0,TAU);x.fill()}}
 /* street lamps with light cones */const lp=w*.75,lo=-(d*.8)%lp;for(let k=-1;k<3;k++){const X=lo+k*lp+w*.15;x.fillStyle="#2a2a33";x.fillRect(X,g-h*.3,4,h*.3);x.fillRect(X,g-h*.3,h*.06,4);const lx=X+h*.06,ly=g-h*.295;const cg=x.createLinearGradient(0,ly,0,g);cg.addColorStop(0,"rgba(255,214,140,.32)");cg.addColorStop(1,"rgba(255,214,140,0)");x.fillStyle=cg;x.beginPath();x.moveTo(lx-4,ly);x.lineTo(lx+4,ly);x.lineTo(lx+h*.09,g);x.lineTo(lx-h*.09,g);x.closePath();x.fill();x.fillStyle="#ffe2a0";x.shadowColor="#ffcf6a";x.shadowBlur=14;x.beginPath();x.arc(lx,ly+2,4,0,TAU);x.fill();x.shadowBlur=0}
 /* sidewalk curb */x.fillStyle="#3a3540";x.fillRect(0,g-6,w,6);x.fillStyle="rgba(255,255,255,.08)";const cp=-(d)%40;for(let X=cp;X<w;X+=40)x.fillRect(X,g-6,2,6);
 /* warm-up banner */if(d<w*30){const al=Math.min(1,(w*30-d)/(w*6));x.globalAlpha=al;x.fillStyle="rgba(0,0,0,.55)";x.fillRect(10,10,190,30);x.fillStyle="#7cff3a";x.font="16px Anton,sans-serif";x.textAlign="left";x.textBaseline="middle";x.fillText("WARM-UP · lots of room",18,25);x.globalAlpha=1}}
window.NWRunBG={back,front};})();
