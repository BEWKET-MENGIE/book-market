
# My Book Store

A React and Vite storefront for browsing the backend book catalog, checking out,
and paying through Chapa's hosted checkout.

## Technologies

- React
- JavaScript
- Vite
- CSS
- Browser localStorage

## Requirements

- Node.js
- npm
- Git

## Installation

Clone the repository or open the project directory.

Install dependencies:

```bash
npm install
```

Create a local `.env` file:

```dotenv
VITE_API_URL=http://localhost:3000/api
```

Start the development server:

```bash
npm run dev
```

## Available features

- Book catalog
- Search by title, author, and description
- Category filtering
- Book details
- Add and remove cart items
- Quantity and subtotal calculations
- Persistent cart
- Wishlist
- Checkout form validation
- Login and registration form interfaces
- Order history interface

## Backend setup

The backend API must be running at the URL configured in `VITE_API_URL`.
In `backend/.env`, set `GOOGLE_BOOKS_API_KEY` from a Google Cloud project where
the Books API is enabled and has quota. Then seed the catalog from the backend:

```bash
cd ../backend
npm run db:seed
```

This fetches Google Books metadata and cover URLs, and adds the Amharic and
English Ethiopian Orthodox Bible editions. Without a configured key, the Bible
listings are seeded without Google Books covers.

Customers are redirected to Chapa's hosted checkout to choose a payment
option enabled for the merchant account. Direct CBE or Telebirr integrations
require separate merchant credentials.

## Production build

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Notes

Prices and stock are managed by the backend catalog. Verify them before
accepting production orders.
