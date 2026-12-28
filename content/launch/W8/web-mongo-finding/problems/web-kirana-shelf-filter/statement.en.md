Sharma Kirana Store now has a web page with boxes to tick: dal, rice, only what is there, up to 100 rupees. Each tick becomes a part of the address, and customers tick what they like.

**Write `makeFilter(query)` in `filter.js`.** It returns the filter object for `products.find`. `server.js` is ready and calls it for `GET /products?category=dal&category=rice&max=100`.

| In the address | Keeps |
|---|---|
| `category=dal` | items of this category; when it comes several times, of **any** of them |
| `brand=Tata` | the same for `brand` |
| `max=100` | items whose `price` is at most 100; `max=0` keeps only free gifts |
| `inStock=yes` | items whose `stock` is more than 0 |
| `inStock=no` | sold out items, `stock` 0 |

- An item must pass everything that was asked. What was not asked holds nothing back; with nothing asked, the whole shop comes, loose items without `brand` too.
- `query` holds texts: `{ max: "100" }`. A name that comes twice holds a list: `{ category: ["dal", "rice"] }`.
- Return `null` when the question makes no sense: a name that is not in the table, a `max` that is empty or no number, an `inStock` other than `yes` or `no`. `server.js` then answers `400` with an `error`.

Example: `GET /products?category=rice&inStock=no` answers

```json
[{ "_id": "0805", "name": "Basmati rice 1 kg", "category": "rice", "brand": "Fortune", "price": 145, "stock": 0 }]
```
