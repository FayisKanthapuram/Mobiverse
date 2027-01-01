# Mobiverse

Mobiverse is a server-rendered e-commerce application built with Node.js, Express, MongoDB, and EJS. It provides a customer storefront and a separate administration area for managing the catalog, orders, promotions, and customers.

## Features

### Storefront

- Customer registration with email OTP verification, login, password recovery, and Google OAuth
- Product browsing, product details, reviews, and brand based catalog management
- Shopping cart, wishlist, saved addresses, and checkout
- Cash on delivery, wallet, and Razorpay payment options
- Order history, order details, invoices, and return requests
- Customer wallet, referral program, and account profile management

### Administration

- Dashboard and customer management
- Product, brand, and banner management
- Coupon and offer management
- Order status and return request management
- Referral management and sales reports with spreadsheet export

## Technology

- Node.js (20 or later recommended) and Express 5
- MongoDB with Mongoose
- EJS templates and Express sessions stored in MongoDB
- Passport.js for Google OAuth
- Cloudinary for uploaded images
- Razorpay for online payments
- Nodemailer for transactional email
- Tailwind CSS for styling

## Requirements

- Node.js 20+
- npm
- A MongoDB database (local or MongoDB Atlas)
- Credentials for the third-party services you plan to use: Google OAuth, Cloudinary, Razorpay, and SMTP

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a local environment file from the example:

   ```bash
   cp .env.example .env
   ```

3. Set the values in `.env`. Use the same MongoDB URI for the application and its session store. Use Razorpay test credentials during local development.

   | Variable | Purpose |
   | --- | --- |
   | `NODE_ENV` | Runtime environment, such as `development` or `production` |
   | `PORT` | HTTP port; defaults to `3000` |
   | `MONGO_URI` | MongoDB connection string |
   | `SECRET` | Secret used to sign Express session cookies |
   | `GOOGLE_CLIENT_ID` | Google OAuth client ID |
   | `GOOGLE_CLIENT_SECRET` | Google OAuth client secret |
   | `GOOGLE_CALLBACK_URL` | OAuth callback URL; for local development use `http://localhost:3000/auth/google/callback` and register it in Google Cloud Console |
   | `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
   | `CLOUDINARY_API_KEY` | Cloudinary API key |
   | `CLOUDINARY_API_SECRET` | Cloudinary API secret |
   | `RAZORPAY_KEY_ID` | Razorpay key ID |
   | `RAZORPAY_KEY_SECRET` | Razorpay key secret |
   | `NODEMAILER_EMAIL` | SMTP account email address |
   | `NODEMAILER_PASSWORD` | SMTP password or app password |

   `GOOGLE_CALLBACK_URL` must exactly match an authorized redirect URI in your Google OAuth client settings. Keep `.env` private; it contains credentials and is excluded from Git.

4. Start the application:

   ```bash
   npm run dev
   ```

   Or run in normal mode:

   ```bash
   npm start
   ```

   Open `http://localhost:3000` for the storefront. The administration area is mounted at `/admin`.

## Available scripts

| Command | Description |
| --- | --- |
| `npm start` | Start the application with Node.js |
| `npm run dev` | Start the application with Nodemon |
| `npm run watch:css` | Rebuild Tailwind CSS when source styles change |

## Project layout

```text
src/
  config/          Database and third-party service configuration
  modules/         Feature modules (auth, products, orders, wallet, admin, etc.)
  shared/          Shared middleware, routes, utilities, and constants
  app.js           Express app and middleware setup
  main.js          Database connection and HTTP server startup
public/            Static CSS and browser-side JavaScript
views/             EJS templates for storefront and administration
```

The code is organized by feature. Most modules contain route, controller, service, repository, and model files as appropriate.

## Configuration notes

- MongoDB must be reachable before the application can use database-backed features and sessions.
- Image uploads use Cloudinary. Configure all three Cloudinary variables before using upload flows.
- Email OTP and recovery flows use the configured Nodemailer account.
- Razorpay checkout and wallet top-ups require valid Razorpay keys; use test keys while developing.
- The CSS watcher is optional if you are not changing Tailwind source styles.

## Development status

This repository does not currently define automated test or lint scripts in `package.json`.
