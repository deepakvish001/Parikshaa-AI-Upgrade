**Library ka `server.js` theek aur poora karo** taaki chaaron address jawab dein. Abhi `GET /books/today` `404` aur "No such book" deta hai, jabki file me uska route hai.

| Request | Status | Jawab |
|---|---|---|
| `GET /books` | `200` | saari books |
| `GET /books/14` | `200` | wo book jiska number 14 hai |
| `GET /books/today` | `200` | wo book jiska number `todaysNumber` hai |
| `GET /books/count` | `200` | kitni books hain: `{"count": 4}` |

`GET /books/14`, aur aaj `GET /books/today` bhi, ye jawab dete hain:

```json
{"number": 14, "title": "Gitanjali", "author": "Rabindranath Tagore"}
```

- File ka ek route tumhare liye naya hai: `app.get("/books/:number", ...)`. `:number` us jagah **kisi bhi ek word** ke liye hai, aur `req.params.number` wahi word hai, text me.
- Jo number kisi book ka nahi, jaise `/books/99`, use `404` aur `{"error": "No such book"}` milta hai. Wahan koi aur word ho, jaise `/books/tomorrow`, to bhi yahi.
- `books` aur `todaysNumber` `books.js` se aate hain, jise tum badal nahi sakte. Librarian use badalti hai: doosri books, har subah doosra number. Aaj ka number register me hamesha hota hai.

Server `express` use karta hai aur `process.env.PORT` par sunta hai.
