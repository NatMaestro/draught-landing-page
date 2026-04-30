# Draught — marketing landing

Vite + React + TypeScript + Tailwind. Sells the game, routes “Play” traffic to the separate web app (`/play` on `draught-web`), and hosts a **blog** with **Google AdSense** slots (placeholders until env vars are set).

## Develop

```bash
cd landing-page
npm install
npm run dev
```

Opens on **port 5174** so it does not collide with `draught-web` (default **5173**).

Set where the game lives (see `.env.example`). For local play:

```bash
# .env
VITE_PLAY_APP_URL=http://localhost:5173
```

All primary CTAs resolve to `${VITE_PLAY_APP_URL}/play`.

## CMS (blog + FAQ)

Content is **optional** from the Django API so you can ship with static fallbacks, then turn on the CMS when ready.

1. In `draught-be`, run migrations (creates `BlogPost` / `FaqItem` and seeds starter content if tables are empty):

   ```bash
   python manage.py migrate
   ```

2. Edit content in **Django Admin** (`/admin/`) under **CMS — blog & FAQs**.

3. Public JSON (no auth):

   - `GET /api/cms/blog/` — list  
   - `GET /api/cms/blog/<slug>/` — detail  
   - `GET /api/cms/faq/` — FAQs  

4. Landing `.env`:

   - `VITE_CMS_API_URL=http://127.0.0.1:8000/api/cms`  
   - `VITE_PUBLIC_SITE_URL` — optional; enables Article **JSON-LD** for SEO.

5. **CORS:** allow your landing origin (e.g. `http://localhost:5174`) via `CORS_ALLOWED_ORIGINS`, or use dev `CORS_ALLOW_ALL=True`.

**Custom React “admin” dashboard:** usually not worth it early — Django Admin already covers CRUD, permissions, and audits. Add a separate dashboard only if non-staff need WYSIWYG workflows or you outgrow the admin UI.

## Build & preview

```bash
npm run build
npm run preview
```

## Google AdSense

1. Apply for AdSense and get your publisher ID (`ca-pub-…`).
2. After approval, uncomment / paste the loader script in `index.html` as Google instructs.
3. Create ad units for a **sidebar** and an **in-article** placement; copy their **slot** IDs.
4. Copy `.env.example` to `.env` and set:

   - `VITE_ADSENSE_CLIENT`
   - `VITE_ADSENSE_BLOG_SIDEBAR`
   - `VITE_ADSENSE_BLOG_IN_ARTICLE`

Until those are set, the UI shows neutral **placeholder** blocks so layout stays stable.

**Privacy:** run real ads only with a suitable privacy policy and consent flow for your regions. The site includes a starter **Privacy** page; review it with counsel before going live.

## PWA / install

The **Install** UI uses `beforeinstallprompt` when the **current page** is installable. In production you will usually enable the PWA on the **game** host; users then install from `/play`, while this site links them there ("Open game to install") and documents **iPhone / iPad** “Add to Home Screen” steps. If you later serve landing and game under one installable scope, the same Install button can light up automatically.

## Deploy

Ship the `dist/` folder to any static host (Netlify, Vercel, Cloudflare Pages, S3, etc.). Configure `VITE_PLAY_APP_URL` at build time to your production game origin.
