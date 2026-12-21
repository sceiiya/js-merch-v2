# JS Merch V2

A modern single-page remake of [JS Merch](https://github.com/sceiiya/js-merch), a CRUD e-commerce demo originally built with PHP and MySQL. The catalog, cart, checkout, customer accounts, OTP verification, and the admin dashboard all persist in the browser with `localStorage`.

**Live demo:** https://js-merch-v2.vercel.app

## Key Features

### Customer storefront
- **Registration and login (`/register`, `/login`)** with OTP verification (`/otp`); email delivery is simulated, so the OTP is shown on the verification page
- **Catalog (`/`):** browse products (login required)
- **Product detail (`/product/:productId`):** view a product's name, description, price, and stock, then add it to the cart
- **Cart (`/cart`):** manage items and check out with GCASH or Cash on Delivery, entering delivery address and contact number
- Protected customer routes redirect to `/login` when not signed in

### Admin dashboard (`/admin`)
- Separate admin login
- **Dashboard (`/admin/dashboard`):** CSV reports (product and sales) and **Reset Demo Data** to restore the original seed records
- **Manage listings (`/admin/listing`)**, **orders (`/admin/orders`)**, **clients (`/admin/clients`)**, and **colleagues (`/admin/colleague`)**
- **Grant admin access (`/admin/give-access`)**

### Compatibility
- Legacy `.php` URLs (`/login.php`, `/register.php`, `/OTP.php`, `/index.php`, `/cart.php`, `/admin/give_admin_access`) redirect to their new routes

## Demo Accounts

| Area | Username | Password |
|------|----------|----------|
| Customer | `Jayfourth` | `Jaypass` |
| Admin (`/admin`) | `admin` | `admin` |

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4 (`@tailwindcss/vite`)
- React Router
- `localStorage` store pre-seeded with demo data
- oxlint for linting
- Deployed on Vercel (SPA rewrites via `vercel.json`)

## Local Development

Requires Node.js 18+ and pnpm.

```bash
git clone https://github.com/sceiiya/js-merch-v2.git
cd js-merch-v2
git checkout prime

pnpm install
pnpm dev
```

## Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `pnpm dev` | `vite` | Start the development server |
| `pnpm build` | `tsc -b && vite build` | Type-check and build to `dist/` |
| `pnpm preview` | `vite preview` | Preview the production build |
| `pnpm lint` | `oxlint` | Run the linter |

## Environment Variables

None required.
