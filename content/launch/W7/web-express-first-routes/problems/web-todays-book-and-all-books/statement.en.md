The library's register is online, and a small screen at the gate shows the book of the day. But the screen stays empty: `GET /books/today` answers `404` with "No such book", although a route for it is in the file. **Mend and finish `server.js`** so that all four addresses answer:

| Request | Status | Answer |
|---|---|---|
| `GET /books` | `200` | all books |
| `GET /books/14` | `200` | the book with the number 14 |
| `GET /books/today` | `200` | the book whose number is `todaysNumber` |
| `GET /books/count` | `200` | how many books there are: `{"count": 4}` |

`GET /books/14`, and today also `GET /books/today`, answer:

```json
{"number": 14, "title": "Gitanjali", "author": "Rabindranath Tagore"}
```

- One route in the file is new to you: `app.get("/books/:number", ...)`. The part `:number` stands for **any one word** in that place, and `req.params.number` is that word as text.
- A number that no book has, such as `/books/99`, gets `404` and `{"error": "No such book"}`. So does any other word there, such as `/books/tomorrow`.
- `books` and `todaysNumber` come from `books.js`, which you cannot change. The librarian does change it: other books, another number each morning. Today's number is always in the register.

The server uses `express` and listens on `process.env.PORT`.
