At six in the morning the cook at Annapurna Tiffins opens one page on the kitchen's tablet: today's orders. The page asks for `GET /orders/today`, and the server answers `400`, "An order id has digits only". Santosh, who drives the scooter, has the same trouble with `GET /orders/pending`.

**In `server.js`, add these two addresses.** The orders are in `orders.js`, the day is in `clock.js`; you cannot change either.

| Request | Status | Answer |
|---|---|---|
| `GET /orders/today` | `200` | a list of the orders whose `for` is the day that `today()` gives |
| `GET /orders/pending` | `200` | a list of all orders with `delivered: false`, whatever their day |

- Both lists hold whole orders, in the order of `orders.js`.
- An empty list is no fault: on a day without orders the answer is `200` with `[]`. The same goes for `pending`.
- The server runs for weeks. After midnight `today()` gives another day, and `GET /orders/today` must follow it.

What works now must go on working. `GET /orders/204` gives that order, an id that nobody has gets `404`, and any other word, such as `GET /orders/tomorrow`, still gets `400` with the same error as before. The line that listens on `process.env.PORT` is there already.

**Example.** On `2026-03-09`, `GET /orders/today` answers:

```json
[
  {"id": 202, "for": "2026-03-09", "customer": "Imran Shaikh", "tiffins": 1, "delivered": true},
  {"id": 204, "for": "2026-03-09", "customer": "Lata Pawar", "tiffins": 2, "delivered": false}
]
```
