Farida sells second-hand books at a counter, whose program speaks HTTP, and on Sundays at a till that sends plain text. Both sell from one shelf, so both must keep the same rules. **Write `sell(lines)` in `service.js` and finish `routes.js`.**

`sell` takes a list of `{bookId, copies}`, takes the books from the shelf, saves the sale and gives it back. It knows nothing of requests and answers: `till.js` calls it too. If a rule is broken it throws an error with a `code`; if several are, the one higher in this table:

| `code` | When | Status |
|---|---|---|
| `empty-sale` | `lines` is missing, not a list, or an empty list | `400` |
| `bad-copies` | some `copies` is not a whole number from 1 up | `400` |
| `no-such-book` | some `bookId` is not on the shelf | `404` |
| `not-enough` | there are fewer copies than asked | `409` |

`total` is the price of all copies. From 5 copies in one sale, all titles together, it is a tenth less, rounded down to whole rupees.

**The counter:** `POST /sales` with `{"lines": [{"bookId": 1, "copies": 2}, {"bookId": 3, "copies": 1}]}` gives `201` and `{"id": 1, "lines": [...], "total": 330}`, with the lines as they came. A broken rule gives its status and `{"error": "not-enough"}`.

**The till:** `1x2 3x1`, sent to `POST /till`, gives `SOLD 330`, or `NO not-enough`.

- One book may stand in two lines. Sales may come at the same moment. Nothing is sold that is not there.
- `store.js` can fail with an error of its own. The counter then answers `500` and `{"error": "trouble"}`, without the store's words or code.
- After a sale that did not happen, for any reason, every copy is back on the shelf.

`GET /books` is ready. `store.js`, `till.js`, `server.js` (it listens on `process.env.PORT`) and `books.json` are given and read-only. Every line is an object. You may import `express`.
