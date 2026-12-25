---
title: Models
description: One class per table, with relations and protected fields.
---

```php
// site/models/Product.php
namespace App\Models;

use Krag\Karch\Model;
use Krag\Karch\Relation;

class Product extends Model
{
    protected static string $table = 'products';

    protected static array $fields = ['name', 'price', 'category_id'];
    protected static array $hidden = ['cost'];
    protected static array $types = ['featured' => 'bool', 'extra' => 'json'];

    public function category(): Relation
    {
        return $this->belongsTo(Category::class, 'category_id');
    }

    public function reviews(): Relation
    {
        return $this->hasMany(Review::class, 'product_id');
    }
}
```

| Name | Meaning |
|---|---|
| `$fields` | What `create()` and `update()` may set. Anything else is refused |
| `$hidden` | Never sent as JSON |
| `$types` | `int`, `float`, `bool` or `json` |
| `$times` | `false` when the table has no `created_at` and `updated_at` |

## Use them

```php
$product = Product::find(5);
$product = Product::create(['name' => 'Teapot', 'price' => 2400]);
$product->update(['price' => 2200]);
$product->delete();

$product->cost = 900;   // one column, even outside $fields
$product->save();
```

## Relations

```php
$product->category->name;
count($product->reviews);
$product->reviews()->query()->where('stars', 5)->get();
```

They work in templates: `{{ product.category.name }}`.

In a list, load them together. Otherwise 50 products ask the database 50 more times:

```php
Product::query()->with('category')->get();
```
