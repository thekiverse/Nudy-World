/* jdm-blood.js v2 (Ki 10:22 + 10:48 PM Oct 20 2026: "the slime drip when the page transitions to the world" → red blood for JDM WORLD).
   v2: the entry drip colour is now chosen inside fix790s.js itself (its red test includes #/world/just-doin-me), so no URL swapping here any more.
   Safety net only: if an older fix790s.js is cached without JDM in its red test, fall back to the v1 swap for that one call. Revert = drop the tag. */
(function(){function wrap(){const o=window.NW790drip;if(!o||o.jdm)return!!o;
 const native=/just-doin-me/.test(String(o));
 const f=function(){
  if(!native&&/^#\/world\/just-doin-me\/?$/.test(location.hash)){const u=location.href,st=history.state;
   try{history.replaceState(st,'',u.replace(/#.*$/,'#/world/slimeball'));return o.apply(this,arguments)}finally{history.replaceState(st,'',u)}}
  return o.apply(this,arguments)};f.jdm=1;window.NW790drip=f;return true}
 if(!wrap()){let n=0;const t=setInterval(()=>{if(wrap()||++n>40)clearInterval(t)},250)}})();
