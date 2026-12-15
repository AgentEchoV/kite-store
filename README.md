# Kite store

A concept store for an invented kite shop, Curlew. Set the wind, see which kites fly in it, pick one and walk through the cart and checkout.

**Live: https://agentechov.github.io/kite-store/**

![The home page in four winds](images/2-four-winds.png)

## Pages

- **Home.** One slider sets the wind. The kites that suit it take off, the rest wait on the sand. The sky, the headline and the chart further down follow the same number.
- **List.** Filters by kind, skill and wind, four ways to sort. The choice is kept in the address, so a filtered list can be shared.
- **Product.** Four pictures, colors, sizes with their own price, quantity.
- **Cart.** Change the quantity, remove a line, put it back. Delivery is free from $80.
- **Checkout.** Delivery form with plain error messages and an order summary. It is a demo: nothing is sent, saved or charged.

![Phones](images/5-phones.png)

## How it is built

- **Next.js App Router**, exported as static pages. Every product page is prerendered.
- **Tailwind CSS 4**, with the palette and fonts as theme tokens in `src/app/globals.css`.
- **TypeScript**, strict. Mock data is typed and lives in one file, `src/lib/products.ts`.
- **Cart state** is one React context with a reducer (`src/lib/cart.ts`, `src/lib/CartProvider.tsx`). It is saved to localStorage and read after the first render, so the server and browser HTML match. A line is keyed by product, color and size. The badge, the cart and the totals all come from that one list. Saved data is checked before use.
- **No image files.** The kites are SVG components that take three sail colors.
- Works with a keyboard, on phones from 320 px wide, and holds still for people who turn off animation.

## Run it

```
npm install
npm run dev
npm test
```

`npm run build` writes the site to `out/`. Set `NEXT_PUBLIC_BASE_PATH` when it is served from a subfolder.

Built with Claude Code as a coding assistant. The fonts are Anybody and Instrument Sans from Google Fonts. The shop and its kites are invented; there was no client.
