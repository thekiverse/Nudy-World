/* JUST DOIN ME — big album showcase, home page (Websites by Ki, Oct 28 2026).
Additive only: inserts one new section right after #countdown on the home page. Real links only:
YouTube Music album, Apple Music album, Spotify album (verified live Oct 28 2026) stay as external
listen-elsewhere buttons. Every track in the tracklist plays IN-SITE: each one is a .ktrk button
(the same class/markup the "Key tracks" section on world pages uses), wired to the site's existing
in-page YouTube player via app.js's shared click handler + window.NWPlayTrack — no new player code
needed here, no leaving the site. (Ki, 2:06 AM Oct 29: "everything should be on the website,
clickable. They shouldn't have to leave the website for nothing.") Video IDs live in NW's own
just-doin-me era.videos (data.js), sourced from YouTube Music and each one verified to actually
play embedded (Browserbase + the real YouTube IFrame API, not just a search match) before going
live — a track whose embed was blocked would have been swapped for another official upload; none
were. No "Pre-add" / pre-save wording anywhere — the album is out. */
(function(){
'use strict';
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function era(){
  try{
    var e=(window.NW&&window.NW.eras||[]).filter(function(x){return x.slug==='just-doin-me'})[0];
    if(e) return e;
  }catch(_e){}
  return null;
}
function section(){
  var e=era();
  var tl=(e&&e.tracks&&e.tracks.length)?e.tracks:["Hits","Chicken Tender","Let Me Show You","Who Dat Is","Nonstop","Stars In My Car (feat. Fatt Smaxk)","Spinnin (feat. 21 Savage)","War","Spaghetti","FBGM","Broke Bitch","Ya Dig","Why Would I","Judy (feat. JID)","Vibe Out","Cream Pie"];
  var grid=tl.map(function(t,i){
    return '<button type="button" class="jdma-trk ktrk" data-track="'+esc(t)+'" data-era="just-doin-me" aria-label="Play '+esc(t)+'"><b>'+(i+1)+'</b>'+esc(t)+'<i aria-hidden="true">▶</i></button>';
  }).join('');
  return '<section class="jdma" aria-label="Just Doin Me, the new album">'+
   '<div class="jdma-top">'+
    '<div class="jdma-cov"><img src="img/jdm-album-cover.webp" width="500" height="500" loading="lazy" alt="Just Doin Me official cover art"></div>'+
    '<div class="jdma-h">'+
     '<div class="jdma-badge"><i aria-hidden="true"></i>Out now</div>'+
     '<div class="jdma-k">Young Nudy &middot; New album</div>'+
     '<h2 class="jdma-ttl ti">Just Doin Me</h2>'+
     '<p class="jdma-rel">Released Wednesday, October 28, 2026 &middot; 16 tracks</p>'+
     '<p class="jdma-hint">Tap any track below to play it right here. These are for listening elsewhere:</p>'+
     '<div class="jdma-btns">'+
      '<a class="p-am" href="https://music.apple.com/us/album/just-doin-me/6820234612" target="_blank" rel="noopener" aria-label="Just Doin Me on Apple Music">Apple Music</a>'+
      '<a class="p-sp" href="https://open.spotify.com/album/7rrFGnr2bhrNu2Ns4Imhsf" target="_blank" rel="noopener" aria-label="Just Doin Me on Spotify">Spotify</a>'+
     '</div>'+
    '</div>'+
   '</div>'+
   '<a class="jdma-world" href="#/world/just-doin-me">Enter the Just Doin Me world &rarr;</a>'+
   '<div class="jdma-tl"><h3>Full tracklist &middot; tap to play</h3><div class="jdma-grid">'+grid+'</div></div>'+
  '</section>';
}
function mount(){
  var cd=document.getElementById('countdown');
  if(!cd||!cd.parentNode) return;
  if(document.querySelector('.jdma')) return; // already mounted
  var wrap=document.createElement('div');
  wrap.innerHTML=section();
  cd.parentNode.insertBefore(wrap.firstChild, cd.nextSibling);
  try{window.NWmarkTrack&&window.NWmarkTrack()}catch(_e){}
}
function tick(){ if(document.getElementById('countdown')) mount(); }
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', tick); else tick();
new MutationObserver(tick).observe(document.getElementById('app')||document.body, {childList:true, subtree:true});
window.addEventListener('hashchange', function(){ setTimeout(tick, 30); });
})();
