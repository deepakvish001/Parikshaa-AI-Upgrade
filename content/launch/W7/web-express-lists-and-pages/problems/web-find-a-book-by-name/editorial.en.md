## The idea

A search is a yes-or-no question put to every book: does it hold this text? The question is easy once both sides look alike. So **tidy what the buyer typed once, tidy each title the same way, and then compare plain text with plain text**.

## Step by step

**1. Tidy the typed text.** `q` may be missing, so give it a default. Phone keyboards like to add a space after a word, so cut the ends:

```js
const wanted = (req.query.q ?? "").trim().toLowerCase();
```

**2. Ask one book.** `includes` looks for the very signs you give it. `+`, `.` and `(` mean nothing special to it:

```js
const holds = (text) => text.toLowerCase().includes(wanted);
```

**3. Ask title or author.** `filter` with `||` goes through the list once. A book is kept once even when both sides hold the text, and the order of the stall stays.

**4. The empty case is free.** Every text holds the empty text: `"abc".includes("")` is `true`. So no `q`, an empty one and one of spaces all give the whole list, with no `if`.

## Common mistakes

- **`new RegExp(q, "i")`.** It ignores case in one word, and it works until somebody types `C++`: that is a broken pattern, and the buyer gets a 500. `.` is worse, since it quietly finds everything. Text from outside is data, not a pattern.
- **Title and author glued into one text.** `notes asha` is then found where a title ends in "Notes" and its author is Asha, though neither holds it.
- **404 when nothing is found.** The search did its work, and the answer is "none".

With some thousand books a loop like this is quick enough. With millions, people use the search index of a database, but the tidying of both sides stays the same.

## The whole solution

[[code-tabs]]
