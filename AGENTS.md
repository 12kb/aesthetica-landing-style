# AGENTS.md

## Project overview
- Single-page marketing site built with Astro + React components.
- Entry page: `src/pages/index.astro` composes section components.
- Layout wrapper: `src/layouts/layout.astro` (imports global styles, sets HTML shell).
- Production domain: `https://maori.su`.

## Tech stack
- Astro 5 with React integration.
- Tailwind CSS v4 (via `@tailwindcss/vite`).
- TypeScript (strict), alias `@/*` → `src/*`.

## Key paths
- Pages: `src/pages/index.astro`
- Layouts: `src/layouts/layout.astro`
- SEO sitemap route: `src/pages/sitemap.xml.ts`
- React sections: `src/components/*`
- UI primitives (shadcn/Radix): `src/components/ui/*`
- Global styles: `src/styles/tw.css` (design tokens + utilities), `src/styles/app.css` (legacy extras)
- Assets: `src/assets`, `public`

## Commands
- Dev server: `npm run dev`
- Build: `npm run build`
- Preview build: `npm run preview`

## Styling & design system
- Tailwind tokens live in `src/styles/tw.css` under `@layer base`.
- All colors should be defined as HSL variables in `:root`.
- Custom utilities/classes:
  - Typography helpers like `.hero-title`, `.section-title`
  - Visuals like `.gradient-card`, `.hero-bg`, `.hover-lift`
- `src/styles/app.css` contains legacy/demo styles; prefer `tw.css` for new work.

## Component conventions
- Sections are React components in `src/components` and imported into Astro pages.
- Use Tailwind utility classes for layout and spacing.
- Keep accessibility in mind for interactive components (Radix/shadcn).

## Output
- Static build output goes to `dist/`.

## SEO notes
- Keep canonical and site URL aligned with `https://maori.su`.
- Update these files together if domain changes:
  - `astro.config.mjs`
  - `public/robots.txt`
  - `src/pages/sitemap.xml.ts`
