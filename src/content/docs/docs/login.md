---
title: Login
description: Accounts, sign in, sign out and change password, as files you can edit.
---

```sh
./karch add login
./karch migrate
```

This adds `/login`, `/register`, `/password` and `/logout`, with their pages and views in your project.

## Who is here

```php
use function Krag\Karch\user;

$user = user();          // the person, or null
```

```php
return page('home', ['me' => user()]);
```

```html
{% if me %}Hello {{ me.name }}{% else %}<a href="{{ '/login'|link }}">Sign in</a>{% endif %}
```

## Private pages

```php
$app->get('/account', 'account')->guard('login');
```

Visitors are sent to `/login` and come back afterwards. Apps get 401.

## Only some people

Each user has a `role`, which starts as `user`. Add a guard in `site/routes.php`:

```php
use function Krag\Karch\user;

$app->guard('admin', fn () => user()?->role === 'admin');
$app->get('/reports', 'reports')->guard('login', 'admin');
```

Make the first admin on the command line:

```sh
./karch role someone@example.com admin
```

Also check who owns a record. A login alone doesn't stop someone from opening `/orders/6` when `/orders/5` is theirs:

```php
$order = Order::where('id', $id)->where('user_id', user()->id)->first() ?? stop(404);
```

## No sign-ups

To make accounts yourself, delete the `/register` line in `site/routes.php`.

## What it does for you

- Passwords are stored with PHP's `password_hash()`
- After 5 tries in a minute for one email, or 30 from one address, it asks for a pause
- A wrong email and a wrong password give the same answer
- The session number changes at login
- A new password signs out every other device

There is no "forgot password" yet, because Karch doesn't send mail.
