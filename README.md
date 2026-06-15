# Shree Ganesha Collection — Saree E-Commerce Store

A modern, mobile-first e-commerce site for a saree boutique, built with Next.js (App Router), Tailwind CSS, and a local SQLite database (via `@libsql/client` — no native build tools required).

## Tech Stack

- **Framework:** Next.js 16 (App Router, TypeScript)
- **Styling:** Tailwind CSS v4 — custom maroon / gold / saffron / cream theme
- **Database:** SQLite via `@libsql/client` (file-based, zero-config, auto-seeded on first run)
- **State:** React Context + localStorage for cart persistence
- **Icons:** lucide-react

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The SQLite database file (`shree-ganesha.db`) is created automatically and seeded with 15 sample sarees across all categories (Banarasi, Kanjivaram, Cotton, Silk, Party Wear) on first request.

## Admin Dashboard Login

The `/admin` dashboard and the order-viewing API are protected with a username and password (HTTP Basic Authentication).

**Default credentials (local development):**
- Username: `admin`
- Password: `ganesha123`

To change these, edit the file `.env.local` in the project root:

```
ADMIN_USER=your-username
ADMIN_PASSWORD=your-strong-password
```

Then restart the server (`Ctrl+C`, then `npm run dev`).

When you open `/admin` in your browser, it will show a login popup asking for this username and password. Customers browsing the store, adding to cart, and placing orders are **not** affected — only `/admin` and viewing the order list require login.

`.env.local` is excluded from version control (via `.gitignore`) so your password isn't accidentally shared if you upload this project to GitHub. When deploying to a hosting platform (e.g. Vercel), set `ADMIN_USER` and `ADMIN_PASSWORD` as environment variables in that platform's project settings instead.

## Production Build

```bash
npm run build
npm run start
```

## Features

- **Homepage:** Hero section, category banners, Trending / Best Sellers carousels, trust badges
- **Product Listing (`/products`):** Grid layout with discount badges, ratings, "Free Delivery" tags; filter & sort sidebar (mobile drawer) for category, fabric, color, price range, and sort order
- **Product Detail (`/products/[slug]`):** Image gallery, pricing with strikethrough MRP, quantity selector, Add to Cart / Buy Now, description, fabric care, related products
- **Cart:** Slide-out drawer + dedicated `/cart` page, quantity controls, savings summary, persisted in localStorage
- **Checkout (`/checkout`):** Shipping form (name, mobile, address, pincode) with validation, COD and mock UPI payment options, order summary
- **Order Success (`/order-success`):** Confirmation page with order ID
- **Admin Dashboard (`/admin`):** Hidden route to view all orders, customer details, items, totals, and update order status (Pending → Shipped → Delivered) with live stats

## Project Structure

```
src/
  app/
    page.tsx                  # Homepage
    products/page.tsx         # Product listing with filters
    products/[id]/page.tsx    # Product detail
    cart/page.tsx             # Cart page
    checkout/page.tsx         # Checkout form
    order-success/page.tsx    # Order confirmation
    admin/page.tsx            # Admin dashboard
    api/products/route.ts     # Products API (list + filters)
    api/products/[id]/route.ts
    api/orders/route.ts       # Orders API (create + list)
    api/orders/[id]/route.ts  # Order status update
  components/                 # Header, Footer, ProductCard, CartDrawer, FilterSidebar, etc.
  lib/
    db.ts                     # SQLite client + schema init + seeding
    seed-data.ts              # Sample saree products
    cart-context.tsx          # Cart state provider
    utils.ts                  # Helpers (formatPrice, row mapping)
  types/index.ts               # Shared TypeScript types
```

## Notes

- Product images use `picsum.photos` placeholders — replace `images` arrays in `src/lib/seed-data.ts` with real product photos for production use.
- To reset the database, simply delete `shree-ganesha.db`; it will be recreated and reseeded on the next request.
- Admin dashboard at `/admin` is unauthenticated in this demo — add auth before deploying publicly.
