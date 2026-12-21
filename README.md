# Crème & Crumb

A bakery shop and owner dashboard, designed for phones first. Customers can browse, order and check out. The owner can follow sales, move orders along and manage stock, and changes show up in the shop straight away.

Crème & Crumb is a fictional brand, built as a portfolio piece.

![The shop's opening screen, with a rose buttercream cake and the headline "Baked slowly. Loved instantly."](docs/screenshots/shop.jpg)

## The shop

- One scrolling page: collections, menu, story, gallery and reviews
- Product details with sizes, an eggless option and live stock
- A cart that is still there after a refresh, with a free-delivery progress bar
- Checkout in three steps: address, delivery slot, then UPI, card or wallet
- Delivery slots that respect closing days, same-day cut-offs and extra time for custom cakes

## The owner dashboard

Open `/admin` to see it.

![The dashboard overview, with revenue, a daily sales chart, best sellers and low stock](docs/screenshots/dashboard.jpg)

- **Overview:** revenue, daily sales, best sellers and products running low
- **Orders:** search and filter, then take each one from baking to delivered
- **Payments:** money received, refunds and how people pay
- **Inventory:** stock, prices, sizes and photos, plus adding or hiding products

**Try this:** open the shop and `/admin` in two tabs of the same browser, then place an order. It appears in the dashboard, and the stock goes down.

## What is simulated

- No real payments are taken. Use the **Fill demo** button at checkout, not real card details.
- There is no server. Orders and changes are saved in your own browser.
- Past orders in the dashboard are sample data. **Reset demo** restores the starting state.
- The dashboard has no login, so a real shop would need one, along with a server and a payment provider.
- Photos and videos were made with AI.

## Run it locally

You need Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the site for development |
| `npm run build` | Checks types and builds the site into `dist` |
| `npm run lint` | Checks the code for common mistakes |
| `npm run images` | Makes web versions of the photos in `assets-original/images` |
| `npm run videos` | Makes looping web versions of the clips in `assets-original/videos` (needs ffmpeg) |

The original photos and videos are too large for this repository. The web versions the site uses are included.

## Built with

React, TypeScript, Vite, Tailwind CSS, shadcn/ui, React Bits, Motion, GSAP, Lenis and Zustand.

| Where | What is there |
|---|---|
| `src/index.css` | Brand colours and fonts, all in one place |
| `src/lib/brand.ts` | Shop name, tagline and contact details |
| `src/data` | Products, reviews, gallery and sample orders |
| `src/components/sections` | The sections of the shop page |
| `src/components/admin` | The dashboard screens |
| `src/store` | Cart, orders and stock |
