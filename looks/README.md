# Tanush Patel Portfolio

A React 19 portfolio built with Vite, TypeScript, and Tailwind CSS v4.

## Development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Checks and production build

```bash
npm run lint
npm run build
npm run preview
```

The build type-checks the application and writes the production site to `dist/`.

## Deployment

Set `VITE_SITE_URL` to the public site origin before building. The sitemap and robots file are generated from this value. The default is `http://localhost:3000`.

The app uses a single homepage at `/` with in-page navigation. SPA fallback configuration is included for Netlify and Vercel.

## Structure

- `src/main.tsx` and `src/App.tsx` bootstrap the app and define routing.
- `src/quick/pages/HomePage.tsx` assembles the homepage.
- `src/quick/components/` contains the interactive sections and UI.
- `src/quick/data/projectsData.ts` contains the project entries.
- `public/` contains the media and static files served by Vite.
- `scripts/generate-sitemap.mjs` generates the sitemap and robots file.
