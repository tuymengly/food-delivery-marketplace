# Admin, Restaurant, and Rider Portal

This React + Vite app contains the admin, restaurant-owner, and rider dashboards.
It receives signed-in sessions from the customer site; it does not have a
separate login page.

## Deploying this folder to Vercel

Create a Vercel project with `admin-restaurant` as its Root Directory. Use the
Vite framework preset, `npm run build` as the Build Command, and `dist` as the
Output Directory. The Vercel build uses `/` for static assets and rewrites
dashboard URLs such as `/admin/dashboard` back to the SPA entry page.

Set these Vercel environment variables for Production, Preview, and Development
as needed:

| Variable | Value |
| --- | --- |
| `VITE_API_BASE_URL` | Public Laravel API URL ending in `/api` |
| `VITE_CUSTOMER_APP_URL` | Public customer-site URL, without a trailing slash |

The customer-site project must set `VITE_ADMIN_APP_URL` to this Vercel
deployment's public URL so successful admin, restaurant, and rider sign-ins are
handed off to the right dashboard. Redeploy each project after changing its
environment variables. The Laravel deployment must also allow both frontend
origins in CORS (set its `ADMIN_APP_URL` and `CUSTOMER_APP_URL`, or
`CORS_ALLOWED_ORIGINS`) so the browser can verify the handed-off token.

For the combined Docker deployment, leave `VITE_CUSTOMER_APP_URL` blank and use
`/api` as `VITE_API_BASE_URL`; that setup serves this app under `/admin` on the
same host as the customer site and Laravel.

## Local development

```bash
npm install
npm run dev
```

The app's local Vite server runs on port `5173` and uses `/admin/` as its asset
base to match the repository's combined local setup.
