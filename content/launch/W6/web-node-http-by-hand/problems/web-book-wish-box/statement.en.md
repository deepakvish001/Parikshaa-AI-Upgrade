**Write `handle(req, res)` in `wishes.js`**: it takes and lists wishes for new library books. The read-only `server.js` listens on `process.env.PORT`, calls it for these two requests, and answers all others itself.

**`GET /wishes`**: `200` and the list of all wishes, oldest first, `[]` at the start.

**`POST /wishes`** with the body `{"title": "Train to Kanpur", "author": "Imran Qureshi"}`:

| The body | Status | Answer |
|---|---|---|
| a right wish | `201` | `{"id": 1, "title": "Train to Kanpur", "author": "Imran Qureshi"}` |
| longer than **500 bytes** | `413` | `{"error": "..."}` |
| not JSON, or not a wish | `400` | `{"error": "..."}` |

- Ids go 1, 2, 3… A variable is enough to store them. Error words are yours.
- A wish has `title` and `author`, both non-empty texts. `null`, a list or a number is JSON but not a wish.
- Exactly 500 bytes are fine. A caller need not send the body's length, and must really receive the `413`.
- All answers are `application/json`; the server goes on after each.

`req` is a stream: `for await (const piece of req)` gives its pieces, each a `Buffer`. The line is slow (`slow-line.js`, read-only): a piece has at most 5 bytes. Titles in Hindi must arrive whole.
