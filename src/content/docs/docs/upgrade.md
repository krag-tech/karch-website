---
title: Upgrade from version 1
description: Karch 2 is a new framework with the old name. Here is what replaces what.
---

Version 2 was written again from the start, on top of Sroute. Old projects don't run on it as they are.

| Version 1 | Version 2 |
|---|---|
| `Route::post('/a', X::class, 'b')` | `$app->post('/a', 'page')`, or `[X::class, 'b']` |
| `view('index.php')` | `return page('index')` |
| `DB::table('users')->query("where id='1'")` | `table('users')->where('id', 1)` |
| `request('name')`, `post('name')` | `input('name')`, or `validate([...])` |
| `config('APP_NAME')` | `$app->setting('name')` |
| `php databse\migrations\users.php` | `./karch migrate` |
| `ErrorHandling::_404()` | `stop(404)` |

## Why start again

- Conditions were written as SQL text, so a visitor's words could end up inside the query
- Forms had no protection against other websites
- There was no login and there were no tests
- The front file asked for `Routes/web.php`, but the folder was `routes/`. That works on Windows and fails on most servers

A Karch 1 site is a plain PHP site, so you can also tidy it page by page with [Sroute](https://sroute.krag.lk).
