**Write `newestBooks` in `feed.js`: it answers `GET /books`** with the newest books, in pieces. Books are added and sold while buyers scroll, so page numbers would repeat some and miss others. All else is read-only: `server.js` listens on `process.env.PORT`, `shelf.js` holds the books. You may import `express`.

| Method | Address | Body | Status | Answer |
|---|---|---|---|---|
| `GET` | `/books?limit=…&after=…` | none | `200` | `{items, next}` |
| the same, `after` is no cursor | | none | `400` | `{error}`, a text of your own |
| `POST` (given) | `/books` | `{title, price, addedAt}` | `201` | the book |
| `DELETE` (given) | `/books/:id` | none | `204` | nothing |

- `items`: whole books, the latest `addedAt` first; at equal times the larger `id` first. At most `limit`, which is always good; not sent: `3`.
- `next`: a cursor, your own text of letters, digits, `-`, `_`, `.` and `~` only. Sent back as `after`, it gives the books that follow, also with another `limit`. If nothing follows now, `next` is `null`.
- **Whatever is added or sold in between, following `next` shows no book twice and misses none that was there all the time.** A new book placed behind the buyer is not shown.
- A cursor works even if the last book seen is sold, and after a server restart. If all that followed is sold, `items` is `[]`.
- No cursor, so `400`: an empty `after`, `after` sent twice, or a made up text such as `abc` or `12345`.

`GET /books?limit=2` gives:

```json
{
  "items": [
    { "id": 3, "title": "A Map of Old Nashik", "price": 130, "addedAt": "2026-10-18T09:20:00+05:30" },
    { "id": 7, "title": "Kite Season", "price": 25, "addedAt": "2026-10-18T07:45:00+05:30" }
  ],
  "next": "…"
}
```
