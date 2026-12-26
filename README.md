# Surendra Kummukuri — Portfolio & Live Project Lab

Editorial dark-navy and sky-blue portfolio for **Surendra Kummukuri** (AI/ML & Python Backend Developer), built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**.

## Interactive Live Projects (Built-in)

All three projects run directly inside the same website via the **Live Project Lab** modal (`#demo/shopkart`, `#demo/pa-ai`, `#demo/resume-builder`):

1. **ShopKart** — Interactive storefront with search, category filter, live cart (`+`/`-`), checkout & order history (`localStorage`), plus a live REST API log (`GET /products`, `POST /cart`, `POST /orders`).
2. **PA AI** — Working personal assistant chat with local intent parsing (`remind me to ...`, `note: ...`, `calc ...`, `summary`, `time`), synced checkable tasks, and a live Telegram notes mirror.
3. **Resume Builder** — Pre-filled editable form with instant side-by-side preview (`Editorial` & `Clean` templates) and one-click **Print / Save as PDF**.

> *Note: ShopKart and PA AI run as interactive browser simulations backed by `localStorage` so they work reliably on static hosting like GitHub Pages with no external server required.*

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Deploy to GitHub Pages

This repo includes `.github/workflows/deploy.yml` and `vite.config.ts` (`base: './'`).

1. Push this repo to `https://github.com/surendrakummukuri/surendrakummukuri.github.io.git` on branch `main`.
2. In GitHub: **Settings → Pages → Source → GitHub Actions**.
3. Every push to `main` automatically builds and publishes to `https://surendrakummukuri.github.io/`.
