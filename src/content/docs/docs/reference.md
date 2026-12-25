---
title: Reference
description: Every command and function that Karch adds.
---

## Commands

| Command | Does |
|---|---|
| `vendor/bin/karch new` | Starts a project in this folder |
| `./karch start [port]` | Runs it on your computer |
| `./karch add login` | Accounts and passwords |
| `./karch add crud name field:kind ...` | A whole section |
| `./karch add page name` | One page |
| `./karch add table name` | An empty table file |
| `./karch migrate`, `undo`, `tables` | Make, undo and list table changes |
| `./karch role email role` | Changes what a user may do |
| `./karch test` | Runs the tests |

## Functions

`use function Krag\Karch\{user, table};`

| Function | Gives |
|---|---|
| `user()` | The person who is signed in, or null |
| `auth()` | `login()`, `register()`, `logout()`, `changePassword()`, `enter($user)` |
| `table($name)` | A query without a model |
| `cache()` | The cache |
| `upload($field, $kind, $megabytes)` | The address of a kept file, or null |
| `limit($times, $seconds)` | A guard |

`page()`, `redirect()`, `validate()`, `db()` and the others come from [Sroute](https://sroute.krag.lk/docs/reference/).

## Query

`where`, `whereIn`, `search`, `order`, `limit`, `with`, `get`, `first`, `count`, `pages`, `update`, `delete`, `everything`

## Model

`find`, `where`, `all`, `query`, `create`, `update`, `save`, `delete`, `toArray`, `belongsTo`, `hasMany`

## Guards that are ready

`login` and `guest`
