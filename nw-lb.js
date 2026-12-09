/* NUDY WORLD arcade LEADERBOARD (f821, Ki 2:58 AM Oct 20 2026: "Leaderboard for arcade").
   One shared TOP 10 per game for everyone. Game-over: board + name entry when the score makes it. Start screen: #1 + TOP 10 button.
   Arcade: LEADERBOARD section with a tab per game. Best scores on this phone still save as before. Websites by Ki. */
(function(){if(window.NWLB)return;
var IDS=['earun','lick','snake','runner','whack','gumbo','guess','bar','chase','hop','flap','ev4l','booth','sseeds','pool','jdmcd','nland','sstack','aorbit','rshoot','sslide','pdive','jdm'];
var NAMES={jdm:'Gumbo Recall',runner:'Zone 6 Runner',snake:'Slime Snake'};
function gname(id){var g=window.NWGAMES&&NWGAMES[id];return (g&&g.t)||NAMES[id]||id}
function norm(k){k=String(k||'').toLowerCase().replace(/^nw-best-/,'').replace(/^cl-best-/,'');if(k==='zrun')return 'runner';if(/^snake(-|$)/.test(k))return 'snake';return IDS.indexOf(k)>=0?k:''}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function fmt(n){n=+n||0;try{return n.toLocaleString('en-US')}catch(e){return String(n)}}
var CACHE={},ALL=null,ALLT=0;
function get(id,fresh){var c=CACHE[id];if(!fresh&&c&&Date.now()-c.t<8000)return Promise.resolve(c.top);
 return fetch('/api/lb?game='+encodeURIComponent(id),{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){var top=(j&&j.ok&&j.top)||[];CACHE[id]={t:Date.now(),top:top};return top}).catch(function(){return c?c.top:null})}
function getAll(){if(ALL&&Date.now()-ALLT<10000)return Promise.resolve(ALL);
 return fetch('/api/lb?game=all',{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){ALL=(j&&j.ok&&j.boards)||{};ALLT=Date.now();for(var k in ALL)CACHE[k]={t:ALLT,top:ALL[k]};return ALL}).catch(function(){return ALL||null})}
function post(id,name,score){return fetch('/api/lb',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({game:id,name:name,score:score})}).then(function(r){return r.json().catch(function(){return {ok:false,error:'Try again.'}})}).catch(function(){return {ok:false,error:'No connection. Try again.'}})}
function rows(top,hi){if(!top)return '<p class="nwlb-empty">Board didn\u2019t load. Try again.</p>';if(!top.length)return '<p class="nwlb-empty">No names up yet. Be the first.</p>';
 var h='<ol class="nwlb-list">';for(var i=0;i<top.length;i++){var r=top[i],me=hi&&hi.name===r.name&&hi.score===r.score;h+='<li class="'+(me?'me':'')+(i<3?' t'+(i+1):'')+'"><span class="rk">'+(i+1)+'</span><span class="tg">'+esc(r.name)+'</span><span class="sc">'+fmt(r.score)+'</span></li>'}return h+'</ol>'}
function qualifies(top,score){return score>0&&top&&(top.length<10||score>top[top.length-1].score)}
function tag(){try{return localStorage.getItem('nw-lb-tag')||''}catch(e){return ''}}
function setTag(t){try{localStorage.setItem('nw-lb-tag',t)}catch(e){}}
var LAST='';document.addEventListener('click',function(e){var t=e.target&&e.target.closest&&e.target.closest('[data-game]');if(t){var k=norm(t.getAttribute('data-game'));if(k)LAST=k}},true);
/* ---------- sheet (game over + start screen) ---------- */
var SH=null,SHW=null,POLL=0;
function kill(){if(SH){SH.remove();SH=null}SHW=null;clearInterval(POLL);POLL=0}
function stop(e){e.stopPropagation()}
function sheet(o){kill();var d=document.createElement('div');d.className='nwlb-sheet';d.setAttribute('role','dialog');d.setAttribute('aria-label','Top 10');
 ['keydown','keyup','keypress','pointerdown','pointerup','touchstart','touchend','mousedown','mouseup','click','wheel'].forEach(function(ev){d.addEventListener(ev,stop)});
 document.body.appendChild(d);SH=d;SHW=o;render();place();
 POLL=setInterval(function(){if(!SH)return;if(typing()){lift();return}if(o.alive&&!o.alive()){kill();return}place()},400);return d}
/* Oct 30 2026 arcade-keyboard fix (Ki: on iPhone the keyboard kept closing while typing her name). Cause: place() ran every 400 ms and, once the keyboard shrank the screen, flipped the sheet to 'mini', which hides the form (display:none) so the input lost focus and iOS closed the keyboard. While the name box is focused: no mini, no re-layout, no kill; the sheet is lifted above the keyboard instead. */
function typing(){var a=document.activeElement;return !!(SH&&a&&a.tagName==='INPUT'&&SH.contains(a))}
function lift(){if(!SH)return;var vv=window.visualViewport,b=0;if(typing()&&vv){var lh=document.documentElement.clientHeight||window.innerHeight;b=Math.max(0,Math.round(lh-(vv.offsetTop+vv.height)))}SH.style.bottom=b?b+'px':''}
try{if(window.visualViewport){visualViewport.addEventListener('resize',lift);visualViewport.addEventListener('scroll',lift)}}catch(e){}
document.addEventListener('focusout',function(e){if(SH&&SH.contains(e.target))setTimeout(function(){if(!typing()){lift();place()}},60)},true)
function place(){if(!SH||!SHW)return;if(typing()){lift();return}var o=SHW,vh=window.innerHeight,bot=0;try{bot=o.bottom?o.bottom():0}catch(e){}
 var free=vh-bot-8;SH.classList.toggle('mini',!o.open&&free<150&&!SH.querySelector('.nwlb-form'));var lst=SH.querySelector('.nwlb-scroll');
 if(lst){var cap=o.open?Math.round(vh*.62):Math.max(60,free-(SH.offsetHeight-lst.offsetHeight)-4);lst.style.maxHeight=Math.max(60,Math.min(cap,Math.round(vh*.62)))+'px';SH.classList.toggle('more',!o.open&&lst.scrollHeight>lst.clientHeight+2)}}
function render(){if(!SH||!SHW)return;var o=SHW,id=o.id,top=o.top,can=!o.done&&o.score&&qualifies(top,o.score);
 if(can&&typing()){var ls=SH.querySelector('.nwlb-scroll');if(ls)ls.innerHTML=rows(top,o.hi);return}
 var h='<div class="nwlb-hd"><b>TOP 10</b><span class="gn">'+esc(gname(id))+'</span>'+(o.mini?'':'')+'<button class="nwlb-x" type="button" aria-label="Close">\u00d7</button></div>';
 if(can)h+='<form class="nwlb-form" autocomplete="off"><label for="nwlb-in">PUT YOUR NAME UP <em>'+fmt(o.score)+'</em></label><div class="nwlb-row"><input id="nwlb-in" name="tag" maxlength="12" autocapitalize="characters" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="YOUR TAG" value="'+esc(tag())+'"><button type="submit">PUT IT UP</button></div><p class="nwlb-err" aria-live="polite"></p></form>';
 else if(o.made)h+='<p class="nwlb-ok">You\u2019re up. #'+o.made+'</p>';
 h+='<div class="nwlb-scroll">'+(top===undefined?'<p class="nwlb-empty">Loading\u2026</p>':rows(top,o.hi))+'</div>';
 SH.innerHTML=h;var x=SH.querySelector('.nwlb-x');x.addEventListener('click',function(){if(SH.classList.contains('mini')&&!o.open){o.open=1;SH.classList.add('open');place();return}kill()});
 SH.querySelector('.nwlb-hd').addEventListener('click',function(e){if(e.target===x)return;if(SH.classList.contains('mini')||SH.classList.contains('more')){o.open=1;SH.classList.add('open');SH.classList.remove('mini');SH.classList.remove('more');place()}else if(o.open&&o.alive){o.open=0;SH.classList.remove('open');place()}});
 var f=SH.querySelector('.nwlb-form');if(f){var inp=f.querySelector('input'),er=f.querySelector('.nwlb-err'),bt=f.querySelector('button');
  inp.addEventListener('input',function(){var v=inp.value.toUpperCase().replace(/[^A-Z0-9 ]/g,'').replace(/\s{2,}/g,' ').slice(0,12);if(v!==inp.value)inp.value=v});
  f.addEventListener('submit',function(e){e.preventDefault();var v=inp.value.trim();if(v.length<2){er.textContent='2 to 12 letters.';return}bt.disabled=true;bt.textContent='\u2026';
   post(id,v,o.score).then(function(j){if(!SH||SHW!==o)return;if(j&&j.ok){try{inp.blur()}catch(_){}setTag(v);o.done=1;o.top=j.top||o.top;CACHE[id]={t:Date.now(),top:o.top};ALL=null;if(j.made){o.made=j.rank;o.hi={name:v.replace(/\s+/g,' ').trim(),score:o.score}}else o.made=0;if(!j.made)o.note='Board moved. Not top 10 this time.';render();place();refreshSec()}else{bt.disabled=false;bt.textContent='PUT IT UP';er.textContent=(j&&j.error)||'Try again.'}})})}
 if(o.note){var p=document.createElement('p');p.className='nwlb-ok';p.textContent=o.note;SH.insertBefore(p,SH.querySelector('.nwlb-scroll'))}
 SH.classList.toggle('open',!!o.open)}
function onOver(id,score,panel,alive){id=norm(id)||LAST;score=Math.floor(+score||0);if(!id)return;
 var o={id:id,score:score,top:undefined,bottom:function(){var p=panel&&panel();if(!p)return 0;var b=0,els=p.querySelectorAll('button,.cl-row,.btn');for(var i=0;i<els.length;i++){var r=els[i].getBoundingClientRect();if(r.height&&r.bottom>b)b=r.bottom}if(!b){var r2=p.getBoundingClientRect();b=r2.bottom}return b},alive:alive};
 sheet(o);get(id,true).then(function(top){if(SHW!==o)return;o.top=top;render();place()})}
function openBoard(id){var o={id:id,top:undefined,open:1,alive:null};sheet(o);get(id,true).then(function(top){if(SHW!==o)return;o.top=top;render();place()})}
addEventListener('nw:over',function(e){var d=e.detail||{};
 if(d.el){var el=d.el,msg=el.closest('.cl-msg')||el.parentNode;setTimeout(function(){onOver(d.key,d.score,function(){return el},function(){return el.isConnected&&msg&&msg.classList.contains('on')&&msg.classList.contains('cl-endm')})},350);return}
 /* games.js engine: the end panel is added right after the score saves */
 setTimeout(function(){var st=document.getElementById('gstage'),ov=document.getElementById('gover');if(!st)return;var ps=st.querySelectorAll('.gmsg,.nwlv-o,.nwlv-p'),p=ps[ps.length-1];if(!p)return;
  onOver(d.key,d.score,function(){return p},function(){return p.isConnected&&(!ov||ov.classList.contains('on'))})},120)});
addEventListener('arcade:close',function(){kill()});
/* start screens: #1 + TOP 10 button */
function startLine(id,top){var t=top&&top[0];return '<span class="nwlb-1">'+(t?'#1 <b>'+esc(t.name)+'</b> '+fmt(t.score):'No names up yet')+'</span><button type="button" class="nwlb-open" data-lb="'+id+'">TOP 10</button>'}
function decorate(box,id,before){if(!box||box.querySelector('.nwlb-start'))return;var s=document.createElement('div');s.className='nwlb-start';s.innerHTML=startLine(id,CACHE[id]&&CACHE[id].top);
 ['pointerdown','pointerup','touchstart','touchend','mousedown','mouseup'].forEach(function(ev){s.addEventListener(ev,stop)});
 s.addEventListener('click',function(e){e.stopPropagation();var b=e.target.closest('.nwlb-open');if(b)openBoard(id)});
 if(before&&before.parentNode)before.parentNode.insertBefore(s,before);else box.appendChild(s);
 get(id).then(function(top){if(s.isConnected&&top)s.innerHTML=startLine(id,top)})}
setInterval(function(){
 var m=document.querySelector('.cl-msg.on');if(m&&!m.classList.contains('cl-endm')){var go=m.querySelector('.cl-go');var id=LAST;if(go&&id&&!m.querySelector('.nwlb-start'))decorate(m.firstElementChild||m,id,go)}
 var st=document.getElementById('gstage');if(st){var gm=st.querySelectorAll('.gmsg');var last=gm[gm.length-1];if(last&&!last.querySelector('.nwlb-start')&&LAST&&!/score|best|scored|points|clean|caught|slimed/i.test(last.textContent||'')){var b=last.querySelector('.btn');if(b)decorate(last,LAST,b)}}
 if(SH&&SHW&&SHW.alive===null){var open=(window.Classics&&Classics.isOpen&&Classics.isOpen())||!!(document.getElementById('gover')&&document.getElementById('gover').classList.contains('on'));if(!open)kill()}
 secTick()},500);
/* ---------- arcade LEADERBOARD section ---------- */
var SEL='';
function secTick(){var ar=document.getElementById('arcade');if(!ar||ar.querySelector('.nwlb-sec'))return;var grid=ar.querySelector('.arcade');if(!grid)return;
 var s=document.createElement('div');s.className='nwlb-sec';s.id='leaderboard';
 s.innerHTML='<h3 class="nwlb-h">LEADERBOARD</h3><div class="nwlb-tabs" role="tablist"></div><div class="nwlb-board"><p class="nwlb-empty">Loading\u2026</p></div>';
 grid.parentNode.insertBefore(s,grid.nextSibling);
 s.querySelector('.nwlb-tabs').addEventListener('click',function(e){var b=e.target.closest('button[data-g]');if(!b)return;SEL=b.getAttribute('data-g');paintSec(s)});
 getAll().then(function(){paintSec(s)})}
function order(){var ids=IDS.slice(),tiles=document.querySelectorAll('#arcade .arcade [data-game]'),seen={},out=[];for(var i=0;i<tiles.length;i++){var k=norm(tiles[i].getAttribute('data-game'));if(k&&!seen[k]){seen[k]=1;out.push(k)}}ids.forEach(function(k){if(!seen[k])out.push(k)});return out}
function paintSec(s){var ids=order();if(!SEL||ids.indexOf(SEL)<0){SEL=ids[0];if(ALL){for(var i=0;i<ids.length;i++)if(ALL[ids[i]]&&ALL[ids[i]].length){SEL=ids[i];break}}}
 var tb=s.querySelector('.nwlb-tabs');tb.innerHTML=ids.map(function(k){var n=ALL&&ALL[k]&&ALL[k].length;return '<button type="button" role="tab" aria-selected="'+(k===SEL)+'" class="'+(k===SEL?'on':'')+(n?' has':'')+'" data-g="'+k+'">'+esc(gname(k))+'</button>'}).join('');
 var on=tb.querySelector('.on');if(on){tb.scrollLeft=(on.offsetLeft+on.offsetWidth>tb.clientWidth-8)?Math.max(0,on.offsetLeft-tb.clientWidth/2+on.offsetWidth/2):0}
 var bd=s.querySelector('.nwlb-board');bd.innerHTML='<div class="nwlb-bh">'+esc(gname(SEL))+'</div><p class="nwlb-empty">Loading\u2026</p>';
 var want=SEL;get(SEL,!ALL).then(function(top){if(want!==SEL)return;bd.innerHTML='<div class="nwlb-bh">'+esc(gname(SEL))+'</div>'+rows(top)})}
function refreshSec(){var s=document.querySelector('.nwlb-sec');if(s)getAll().then(function(){paintSec(s)})}
window.NWLB={norm:norm,open:openBoard,_over:onOver};
})();
