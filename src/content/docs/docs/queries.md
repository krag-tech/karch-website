---
title: Queries
description: Find, count, change and delete rows without writing SQL.
---

```php
Product::where('price', '<', 900)->order('name')->limit(10)->get();
Product::where('stock', 0)->count();
Product::where('sold_on', null)->first();
Product::query()->whereIn('id', [1, 2, 3])->get();
Product::query()->search('clay pot', 'name', 'about')->pages(20);
```

`search()` finds rows where every word is in one of the columns.

Conditions are joined with "and". For anything else, write SQL with `?`:

```php
use function Krag\Sroute\db;

db()->all('SELECT category_id, COUNT(*) AS n FROM products WHERE price > ? GROUP BY category_id', [100]);
```

## Without a model

```php
use function Krag\Karch\table;

table('visits')->where('day', $today)->count();
```

## Change many at once

```php
Product::where('stock', 0)->update(['featured' => false]);
Product::where('sold_on', '<', '2020-01-01')->delete();
```

:::note
`update()` and `delete()` refuse to run without `where()`. If you mean every row, say so: `->everything()->delete()`.
:::

## All or nothing

```php
db()->together(function () { ... });
```
