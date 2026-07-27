# FlowCut — Ubuntu Setup Guide

> **Goal:** Running `http://localhost:5000` in under 5 minutes.  
> **Tested on:** Ubuntu 22.04 LTS and 24.04 LTS.

---

## 1. Install prerequisites

```bash
# System packages
sudo apt update
sudo apt install -y software-properties-common ca-certificates curl unzip git

# PHP 8.2 (Ondřej Surý's PPA — covers both 22.04 and 24.04)
sudo add-apt-repository ppa:ondrej/php -y
sudo apt update
sudo apt install -y \
  php8.2 php8.2-cli php8.2-fpm \
  php8.2-sqlite3 php8.2-mbstring php8.2-xml \
  php8.2-curl php8.2-bcmath php8.2-zip \
  php8.2-opcache php8.2-intl

# Set PHP 8.2 as the active CLI version
sudo update-alternatives --set php /usr/bin/php8.2

# Composer
curl -sS https://getcomposer.org/installer | sudo php -- --install-dir=/usr/local/bin --filename=composer

# Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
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

## Optional: MySQL instead of SQLite

For production parity, install MySQL and switch the database:

```bash
sudo apt install -y mysql-server php8.2-mysql
sudo systemctl enable --now mysql

# Create DB and user
sudo mysql <<'SQL'
CREATE DATABASE flowcut CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'flowcut'@'localhost' IDENTIFIED BY 'secret';
GRANT ALL PRIVILEGES ON flowcut.* TO 'flowcut'@'localhost';
FLUSH PRIVILEGES;
SQL
```

Edit `.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=flowcut
DB_USERNAME=flowcut
DB_PASSWORD=secret
```

Re-seed:

```bash
php artisan migrate:fresh --seed
```

---

## Troubleshooting

### `composer setup` fails on `migrate` — SQLite not found

Run the sqlite step manually:

```bash
touch database/database.sqlite
DB_ABS="$(realpath database/database.sqlite)"
sed -i "s|^DB_DATABASE=.*|DB_DATABASE=$DB_ABS|" .env
php artisan config:clear
php artisan migrate --force --seed
```

### `php` still points to an old version

```bash
sudo update-alternatives --set php /usr/bin/php8.2
php -v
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

### Storage / cache permission denied

```bash
chmod -R 775 storage bootstrap/cache
```
