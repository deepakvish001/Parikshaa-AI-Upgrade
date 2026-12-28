A volunteer is making a small app for the library. The app is a program, so it cannot use a sentence like "3 books": it needs **JSON**. **Finish `server.js`** so that all three addresses answer with the data itself.

The data is in `data.js`, which you cannot change. It holds the array `shelf`, the object `timings` and the array `newBooks`. The librarian edits this file, so send what is in it, and do not type the books again.

| Request | Answer, status `200` |
|---|---|
| `GET /shelf` | the array `shelf` |
| `GET /timings` | the object `timings` |
| `GET /new-books` | the array `newBooks` |

`GET /timings` answers today:

```json
{"opens": "08:00", "closes": "20:00", "closedOn": "Monday"}
```

- `res.json(value)` sends an array or an object as JSON. Use it where the starter has `res.send`.
- The content type of each answer is `application/json`.
- **An empty array is a right answer.** This week no new books came, so `GET /new-books` answers `[]` with status `200`, not `404`. The same holds for an empty shelf.

The server uses `express` and listens on `process.env.PORT`.
