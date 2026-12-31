# Tanush Patel Portfolio (React + Vite)

This portfolio is a plain **React 19** single-page application built with **Vite 7**, **React Router**, and **Tailwind CSS v4**. (Previously Next.js; no Next.js server or dependencies remain.)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Editing any file under `src/` hot-reloads in the browser.

## Scripts

- `npm run dev` — regenerate `sitemap.xml` / `robots.txt` and start the Vite dev server on port `3000`.
- `npm run build` — type-check with TypeScript and produce the production bundle in `dist/`.
- `npm run preview` — serve the production build locally on port `3000`.
- `npm run lint` — run ESLint.

## Environment variables

All client environment variables use Vite's `VITE_` prefix (see `.env.example`):

- `VITE_SITE_URL` — public origin used in `sitemap.xml` and `robots.txt` (defaults to `http://localhost:3000`).

GitHub profile, repo, contribution, and organization data are fetched directly in the browser from public, CORS-enabled GitHub endpoints and cached in `localStorage` (no backend or `GITHUB_TOKEN` required).

## Project structure

```
index.html            HTML entry with SEO metadata, fonts, and theme boot script
public/               Static assets (images, audio, videos, fonts, _redirects)
scripts/              Build helper that generates public/sitemap.xml and robots.txt
src/
  main.tsx            React root + BrowserRouter
  App.tsx             Route definitions (React Router)
  index.css           Tailwind v4 + Geist @font-face setup + global styles
  pages/              Route-level pages (classic pages under /classic, /about, /setting)
  component/          Shared components, plus Image.tsx and Link.tsx helpers
  lib/                Utilities and client-side GitHub data fetching
  quick/              Quick layout, pages, components, and local theme provider
```

## Routes

- Quick experience: `/`, `/projects`, `/project/:slug`, `/experience`, `/contact`, `/pull-requests`
- Classic portfolio shell: `/classic`, `/about`, `/classic/projects`, `/classic/project/:slug`, `/setting`

Because routing happens in the browser (`BrowserRouter`), static hosts need a SPA fallback rewrite to `index.html`. `public/_redirects` is included for Netlify and `vercel.json` is included for Vercel.
