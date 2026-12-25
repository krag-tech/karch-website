---
title: Pages, views and forms
description: Karch uses Sroute for addresses, pages, templates, forms and guards.
---

Karch is built on Sroute, so its guide covers these parts:

- [Addresses](https://sroute.krag.lk/docs/routes/)
- [Pages](https://sroute.krag.lk/docs/pages/)
- [Templates](https://sroute.krag.lk/docs/templates/)
- [Forms](https://sroute.krag.lk/docs/forms/)
- [Guards](https://sroute.krag.lk/docs/guards/)
- [A separate frontend](https://sroute.krag.lk/docs/separate-frontend/)

In Karch, addresses go in `site/routes.php`, and the site is called `$app`:

```php
$app->get('/product/{id:int}', 'product');
$app->form('/contact', 'contact');
```

## Add a page

```sh
./karch add page about
```

This makes `site/pages/about.php` and `site/views/about.html`, and adds the address.

## Page numbers

```php
'items' => Product::query()->order('name')->pages(20),
```

```html
{% for item in items %}...{% endfor %}
{{ items|pages }}
```

`items.total`, `items.page` and `items.last` work too. Previous and next links keep the rest of the address, such as a search.
