# Luma

Luma is a responsive e-commerce storefront prototype for discovering and buying
curated everyday products. It is built with React and Vite.

## Features

- Browse products loaded from the Fake Store API and DummyJSON.
- Search the catalog, filter by category, and sort by rating or price.
- Add products to a cart, change quantities, and remove items.
- Keep cart contents in browser local storage between visits.
- Review order totals and view a UPI QR code on the checkout page.
- Use the storefront on desktop and mobile screen sizes.

## Getting started

Requirements: Node.js and npm.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. To view the development server from another
device on the same network, run:

```sh
npm run dev -- --host 0.0.0.0
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Create a production build in `dist`. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run ESLint. |

## Notes

The product catalog depends on the Fake Store API and DummyJSON being reachable.
Checkout is a demonstration only: the UPI QR code is generated from the
configured payee details, and the payment button does not process or verify a
real payment.