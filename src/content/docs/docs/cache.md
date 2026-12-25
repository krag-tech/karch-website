---
title: Cache and limits
description: Keep slow answers for a while, and slow down visitors who try too often.
---

```php
use function Krag\Karch\cache;

$rates = cache()->remember('rates', 3600, fn () => load_rates());
cache()->put('key', $value, 60);
cache()->get('key', 'default');
cache()->forget('key');
```

It keeps text, numbers and lists in files. Models come back as plain lists.

## Limits

```php
use function Krag\Karch\limit;

$app->guard('slow', limit(5, 60));     // 5 times a minute for each visitor
$app->form('/contact', 'contact')->guard('slow');
```

Showing the form counts too. The next try gets status 429.

Behind a proxy such as Cloudflare, every visitor can seem to have the proxy's address. Set your web server to pass on the real one, or they will share a limit.
