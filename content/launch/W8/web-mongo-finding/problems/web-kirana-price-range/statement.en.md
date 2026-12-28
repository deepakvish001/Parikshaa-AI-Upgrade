A customer at Sharma Kirana Store asks "What can I get for under 60 rupees?" So far you found documents where a field **equals** a value. A filter can also compare: in place of the value stands an object with an **operator**, so `{ stock: { $gt: 5 } }` finds items with more than 5 in stock.

| Operator | Means |
|---|---|
| `$gt` / `$gte` | more than / at least |
| `$lt` / `$lte` | less than / at most |

One such object may hold two operators; then both must be true.

**Write the three functions in `prices.js`.** `server.js` is ready and calls them. `price` is a number, in rupees.

| Address | Function | Finds |
|---|---|---|
| `GET /category/dal` | `inCategory` | items whose `category` is `dal` |
| `GET /between?from=50&to=100` | `between` | price from 50 to 100, both 50 and 100 included |
| `GET /under/60` | `under` | price less than 60; an item of exactly 60 is not in it |

Each function returns a list of whole documents, in any order. If nothing fits, the list is empty: `[]`.

What comes from an address is text, just like the words of a command: `under` gets `"60"`, not `60`.

Example: `GET /category/dairy` answers

```json
[{ "_id": "0107", "name": "Amul butter 100 g", "category": "dairy", "price": 62 }]
```
