# Nudy World — Ready-to-Deploy Backup (Nov 26, 2026)

Includes all latest updates:
- Upgraded Noir Anyways Pool table (black/charcoal/silver album theme over moody dark billiards lounge)
- Full-bleed Anyways cover on the Anyways Pool arcade card
- Multi-album cover collage on the Name That Track arcade card
- All 35 external editorial images bundled locally inside `img/media-1/e/`
- All Tab-hosted image links already swapped to local relative paths (100% Tab-independent for static hosting!)

## How to Launch Free on GitHub + Cloudflare Pages
1. Unzip this archive on your laptop.
2. Open GitHub -> create a new repository (e.g. `nudy-world`, Private or Public).
3. Upload all files inside this unzipped folder into your GitHub repo (or drag-and-drop via GitHub Desktop).
4. Open Cloudflare Dashboard -> **Workers & Pages** -> **Create** -> **Pages** -> **Connect to Git** -> select your `nudy-world` repo.
   - Framework preset: **None**
   - Build command: *(leave blank)*
   - Build output directory: *(leave blank / `/`)*
   - Click **Save and Deploy**.
5. Connect your custom domain: In your Cloudflare Pages project -> **Custom domains** -> **Set up a custom domain** -> enter `nudyworld.com` (and `www.nudyworld.com`). Cloudflare will show you the exact DNS records to update in GoDaddy (replacing Netlify).

## Optional: Fan Logins & Global Leaderboards (`_worker.js` + D1)
- Without a database, the entire site — all eras, music links, gallery, videos, and every game (including Anyways Pool with local phone scores) — works immediately on Cloudflare Pages for $0/month.
- To also enable fan accounts, check-ins, global leaderboards, and music preview proxies on Cloudflare:
  1. In Cloudflare Dashboard -> **Storage & Databases** -> **D1 SQL Database** -> **Create** (name e.g. `nudy-world-db`).
  2. In your Pages project -> **Settings** -> **Bindings** -> add a D1 database binding named `DB` pointing to `nudy-world-db`.
  3. Add an Environment Variable (secret) named `ADMIN_KEY` for admin moderation if desired.
  4. Redeploy — `_worker.js` automatically creates its tables on first request!
