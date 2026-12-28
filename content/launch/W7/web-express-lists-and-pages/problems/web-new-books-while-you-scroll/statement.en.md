On Sunday morning the stalls add and sell books every minute, and buyers scroll through the newest ones. With page numbers they saw some books twice and never saw others. **Write `newestBooks` in `feed.js`: it answers `GET /books`.** The rest is given and cannot be changed: `server.js` listens on `process.env.PORT` and has the stalls' routes, `shelf.js` holds the books. You may import `express`.

| Method | Address | Body | Status | Answer |
|---|---|---|---|---|
| `GET` | `/books?limit=…&after=…` | none | `200` | `{items, next}` |
| the same, `after` is no cursor | | none | `400` | `{error}`, a text of your own |
| `POST` (given) | `/books` | `{title, price, addedAt}` | `201` | the book |
| `DELETE` (given) | `/books/:id` | none | `204` | nothing |

- `items`: whole books, the latest `addedAt` first; at equal times the larger `id` first. At most `limit`, which is always good; not sent: `3`.
- `next`: a cursor, a text of your own making. Sent back as `after`, it gives the books that follow, also with another `limit`. It holds only letters, digits, `-`, `_`, `.` and `~`. If nothing follows now, `next` is `null`.
- **Whatever is added or sold in between, following `next` shows no book twice and leaves out none that was there all the time.** A new book whose place is already behind the buyer is not shown to him.
- A cursor still works when the last book he saw has been sold, and after the server has restarted. If all that followed is sold, `items` is `[]`.
- No cursor, so `400`: an empty `after`, `after` sent twice, or a made up text such as `abc` or `12345`.

`GET /books?limit=2` gives, with your own cursor:

```json
{
  "items": [
    { "id": 3, "title": "A Map of Old Nashik", "price": 130, "addedAt": "2026-10-18T09:20:00+05:30" },
    { "id": 7, "title": "Kite Season", "price": 25, "addedAt": "2026-10-18T07:45:00+05:30" }
  ],
  "next": "…"
}
```
