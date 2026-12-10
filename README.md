# Cut Theory

A concept fashion-label landing page, rebuilt as a proper Vite + React source project. Recovered from a Vercel deployment that was pushed directly (via ChatGPT) with no connected Git repo and no retrievable original source — this is a from-scratch reconstruction, matching the live site's structure, copy, data and behavior, built by reading its rendered DOM, CSS and compiled bundle.

## Stack

- [Vite](https://vite.dev) + [React](https://react.dev)
- [Framer Motion](https://www.framer.com/motion/) — scroll reveals and page-load animation
- [Lenis](https://lenis.darkroom.engineering) — smooth scrolling
- [lucide-react](https://lucide.dev) — icons

## Structure

- `src/data/products.js` — the full product catalog (only 3 pieces are surfaced on the home page today; see `HOME_FEATURED_IDS`)
- `src/components/` — one component per section (Hero, Collection, Story, Feature, Newsletter, Footer, the product quick-view modal, cart drawer, nav menu, etc.)
- `src/styles/global.css` — the site's stylesheet, carried over from the live deployment's compiled CSS

## Develop

```
npm install
npm run dev
```

## Build

```
npm run build
```

Outputs a static site to `dist/`, deployable to Vercel with the Vite framework preset (zero config needed).
