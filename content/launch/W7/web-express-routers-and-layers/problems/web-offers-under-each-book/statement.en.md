At the second-hand book market a buyer can make an offer on a book: "₹80 for that one?" `server.js` serves the books at `/books`, and `GET /books/:bookId` works. **Write the routes for offers in `offers.js`, and in `books.js` put them under each book.**

`:b` is the book's id, `:o` the offer's:

| Request | Answer |
|---|---|
| `GET /books/:b/offers` | `200` and the list of this book's offers, `[]` if there is none |
| `POST /books/:b/offers` | `201`, the new offer, and its address in `Location` |
| `GET /books/:b/offers/:o` | `200` and the offer |
| `DELETE /books/:b/offers/:o` | `204`, and the offer is gone |

`POST /books/3/offers` with `{"buyer": "Meena", "rupees": 50}` gives `{"id": 4, "bookId": 3, "buyer": "Meena", "rupees": 50}` and `Location: /books/3/offers/4`.

- A book that does not exist: `404` and `{"error": "No such book"}`, for all four, and nothing is kept.
- Offer ids run through the whole market. An offer that belongs to **another** book is not found here: `404` and `{"error": "No such offer"}`, as for an offer that does not exist, and it stays where it is.
- The address says which book an offer is for. A `bookId` in the body counts for nothing.
- Ids in answers are numbers.

Every `buyer` and `rupees` sent is good, and all ids in addresses are whole numbers. `store.js`, `server.js` and `market.json` are given and read-only; the server listens on `process.env.PORT`. You may import `express`.
