Ravi's second-hand book stall has a small API. On Sundays the whole market runs as one server, and Ravi's part hangs somewhere inside it. **Finish `app.js` and `books.js`** so that both files can be used anywhere without a change.

- `books.js` exports `books`, a `Router` with the three book routes. They work under **whatever address** the router is put at.
- `app.js` exports `app`, which serves `books` at `/books`. It never listens itself.
- `server.js` listens on `process.env.PORT`. It, `stock.js` (`all()`, `find(id)`, `add(book)`) and `books.json` are given and read-only.

| Request | Answer |
|---|---|
| `GET /books` | `200` and the list of all books |
| `GET /books/:id` | `200` and the book, or `404` and `{"error": "No such book"}` |
| `POST /books` with `{"title": "Atlas", "price": 150}` | `201`, the new book, and a `Location` header |

`Location` is the address where the new book can be read, as a path from the first `/`:

- `POST /books` gives `{"id": 4, "title": "Atlas", "price": 150}` and `Location: /books/4`.
- If a server puts `app` at `/market`, then `POST /market/books` gives `/market/books/4`.
- If a server with its own `express.json()` puts only the router at `/sunday`, it is `/sunday/4`.
- A `?` and what follows it are not part of it: `POST /books?from=phone` also gives `/books/4`.

Every body sent here is good, and every id in an address is a whole number. `GET /` stays as it is. You may import `express`.
