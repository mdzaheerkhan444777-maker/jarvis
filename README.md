# VIONA — Fine Bangles & Modern Heirlooms

A high-jewellery luxury landing experience, storefront & admin panel built in **React (JavaScript / JSX)**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Supabase** (Auth + Postgres with Row Level Security).

## Live Production

- **Primary URL:** https://vionajewels.vercel.app/
- **Shop:** https://vionajewels.vercel.app/shop
- **Admin Panel:** https://vionajewels.vercel.app/admin

Hosted on **Vercel** (`vercel.json` handles Vite build + SPA rewrites + immutable `/assets` caching). Every merge to `main` auto-deploys to production with `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` configured across Production, Preview, and Development.

## Quick Start

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # production build → dist/
```

## Demo Accounts (seeded in Supabase)

| Role | Email | Password | Where |
|---|---|---|---|
| **Admin (Atelier)** | `admin@viona.in` | `Viona@123` | `/admin` |
| **Demo Patron (Customer)** | `demo@viona.in` | `Viona@123` | `/login` or during `/checkout` |

Every login screen also has a **1-Click Login** button for instant access.

## Storefront Features

- **Noir & Champagne Maison Theme** — obsidian noir (`#0B0908`), warm porcelain ivory (`#F8F5EF`), brushed champagne gold gradients, Cormorant Garamond (light 300–600 + italics) & Jost typography, bespoke dark-editorial campaign photography, and reduced-motion support.
- **Luxury Landing Page (`/`)** — full-viewport cinematic parallax hero under a transparent-to-smoked-glass navbar, maison manifesto, three staggered collection universes, animated-underline High-Jewellery Edit tabs, interactive 4-step atelier savoir-faire ritual, full-bleed bridal couture spotlight, auto-rotating patron letters (pauses on hover/focus), and a private-salon finale.
- **Private Concierge (`ConciergeModal`)** — book a Mumbai salon visit, video styling, or WhatsApp consultation with account pre-fill, Indian mobile validation, local request archive, reference code, and prefilled WhatsApp confirmation handoff.
- **Shop (`/shop`)** — URL-synced category filters, price slider, sorting, live search overlay.
- **Product detail (`/product/:id`)** — hover cursor-zoom, authentic Indian bangle sizing (`2.2`–`2.10`) + interactive size guide, pincode delivery estimator, accordions, related stack suggestions.
- **Shopping bag drawer** — spring slide-over, free insured shipping progress bar, keepsake gift-box toggle (+₹500), quantity controls, persistent `localStorage` cart & wishlist.
- **Login while ordering (`/checkout`)** — guests are greeted with an inline Sign In / Create Account step beside their order summary; the bag is preserved and checkout advances automatically on login. Authenticated patrons get a 3-step flow (Account → Delivery → Payment: UPI / Card / COD) with inline validation and saved address pre-fill.
- **Order confirmation & Account (`/order-success/:orderNumber`, `/account`)** — animated confirmation, visual fulfilment tracker, order history, wishlist, editable profile.

## Admin Panel (`/admin`)

Guarded by Supabase Auth + `profiles.role = 'admin'` (enforced with Postgres RLS via `public.is_admin()`).

- **Overview** — revenue, order count, AOV & low-stock KPIs; animated 14-day SVG revenue chart with hover tooltips; fulfilment pipeline; top-selling pieces; recent orders with inline status updates.
- **Orders** — filter by status, search by order/customer/city, slide-over order detail drawer, one-click fulfilment status progression.
- **Products** — add/edit/delete pieces, preset atelier photography + custom image URL, live storefront preview, inline stock `+/-`, homepage featured toggle.
- **Customers** — aggregated client book with order counts, lifetime spend, repeat patrons and latest order status.

## Supabase Setup

Environment variables live in `.env` (git-ignored — see `.env.example`):

```
VITE_SUPABASE_URL=https://<project-ref>.supabase.co
VITE_SUPABASE_ANON_KEY=<publishable-or-anon-key>
```

Tables created via migrations:
- `public.profiles` (`id`, `full_name`, `phone`, `role`)
- `public.products` (catalog, pricing, stock, sizes, featured flag)
- `public.orders` (`order_number`, `user_id`, customer & address JSONB, items JSONB, totals, status, payment method)

Security:
- `handle_new_user()` trigger creates a `customer` profile on signup.
- `is_admin()` `SECURITY DEFINER` function avoids RLS recursion.
- RLS: anyone can read products; only admins can mutate products; users can insert/read only their own orders; admins can read/update all orders; customers cannot elevate their own `role`.
- If `.env` is omitted, the app gracefully falls back to a fully working local demo mode.

## Connecting Real Payments

The payment step runs in demo mode (no real charge). To go live, create a Supabase Edge Function for Razorpay / Cashfree / Stripe, create the order server-side, verify the payment signature in a webhook, and flip the order status from `Pending` to `Confirmed`.

## Live Hosting on GitHub Pages

A ready-to-run workflow lives at `.github/workflows/deploy.yml` (auto-detects the `/jarvis/` base path via `actions/configure-pages` and includes SPA deep-link fallback via `public/404.html`).

1. Make the repository **Public** (Settings → General → Change visibility) — free GitHub Pages requires a public repo on personal accounts.
2. Go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. Push to `main` (or open **Actions → Deploy VIONA to GitHub Pages → Run workflow / Re-run jobs**).
4. Your live store will be served at `https://mdzaheerkhan444777-maker.github.io/jarvis/` (admin at `/jarvis/admin`).

Supabase Auth redirect URLs already allow `https://mdzaheerkhan444777-maker.github.io/**`.
