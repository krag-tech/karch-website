---
title: Put it online
description: What to change before real visitors arrive.
---

1. Copy the project to the server, without `site/config.php` and `storage/`.
2. Run `composer install --no-dev --optimize-autoloader`.
3. Copy `site/config.example.php` to `site/config.php` and fill it in. Keep `'debug' => false`.
4. Point the website at the **`public`** folder.
5. Let the web server write to `storage` and `public/uploads`.
6. Run `./karch migrate`.
7. Use https. Karch then marks its cookie as https only.

## Shared hosting

If you can't choose the folder, upload the whole project. The `.htaccess` in it sends visitors into `public` and hides the rest. It needs Apache with `mod_rewrite`.

## nginx

```nginx
root /var/www/shop/public;
index index.php;

location ~ /\.(?!well-known/) { return 404; }
location ~* ^/uploads/.*\.(php\d?|phtml|phar)$ { return 404; }
location / { try_files $uri /index.php?$query_string; }

location = /index.php {
    include fastcgi_params;
    fastcgi_param SCRIPT_FILENAME $document_root/index.php;
    fastcgi_pass unix:/run/php/php-fpm.sock;
}
```

## Check it

These must be refused: `/site/config.php`, `/storage/app.sqlite` and `/composer.json`.
