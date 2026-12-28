Parents type a roll number and a secret code from a paper slip, and the report card opens. Today someone opened a card without any code. And when the database refuses something, its own words appear on the parent's phone.

The cards are in MongoDB; `db.js` gives you the collection and shows one document. **Make the route in `server.js` safe:**

`POST /report-cards/open` with `{"roll": 14, "code": "mango-tree"}`

| Case | Status | Body |
|---|---|---|
| `roll` is not a number, `code` is not text, one is missing, or there is no body | `400` | `{"error": "…"}` |
| No card has this roll number | `401` | `{"error": "…"}` |
| The code is wrong for this roll number | `401` | exactly the same as above |
| Both are right | `200` | `{"roll", "name", "cls", "marks"}`, nothing else |
| The database gives an error | `500` | exactly `{"error": "Something went wrong"}` |

- Where you see `…`, the words are yours. `"14"` in quotes is text.
- Each time a card opens, its `opened` goes up by 1. At `400` and `401` nothing in the database changes.
- At a `500` the real error, with its message, goes to the server's log only. The server goes on working.

**Example.** On one old card somebody typed `opened: "many"`. The database cannot add 1 to that, so even with the right code this card answers `500`.
