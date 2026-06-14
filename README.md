# Austin's best tacos

A small taco kitchen & delivery website built with **Next.js 16 (App Router)**,
**TypeScript**, and **Tailwind CSS**. The menu has two signature tacos with
customizable toppings — diners toggle the default toppings off or add extras
from the catalog before adding each taco to their order. A client-side cart
(saved to `localStorage`) holds each configured taco as its own line, so the
same taco can be ordered more than once with different toppings.

## Project structure

```
app/
  layout.tsx        Root layout: fonts, header, footer, cart provider
  page.tsx          Home page (hero, how it works, featured tacos)
  menu/page.tsx      Full taco menu
  cart/page.tsx      Order summary / checkout placeholder
  about/page.tsx     Delivery area, hours, FAQ
  globals.css        Tailwind + the "order ticket" card styling
components/
  Header.tsx, Footer.tsx, Hero.tsx, TacoCard.tsx, WaveDivider.tsx, CartContext.tsx
data/
  tacos.ts           Menu data + topping catalog (toppings, defaultToppings, price)
```

## Getting started locally

Requires Node.js 20.9+ (Node 24 LTS recommended).

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Images

Taco photos are loaded from Unsplash (`images.unsplash.com`) via
`next/image`, configured in `next.config.mjs`. Swap any URL in
`data/tacos.ts` or the hero/about pages for your own photos -- if you host
images yourself, add the file to `public/` and reference it with a path like
`/my-taco.jpg`.

## Editing the menu

All taco data lives in `data/tacos.ts`. Each entry has a `slug`, `name`,
`description`, a `toppings` list (the toppings featured for that taco),
`defaultToppings` (the subset switched on by default), a `price`, an optional
`tag` (`"Popular" | "Spicy" | "Vegetarian" | "New"`), and an `image` URL. The
shared `allToppings` catalog backs the "Add extras" choices — any catalog
topping a taco doesn't already feature is offered as an extra. Add, remove, or
edit entries and the menu page / homepage / cart update automatically.

## Deploying to Vercel

This project is ready for Vercel's free tier with zero configuration:

1. Push this repository to GitHub (see below).
2. In Vercel, choose **Add New Project** and import the GitHub repo.
3. Vercel auto-detects Next.js -- leave the default build command
   (`next build`) and output settings as-is.
4. Click **Deploy**. Every push to your default branch will trigger a new
   deployment via Vercel's CI/CD.

## Pushing to GitHub

From inside this project folder:

```bash
git init
git add .
git commit -m "Initial commit: Austin's best tacos site"
git branch -M main
git remote add origin https://github.com/sasha-potapov/tacos.git
git push -u origin main
```

(Create the empty `tacos` repository on GitHub first, without a README, so
the push above doesn't conflict.)

## Notes / next steps

- The "Place order" button on the cart page clears the cart and shows a
  confirmation screen -- there's no backend yet. To take real orders, wire
  this up to an API route, email service, or order-management tool.
- Tailwind theme colors (`ocean`, `chili`, `cream`, `charcoal`) and fonts
  (Fraunces + Plus Jakarta Sans) are defined in `tailwind.config.ts` and
  `app/layout.tsx`.
