---
title: Testing
description: Open pages and send forms in tests, without a web server.
---

```sh
composer require --dev phpunit/phpunit
./karch test
```

Every test starts with an empty database in memory, with your tables made.

```php
use App\Models\User;
use Krag\Karch\Testing\TestCase;

class ProductTest extends TestCase
{
    public function test_adding_a_product(): void
    {
        $this->visit('/products')->goesTo('/login');

        $this->send('/register', ['name' => 'A', 'email' => 'a@example.com', 'password' => 'a long password']);
        $this->send('/products/new', ['name' => 'Teapot', 'price' => '900'])->goesTo('/products');
        $this->follow()->sees('Saved.')->sees('Teapot');
    }
}
```

| Write | Does |
|---|---|
| `visit($address)` | Opens a page. `json: true` asks for data |
| `send($address, $fields)` | Sends a form, with its token |
| `follow()` | Goes where the last answer pointed |
| `signIn($user)` | Signs someone in |
| `gets($status)`, `goesTo($address)` | Checks the answer |
| `sees($text)`, `misses($text)` | Checks the page |

`$this->response` has the whole answer.
