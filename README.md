# MRKN — Move With Purpose

Frontend-only e-commerce site for MRKN, a premium Filipino lifestyle and running apparel brand. Movement for mental health, purchases for animal welfare.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Framer Motion
- lucide-react icons

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Notes

- **All data is static mock data** in `src/data/` — products, orders, FAQs, blog posts, events, and account info. There is no backend, database, or API; forms and cart/wishlist state are UI-only.
- **Images are grayscale placeholders** served via picsum.photos through the `img(seed, w, h)` helper in `src/lib/utils.ts`. Swap that single function to point at real brand photography later.

## Deploy

Push to a Git repo and import into [Vercel](https://vercel.com) — Next.js is auto-detected, no configuration needed.
