---
title: From Sroute to Karch
description: Turn a site you tidied with Sroute into a Karch app, and keep its pages.
---

If your site uses Sroute, your pages and views already work in Karch. Both keep them in `site/pages` and `site/views`.

1. Run `composer require krag/karch`.
2. In `sroute.php`, change one line:

```php
$site = new Krag\Karch\App(__DIR__, ['public' => __DIR__, 'cache' => __DIR__.'/site/cache']);
```

You can now use models, `user()`, `upload()` and the rest, while the old pages still work.

Models go in `site/models` and start with `namespace App\Models;`.

For the commands, add a `site/routes.php`. Move your `$site->get(...)` lines there, call the site `$app`, and load them in `sroute.php`:

```php
return $site->routes()->run();
```

Then copy `vendor/krag/karch/stubs/new/karch` into the folder.
