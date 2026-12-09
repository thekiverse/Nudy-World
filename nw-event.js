/* nw-event.js · NUDY WORLD (Ki 9:37 AM Oct 30 2026 voice note: "They got that party album on the first, put that on the website.")
   UPCOMING card at the top of home (first block under the hero nav, above the music-video reel; nw-reel keeps itself directly above #countdown, so the card sits above it): the Just Doin Me Album Release Party flyer (Eastside Sundays at PinUps, Sun Nov 1 2026),
   date, address (tap = Maps). Hides itself after Mon Nov 2 2026 6:00 AM ET (11:00 UTC). Websites by Ki. Revert = drop this tag + nw-event.css. */
(function(){'use strict';
var EV={id:'jdm-release-pinups',start:Date.UTC(2026,10,1,17,0),end:Date.UTC(2026,10,2,11,0),
 img:'img/ev/jdm-release-pinups-1101.webp?v=1',w:720,h:1088,
 venue:'PinUps',addr:'2788 E Ponce de Leon Ave, Decatur, GA 30030'};
if(Date.now()>=EV.end)return;
var q=encodeURIComponent(EV.venue+', '+EV.addr);
var APPLE='https://maps.apple.com/?q='+encodeURIComponent(EV.venue)+'&address='+encodeURIComponent(EV.addr);
var GOOG='https://www.google.com/maps/search/?api=1&query='+q;
var ios=/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent||'');
function etDay(t){try{return new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(t))}catch(_){return ''}}
function when(){var n=Date.now(),d=etDay(n);if(n>=Date.UTC(2026,10,2,5,0))return 'HAPPENING NOW';if(d===etDay(EV.start))return 'TONIGHT';if(d===etDay(EV.start-864e5))return 'TOMORROW NIGHT';return 'THIS SUNDAY'}
var PIN='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5a7 7 0 0 0-7 7c0 5.2 7 12 7 12s7-6.8 7-12a7 7 0 0 0-7-7zm0 9.6a2.6 2.6 0 1 1 0-5.2 2.6 2.6 0 0 1 0 5.2z" fill="currentColor"/></svg>';
function html(){return '<section class="nwupc" id="nw-upc" aria-labelledby="nwupc-t"><div class="nwupc-in">'+
 '<a class="nwupc-fl" href="'+EV.img+'" target="_blank" rel="noopener" aria-label="Open the full flyer"><img src="'+EV.img+'" width="'+EV.w+'" height="'+EV.h+'" alt="Flyer: Eastside Sundays, Young Nudy Just Doin Me Album Release Party, Sunday November 1st at PinUps, 2788 E Ponce de Leon Ave, Decatur GA, open til 6 AM, Slick Vic Entertainment" decoding="async" fetchpriority="high"></a>'+
 '<div class="nwupc-tx"><p class="nwupc-k"><span class="nwupc-dot" aria-hidden="true"></span>UPCOMING · <b class="nwupc-w">'+when()+'</b></p>'+
 '<h2 id="nwupc-t">JUST DOIN ME<br><span>ALBUM RELEASE PARTY</span></h2>'+
 '<p class="nwupc-d"><b>Sunday, November 1</b> · Eastside Sundays · open til 6 AM</p>'+
 '<a class="nwupc-a" href="'+(ios?APPLE:GOOG)+'" target="_blank" rel="noopener">'+PIN+'<span><b>'+EV.venue+'</b>'+EV.addr+'</span></a>'+
 '<div class="nwupc-b"><a href="'+APPLE+'" target="_blank" rel="noopener">Apple Maps ↗</a><a href="'+GOOG+'" target="_blank" rel="noopener">Google Maps ↗</a></div>'+
 '<p class="nwupc-s">Presented by Slick Vic Entertainment.</p></div></div></section>'}
function place(){if(Date.now()>=EV.end){var o=document.getElementById('nw-upc');o&&o.remove();return}
 var app=document.getElementById('app');if(!app)return;var cd=app.querySelector('#countdown');if(!cd||document.getElementById('nw-upc'))return;
 var reel=app.querySelector('#nwreel');var t=document.createElement('div');t.innerHTML=html();var s=t.firstChild;
 var par=cd.parentNode;par.insertBefore(s,(reel&&reel.parentNode===par)?reel:cd)}
function go(){place();var app=document.getElementById('app');if(app&&window.MutationObserver)new MutationObserver(function(){place()}).observe(app,{childList:true});setInterval(place,2000)}
if(document.readyState!=='loading')go();else document.addEventListener('DOMContentLoaded',go);
window.NWEvent=EV;
})();
