# MAISON — Contemporary Luxury Fashion E-Commerce

**Elegance Beyond Seasons.**  
A flagship contemporary luxury fashion e-commerce experience designed and developed by **SEVONA Digital Studio**.

> **Demonstration Notice:** All brand information, garment names, INR prices, customer concierge details, and checkout flows on this website are fictional demonstration content created to showcase SEVONA's digital flagship capabilities. No real payments or orders are processed.

---

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 (Custom editorial typography with *Cormorant Garamond* & *DM Sans*)
- **Routing:** React Router v7
- **Animations:** Framer Motion (with `prefers-reduced-motion` support)
- **Icons:** Lucide React
- **Persistence:** Browser `localStorage` for shopping bag, wishlist, and demo order history

---

## Features

- **Editorial Homepage:** Full-screen luxury campaign hero, vertical *Autumn / Winter 2026* dark sidebar, transparent-to-solid sticky header, New Arrivals, Shop by Category, Campaign Feature, Featured Collections, Men/Women Editorial Split, House Manifesto, Asymmetric Lookbook, and Journal Subscription.
- **Complete 36-Piece Catalogue:** Curated across *Women* (10), *Men* (10), *Streetwear* (10), and *Accessories* (6) with locally stored, web-optimized `.webp` imagery.
- **Interactive Shopping Experience:** Real-time filtering by category, subcategory, size, colour, and price range, plus working sorting (`Recommended`, `Newest`, `Price Low–High`, `Price High–Low`).
- **Product Detail View:** Multi-angle gallery with thumbnail navigation, colour swatches, size validation, Size Guide modal, quantity controls, material/care accordions, and related silhouettes.
- **Persistent Cart & Wishlist:** Slide-over Shopping Bag drawer, dedicated `/cart` and `/wishlist` views, dynamic item counters, and `localStorage` persistence.
- **Simulated Checkout & Confirmation:** Validated contact and Indian PIN-code shipping form, order review step, fictional order reference generation (`MSN-2026-XXXXXX`), and Order Confirmation page.
- **Editorial Pages:** About / Heritage philosophy & timeline (`/heritage`), Seasonal Lookbook monograph (`/lookbook`), Collections showcase (`/collections`), Search (`/search`), and Client Concierge Contact + FAQs (`/contact`).

---

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

## Production Build & Preview

```bash
# Type-check and build for production
npm run build

# Preview the production build locally
npm run preview
```

---

## Git Setup & Vercel Deployment

### 1. Initialize & Push to GitHub

```bash
git init
git add .
git commit -m "feat: initial MAISON luxury e-commerce flagship by SEVONA"
git branch -M main
git remote add origin https://github.com/<your-username>/maison-sevona.git
git push -u origin main
```

### 2. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and click **Add New &rarr; Project**.
2. Import your `maison-sevona` repository.
3. Vercel will automatically detect **Vite** (`npm run build`, output directory `dist`).
4. Included `vercel.json` automatically configures SPA rewrites (`/(.*) -> /index.html`) so browser refreshes work cleanly on all nested routes (`/women`, `/product/:id`, `/checkout`, etc.).
5. Click **Deploy**.
