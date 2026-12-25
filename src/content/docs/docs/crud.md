---
title: Build a section
description: One command makes a table, a model and pages to list, search, add, change and delete.
---

```sh
./karch add crud products name:text price:number stock:int sold_on:date? featured:bool
./karch migrate
```

## Kinds of fields

| Kind | In the form | In the database |
|---|---|---|
| `text` | One line, up to 255 letters | VARCHAR |
| `email` | Email box | VARCHAR |
| `long` | Large box, up to 5000 letters | TEXT |
| `int` | Whole number | BIGINT |
| `number` | Number with two decimals | DECIMAL |
| `date` | Date picker | DATE |
| `bool` | Checkbox | TINYINT |

End with `?` if a field may be empty. In some shells `?` has a meaning, so put quotes around it: `'about:long?'`.

## What it makes

```
database/0002_create_products.php
site/models/Product.php
site/pages/products/list.php
site/pages/products/form.php
site/pages/products/delete.php
site/views/products/list.html
site/views/products/form.html
```

It also adds four lines to `site/routes.php`. **These are your files now.** Karch never writes over a file that exists.

Every page asks for a login. Anyone with an account can use them, so if visitors can register, add a stricter [guard](/docs/login/#only-some-people).

The list also answers apps: ask `/products` for `Accept: application/json`.
