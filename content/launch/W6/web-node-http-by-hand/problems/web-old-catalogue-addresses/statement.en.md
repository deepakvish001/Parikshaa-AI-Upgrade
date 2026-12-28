The library has a new online catalogue, but the old addresses are everywhere: printed on the books' cards, painted on the wall. **Finish `server.js`** so that each old address sends the visitor on to the new one.

| Old address | Status | Header `Location` |
|---|---|---|
| `/card/117`, the number from a card | `301` | `/books/well-at-devgaon` |
| `/search.php?q=ladakh` | `301` | `/search?q=ladakh` |
| `/book-of-the-day` | `302` | `/books/raja-and-the-clay-horse` |

An answer with such a status and the header `Location` is a **redirect**: the browser reads the header and asks again at the new address. `301` means "moved for ever", `302` means "go there today, but ask me again next time". A redirect needs no body, only an end.

**The rules**

- `newNames` is a `Map` from the number (a text) to the book's name. A number that it does not have gets `404` and `{"error": "..."}`, no redirect.
- The search takes its whole query along, exactly as it was sent. Without a query it leads to `/search`.
- `bookOfTheDay` is the name of today's book.
- Every other address goes to `newCatalogue(req, res)`. It gives a full answer and ends it, `404` if there is no such page.
- Each request gets **one** answer, and the server goes on after it.

`moved.js` holds the names and `catalogue.js` the new pages; you cannot change them. The server listens on `process.env.PORT`.
