A second-hand stall puts its books on the net. On a phone the whole list is too long, so the buyer gets it in pieces. **Finish `GET /books` in `server.js`.** The books are in `books.js`, which you cannot change. The server listens on `process.env.PORT`, and you may import `express`.

| Method | Address | Body | Status | Answer |
|---|---|---|---|---|
| `GET` | `/books?page=…&limit=…` | none | `200` | `{items, page, limit, total, pages}` |

- `items`: the books of this page, in the order of `books.js`.
- `page`: the page asked for. Not sent: `1`.
- `limit`: how many books one page holds. Not sent: `5`. The most is `20`; a bigger one is brought down to `20`, and the answer says `20`.
- `total`: how many books the stall has in all.
- `pages`: how many pages that makes with this `limit`. The last one may be only partly full.

A page after the last is no error: `200`, the page that was asked for, and `items` is `[]`. A stall without books has `total` `0` and `pages` `0`.

Every `page` and `limit` sent here is a whole number, 1 or more.

`GET /books?page=3&limit=5` for the 12 books gives:

```json
{
  "items": [
    { "id": 11, "title": "The Night Bus to Satara", "price": 40 },
    { "id": 12, "title": "English Letters for Office", "price": 25 }
  ],
  "page": 3, "limit": 5, "total": 12, "pages": 3
}
```
