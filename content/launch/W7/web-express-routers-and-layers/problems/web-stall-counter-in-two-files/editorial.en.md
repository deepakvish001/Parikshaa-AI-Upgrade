## The idea

A `Router` is a small set of routes that **does not know where it hangs**. Inside it, `/` means "the place I was put at". Only the file that writes `app.use("/books", books)` decides what that place is. So the router can move to another address, or be used twice, and not one line of it changes.

## Step by step

**1. The routes.** In `books.js` the addresses are what is left after the mounting point: `/` for the list and for a new book, `/:id` for one book. An id from the address is text and `find` compares numbers, so it needs `Number`.

**2. The mounting.** `app.js` puts the router at `/books`. It is the one place that knows this word.

**3. The address in the answer.** `Location` must hold the whole path, and the router was told nothing. But the request knows how it came in. For `POST /market/books?from=phone`, inside the router:

| | |
|---|---|
| `req.originalUrl` | `/market/books?from=phone` |
| `req.baseUrl` | `/market/books` |
| `req.path` | `/` |

`req.baseUrl` is the part that the mounting points have used up, all of them together. Add `/` and the new id, and the address is right wherever the router hangs.

## Why listening lives in another file

A file that listens does something the moment it is imported: it takes a port. `app.js` only builds and exports, so a test, a second server or the Sunday market can import it and decide for itself. At work almost every Express project is cut this way, and test tools rely on it.

## Common mistakes

- **Writing `/books/4` in the router.** It is right until the day it is put somewhere else, and then every link is broken while all the data looks fine.
- **Writing `/books/:id` inside the router** and mounting it at the root. It works today, but the router is nailed to one address.
- **Building the address from `req.originalUrl`.** With a `?` in the request the id lands behind it.
- **Sending what `find` gave without a look.** For an unknown book this is `200` with an empty body.

## The whole solution

[[code-tabs]]
