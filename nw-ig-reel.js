/* nw-ig-reel.js — Ki Oct 26 2026 5:40 PM WhatsApp: "https://www.instagram.com/reel/De-Be7vMJ7n/... Embed this on site"
   Young Nudy (@youngnudy) reel, caption "OCTOBER 28" teaser, posted Oct 26 2026, ~15k likes.
   Adds ONE new tile to the existing Latest Drops section (#drops .dr), first in the row (the newest item).
   Instagram's own embed iframe (so plays count for Nudy): https://www.instagram.com/reel/De-Be7vMJ7n/embed/ —
   lazy: built only when the tile is tapped, inside the site's existing lightbox pattern (.nwv), in a responsive
   9:16 container, with a "Watch on Instagram" fallback link always visible. No other file's markup is touched;
   this script only inserts its own tile node and reads #drops .dr, which final.js already renders.
   Websites by Ki. */
(() => {
  const REEL_ID = 'De-Be7vMJ7n';
  const REEL_URL = 'https://www.instagram.com/reel/' + REEL_ID + '/';
  const EMBED_URL = 'https://www.instagram.com/reel/' + REEL_ID + '/embed/';
  const TILE_ID = 'dr-ig-oct28';

  const PLAY_SVG = '<svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="#fff"/></svg>';

  function tile() {
    const c = document.createElement('div');
    c.className = 'dr-c dr-ig';
    c.id = TILE_ID;
    c.innerHTML =
      '<a class="dr-p dr-ig-open" href="' + REEL_URL + '" target="_blank" rel="noopener" aria-label="Play OCTOBER 28 teaser, Young Nudy on Instagram">' +
        '<img src="img/p/drop-ig-oct28.webp?v=1" width="640" height="640" alt="OCTOBER 28 teaser, Young Nudy" loading="lazy" decoding="async">' +
        '<span class="dr-ig-badge">NEW</span>' +
        '<span class="dr-pl" aria-hidden="true">' + PLAY_SVG + '</span>' +
      '</a>' +
      '<b>OCTOBER 28 \uD83D\uDD3A\uD83D\uDC0D\uD83C\uDFB1\uD83C\uDD71\uFE0F</b><small>Young Nudy \u00b7 reel \u00b7 Oct 2026</small>' +
      '<a class="dr-ig-fb" href="' + REEL_URL + '" target="_blank" rel="noopener">Watch on Instagram \u2197</a>';
    const open = c.querySelector('.dr-ig-open');
    open.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openModal();
    });
    return c;
  }

  // Lightbox: reuses the site's existing .nwv modal classes/CSS (final.css), with an .nwv-ig
  // modifier for the responsive 9:16 container (nw-ig-reel.css). Built fresh each open; the
  // iframe itself is only created here, on tap — nothing loads until then.
  let box = null;
  function closeModal() {
    if (!box) return;
    box.hidden = true;
    box.querySelector('.nwv-f').innerHTML = '';
    document.documentElement.style.overflow = '';
  }
  function openModal() {
    try { window.NWSoundStop && window.NWSoundStop(); } catch (_e) {}
    if (!box) {
      box = document.createElement('div');
      box.className = 'nwv nwv-ig';
      box.hidden = true;
      box.setAttribute('role', 'dialog');
      box.setAttribute('aria-label', 'OCTOBER 28 teaser, Instagram');
      box.innerHTML = '<button class="nwv-x" aria-label="Close">\u00d7</button><div class="nwv-f"></div>' +
        '<p class="nwv-t">OCTOBER 28 teaser \u00b7 Young Nudy on Instagram' +
        ' \u2014 <a class="nwv-ig-fb" href="' + REEL_URL + '" target="_blank" rel="noopener">Watch on Instagram \u2197</a></p>';
      document.body.appendChild(box);
      box.addEventListener('click', (e) => { if (e.target === box || e.target.closest('.nwv-x')) closeModal(); });
      addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
      addEventListener('hashchange', closeModal);
    }
    const f = box.querySelector('.nwv-f');
    if (!f.querySelector('iframe')) {
      f.innerHTML = '<iframe src="' + EMBED_URL + '" title="OCTOBER 28 teaser, Young Nudy on Instagram" loading="lazy" ' +
        'allow="autoplay; encrypted-media; clipboard-write; web-share" allowtransparency="true" scrolling="yes" frameborder="0"></iframe>';
    }
    box.hidden = false;
    document.documentElement.style.overflow = 'hidden';
  }

  function place() {
    const drops = document.getElementById('drops');
    const row = drops && drops.querySelector('.dr');
    if (!row) return;
    if (document.getElementById(TILE_ID)) return; // already placed
    row.insertBefore(tile(), row.firstChild);
  }

  function start() {
    place();
    const app = document.getElementById('app');
    if (app && 'MutationObserver' in window) {
      let q = 0;
      new MutationObserver(() => { if (q) return; q = requestAnimationFrame(() => { q = 0; place(); }); }).observe(app, { childList: true, subtree: true });
    }
    addEventListener('hashchange', () => setTimeout(place, 0));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
