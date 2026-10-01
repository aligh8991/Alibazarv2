# علی‌بازار (AliBazar)

Mock storefront for premium Iranian produce and handwoven carpets.  
Next.js 15 App Router · React 18 · TypeScript · Tailwind 3 · bilingual fa (RTL) / en (LTR).

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000 — default locale is Persian (`/fa`).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Start production server |
| `npx tsc --noEmit` | Type-check |

## Structure highlights

- `config/site.ts` — single source for contact, flags, free-shipping threshold, discount codes. **No invented business facts elsewhere.**
- `data/products.ts` — exactly **one placeholder product per category** (12 total). Ratings/reviews are 0; stars are hidden when `reviewCount === 0`.
- `locales/fa.json` & `en.json` — key-for-key identical dictionaries.
- Routes under `app/[locale]/…` preserve the fa/en structure.

## Design system (Phase 2)

- Deep forest green (`#16301F`) — brand, header/footer, **primary** buttons only.
- Warm ivory (`#FBF8F1`) — page background; white cards.
- Antique gold (`#B08D3C` / darker `#8A6A1F`) — hairlines, icons, focus rings. **Never for buttons.**
- Burgundy (`#7A1F26`) — accent only (sale badge, wishlist heart, errors). < 5 % of any screen.
- Universal `Button` / `ButtonLink`: primary | secondary | tertiary | destructive.

## What is mocked

- Catalog is placeholders only.
- Cart & wishlist use `localStorage`.
- Orders stored via a temporary localStorage adapter behind an `OrdersRepository`-style interface (`lib/orders/storage.ts`).
- Payment gateway is a mock (`lib/payments` can be extended with a Zarinpal interface).
- Trust badges / “batch tested” / “direct from farmers” claims are behind flags in `config/site.ts` (OFF by default).

## Cloudflare Workers

The project is intended for Cloudflare Workers deployment (no Node-only APIs in the critical path).  
Use `@cloudflare/next-on-pages` or the official Cloudflare OpenNext adapter for production.

## Brand spelling

Always **علی‌بازار** (with half-space U+200C) in Persian copy and logo.

## License

Private / demo — not for production use without real content, payments, and compliance review.
