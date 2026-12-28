Diwali is near and every counter wants the last packets of Good Day. The stock on a card must never go below zero.

**Write the two functions in `stock.js`.** `server.js` is ready and has already checked `n` and `stock`.

`sell(products, id, n)`, for `POST /products/0081/sell` with `{"n": 2}`:

| When | Give back | The caller gets |
|---|---|---|
| At least `n` packets are there | `{ sold: true, name, left }` | 200 `{"name": "Good Day 75 g", "left": 1}` |
| Fewer than `n` | `{ sold: false, left }` | 409 `{"error": "Too few left", "left": 1}` |
| No item has this code | `null` | 404 |

- `left` is the stock **after** this sale. When nothing was sold, it is what is still there, and the card stays as it was.
- All `n` packets are sold, or none.
- Many sales may come **at the same moment**. With 3 packets and 10 buyers of one each, exactly 3 get theirs.

`recount(products, id, stock)`, for `POST /products/0081/recount` with `{"stock": 18}`: Imran has counted by hand, and the card gets this number. Give back `{ was, now }`, the stock **before** and the new one, or `null` for an unknown code. If the card said 20, the caller gets `{"was": 20, "now": 18}`.
