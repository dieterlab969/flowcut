# FlowCut — Developer Setup Manual

**Stack:** Laravel 12 · PHP 8.2 · SQLite (dev) / MySQL (prod) · React 19 · Vite 7 · TypeScript · Tailwind v4  
**Auth:** JWT (`tymon/jwt-auth`)  
**One-command bootstrap:** `composer setup`

Platform-specific prerequisites → [`setup_macos.md`](setup_macos.md) · [`setup_ubuntu.md`](setup_ubuntu.md)

---

## Architecture

```
Browser
  └─ React SPA (Vite build served from public/build/)
       └─ Axios → Laravel API (PHP built-in server / Nginx)
                    └─ SQLite (dev) or MySQL (prod)
```

| Layer | Tech |
|---|---|
| Frontend | React 19, TypeScript, Tailwind v4, react-router-dom v7, react-i18next |
| Backend | Laravel 12, PHP 8.2, tymon/jwt-auth |
| Database | SQLite (dev, zero-config) · MySQL (prod / local parity) |
| Build tool | Vite 7 |

---

## Prerequisites

| Tool | Min version | Check |
|---|---|---|
| PHP | 8.2 | `php -v` |
| Composer | 2.x | `composer -V` |
| Node.js | 20 | `node -v` |
| npm | 9 | `npm -v` |
| Git | 2.x | `git --version` |

Required PHP extensions: `pdo_sqlite`, `mbstring`, `xml`, `curl`, `openssl`, `json`, `fileinfo`, `bcmath`  
For MySQL: also `pdo_mysql`

---

## Quick start (SQLite — zero config)

```bash
git clone <repo-url> flowcut && cd flowcut
composer setup
php -S 0.0.0.0:5000 server.php
```

Open **http://localhost:5000** and sign in with the demo account:

| Field | Value |
|---|---|
| Email | `operator@flowcut.dev` |
| Password | `password` |

That's it. The three commands above are everything.

---

## What `composer setup` does

`composer setup` is a single script defined in `composer.json` that runs these steps in order:

| Step | What happens |
|---|---|
| Copy `.env` | Copies `.env.example` → `.env` (skipped if `.env` already exists) |
| SQLite init | Creates `database/database.sqlite` and writes the absolute path into `.env` |
| `key:generate` | Generates `APP_KEY` |
| `jwt:secret` | Generates `JWT_SECRET` |
| Cache clear | Clears config, route, and app cache |
| `migrate --force` | Runs all database migrations |
| `db:seed --force` | Seeds the demo operator and sample projects |
| `npm install` | Installs JS dependencies |
| `npm run build` | Compiles frontend assets into `public/build/` |

Re-running `composer setup` on an existing install is safe — it skips `.env` copy and uses `--force` on migrations/seeds.

---

## Running the app

### Development server (default)

```bash
php -S 0.0.0.0:5000 server.php
```

The built-in PHP server serves the pre-compiled SPA from `public/build/`. This matches the `dev-server` workflow.

### Frontend hot-reload (when editing React/TS)

Open two terminals:

```bash
# Terminal 1 — PHP backend
php -S 0.0.0.0:5000 server.php

# Terminal 2 — Vite dev server (HMR)
npm run dev
```

Or use the all-in-one composer script:

```bash
composer dev
```

This runs the PHP server, Vite, and Laravel Pail log viewer concurrently.

---

## Optional: MySQL instead of SQLite

For local parity with production, switch to MySQL after creating a database:

```sql
CREATE DATABASE flowcut CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'flowcut'@'localhost' IDENTIFIED BY 'secret';
GRANT ALL PRIVILEGES ON flowcut.* TO 'flowcut'@'localhost';
```

Update `.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=flowcut
DB_USERNAME=flowcut
DB_PASSWORD=secret
```

Then re-run the database steps:

```bash
php artisan migrate:fresh --seed
```

---

## Verifying your setup

```bash
# Laravel boots
php artisan --version

# Migrations ran
php artisan migrate:status

# JWT secret is set
grep JWT_SECRET .env

# API responds
curl -s http://localhost:5000/up

# Login works
curl -s -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"operator@flowcut.dev","password":"password"}' \
  | grep -o '"token_type":"bearer"'
```

---

## API endpoints

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/api/v1/auth/register` | — | Register operator |
| POST | `/api/v1/auth/login` | — | Login → JWT |
| POST | `/api/v1/auth/logout` | ✓ | Invalidate token |
| POST | `/api/v1/auth/refresh` | ✓ | Refresh JWT |
| GET | `/api/v1/auth/me` | ✓ | Current user |
| GET | `/api/v1/projects` | ✓ | List projects |
| POST | `/api/v1/projects` | ✓ | Create project |
| GET | `/api/v1/projects/{id}` | ✓ | Project detail + history |
| POST | `/api/v1/projects/{id}/claim` | ✓ | Claim shift |
| POST | `/api/v1/projects/{id}/shift-submit` | ✓ | Submit shift, advance state |
| GET | `/api/v1/projects/{id}/history` | ✓ | Full handover log |

---

## Troubleshooting

### `php artisan migrate` fails — SQLite file not found

```bash
touch database/database.sqlite
# Then set DB_DATABASE to the absolute path in .env
php artisan config:clear
php artisan migrate --force
```

### JWT error: "Could not decode token" or blank `JWT_SECRET`

```bash
php artisan jwt:secret --force
php artisan config:clear
```

### Blank page / asset 404s

Assets must be compiled before the PHP server can serve them:

```bash
npm run build
```

### Autoload / class-not-found errors

```bash
composer dump-autoload
php artisan optimize:clear
```

### Storage / cache permission denied

```bash
chmod -R 775 storage bootstrap/cache
```

---

## Daily dev workflow

```bash
# Pull latest
git pull origin main

# Apply any new migrations
php artisan migrate

# Rebuild assets if JS/CSS changed
npm run build

# Start server
php -S 0.0.0.0:5000 server.php
```

### Useful commands

| Task | Command |
|---|---|
| Run tests | `php artisan test` |
| Fresh DB + seed | `php artisan migrate:fresh --seed` |
| Clear all caches | `php artisan optimize:clear` |
| Lint PHP | `./vendor/bin/pint` |
| Build assets | `npm run build` |
| Full re-bootstrap | `composer setup` |
