## The idea

The caller shapes the answer, but only inside the frame the server sets. He picks from a list of **allowed** fields, and the server hands him the finished address of the next page. An app that follows such addresses never has to know how our pages are counted, so we can change that later without breaking it.

## Step by step

**1. One list of public fields.** It does three jobs: the default, the test, and the `allowed` in the error.

```js
const PUBLIC_FIELDS = ["id", "title", "author", "price"];
fields.every((field) => PUBLIC_FIELDS.includes(field));
```

`"".split(",")` gives one empty name, and an empty name is not in the list. So `fields=` and `id,,title` are refused without a rule of their own.

**2. Build each item from the allowed names**, not by deleting what is secret. When somebody adds `sellerAddress` to the store next year, a list of allowed names still holds; a list of forbidden ones leaks.

**3. Change one thing in the query.** Copy the whole query and put a new `page` into the copy:

```js
new URLSearchParams({ ...req.query, page: 3 })
```

An object keeps the place of a name it already has, and a new name goes to the end. Everything else stays, also what we do not know, such as a mark for the app's own statistics.

**4. Let a tool write the address.** Express has already decoded the query: `C%2B%2B` has become `C++`. Glued into an address as it is, each `+` is read as a space, and page 2 shows other books than page 1. An `&` in a title would even cut the search in two. `URLSearchParams` encodes both.

**5. Send the header only when there is a way.** `res.links({ prev, next })` writes the form with `rel`.

## Common mistakes

- **`field in book`** as the test. The seller's phone is a field of the book too.
- **"The page is full, so there is more."** This is wrong whenever the last page is exactly full. Ask `page < pages`.
- **A new query from `q`, `page` and `limit`.** The next page suddenly comes with all fields again, and the phone loads what it did not want.

Many public APIs give their pages in this very header.

## The whole solution

[[code-tabs]]
