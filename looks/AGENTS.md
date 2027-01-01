# Agent notes

This is a plain **React + Vite** app (not Next.js, not NestJS).

- Entry: `index.html` → `src/main.tsx` → `src/App.tsx` (React Router).
- Path aliases: `@/*` → `src/*`, `@quick/*` → `src/quick/*`.
- Styling: Tailwind CSS v4 via `@tailwindcss/vite`. `src/index.css` defines Geist `@font-face`; `src/quick/quick.css` holds Quick theme tokens.
- Use `@/component/Link` for SPA links (`href` prop) and `@/component/Image` for images (`next/image`-style props like `fill`, `priority`, `sizes` are supported).
- Theme state comes from `@quick/components/theme-provider` (`useTheme` / `ThemeProvider`), not `next-themes`.
- Keep browser code free of Node-only modules (`node:fs`, `node:path`) and never expose private tokens to the client.
