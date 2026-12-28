"Do you have the one about C++?" Buyers ask the stall by name all day. **Write the search of `GET /books` in `server.js`.** The books are in `books.js`, which you cannot change. The server listens on `process.env.PORT`, and you may import `express`.

| Method | Address | Body | Status | Answer |
|---|---|---|---|---|
| `GET` | `/books?q=…` | none | `200` | `{found, items}` |

`items` holds each book that has the typed text `q` somewhere in its `title` or somewhere in its `author`, whole books, in the order of `books.js`, each only once. `found` is how many they are.

- Capital and small letters are the same: `PHYSICS` finds `Physics in the Kitchen`.
- Spaces before and after the typed text do not count. Spaces inside it do.
- Every sign is plain text: `C++`, `(`, `.` or `?` finds only books in which that very sign stands. (In an address `C++` is sent as `C%2B%2B`; Express gives you `C++`.)
- The whole text must be in one of the two. Half in the title and half in the author is not a find.
- No `q`, an empty one, or only spaces: every book.
- Nothing found: still `200`, with `{"found": 0, "items": []}`.

`q` is sent at most once. `GET /books?q=meera` gives:

```json
{
  "found": 2,
  "items": [
    { "id": 2, "title": "Curries of the Konkan", "author": "Meera Naik", "price": 80 },
    { "id": 4, "title": "The Meera Street Mystery", "author": "Rohan D. Pinto", "price": 50 }
  ]
}
```
