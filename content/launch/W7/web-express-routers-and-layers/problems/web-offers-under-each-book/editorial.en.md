## The idea

An address such as `/books/2/offers/3` is a promise: offer 3 **of book 2**. So each request has two questions, and the order matters. Is there such a book? Is there such an offer *for this book*? Both can be asked once, before the routes, and then no route can forget them.

## Step by step

**1. Under each book.** In `books.js` the mounting point has a parameter in it: `books.use("/:bookId/offers", offers)`.

**2. The book's id gets lost.** A router starts with its own empty `req.params`; what the parent found is not passed down. `bookId` is `undefined` inside, and every book is "not found". One option brings it along:

```js
export const offers = Router({ mergeParams: true });
```

**3. The book first.** An `offers.use` at the top looks up the book, answers 404, or keeps it in `req.book`. All four routes stand behind it, so even a `POST` to a book of nobody keeps nothing.

**4. Then the offer.** `offers.param("offerId", …)` runs for each route whose address names an offer. It compares two things: does the offer exist, and is its `bookId` the id of this book? The answer is the same for both, so nobody learns that offer 3 exists somewhere else.

**5. The new offer.** `bookId` comes from the book that was found, so it is a number and it is the right one. `req.baseUrl` is `/books/3/offers` here, and `Location` needs only the new id behind it.

## Why the owner is checked every time

With `DELETE /books/1/offers/3` the offer exists, so a careless route deletes it, although it belongs to book 2. The data is damaged through an address that should lead nowhere. When the parent is a shop or a user in place of a book, the same slip lets one customer delete the orders of another. It is among the most common holes in real APIs.

## Common mistakes

- **Checking the owner in `GET` and forgetting `DELETE`.** One check in front of both cannot be forgotten.
- **`addOffer({ bookId, ...req.body })`.** What is spread last wins, so the caller's `bookId` replaces yours.
- **Handing on `req.params.bookId` as it is.** It is text. The offer is kept with `"3"`, and the list, which looks for `3`, never shows it.
- **An empty list for an unknown book.** `[]` means "this book has no offers yet", which is not true of a book that does not exist.

## The whole solution

[[code-tabs]]
