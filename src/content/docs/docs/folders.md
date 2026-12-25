---
title: Folders
description: Where everything goes in a Karch project.
---

```
public/            the only folder visitors can reach
  index.php        every page starts here
  css/app.css
  uploads/
site/
  routes.php       the list of addresses
  pages/           what each page does
  views/           how each page looks
  models/          your data
  config.php       settings and passwords
database/          one file per change to the tables
storage/           the SQLite file and the cache
tests/
karch              the command
```

There is no hidden wiring. `/products` is a line in `site/routes.php`, which names a file in `site/pages`, which names a file in `site/views`.
