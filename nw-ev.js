(function(){
'use strict';
/* NUDY WORLD private stats logger (Ki, Oct 26 2026). First-party only: no outside analytics, no cookies, no personal data.
   A random per-visit id lives in sessionStorage; a random visitor id (nw-did) lives in localStorage so the owner can tell visitors apart. Posts {type,label,vid} to /api/ev via sendBeacon (fetch fallback). */
try { if (navigator.webdriver) return; } catch (_e) {}

function vid() {
  try {
    var v = sessionStorage.getItem('nw-vid');
    if (!v) { v = (crypto && crypto.randomUUID) ? crypto.randomUUID() : (Date.now().toString(36) + Math.random().toString(36).slice(2)); sessionStorage.setItem('nw-vid', v); }
    return v;
  } catch (_e) { return 'nostore'; }
}
/* where this visit came from (Ki, Oct 26 2026): utm_source / ad click ids / the referring site's name. Only a short source name is sent, never a full URL. */
function source() {
  try {
    var q = new URLSearchParams(location.search), u = (q.get('utm_source') || '').trim();
    if (u) return nameOf(u.toLowerCase()) || u.slice(0, 40);
    if (q.get('igshid') || q.get('ig_rid')) return 'Instagram';
    if (q.get('fbclid')) return 'Instagram / Facebook';
    if (q.get('ttclid')) return 'TikTok';
    if (q.get('gclid')) return 'Google';
    var r = document.referrer ? new URL(document.referrer).hostname.toLowerCase() : '';
    if (!r || r === location.hostname || /(^|\.)nudyworld\.com$/.test(r)) return '';
    return nameOf(r) || r.replace(/^www\./, '').slice(0, 40);
  } catch (_e) { return ''; }
}
function nameOf(h) {
  var M = [[/instagram|^ig$/, 'Instagram'], [/facebook|^fb$|fb\.com/, 'Facebook'], [/tiktok/, 'TikTok'], [/(^|\.)t\.co$|twitter|(^|\.)x\.com$/, 'X / Twitter'], [/youtube|youtu\.be/, 'YouTube'], [/google/, 'Google'], [/bing/, 'Bing'], [/snapchat/, 'Snapchat'], [/whatsapp|wa\.me/, 'WhatsApp'], [/linktr\.ee|linktree/, 'Linktree'], [/reddit/, 'Reddit'], [/threads/, 'Threads']];
  for (var i = 0; i < M.length; i++) if (M[i][0].test(h)) return M[i][1];
  return '';
}
/* a random visitor id kept in this browser's own storage (Ki, Oct 26 2026): lets the owner tell visitors apart without sign-up. Not shared with anyone else. */
function did() {
  try {
    var d = localStorage.getItem('nw-did');
    if (!d || d.length < 16) { d = (crypto && crypto.randomUUID) ? crypto.randomUUID() : (Date.now().toString(36) + '-' + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)); localStorage.setItem('nw-did', d); }
    return d;
  } catch (_e) { return ''; }
}
/* a signed-in fan's own key (set by fan.js) rides the event so the owner's stats can list signed-in fans; anonymous visitors send none */
function fanKey() { try { var f = JSON.parse(localStorage.getItem('nw-fan') || 'null'); return (f && typeof f.key === 'string') ? f.key : ''; } catch (_e) { return ''; } }
function send(type, label) {
  try {
    var o = { type: String(type || '').slice(0, 40), label: String(label == null ? '' : label).slice(0, 140), vid: vid() };
    if (type === 'page_view') o.ref = source();
    var fk = fanKey(); if (fk) o.fk = fk;
    var dd = did(); if (dd) o.did = dd;
    var payload = JSON.stringify(o);
    if (navigator.sendBeacon) { var blob = new Blob([payload], { type: 'application/json' }); if (navigator.sendBeacon('/api/ev', blob)) return; }
    fetch('/api/ev', { method: 'POST', headers: { 'content-type': 'application/json' }, body: payload, keepalive: true }).catch(function () {});
  } catch (_e) {}
}

/* page_view: once per visit (session) */
try { if (!sessionStorage.getItem('nw-pv')) { sessionStorage.setItem('nw-pv', '1'); send('page_view', ''); } } catch (_e) { send('page_view', ''); }

/* section opens: on load + every hash change (radio, tv, worlds, arcade, join, and so on) */
var lastSection = null;
function sectionLabel() { var h = (location.hash || '').replace(/^#\/?/, ''); return h ? h.slice(0, 60) : 'home'; }
function sectionOpen() { var s = sectionLabel(); if (s === lastSection) return; lastSection = s; send('section_open', s); }
addEventListener('hashchange', sectionOpen);
if (document.readyState !== 'loading') sectionOpen(); else addEventListener('DOMContentLoaded', sectionOpen);

function trkTitle(el) { var b = el.querySelector && el.querySelector('b'); if (b && b.textContent) return b.textContent.trim(); if (el.dataset && el.dataset.track) return el.dataset.track; return ''; }
function labelFromAria(el) { var al = el.getAttribute && el.getAttribute('aria-label'); if (!al) return ''; var m = al.match(/^(.*) on (?:YouTube Music|YouTube|Apple Music|Spotify)$/); return m ? m[1] : al; }

/* clicks: radio plays, platform taps (YouTube Music / Apple Music / Spotify), arcade game plays, TV link-outs */
document.addEventListener('click', function (ev) {
  var t = ev.target;
  if (!t || !t.closest) return;

  /* song taps (.trk / .ktrk) are no longer counted here: a tap is not a play, and bp4.js swallows .ktrk taps before this listener runs.
     Every song that actually STARTS is counted by the playback watchers at the end of this file (Oct 27 2026). */
  if (t.closest('.trk') || t.closest('.ktrk')) return;

  var vl = t.closest('.vl-yt,.vl-am,.vl-s');
  if (vl) {
    var vh = vl.getAttribute('href') || vl.getAttribute('data-vlu') || '';
    var vlabel = labelFromAria(vl);
    if (/music\.youtube\.com/.test(vh)) send('ytm_tap', vlabel);
    else if (/music\.apple\.com/.test(vh)) send('apple_tap', vlabel);
    else if (/open\.spotify\.com/.test(vh)) send('spotify_tap', vlabel);
    return;
  }

  var mopen = t.closest('#mopen');
  if (mopen) {
    var mh = mopen.getAttribute('href') || '';
    var now = document.getElementById('now');
    var mlabel = now ? now.textContent.replace(/^Now playing\s*/i, '').trim() : '';
    if (/music\.youtube\.com/.test(mh)) send('ytm_tap', mlabel);
    else if (/music\.apple\.com/.test(mh)) send('apple_tap', mlabel);
    else if (/^https?:\/\/(www\.)?youtube\.com/.test(mh)) send('ytm_tap', mlabel);
    return;
  }

  var a = t.closest('a[href]');
  if (a) {
    var href = a.href || '';
    if (/music\.youtube\.com/.test(href)) { send('ytm_tap', a.textContent.trim().slice(0, 80)); return; }
    if (/music\.apple\.com/.test(href)) { send('apple_tap', a.textContent.trim().slice(0, 80)); return; }
    if (/open\.spotify\.com/.test(href)) { send('spotify_tap', a.textContent.trim().slice(0, 80)); return; }
    if (/framextv\.(xyz|cc)/.test(href)) {
      var li = a.closest('li'); var cap = li ? (li.querySelector('b,.tv2t,.tv2ti') || {}).textContent : '';
      send('tv_linkout', (cap || a.getAttribute('aria-label') || '').trim().slice(0, 80));
      return;
    }
    if (/instagram\.com\/reel\//.test(href)) { send('section_open', 'drops_ig_oct28'); return; }
  }

  var g = t.closest('[data-game]');
  if (g) { var gk = g.dataset.game; var gt = (window.NWGAMES && window.NWGAMES[gk] && window.NWGAMES[gk].t) || gk; send('game_play', gt); return; }
}, true);

/* TV movie search (bp3.js #tv2search) */
document.addEventListener('submit', function (e) {
  if (e.target && e.target.id === 'tv2search') {
    var inp = document.getElementById('tv2sq');
    var v = ((inp && inp.value) || '').trim();
    if (v) send('tv_search', v.slice(0, 80));
  }
}, true);

/* fan sign-ups: watch for a successful POST to /api/fan/join without touching fan.js */
try {
  var _fetch = window.fetch;
  if (typeof _fetch === 'function') {
    window.fetch = function (input, init) {
      var p = _fetch.apply(this, arguments);
      try {
        var url = (typeof input === 'string') ? input : (input && input.url) || '';
        if (/\/api\/fan\/join(\?|$)/.test(url)) {
          p.then(function (res) {
            try { res.clone().json().then(function (j) { if (j && j.ok) send('fan_signup', (j.fan && j.fan.handle) || ''); }).catch(function () {}); } catch (_e) {}
          }).catch(function () {});
        }
      } catch (_e) {}
      return p;
    };
  }
} catch (_e) {}
/* SONG PLAYS (fix Oct 27 2026, Ki: "0 songs played" while music plays in the background).
   Counted when a song actually starts playing, wherever it plays:
   1) the site's background music (nw-extra.js window.NWSound): the opener after ENTER, auto-advance to the next song, the floating player's next/prev, era track taps;
   2) the NUDY RADIO room (music.js): every "Now playing" change, including its auto-advance;
   3) 30-sec song previews played as audio files (era tracks without a video, Finish the Bar music).
   One radio_play event per song start; the same song is not counted twice within 20 s. */
var lastSong = { k: '', t: 0 };
function songPlay(key, label) {
  var now = Date.now();
  if (key === lastSong.k && now - lastSong.t < 20000) return;
  lastSong = { k: key, t: now };
  send('radio_play', String(label || '').replace(/\s+/g, ' ').trim().slice(0, 120));
}
var siteKey = null, roomText = null;
function watchSongs() {
  try {
    var st = window.NWSound;
    if (st && st.playing && !st.stopped && !st.muted) {
      var k = st.curId || st.track || '';
      if (k && k !== siteKey) { siteKey = k; songPlay('yt:' + k, st.track || ''); }
    }
  } catch (_e) {}
  try {
    var n = document.getElementById('now');
    var tx = n ? (n.textContent || '').trim() : '';
    if (tx !== roomText) {
      roomText = tx;
      var m = tx.match(/^Now playing\s*(.*)$/i);
      if (m && m[1]) songPlay('room:' + m[1], m[1]);
    }
  } catch (_e) {}
}
setInterval(watchSongs, 1500);
try {
  var MP = window.HTMLMediaElement && HTMLMediaElement.prototype, _play = MP && MP.play;
  if (_play) {
    MP.play = function () {
      var el = this;
      try {
        if (!el.__nwev) {
          el.__nwev = 1;
          el.addEventListener('playing', function () {
            try {
              var src = el.currentSrc || el.src || '';
              if (!/audio-ssl\.itunes\.apple\.com|\/AudioPreview/i.test(src)) return;
              if (el.__nwevSrc === src) return;
              el.__nwevSrc = src;
              var lb = '';
              var kt = document.querySelector('.ktrk.bp4-au'); if (kt && kt.dataset) lb = kt.dataset.track || '';
              if (!lb) { var ch = document.querySelector('.r4-music'); if (ch) lb = (ch.textContent || '').replace(/^\s*\u266a\s*/, ''); }
              songPlay('au:' + src, (lb || 'Song') + ' (preview)');
            } catch (_e) {}
          });
          el.addEventListener('emptied', function () { el.__nwevSrc = ''; });
        }
      } catch (_e) {}
      return _play.apply(this, arguments);
    };
  }
} catch (_e) {}
})();
