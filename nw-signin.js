/* nw-signin.js · NUDY WORLD (Ki 10:55 PM Oct 26 2026). Adds a SIGN IN button beside JOIN that opens the existing fan log-in (#/login).
   fan.js keeps doing the real work (password log-in, Forgot password, My page at #/fan/<handle>). When a fan is signed in, JOIN already
   turns into their ME button, so SIGN IN hides. No other element is touched. */
(function () {
  'use strict';
  function signedIn() { var j = document.getElementById('navjoin'); return !!(j && j.classList.contains('in')); }
  function put() {
    var j = document.getElementById('navjoin'); if (!j || !j.parentNode) return;
    var a = document.getElementById('nwsignin');
    if (!a) { a = document.createElement('a'); a.id = 'nwsignin'; a.className = 'nwsignin'; a.href = '#/login'; a.textContent = 'SIGN IN'; a.setAttribute('aria-label', 'Fan sign in'); }
    if (a.nextSibling !== j || a.parentNode !== j.parentNode) j.parentNode.insertBefore(a, j);
    var hide = signedIn() || location.hash === '#/login';
    if (a.hidden !== hide) a.hidden = hide;
  }
  function start() {
    put();
    var j = document.getElementById('navjoin');
    if (j && window.MutationObserver) new MutationObserver(put).observe(j, { attributes: true, attributeFilter: ['class'] });
    addEventListener('hashchange', put); addEventListener('storage', put);
    setTimeout(put, 800); setTimeout(put, 2500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
