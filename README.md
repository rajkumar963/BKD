# BKD grocery storefront

This Next.js Pages Router application uses Tailwind CSS. Locally it runs through a small Express server. MongoDB stores the product catalog and branch directory. The shopping basket and selected branch persist in the shopper’s browser.

## Run locally

Use Node.js 22.12 or newer and start MongoDB. From this directory run:

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:3000. The default connection is `mongodb://127.0.0.1:27017/bkd_storefront`. For another database or port, copy `.env.example` to `.env` here and set the desired values. Include the database name in the MongoDB URI. At startup the server adds missing sample records and missing fields. Values you have edited in MongoDB are kept.

## Production build

```sh
npm run build
npm start
```

Set `HOST=0.0.0.0` when the application needs to accept external connections. The database must be reachable at runtime.

## Deploy on Vercel

Vercel runs the Next.js pages and `pages/api` directly and does not use `server/index.mjs`. Set `MONGODB_URI` in the project's environment variables to a hosted MongoDB (for example Atlas), including the database name, then redeploy. The database must allow connections from Vercel. Without `MONGODB_URI` the site shows the catalog in `server/catalog.mjs` and checkout asks shoppers to call the store.

## Pages

Home, categories, product, search, offers, saved items, checkout, order requests, journal, stores, help, delivery charges, about and privacy. Every page renders on the server with data from `server/db.mjs`.

## Where to edit

- Products, pack sizes and stores: `server/catalog.mjs` for new records, or MongoDB for existing ones. Startup never overwrites stored values.
- Articles: `content/journal.js`. Help answers: `content/help.js`.
- Styles: `styles/site.css` for pages, `styles/globals.css` for the base and hero.
- Image sources: `IMAGE-CREDITS.md`.

## Delivery charges

Charges, free delivery limits and the 10 km limit are in `ZONES` in `lib/delivery.mjs`. The browser shows an estimate and the server calculates the amount saved with the order. Distance is the straight line between the store and the PIN code centre (or the shared location) multiplied by 1.3. PIN code positions are in `lib/pincodes.mjs`. Store positions are in `server/catalog.mjs` for new records, or in MongoDB (`lat`, `lng`) after the first start. Sharing a location needs HTTPS on a live site.

## Orders

Checkout sends `POST /api/orders`. The server validates the details, reads prices from MongoDB and saves the request in the `orders` collection. The shopper gets a reference number and calls the store to confirm. There is no payment, staff dashboard or automatic notification, so staff must look up requests in MongoDB. Prices and images are illustrative.

Set `NEXT_DIST_DIR` for both build and start to keep a test build apart from the live one.
