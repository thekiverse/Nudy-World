// NUDY WORLD fan profiles: Cloudflare Worker + D1 (binding DB). Static site = ASSETS.
// Fans sign in with a password (PBKDF2, bp5a); each phone keeps a private fan key. Old 10-character codes log in once, then the fan sets a password.
const TZ = 'America/New_York';
const ADMIN_HASH = 'd95ff6366ded4e4e4e438657f45610a90755eb805a141bada0a423588f64efa8'; // sha256 of the admin key (env.ADMIN_KEY wins when set)
// bp4g (Oct 19 2026): a fan may upload their own photo as an avatar: a 96x96 JPEG data URL cropped to a circle in the browser, no edits. Admin can hide it at /admin.
const isPhotoAv = v => typeof v === 'string' && v.length <= 9000 && /^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(v);
const AVATARS = ["snake", "gold", "iced", "coil", "slimesnake", "drip", "blob", "toxic", "monster", "gumbo", "ice", "diamond", "alien", "skull", "zombie", "palm", "fire", "mic", "heart", "era-slimeball", "era-nudy-land", "era-slimerre", "era-anyways", "era-ea-monster", "era-dr-ev4l", "era-faded-in-the-booth", "era-rich-shooter", "era-gumbo", "era-slimerre-2", "era-paradise", "era-just-doin-me", "pdechain"];
const TRACKS = ["Yeah Yeah", "Rough Life", "EA (feat. 21 Savage)", "My Year", "Peons", "Do That", "Zone 6", "Sherbert", "Friday", "One Dolla", "Hell Shell", "Loaded Baked Potato", "Judge Scott Convicted", "Barbecue", "Ferris Wheel", "4L Gang Shit", "Cancer Stick No Pressure (feat. Offset)", "No Clue (feat. Lil Yachty)", "Shotta (feat. Megan Thee Stallion)", "Extendo (feat. Lil Uzi Vert)", "Mister (feat. 21 Savage)", "Dispatch (feat. DaBaby)", "Sunflower Seeds", "Hot Wings", "Gas Station", "Understanding", "No Go", "Blue Cheese Salad", "GTA Lyfestyle", "A Nudy Story", "Deeper Than Rap", "All White", "Never", "Vice City", "2Face (feat. G Herbo)", "Child's Play (feat. 21 Savage)", "Yellow Tape (feat. Lil Uzi Vert)", "Soul Keeper", "Mini Me", "DR. EV4L", "Walking Dead", "Green Bean", "Trap Shit (feat. Future)", "Old School", "Battlefield (feat. 21 Lil Harold)", "Fish Scale (feat. Gucci Mane)", "Keep It In The Street", "Duntsane (with BabyDrill)", "Impala", "Ready", "Project X", "My Gang", "Sick of Slime", "No Chaser", "Peaches & Eggplants (feat. 21 Savage)", "Pancake", "Portabella", "Pot Roast (feat. Key Glock)", "Okra", "Brussel Sprout", "Shrimp", "Duck Meat", "Right Now", "Gotta Salute", "Come To My World", "Save Myself (feat. BabyDrill)", "Hakuna Matata", "10pc Teriyaki", "4Slime", "John Wayne (feat. Metro Boomin)", "ICED TEA (feat. 21 Savage, Project Pat & Coupe)", "WHAT'S HAPPENIN' (feat. Latto & Coupe)", "SUGAR", "BIG BAD WOLF (feat. BabyDrill)", "PULL UP", "SNAKE", "GOAT", "Who Dat Is", "Ya Dig (era single)", "Keep It 100", "At the Traphouse", "Kill Bill", "Andy G", "Shootin Star", "Jungle"];
const RESERVED = []; // Ki 1:37 AM Oct 16 2026: fans pick any name they want, cursing allowed ("they grown")
const SCHEMA = [
 `CREATE TABLE IF NOT EXISTS fans(id INTEGER PRIMARY KEY AUTOINCREMENT, handle TEXT UNIQUE, name TEXT, ig TEXT, avatar TEXT, track TEXT, city TEXT, code_hash TEXT UNIQUE, created_at TEXT, last_checkin TEXT, streak INTEGER DEFAULT 0, best_streak INTEGER DEFAULT 0, checkins INTEGER DEFAULT 0, scores TEXT DEFAULT '{}', plays INTEGER DEFAULT 0)`,
 `CREATE TABLE IF NOT EXISTS fan_keys(key_hash TEXT PRIMARY KEY, fan_id INTEGER, created_at TEXT)`,
 `CREATE TABLE IF NOT EXISTS hits(ip TEXT, kind TEXT, at INTEGER)`,
 `CREATE TABLE IF NOT EXISTS settings(k TEXT PRIMARY KEY, v TEXT)`,
 `CREATE INDEX IF NOT EXISTS hits_i ON hits(ip, kind, at)`,
 `CREATE INDEX IF NOT EXISTS keys_f ON fan_keys(fan_id)`,
 `UPDATE fans SET avatar='snake' WHERE avatar NOT IN ('snake','gold','iced','coil','slimesnake','drip','blob','toxic','monster','gumbo','ice','diamond','alien','skull','zombie','palm','fire','mic','heart','era-slimeball','era-nudy-land','era-slimerre','era-anyways','era-ea-monster','era-dr-ev4l','era-faded-in-the-booth','era-rich-shooter','era-gumbo','era-slimerre-2','era-paradise','era-just-doin-me','pdechain') AND avatar NOT LIKE 'data:image/jpeg;base64,%'`
];
let ready = false;
const MIGRATE = ['ALTER TABLE fans ADD COLUMN email TEXT', 'ALTER TABLE fans ADD COLUMN phone TEXT', 'ALTER TABLE fans ADD COLUMN fb TEXT', 'ALTER TABLE fans ADD COLUMN tiktok TEXT', 'ALTER TABLE fans ADD COLUMN pw_hash TEXT', 'ALTER TABLE fans ADD COLUMN pw_at TEXT', 'ALTER TABLE fans ADD COLUMN bio TEXT', 'ALTER TABLE fans ADD COLUMN phone10 TEXT', 'CREATE INDEX IF NOT EXISTS fans_email ON fans(email)', 'CREATE INDEX IF NOT EXISTS fans_phone10 ON fans(phone10)', 'CREATE INDEX IF NOT EXISTS fans_lc ON fans(last_checkin)'];
const SCHEMA_V = 'bp5f-2';
async function init(db) {
  if (ready) return;
  try { const v = await db.prepare("SELECT v FROM settings WHERE k='schema_v'").first(); if (v && v.v === SCHEMA_V) { ready = true; return; } } catch (_) {}
  await db.batch(SCHEMA.map(s => db.prepare(s))); for (const m of MIGRATE) { try { await db.prepare(m).run(); } catch (_) {} }
  try { const rows = (await db.prepare("SELECT id, phone FROM fans WHERE phone IS NOT NULL AND phone<>'' AND phone10 IS NULL LIMIT 5000").all()).results; for (const r of rows) await db.prepare('UPDATE fans SET phone10=? WHERE id=?').bind(p10(r.phone), r.id).run(); } catch (_) {}
  await db.prepare("INSERT OR REPLACE INTO settings VALUES('schema_v',?)").bind(SCHEMA_V).run(); ready = true;
}
const p10 = ph => { const d = String(ph || '').replace(/\D/g, ''); return d.length >= 10 ? d.slice(-10) : null; };
const enc = new TextEncoder();
async function sha(s) { const b = await crypto.subtle.digest('SHA-256', enc.encode(s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }
const rid = (n = 24) => [...crypto.getRandomValues(new Uint8Array(n))].map(b => b.toString(16).padStart(2, '0')).join('');
const ALPHA = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
function newCode() { const r = crypto.getRandomValues(new Uint8Array(10)); let s = ''; for (const b of r) s += ALPHA[b % ALPHA.length]; return s.slice(0, 5) + '-' + s.slice(5); }
const normCode = c => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
// bp5a (Ki 4:25 AM Oct 19 2026: "It gotta be a password… reset your password with your phone or your email"): salted PBKDF2-SHA256 password hash, stored as pbkdf2$iter$salt$hash.
const PW_ITER = 100000;
const hex = u => [...new Uint8Array(u)].map(x => x.toString(16).padStart(2, '0')).join('');
async function pbk(pw, saltHex, iter) { const salt = new Uint8Array(saltHex.match(/../g).map(h => parseInt(h, 16))); const k = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']); return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: iter }, k, 256)); }
async function pwHash(pw) { const s = rid(16); return 'pbkdf2$' + PW_ITER + '$' + s + '$' + await pbk(pw, s, PW_ITER); }
async function pwOk(pw, stored) { const p = String(stored || '').split('$'); if (p.length !== 4 || p[0] !== 'pbkdf2') return false; const h = await pbk(pw, p[2], +p[1] || PW_ITER); let d = h.length ^ p[3].length; for (let i = 0; i < h.length; i++) d |= h.charCodeAt(i) ^ (p[3].charCodeAt(i) || 0); return d === 0; }
const pwProblem = pw => { pw = String(pw == null ? '' : pw); return pw.length < 8 ? 'Your password needs at least 8 characters.' : pw.length > 128 ? 'Your password can be up to 128 characters.' : ''; };
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' } });
const day = (d = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
const yday = () => day(new Date(Date.now() - 864e5));

// ---- word filter: NONE (Ki's rule, 5:49 PM Oct 15, 2026: fans can type any words) ----
function bad(s) { return false; }

// ---- validation ----
const strip = v => (v == null ? '' : String(v)).normalize('NFC').replace(/[\u0000-\u001f\u007f<>\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, '').replace(/\s+/g, ' ').trim();
// Forgiving @handle: lowercase, spaces/dashes -> _, drop anything else, no leading/trailing _ or .
const normHandle = v => strip(v).replace(/^@+/, '').toLowerCase().replace(/[\s\-]+/g, '_').replace(/[^a-z0-9_.]/g, '').replace(/_{2,}/g, '_').replace(/\.{2,}/g, '.').replace(/^[._]+|[._]+$/g, '');
function handleProblem(h) {
  if (h.length < 1) return 'Add an @handle.';
  if (h.length > 30) return 'Your @handle can be up to 30 characters.';
  if (RESERVED.includes(h)) return '@' + h + ' is saved for the site itself. Try another, like @' + h + '_fan.';
  return '';
}
const normPhone = s => strip(s).replace(/[^0-9+]/g, '').replace(/(?!^)\+/g, '');
const normEmail = s => strip(s).toLowerCase().replace(/\s+/g, '');
const sh = s => strip(s).replace(/^@+/, '').replace(/\s+/g, '').slice(0, 40);
function validate(b, strict) {
  const name = strip(b.name), handle = normHandle(b.handle), ig = strip(b.ig).replace(/^@+/, '').replace(/\s+/g, ''), city = strip(b.city), avatar = (isPhotoAv(b.avatar) ? String(b.avatar) : strip(b.avatar)), track = strip(b.track);
  const email = normEmail(b.email), phone = normPhone(b.phone), fb = sh(b.fb), tiktok = sh(b.tiktok), bio = strip(b.bio);
  if (strict && !email && !phone.replace(/\D/g, '')) return { e: 'Add your email or your phone number (one is enough).' };
  if (email) { if (!/^[^@\s]{1,64}@[^@\s]{1,190}\.[a-z]{2,24}$/.test(email)) return { e: 'Add your email, like you@gmail.com.' }; }
  if (phone) { const d = phone.replace(/\D/g, ''); if (d.length < 10 || d.length > 15) return { e: 'Add your phone number with area code.' }; }
  if (strict && [...city].length < 2) return { e: 'Add your city.' };
  if ([...name].length < 1) return { e: 'Add a display name.' };
  if ([...name].length > 40) return { e: 'Your display name can be up to 40 characters.' };
  const hp = handleProblem(handle); if (hp) return { e: hp };
  if ([...ig].length > 30) return { e: 'Your Instagram handle can be up to 30 characters.' };
  if ([...city].length > 30) return { e: 'City can be up to 30 characters.' };
  if (!AVATARS.includes(avatar) && !isPhotoAv(avatar)) return { e: 'Tap an avatar to pick one.' };
  if (track && !TRACKS.includes(track)) return { e: 'Pick your favorite track from the list.' };
  if ([...bio].length > 150) return { e: 'Your bio can be up to 150 characters.' };
  return { v: { name, handle, ig, city, avatar, track, email, phone, fb, tiktok, bio } };
}
// ---- helpers ----
let SALT = null;
async function ipOf(req, db) {
  if (SALT) return (await sha((req.headers.get('cf-connecting-ip') || 'x') + SALT)).slice(0, 32);
  let salt = await db.prepare("SELECT v FROM settings WHERE k='salt'").first();
  if (!salt) { const s = rid(16); await db.prepare("INSERT OR IGNORE INTO settings VALUES('salt',?)").bind(s).run(); salt = await db.prepare("SELECT v FROM settings WHERE k='salt'").first(); }
  SALT = salt.v; return (await sha((req.headers.get('cf-connecting-ip') || 'x') + salt.v)).slice(0, 32);
}
async function tester(req, env, h) { return /^zztest_/.test(normHandle(h)) && !!req.headers.get('x-admin-key') && await isAdmin(req, env); }
async function limited(db, ip, kind, max, ms) {
  const n = await db.prepare('SELECT COUNT(*) n FROM hits WHERE ip=? AND kind=? AND at>?').bind(ip, kind, Date.now() - ms).first();
  return (n && n.n >= max);
}
const hit = (db, ip, kind) => db.prepare('INSERT INTO hits VALUES(?,?,?)').bind(ip, kind, Date.now()).run();
async function me(req, db) {
  const k = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '').trim(); if (!/^[a-f0-9]{48}$/.test(k)) return null;
  const r = await db.prepare('SELECT f.* FROM fan_keys k JOIN fans f ON f.id=k.fan_id WHERE k.key_hash=?').bind(await sha(k)).first();
  return r || null;
}
function liveStreak(f) { return (f.last_checkin === day() || f.last_checkin === yday()) ? f.streak : 0; }
function badges(f) {
  const b = ['first-day']; let sc = {}; try { sc = JSON.parse(f.scores || '{}'); } catch (_) {}
  if (f.best_streak >= 7) b.push('streak-7');
  if (Object.values(sc).some(v => v > 0)) b.push('high-score');
  if (f.plays >= 3) b.push('music-lover');
  return b;
}
function pub(f) {
  if (!f) return null; let sc = {}; try { sc = JSON.parse(f.scores || '{}'); } catch (_) {}
  return { no: f.id, handle: f.handle, name: f.name, ig: f.ig || '', avatar: f.avatar, track: f.track || '', city: f.city || '', fb: f.fb || '', tiktok: f.tiktok || '', bio: f.bio || '', joined: f.created_at, streak: liveStreak(f), best_streak: f.best_streak, checkins: f.checkins, checked_today: f.last_checkin === day(), scores: sc, plays: f.plays, badges: badges(f) };
}
const mine = f => f ? { ...pub(f), email: f.email || '', phone: f.phone || '', has_pw: !!f.pw_hash } : null;
const card = f => ({ no: f.id, handle: f.handle, name: f.name, avatar: f.avatar, streak: liveStreak(f), joined: f.created_at });
async function body(req) {
  const len = +(req.headers.get('content-length') || 0); if (len > 16384) throw new Error('too big');
  const t = await req.text(); if (t.length > 16384) throw new Error('too big');
  const o = JSON.parse(t || '{}'); if (!o || typeof o !== 'object' || Array.isArray(o)) throw new Error('bad'); return o;
}
async function isAdmin(req, env) {
  const k = req.headers.get('x-admin-key') || ''; if (!k) return false;
  if (env.ADMIN_KEY) return k === env.ADMIN_KEY;
  return (await sha(k)) === ADMIN_HASH;
}

// YouTube search for NUDY RADIO (music room), same as the other worlds (Oct 15 2026)
function ytWalk(o,acc){if(acc.length>=12||!o||typeof o!=='object')return;if(Array.isArray(o)){for(const x of o)ytWalk(x,acc);return}
 if(o.videoRenderer){const v=o.videoRenderer;acc.push({id:v.videoId,title:(v.title&&v.title.runs||[]).map(r=>r.text).join(''),channel:(v.ownerText&&v.ownerText.runs&&v.ownerText.runs[0]&&v.ownerText.runs[0].text)||'',length:(v.lengthText&&v.lengthText.simpleText)||''});return}
 for(const k in o)ytWalk(o[k],acc)}
async function ytSearch(q){const r=await fetch('https://www.youtube.com/results?search_query='+encodeURIComponent(q)+'&hl=en&gl=US',{headers:{'user-agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36','accept-language':'en-US,en;q=0.9','cookie':'CONSENT=YES+cb; SOCS=CAI'}});
 const t=await r.text();const m=t.match(/var ytInitialData = (\{.*?\});<\/script>/s);if(!m)return[];const acc=[];ytWalk(JSON.parse(m[1]),acc);return acc.filter(v=>v.id)}
const YJ=(o)=>new Response(JSON.stringify(o),{headers:{'content-type':'application/json; charset=utf-8','cache-control':'public, max-age=600'}});


/* Apple Music search (Oct 17 2026): Apple's iTunes Search API refuses this host (403), so the catalog search uses the public web-player token from music.apple.com, cached for a day. */
const AMUA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
let AMT = null, AMTX = 0;
async function amToken() {
  if (AMT && Date.now() < AMTX) return AMT;
  const key = new Request('https://nudy-world.sites.tab.bot/__am_token_cache');
  try { const hit = await caches.default.match(key); if (hit) { AMT = await hit.text(); AMTX = Date.now() + 3600e3; if (AMT) return AMT; } } catch (e) {}
  const html = await (await fetch('https://music.apple.com/us/browse', { headers: { 'user-agent': AMUA } })).text();
  const js = (html.match(/\/assets\/index[~\w.-]*\.js/) || [])[0]; if (!js) throw new Error('no bundle');
  const src = await (await fetch('https://music.apple.com' + js, { headers: { 'user-agent': AMUA } })).text();
  const m = src.match(/eyJ[\w-]{10,}\.[\w-]{10,}\.[\w-]{10,}/); if (!m) throw new Error('no token');
  AMT = m[0]; AMTX = Date.now() + 3600e3;
  try { await caches.default.put(key, new Response(AMT, { headers: { 'cache-control': 'public, max-age=43200' } })); } catch (e) {}
  return AMT;
}
async function ampSearch(q) {
  for (let i = 0; i < 2; i++) {
    const t = await amToken();
    const r = await fetch('https://amp-api-edge.music.apple.com/v1/catalog/us/search?types=songs&limit=15&term=' + encodeURIComponent(q), { headers: { authorization: 'Bearer ' + t, origin: 'https://music.apple.com', referer: 'https://music.apple.com/', 'user-agent': AMUA } });
    if (r.status === 401 || r.status === 403) { AMT = null; AMTX = 0; try { await caches.default.delete(new Request('https://nudy-world.sites.tab.bot/__am_token_cache')); } catch (e) {} continue; }
    if (!r.ok) throw new Error('amp ' + r.status);
    const d = await r.json(); const s = (d.results && d.results.songs && d.results.songs.data) || [];
    return s.map(x => { const a = x.attributes || {}; return { title: a.name, artist: a.artistName, art: a.artwork && a.artwork.url ? a.artwork.url.replace('{w}', '200').replace('{h}', '200') : '', url: a.url }; }).filter(x => x.url);
  }
  return [];
}


// ---- bp3 (Oct 19 2026): JOIN NUDY WORLD contact sign-ups + private visit log + key-protected /admin (Ki 11:30 PM / 11:3x PM Oct 18) ----
const SMS_TEXT = 'Text me Nudy World updates. Msg & data rates may apply. Reply STOP to opt out.';
const SCHEMA3 = [
 `CREATE TABLE IF NOT EXISTS signups(id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, phone TEXT, email TEXT, bmonth TEXT, city TEXT, social TEXT, social_kind TEXT, sms INTEGER DEFAULT 0, emailok INTEGER DEFAULT 0, sms_text TEXT, created_at TEXT, src TEXT)`,
 `CREATE UNIQUE INDEX IF NOT EXISTS su_phone ON signups(phone)`,
 `CREATE UNIQUE INDEX IF NOT EXISTS su_email ON signups(email)`,
 `CREATE TABLE IF NOT EXISTS visits(id INTEGER PRIMARY KEY AUTOINCREMENT, at TEXT, et_day TEXT, et_time TEXT, route TEXT, ref TEXT, device TEXT, city TEXT, region TEXT, country TEXT)`,
 `CREATE INDEX IF NOT EXISTS visits_d ON visits(et_day)`
];
const MIG3 = ['ALTER TABLE signups ADD COLUMN social TEXT', 'ALTER TABLE signups ADD COLUMN social_kind TEXT'];
let ready3 = false;
async function init3(db) { if (ready3) return; await db.batch(SCHEMA3.map(s => db.prepare(s))); for (const m of MIG3) { try { await db.prepare(m).run(); } catch (_) {} } ready3 = true; }
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const clean = (v, n) => (v == null ? '' : String(v)).normalize('NFC').replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
function suPhone(v) { let d = String(v || '').replace(/[^\d+]/g, ''); const plus = d.startsWith('+'); d = d.replace(/\D/g, ''); if (!plus && d.length === 10) d = '1' + d; if (d.length < 11 || d.length > 15) return ''; if (d.startsWith('1') && d.length !== 11) return ''; return '+' + d; }
function suEmail(v) { const e = clean(v, 120).toLowerCase(); return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(e) ? e : ''; }
const etFmt = new Intl.DateTimeFormat('en-US', { timeZone: TZ, hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: true });
function device(ua) { ua = ua || ''; if (/iPhone|iPod/.test(ua)) return 'iPhone'; if (/iPad/.test(ua)) return 'iPad'; if (/Android/.test(ua)) return /Mobile/.test(ua) ? 'Android' : 'Android tablet'; if (/bot|crawl|spider|preview|facebookexternalhit|WhatsApp|Slack|Discord|Twitterbot/i.test(ua)) return 'link preview / bot'; if (/Macintosh|Windows|Linux|CrOS/.test(ua)) return 'desktop'; return 'other'; }
function suSocial(v) { let s = String(v || '').trim(); let kind = ''; if (/tiktok\.com/i.test(s)) kind = 'tiktok'; else if (/instagram\.com/i.test(s)) kind = 'ig'; s = s.replace(/^https?:\/\/(www\.)?(instagram|tiktok)\.com\/@?/i, '').replace(/[/?#].*$/, '').replace(/^@+/, ''); s = s.replace(/[^A-Za-z0-9._]/g, '').slice(0, 30); return { h: s.length >= 2 ? s : '', kind }; }
const prettyPhone = p => /^\+1\d{10}$/.test(p || '') ? '+1 ' + p.slice(2, 5) + '-' + p.slice(5, 8) + '-' + p.slice(8) : (p || '');
const socialUrl = (h, k) => k === 'tiktok' ? 'https://www.tiktok.com/@' + h : 'https://www.instagram.com/' + h + '/';
const hesc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
async function keyOk(k, env) { if (!k) return false; if (env.ADMIN_KEY) return k === env.ADMIN_KEY; return (await sha(k)) === ADMIN_HASH; }

/* ---------- owner sign-in (Ki 10:55 PM Oct 26 2026: "Is there an admin sign-in?") ----------
   /admin-login: one password (PBKDF2 hash below; env.ADMIN_PW_HASH wins when set). Right password -> random session id in an
   HttpOnly + Secure cookie (30 days), only its sha256 is kept in D1 (admin_sessions, created if missing). /stats and /admin accept
   this cookie OR the old ?key= link. /admin-logout ends the session. Wrong passwords are rate-limited per connection. */
const ADMIN_PW = 'pbkdf2$100000$355ad80996d1983b7faf9468ce5988d0$f0d823aa341f0b547159cf8d8643286b3a1239ec9ef4d02402167b83abcb7c1b';
const ADM_C = 'nw_adm', ADM_DAYS = 30;
const HIDE_C = 'nw_hide'; // Ki, 2:13 AM Oct 29 2026: "Hide my own visits" -- a cookie on her own device so her own taps/plays/page-views don't count in the stats
let admReady = false;
async function admInit(db) { if (admReady) return; await db.batch([db.prepare('CREATE TABLE IF NOT EXISTS admin_sessions(sid_hash TEXT PRIMARY KEY, created_at TEXT, exp INTEGER)'), db.prepare('CREATE TABLE IF NOT EXISTS admin_auth(id INTEGER PRIMARY KEY, pw_hash TEXT NOT NULL, changed_at TEXT)')]); admReady = true; }
/* Change password (Ki 11:58 PM Oct 26 2026: "Is it possible for me to change the password?"): a password set on /admin-password is kept
   (PBKDF2 hash only) in D1 admin_auth row id=1 and wins over the built-in hash; no row -> built-in hash as before. */
async function admPwHash(db, env) { await admInit(db); const r = await db.prepare('SELECT pw_hash FROM admin_auth WHERE id=1').first(); return (r && r.pw_hash) || env.ADMIN_PW_HASH || ADMIN_PW; }
function cookieOf(req, n) { for (const part of (req.headers.get('cookie') || '').split(';')) { const i = part.indexOf('='); if (i > 0 && part.slice(0, i).trim() === n) return part.slice(i + 1).trim(); } return ''; }
async function admCookieOk(req, db) {
  const c = cookieOf(req, ADM_C); if (!/^[0-9a-f]{48}$/.test(c)) return false;
  await admInit(db); const r = await db.prepare('SELECT exp FROM admin_sessions WHERE sid_hash=?').bind(await sha(c)).first();
  return !!(r && r.exp > Date.now());
}
const admNext = v => (v === '/admin' || v === '/admin-password' ? v : '/stats');
const admGo = next => new Response(null, { status: 303, headers: { location: '/admin-login?next=' + encodeURIComponent(next), 'cache-control': 'no-store' } });
function admLoginHtml(msg, next, out) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="color-scheme" content="dark only"><title>Nudy World · Admin sign-in</title>
<style>:root{color-scheme:dark only}*{box-sizing:border-box}body{margin:0;background:#050605;color:#eaffe0;font:15px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;-webkit-text-size-adjust:100%}
main{max-width:420px;margin:0 auto;padding:48px 18px 60px}
h1{font:900 26px/1.1 Impact,Anton,sans-serif;letter-spacing:1px;color:#39ff14;margin:0 0 6px}
.k{color:#9bb39b;font-size:13px;margin:4px 0 0}
form{background:#0d160d;border:1px solid #1f3a1f;border-radius:16px;padding:18px 16px;margin-top:20px}
label{display:block;font-weight:800;font-size:13px;color:#b6ff8a;text-transform:uppercase;letter-spacing:.5px;margin-bottom:8px}
input{width:100%;font:16px system-ui;padding:13px 12px;border-radius:12px;border:1px solid #2e5a2e;background:#050605;color:#eaffe0;outline:none}
input:focus{border-color:#39ff14}
button{width:100%;margin-top:14px;font:900 17px Impact,Anton,sans-serif;letter-spacing:1px;padding:13px;border:0;border-radius:12px;background:linear-gradient(180deg,#7cff3a,#1f9a00);color:#041004;cursor:pointer}
.err{color:#ff6b6b;font-weight:700;margin:12px 0 0}.ok{color:#7cff3a;font-weight:700;margin:12px 0 0}
a{color:#7cff3a}
</style></head><body><main>
<h1>NUDY WORLD · ADMIN</h1><p class="k">Owner sign-in for the private stats and fan list.</p>
<form method="post" action="/admin-login"><label for="pw">Admin password</label><input id="pw" name="password" type="password" autocomplete="current-password" required autofocus><input type="hidden" name="next" value="${hesc(next)}">
${msg ? '<p class="err" role="alert">' + hesc(msg) + '</p>' : ''}${out ? '<p class="ok">You are signed out.</p>' : ''}<button type="submit">SIGN IN</button></form>
<p class="k" style="margin-top:18px"><a href="/">← Back to Nudy World</a></p>
</main></body></html>`;
}
function admPwHtml(msg, done) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="color-scheme" content="dark only"><title>Nudy World · Change password</title>
<style>:root{color-scheme:dark only}*{box-sizing:border-box}body{margin:0;background:#050605;color:#eaffe0;font:15px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;-webkit-text-size-adjust:100%}
main{max-width:420px;margin:0 auto;padding:48px 18px 60px}
h1{font:900 26px/1.1 Impact,Anton,sans-serif;letter-spacing:1px;color:#39ff14;margin:0 0 6px}
.k{color:#9bb39b;font-size:13px;margin:4px 0 0}
form{background:#0d160d;border:1px solid #1f3a1f;border-radius:16px;padding:18px 16px;margin-top:20px}
label{display:block;font-weight:800;font-size:13px;color:#b6ff8a;text-transform:uppercase;letter-spacing:.5px;margin-bottom:8px}
input{width:100%;font:16px system-ui;padding:13px 12px;border-radius:12px;border:1px solid #2e5a2e;background:#050605;color:#eaffe0;outline:none}
input:focus{border-color:#39ff14}
button{width:100%;margin-top:14px;font:900 17px Impact,Anton,sans-serif;letter-spacing:1px;padding:13px;border:0;border-radius:12px;background:linear-gradient(180deg,#7cff3a,#1f9a00);color:#041004;cursor:pointer}
.err{color:#ff6b6b;font-weight:700;margin:12px 0 0}.ok{color:#7cff3a;font-weight:700;margin:12px 0 0}
a{color:#7cff3a}
</style></head><body><main>
<h1>NUDY WORLD · ADMIN</h1><p class="k">Change your admin password. Other devices get signed out.</p>
${done ? '<p class="ok" role="status" style="font-size:17px;margin-top:20px">Password changed ✓</p><p class="k">Use your new password next time you sign in. Other devices were signed out; this one stays signed in.</p>' : `<form method="post" action="/admin-password">
<label for="cur">Current password</label><input id="cur" name="current" type="password" autocomplete="current-password" required autofocus>
<label for="np" style="margin-top:14px">New password</label><input id="np" name="password" type="password" autocomplete="new-password" minlength="8" maxlength="200" required>
<label for="np2" style="margin-top:14px">Confirm new password</label><input id="np2" name="confirm" type="password" autocomplete="new-password" minlength="8" maxlength="200" required>
<p class="k" style="margin-top:8px">At least 8 characters.</p>
${msg ? '<p class="err" role="alert">' + hesc(msg) + '</p>' : ''}<button type="submit">CHANGE PASSWORD</button></form>`}
<p class="k" style="margin-top:18px"><a href="/stats">← Back to stats</a></p>
</main></body></html>`;
}
async function adminPassword(req, env, url) {
  const db = env.DB; await init(db); await admInit(db);
  if (!(await admCookieOk(req, db))) return new Response(null, { status: 303, headers: { location: '/admin-login?next=/admin-password', 'cache-control': 'no-store' } });
  if (req.method !== 'POST') return new Response(admPwHtml(''), { headers: HTMLH });
  const ip = await ipOf(req, db);
  if (await limited(db, ip, 'admlogin', 8, 900e3)) return new Response(admPwHtml('Too many wrong tries. Wait 15 minutes.'), { status: 429, headers: HTMLH });
  let cur = '', np = '', np2 = '';
  try { const fd = await req.formData(); cur = String(fd.get('current') || '').slice(0, 200); np = String(fd.get('password') || ''); np2 = String(fd.get('confirm') || ''); } catch (_) {}
  if (!cur || !(await pwOk(cur, await admPwHash(db, env)))) { await hit(db, ip, 'admlogin'); return new Response(admPwHtml('Your current password is not right.'), { status: 401, headers: HTMLH }); }
  if (np.length < 8) return new Response(admPwHtml('The new password needs at least 8 characters.'), { status: 400, headers: HTMLH });
  if (np.length > 200) return new Response(admPwHtml('The new password is too long (200 characters max).'), { status: 400, headers: HTMLH });
  if (np !== np2) return new Response(admPwHtml('The two new passwords do not match.'), { status: 400, headers: HTMLH });
  const sid = rid(24), now = Date.now(), iso = new Date(now).toISOString();
  await db.batch([
    db.prepare('INSERT INTO admin_auth(id,pw_hash,changed_at) VALUES(1,?,?) ON CONFLICT(id) DO UPDATE SET pw_hash=excluded.pw_hash, changed_at=excluded.changed_at').bind(await pwHash(np), iso),
    db.prepare('DELETE FROM admin_sessions'),
    db.prepare('INSERT INTO admin_sessions VALUES(?,?,?)').bind(await sha(sid), iso, now + ADM_DAYS * 864e5)
  ]);
  return new Response(admPwHtml('', true), { headers: { ...HTMLH, 'set-cookie': ADM_C + '=' + sid + '; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=' + ADM_DAYS * 86400 } });
}
async function adminLogin(req, env, url) {
  const db = env.DB; await init(db); await admInit(db);
  if (url.pathname === '/admin-logout') {
    const c = cookieOf(req, ADM_C); if (/^[0-9a-f]{48}$/.test(c)) await db.prepare('DELETE FROM admin_sessions WHERE sid_hash=?').bind(await sha(c)).run();
    return new Response(null, { status: 303, headers: { location: '/admin-login?out=1', 'set-cookie': ADM_C + '=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0', 'cache-control': 'no-store' } });
  }
  const ip = await ipOf(req, db);
  if (req.method === 'POST') {
    if (await limited(db, ip, 'admlogin', 8, 900e3)) return new Response(admLoginHtml('Too many wrong tries. Wait 15 minutes.', '/stats'), { status: 429, headers: HTMLH });
    let pw = '', next = '/stats';
    try { const fd = await req.formData(); pw = String(fd.get('password') || '').slice(0, 200); next = admNext(String(fd.get('next') || '')); } catch (_) {}
    const ok = !!pw && await pwOk(pw, await admPwHash(db, env));
    if (!ok) { await hit(db, ip, 'admlogin'); return new Response(admLoginHtml('That password is not right. Try again.', next), { status: 401, headers: HTMLH }); }
    const sid = rid(24), now = Date.now();
    await db.batch([db.prepare('INSERT INTO admin_sessions VALUES(?,?,?)').bind(await sha(sid), new Date(now).toISOString(), now + ADM_DAYS * 864e5), db.prepare('DELETE FROM admin_sessions WHERE exp<?').bind(now)]);
    return new Response(null, { status: 303, headers: { location: next, 'set-cookie': ADM_C + '=' + sid + '; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=' + ADM_DAYS * 86400, 'cache-control': 'no-store' } });
  }
  const next = admNext(url.searchParams.get('next') || '');
  if (await admCookieOk(req, db)) return new Response(null, { status: 303, headers: { location: next, 'cache-control': 'no-store' } });
  return new Response(admLoginHtml('', next, url.searchParams.get('out') === '1'), { headers: HTMLH });
}
const csvCell = v => { if (v && typeof v === 'object' && v.f) return '"' + v.f.replace(/"/g, '""') + '"'; const s = String(v == null ? '' : v); const g = /^[=@]|^[+\-](?!\d)/.test(s); return /[",\n\r]/.test(s) || g ? '"' + (g ? "'" : '') + s.replace(/"/g, '""') + '"' : s; };
const HTMLH = { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex, nofollow', 'referrer-policy': 'no-referrer', 'x-frame-options': 'DENY' };
async function adminPage(req, env, url) {
  const db = env.DB; await init(db); await init3(db);
  const ip = await ipOf(req, db);
  if (await limited(db, ip, 'admin', 10, 900e3)) return new Response('Slow down. Try again in 15 minutes.', { status: 429, headers: HTMLH });
  const k = url.searchParams.get('key') || '';
  if (!(await keyOk(k, env)) && !(await admCookieOk(req, db))) { if (!k) return admGo('/admin'); await hit(db, ip, 'admin'); return new Response('<!doctype html><meta name="robots" content="noindex"><title>Not allowed</title><p style="font:16px system-ui;padding:24px">Not allowed.</p>', { status: 403, headers: HTMLH }); }
  if (url.pathname === '/admin/hide-avatar') {
    const no = parseInt(url.searchParams.get('no') || '0', 10);
    if (no > 0) await db.prepare("UPDATE fans SET avatar='snake' WHERE id=?").bind(no).run();
    return new Response(null, { status: 303, headers: { location: '/admin?key=' + encodeURIComponent(k) + '#avatars' } });
  }
  if (url.pathname === '/admin/signups.csv') {
    const rows = (await db.prepare('SELECT * FROM signups ORDER BY id ASC').all()).results;
    const head = ['name', 'phone', 'email', 'instagram_or_tiktok', 'birthday_month', 'city', 'sms_opt_in', 'email_opt_in', 'sms_consent_text', 'signed_up_utc', 'signed_up_et', 'source'];
    const lines = [head.join(',')].concat(rows.map(r => [r.name, r.phone ? { f: '=HYPERLINK("tel:' + String(r.phone).replace(/[^+\d]/g, '') + '","' + prettyPhone(r.phone).replace(/"/g, '') + '")' } : '', r.email ? { f: '=HYPERLINK("mailto:' + String(r.email).replace(/["\s]/g, '') + '","' + String(r.email).replace(/"/g, '') + '")' } : '', r.social ? { f: '=HYPERLINK("' + socialUrl(r.social, r.social_kind) + '","' + (r.social_kind === 'tiktok' ? 'TikTok @' : '@') + r.social + '")' } : '', r.bmonth, r.city, r.sms ? 'yes' : 'no', r.emailok ? 'yes' : 'no', r.sms ? r.sms_text : '', r.created_at, day(new Date(r.created_at)) + ' ' + etFmt.format(new Date(r.created_at)), r.src].map(csvCell).join(',')));
    return new Response('\ufeff' + lines.join('\r\n'), { headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': 'attachment; filename="nudy-world-signups-' + day() + '.csv"', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
  }
  if (url.pathname === '/admin/visits.csv') {
    const rows = (await db.prepare('SELECT * FROM visits ORDER BY id DESC LIMIT 20000').all()).results;
    const lines = ['date_et,time_et,route,referrer,device,city,region,country'].concat(rows.map(r => [r.et_day, r.et_time, r.route, r.ref, r.device, r.city, r.region, r.country].map(csvCell).join(',')));
    return new Response('\ufeff' + lines.join('\r\n'), { headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': 'attachment; filename="nudy-world-visits-' + day() + '.csv"', 'cache-control': 'no-store' } });
  }
  const su = (await db.prepare('SELECT * FROM signups ORDER BY id DESC LIMIT 1000').all()).results;
  const nSu = (await db.prepare('SELECT COUNT(*) n, SUM(sms) s, SUM(emailok) e FROM signups').first()) || {};
  const perDay = (await db.prepare('SELECT et_day d, COUNT(*) n, SUM(device IN (\'iPhone\',\'Android\',\'iPad\',\'Android tablet\')) m FROM visits GROUP BY et_day ORDER BY et_day DESC LIMIT 60').all()).results;
  const vis = (await db.prepare('SELECT * FROM visits ORDER BY id DESC LIMIT 300').all()).results;
  const nVis = (await db.prepare('SELECT COUNT(*) n FROM visits').first()).n;
  const topRef = (await db.prepare("SELECT COALESCE(NULLIF(ref,''),'(direct / QR / typed)') r, COUNT(*) n FROM visits GROUP BY r ORDER BY n DESC LIMIT 10").all()).results;
  const topCity = (await db.prepare("SELECT COALESCE(NULLIF(city,''),'?') || ', ' || COALESCE(NULLIF(region,''),'?') c, COUNT(*) n FROM visits GROUP BY c ORDER BY n DESC LIMIT 10").all()).results;
  const kq = encodeURIComponent(k);
  const T = (cols, rows) => '<div class="tw"><table><thead><tr>' + cols.map(c => '<th>' + c + '</th>').join('') + '</tr></thead><tbody>' + (rows.length ? rows.join('') : '<tr><td colspan="' + cols.length + '" class="mt">Nothing yet.</td></tr>') + '</tbody></table></div>';
  const avs = (await db.prepare("SELECT id, handle, avatar FROM fans WHERE avatar LIKE 'data:image/%' ORDER BY id DESC LIMIT 200").all()).results;
  const page = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="color-scheme" content="dark only"><title>Nudy World · Admin</title>
<style>:root{color-scheme:dark only}body{margin:0;background:#050605;color:#eaffe0;font:15px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}main{max-width:1100px;margin:0 auto;padding:20px 14px 60px}h1{font:900 26px/1.1 Impact,Anton,sans-serif;letter-spacing:1px;color:#39ff14;margin:0 0 4px}h2{font:800 19px system-ui;margin:28px 0 8px;color:#b6ff8a}.k{color:#9bb39b;font-size:13px}.cards{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0}.c{background:#0d160d;border:1px solid #1f3a1f;border-radius:14px;padding:12px 16px;min-width:130px}.c b{display:block;font:900 28px Impact,sans-serif;color:#39ff14}a.btn{display:inline-block;background:#39ff14;color:#041004;font-weight:800;padding:10px 16px;border-radius:999px;text-decoration:none;margin:4px 6px 4px 0}.tw{overflow-x:auto;border:1px solid #1f3a1f;border-radius:12px}table{border-collapse:collapse;width:100%;font-size:13.5px}th,td{padding:8px 10px;border-bottom:1px solid #142614;text-align:left;white-space:nowrap}th{background:#0d160d;color:#b6ff8a;position:sticky;top:0}td.mt{color:#7d927d}td a{color:#7cff3a}.two{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px}</style></head><body><main>
<h1>NUDY WORLD · ADMIN</h1><p class="k">${k ? "Private. Don't share this link: the key is in it." : 'Private. You are signed in as admin.'} Times are Eastern. No IP addresses are stored.</p><p class="k"><a style="color:#7cff3a" href="/stats">Stats</a> · <a style="color:#7cff3a" href="/admin-logout">Log out</a></p>
<div class="cards"><div class="c"><b>${nSu.n || 0}</b>sign-ups</div><div class="c"><b>${nSu.s || 0}</b>text opt-ins</div><div class="c"><b>${nSu.e || 0}</b>email opt-ins</div><div class="c"><b>${nVis}</b>site opens</div><div class="c"><b>${(perDay[0] && perDay[0].d === day()) ? perDay[0].n : 0}</b>opens today</div></div>
<h2>Sign-ups</h2><p><a class="btn" href="/admin/signups.csv?key=${kq}">Download CSV (for Google Sheets)</a><span class="k">Only text people who ticked "Text me". The CSV keeps the exact consent words they agreed to.</span></p>
${T(['#', 'When (ET)', 'Name', 'Phone', 'Email', 'IG / TikTok', 'Text OK', 'Email OK', 'Bday month', 'City'], su.map(r => '<tr><td>' + r.id + '</td><td>' + hesc(day(new Date(r.created_at)) + ' ' + etFmt.format(new Date(r.created_at))) + '</td><td>' + hesc(r.name) + '</td><td><a href="tel:' + hesc(r.phone) + '">' + hesc(r.phone) + '</a></td><td><a href="mailto:' + hesc(r.email) + '">' + hesc(r.email) + '</a></td><td>' + (r.social ? '<a target="_blank" rel="noopener" href="' + hesc(socialUrl(r.social, r.social_kind)) + '">' + (r.social_kind === 'tiktok' ? 'TikTok ' : 'IG ') + '@' + hesc(r.social) + '</a>' : '—') + '</td><td>' + (r.sms ? '✅' : '—') + '</td><td>' + (r.emailok ? '✅' : '—') + '</td><td>' + hesc(r.bmonth) + '</td><td>' + hesc(r.city) + '</td></tr>'))}
<h2 id="avatars">Fan photo avatars</h2><p class="k">Photos fans uploaded as their avatar. Hide one and that fan goes back to the green snake.</p>${(avs.length ? T(['#', 'Fan', 'Photo', ''], avs.map(r => '<tr><td>' + r.id + '</td><td>@' + hesc(r.handle) + '</td><td><img src="' + hesc(r.avatar) + '" width="48" height="48" style="border-radius:50%" alt=""></td><td><a class="btn" href="/admin/hide-avatar?key=' + kq + '&no=' + r.id + '">Hide photo</a></td></tr>')) : '<p class="k">None yet.</p>')}
<h2>Visits</h2><p><a class="btn" href="/admin/visits.csv?key=${kq}">Download visits CSV</a></p>
<div class="two">${T(['Day (ET)', 'Opens', 'On phones'], perDay.map(r => '<tr><td>' + hesc(r.d) + '</td><td>' + r.n + '</td><td>' + (r.m || 0) + '</td></tr>'))}${T(['Came from', 'Opens'], topRef.map(r => '<tr><td>' + hesc(r.r) + '</td><td>' + r.n + '</td></tr>'))}${T(['City', 'Opens'], topCity.map(r => '<tr><td>' + hesc(r.c) + '</td><td>' + r.n + '</td></tr>'))}</div>
<h2>Latest opens</h2>${T(['Day', 'Time (ET)', 'Page', 'Came from', 'Device', 'City', 'Region', 'Country'], vis.map(r => '<tr><td>' + hesc(r.et_day) + '</td><td>' + hesc(r.et_time) + '</td><td>' + hesc(r.route) + '</td><td>' + hesc(r.ref) + '</td><td>' + hesc(r.device) + '</td><td>' + hesc(r.city) + '</td><td>' + hesc(r.region) + '</td><td>' + hesc(r.country) + '</td></tr>'))}
</main></body></html>`;
  return new Response(page, { headers: HTMLH });
}
async function api3(req, env, url, p) {
  const db = env.DB; await init(db); await init3(db);
  if (p === '/api/v' && req.method === 'POST') {
    let b = {}; try { b = await body(req); } catch (_) {}
    const cf = req.cf || {}, now = new Date();
    let ref = clean(b.ref, 200); try { if (ref) { const u = new URL(ref); ref = u.hostname.replace(/^www\./, '') === url.hostname ? '' : u.hostname.replace(/^www\./, '') + (u.pathname.length > 1 ? u.pathname.slice(0, 60) : ''); } } catch (_) { ref = ref.slice(0, 80); }
    const route = clean(b.r, 80) || '/';
    await db.prepare('INSERT INTO visits(at,et_day,et_time,route,ref,device,city,region,country) VALUES(?,?,?,?,?,?,?,?,?)').bind(now.toISOString(), day(now), etFmt.format(now), route, ref, device(req.headers.get('user-agent')), clean(cf.city, 60), clean(cf.region, 60), clean(cf.country, 8)).run();
    return J({ ok: true });
  }
  if (p === '/api/signup' && req.method === 'POST') {
    const ip = await ipOf(req, db);
    if (await limited(db, ip, 'signup', 8, 3600e3) || await limited(db, ip, 'signup', 25, 864e5)) return J({ ok: false, error: 'Too many sign-ups from this connection right now. Try again in a little while.' }, 429);
    const b = await body(req);
    if (b.website || b.company) return J({ ok: true, dup: false }); // honeypot: pretend it worked
    const name = clean(b.name, 60), phone = suPhone(b.phone), email = suEmail(b.email);
    const so = suSocial(b.social), sk = so.kind || (b.social_kind === 'tiktok' ? 'tiktok' : 'ig');
    const bm = MONTHS.includes(b.bmonth) ? b.bmonth : '', city = clean(b.city, 60), sms = b.sms === true ? 1 : 0, emailok = b.emailok === true ? 1 : 0;
    if (name.length < 2) return J({ ok: false, field: 'name', error: 'Put your name in.' }, 400);
    if (!phone) return J({ ok: false, field: 'phone', error: 'That phone number doesn\u2019t look right. Use 10 digits, like 404 555 0123.' }, 400);
    if (!email) return J({ ok: false, field: 'email', error: 'That email doesn\u2019t look right.' }, 400);
    await hit(db, ip, 'signup');
    const dupe = await db.prepare('SELECT id, sms, emailok FROM signups WHERE phone=? OR email=?').bind(phone, email).first();
    if (dupe) { if ((sms && !dupe.sms) || (emailok && !dupe.emailok)) await db.prepare('UPDATE signups SET sms=MAX(sms,?), emailok=MAX(emailok,?), sms_text=CASE WHEN ?=1 THEN ? ELSE sms_text END WHERE id=?').bind(sms, emailok, sms, SMS_TEXT, dupe.id).run(); return J({ ok: true, dup: true }); }
    await db.prepare('INSERT INTO signups(name,phone,email,bmonth,city,social,social_kind,sms,emailok,sms_text,created_at,src) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)').bind(name, phone, email, bm, city, so.h, so.h ? sk : '', sms, emailok, sms ? SMS_TEXT : '', new Date().toISOString(), clean(b.src, 40) || 'site').run();
    return J({ ok: true, dup: false });
  }
  return null;
}

// ---- bp5f perf/safety: per-isolate burst limiter (memory only, nothing stored) + edge cache for public reads ----
const RL = new Map();
function burst(req, kind, max) { const k = kind + '|' + (req.headers.get('cf-connecting-ip') || 'x'), now = Date.now(); let e = RL.get(k); if (!e || now - e.t > 60000) { e = { t: now, n: 0 }; RL.set(k, e); } if (RL.size > 20000) RL.clear(); return ++e.n > max; }
const MEMO = new Map(), FLY = new Map();
async function cachedGet(req, ctx, ttl, fn) {
  const mk = new URL(req.url).pathname + new URL(req.url).search, now = Date.now(), m = MEMO.get(mk);
  if (m && now - m.t < ttl * 1000) return new Response(m.txt, { status: 200, headers: { 'content-type': 'application/json', 'cache-control': 'public, max-age=' + ttl, 'x-memo': 'hit' } });
  if (FLY.has(mk)) { const txt = await FLY.get(mk); if (txt) return new Response(txt, { status: 200, headers: { 'content-type': 'application/json', 'cache-control': 'public, max-age=' + ttl, 'x-memo': 'shared' } }); }
  let done; FLY.set(mk, new Promise(r => { done = r; }));
  try { const r = await cachedGet2(req, ctx, ttl, fn); let txt = null; if (r && r.status === 200 && /max-age=/.test(r.headers.get('cache-control') || '')) { txt = await r.clone().text(); MEMO.set(mk, { t: Date.now(), txt }); if (MEMO.size > 500) MEMO.clear(); } done(txt); return r; }
  catch (e) { done(null); throw e; } finally { FLY.delete(mk); }
}
async function cachedGet2(req, ctx, ttl, fn) {
  let c = null; try { c = caches.default; } catch (_) {}
  const key = new Request(new URL(req.url).toString(), { method: 'GET' });
  if (c) { try { const hit = await c.match(key); if (hit) return hit; } catch (_) {} }
  const r = await fn(); if (!r || r.status !== 200) return r;
  const txt = await r.text(); const h = new Headers(r.headers); const good = /^\{"ok":true/.test(txt); h.set('cache-control', good ? 'public, max-age=' + ttl : 'no-store'); const out = new Response(txt, { status: 200, headers: h }); if (!good) return out;
  if (c && ctx) { try { ctx.waitUntil(c.put(key, out.clone())); } catch (_) {} }
  return out;
}
const busy = e => /overloaded|too many|timeout|timed out|network connection lost|reset|D1_ERROR|storage/i.test(String(e && e.message || e));
const BUSY = () => new Response(JSON.stringify({ ok: false, error: 'Lots of fans in here right now. Try again in a few seconds.' }), { status: 503, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', 'retry-after': '3' } });
export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url), p = url.pathname;
    if (p === '/admin' || p === '/admin/' || p === '/admin/signups.csv' || p === '/admin/visits.csv' || p === '/admin/hide-avatar') { try { return await adminPage(req, env, url); } catch (e) { return new Response('Admin page error: ' + String(e && e.message || e).slice(0, 120), { status: 500, headers: HTMLH }); } }
    if (p === '/api/v' || p === '/api/signup') { try { const r = await api3(req, env, url, p); if (r) return r; } catch (e) { return J({ ok: false, error: /too big|bad|JSON/.test(String(e && e.message)) ? 'bad request' : 'Something broke on our side. Try again.' }, /too big|bad|JSON/.test(String(e && e.message)) ? 400 : 500); } }
    if (p === '/api/lb') return lbApi(req, env, ctx, url); // f821 arcade leaderboard
    if (p === '/admin-password') { try { return await adminPassword(req, env, url); } catch (e) { return new Response('Change password error: ' + String(e && e.message || e).slice(0, 120), { status: 500, headers: HTMLH }); } }
    if (p === '/admin-login' || p === '/admin-logout') { try { return await adminLogin(req, env, url); } catch (e) { return new Response('Admin sign-in error: ' + String(e && e.message || e).slice(0, 120), { status: 500, headers: HTMLH }); } }
    if (p === '/stats') { try { return await statsPage(req, env, url); } catch (e) { return new Response('Stats page error: ' + String(e && e.message || e).slice(0, 120), { status: 500, headers: HTMLH }); } }
    if (p === '/admin-hide-me' || p === '/admin-show-me') { try { return await adminHideToggle(req, env, url, p); } catch (e) { return new Response('Hide-me error: ' + String(e && e.message || e).slice(0, 120), { status: 500, headers: HTMLH }); } }
    if (p === '/api/ev' && req.method === 'POST') { try { return await evApi(req, env, url); } catch (e) { return J({ ok: false }, 200); } }
    if (!p.startsWith('/api/')) { const a = await env.ASSETS.fetch(req); if (a.status !== 404 || (req.method !== 'GET' && req.method !== 'HEAD')) return a; return env.ASSETS.fetch(new Request(new URL('/', url), { method: req.method, headers: req.headers })); } // tab-site.json not_found_handling is now "none" so real browser visits to /stats, /admin and /admin-login reach this Worker (Cloudflare's SPA mode served index.html to them before the Worker ran); this line keeps the old single-page fallback for every other unknown path
    if ((p === '/api/yt' || p === '/api/am') && burst(req, 'search', 40)) return new Response(JSON.stringify({ ok: false, error: 'Search is busy. Try again in a minute.' }), { status: 429, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', 'retry-after': '30' } });
    if (p === '/api/yt' || p === '/api/am') return cachedGet(req, ctx, 600, () => searchApi(req, url, p));
    return fanApi(req, env, ctx, url, p);
  }
};
async function searchApi(req, url, p) {
    if (p === '/api/yt') { const q = String(url.searchParams.get('q') || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 120); if (!q) return YJ({ ok: false }); try { const items = await ytSearch(q); return YJ({ ok: items.length > 0, items }); } catch (e) { return YJ({ ok: false, error: 'search unavailable' }); } }
    if (p === '/api/am') { const q = String(url.searchParams.get('q') || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 120); if (!q) return YJ({ ok: false }); let why = '';
      try { const r = await fetch('https://itunes.apple.com/search?media=music&entity=song&limit=15&country=us&term=' + encodeURIComponent(q), { headers: { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36' } }); if (r.ok) { const d = JSON.parse(await r.text()); const items = (d.results || []).map(x => ({ title: x.trackName, artist: x.artistName, art: x.artworkUrl100, url: x.trackViewUrl })).filter(x => x.url); if (items.length) return YJ({ ok: true, items }); } else why = 'itunes ' + r.status; } catch (e) { why = 'itunes err'; }
      try { const items = await ampSearch(q); if (items.length) return YJ({ ok: true, items }); why += ' amp empty'; } catch (e) { why += ' amp ' + String(e && e.message || e).slice(0, 60); }
      return YJ({ ok: false, error: 'search unavailable', why }); }
}
async function fanApi(req, env, ctx, url, p) {
    const db = env.DB;
    const post = req.method === 'POST';
    if (post && burst(req, 'fan', 300) && !(req.headers.get('x-admin-key') && await isAdmin(req, env))) return new Response(JSON.stringify({ ok: false, error: 'Slow down a little. Try again in a minute.' }), { status: 429, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', 'retry-after': '30' } });
    if (!post && (p === '/api/fans' || p === '/api/fans/top')) { try { return await cachedGet(req, ctx, p === '/api/fans' ? 10 : 15, () => fanApi2(req, env, url, p, db, post)); } catch (e) { return busy(e) ? BUSY() : J({ ok: false, error: 'Something broke on our side. Try again.' }, 500); } }
    return fanApi2(req, env, url, p, db, post);
}
async function fanApi2(req, env, url, p, db, post) {
    try {
      await init(db);
      if (p === '/api/fans' && req.method === 'GET') {
        const y = yday();
        const [a, s2, c2] = await db.batch([db.prepare('SELECT * FROM fans ORDER BY id DESC LIMIT 30'), db.prepare('SELECT * FROM fans WHERE last_checkin>=? AND streak>0 ORDER BY streak DESC, best_streak DESC, id ASC LIMIT 30').bind(y), db.prepare('SELECT COUNT(*) n FROM fans')]);
        const newest = a.results.map(card), streaks = s2.results.map(card), count = c2.results[0].n;
        return J({ ok: true, count, newest, streaks });
      }
      if (p === '/api/fans/top' && req.method === 'GET') {
        const g = (url.searchParams.get('game') || '').toLowerCase(); if (!/^[a-z0-9_]{1,20}$/.test(g)) return J({ ok: false, error: 'bad game' }, 400);
        const r = (await db.prepare("SELECT *, CAST(json_extract(scores, '$.' || ?) AS INTEGER) s FROM fans WHERE s>0 ORDER BY s DESC, id ASC LIMIT 20").bind(g).all()).results;
        return J({ ok: true, game: g, top: r.map(f => ({ ...card(f), score: f.s })) });
      }
      let m = p.match(/^\/api\/fan\/p\/([a-z0-9_.]{1,20})$/);
      if (m && req.method === 'GET') { const f = await db.prepare('SELECT * FROM fans WHERE handle=?').bind(m[1].toLowerCase()).first(); return f ? J({ ok: true, fan: pub(f) }) : J({ ok: false, error: 'No fan with that @handle.' }, 404); }
      if (p === '/api/fan/handle' && req.method === 'GET') {
        const h = normHandle(url.searchParams.get('h') || ''); const why = handleProblem(h);
        if (why) return J({ ok: true, free: false, handle: h, why });
        const f = await db.prepare('SELECT id FROM fans WHERE handle=?').bind(h).first(); return J({ ok: true, free: !f, handle: h, why: f ? '@' + h + ' is already taken. Try adding a number or _.' : '' });
      }
      if (p === '/api/fan/me' && req.method === 'GET') { const f = await me(req, db); return f ? J({ ok: true, fan: mine(f) }) : J({ ok: false, error: 'not signed in' }, 401); }
      if (!post) return J({ ok: false, error: 'not found' }, 404);
      const b = await body(req);
      if (p === '/api/fan/join') {
        const ip = await ipOf(req, db), tst = await tester(req, env, b.handle);
        if (!tst && await (async () => { const q = await db.prepare("SELECT COALESCE(SUM(at>?),0) h, COUNT(*) d FROM hits WHERE ip=? AND kind='join' AND at>?").bind(Date.now() - 3600e3, ip, Date.now() - 864e5).first(); return q && (q.h >= 30 || q.d >= 100); })()) return J({ ok: false, error: 'Lots of sign-ups from this connection in the last hour. Give it a little while and try again.' }, 429);
        if (b.website) return J({ ok: false, error: 'bad request' }, 400); // honeypot
        const r = validate(b, true); if (r.e) return J({ ok: false, error: r.e }, 400);
        const v = r.v;
        const pe = pwProblem(b.password); if (pe) return J({ ok: false, error: pe }, 400);
        const key = rid(24), t = new Date().toISOString(), ph = await pwHash(String(b.password)), kh = await sha(key);
        const stmts = [db.prepare('INSERT INTO fans(handle,name,ig,avatar,track,city,code_hash,created_at,last_checkin,streak,best_streak,checkins,email,phone,fb,tiktok,pw_hash,pw_at,bio,phone10) VALUES(?,?,?,?,?,?,NULL,?,?,1,1,1,?,?,?,?,?,?,?,?)').bind(v.handle, v.name, v.ig, v.avatar, v.track, v.city, t, day(), v.email || null, v.phone || null, v.fb, v.tiktok, ph, t, v.bio || null, p10(v.phone)),
          db.prepare('INSERT INTO fan_keys SELECT ?, id, ? FROM fans WHERE handle=?').bind(kh, t, v.handle), db.prepare('SELECT * FROM fans WHERE handle=?').bind(v.handle)];
        if (!tst) stmts.push(db.prepare('INSERT INTO hits VALUES(?,?,?)').bind(ip, 'join', Date.now()));
        let res; try { res = await db.batch(stmts); }
        catch (e) { if (/UNIQUE/i.test(String(e && e.message))) return J({ ok: false, error: '@' + v.handle + ' is already taken. Try adding a number or _.' }, 409); throw e; }
        if (Math.random() < 0.05) { try { await db.prepare('DELETE FROM hits WHERE at<?').bind(Date.now() - 2 * 864e5).run(); } catch (_) {} }
        return J({ ok: true, key, fan: mine(res[2].results[0]) });
      }
      if (p === '/api/fan/recover') {
        const ip = await ipOf(req, db);
        if (!(await tester(req, env, b.handle)) && await limited(db, ip, 'recover', 6, 3600e3)) return J({ ok: false, error: 'Too many tries. Wait an hour and try again.' }, 429);
        await hit(db, ip, 'recover');
        const h = normHandle(b.handle), em = normEmail(b.email), ph = normPhone(b.phone).replace(/\D/g, '');
        if (!h || (!em && ph.length < 10)) return J({ ok: false, error: 'Type your @handle plus the email or phone you joined with.' }, 400);
        const f = await db.prepare('SELECT * FROM fans WHERE handle=?').bind(h).first();
        const okEm = f && em && f.email && f.email === em, okPh = f && ph.length >= 10 && f.phone && f.phone.replace(/\D/g, '').slice(-10) === ph.slice(-10);
        if (!f || !(okEm || okPh)) return J({ ok: false, error: f && !f.email && !f.phone ? 'That profile has no email or phone saved, so it can\u2019t be reset here. Make a new profile and pick a password.' : 'That @handle and email or phone do not match. Check them and try again.' }, 401);
        const pe = pwProblem(b.password); if (pe) return J({ ok: false, error: pe }, 400);
        const key = rid(24), t = new Date().toISOString();
        await db.batch([db.prepare('UPDATE fans SET pw_hash=?, pw_at=?, code_hash=NULL WHERE id=?').bind(await pwHash(String(b.password)), t, f.id), db.prepare('INSERT INTO fan_keys VALUES(?,?,?)').bind(await sha(key), f.id, t)]);
        return J({ ok: true, key, fan: mine(await db.prepare('SELECT * FROM fans WHERE id=?').bind(f.id).first()) });
      }
      if (p === '/api/fan/login') {
        const ip = await ipOf(req, db), tst = await tester(req, env, b.id);
        if (!tst && await limited(db, ip, 'login', 10, 900e3)) return J({ ok: false, error: 'Too many tries. Wait 15 minutes.' }, 429);
        if (!tst) await hit(db, ip, 'login');
        if (b.code != null && b.password == null) return J({ ok: false, error: 'Log in with your password. No password yet? Tap "Forgot password?" below and reset it with your @handle and the email or phone you joined with.' }, 400);
        const id = strip(b.id).slice(0, 120), pw = String(b.password == null ? '' : b.password);
        if (!id || !pw) return J({ ok: false, error: 'Type your @handle, email or phone, plus your password.' }, 400);
        let rows = [];
        if (/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(id)) rows = (await db.prepare('SELECT * FROM fans WHERE email=? AND pw_hash IS NOT NULL LIMIT 5').bind(normEmail(id)).all()).results;
        else if (id.replace(/\D/g, '').length >= 10 && !/[a-z]/i.test(id)) { rows = (await db.prepare('SELECT * FROM fans WHERE phone10=? AND pw_hash IS NOT NULL LIMIT 5').bind(p10(id)).all()).results; }
        else { const r = await db.prepare('SELECT * FROM fans WHERE handle=?').bind(normHandle(id)).first(); if (r) rows = [r]; }
        if (rows.length === 1 && !rows[0].pw_hash) return J({ ok: false, error: 'That profile needs a password. Tap "Forgot password?" below and reset it with your @handle and the email or phone you joined with.' }, 401);
        let f = null; for (const r of rows) { if (r.pw_hash && await pwOk(pw, r.pw_hash)) { f = r; break; } }
        if (!f) return J({ ok: false, error: 'That login and password do not match. Check them and try again.' }, 401);
        const key = rid(24); await db.prepare('INSERT INTO fan_keys VALUES(?,?,?)').bind(await sha(key), f.id, new Date().toISOString()).run();
        return J({ ok: true, key, fan: mine(f) });
      }
      if (p === '/api/admin/delete' || p === '/api/admin/fans' || p === '/api/admin/reset-numbers' || p === '/api/admin/reseq') {
        const ip = await ipOf(req, db);
        if (await limited(db, ip, 'admin', 10, 900e3)) return J({ ok: false, error: 'slow down' }, 429);
        if (!(await isAdmin(req, env))) { await hit(db, ip, 'admin'); return J({ ok: false, error: 'not allowed' }, 403); }
        if (p === '/api/admin/reset-numbers') { const n = (await db.prepare('SELECT COUNT(*) n FROM fans').first()).n; if (n) return J({ ok: false, error: 'only when there are no fans' }, 409); await db.prepare("DELETE FROM sqlite_sequence WHERE name='fans'").run(); return J({ ok: true, reset: true }); }
        if (p === '/api/admin/reseq') { const m = (await db.prepare('SELECT COALESCE(MAX(id),0) m FROM fans').first()).m; await db.prepare("UPDATE sqlite_sequence SET seq=? WHERE name='fans'").bind(m).run(); return J({ ok: true, seq: m }); }
        if (p === '/api/admin/fans') { const r = (await db.prepare('SELECT * FROM fans ORDER BY id DESC LIMIT 500').all()).results; return J({ ok: true, fans: r.map(mine) }); }
        const h = String(b.handle || '').toLowerCase().replace(/^@/, '');
        const f = await db.prepare('SELECT id FROM fans WHERE handle=?').bind(h).first(); if (!f) return J({ ok: false, error: 'no such fan' }, 404);
        await db.batch([db.prepare('DELETE FROM fan_keys WHERE fan_id=?').bind(f.id), db.prepare('DELETE FROM fans WHERE id=?').bind(f.id)]);
        return J({ ok: true, deleted: h });
      }
      const f = await me(req, db); if (!f) return J({ ok: false, error: 'Sign in first.' }, 401);
      if (p === '/api/fan/password') {
        const ip = await ipOf(req, db);
        if (await limited(db, ip, 'pw', 10, 900e3)) return J({ ok: false, error: 'Too many tries. Wait 15 minutes.' }, 429);
        await hit(db, ip, 'pw');
        if (f.pw_hash && !(await pwOk(String(b.old == null ? '' : b.old), f.pw_hash))) return J({ ok: false, error: 'Your current password is not right.' }, 401);
        const pe = pwProblem(b.password); if (pe) return J({ ok: false, error: pe }, 400);
        await db.prepare('UPDATE fans SET pw_hash=?, pw_at=?, code_hash=NULL WHERE id=?').bind(await pwHash(String(b.password)), new Date().toISOString(), f.id).run();
        return J({ ok: true, fan: mine(await db.prepare('SELECT * FROM fans WHERE id=?').bind(f.id).first()) });
      }
      if (p === '/api/fan/checkin') {
        const today = day();
        if (f.last_checkin === today) return J({ ok: true, already: true, fan: pub(f) });
        const streak = f.last_checkin === yday() ? f.streak + 1 : 1;
        await db.prepare('UPDATE fans SET last_checkin=?, streak=?, best_streak=MAX(best_streak,?), checkins=checkins+1 WHERE id=?').bind(today, streak, streak, f.id).run();
        return J({ ok: true, fan: pub(await db.prepare('SELECT * FROM fans WHERE id=?').bind(f.id).first()) });
      }
      if (p === '/api/fan/scores') {
        let sc = {}; try { sc = JSON.parse(f.scores || '{}'); } catch (_) {}
        const inS = b.scores && typeof b.scores === 'object' ? b.scores : {};
        let n = 0; for (const [k, v] of Object.entries(inS)) { if (++n > 40) break; if (!/^[a-z0-9_]{1,20}$/.test(k)) continue; const x = Math.floor(+v); if (!(x > 0 && x < 1e7)) continue; if (!(sc[k] >= x)) sc[k] = x; }
        if (Object.keys(sc).length > 40) sc = Object.fromEntries(Object.entries(sc).slice(0, 40));
        const plays = Math.max(f.plays || 0, Math.min(100000, Math.floor(+b.plays || 0)));
        const u = await db.prepare('UPDATE fans SET scores=?, plays=? WHERE id=? RETURNING *').bind(JSON.stringify(sc), plays, f.id).first();
        return J({ ok: true, fan: pub(u || { ...f, scores: JSON.stringify(sc), plays }) });
      }
      if (p === '/api/fan/update') {
        const up = {}; for (const k of ['name', 'avatar', 'track', 'bio', 'city', 'ig', 'tiktok', 'fb']) if (b[k] !== undefined) up[k] = b[k];
        const r = validate({ ...mine(f), ...up, handle: f.handle }); if (r.e) return J({ ok: false, error: r.e }, 400);
        const v = r.v; await db.prepare('UPDATE fans SET name=?, ig=?, avatar=?, track=?, city=?, fb=?, tiktok=?, bio=? WHERE id=?').bind(v.name, v.ig, v.avatar, v.track, v.city, v.fb, v.tiktok, v.bio || null, f.id).run();
        return J({ ok: true, fan: mine(await db.prepare('SELECT * FROM fans WHERE id=?').bind(f.id).first()) });
      }
      if (p === '/api/fan/logout') { const k = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '').trim(); await db.prepare('DELETE FROM fan_keys WHERE key_hash=?').bind(await sha(k)).run(); return J({ ok: true }); }
      if (p === '/api/fan/delete') {
        await db.batch([db.prepare('DELETE FROM fan_keys WHERE fan_id=?').bind(f.id), db.prepare('DELETE FROM fans WHERE id=?').bind(f.id)]);
        return J({ ok: true, deleted: true });
      }
      return J({ ok: false, error: 'not found' }, 404);
    } catch (e) {
      if (busy(e)) return BUSY();
      return J({ ok: false, error: /too big|bad|JSON/.test(String(e && e.message)) ? 'bad request' : 'Something broke on our side. Try again.' }, /too big|bad|JSON/.test(String(e && e.message)) ? 400 : 500);
    }
}

/* f821 LEADERBOARD (Ki 2:58 AM Oct 20 2026: "Leaderboard for arcade"). One shared top 10 per arcade game, open to everyone (no sign-in).
   Stored per row: game, tag (2-12 chars A-Z 0-9 space), score, time. Rate limit: a short hash of the IP kept for 2 minutes only. Same D1 (binding DB). */
const LB_GAMES = { earun: 2e6, lick: 2e6, snake: 2e5, runner: 2e6, whack: 2e5, gumbo: 2e6, guess: 1e5, bar: 1e5, chase: 2e6, hop: 2e6, flap: 1e5, ev4l: 2e6, booth: 2e6, sseeds: 2e6, eightball: 2e6, pool: 2e5, jdmcd: 2e6, nland: 2e6, sstack: 2e5, aorbit: 2e6, rshoot: 2e6, sslide: 2e6, pdive: 2e6, jdm: 2e5 };
const LB_SUB = ['NIGG', 'NIGGA', 'FAGGOT', 'FAGOT', 'FUCK', 'CUNT', 'TRANNY', 'WETBACK', 'RAPIST', 'PEDO', 'PORN', 'WHORE', 'PUSSY', 'RETARD', 'HITLER', 'NAZI', 'MOLEST', 'PENIS', 'VAGINA', 'JIZZ', 'SLUT', 'KKK'];
const LB_WORD = ['NIGA', 'NIGR', 'NIGS', 'FAG', 'FAGS', 'DYKE', 'KIKE', 'SPIC', 'CHINK', 'GOOK', 'COON', 'RAPE', 'CUM', 'SEX', 'DICK', 'COCK', 'ANAL', 'ANUS', 'TITS', 'TWAT', 'FUK', 'FCK', 'FUC', 'FUQ'];
let lbReady = false;
async function lbInit(db) { if (lbReady) return; await db.batch([db.prepare('CREATE TABLE IF NOT EXISTS lb(id INTEGER PRIMARY KEY AUTOINCREMENT, game TEXT NOT NULL, name TEXT NOT NULL, score INTEGER NOT NULL, at TEXT NOT NULL)'), db.prepare('CREATE INDEX IF NOT EXISTS lb_g ON lb(game, score DESC, id ASC)'), db.prepare('CREATE TABLE IF NOT EXISTS lbrl(k TEXT PRIMARY KEY, n INTEGER NOT NULL, w INTEGER NOT NULL)')]); lbReady = true; }
function lbName(s) { return String(s == null ? '' : s).toUpperCase().replace(/\s+/g, ' ').trim(); }
function lbNameProblem(n) {
  if (n.length < 2 || n.length > 12) return 'Tag has to be 2 to 12 letters.';
  if (!/^[A-Z0-9 ]+$/.test(n)) return 'Letters, numbers and spaces only.';
  const leet = s => s.replace(/0/g, 'O').replace(/1/g, 'I').replace(/3/g, 'E').replace(/4/g, 'A').replace(/5/g, 'S').replace(/7/g, 'T').replace(/8/g, 'B');
  const squash = leet(n.replace(/ /g, '')), words = n.split(' ').map(leet);
  for (const b of LB_SUB) if (squash.indexOf(b) >= 0 || n.replace(/ /g, '').indexOf(b) >= 0) return 'Pick a different tag.';
  for (const b of LB_WORD) if (words.indexOf(b) >= 0 || squash === b) return 'Pick a different tag.';
  return '';
}
const LBH = { 'content-type': 'application/json', 'x-content-type-options': 'nosniff' };
async function lbTop(db, g) { return ((await db.prepare('SELECT name, score, at FROM lb WHERE game=? ORDER BY score DESC, id ASC LIMIT 10').bind(g).all()).results || []).map(r => ({ name: r.name, score: r.score, at: r.at })); }
async function lbApi(req, env, ctx, url) {
  const db = env.DB;
  try {
    await lbInit(db);
    if (req.method === 'GET') {
      const g = String(url.searchParams.get('game') || '').toLowerCase();
      if (g === 'all') {
        const rows = (await db.prepare('SELECT game, name, score, at FROM lb ORDER BY game, score DESC, id ASC').all()).results || [];
        const out = {}; for (const r of rows) { if (!LB_GAMES[r.game]) continue; const a = out[r.game] || (out[r.game] = []); if (a.length < 10) a.push({ name: r.name, score: r.score, at: r.at }); }
        return new Response(JSON.stringify({ ok: true, boards: out }), { headers: { ...LBH, 'cache-control': 'public, max-age=10' } });
      }
      if (!LB_GAMES[g]) return J({ ok: false, error: 'unknown game' }, 400);
      return new Response(JSON.stringify({ ok: true, game: g, top: await lbTop(db, g) }), { headers: { ...LBH, 'cache-control': 'public, max-age=5' } });
    }
    if (req.method !== 'POST') return J({ ok: false, error: 'method' }, 405);
    const len = +(req.headers.get('content-length') || 0); if (len > 2000) return J({ ok: false, error: 'bad request' }, 400);
    let b; try { b = JSON.parse((await req.text()).slice(0, 2000)); } catch (_) { return J({ ok: false, error: 'bad request' }, 400); }
    if (!b || typeof b !== 'object') return J({ ok: false, error: 'bad request' }, 400);
    if (b.admin) {
      if (!(await isAdmin(req, env))) return J({ ok: false, error: 'no' }, 403);
      const g = String(b.game || '').toLowerCase();
      if (b.admin === 'delete' && LB_GAMES[g]) { const r = await db.prepare('DELETE FROM lb WHERE game=? AND name=?').bind(g, lbName(b.name)).run(); return J({ ok: true, deleted: (r.meta && r.meta.changes) || 0 }); }
      if (b.admin === 'clear-all' && b.confirm === 'CLEAR') { const r = await db.prepare('DELETE FROM lb').run(); return J({ ok: true, deleted: (r.meta && r.meta.changes) || 0 }); }
      return J({ ok: false, error: 'bad admin' }, 400);
    }
    const o = req.headers.get('origin'); if (o && o !== url.origin) return J({ ok: false, error: 'no' }, 403);
    const g = String(b.game || '').toLowerCase();
    if (!LB_GAMES[g]) return J({ ok: false, error: 'Unknown game.' }, 400);
    const sc = Number(b.score);
    if (!Number.isInteger(sc) || sc < 1 || sc > LB_GAMES[g]) return J({ ok: false, error: 'That score doesn\u2019t look right.' }, 400);
    const n = lbName(b.name), why = lbNameProblem(n); if (why) return J({ ok: false, error: why }, 400);
    const ip = req.headers.get('cf-connecting-ip') || 'x', mw = Math.floor(Date.now() / 60000);
    const k = (await sha('lb|' + ip + '|' + ADMIN_HASH.slice(0, 16))).slice(0, 20);
    const rl = await db.prepare('INSERT INTO lbrl(k, n, w) VALUES(?, 1, ?) ON CONFLICT(k) DO UPDATE SET n = CASE WHEN w = excluded.w THEN n + 1 ELSE 1 END, w = excluded.w RETURNING n').bind(k, mw).first();
    if (rl && rl.n > 10) return new Response(JSON.stringify({ ok: false, error: 'Slow down. Try again in a minute.' }), { status: 429, headers: { ...LBH, 'cache-control': 'no-store', 'retry-after': '60' } });
    const top = await lbTop(db, g);
    const mine = await db.prepare('SELECT MAX(score) AS s FROM lb WHERE game=? AND name=?').bind(g, n).first(); // one name per game: keep the best
    if (mine && mine.s != null && sc <= mine.s) return J({ ok: true, made: false, top });
    if (top.length >= 10 && sc <= top[9].score) return J({ ok: true, made: false, top });
    const at = new Date().toISOString();
    await db.batch([db.prepare('DELETE FROM lb WHERE game=? AND name=? AND score < ?').bind(g, n, sc), db.prepare('INSERT INTO lb(game, name, score, at) VALUES(?, ?, ?, ?)').bind(g, n, sc, at), db.prepare('DELETE FROM lb WHERE game=? AND name=? AND id NOT IN (SELECT id FROM lb WHERE game=? AND name=? ORDER BY score DESC, id ASC LIMIT 1)').bind(g, n, g, n), db.prepare('DELETE FROM lb WHERE game=? AND id NOT IN (SELECT id FROM lb WHERE game=? ORDER BY score DESC, id ASC LIMIT 10)').bind(g, g), db.prepare('DELETE FROM lbrl WHERE w < ?').bind(mw - 2)]);
    const t2 = await lbTop(db, g); let rank = 0; for (let i = 0; i < t2.length; i++) if (t2[i].name === n && t2[i].score === sc && t2[i].at === at) { rank = i + 1; break; }
    return J({ ok: true, made: rank > 0, rank, top: t2 });
  } catch (e) { return busy(e) ? BUSY() : J({ ok: false, error: 'Something broke on our side. Try again.' }, 500); }
}
/* ---------- private site stats (Ki, Oct 26 2026): invisible first-party event log + /stats dashboard ---------- */
const SCHEMA_EV = [
 `CREATE TABLE IF NOT EXISTS events(id INTEGER PRIMARY KEY AUTOINCREMENT, at TEXT, et_day TEXT, type TEXT, label TEXT, vid TEXT)`,
 `CREATE INDEX IF NOT EXISTS events_d ON events(et_day)`,
 `CREATE INDEX IF NOT EXISTS events_t ON events(type)`,
 `CREATE INDEX IF NOT EXISTS events_tv ON events(type, vid)`
];
let readyEv = false;
async function initEv(db) { if (readyEv) return; await db.batch(SCHEMA_EV.map(s => db.prepare(s))); for (const m of EV_MIGRATE) { try { await db.prepare(m).run(); } catch (_) {} } readyEv = true; }
/* Ki 10:56 PM Oct 26 2026 ("how could we know the different visitors?"): add-only columns. ref = where a visit came from (utm/referrer, sent once per visit),
   city/country = Cloudflare's rough location for the request (never the IP), fan_id = set only when a signed-in fan's own key rides the event. */
const EV_REF_SINCE = '2026-10-27T03:00:00.000Z'; // visits before this deploy carried no source, so they are left out of the sources list
const EV_MIGRATE = ['ALTER TABLE events ADD COLUMN ref TEXT', 'ALTER TABLE events ADD COLUMN city TEXT', 'ALTER TABLE events ADD COLUMN country TEXT', 'ALTER TABLE events ADD COLUMN fan_id INTEGER', 'CREATE INDEX IF NOT EXISTS events_f ON events(fan_id)', 'ALTER TABLE events ADD COLUMN visitor_id INTEGER', 'CREATE INDEX IF NOT EXISTS events_v ON events(visitor_id)',
 'CREATE TABLE IF NOT EXISTS visitors(id INTEGER PRIMARY KEY AUTOINCREMENT, did_hash TEXT UNIQUE, first_at TEXT, last_at TEXT, visits INTEGER DEFAULT 0, device TEXT, city TEXT, country TEXT, ref TEXT, ip_hash TEXT, fan_id INTEGER)',
 'CREATE INDEX IF NOT EXISTS visitors_l ON visitors(last_at)'];
/* Ki 10:57 PM Oct 26 2026 ("if they don't sign up, I still want to know if it's a different person"): each phone/browser keeps a random
   visitor id in its own storage (nw-did); only its sha256 is stored. Visitor # = row id. ip_hash is the salted, one-way scramble of the IP
   (the same one rate limits already use; the IP itself is never stored), kept only to spot two visitor numbers on one network.
   When a visitor later signs in as a fan, fan_id links the visitor (and all its past visits) to that fan. */
const deviceOf = ua => /iPhone/.test(ua) ? 'iPhone' : /iPad/.test(ua) ? 'iPad' : /Android/.test(ua) ? (/Mobile/.test(ua) ? 'Android phone' : 'Android tablet') : /CrOS/.test(ua) ? 'Chromebook' : /Macintosh/.test(ua) ? 'Mac' : /Windows/.test(ua) ? 'Windows PC' : /Linux/.test(ua) ? 'Linux' : 'Other';
const appOf = ua => /Instagram/.test(ua) ? 'Instagram (app)' : /FBAN|FBAV|FB_IAB/.test(ua) ? 'Facebook (app)' : /musical_ly|TikTok|Bytedance/i.test(ua) ? 'TikTok (app)' : /Snapchat/.test(ua) ? 'Snapchat (app)' : /Twitter/.test(ua) ? 'X / Twitter (app)' : null;
async function visitorOf(req, db, did, isView, v) {
  const h = await sha('nw-did|' + did);
  if (Math.random() < 0.05) { try { await db.prepare('UPDATE visitors SET ip_hash=NULL WHERE ip_hash IS NOT NULL AND last_at<?').bind(new Date(Date.now() - 2 * 864e5).toISOString()).run(); } catch (_) {} } // privacy page promise: the scrambled connection address is gone within two days
  let r = await db.prepare('SELECT id, fan_id FROM visitors WHERE did_hash=?').bind(h).first();
  if (!r) {
    r = await db.prepare('INSERT INTO visitors(did_hash, first_at, last_at, visits, device, city, country, ref, ip_hash, fan_id) VALUES(?,?,?,1,?,?,?,?,?,?) ON CONFLICT(did_hash) DO UPDATE SET last_at=excluded.last_at RETURNING id, fan_id').bind(h, v.at, v.at, v.device, v.city, v.country, v.ref, await ipOf(req, db), v.fanId).first();
    return r && r.id;
  }
  if (isView) await db.prepare('UPDATE visitors SET last_at=?, visits=visits+1, device=?, city=COALESCE(?,city), country=COALESCE(?,country), ref=COALESCE(ref,?), ip_hash=?, fan_id=COALESCE(?,fan_id) WHERE id=?').bind(v.at, v.device, v.city, v.country, v.ref, await ipOf(req, db), v.fanId, r.id).run();
  else if (v.fanId && r.fan_id !== v.fanId) await db.prepare('UPDATE visitors SET fan_id=?, last_at=? WHERE id=?').bind(v.fanId, v.at, r.id).run();
  else await db.prepare('UPDATE visitors SET last_at=? WHERE id=?').bind(v.at, r.id).run();
  return r.id;
}
const EV_TYPES = ['page_view', 'section_open', 'radio_play', 'ytm_tap', 'apple_tap', 'spotify_tap', 'tv_search', 'tv_linkout', 'game_play', 'fan_signup'];
async function evApi(req, env, url) {
  if (burst(req, 'ev', 120)) return J({ ok: false }, 200); // quiet drop, no error surface — this is telemetry, not a feature
  if (cookieOf(req, HIDE_C) === '1') return J({ ok: true, hidden: true }, 200); // Ki's own visits, excluded by her own "Hide my own visits" toggle -- quiet, same-origin cookie, nothing written to events
  const db = env.DB; await initEv(db);
  let b = {}; try { b = await body(req); } catch (_) { return J({ ok: false }, 200); }
  const type = String(b.type || '').slice(0, 40);
  if (!EV_TYPES.includes(type)) return J({ ok: false }, 200);
  const label = clean(b.label, 140);
  const vid = String(b.vid || '').replace(/[^A-Za-z0-9._-]/g, '').slice(0, 64) || 'unknown';
  const now = new Date(), cf = req.cf || {};
  const ref = type === 'page_view' ? clean(b.ref, 60) || null : null;
  const city = type === 'page_view' ? clean(cf.city || req.headers.get('cf-ipcity'), 60) || null : null, country = type === 'page_view' ? clean(cf.country || req.headers.get('cf-ipcountry'), 8) || null : null;
  let fanId = null; const fk = String(b.fk || ''); if (/^[0-9a-f]{48}$/.test(fk)) { try { const r = await db.prepare('SELECT fan_id FROM fan_keys WHERE key_hash=?').bind(await sha(fk)).first(); if (r) fanId = r.fan_id; } catch (_) {} }
  const ua = req.headers.get('user-agent') || '';
  const src = ref || (type === 'page_view' ? appOf(ua) : null);
  let visitorId = null; const did = String(b.did || '').replace(/[^A-Za-z0-9-]/g, '').slice(0, 64);
  if (did.length >= 16) { try { visitorId = await visitorOf(req, db, did, type === 'page_view', { device: deviceOf(ua), city, country, ref: src, fanId, at: now.toISOString() }); } catch (_) {} }
  await db.prepare('INSERT INTO events(at, et_day, type, label, vid, ref, city, country, fan_id, visitor_id) VALUES(?,?,?,?,?,?,?,?,?,?)').bind(now.toISOString(), day(now), type, label, vid, src, city, country, fanId, visitorId).run();
  return J({ ok: true });
}
async function evTop(db, type, floor, n = 10) {
  const r = await db.prepare("SELECT label, COUNT(*) c FROM events WHERE type=? AND et_day>=? AND label<>'' GROUP BY label ORDER BY c DESC LIMIT ?").bind(type, floor, n).all();
  return r.results || [];
}
async function adminHideToggle(req, env, url, p) {
  const db = env.DB; await init(db);
  const k = url.searchParams.get('key') || '';
  if (!(await keyOk(k, env)) && !(await admCookieOk(req, db))) return admGo('/stats');
  const hiding = p === '/admin-hide-me';
  const back = '/stats' + (k ? '?key=' + encodeURIComponent(k) : '');
  return new Response(null, { status: 303, headers: { location: back, 'set-cookie': HIDE_C + '=1; Path=/; Secure; SameSite=Lax; Max-Age=' + (hiding ? 31536000 : 0), 'cache-control': 'no-store' } });
}
async function statsPage(req, env, url) {
  const db = env.DB; await init(db); await initEv(db);
  const ip = await ipOf(req, db);
  if (await limited(db, ip, 'stats', 20, 900e3)) return new Response('Slow down. Try again in 15 minutes.', { status: 429, headers: HTMLH });
  const k = url.searchParams.get('key') || '';
  if (!(await keyOk(k, env)) && !(await admCookieOk(req, db))) { if (!k) return admGo('/stats'); await hit(db, ip, 'stats'); return new Response('<!doctype html><meta name="robots" content="noindex"><title>Not allowed</title><p style="font:16px system-ui;padding:24px;background:#050605;color:#eaffe0">Not allowed.</p>', { status: 403, headers: HTMLH }); }
  const kq = encodeURIComponent(k);
  const hidingSelf = cookieOf(req, HIDE_C) === '1';
  const today = day(), d7 = day(new Date(Date.now() - 7 * 864e5)), d30 = day(new Date(Date.now() - 30 * 864e5));
  const [pvToday, pv7, pv30, perDay, songs, ytm, tvs, sections, gameN, apple, spotify, fans] = await Promise.all([
    db.prepare("SELECT COUNT(DISTINCT vid) v, COUNT(*) n FROM events WHERE type='page_view' AND et_day=?").bind(today).first(),
    db.prepare("SELECT COUNT(DISTINCT vid) v, COUNT(*) n FROM events WHERE type='page_view' AND et_day>=?").bind(d7).first(),
    db.prepare("SELECT COUNT(DISTINCT vid) v, COUNT(*) n FROM events WHERE type='page_view' AND et_day>=?").bind(d30).first(),
    db.prepare("SELECT et_day d, COUNT(*) n FROM events WHERE type='page_view' AND et_day>=? GROUP BY et_day ORDER BY et_day ASC").bind(d30).all(),
    evTop(db, 'radio_play', d30, 10),
    evTop(db, 'ytm_tap', d30, 10),
    evTop(db, 'tv_search', d30, 10),
    evTop(db, 'section_open', d30, 10),
    db.prepare("SELECT COUNT(*) n FROM events WHERE type='game_play' AND et_day>=?").bind(d30).first(),
    db.prepare("SELECT COUNT(*) n FROM events WHERE type='apple_tap' AND et_day>=?").bind(d30).first(),
    db.prepare("SELECT COUNT(*) n FROM events WHERE type='spotify_tap' AND et_day>=?").bind(d30).first(),
    db.prepare("SELECT COUNT(*) n FROM events WHERE type='fan_signup' AND et_day>=?").bind(d30).first()
  ]);
  const songsTotal = await db.prepare("SELECT COUNT(*) n FROM events WHERE type='radio_play' AND et_day>=?").bind(d30).first(); // Ki, 2:13 AM Oct 29: label the play total clearly next to Top songs -- she couldn't tell a raw number was songs played
  const [srcs, places, fanRows] = await Promise.all([
    db.prepare("SELECT COALESCE(NULLIF(ref,''),'Direct / unknown') lbl, COUNT(DISTINCT vid) c FROM events WHERE type='page_view' AND et_day>=? AND (ref IS NOT NULL OR at>=?) GROUP BY lbl ORDER BY c DESC LIMIT 10").bind(d30, EV_REF_SINCE).all(),
    db.prepare("SELECT TRIM(COALESCE(city,'') || CASE WHEN city IS NOT NULL AND country IS NOT NULL THEN ', ' ELSE '' END || COALESCE(country,'')) lbl, COUNT(DISTINCT vid) c FROM events WHERE type='page_view' AND et_day>=? AND (city IS NOT NULL OR country IS NOT NULL) GROUP BY lbl ORDER BY c DESC LIMIT 10").bind(d30).all(),
    db.prepare("SELECT f.id, f.handle, f.name, MAX(e.at) last, COUNT(*) n, (SELECT GROUP_CONCAT(x, ' · ') FROM (SELECT CASE e2.type WHEN 'section_open' THEN e2.label WHEN 'radio_play' THEN 'played ' || e2.label WHEN 'game_play' THEN 'game: ' || e2.label WHEN 'tv_search' THEN 'searched TV: ' || e2.label WHEN 'page_view' THEN 'visit' ELSE REPLACE(e2.type,'_',' ') || CASE WHEN e2.label<>'' THEN ': ' || e2.label ELSE '' END END x FROM events e2 WHERE e2.fan_id=f.id AND e2.et_day>=? ORDER BY e2.id DESC LIMIT 6)) did FROM events e JOIN fans f ON f.id=e.fan_id WHERE e.et_day>=? GROUP BY f.id ORDER BY last DESC LIMIT 50").bind(d30, d30).all()
  ]);
  const vRows = ((await db.prepare("SELECT v.id, v.device, v.city, v.country, v.ref, v.visits, v.last_at, v.ip_hash, f.name fname, f.handle fhandle, (SELECT COUNT(*) FROM events e WHERE e.visitor_id=v.id AND e.type='radio_play') songs, (SELECT COUNT(*) FROM events e WHERE e.visitor_id=v.id AND e.type='game_play') games FROM visitors v LEFT JOIN fans f ON f.id=v.fan_id WHERE v.last_at>=? ORDER BY v.last_at DESC LIMIT 60").bind(new Date(Date.now() - 30 * 864e5).toISOString()).all()).results) || [];
  const etFull = s => { try { return new Intl.DateTimeFormat('en-US', { timeZone: TZ, month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }).format(new Date(s)); } catch (_) { return s; } };
  const byNet = {}; const net2d = new Date(Date.now() - 2 * 864e5).toISOString(); for (const r of vRows) if (r.ip_hash && r.last_at >= net2d) (byNet[r.ip_hash] = byNet[r.ip_hash] || []).push(r.id);
  const visitorList = vRows.length ? '<ol class="tl">' + vRows.map(r => { const place = [r.city, r.country].filter(Boolean).join(', '); const same = (byNet[r.ip_hash] || []).filter(x => x !== r.id);
    const bits = [hesc(r.device || 'Unknown device'), place ? hesc(place) : '', r.visits + ' visit' + (r.visits === 1 ? '' : 's'), 'came from ' + hesc(r.ref || 'direct / unknown'), r.songs ? 'played ' + r.songs + ' song' + (r.songs === 1 ? '' : 's') : '', r.games ? r.games + ' game' + (r.games === 1 ? '' : 's') : '', same.length ? 'same network as ' + same.slice(0, 3).map(x => '#' + x).join(', ') : ''].filter(Boolean).join(' · ');
    return '<li style="display:block"><div style="display:flex;justify-content:space-between;gap:10px"><span><b style="color:#eaffe0">Visitor #' + r.id + '</b></span><b>' + hesc(etFull(r.last_at)) + '</b></div>' + (r.fhandle ? '<div style="color:#7cff3a;font-weight:700;font-size:13.5px;overflow-wrap:anywhere">' + hesc(r.fname || r.fhandle) + ' (@' + hesc(r.fhandle) + ')</div>' : '') + '<div class="k" style="white-space:normal">' + bits + '</div></li>'; }).join('') + '</ol>' : '<p class="k">No visitors counted yet. Numbering starts with this update.</p>';
  const fanTable = (fanRows.results || []).length ? '<ol class="tl">' + fanRows.results.map(r => '<li style="display:block"><div style="display:flex;justify-content:space-between;gap:10px"><span><b style="color:#eaffe0">' + hesc(r.name || r.handle) + '</b> <span class="k" style="display:inline">@' + hesc(r.handle) + ' · #' + r.id + '</span></span><b>' + hesc(etFull(r.last)) + '</b></div><div class="k" style="white-space:normal">' + r.n + ' action' + (r.n === 1 ? '' : 's') + (r.did ? ' · latest: ' + hesc(r.did) : '') + '</div></li>').join('') + '</ol>' : '<p class="k">No signed-in fan visits yet.</p>';
  const days = (perDay.results || []);
  const maxN = Math.max(1, ...days.map(r => r.n));
  const bars = days.map(r => '<div class="bb" style="height:' + Math.max(4, Math.round((r.n / maxN) * 100)) + '%" title="' + hesc(r.d) + ': ' + r.n + '"><i>' + r.n + '</i><small>' + hesc(r.d.slice(5)) + '</small></div>').join('');
  const list = (rows, unit) => rows.length ? '<ol class="tl">' + rows.map(r => '<li><span>' + hesc(r.label) + '</span><b>' + r.c + '</b></li>').join('') + '</ol>' : '<p class="k">Nothing yet.</p>';
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="color-scheme" content="dark only"><title>Nudy World · Stats</title>
<style>:root{color-scheme:dark only}*{box-sizing:border-box}body{margin:0;background:#050605;color:#eaffe0;font:15px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;-webkit-text-size-adjust:100%}
main{max-width:640px;margin:0 auto;padding:18px 14px 60px}
h1{font:900 24px/1.1 Impact,Anton,sans-serif;letter-spacing:1px;color:#39ff14;margin:0 0 4px}
h2{font:800 15px system-ui;margin:26px 0 8px;color:#b6ff8a;text-transform:uppercase;letter-spacing:.5px}
.k{color:#9bb39b;font-size:12.5px;margin:4px 0 0}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:14px 0}
.c{background:#0d160d;border:1px solid #1f3a1f;border-radius:14px;padding:10px 8px;text-align:center}
.c b{display:block;font:900 22px Impact,sans-serif;color:#39ff14;line-height:1.1}
.c small{display:block;color:#9bb39b;font-size:11px;margin-top:2px}
.chart{display:flex;align-items:flex-end;gap:3px;height:120px;border:1px solid #1f3a1f;border-radius:12px;padding:10px 6px 4px;background:#0d160d;overflow-x:auto}
.bb{flex:1 0 8px;min-width:8px;background:linear-gradient(180deg,#7cff3a,#1f7a00);border-radius:4px 4px 0 0;position:relative;display:flex;flex-direction:column;justify-content:flex-end;align-items:center}
.bb i{font-style:normal;font-size:9px;color:#eaffe0;margin-bottom:2px;font-weight:700}
.bb small{position:absolute;bottom:-16px;font-size:8px;color:#6f8a6f;white-space:nowrap}
.tl{list-style:none;margin:0;padding:0;background:#0d160d;border:1px solid #1f3a1f;border-radius:12px;overflow:hidden}
.tl li{display:flex;justify-content:space-between;gap:10px;padding:9px 12px;border-bottom:1px solid #142614;font-size:13.5px}
.tl li:last-child{border-bottom:none}
.tl li span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tl li b{color:#7cff3a;flex:none}
.two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
@media(max-width:380px){.two{grid-template-columns:1fr}.cards{grid-template-columns:repeat(2,1fr)}}
</style></head><body><main>
<h1>NUDY WORLD · STATS</h1><p class="k">${k ? "Private. Don't share this link — the key is in it." : 'Private. You are signed in as admin.'} Last 30 days unless noted.</p><p class="k"><a style="color:#7cff3a" href="/admin">Fan list &amp; sign-ups</a> · <a style="color:#7cff3a" href="/admin-logout">Log out</a>${k ? '' : ' · <a style="color:#7cff3a" href="/admin-password">Change password</a>'}</p>
<p class="k">${hidingSelf ? 'Your own visits are hidden from these stats.' : 'Your own visits count toward these stats.'} <a style="color:#7cff3a" href="${hidingSelf ? '/admin-show-me' : '/admin-hide-me'}${k ? '?key=' + kq : ''}">${hidingSelf ? 'Count my visits again' : 'Hide my own visits'}</a></p>
<h2>Visitors &amp; page views</h2>
<div class="cards">
 <div class="c"><b>${pvToday.v || 0}</b><small>visitors today</small></div>
 <div class="c"><b>${pv7.v || 0}</b><small>visitors, 7d</small></div>
 <div class="c"><b>${pv30.v || 0}</b><small>visitors, 30d</small></div>
 <div class="c"><b>${pvToday.n || 0}</b><small>views today</small></div>
 <div class="c"><b>${pv7.n || 0}</b><small>views, 7d</small></div>
 <div class="c"><b>${pv30.n || 0}</b><small>views, 30d</small></div>
</div>
<h2>Daily views</h2>
<div class="chart">${bars || '<p class="k">Nothing yet.</p>'}</div>
<h2>Visitors (${vRows.length}${vRows.length === 60 ? '+' : ''} in 30 days)</h2><p class="k" style="margin:0 0 8px">Each phone or browser gets its own visitor number. A fan who signs in shows their name next to their number. Raw IP addresses are never stored; a scrambled code (wiped after 2 days) only flags two numbers on the same network (same Wi-Fi, or one person on two browsers).</p>${visitorList}
<h2>Where visitors come from</h2><p class="k" style="margin:0 0 8px">Counted once per visit. Instagram/TikTok and other apps often hide where a tap came from, so those land in "Direct / unknown" unless the link carries ?utm_source=… (for example nudyworld.com/?utm_source=ig).</p>${list((srcs.results || []).map(r => ({ label: r.lbl, c: r.c })))}
<h2>Where they are</h2><p class="k" style="margin:0 0 8px">Rough city and country for each visit. No IP addresses are stored.</p>${list((places.results || []).map(r => ({ label: r.lbl, c: r.c })))}
<h2>Signed-in fans</h2><p class="k" style="margin:0 0 8px">Fans who were signed in to their fan card while visiting. Everyone else stays anonymous.</p>${fanTable}
<h2>Top 10 songs played</h2><p class="k" style="margin:0 0 8px"><b style="color:#7cff3a;font-size:16px">Songs played: ${songsTotal.n || 0}</b> <span style="opacity:.75">total taps, last 30 days</span></p>${list(songs)}
<h2>Top YouTube Music taps</h2>${list(ytm)}
<div class="two">
 <div><h2>Apple Music taps</h2><div class="c" style="text-align:left;padding:14px"><b style="font-size:26px">${apple.n || 0}</b><small>last 30 days</small></div></div>
 <div><h2>Spotify taps</h2><div class="c" style="text-align:left;padding:14px"><b style="font-size:26px">${spotify.n || 0}</b><small>last 30 days</small></div></div>
</div>
<h2>Top TV searches</h2>${list(tvs)}
<h2>Top sections</h2>${list(sections)}
<div class="two">
 <div><h2>Game plays</h2><div class="c" style="text-align:left;padding:14px"><b style="font-size:26px">${gameN.n || 0}</b><small>last 30 days</small></div></div>
 <div><h2>Fan sign-ups</h2><div class="c" style="text-align:left;padding:14px"><b style="font-size:26px">${fans.n || 0}</b><small>last 30 days</small></div></div>
</div>
</main></body></html>`;
  return new Response(html, { headers: HTMLH });
}
