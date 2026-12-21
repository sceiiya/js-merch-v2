# JS Merch V2

Modern remake of [JS Merch](https://github.com/sceiiya/js-merch), a CRUD ecommerce demo originally built with PHP and MySQL.

This version is a static single-page app ready for Vercel. Catalog, cart, checkout, customer accounts, OTP verification, and the DJS Admin dashboard all persist in the browser with `localStorage`.

## Demo accounts

- Customer: `Jayfourth` / `Jaypass`
- Admin: `admin` / `admin` at `/admin`

New registrations show the OTP on the verification page because email delivery is simulated.

## Scripts

```bash
pnpm install
pnpm dev
pnpm build
```

Use **Reset Demo Data** on the admin dashboard to restore the original seed records.
