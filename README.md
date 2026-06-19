# Nestify — Client

React (Vite) + Tailwind CSS frontend for the Nestify rental platform.

**Live URL:** _add your deployed Vercel URL here after deployment_

## Key Features

- Firebase Authentication: email/password registration & login, plus Google sign-in
- Reload-safe private/role-protected routes (no incorrect redirect to login on refresh)
- Home page with animated hero search, featured listings, reviews, and stats
- Backend-driven search, filter, sort, and pagination on the All Properties page
- Property details page with image gallery, favorites, booking modal, and reviews
- Stripe Elements checkout flow; booking is only saved after payment succeeds
- Tenant, Owner, and Admin dashboards with role-based sidebar navigation
- Owner earnings chart (Recharts) and downloadable PDF earnings report (jsPDF)
- Light/dark theme toggle persisted to local storage

## NPM Packages Used

`react`, `react-dom`, `react-router-dom`, `axios`, `firebase`, `framer-motion`,
`@stripe/react-stripe-js`, `@stripe/stripe-js`, `recharts`, `jspdf`, `jspdf-autotable`,
`react-hot-toast`, `react-icons`, `sweetalert2`, `tailwindcss` (dev)

## 1. Install dependencies

```bash
cd client
npm install
```

## 2. Configure environment variables

Copy the example file and fill in your own values:

```bash
cp .env.example .env
```

| Variable | Description |
|---|---|
| `VITE_API_URL` | Your server's base URL (e.g. `http://localhost:5000`) |
| `VITE_FIREBASE_API_KEY` | From your Firebase project settings |
| `VITE_FIREBASE_AUTH_DOMAIN` | From your Firebase project settings |
| `VITE_FIREBASE_PROJECT_ID` | From your Firebase project settings |
| `VITE_FIREBASE_STORAGE_BUCKET` | From your Firebase project settings |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | From your Firebase project settings |
| `VITE_FIREBASE_APP_ID` | From your Firebase project settings |
| `VITE_IMGBB_API_KEY` | From your ImgBB account (used for image uploads) |
| `VITE_STRIPE_PUBLISHABLE_KEY` | Your Stripe **publishable** test key (starts with `pk_test_`) |

## 3. Run locally

```bash
npm run dev
```

The app will be available at `http://localhost:5173`. Make sure your server is also
running and that `http://localhost:5173` is included in the server's `CLIENT_URLS`.

## Deployment (Vercel)

1. Push this `client` folder to its own GitHub repository.
2. In Vercel, "Import Project" from that repository (Vite is auto-detected).
3. Add all variables from `.env.example` under Project Settings → Environment
   Variables (with your real values, including your deployed server's URL for
   `VITE_API_URL`).
4. Deploy. After deploying, go back to your server's Vercel environment variables and
   add this client's live URL to `CLIENT_URLS`, then redeploy the server.

## Folder Structure

```
client/
├── src/
│   ├── api/          → axios instances (public + token-attached)
│   ├── components/    → shared UI components
│   ├── contexts/        → Auth & Theme providers
│   ├── firebase/          → Firebase config
│   ├── hooks/               → useAuth, useRole, useTheme, useAxiosSecure
│   ├── layouts/                → MainLayout, DashboardLayout
│   ├── pages/                    → Home, AllProperties, PropertyDetails, Payment,
│   │                                Auth, ErrorPage, Dashboard (Tenant/Owner/Admin)
│   ├── routes/                      → Router, PrivateRoute, RoleRoute
│   └── utils/                          → ImgBB image upload helper
```
