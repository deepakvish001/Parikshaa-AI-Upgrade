For years Farida's book stall has run from one file, `old-stall.js`. It works, and nobody dares to touch it. **Take it apart into `app.js`, `books.js` and `holds.js` so that no caller notices.** A hold is a book kept aside for somebody.

| File | Exports | What it is |
|---|---|---|
| `app.js` | `app` | the whole stall. It never listens |
| `books.js` | `books` | a `Router` with everything under `/books` |
| | `findBook(id)` | the book, or `undefined` |
| `holds.js` | `holds` | a `Router` with everything under `/holds` |
| | `holderOf(bookId)` | the name, or `null` |

- **Every answer stays as it is**: status, body, type, and the headers `X-Stall` and `X-Shelf`, there or not there. This holds for the odd answers too: people's phones and an old printer rely on them. Only the order of the fields in an object is free.
- For example, `POST /books` with `{"title": "Atlas", "price": 150}` answers `200` and `{"added": 4}` with `X-Shelf: 4`, not `201`.
- `old-stall.js` is there to be read. It will be thrown away: every check runs without it, so import nothing from it.
- Another program may import `books.js` alone, or `holds.js` alone, or both, in any order and before `app.js`. It parses JSON bodies itself and may put the two routers at other addresses. They still speak of the same books and holds.
- You may add files of your own.

`server.js` listens on `process.env.PORT` and serves `app`. It, `old-stall.js` and `stall.json` (the books and holds of the start) are given and read-only. You may import `express`.
