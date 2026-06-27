# NUOVO SKIN — Прайс

Single-page price list ("Прайс") for the **NUOVO SKIN** cosmetology clinic (Kyiv).
Built with **Next.js (App Router)**, **TypeScript** and **Tailwind CSS** — mobile-first,
fully driven by [`src/data/prices.json`](src/data/prices.json).

## Local development

```bash
npm install
npm run dev        # http://localhost:3000  (/ redirects to /price)
```

## Production build

```bash
npm run build
npm run start
```

## Deploy on Render

This repo ships a [`render.yaml`](render.yaml) Blueprint, so Render builds and runs
everything automatically:

1. Push to GitHub (this repo).
2. On Render: **New + → Blueprint**, then select this repository.
3. Render reads `render.yaml`, builds (`npm install && npm run build`) and starts
   (`npm run start`). Next.js binds to Render's `PORT` automatically.
4. Every push to `main` triggers an automatic redeploy.

Notes:

- Region is **Frankfurt** (closest to Ukraine) — change it in `render.yaml` if needed.
- The **free** plan spins down after inactivity (cold start on the first request).
  Set `plan: starter` in `render.yaml` for always-on.

## Editing content

- **Prices & clinic info:** [`src/data/prices.json`](src/data/prices.json) — no code changes needed.
- **Header logo:** `public/img/logo_header.svg` (wordmark). **Favicon:** `public/img/logo.png`.
- **Price-change notice:** [`src/components/PriceNotice.tsx`](src/components/PriceNotice.tsx).

## Project structure

```
src/
  app/
    layout.tsx        root layout, fonts, base metadata + favicon
    page.tsx          /  ->  redirects to /price
    price/page.tsx    /price page + SEO metadata (uk_UA, OG, Twitter)
    globals.css
  components/          Header, Footer, PriceList, CategoryCard, PriceNotice, icons
  data/prices.json     all content (clinic, categories, services, prices)
  lib/                 types + price formatting
```
