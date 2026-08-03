#!/usr/bin/env bash
# FlowCut — Replit bootstrap script
# Runs on every workflow start; skips steps that are already done.
set -e

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

# ── 1. PHP dependencies ────────────────────────────────────────────────────────
if [ ! -f vendor/autoload.php ]; then
  echo "[bootstrap] Installing Composer dependencies…"
  composer install --optimize-autoloader --no-interaction
fi

# ── 2. Node dependencies ───────────────────────────────────────────────────────
if [ ! -d node_modules ]; then
  echo "[bootstrap] Installing npm dependencies…"
  npm install --silent
fi

# ── 3. Environment file ────────────────────────────────────────────────────────
if [ ! -f .env ]; then
  echo "[bootstrap] Creating .env from .env.example…"
  cp .env.example .env

  # Apply Replit-specific overrides (APP_URL, ASSET_URL)
  if [ -f .env.replit ]; then
    grep -v '^#' .env.replit | grep -v '^$' | while IFS= read -r line; do
      key=$(echo "$line" | cut -d= -f1)
      if grep -q "^${key}=" .env 2>/dev/null; then
        sed -i "s|^${key}=.*|${line}|" .env
      else
        echo "$line" >> .env
      fi
    done
  fi

  # Point SQLite to the absolute path
  sed -i "s|DB_DATABASE=.*|DB_DATABASE=${ROOT}/database/database.sqlite|" .env
fi

# ── 4. APP_KEY ─────────────────────────────────────────────────────────────────
if grep -q '^APP_KEY=$' .env 2>/dev/null; then
  echo "[bootstrap] Generating application key…"
  php artisan key:generate --ansi
fi

# ── 5. JWT secret ──────────────────────────────────────────────────────────────
if grep -q '^JWT_SECRET=$' .env 2>/dev/null; then
  echo "[bootstrap] Generating JWT secret…"
  php artisan jwt:secret --force --ansi
fi

# ── 6. SQLite database ─────────────────────────────────────────────────────────
DB_PATH=$(grep '^DB_DATABASE=' .env | cut -d= -f2-)
if [ -n "$DB_PATH" ] && [ ! -f "$DB_PATH" ]; then
  echo "[bootstrap] Creating SQLite database file…"
  mkdir -p "$(dirname "$DB_PATH")"
  touch "$DB_PATH"
fi

# ── 7. Migrations ──────────────────────────────────────────────────────────────
echo "[bootstrap] Running migrations…"
php artisan migrate --force --ansi

# ── 8. Seed demo data ──────────────────────────────────────────────────────────
php artisan db:seed --force --ansi

# ── 9. Frontend assets ─────────────────────────────────────────────────────────
if [ ! -f public/build/manifest.json ]; then
  echo "[bootstrap] Building frontend assets…"
  npm run build
fi

echo "[bootstrap] Done. Starting server…"
