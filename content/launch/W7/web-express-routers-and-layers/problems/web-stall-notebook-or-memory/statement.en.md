Farida's book stall forgets everything when its program stops: the books are only in memory. On Sundays they must be kept in a file; for practice, memory is enough. **Write `fileStore(path)` in `file-store.js`, and let `server.js` choose the store.**

`BOOK_FILE` in the environment decides: with a name in it, such as `notebook.json`, `server.js` uses `fileStore` with that path. If it is missing or empty, it uses `memoryStore()` and no file is made.

`fileStore(path)` returns an object with the same four methods as `memoryStore()`. Each gives a promise of:

| Method | Gives |
|---|---|
| `all()` | the list of all books, in the order they were added |
| `find(id)` | the book, or `null` |
| `add({title, price})` | the new book, `{"id": 1, "title": "Godan", "price": 75}` |
| `remove(id)` | `true`, or `false` if there was no such book |

- The books are still there after a restart. When a method's promise is done, its change is in the file.
- On the first start there is no file. The stall is empty then, and no request fails.
- Ids go 1, 2, 3… An id is never used again, even if its book is gone and the program was restarted.
- Several requests may come at the same moment. No book is lost, and no two get the same id.
- What a method hands out belongs to the caller. If he changes it, the store does not change.

`disk.js` reads and writes files, slowly; use it. How the file looks inside is up to you. `books.js` (the routes), `memory-store.js` and `disk.js` are given and read-only. The server listens on `process.env.PORT`. You may import `express`. Every body sent is good, every id a whole number.
