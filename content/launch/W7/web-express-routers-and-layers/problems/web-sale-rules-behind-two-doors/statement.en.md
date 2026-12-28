Farida sells books at a counter that speaks HTTP, and on Sundays at a till that sends plain text. Both sell from one shelf, by the same rules. **Write `sell(lines)` in `service.js` and finish `routes.js`.**

`sell` gets a list of `{bookId, copies}`, takes the books from the shelf, saves the sale and returns it. `till.js` calls it too, so it knows nothing of requests. For a broken rule it throws an error with a `code`, the highest in this table:

| `code` | When | Status |
|---|---|---|
| `empty-sale` | `lines` is missing, not a list, or an empty list | `400` |
| `bad-copies` | some `copies` is not a whole number from 1 up | `400` |
| `no-such-book` | some `bookId` is not on the shelf | `404` |
| `not-enough` | there are fewer copies than asked | `409` |

`total` is the price of all copies. From 5 copies in one sale, all titles together, it is a tenth less, rounded down to whole rupees.

**The counter:** `POST /sales` with

```json
{"lines": [{"bookId": 1, "copies": 2}, {"bookId": 3, "copies": 1}]}
```

gives `201` and `{"id": 1, "lines": [...], "total": 330}`, the lines as they came. A broken rule gives its status and `{"error": "not-enough"}`.

**The till:** `1x2 3x1`, sent to `POST /till`, gives `SOLD 330`, or `NO not-enough`.

- One book may stand in two lines, and sales may come at the same moment. Never sell what is not there.
- `store.js` can fail with an error of its own. The counter then answers `500` and `{"error": "trouble"}`, nothing of the store's error.
- After a sale that did not happen, every copy is back on the shelf.

All other files are read-only; `server.js` listens on `process.env.PORT`. Every line is an object. You may import `express`.
