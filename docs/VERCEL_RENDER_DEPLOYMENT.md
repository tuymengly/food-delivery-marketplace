# Vercel and Render deployment

Deploy the two Vite apps as separate Vercel projects, with root directories
`customer-frontend` and `admin-restaurant`. Set `VITE_API_BASE_URL` to the
public HTTPS Laravel API URL, including `/api`. Set `VITE_ADMIN_APP_URL` on
the customer project and `VITE_CUSTOMER_APP_URL` on the admin project to
their corresponding public origins. Vite embeds these values at build time,
so redeploy after changing them.

On the Render backend, set `CUSTOMER_APP_URL`, `ADMIN_APP_URL` and
`CORS_ALLOWED_ORIGINS` to the exact frontend origins. Keep the PostgreSQL
connection in Render's secret environment variables. The API requires a
shared cache and session store for one-time sign-in codes and Google OAuth
state. The default database stores require the existing cache and sessions
tables. Check the schema before running migrations on an existing database.

Configure a real mail transport and verified sender for registration and
password-reset emails. Google sign-in additionally requires
`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` and a registered
`GOOGLE_REDIRECT_URI` pointing to `/api/auth/google/callback` on the API.
Image uploads require Cloudinary configuration. Never put provider secrets in
`VITE_` variables, which are exposed to browsers.

Deploy the backend and both frontends together when introducing changes to the
sign-in handoff protocol. Old links containing bearer tokens no longer work.
After deployment, check a direct customer route, the API CORS preflight, and
sign-in across both portals.
