# Batik Giriloyo website

Homepage (B0-B8), product listing, stories archive and detail, tour packages, and facilities (venue hire) pages for Kampung Batik Giriloyo, in Indonesian and English.

## Stack
Vite, React, TypeScript, react-router-dom, Tailwind CSS (v4, `@tailwindcss/vite`).
Dev tools: vitest, @playwright/test, sharp, oxlint (from the Vite template).
Do not add other dependencies without agreement from pm.

## Scripts
- `npm run dev`: dev server
- `npm run build`: type check and production build
- `npm test`: vitest unit tests (`src/**/*.test.ts`)
- `npm run lint`: oxlint
- `npm run shots`: playwright screenshots into `qa/screens/`
- `npm run crop-assets`: regenerate placeholder images from the design reference. Do not run it: it overwrites the approved photos and ornaments.

## Layout
- `src/content/`: all copy and data. `id.json`, `en.json` (same keys), `products.json`, `stories.json`, `tours.json`, `gallery.json`, `config.ts` (contact data), `index.ts` (`getContent`, `getProducts`, `getStories`, `getTours`, `getGallery`, `getConfig`). Components read content only through `index.ts`, never the JSON files directly, so a CMS can replace them later.
- `src/assets/placeholders/`: the approved master photos (`bg-*`, plus named ones such as `venue-musala`, `motif-sidoasih`). The site never serves these directly: `node scripts/responsive-images.mjs` builds `src/assets/responsive/<id>-<width>.webp` (480/800/1200/1600, q75), and components use `img(id, sizes)` from `src/lib/images.ts` for `srcset`. Rerun the script after adding or replacing a photo. Some photos are still stand-ins or AI concept images; verify before launch.
- Fonts are self-hosted (`@fontsource-variable/fraunces`, `@fontsource-variable/manrope`); `robots.txt` and `sitemap.xml` are generated at build time in `vite.config.ts`. `src/assets/ornaments/`: the supplied SVG ornaments, geometry untouched.
- `docs/design/`: handoff design references and documentation (source of truth for visuals and ID copy). Kept on the deploy server only and gitignored, so it is not in the public repo.
- Deploy: `docker compose up -d --build` reads `.env` (copy `.env.example`): domain and Traefik settings. `.env` is not committed.

## Rules
- Copy: ID verbatim from `docs/design/documentation/Content_Requirements.md`; EN verbatim from the pm's EN draft. Never rewrite, fix or invent copy. No hard-coded text in components.
- Visuals: match `docs/design/design_references/` (reference is 798 px wide; build for 1440 px). No extra sections, decorations or pages beyond those listed under Routes.
- Responsive at 360, 390, 768, 1024, 1440: no overlapping elements, no horizontal scroll, no clipped text.
- Dummy data carries `"dummy": true`. Phone numbers in `config.ts` are fake. Copy for stories, tours, gallery and facilities is a draft by the frontend agent and still needs the owner's review.
- Routes: `/:lang/`, `/:lang/product`, `/:lang/cerita` (`?page=N`, 20 per page), `/:lang/cerita/:slug`, `/:lang/paket-wisata`, `/:lang/fasilitas` (old `/sewa-tempat` redirects), lang `id` (default) or `en`. "Solo" stays untranslated.
- Push only with the owner's approval. The GitHub repo is public: commit with the GitHub noreply email, never commit `.env`, `docs/design/` or secrets.
