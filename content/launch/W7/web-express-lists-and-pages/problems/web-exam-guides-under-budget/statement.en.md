A month before the clerk exam, students come to the stall with little money and one question: what can I get for it? **Finish `GET /guides` in `server.js`.** You cannot change `guides.js`, which holds the guides, nor `order.js`, whose `inOrder(list, sort)` does the sorting for you. The server listens on `process.env.PORT`, and you may import `express`.

| Method | Address | Body | Status | Answer |
|---|---|---|---|---|
| `GET` | `/guides?…` | none | `200` | `{items, page, limit, total, pages}` |

All of these may be sent, alone or together, in any order:

| Name | Which guides |
|---|---|
| `subject` | of this subject, written exactly as in `guides.js` |
| `minPrice` | that cost this much or more |
| `maxPrice` | that cost this much or less; `0` leaves only the free ones |
| `inStock` | `true`: at least one copy left. `false`: only the sold out ones |
| `sort` | `price` or `-price`, over **all** guides found, not over one page |
| `page`, `limit` | not sent: `1` and `5` |

A guide must pass **every** filter that was sent. A filter not sent keeps nobody out. `total` and `pages` count the guides that passed. If none did, it is still `200`, with `items` `[]`, `total` `0` and `pages` `0`. A page after the last has `items` `[]` too.

Everything sent here is good: each name once, prices whole numbers from 0, `page` and `limit` from 1.

`GET /guides?subject=Maths&maxPrice=150&sort=-price&limit=2` gives:

```json
{
  "items": [
    { "id": 9, "title": "Geometry Made Plain", "subject": "Maths", "price": 150, "copies": 2 },
    { "id": 3, "title": "Fast Sums for Clerks", "subject": "Maths", "price": 120, "copies": 2 }
  ],
  "page": 1, "limit": 2, "total": 5, "pages": 3
}
```
