---
title: Your first app
description: Build a product list with a login in about ten minutes, then change it.
---

This starts from the [install](/docs/install/) page.

## 1. Build it

```sh
./karch add login
./karch add crud products name:text price:number stock:int about:long?
./karch migrate
./karch start
```

Open `/register` and make an account. Then open `/products` and add one.

You now have a list with search and page numbers, and forms with checks. Everything is behind the login.

## 2. Change how it looks

Open `site/views/products/list.html`. It's plain HTML with your data in it:

```html
<td>{{ item.price|number(2) }}</td>
```

Write `Rs ` in front and reload.

## 3. Change what it does

Open `site/pages/products/list.php`. To show only what is in stock:

```php
'items' => Product::where('stock', '>', 0)->order('name')->pages(20),
```

## 4. Show it to visitors

The generated pages are private. Make a public one:

```sh
./karch add page shop
```

```php
// site/pages/shop.php
use App\Models\Product;
use function Krag\Sroute\page;

return page('shop', [
    'title' => 'Our shop',
    'products' => Product::query()->order('name')->get(),
]);
```

```html
{% layout 'layout' %}
<h1>{{ title }}</h1>
{% for p in products %}
<p>{{ p.name }}, Rs {{ p.price|number }}</p>
{% endfor %}
```

## 5. Test it

```php
// tests/ShopTest.php
use App\Models\Product;
use Krag\Karch\Testing\TestCase;

class ShopTest extends TestCase
{
    public function test_visitors_see_products(): void
    {
        Product::create(['name' => 'Teapot', 'price' => 2400, 'stock' => 3]);
        $this->visit('/shop')->gets(200)->sees('Teapot');
    }
}
```

```sh
composer require --dev phpunit/phpunit
./karch test
```
