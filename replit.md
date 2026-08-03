# FlowCut

Asynchronous video production pipeline management system built on a State Machine Engine model.

## Stack

- **Backend**: Laravel 12 (PHP 8.2)
- **Frontend**: React 19 + TypeScript + Tailwind CSS v4 + Vite
- **Auth**: JWT (`tymon/jwt-auth`)
- **Database**: SQLite (default, zero-config) — can switch to MySQL/PostgreSQL via `.env`
- **Architecture**: State Machine pattern with Context Payload event sourcing

## How to run

The `dev-server` workflow starts the app:

```
php -S 0.0.0.0:5000 server.php
```

Frontend assets must be built first (`npm run build`). The built files are served from `public/build/`.

## First-time setup (already done)

```bash
composer install --optimize-autoloader
npm install
cp .env.example .env
php artisan key:generate
php artisan jwt:secret --force
touch database/database.sqlite
# Update DB_DATABASE in .env to absolute path
php artisan migrate --force
npm run build
```

## Demo credentials

- Email: `operator@flowcut.dev`
- Password: `password`

> **Note**: The demo user must be seeded. Run `php artisan db:seed` if no seeder exists yet, or register via the API.

## Key directories

- `app/` — Laravel controllers, models, enums, state machine services
- `resources/js/` — React TypeScript source (Components, Pages, Types)
- `resources/views/` — Blade entry template
- `routes/api.php` — REST API endpoints
- `routes/web.php` — Web routes (renders Blade/React SPA)
- `database/migrations/` — Schema (projects, state_histories, users, cache, jobs)

## User preferences
