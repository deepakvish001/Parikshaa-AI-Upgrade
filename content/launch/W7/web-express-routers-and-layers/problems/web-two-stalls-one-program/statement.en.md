Ravi's book stall has a small program. Now Meena opens a stall beside his, and one server runs both. `stall.js` still thinks there is one stall in the world. **Change `makeStall` in `stall.js`** so that each call makes a new stall of its own.

`makeStall({ name, books, today, tell })` returns an Express app with the routes below:

| Handed in | What it is |
|---|---|
| `name` | the stall's name |
| `books` | the list it begins with, perhaps empty: `{"id": 1, "title": "Wings of Fire", "price": 120}` |
| `today` | a function that gives the day of now: `"2026-03-08"` |
| `tell` | a function that takes a line of text |

| Request | Answer |
|---|---|
| `GET /` | `{"stall": "Ravi Book Corner", "sold": 0}` |
| `GET /books` | the books not yet sold |
| `POST /books` with `{"title": "Atlas", "price": 150}` | `201` and the book with its id: one more than the highest id this stall has had, `1` at an empty stall |
| `POST /books/1/sold` | the book with `"soldOn": "2026-03-08"`, or `404` and `{"error": "No such book"}` if it is not there or sold |
| `GET /sales` | the sold books with their `soldOn`, first sold first |

- What happens at one stall is never seen at another, though `server.js` hands **the same list** to both. The list and the books in it stay as they were given.
- A sale is dated with the day on which it is made, and calls `tell` once, with `"Ravi Book Corner: Wings of Fire"`.
- Any number of stalls can be made, also while the server is running.

Everything sent is good. `server.js` (it listens on `process.env.PORT`) and `box.json` are given and read-only. You may import `express`.
