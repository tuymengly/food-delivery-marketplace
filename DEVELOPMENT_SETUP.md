# Development Setup

The code stays in three folders, while local development and the root
production Docker image expose it through one browser origin.

| App                  | Folder               | Tech             | URL                     |
|----------------------|-----------------------|------------------|-------------------------|
| Browser entry URL    | Customer and admin   | React + Vite     | http://127.0.0.1:5174  |
| API internal target  | `backend/`            | Laravel          | proxied under `/api`    |
| Admin internal target| `admin-restaurant/`   | React + Vite     | proxied under `/admin`  |

Ports are pinned (not auto-assigned) in each app's config, so they stay
consistent across machines: `customer-frontend/vite.config.js` and
`admin-restaurant/vite.config.js` both set an explicit `server.port`.

## Prerequisites

- PHP 8.2+ and Composer, on your `PATH`
- Node.js 18+ and npm
- A database matching `backend/.env` (this repo currently targets PostgreSQL —
  see `DB_CONNECTION`/`DB_DATABASE` in `backend/.env`). The dev servers will
  still *start* without it; only DB-backed API calls need it running.

## First-time setup (after cloning)

```bash
# 1. Install the root dev-orchestrator's own tooling (concurrently)
npm install

# 2. Install dependencies for all three apps in one go
npm run setup
```

`npm run setup` runs `composer install` in `backend/` and `npm install` in
both frontend folders — equivalent to doing it manually in three terminals.

Then finish Laravel's normal one-time environment setup (this part isn't
scripted on purpose, since it touches your local `.env`/database and
shouldn't run unattended):

```bash
cd backend
copy .env.example .env      # only if backend/.env doesn't exist yet
php artisan key:generate
php artisan migrate
cd ..
```

## Start everything

From the project root:

```bash
npm run dev
```

This runs the backend and both frontends together in one terminal, each
line tagged and colored by name (`BACKEND` / `CUSTOMER` / `ADMIN`).

**Press Ctrl+C once to stop all three.** It also uses `concurrently`'s
`--kill-others`, so if one process crashes, the other two are stopped
automatically instead of being left running.

## Single URL

Open **http://127.0.0.1:5174** for the customer site, login, and all roles.
The dev proxy routes `/api` to Laravel, `/admin` to the admin portal, and the
restaurant/rider routes to that same portal. Do not open the internal ports in
the browser.

For one production host, deploy the repository-root `Dockerfile`. It serves
the customer site at `/`, the admin portal under `/admin`, and Laravel under
`/api` on the same host. Provide `VITE_CLOUDINARY_CLOUD_NAME` and
`VITE_CLOUDINARY_UPLOAD_PRESET` as Docker build args if uploads are enabled.
`backend/Dockerfile` remains an API-only image.

## VS Code alternative

A `.vscode/tasks.json` is included with a **"Run Full Stack (all 3 apps)"**
task. In VS Code: `Terminal → Run Task… → Run Full Stack (all 3 apps)`. Each
app opens in its own dedicated integrated-terminal panel instead of one
merged terminal — useful if you want to scroll each app's logs separately.
Stop each panel individually (its trash-can/stop icon, or Ctrl+C in that
panel) when done.

## Troubleshooting

- **"Port already in use" on startup**: something else is already bound to
  8000/5173/5174. Find and stop it, e.g. on Windows:
  ```powershell
  netstat -ano | findstr :5173
  taskkill /PID <pid> /F
  ```
- **`php` not found**: make sure your PHP install (e.g. XAMPP's
  `php.exe`) is on `PATH` — check with `php -v`.
- **The site loads but has no menu data**: the database needs restaurant and
  food rows. Add local sample content with
  `cd backend; php artisan db:seed --class=LocalDemoMarketplaceSeeder`.
- **Only running the backend's own tooling**: `backend/composer.json` still
  has its own `composer run dev` (Laravel serve + queue + logs). That's
  independent of this root script and unaffected by it.
