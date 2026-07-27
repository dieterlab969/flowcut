# FlowCut — macOS Setup Guide

> **Goal:** Running `http://localhost:5000` in under 5 minutes.  
> **Tested on:** macOS 13 Ventura / 14 Sonoma, Apple Silicon and Intel.

---

## 1. Install prerequisites (Homebrew)

```bash
# Install Homebrew if missing
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Add Homebrew to PATH (Apple Silicon — skip on Intel, it's already in /usr/local)
echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zprofile
eval "$(/opt/homebrew/bin/brew shellenv)"

# Install PHP 8.2, Composer, Node 20, Git
brew install php@8.2 composer node@20 git
brew link php@8.2 --force --overwrite
brew link node@20 --force --overwrite

# Add PHP 8.2 and Composer to PATH
echo 'export PATH="$(brew --prefix php@8.2)/bin:$(brew --prefix php@8.2)/sbin:$PATH"' >> ~/.zprofile
export PATH="$(brew --prefix php@8.2)/bin:$(brew --prefix php@8.2)/sbin:$PATH"
```

Verify:

```bash
php -v        # PHP 8.2.x
composer -V   # Composer 2.x
node -v       # v20.x.x
```

---

## 2. Clone and bootstrap

```bash
git clone <repo-url> flowcut
cd flowcut
composer setup
```

`composer setup` handles everything: copies `.env`, creates the SQLite database, generates keys, runs migrations, seeds demo data, installs npm packages, and builds frontend assets.

---

## 3. Start the server

```bash
php -S 0.0.0.0:5000 server.php
```

Open **http://localhost:5000**

---

## 4. Sign in

| Field | Value |
|---|---|
| Email | `operator@flowcut.dev` |
| Password | `password` |

---

## Done ✓

That's the entire setup. Return to [`SETUP_MANUAL.md`](SETUP_MANUAL.md) for the full API reference, MySQL setup, and troubleshooting.

---

## Troubleshooting

### `brew link php@8.2` fails — another PHP version is active

```bash
brew unlink php        # unlink whatever php formula is currently linked
brew link php@8.2 --force --overwrite
```

### `php` still points to the wrong version after updating `~/.zprofile`

Close the terminal and reopen it (or run `source ~/.zprofile`), then verify:

```bash
which php   # should be /opt/homebrew/opt/php@8.2/bin/php
php -v
```

### `composer setup` fails on `migrate` — SQLite not found

Run the sqlite step manually:

```bash
touch database/database.sqlite
DB_ABS="$(pwd)/database/database.sqlite"
sed -i '' "s|^DB_DATABASE=.*|DB_DATABASE=$DB_ABS|" .env
php artisan config:clear
php artisan migrate --force --seed
```

### Frontend shows a blank page

Assets need to be compiled:

```bash
npm run build
```

### JWT errors

```bash
php artisan jwt:secret --force
php artisan config:clear
```
