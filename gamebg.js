/* NUDY WORLD game backdrops: each era's game plays over its own album art (official cover pixels, dimmed, never edited). Websites by Ki, Oct 16 2026.
   KV-505 (Ki 8:08 PM Oct 17: "square that album cover... show more of the album cover", "zoom out, I don't want it cut off"): the WHOLE square cover is shown (contain), with a soft dim copy filling the sides;
   the backdrop is painted once into a cached canvas and blitted each frame (was re-drawn with gradients + glow every frame = slow on Android). */
(()=>{const C={},K={};const get=s=>{if(C[s])return C[s];const i=new Image();i.decoding="async";i.src="img/cover-"+s+".webp";C[s]=i;return i};
/* bp5f perf: no eager preload of all 12 covers on first load; each loads when its game first draws (the arcade tiles already pull the same files into cache as you scroll to them) */
function build(im,era,w,h,ox,oy,cols,rows,cs){const d=Math.min(2,window.devicePixelRatio||1),c=document.createElement("canvas");c.width=Math.ceil(w*d);c.height=Math.ceil(h*d);const x=c.getContext("2d");x.scale(d,d);
 const P=era.pal||{},bg=P.bg||"#000",acc=P.acc||"#39ff14";x.fillStyle=bg;x.fillRect(0,0,w,h);
 const fw=cols*cs,fh=rows*cs,iw0=im.naturalWidth,ih0=im.naturalHeight;
 /* soft fill behind: cover-scaled, very dim */let sc=Math.max(w/iw0,h/ih0)*1.05;x.save();x.globalAlpha=.22;try{x.filter="blur(10px)"}catch(e){}x.drawImage(im,(w-iw0*sc)/2,(h-ih0*sc)/2,iw0*sc,ih0*sc);x.restore();try{x.filter="none"}catch(e){}
 /* the whole cover, contained in the play field */sc=Math.min(fw/iw0,fh/ih0);const iw=iw0*sc,ih=ih0*sc,ix=ox+(fw-iw)/2,iy=oy+(fh-ih)/2;x.save();x.globalAlpha=.6;x.drawImage(im,ix,iy,iw,ih);x.restore();
 const g=x.createRadialGradient(w/2,h/2,Math.min(w,h)*.25,w/2,h/2,Math.max(w,h)*.8);g.addColorStop(0,"rgba(0,0,0,.25)");g.addColorStop(1,"rgba(0,0,0,.62)");x.fillStyle=g;x.fillRect(0,0,w,h);
 /* bp4x: no checkerboard; a faint grid line in the era colour */x.save();x.globalAlpha=.10;x.strokeStyle=acc;x.lineWidth=1;x.beginPath();for(let i=1;i<cols;i++){x.moveTo(ox+i*cs+.5,oy);x.lineTo(ox+i*cs+.5,oy+fh)}for(let j=1;j<rows;j++){x.moveTo(ox,oy+j*cs+.5);x.lineTo(ox+fw,oy+j*cs+.5)}x.stroke();x.restore();
 x.save();x.strokeStyle=acc;x.globalAlpha=.55;x.lineWidth=2;x.shadowColor=acc;x.shadowBlur=10;x.strokeRect(ox,oy,fw,fh);x.restore();return c}
window.NWGameBG=function(x,era,w,h,ox,oy,cols,rows,cs,table){if(table||!era)return false;const im=get(era.slug);if(!im.complete||!im.naturalWidth)return false;
 const k=[era.slug,w,h,ox,oy,cols,rows,cs].join("|");let c=K[era.slug];if(!c||c.k!==k){c=build(im,era,w,h,ox,oy,cols,rows,cs);c.k=k;K[era.slug]=c}
 x.drawImage(c,0,0,w,h);return true};})();
