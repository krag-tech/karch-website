---
title: Tables
description: Describe tables in PHP, once, for SQLite, MySQL, MariaDB and PostgreSQL.
---

Each file in `database/` makes one change. They run in order, once each.

```sh
./karch add table orders
./karch migrate
./karch tables     # which files have run
./karch undo       # undo the last migrate
```

```php
return [
    'up' => function (Schema $schema) {
        $schema->create('orders', function (Table $t) {
            $t->id();
            $t->belongs('users');
            $t->text('address', 300);
            $t->number('total', 12, 2);
            $t->text('status', 20)->default('new')->index();
            $t->time('sent_at')->null();
            $t->times();
        });
    },
    'down' => fn (Schema $schema) => $schema->drop('orders'),
];
```

## Columns

`id`, `text`, `long`, `int`, `number`, `bool`, `date`, `time`, `json`, `belongs` and `times`.

Columns can't be empty unless you add `->null()`. There is also `->default()`, `->unique()` and `->index()`. For columns that are unique together: `$t->unique('user_id', 'day')`.

## When the other row is deleted

```php
$t->belongs('users');                         // refuses to delete the user
$t->belongs('users', whenGone: 'delete');     // deletes these rows too
$t->belongs('users', whenGone: 'clear');      // keeps them, without a user
```

## Change a table

Don't edit a file that has run on another computer. Add a new one:

```php
'up' => fn (Schema $schema) => $schema->add('orders', fn (Table $t) => $t->text('note')->null()),
'down' => fn (Schema $schema) => $schema->dropColumn('orders', 'note'),
```

:::caution
`undo` can delete data. Make a backup before you use it on a real website. MySQL saves each table change at once, so a file that fails halfway leaves the first half done.
:::
