# Crème & Crumb: bakery e-commerce showcase

Portfolio demo for clients. Premium, aesthetic, **mobile-first** single-page app.

## Stack
Vite + React 19 + TypeScript + Tailwind v4 + shadcn/ui (base-nova) + React Bits (TS + Tailwind variants, via shadcn CLI) + Motion + GSAP + Lenis + Zustand + react-router-dom.
Free tools only, no subscriptions.

## Rules
- Brand tokens live ONLY in `src/index.css` (palette "Strawberry Cream"). Use semantic classes (`bg-background`, `text-primary`, `bg-raspberry`…), never raw hex in components.
- Fonts: `font-display` (Fraunces) for headings, `font-script` (Pinyon Script) for small accents only, `font-sans` (Manrope) for body/UI. Use `.tabular` for prices and numbers.
- Brand copy lives in `src/lib/brand.ts`. Prices are INR via `formatPrice()` in `src/lib/format.ts`.
- Routes: `/` storefront (one scrolling page; cart and checkout open as sheets), `/admin` owner dashboard.
- Products on screen come from `useShopProducts()` / `useAllProducts()` in `src/store/catalogue.ts` (base data + owner edits), never straight from `src/data/products.ts`. Orders come from `useAllOrders()` (real + sample).
- Checkout is **fake** (UPI / card / wallet UI, no real payment). Data is mocked and kept in browser storage.
- Animations: at most one WebGL background per screen, pause it off-screen, respect `prefers-reduced-motion`.
- React Bits components live in `src/components/reactbits/` (move them there after `npx shadcn add @react-bits/<Name>-TS-TW`).
- Photos: put full-size originals in `assets-original/images/...` (not in git) using the filenames in `docs/image-prompts.md`, then run `npm run images`. It writes `.webp` files to `public/images/`. Never put originals in `public/`. Show them with `<BakeImage>` and set `sizes`.
- Videos: originals go in `assets-original/videos/`; add the clip to `scripts/optimise-videos.mjs`, run `npm run videos`, and show it with `<LoopVideo name="…">`.
