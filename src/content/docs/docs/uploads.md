---
title: Uploads
description: Keep pictures and PDF files safely.
---

```html
<form method="post" enctype="multipart/form-data">
    {% csrf %}
    <label>Photo <input type="file" name="photo" accept="image/*"></label>
    {% if errors.photo %}<p>{{ errors.photo }}</p>{% endif %}
    <button>Save</button>
</form>
```

```php
use function Krag\Karch\upload;

$photo = upload('photo');              // "/uploads/9f2c....jpg", or null
$menu = upload('menu', 'pdf', 10);     // a PDF, up to 10 MB
```

Save the address with your model and show it with `<img src="{{ product.photo|link }}" alt="">`.

- The kind is read from the file itself, not from its name
- The visitor's file name is never used
- SVG and HTML are refused, because they can run code

Everything in `public/uploads` can be opened by anyone who has the address. Don't put private files there.
