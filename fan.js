/* NUDY WORLD fan profiles (front end). Talks to /api/* on the same Worker. No tracking. */
(()=>{
const $=(s,r=document)=>r.querySelector(s), app=$('#app');
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const toast=t=>window.NWtoast&&window.NWtoast(t);
const LS={g:k=>{try{return JSON.parse(localStorage.getItem(k))}catch(_){return null}},s:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}},d:k=>{try{localStorage.removeItem(k)}catch(_){}}};
const SVG={
 drip:'<svg viewBox="0 0 64 64"><defs><radialGradient id="ga" cx=".35" cy=".35"><stop offset="0" stop-color="#d8ff9e"/><stop offset=".5" stop-color="#7cff3a"/><stop offset="1" stop-color="#1f7a00"/></radialGradient></defs><path d="M32 4C26 18 14 28 14 42a18 18 0 0036 0C50 28 38 18 32 4z" fill="url(#ga)"/><ellipse cx="25" cy="38" rx="5" ry="8" fill="#fff" opacity=".45"/></svg>',
 blob:'<svg viewBox="0 0 64 64"><path d="M8 40c0-16 11-28 24-28s24 12 24 28c0 6-2 10-6 10 0 6-3 9-6 9s-4-4-4-8c-2 3-4 4-8 4s-6-1-8-4c0 4-1 8-4 8s-6-3-6-9c-4 0-6-4-6-10z" fill="#5cf01e"/><path d="M14 30c3-8 10-13 18-13" stroke="#d8ff9e" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/><circle cx="24" cy="34" r="6" fill="#fff"/><circle cx="40" cy="34" r="6" fill="#fff"/><circle cx="25" cy="35" r="3" fill="#000"/><circle cx="41" cy="35" r="3" fill="#000"/><path d="M26 45q6 5 12 0" stroke="#0b3d00" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',
 snake:'<svg viewBox="0 0 64 64"><defs><linearGradient id="sgG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2ffb0"/><stop offset="0.45" stop-color="#39ff14"/><stop offset="1" stop-color="#0b7a00"/></linearGradient></defs><path d="M8 55c9 5 25 3 27-7s-19-9-19-19 13-15 23-12" fill="none" stroke="#04140a" stroke-width="13" stroke-linecap="round" opacity=".55"/><path d="M8 55c9 5 25 3 27-7s-19-9-19-19 13-15 23-12" fill="none" stroke="url(#sgG)" stroke-width="10" stroke-linecap="round"/><path d="M8 55c9 5 25 3 27-7s-19-9-19-19 13-15 23-12" fill="none" stroke="#0b5d00" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="2 5"/><path d="M10 53c8 3 21 1 23-6" fill="none" stroke="#d8ff9e" stroke-width="2" stroke-linecap="round" opacity=".7"/><path d="M50 14l9-3m0 0l3-3m-3 3l4 1" stroke="#ff2d55" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="44" cy="17" rx="10" ry="7.5" transform="rotate(-18 44 17)" fill="url(#sgG)" stroke="#04140a" stroke-width="1.5"/><ellipse cx="46" cy="13.5" rx="3.2" ry="2.6" fill="#ffd21f"/><ellipse cx="46.6" cy="13.5" rx="1" ry="2.3" fill="#000"/><circle cx="51.5" cy="15" r=".9" fill="#04140a"/><ellipse cx="40" cy="14" rx="3" ry="1.4" fill="#fff" opacity=".5"/></svg>',
 gold:'<svg viewBox="0 0 64 64"><defs><linearGradient id="sgO" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6c2"/><stop offset="0.45" stop-color="#ffc61a"/><stop offset="1" stop-color="#8a5200"/></linearGradient></defs><path d="M8 55c9 5 25 3 27-7s-19-9-19-19 13-15 23-12" fill="none" stroke="#04140a" stroke-width="13" stroke-linecap="round" opacity=".55"/><path d="M8 55c9 5 25 3 27-7s-19-9-19-19 13-15 23-12" fill="none" stroke="url(#sgO)" stroke-width="10" stroke-linecap="round"/><path d="M8 55c9 5 25 3 27-7s-19-9-19-19 13-15 23-12" fill="none" stroke="#6b3d00" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="2 5"/><path d="M10 53c8 3 21 1 23-6" fill="none" stroke="#fff3b0" stroke-width="2" stroke-linecap="round" opacity=".7"/><path d="M50 14l9-3m0 0l3-3m-3 3l4 1" stroke="#ff2d55" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="44" cy="17" rx="10" ry="7.5" transform="rotate(-18 44 17)" fill="url(#sgO)" stroke="#04140a" stroke-width="1.5"/><ellipse cx="46" cy="13.5" rx="3.2" ry="2.6" fill="#39ff14"/><ellipse cx="46.6" cy="13.5" rx="1" ry="2.3" fill="#000"/><circle cx="51.5" cy="15" r=".9" fill="#04140a"/><ellipse cx="40" cy="14" rx="3" ry="1.4" fill="#fff" opacity=".5"/></svg>',
 iced:'<svg viewBox="0 0 64 64"><defs><linearGradient id="sgI" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="0.4" stop-color="#c8f4ff"/><stop offset="1" stop-color="#3d9cc4"/></linearGradient></defs><path d="M8 55c9 5 25 3 27-7s-19-9-19-19 13-15 23-12" fill="none" stroke="#04140a" stroke-width="13" stroke-linecap="round" opacity=".55"/><path d="M8 55c9 5 25 3 27-7s-19-9-19-19 13-15 23-12" fill="none" stroke="url(#sgI)" stroke-width="10" stroke-linecap="round"/><path d="M8 55c9 5 25 3 27-7s-19-9-19-19 13-15 23-12" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="2 5"/><path d="M10 53c8 3 21 1 23-6" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity=".7"/><path d="M50 14l9-3m0 0l3-3m-3 3l4 1" stroke="#ff2d55" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="44" cy="17" rx="10" ry="7.5" transform="rotate(-18 44 17)" fill="url(#sgI)" stroke="#04140a" stroke-width="1.5"/><ellipse cx="46" cy="13.5" rx="3.2" ry="2.6" fill="#2ee6ff"/><ellipse cx="46.6" cy="13.5" rx="1" ry="2.3" fill="#000"/><circle cx="51.5" cy="15" r=".9" fill="#04140a"/><ellipse cx="40" cy="14" rx="3" ry="1.4" fill="#fff" opacity=".5"/><path d="M12 48l1.2 3-1.2 3-1.2-3z" fill="#fff"/><path d="M9 51l3-.8 3 .8-3 .8z" fill="#fff"/><path d="M30 41l1.2 3-1.2 3-1.2-3z" fill="#fff"/><path d="M27 44l3-.8 3 .8-3 .8z" fill="#fff"/><path d="M19 26l1.2 3-1.2 3-1.2-3z" fill="#fff"/><path d="M16 29l3-.8 3 .8-3 .8z" fill="#fff"/><path d="M34 15l1.2 3-1.2 3-1.2-3z" fill="#fff"/><path d="M31 18l3-.8 3 .8-3 .8z" fill="#fff"/><path d="M57 27l1.2 3-1.2 3-1.2-3z" fill="#fff"/><path d="M54 30l3-.8 3 .8-3 .8z" fill="#fff"/><path d="M36 25l3 6h-6z" fill="#9ff3ff" stroke="#fff" stroke-width=".8"/></svg>',
 coil:'<svg viewBox="0 0 64 64"><defs><linearGradient id="sgC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2ffb0"/><stop offset=".5" stop-color="#2bd80c"/><stop offset="1" stop-color="#0b6400"/></linearGradient></defs><ellipse cx="32" cy="55" rx="25" ry="6" fill="#04140a" opacity=".5"/><ellipse cx="32" cy="50" rx="24" ry="8" fill="url(#sgC)" stroke="#04140a" stroke-width="1.5"/><ellipse cx="32" cy="42" rx="19" ry="7" fill="url(#sgC)" stroke="#04140a" stroke-width="1.5"/><ellipse cx="32" cy="35" rx="13" ry="5.5" fill="url(#sgC)" stroke="#04140a" stroke-width="1.5"/><path d="M14 50q18 7 36 0M17 42q15 6 30 0M22 35q10 4 20 0" fill="none" stroke="#0b5d00" stroke-width="2.4" stroke-dasharray="2 4" stroke-linecap="round"/><path d="M36 33c4-6 2-12-3-15" fill="none" stroke="#04140a" stroke-width="9" stroke-linecap="round" opacity=".55"/><path d="M36 33c4-6 2-12-3-15" fill="none" stroke="url(#sgC)" stroke-width="7" stroke-linecap="round"/><path d="M22 12l-7-2m0 0l-3-3m3 3l-4 1" stroke="#ff2d55" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="29" cy="15" rx="8.5" ry="6.5" transform="rotate(12 29 15)" fill="#39ff14" stroke="#04140a" stroke-width="1.5"/><ellipse cx="27" cy="12" rx="2.8" ry="2.3" fill="#ffd21f"/><ellipse cx="26.6" cy="12" rx=".9" ry="2" fill="#000"/><ellipse cx="32" cy="12" rx="2.5" ry="1.2" fill="#fff" opacity=".5"/></svg>',
 slimesnake:'<svg viewBox="0 0 64 64"><defs><linearGradient id="sgS" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d8ff9e"/><stop offset="0.5" stop-color="#7cff3a"/><stop offset="1" stop-color="#1f9a00"/></linearGradient></defs><path d="M8 55c9 5 25 3 27-7s-19-9-19-19 13-15 23-12" fill="none" stroke="#04140a" stroke-width="13" stroke-linecap="round" opacity=".55"/><path d="M8 55c9 5 25 3 27-7s-19-9-19-19 13-15 23-12" fill="none" stroke="url(#sgS)" stroke-width="10" stroke-linecap="round"/><path d="M8 55c9 5 25 3 27-7s-19-9-19-19 13-15 23-12" fill="none" stroke="#c9ff9e" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="2 5"/><path d="M10 53c8 3 21 1 23-6" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity=".7"/><path d="M50 14l9-3m0 0l3-3m-3 3l4 1" stroke="#ff2d55" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="44" cy="17" rx="10" ry="7.5" transform="rotate(-18 44 17)" fill="url(#sgS)" stroke="#04140a" stroke-width="1.5"/><ellipse cx="46" cy="13.5" rx="3.2" ry="2.6" fill="#ffd21f"/><ellipse cx="46.6" cy="13.5" rx="1" ry="2.3" fill="#000"/><circle cx="51.5" cy="15" r=".9" fill="#04140a"/><ellipse cx="40" cy="14" rx="3" ry="1.4" fill="#fff" opacity=".5"/><path d="M11.8 56h4.4v3a2.2 2.2 0 01-4.4 0z" fill="#7cff3a"/><circle cx="14" cy="63.5" r="1.6" fill="#7cff3a"/><path d="M21.8 53h4.4v5a2.2 2.2 0 01-4.4 0z" fill="#7cff3a"/><circle cx="24" cy="62.5" r="1.6" fill="#7cff3a"/><path d="M16.8 36h4.4v4a2.2 2.2 0 01-4.4 0z" fill="#7cff3a"/><circle cx="19" cy="44.5" r="1.6" fill="#7cff3a"/><path d="M27.8 25h4.4v6a2.2 2.2 0 01-4.4 0z" fill="#7cff3a"/><circle cx="30" cy="35.5" r="1.6" fill="#7cff3a"/></svg>'};
const EMO={};
const ERAV=["slimeball", "nudy-land", "slimerre", "anyways", "ea-monster", "dr-ev4l", "faded-in-the-booth", "rich-shooter", "gumbo", "slimerre-2", "paradise", "just-doin-me"];const ERAN={"slimeball": "Slimeball", "nudy-land": "Nudy Land", "slimerre": "Sli'merre", "anyways": "Anyways", "ea-monster": "EA Monster", "dr-ev4l": "Dr. Ev4l", "faded-in-the-booth": "Faded in the Booth", "rich-shooter": "Rich Shooter", "gumbo": "Gumbo", "slimerre-2": "Sli'merre 2", "paradise": "Paradise", "just-doin-me": "Just Doin Me"};
const AV=[...ERAV.map(e=>'era-'+e),'pdechain','snake','gold','iced','coil','slimesnake','drip'];
const AVN={...Object.fromEntries(ERAV.map(e=>['era-'+e,ERAN[e]+' cover'])),pdechain:'PDE chain',snake:'Green snake',gold:'Gold snake',iced:'Iced-out snake',coil:'Coiled snake',slimesnake:'Slime-drip snake',drip:'Slime drip'};
const isPh=a=>typeof a==='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(a);const av=(a,cls='')=>{if(isPh(a))return `<span class="fav fph ${cls}" aria-hidden="true"><img src="${a}" alt="" width="96" height="96" decoding="async"></span>`;if(a==='blob')a='era-slimeball';if(a==='pdechain')return `<span class="fav fera fpde ${cls}" aria-hidden="true"><img src="img/av/pdechain-v2.webp?v=1" alt="" width="128" height="128" decoding="async" loading="lazy"></span>`;/* a787 Ki 10:53 PM Oct 19: the good PDE chain as an icon *//* Ki 3:45 AM Oct 19: the old generic blob shows as the Slimeball cover */if(typeof a==='string'&&/^era-[a-z0-9-]+$/.test(a)&&ERAV.includes(a.slice(4)))return `<span class="fav fera ${cls}" aria-hidden="true"><img src="img/av/${a}.webp" alt="" width="128" height="128" decoding="async" loading="lazy"></span>`;return `<span class="fav ${cls}" aria-hidden="true">${SVG[a]||EMO[a]||SVG.snake}</span>`};
/* bp4g (Ki 1:27 AM Oct 19): a member can use their OWN photo: square-cropped in the browser to 96x96, shown as a circle, no edits */
function pickPhoto(cb){const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=()=>{const f=i.files&&i.files[0];if(!f)return;const u=URL.createObjectURL(f);const im=new Image();im.onload=()=>{const s=Math.min(im.naturalWidth,im.naturalHeight);const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im,(im.naturalWidth-s)/2,(im.naturalHeight-s)/2,s,s,0,0,96,96);URL.revokeObjectURL(u);let q=.8,d=c.toDataURL('image/jpeg',q);while(d.length>8800&&q>.35){q-=.1;d=c.toDataURL('image/jpeg',q)}cb(d)};im.onerror=()=>{URL.revokeObjectURL(u);toast('That photo could not be read. Try another.')};im.src=u};i.click()}
const BADGES=[['first-day','I','First Day','Joined the world'],['streak-7','VII','7-Day Streak','Check in 7 days in a row'],['high-score','HS','Game High Score','Play an arcade game while signed in'],['music-lover','♪','Music Lover','Play 3 videos while signed in']];
const num=n=>'Slime #'+String(n).padStart(4,'0');
const date=iso=>{try{return new Date(iso).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'America/New_York'})}catch(_){return ''}};
const gname=k=>((window.NWGAMES||{})[k]||{}).t||k.replace(/_/g,' ').replace(/\b\w/g,c=>c.toUpperCase());
const eraOf=t=>((window.NW&&NW.eras)||[]).find(e=>e.tracks.includes(t));
let ME=LS.g('nw-fan'); // {key, handle, avatar, has_pw}
async function api(path,opt={}){const h={'content-type':'application/json'};if(ME&&ME.key)h.authorization='Bearer '+ME.key;
  try{const r=await fetch('/api/'+path,{method:opt.body?'POST':'GET',headers:h,body:opt.body?JSON.stringify(opt.body):undefined,cache:'no-store'});const j=await r.json().catch(()=>({ok:false,error:'Network hiccup. Try again.'}));j.status=r.status;return j}catch(e){return{ok:false,error:'No connection. Try again.'}}}
function localScores(){const s={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);const m=k&&k.match(/^nw-best-([a-z0-9_]+)/);if(m){const v=+localStorage.getItem(k)||0;if(v>(s[m[1]]||0))s[m[1]]=v}}return s}
const plays=()=>+(localStorage.getItem('nw-plays')||0);
async function sync(force){if(!ME||!ME.key)return null;const sc=localScores(),p=plays(),sig=JSON.stringify([sc,p]);if(!force&&sig===localStorage.getItem('nw-fan-sync'))return null;
  const j=await api('fan/scores',{body:{scores:sc,plays:p}});if(j.ok){localStorage.setItem('nw-fan-sync',sig);return j.fan}if(j.status===401)signedOut();return null}
function signedOut(){ME=null;LS.d('nw-fan');LS.d('nw-fan-sync');nav()}
function nav(){const a=$('#navjoin');if(!a)return;if(ME&&ME.handle){a.href='#/fan/'+encodeURIComponent(ME.handle);a.innerHTML=(ME.avatar?av(ME.avatar,'sm'):'')+'<b>ME</b>';a.classList.add('in')}else{a.href='#/join';a.innerHTML='<b>JOIN</b>';a.classList.remove('in')}}
function shell(html,title){document.title=title+' · NUDY WORLD';document.body.style.background='#000';app.innerHTML=`<div class="fanpg"><div class="fdrips" aria-hidden="true"></div>${html}</div>`;window.scrollTo(0,0)}

/* ---------- password field (bp5a) ---------- */
const pwField=(id,label,ac,ph)=>`<label class="fl" for="${id}">${label}</label><div class="pww" style="position:relative"><input id="${id}" type="password" minlength="8" maxlength="128" placeholder="${ph||'8+ characters'}" autocomplete="${ac}" autocapitalize="none" spellcheck="false" style="padding-right:64px;width:100%"><button type="button" class="pweye" data-for="${id}" aria-label="Show password" aria-pressed="false" style="position:absolute;right:6px;top:50%;transform:translateY(-50%);background:none;border:0;color:#39ff14;font:700 12px/1 var(--ui,Anton),sans-serif;letter-spacing:1px;padding:10px 8px;cursor:pointer">SHOW</button></div>`;
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.pweye');if(!b)return;const i=document.getElementById(b.dataset.for);if(!i)return;const show=i.type==='password';i.type=show?'text':'password';b.textContent=show?'HIDE':'SHOW';b.setAttribute('aria-pressed',show?'true':'false');b.setAttribute('aria-label',show?'Hide password':'Show password')});
/* ---------- join ---------- */
function joinPage(){
  if(ME&&ME.handle){location.hash='#/fan/'+encodeURIComponent(ME.handle);return}
  const eras=(window.NW&&NW.eras)||[];
  shell(`<a class="back" href="#/">← NUDY WORLD</a>
  <div class="fhead"><span class="kick">FREE · TAKES A MINUTE</span><h1>JOIN THE <span>WORLD</span></h1><p>Get your Slime number, keep a daily streak, earn badges and put your high scores on the wall.</p></div>
  <form id="jf" class="fcard" novalidate autocomplete="off">
   <label class="fl">Pick your avatar</label>
   <div class="avgrid" role="radiogroup" aria-label="Avatar"><button type="button" role="radio" aria-checked="false" class="avb avup" data-av="" aria-label="Use your own photo"><span class="fav"><b class="avcam"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#7cff3a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.6"/></svg><small>YOUR PHOTO</small></b></span></button>${AV.map((a,i)=>`<button type="button" role="radio" aria-checked="${i?'false':'true'}" class="avb${i?'':' on'}" data-av="${a}" aria-label="${AVN[a]||a}">${av(a)}</button>`).join('')}</div><p class="fsmall">Your photo shows on your profile. Only use a photo of you.</p>
   <label class="fl" for="fn">Display name</label><input id="fn" name="name" maxlength="40" placeholder="Slime Queen" required>
   <label class="fl" for="fh">@handle <small id="hst"></small></label><div class="atw"><span>@</span><input id="fh" name="handle" maxlength="30" placeholder="slimequeen" autocapitalize="none" spellcheck="false" autocomplete="username" required></div>
   ${pwField('fpw','Password','new-password')}
   <label class="fl" for="ft">Favorite Nudy track</label><select id="ft" name="track"><option value="">Pick one (optional)</option>${eras.map(e=>`<optgroup label="${esc(e.title)}">${e.tracks.map(t=>`<option>${esc(t)}</option>`).join('')}</optgroup>`).join('')}</select>
   <div class="two"><div><label class="fl" for="fi">Instagram <small>optional</small></label><div class="atw"><span>@</span><input id="fi" name="ig" maxlength="30" placeholder="yourig" autocapitalize="none" spellcheck="false"></div></div>
   <div><label class="fl" for="fc">City</label><input id="fc" name="city" maxlength="30" placeholder="East Atlanta" autocomplete="address-level2" required></div></div>
    <div class="two"><div><label class="fl" for="fe">Email <small>or phone</small></label><input id="fe" name="email" type="email" maxlength="120" placeholder="you@gmail.com" autocomplete="email" autocapitalize="none" spellcheck="false"></div>
    <div><label class="fl" for="fp">Phone <small>or email</small></label><input id="fp" name="phone" type="tel" maxlength="20" placeholder="(404) 555-0123" autocomplete="tel"></div></div>
    <div class="two"><div><label class="fl" for="ffb">Facebook <small>optional</small></label><input id="ffb" name="fb" maxlength="40" placeholder="your name or link" autocapitalize="none" spellcheck="false"></div>
    <div><label class="fl" for="ftt">TikTok <small>optional</small></label><div class="atw"><span>@</span><input id="ftt" name="tiktok" maxlength="40" placeholder="yourtiktok" autocapitalize="none" spellcheck="false"></div></div></div>
   <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
   <p class="fsmall">Add your email or your phone (one is enough). It's only used to reset your password if you forget it. Never shown, never sold. <a href="#/privacy">Privacy</a></p>
   <p class="ferr" id="jerr" role="alert"></p>
   <button class="fbtn big" id="jgo" type="submit">GET MY SLIME NUMBER</button>
   <p class="fsmall c">Already joined? <a href="#/login">Log in</a></p>
  </form>`,'Join');
  let avs=AV[0];
  $('.avgrid').addEventListener('click',e=>{const b=e.target.closest('.avb');if(!b)return;if(b.classList.contains('avup')&&(!b.dataset.av||b.classList.contains('on'))){pickPhoto(d=>{b.dataset.av=d;b.innerHTML=av(d);document.querySelectorAll('.avb').forEach(x=>{x.classList.remove('on');x.setAttribute('aria-checked','false')});b.classList.add('on');b.setAttribute('aria-checked','true');avs=d});return}document.querySelectorAll('.avb').forEach(x=>{x.classList.remove('on');x.setAttribute('aria-checked','false')});b.classList.add('on');b.setAttribute('aria-checked','true');avs=b.dataset.av});
  const fh=$('#fh'),hst=$('#hst');let ht;
  fh.addEventListener('input',()=>{fh.value=fh.value.toLowerCase().replace(/[\s\-]+/g,'_').replace(/[^a-z0-9_.]/g,'').replace(/_{2,}/g,'_');clearTimeout(ht);hst.textContent='';hst.className='';if(fh.value.length<1)return;
    ht=setTimeout(async()=>{const j=await api('fan/handle?h='+encodeURIComponent(fh.value));if(j.ok){hst.textContent=j.free?'✓ free':(j.why&&/saved|taken/.test(j.why)?'✗ '+j.why:'✗ taken');hst.className=j.free?'ok':'no'}},350)});
  $('#fn').addEventListener('input',e=>{if(!fh.value||fh.dataset.auto){const s=e.target.value.toLowerCase().trim().replace(/[\s\-]+/g,'_').replace(/[^a-z0-9_]/g,'').replace(/_{2,}/g,'_').replace(/^_+|_+$/g,'').slice(0,30);fh.value=s;fh.dataset.auto=1;fh.dispatchEvent(new Event('input'))}});
  fh.addEventListener('keydown',()=>{delete fh.dataset.auto});
  $('#jf').addEventListener('submit',async e=>{e.preventDefault();const f=e.target,err=$('#jerr'),btn=$('#jgo');err.textContent='';
    const b={name:f.name.value.trim(),handle:f.handle.value.trim().toLowerCase().replace(/[\s\-]+/g,'_').replace(/^[._]+|[._]+$/g,''),ig:f.ig.value.trim().replace(/^@/,''),city:f.city.value.trim(),email:f.email.value.trim(),phone:f.phone.value.trim(),fb:f.fb.value.trim(),tiktok:f.tiktok.value.trim().replace(/^@/,''),track:f.track.value,avatar:avs,website:f.website.value,password:$('#fpw').value};
    if(b.name.length<1){err.textContent='Add a display name.';f.name.focus();return}
    if(b.handle.length<3){err.textContent='Your @handle needs at least 3 letters or numbers.';f.handle.focus();return}
     if(b.password.length<8){err.textContent='Your password needs at least 8 characters.';$('#fpw').focus();return}
     if(!b.email&&!b.phone){err.textContent='Add your email or your phone number (one is enough).';f.email.focus();return}
     if(b.email&&!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(b.email)){err.textContent='That email looks off. Like you@gmail.com.';f.email.focus();return}
     if(b.phone&&b.phone.replace(/\D/g,'').length<10){err.textContent='Add your phone number with area code.';f.phone.focus();return}
     if(b.city.length<2){err.textContent='Add your city.';f.city.focus();return}
    btn.disabled=true;btn.textContent=(window.VOICE&&VOICE.joining)||'JOINING…';
    const j=await api('fan/join',{body:b});btn.disabled=false;btn.textContent='GET MY SLIME NUMBER';
    if(!j.ok){err.textContent=j.error||'Could not join. Try again.';return}
    ME={key:j.key,handle:j.fan.handle,avatar:j.fan.avatar,has_pw:true};LS.s('nw-fan',ME);nav();sync(true);toast((window.VOICE&&VOICE.joined)||"YOU'RE IN THE WORLD");
    location.hash='#/fan/'+encodeURIComponent(j.fan.handle)});
}
/* ---------- set your password (bp5a: replaces the old "save your key" code screen) ---------- */
function savedPage(){
  if(!ME){location.hash='#/login';return}
  shell(`<div class="fcard keycard"><div class="burst" aria-hidden="true">${av(ME.avatar||'snake','xl')}</div>
   <span class="kick">ONE LAST STEP</span><h1 class="kh">SET YOUR <span>PASSWORD</span></h1>
   <p>Pick a password so you can log in on any phone with your @handle, email or phone.</p>
   <form id="sp" novalidate>${ME.has_pw?pwField('spo','Current password','current-password','your current password'):''}${pwField('spw','New password','new-password')}
   <p class="ferr" id="sperr" role="alert"></p><button class="fbtn big" type="submit">SAVE PASSWORD</button></form>
   <p class="fsmall c"><a href="#/fan/${encodeURIComponent(ME.handle)}">Later</a></p></div>`,'Set your password');
  $('#sp').addEventListener('submit',async e=>{e.preventDefault();const err=$('#sperr');err.textContent='';const pw=$('#spw').value;if(pw.length<8){err.textContent='Your password needs at least 8 characters.';return}
    const body={password:pw};if($('#spo'))body.old=$('#spo').value;const j=await api('fan/password',{body});if(!j.ok){err.textContent=j.error||'Could not save it. Try again.';if(j.status===401&&!$('#spo'))signedOut();return}
    ME.has_pw=true;LS.s('nw-fan',ME);toast('Password saved');location.hash='#/fan/'+encodeURIComponent(ME.handle)});
}
/* ---------- login ---------- */
function loginPage(){
  shell(`<a class="back" href="#/card">← Join instead</a><div class="fhead"><span class="kick">WELCOME BACK</span><h1>LOG <span>IN</span></h1><p>Your @handle, email or phone, plus your password.</p></div>
  <form id="lf" class="fcard" novalidate><label class="fl" for="lid">@handle, email or phone</label><input id="lid" maxlength="120" placeholder="slimequeen or you@gmail.com" autocapitalize="none" spellcheck="false" autocomplete="username">
   ${pwField('lpw','Password','current-password','your password')}<p class="ferr" id="lerr" role="alert"></p><button class="fbtn big" type="submit">LOG IN</button>
   <p class="fsmall c">Joined before passwords? Reset with <a href="#rf" id="gorf">Forgot password</a> below.</p></form>
   <form id="rf" class="fcard" novalidate><h2 class="fl" style="font-size:20px;margin:0 0 6px">Forgot password?</h2><p class="fsmall" style="margin-top:0">Type your @handle and the email or phone you joined with, then pick a new password. Nothing gets emailed or texted.</p>
    <label class="fl" for="rh">Your @handle</label><div class="atw"><span>@</span><input id="rh" maxlength="30" placeholder="slimeball_4l" autocapitalize="none" spellcheck="false" autocomplete="username"></div>
    <label class="fl" for="re">Email <small>or</small> phone</label><input id="re" maxlength="120" placeholder="you@gmail.com or (404) 555-0123" autocapitalize="none" spellcheck="false" autocomplete="email">
    ${pwField('rpw','New password','new-password')}
    <p class="ferr" id="rerr" role="alert"></p><button class="fbtn big" type="submit">RESET AND LOG IN</button></form>`,'Log in');
  const done=j=>{ME={key:j.key,handle:j.fan.handle,avatar:j.fan.avatar,has_pw:!!j.fan.has_pw};LS.s('nw-fan',ME);nav();sync(true);toast(((window.VOICE&&VOICE.welcomeBack)||'Welcome back, ')+j.fan.name);location.hash='#/fan/'+encodeURIComponent(j.fan.handle)};
  $('#gorf').onclick=e=>{e.preventDefault();$('#rf').scrollIntoView({behavior:'smooth',block:'start'});setTimeout(()=>$('#rh').focus({preventScroll:true}),350)};
  $('#rf').addEventListener('submit',async e=>{e.preventDefault();const err=$('#rerr');err.textContent='';const v=$('#re').value.trim(),pw=$('#rpw').value;if(pw.length<8){err.textContent='Your new password needs at least 8 characters.';return}
    const b={handle:$('#rh').value.trim().replace(/^@/,''),password:pw};if(v.includes('@'))b.email=v;else b.phone=v;
    const j=await api('fan/recover',{body:b});if(!j.ok){err.textContent=j.error||'Could not find that profile.';return}toast('New password saved');done(j)});
  $('#lf').addEventListener('submit',async e=>{e.preventDefault();const err=$('#lerr');err.textContent='';const id=$('#lid').value.trim(),pw=$('#lpw').value;if(!id||!pw){err.textContent='Type your @handle, email or phone, plus your password.';return}
    const j=await api('fan/login',{body:{id,password:pw}});if(!j.ok){err.textContent=j.error||'Could not log in.';return}done(j)});
}
/* ---------- profile ---------- */
function profileHTML(f,mine){
  const sc=Object.entries(f.scores||{}).sort((a,b)=>b[1]-a[1]);const era=f.track&&eraOf(f.track);
  return `<a class="back" href="#/fans">← Fan wall</a>
  <article class="pcard"><div class="pglow" aria-hidden="true"></div>
   <div class="ptop">${mine?`<button type="button" class="pave" id="pave" aria-label="Edit your icon">${av(f.avatar,'xl')}<span>EDIT ICON</span></button>`:av(f.avatar,'xl')}<div class="pid"><span class="chip">${num(f.no)}</span><h1>${esc(f.name)}</h1><p class="ph">@${esc(f.handle)}${f.city?` · ${esc(f.city)}`:''}</p>${f.bio?`<p class="pbio">${esc(f.bio)}</p>`:''}${f.ig?`<a class="pig" href="https://www.instagram.com/${encodeURIComponent(f.ig)}/" target="_blank" rel="noopener nofollow">IG @${esc(f.ig)}</a>`:''}${f.tiktok?`<a class="pig" href="https://www.tiktok.com/@${encodeURIComponent(f.tiktok)}" target="_blank" rel="noopener nofollow">TikTok @${esc(f.tiktok)}</a>`:''}${f.fb?`<a class="pig" href="${/^https?:\/\//.test(f.fb)?esc(f.fb):'https://www.facebook.com/'+encodeURIComponent(f.fb)}" target="_blank" rel="noopener nofollow">Facebook</a>`:''}</div></div>
   <div class="pstats"><div><b>${f.streak}</b><small>DAY STREAK</small></div><div><b>${f.best_streak}</b><small>BEST</small></div><div><b>${f.checkins}</b><small>CHECK-INS</small></div></div>
   ${mine&&f.has_pw===false?`<a class="fbtn big" href="#/saved" style="display:block;text-align:center;margin-bottom:10px">SET YOUR PASSWORD</a>`:''}${mine?`<button class="fbtn big ${f.checked_today?'done':''}" id="pci" ${f.checked_today?'disabled':''}>${f.checked_today?'✓ CHECKED IN TODAY · COME BACK TOMORROW':'CHECK IN TODAY'}</button>`:''}
   <h2 class="psec">Badges</h2><div class="badges">${BADGES.map(([k,i,t,d])=>`<div class="bdg ${f.badges.includes(k)?'got':''}"><span>${i}</span><b>${t}</b><small>${f.badges.includes(k)?'Earned':esc(d)}</small></div>`).join('')}</div>
   ${f.track?`<h2 class="psec">Favorite track</h2><a class="ptrack" href="${era?'#/world/'+era.slug:'#/'}"><span>▶</span><b>${esc(f.track)}</b>${era?`<small>${esc(era.title)}</small>`:''}</a>`:''}
   <h2 class="psec">High scores</h2>${sc.length?`<div class="pscores">${sc.map(([k,v])=>`<div><span>${esc(gname(k))}</span><b>${(+v||0).toLocaleString('en-US')}</b></div>`).join('')}</div>`:`<p class="fsmall">${mine?'Play the <a href="#arcade">arcade</a> and your best scores land here.':'No scores yet.'}</p>`}
   <p class="pjoin">Joined ${esc(date(f.joined))}</p>
   <div class="row"><button class="fbtn ghost" id="pshare">SHARE PROFILE</button>${mine?`<a class="fbtn ghost" href="#/privacy">PRIVACY · DELETE</a>`:`<a class="fbtn ghost" href="#/card">JOIN THE WORLD</a>`}</div>
   ${mine?`<a class="fbtn big ghost pedit" href="#/edit">EDIT PROFILE</a><p class="fsmall c"><a href="#/saved-help" id="plog">Log out on this phone</a></p>`:''}
  </article>`}
async function profilePage(h){
  shell('<div class="fload">'+((window.VOICE&&VOICE.loading)||'Loading profile…')+'</div>','@'+h);
  const mine=!!(ME&&ME.handle===h);
  if(mine) await sync(false);
  const j=await api(mine?'fan/me':'fan/p/'+encodeURIComponent(h));
  if(!j.ok){if(mine&&j.status===401){signedOut();return profilePage(h)}app.querySelector('.fanpg').innerHTML=`<div class="fcard c"><h1 class="kh">NO SLIME <span>HERE</span></h1><p>${esc(j.error||'Not found.')}</p><a class="fbtn" href="#/fans">SEE THE FAN WALL</a></div>`;return}
  const f=j.fan;if(mine&&f.avatar!==ME.avatar){ME.avatar=f.avatar;LS.s('nw-fan',ME);nav()}
  app.querySelector('.fanpg').innerHTML='<div class="fdrips" aria-hidden="true"></div>'+profileHTML(f,mine);document.title=f.name+' (@'+f.handle+') · NUDY WORLD';
  const ci=$('#pci');if(ci)ci.onclick=async()=>{ci.disabled=true;const r=await api('fan/checkin',{body:{}});if(r.ok){toast(r.already?'Already checked in today':'Day '+r.fan.streak+' streak!');profilePage(h)}else{ci.disabled=false;toast(r.error||'Try again')}};
  {const pe=$('#pave');if(pe)pe.onclick=()=>editIcon(()=>profilePage(h))}
  $('#pshare').onclick=()=>{const u=location.origin+'/#/fan/'+f.handle;if(navigator.share)navigator.share({title:f.name+' on NUDY WORLD',url:u}).catch(()=>{});else (navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>toast('Link copied'),()=>toast(u))};
  const lo=$('#plog');if(lo)lo.onclick=async e=>{e.preventDefault();if(!confirm('Log out on this phone? You can log back in with your password, or tap "Forgot password?" and use your email or phone.'))return;await api('fan/logout',{body:{}});signedOut();location.hash='#/'};
}
/* ---------- wall ---------- */
const chip=(f,extra)=>`<a class="fchip" href="#/fan/${encodeURIComponent(f.handle)}">${av(f.avatar)}<span class="fcn"><b>${esc(f.name)}</b><small>@${esc(f.handle)} · #${String(f.no).padStart(4,'0')}</small></span>${extra||''}</a>`;
async function wallPage(tab){
  tab=tab||'new';const games=Object.keys(window.NWGAMES||{snake:1});
  shell(`<a class="back" href="#/">← NUDY WORLD</a><div class="fhead"><span class="kick" id="wcount">THE FAN WALL</span><h1>FAN <span>WALL</span></h1><p>Every Slime in the world. Check in daily to climb the streaks.</p>${ME?'':'<a class="fbtn big" href="#/card">JOIN THE WORLD</a>'}</div>
   <div class="tabs" role="tablist"><a role="tab" class="${tab==='new'?'on':''}" href="#/fans">Newest</a><a role="tab" class="${tab==='streaks'?'on':''}" href="#/fans/streaks">Top streaks</a><a role="tab" class="${tab.startsWith('top')?'on':''}" href="#/fans/top-${games[0]}">High scores</a></div>
   <div id="wl" class="flist"><div class="fload">Loading…</div></div>`,'Fan wall');
  const wl=$('#wl');
  if(tab.startsWith('top')){const g=tab.slice(4)||games[0];const j=await api('fans/top?game='+encodeURIComponent(g));
    wl.innerHTML=`<div class="gsel">${games.map(k=>`<a class="${k===g?'on':''}" href="#/fans/top-${k}">${esc(gname(k))}</a>`).join('')}</div>`+(j.ok&&j.top&&j.top.length?j.top.map((f,i)=>chip(f,`<span class="rk">${'#'+(i+1)}</span><span class="sv">${(+f.score||0).toLocaleString('en-US')}</span>`)).join(''):'<p class="fsmall c">No scores yet. Sign in and play to be first.</p>');return}
  const j=await api('fans');if(!j.ok){wl.innerHTML='<p class="ferr">'+esc(j.error)+'</p>';return}
  $('#wcount').textContent=(+j.count||0).toLocaleString('en-US')+(j.count===1?' SLIME':' SLIMES')+' IN THE WORLD';
  const L=tab==='streaks'?j.streaks:j.newest;
  wl.innerHTML=L.length?L.map((f,i)=>chip(f,tab==='streaks'?`<span class="rk">${'#'+(i+1)}</span><span class="sv">${f.streak}</span>`:(f.streak>1?`<span class="sv">${f.streak}</span>`:''))).join(''):`<p class="fsmall c">${tab==='streaks'?'No streaks yet today. Check in to start one.':'No Slimeballs on the wall yet. Be the first, let it come how it come.'}</p>`;
}
/* ---------- privacy ---------- */
function privacyPage(){
  shell(`<a class="back" href="#/">← NUDY WORLD</a><div class="fhead"><span class="kick">PLAIN WORDS</span><h1>PRIVACY</h1></div>
  <div class="fcard prose">
   <h2>What we save</h2><p>Only what you type when you join: your display name, @handle, avatar pick, favorite track, and your Instagram handle and city if you add them. Plus your check-in days and the game scores from this site.</p>
   <h2>Private, never shown</h2><p>The email or phone you join with stays private. It's only used to check it's you when you reset your password. Nothing is ever emailed or texted to you. Your password is never stored, only a salted, scrambled version of it. No tracking scripts or ads on this site.</p>
   <h2>Your key</h2><p>Your phone keeps a private fan key so it remembers you. We store only a scrambled version of it. To stop sign-up spam, we briefly keep a scrambled version of your connection address, then throw it away within two days.</p>
   <h2>Who sees it</h2><p>Your profile (name, @handle, avatar, favorite track, IG, city, streak, badges, scores) is public on the fan wall. That's the point of it, so only add what you're happy to show.</p>
   <h2>Never sold</h2><p>Your info is never sold or shared with anyone, for ads or anything else.</p>
   <h2>Delete anytime</h2><p>Delete your profile below and it's gone right away. Can't get back in? Use "Forgot password?" on the log-in page, or ask the site owner to delete it for you.</p>
   ${ME?`<button class="fbtn danger big" id="pdel">DELETE MY PROFILE</button>`:'<p class="fsmall">Sign in on this phone to see the delete button.</p>'}
   <p class="fsmall">NUDY WORLD is fan-made and not affiliated with Young Nudy or any label.</p></div>`,'Privacy');
  const d=$('#pdel');if(d)d.onclick=async()=>{if(!confirm('Delete your profile for good? Your Slime number, streak and badges will be gone.'))return;d.disabled=true;const j=await api('fan/delete',{body:{}});if(j.ok||j.status===401){signedOut();toast('Profile deleted');location.hash='#/'}else{d.disabled=false;toast(j.error||'Try again')}};
}
/* ---------- home hooks ---------- */
function heroCta(){return `<div class="hcta" id="hcta">${ME?`<a class="fbtn big" href="#/fan/${encodeURIComponent(ME.handle)}">${av(ME.avatar||'snake','sm')} MY PROFILE · CHECK IN</a>`:`<a class="fbtn big pulse" href="#/card">JOIN THE WORLD</a><small>Free. Get your Slime number, streak and badges.</small>`}</div>`}
function wallTeaser(){setTimeout(async()=>{const el=$('#fwt');if(!el)return;const j=await api('fans');if(!j.ok||!el.isConnected)return;
  el.querySelector('.fwc').textContent=(+j.count||0).toLocaleString('en-US')+(j.count===1?' Slime':' Slimes')+' in the world';
  el.querySelector('.fwa').innerHTML=j.newest.slice(0,12).map(f=>`<a href="#/fan/${encodeURIComponent(f.handle)}" title="@${esc(f.handle)}">${av(f.avatar)}</a>`).join('')||'<span class="fsmall">Be the first.</span>'},20);
  return `<section id="fans"><h2 class="sec">The <span class="g">fan wall</span></h2><a class="fwt" id="fwt" href="#/fans"><span class="fwc">The Slimes</span><span class="fwa"></span><span class="fwgo">SEE THE WALL →</span></a></section>`}

/* ---------- edit profile (Ki 6:06 AM Oct 19): name, icon, bio, favorite track, password ---------- */
async function editPage(){
  if(!ME||!ME.key){location.hash='#/login';return}
  shell('<div class="fload">'+((window.VOICE&&VOICE.loading)||'Loading profile…')+'</div>','Edit profile');
  const j=await api('fan/me');if(!j.ok){if(j.status===401){signedOut();location.hash='#/login';return}app.querySelector('.fanpg').innerHTML=`<div class="fcard c"><p>${esc(j.error||'Could not load your profile. Try again.')}</p></div>`;return}
  const f=j.fan,eras=(window.NW&&NW.eras)||[],me='#/fan/'+encodeURIComponent(f.handle);
  app.querySelector('.fanpg').innerHTML=`<div class="fdrips" aria-hidden="true"></div><a class="back" href="${me}">← My profile</a>
  <div class="fhead"><span class="kick">${num(f.no)} · @${esc(f.handle)}</span><h1>EDIT <span>PROFILE</span></h1><p>Your @handle and Slime number stay the same.</p></div>
  <form id="ef" class="fcard" novalidate>
   <div class="efav"><button type="button" class="pave" id="eav" aria-label="Change your icon">${av(f.avatar,'xl')}<span>CHANGE ICON</span></button></div>
   <label class="fl" for="en">Display name</label><input id="en" maxlength="40" value="${esc(f.name)}" required>
   <label class="fl" for="eb">Bio <small id="ebc"></small></label><textarea id="eb" maxlength="150" rows="3" placeholder="Slime since day one.">${esc(f.bio||'')}</textarea>
   <label class="fl" for="et">Favorite Nudy track</label><select id="et"><option value="">None</option>${eras.map(e=>`<optgroup label="${esc(e.title)}">${e.tracks.map(t=>`<option${t===f.track?' selected':''}>${esc(t)}</option>`).join('')}</optgroup>`).join('')}</select>
   <div class="two"><div><label class="fl" for="ec">City</label><input id="ec" maxlength="30" value="${esc(f.city||'')}" autocomplete="address-level2"></div>
   <div><label class="fl" for="ei">Instagram <small>optional</small></label><div class="atw"><span>@</span><input id="ei" maxlength="30" value="${esc(f.ig||'')}" autocapitalize="none" spellcheck="false"></div></div></div>
   <div class="two"><div><label class="fl" for="ett">TikTok <small>optional</small></label><div class="atw"><span>@</span><input id="ett" maxlength="40" value="${esc(f.tiktok||'')}" autocapitalize="none" spellcheck="false"></div></div>
   <div><label class="fl" for="efb">Facebook <small>optional</small></label><input id="efb" maxlength="40" value="${esc(f.fb||'')}" autocapitalize="none" spellcheck="false"></div></div>
   <p class="ferr" id="eerr" role="alert"></p><button class="fbtn big" id="ego" type="submit">SAVE CHANGES</button></form>
  <form id="epw" class="fcard" novalidate><h2 class="fl" style="font-size:20px;margin:0 0 6px">${f.has_pw?'Change password':'Set your password'}</h2>
   ${f.has_pw?pwField('eo','Current password','current-password','your current password'):''}${pwField('enp','New password','new-password')}
   <p class="ferr" id="eperr" role="alert"></p><button class="fbtn big ghost" type="submit">${f.has_pw?'SAVE NEW PASSWORD':'SAVE PASSWORD'}</button></form>`;
  document.title='Edit profile · NUDY WORLD';
  const eb=$('#eb'),ebc=$('#ebc'),cnt=()=>{ebc.textContent=[...eb.value].length+'/150'};eb.addEventListener('input',cnt);cnt();
  $('#eav').onclick=()=>editIcon(()=>{const b=$('#eav');if(b)b.innerHTML=av(ME.avatar,'xl')+'<span>CHANGE ICON</span>'});
  $('#ef').addEventListener('submit',async e=>{e.preventDefault();const err=$('#eerr'),btn=$('#ego');err.textContent='';
    const b={name:$('#en').value.trim(),bio:eb.value.trim(),track:$('#et').value,city:$('#ec').value.trim(),ig:$('#ei').value.trim().replace(/^@/,''),tiktok:$('#ett').value.trim().replace(/^@/,''),fb:$('#efb').value.trim()};
    if(!b.name){err.textContent='Add a display name.';$('#en').focus();return}
    btn.disabled=true;btn.textContent='SAVING…';const r=await api('fan/update',{body:b});btn.disabled=false;btn.textContent='SAVE CHANGES';
    if(!r.ok){if(r.status===401){signedOut();location.hash='#/login';return}err.textContent=r.error||'Could not save. Try again.';return}
    toast('Profile saved');location.hash=me});
  $('#epw').addEventListener('submit',async e=>{e.preventDefault();const err=$('#eperr');err.textContent='';const pw=$('#enp').value;if(pw.length<8){err.textContent='Your new password needs at least 8 characters.';$('#enp').focus();return}
    const b={password:pw};if($('#eo'))b.old=$('#eo').value;const r=await api('fan/password',{body:b});if(!r.ok){err.textContent=r.error||'Could not save it. Try again.';return}
    ME.has_pw=true;LS.s('nw-fan',ME);toast('Password saved');location.hash=me});
}
/* ---------- router ---------- */
function route(h){
  let m;
  if(h==='#/card')return joinPage(),true;
  if(h==='#/saved')return savedPage(),true;
  if(h==='#/login')return loginPage(),true;
  if(h==='#/edit')return editPage(),true;
  if(h==='#/privacy')return privacyPage(),true;
  if(h==='#/me'){location.hash=ME?'#/fan/'+encodeURIComponent(ME.handle):'#/card';return true}
  if((m=h.match(/^#\/fans(?:\/(streaks|top-[a-z0-9_]+))?$/)))return wallPage(m[1]),true;
  if((m=h.match(/^#\/fan\/([A-Za-z0-9_.%]{1,40})$/)))return profilePage(decodeURIComponent(m[1]).toLowerCase()),true;
  return false;
}
document.addEventListener('click',e=>{if(e.target.closest('[data-yt]'))localStorage.setItem('nw-plays',plays()+1),setTimeout(()=>sync(false),500);if(e.target.closest('#gclose'))setTimeout(()=>sync(false),300)});
window.addEventListener('popstate',()=>setTimeout(()=>sync(false),300));

/* ---------- edit icon (Ki 3:45 AM Oct 19: "make it where they can edit the icon") ---------- */
function avCss(){if(document.getElementById('nw-avcss'))return;const s=document.createElement('style');s.id='nw-avcss';s.textContent=`.fav.fera{background:#000;overflow:hidden}.fav.fera img{width:100%;height:100%;object-fit:cover;border-radius:50%;display:block}
.pave{position:relative;background:none;border:0;padding:0;cursor:pointer;display:inline-grid;justify-items:center;gap:4px;color:#7cff3a;font:800 10px/1 Anton,Impact,sans-serif;letter-spacing:.12em}.pave span{background:rgba(0,0,0,.75);border:1px solid rgba(124,255,58,.6);border-radius:99px;padding:4px 8px}
.avpk{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.82);display:grid;place-items:end center;opacity:0;transition:opacity .2s}.avpk.on{opacity:1}
.avpk .avpc{width:min(520px,100%);max-height:86vh;overflow:auto;background:linear-gradient(180deg,#0d140a,#050805);border:1px solid rgba(124,255,58,.35);border-radius:22px 22px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom));box-shadow:0 -10px 40px rgba(57,255,20,.18)}
.avpk h3{margin:0 0 4px;font:400 24px/1 Anton,Impact,sans-serif;letter-spacing:.04em;color:#fff}.avpk p{margin:0 0 12px;color:rgba(255,255,255,.6);font:500 12px/1.4 system-ui,sans-serif}
.avpk .avpg{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}.avpk .avpg button{background:none;border:0;padding:0;display:grid;justify-items:center;gap:5px;color:rgba(255,255,255,.75);font:600 9px/1.2 system-ui,sans-serif;cursor:pointer}
.avpk .avpg .fav{width:62px;height:62px}.avpk .avpg button.on .fav{box-shadow:0 0 0 3px #7cff3a,0 0 18px rgba(124,255,58,.7)}.avpk .avpx{float:right;background:none;border:0;color:#fff;font-size:20px;cursor:pointer}
.pbio{margin:8px 0 0;color:rgba(255,255,255,.86);font:500 14px/1.45 system-ui,sans-serif;white-space:pre-wrap;word-break:break-word}
.pedit{display:block;text-align:center;margin:14px 0 6px}.efav{display:flex;justify-content:center;margin:2px 0 6px}
.fcard textarea{width:100%;box-sizing:border-box;background:#020402;color:#fff;border:1.5px solid #284a1b;border-radius:12px;padding:12px;font:16px/1.4 system-ui,sans-serif;outline:none;resize:vertical;min-height:84px}.fcard textarea:focus{border-color:#7cff3a;box-shadow:0 0 0 3px rgba(124,255,58,.18)}
.avb.avup .avcam svg{width:24px;height:24px}
.avpk .avpg .avcam2{width:62px;height:62px;border-radius:50%;display:grid;place-items:center;background:#111;border:2px dashed rgba(124,255,58,.6);font-size:22px}`;document.head.appendChild(s)}
function editIcon(done){if(!ME||!ME.key){location.hash='#/card';return}avCss();const cur=ME.avatar||'snake';const d=document.createElement('div');d.className='avpk';d.setAttribute('role','dialog');d.setAttribute('aria-label','Edit your icon');
 d.innerHTML=`<div class="avpc"><button type="button" class="avpx" aria-label="Close">✕</button><h3>YOUR ICON</h3><p>Pick an album cover or a snake, or use your own photo. It shows on your profile.</p><div class="avpg"><button type="button" data-up="1" aria-label="Use your own photo"><span class="avcam2"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#7cff3a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.6"/></svg></span>YOUR PHOTO</button>${AV.map(a=>`<button type="button" data-av="${a}" class="${a===cur?'on':''}" aria-label="${esc(AVN[a]||a)}">${av(a)}<span>${esc((AVN[a]||a).replace(/ cover$/,''))}</span></button>`).join('')}</div></div>`;
 document.body.appendChild(d);requestAnimationFrame(()=>d.classList.add('on'));const close=()=>{d.classList.remove('on');setTimeout(()=>d.remove(),200)};
 d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.avpx'))return close();const b=e.target.closest('.avpg button');if(!b)return;if(b.dataset.up){pickPhoto(p=>save(p));return}save(b.dataset.av)});
 let busy=false;async function save(a){if(busy||!a)return;busy=true;const j=await api('fan/update',{body:{avatar:a}});busy=false;if(!j.ok){toast(j.error||'Could not save. Try again.');return}
  ME.avatar=j.fan&&j.fan.avatar||a;LS.s('nw-fan',ME);nav();try{window.dispatchEvent(new CustomEvent('nw-fan-av',{detail:{handle:ME.handle,avatar:ME.avatar}}))}catch(_){}toast('Icon updated');close();if(done)done()}}
avCss();
window.NWFan={route,heroCta,wallTeaser,sync,editIcon,me:()=>ME};window.NWFanAv=av;window.NWFanEdit=editIcon;
nav();
if(ME&&ME.key){api('fan/me').then(j=>{if(j.status===401)signedOut();else if(j.ok&&j.fan.avatar!==ME.avatar){ME.avatar=j.fan.avatar;LS.s('nw-fan',ME);nav()}})}
})();
