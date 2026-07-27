# FlowCut — Ubuntu Setup Guide

> **Goal:** Running `http://localhost:5000` in under 5 minutes.  
> **Tested on:** Ubuntu 22.04 LTS and 24.04 LTS.

---

## 1. Install Prerequisites

Update your package lists and install essential system packages:

```bash
sudo apt update
sudo apt install -y software-properties-common ca-certificates curl unzip git
```

### Install PHP 8.2 and Extensions

Use Ondřej Surý’s PPA, which supports both Ubuntu 22.04 and 24.04:

```bash
sudo add-apt-repository ppa:ondrej/php -y
sudo apt update
sudo apt install -y \
  php8.2 php8.2-cli php8.2-fpm \
  php8.2-sqlite3 php8.2-mbstring php8.2-xml \
  php8.2-curl php8.2-bcmath php8.2-zip \
  php8.2-opcache php8.2-intl
```

Set PHP 8.2 as the active CLI version:

```bash
sudo update-alternatives --set php /usr/bin/php8.2
```

### Install Composer (PHP Dependency Manager)

```bash
curl -sS https://getcomposer.org/installer | sudo php -- --install-dir=/usr/local/bin --filename=composer
```

### Install Node.js 20

```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
```

### Verify Installations

```bash
php -v        # Should show PHP 8.2.x
composer -V   # Should show Composer 2.x
node -v       # Should show v20.x.x
```

---

## 2. Clone the Repository and Bootstrap the Project

```bash
git clone <repo-url> flowcut
cd flowcut
```

Run the custom Composer setup script:

```bash
composer setup
```

> **Note:** `composer setup` is a custom script defined in the project. It copies `.env`, creates the SQLite database, generates keys, runs migrations, seeds demo data, installs npm packages, and builds frontend assets.

---

## 3. Fix Permissions (Recommended)

To avoid permission issues with storage and cache directories, run:

```bash
chmod -R 775 storage bootstrap/cache
```

---

## 4. Configure Nginx Server Block

Create the Nginx site configuration file. Run this from the project root directory:

```bash
PROJECT_ROOT="$(pwd)"

sudo tee /etc/nginx/sites-available/flowcut.conf >/dev/null <<EOF_NGINX
server {
    listen 80;
    listen [::]:80;
    server_name dev.flowcut.com;

    root ${PROJECT_ROOT}/public;
    index index.php index.html;

    charset utf-8;
    client_max_body_size 25m;

    location / {
        try_files \$uri \$uri/ /index.php?\$query_string;
    }

    location ~ \.php$ {
        include snippets/fastcgi-php.conf;
        fastcgi_pass unix:/var/run/php/php8.2-fpm.sock;
        fastcgi_param SCRIPT_FILENAME \$realpath_root\$fastcgi_script_name;
        fastcgi_param DOCUMENT_ROOT \$realpath_root;
        fastcgi_hide_header X-Powered-By;
    }

    location ~* \.(?:css|js|mjs|map|jpg|jpeg|gif|png|webp|avif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
        access_log off;
        try_files \$uri =404;
    }

    location ~ /(?:\.env|composer\.(?:json|lock)|package(?:-lock)?\.json|vite\.config\.js|artisan) {
        deny all;
    }

    location ~ /\.(?!well-known).* {
        deny all;
    }
}
EOF_NGINX
```

### Enable the Site and Disable Default

```bash
sudo ln -sf /etc/nginx/sites-available/flowcut.conf /etc/nginx/sites-enabled/flowcut.conf
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl reload nginx
```

---

## 5. Add Local Domain to `/etc/hosts`

Add the domain `dev.flowcut.com` to your hosts file for local resolution:

```bash
grep -q 'dev.flowcut.com' /etc/hosts || echo '127.0.0.1 dev.flowcut.com' | sudo tee -a /etc/hosts
```

---

## 6. Verify Local Environment

Check that Nginx is serving the app correctly:

```bash
curl -I http://dev.flowcut.com
curl -I http://localhost
```

Look for HTTP status codes like `200 OK` or `302 Found`.

> **Recommendation:** Use `http://dev.flowcut.com` as your canonical local URL.  
> `http://localhost` works only if this server block is the active/default site in Nginx.

---

## 7. Sign In to FlowCut

| Field    | Value                |
|----------|----------------------|
| Email    | `operator@flowcut.dev` |
| Password | `password`           |

---

## 8. Optional: Use MySQL Instead of SQLite (For Production Parity)

Install MySQL and PHP MySQL extension:

```bash
sudo apt install -y mysql-server php8.2-mysql
sudo systemctl enable --now mysql
```

Create the database and user (change password from `secret` in production):

```bash
sudo mysql <<'SQL'
CREATE DATABASE flowcut CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'flowcut'@'localhost' IDENTIFIED BY 'secret';
GRANT ALL PRIVILEGES ON flowcut.* TO 'flowcut'@'localhost';
FLUSH PRIVILEGES;
SQL
```

Update your `.env` file to use MySQL:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=flowcut
DB_USERNAME=flowcut
DB_PASSWORD=secret
```

Re-run migrations and seed data:

```bash
php artisan migrate:fresh --seed
```

---

## 9. Troubleshooting Tips

- **`composer setup` fails on `migrate` due to missing SQLite file**

  Run these commands manually:

  ```bash
  touch database/database.sqlite
  DB_ABS="$(realpath database/database.sqlite)"
  sed -i "s|^DB_DATABASE=.*|DB_DATABASE=$DB_ABS|" .env
  php artisan config:clear
  php artisan migrate --force --seed
  ```

- **PHP version is incorrect**

  Check current PHP version:

  ```bash
  php -v
  ```

  Set PHP 8.2 as default:

  ```bash
  sudo update-alternatives --set php /usr/bin/php8.2
  php -v
  ```

- **Frontend shows a blank page**

  Make sure assets are built:

  ```bash
  npm install
  npm run build
  ```

- **JWT errors**

  Regenerate JWT secret and clear config cache:

  ```bash
  php artisan jwt:secret --force
  php artisan config:clear
  ```

- **Storage or cache permission denied**

  Fix permissions:

  ```bash
  chmod -R 775 storage bootstrap/cache
  ```

---

## Done?

