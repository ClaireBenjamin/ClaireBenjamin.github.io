# ClaireBenjamin Portfolio

Personal portfolio for ClaireBenjamin, a Computer Science student at GIFT University. The site is built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, GSAP and Lucide React.

**Portfolio:** https://claire-benjamin-github-io-xs6h.vercel.app/

## Local development

```bash
npm install
npm run dev
```

## Checks and production preview

```bash
npm run lint
npm run build
npm run preview
```

The production build is written to `dist/`. Deploy the project root to Vercel; `vercel.json` configures the Vite build, output, SPA fallback, and response headers. No deployment or DNS changes are performed by this repository.

## Project structure

- `src/data/portfolio.ts` — typed portfolio content
- `src/components/layout/` — navigation and footer
- `src/components/sections/` — hero, work, skills, journey, GitHub, contact
- `src/components/ui/` — shared presentation components
- `src/hooks/` — GitHub repository data hook
- `src/styles/` — global theme, responsive layout, and motion styles
- `public/` — portrait, favicon, robots.txt, and sitemap
