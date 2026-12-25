---
title: Install
description: Start a Karch project in an empty folder.
---

You need PHP 8.1 or newer with SQLite, and [Composer](https://getcomposer.org).

```sh
mkdir shop && cd shop
composer require krag/karch
vendor/bin/karch new
./karch start
```

Open `http://localhost:8000`. You should see "It works".

On Windows, write `php karch` instead of `./karch`.

## The database

New projects use SQLite, so there is nothing to set up. For MySQL or MariaDB, change `site/config.php`:

```php
'database' => ['dsn' => 'mysql:host=localhost;dbname=shop;charset=utf8mb4', 'user' => '...', 'password' => '...'],
```

`site/config.php` isn't kept in Git, because it holds passwords. `site/config.example.php` is, for the next person.
