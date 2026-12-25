---
title: Security
description: What Karch protects by default, and what is still up to you.
---

Karch has everything on [Sroute's list](https://sroute.krag.lk/docs/security/): safe queries, cleaned templates, form tokens and closed doors when a guard's name is wrong. It adds:

| Danger | What stops it |
|---|---|
| Guessing passwords | A pause after 5 tries |
| Stolen or planted sessions | A new number at login, and a new password ends other sessions |
| Extra fields in a form | `validate()` drops them, and models refuse fields that aren't listed |
| Private columns in JSON | `$hidden` |
| Harmful uploads | The file is checked and renamed |
| Deleting everything by mistake | `delete()` needs a `where()` |

## Still up to you

- Check that a record belongs to the person who asks for it
- Generated sections are open to everyone with an account
- Turn `debug` off on a real website
- Make backups

Please report security problems to info@krag.lk, not in a public issue.
